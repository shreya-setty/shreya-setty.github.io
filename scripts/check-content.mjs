// Launch check: fails while the built site still contains unfinished text.
// DESIGN.md section 15. Run after `npm run build`. Not part of CI.
import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BANNED = ['[SHREYA', 'lorem', 'TODO', 'example.invalid', '[date of launch]', '[Builder'];
const TEXT = new Set(['.html', '.txt', '.xml', '.js', '.css', '.json', '.webmanifest']);

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (TEXT.has(extname(entry.name))) yield path;
  }
}

const problems = [];
for await (const file of files(DIST)) {
  const text = await readFile(file, 'utf8');
  for (const word of BANNED) {
    const count = text.split(word).length - 1;
    if (count > 0) problems.push(`${file.replace(DIST, '/')}: "${word}" × ${count}`);
  }
}

if (problems.length) {
  console.error(`Not ready to launch. ${problems.length} problem(s):\n` + problems.join('\n'));
  process.exit(1);
}
console.log('No unfinished text in the built site.');
