/**
 * Local semantic-release plugin for CPIC releases. It does not use the DB: releases are cut (league-servers
 * cpic/release.sh) before the production DB is reloaded with the new data, so the DB doesn't have the release's data
 * changes yet. Those are added at deploy time instead:
 *
 * 1. this plugin creates the GitHub release as a draft (via @semantic-release/github's draftRelease option) with the
 *    commit notes and the full DB export link
 * 2. deploy (league-servers cpic/deploy.sh) reloads the production DB, lists its unreleased change_log entries
 *    (data-changes.mjs), adds them to the draft and publishes it (publish-release.mjs), then marks them released
 *
 * The plugin also triggers a release when cpic-support-files has new commits since the last release, so data-only
 * updates don't need a "feat:" commit. The cpic-support-files commit each release was cut from is recorded in
 * cpic-support-files.sha, committed by @semantic-release/git.
 *
 * semantic-release concatenates the output of every plugin's generateNotes step in plugin order, so this must be
 * listed after @semantic-release/release-notes-generator, and before @semantic-release/git so the prepare step runs
 * first.
 */
import { execFile } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const DB_EXPORT_BASE_URL = 'https://files.cpicpgx.org/data/database';
const SUPPORT_FILES_DIR = 'cpic-support-files';
export const SUPPORT_FILES_SHA_FILE = 'cpic-support-files.sha';
export const DB_EXPORT_PREFIX = 'Full DB export available:';

/**
 * Must match the file name produced by `make upload` (cpic_db_dump-$(git describe --tags).sql.gz).
 */
export const dbExportUrl = (gitTag) => `${DB_EXPORT_BASE_URL}/cpic_db_dump-${gitTag}.sql.gz`;

const git = async (cwd, ...args) => (await execFileAsync('git', args, { cwd })).stdout.trim();

const supportFilesHead = (cwd) => git(path.join(cwd, SUPPORT_FILES_DIR), 'rev-parse', 'HEAD');

/**
 * The cpic-support-files commit recorded by the given release, or null if that release didn't record one.
 */
const recordedSupportFilesSha = async (cwd, gitTag) => {
  try {
    return (await git(cwd, 'show', `${gitTag}:${SUPPORT_FILES_SHA_FILE}`)) || null;
  } catch {
    return null;
  }
};

export async function verifyConditions(pluginConfig, { cwd }) {
  try {
    await supportFilesHead(cwd);
  } catch {
    throw new Error(`${SUPPORT_FILES_DIR} is not a git checkout in ${cwd}; run "make dev-init"`);
  }
}

/**
 * Triggers a release when cpic-support-files has commits since the one recorded by the last release. semantic-release
 * uses the highest release type returned by any analyzeCommits plugin, so a "feat:" or breaking commit still wins.
 * The release type defaults to "minor" (what "feat: data update" commits used to give) and can be set with the plugin
 * option "dataReleaseType".
 */
export async function analyzeCommits(pluginConfig, { cwd, lastRelease, logger }) {
  const releaseType = pluginConfig.dataReleaseType ?? 'minor';
  if (!['patch', 'minor', 'major'].includes(releaseType)) {
    throw new Error(`Invalid dataReleaseType "${releaseType}", must be patch, minor, or major`);
  }
  if (!lastRelease?.gitTag) {
    return null;
  }
  const recorded = await recordedSupportFilesSha(cwd, lastRelease.gitTag);
  if (!recorded) {
    logger.log('%s did not record a %s commit, so data changes cannot trigger this release', lastRelease.gitTag, SUPPORT_FILES_DIR);
    return null;
  }
  const supportFilesDir = path.join(cwd, SUPPORT_FILES_DIR);
  let count;
  try {
    count = Number(await git(supportFilesDir, 'rev-list', '--count', `${recorded}..HEAD`));
  } catch {
    throw new Error(`${SUPPORT_FILES_DIR} doesn't have commit ${recorded} from ${lastRelease.gitTag}; fetch it first`);
  }
  if (count === 0) {
    logger.log('No %s commits since %s', SUPPORT_FILES_DIR, lastRelease.gitTag);
    return null;
  }
  logger.log('Found %d %s commits since %s, so this is at least a %s release', count, SUPPORT_FILES_DIR, lastRelease.gitTag, releaseType);
  return releaseType;
}

export async function generateNotes(pluginConfig, { nextRelease }) {
  return `${DB_EXPORT_PREFIX} ${dbExportUrl(nextRelease.gitTag)}`;
}

/**
 * Records the cpic-support-files commit this release was cut from, for the next release's analyzeCommits.
 */
export async function prepare(pluginConfig, { cwd, logger }) {
  const sha = await supportFilesHead(cwd);
  await writeFile(path.join(cwd, SUPPORT_FILES_SHA_FILE), `${sha}\n`);
  logger.log('Recorded %s commit %s in %s', SUPPORT_FILES_DIR, sha, SUPPORT_FILES_SHA_FILE);
}
