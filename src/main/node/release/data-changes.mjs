/**
 * Lists and marks change_log entries that haven't been deployed in a release yet.
 *
 * This runs during deployment against the production DB, after the data has been reimported (see `make
 * release-data-notes` and `make release-mark-data`):
 *
 *   node src/main/node/release/data-changes.mjs notes <file>   write a markdown "Data Changes" section (empty if none)
 *   node src/main/node/release/data-changes.mjs mark           record unreleased entries as deployed in the release
 *                                                              tagged at HEAD
 *
 * Importers delete and re-insert change_log rows, so the release is recorded in the change_log_release ledger
 * (see V84 migration) and a trigger copies it back onto change_log.deployedrelease.
 *
 * The DB connection uses the same env vars as the Java code (CPIC_HOST, CPIC_USER, CPIC_PASS, CPIC_DB, CPIC_SCHEMA).
 */
import { execFile } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import pg from 'pg';

const execFileAsync = promisify(execFile);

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

export const withDb = async (fn) => {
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
  return [
    '### Data Changes',
    '',
    '| Date of Change | Type of Data | Subject | Note of Change |',
    '| --- | --- | --- | --- |',
    ...rows.map((r) => `| ${[r.date, r.type, r.entityname, r.note].map(escapeCell).join(' | ')} |`),
  ].join('\n');
};

export const getUnreleasedChanges = () => withDb(async (db) => (await db.query(UNRELEASED_CHANGES_SQL)).rows);

/**
 * The release tag at HEAD. Deployment checks out the release commit, which is what `make upload` names the dump after.
 */
export const currentReleaseTag = async () => {
  try {
    const { stdout } = await execFileAsync('git', ['describe', '--tags', '--exact-match']);
    return stdout.trim();
  } catch {
    throw new Error('HEAD is not a release tag; check out the release commit before marking data changes as released');
  }
};

export const markReleased = (tag) => withDb(async (db) => {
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

const main = async ([command, file]) => {
  switch (command) {
    case 'notes': {
      if (!file) {
        throw new Error('Usage: data-changes.mjs notes <file>');
      }
      const rows = await getUnreleasedChanges();
      await mkdir(path.dirname(path.resolve(file)), { recursive: true });
      await writeFile(file, formatDataChanges(rows));
      console.error(`Wrote ${rows.length} unreleased change_log entries to ${file}`);
      break;
    }
    case 'mark': {
      const tag = await currentReleaseTag();
      const count = await markReleased(tag);
      console.error(`Marked ${count} change_log entries as deployed in ${tag}`);
      break;
    }
    default:
      throw new Error('Usage: data-changes.mjs <notes <file> | mark>');
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
