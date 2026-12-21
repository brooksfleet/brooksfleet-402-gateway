// Print the CHANGELOG.md section for one version, for use as GitHub release notes.
// Usage: node scripts/changelog-section.mjs <version>   (e.g. 0.3.0 or v0.3.0)
// Exits 1 when the version has no section or the section is empty.
import console from 'node:console';
import { readFile } from 'node:fs/promises';
import process from 'node:process';
import { URL } from 'node:url';

const version = (process.argv[2] ?? '').replace(/^v/, '');
if (!version) {
  console.error('usage: changelog-section.mjs <version>');
  process.exit(1);
}

const changelog = await readFile(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
const lines = changelog.split('\n');
const start = lines.findIndex((line) => line.trim() === `## ${version}`);
if (start === -1) {
  console.error(`CHANGELOG.md has no "## ${version}" section`);
  process.exit(1);
}

const rest = lines.slice(start + 1);
const end = rest.findIndex((line) => line.startsWith('## '));
const section = (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
if (!section) {
  console.error(`CHANGELOG.md section "## ${version}" is empty`);
  process.exit(1);
}

process.stdout.write(`${section}\n`);
