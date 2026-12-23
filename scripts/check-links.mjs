// Checks that every internal link and asset in the built site points at a file that exists.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

async function exists(path) {
  try { return (await stat(path)).isFile(); } catch { return false; }
}

async function resolves(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (clean === '') return true;
  const target = join(DIST, clean);
  if (clean.endsWith('/')) return exists(join(target, 'index.html'));
  return (await exists(target)) || (await exists(target + '.html')) || (await exists(join(target, 'index.html')));
}

const broken = [];
let checked = 0;
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    checked += 1;
    if (!(await resolves(url))) broken.push(`${file.replace(DIST, '/')} → ${url}`);
  }
}

if (broken.length) {
  console.error(`${broken.length} broken link(s):\n` + [...new Set(broken)].join('\n'));
  process.exit(1);
}
console.log(`${checked} internal links checked, none broken.`);
