/**
 * Adds the data changes to a draft GitHub release and publishes it. Run during deployment (league-servers
 * cpic/deploy.sh), after the production DB has been reloaded, with the output of `data-changes.mjs notes`:
 *
 *   node src/main/node/release/publish-release.mjs <tag> <data-changes-file>
 *
 * Publishing the draft is what triggers the "Post Release Notes to Ghost" workflow, so the post includes the data
 * changes.
 *
 * Uses the gh CLI, so it must be authenticated (gh auth login). No npm dependencies, so it can run from a checkout
 * without node_modules.
 *
 * Exit codes:
 *   0  the draft was published; mark the data changes as released
 *   10 the release was already published (redeploying, or deploying data without cutting a release); nothing was
 *      changed and the data changes must NOT be marked, so they will be listed in the next release
 *   1  error
 */
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const REPO = 'cpicpgx/cpic-data';
// must match DB_EXPORT_PREFIX in release-notes.mjs
const DB_EXPORT_PREFIX = 'Full DB export available:';
export const EXIT_ALREADY_PUBLISHED = 10;

const gh = async (...args) => (await execFileAsync('gh', [...args, '--repo', REPO])).stdout;

/**
 * Puts the data changes section before the DB export line, or at the end if there isn't one.
 */
export const addDataChanges = (body, dataChanges) => {
  if (!dataChanges.trim()) {
    return body;
  }
  const lines = body.split('\n');
  const dbLine = lines.findIndex((l) => l.startsWith(DB_EXPORT_PREFIX));
  if (dbLine === -1) {
    return `${body.trimEnd()}\n\n${dataChanges.trim()}\n`;
  }
  const before = lines.slice(0, dbLine).join('\n').trimEnd();
  const after = lines.slice(dbLine).join('\n');
  return `${before}\n\n${dataChanges.trim()}\n\n${after}`;
};

const main = async ([tag, dataChangesFile]) => {
  if (!tag || !dataChangesFile) {
    throw new Error('Usage: publish-release.mjs <tag> <data-changes-file>');
  }
  const dataChanges = await readFile(dataChangesFile, 'utf8');
  const release = JSON.parse(await gh('release', 'view', tag, '--json', 'body,isDraft'));

  if (!release.isDraft) {
    if (dataChanges.trim()) {
      console.error(`WARNING: ${tag} is already published, so the new data changes were not added to it. They will be listed in the next release.`);
    } else {
      console.error(`${tag} is already published; nothing to do`);
    }
    return EXIT_ALREADY_PUBLISHED;
  }
  if (release.body.includes('### Data Changes')) {
    throw new Error(`${tag} draft already has a Data Changes section; fix it on GitHub and publish it by hand`);
  }

  const dir = await mkdtemp(path.join(os.tmpdir(), 'cpic-release-'));
  try {
    const notesFile = path.join(dir, 'notes.md');
    await writeFile(notesFile, addDataChanges(release.body, dataChanges));
    await gh('release', 'edit', tag, '--notes-file', notesFile, '--draft=false');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
  console.error(`Published ${tag}${dataChanges.trim() ? ' with data changes' : ''}`);
  return 0;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (e) => {
      console.error(e.message);
      process.exit(1);
    },
  );
}
