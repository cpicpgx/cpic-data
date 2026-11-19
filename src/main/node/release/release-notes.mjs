/**
 * Local semantic-release plugin that adds CPIC-specific content to the release notes:
 *
 * 1. a "Data Changes" table of every change_log entry that hasn't been deployed in a release yet
 * 2. a link to the full DB export for the release
 *
 * Unreleased change_log entries trigger a release on their own (see analyzeCommits), so data-only updates don't
 * need a "feat:" commit.
 *
 * Before the release commit, it regenerates data.tsv (make data-changelog) so @semantic-release/git commits it.
 *
 * After the release is published, the listed change_log entries are recorded in the change_log_release ledger so
 * they won't show up in the next release's notes.
 *
 * semantic-release concatenates the output of every plugin's generateNotes step in plugin order, so this must be
 * listed after @semantic-release/release-notes-generator in the "release" config.
 *
 * The DB connection uses the same env vars as the Java code (CPIC_HOST, CPIC_USER, CPIC_PASS, CPIC_DB, CPIC_SCHEMA).
 */
import { execFile } from 'node:child_process';
import { access } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import pg from 'pg';

const execFileAsync = promisify(execFile);
const JAR_PATH = 'build/libs/CpicData-all.jar';

const DB_EXPORT_BASE_URL = 'https://files.cpicpgx.org/data/database';

const UNRELEASED_CHANGES_SQL = `
    select to_char(date, 'YYYY-MM-DD') as date, type, entityname, note
    from change_log_view
    where deployedrelease is null
    order by date desc, type, entityname, note`;

const RECORD_RELEASE_SQL = `
    insert into change_log_release (type, entityid, date, note, deployedrelease)
    select distinct on (type, coalesce(entityid, ''), date, note) type, entityid, date, note, $1
    from change_log
    where deployedrelease is null
    on conflict do nothing`;

const STAMP_CHANGE_LOG_SQL = `update change_log set deployedrelease = $1 where deployedrelease is null`;

/**
 * Must match the file name produced by `make upload` (cpic_db_dump-$(git describe --tags).sql.gz).
 */
export const dbExportUrl = (gitTag) => `${DB_EXPORT_BASE_URL}/cpic_db_dump-${gitTag}.sql.gz`;

const withDb = async (fn) => {
  const schema = process.env.CPIC_SCHEMA ?? 'cpic';
  const client = new pg.Client({
    host: process.env.CPIC_HOST ?? 'localhost',
    user: process.env.CPIC_USER ?? 'cpic',
    password: process.env.CPIC_PASS ?? '',
    database: process.env.CPIC_DB ?? 'cpic',
    options: `-c search_path=${schema}`,
    application_name: 'cpic-data release',
  });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
};

const escapeCell = (text) => (text ?? '')
  .replace(/\\/g, '\\\\')
  .replace(/\|/g, '\\|')
  .replace(/\r?\n/g, '<br>')
  .trim();

export const formatDataChanges = (rows) => {
  if (rows.length === 0) {
    return '';
  }
  const lines = [
    '### Data Changes',
    '',
    '| Date of Change | Type of Data | Subject | Note of Change |',
    '| --- | --- | --- | --- |',
    ...rows.map((r) => `| ${[r.date, r.type, r.entityname, r.note].map(escapeCell).join(' | ')} |`),
  ];
  return lines.join('\n');
};

/**
 * Fail fast (including in dry-run) if the DB isn't reachable or hasn't been migrated to have the release ledger.
 */
export async function verifyConditions(pluginConfig, { cwd, logger }) {
  try {
    await access(path.join(cwd, JAR_PATH));
  } catch {
    throw new Error(`${JAR_PATH} not found; run "make compile" before releasing so data.tsv can be exported`);
  }
  try {
    await withDb((db) => db.query('select 1 from change_log_release limit 1'));
  } catch (e) {
    throw new Error(`Cannot read change_log_release from the CPIC DB; is it running and migrated (make db-migrate)? ${e.message}`);
  }
  logger.log('CPIC DB is reachable and has the change_log_release ledger');
}

/**
 * Triggers a release when there are unreleased change_log entries, even if there are no releasable commits.
 * semantic-release uses the highest release type returned by any analyzeCommits plugin, so a "feat:" or breaking
 * commit still wins over this. The release type defaults to "minor" (what "feat: data update" commits used to give)
 * and can be set with the plugin option "dataReleaseType".
 */
export async function analyzeCommits(pluginConfig, { logger }) {
  const releaseType = pluginConfig.dataReleaseType ?? 'minor';
  if (!['patch', 'minor', 'major'].includes(releaseType)) {
    throw new Error(`Invalid dataReleaseType "${releaseType}", must be patch, minor, or major`);
  }
  const { rows } = await withDb((db) => db.query('select count(*)::int as n from change_log where deployedrelease is null'));
  const count = rows[0].n;
  if (count === 0) {
    logger.log('No unreleased change_log entries');
    return null;
  }
  logger.log('Found %d unreleased change_log entries, so this is at least a %s release', count, releaseType);
  return releaseType;
}

export async function generateNotes(pluginConfig, { nextRelease, logger }) {
  const { rows } = await withDb((db) => db.query(UNRELEASED_CHANGES_SQL));
  logger.log('Found %d unreleased change_log entries', rows.length);
  return [
    formatDataChanges(rows),
    `Full DB export available: ${dbExportUrl(nextRelease.gitTag)}`,
  ].filter(Boolean).join('\n\n');
}

/**
 * Regenerates data.tsv from the DB so @semantic-release/git includes it in the release commit. Must be listed before
 * @semantic-release/git, since prepare steps run in plugin order. Skipped in dry-run.
 */
export async function prepare(pluginConfig, { cwd, logger }) {
  logger.log('Exporting data.tsv (make data-changelog)');
  await execFileAsync('make', ['data-changelog'], { cwd });
}

/**
 * Runs only after the release has been published (never in dry-run), so a failed release leaves entries unreleased.
 * This must happen before `make archive` so the published dump has the deployed release recorded.
 */
export async function success(pluginConfig, { nextRelease, logger }) {
  const tag = nextRelease.gitTag;
  const count = await withDb(async (db) => {
    await db.query('begin');
    try {
      await db.query(RECORD_RELEASE_SQL, [tag]);
      const result = await db.query(STAMP_CHANGE_LOG_SQL, [tag]);
      await db.query('commit');
      return result.rowCount;
    } catch (e) {
      await db.query('rollback');
      throw e;
    }
  });
  logger.log('Marked %d change_log entries as deployed in %s', count, tag);
}
