// Makes the sharing picture and the icons in public/ from our own pixel art.
// Run by hand after the headset changes:  npm run art && node scripts/make-share-images.mjs
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { letters } from '../src/art/letters.js';
import { T } from '../src/data/tokens.js';

const PUBLIC = new URL('../public/', import.meta.url).pathname;
const art = JSON.parse(await readFile(new URL('../src/data/art.json', import.meta.url), 'utf8'));
const svg = (w, h, body, size = [w, h]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${size[0]}" height="${size[1]}" shape-rendering="crispEdges">${body}</svg>`;
const png = (source) => sharp(Buffer.from(source)).png();

// Sharing picture, 1200 x 630: night, dot grid, the headset and the name.
const dots = [];
for (let y = 15; y < 630; y += 42) {
  for (let x = 15; x < 1200; x += 42) dots.push(`<rect x="${x}" y="${y}" width="6" height="6" fill="${T.night3}"/>`);
}
const background = svg(1200, 630, `<rect width="1200" height="630" fill="${T.night}"/>${dots.join('')}` +
  letters(600, 525, 'Shreya Setty', { scale: 6, fill: T.text }) +
  letters(600, 585, 'XR · Graphics · Vision', { scale: 2, fill: T.lamp }));
// The headset sprite has one pixel per 2 units; shown at 2x, without smoothing.
const sprite = `${PUBLIC}${art.headset.whole.src.slice(1)}`;
const meta = await sharp(sprite).metadata();
const headset = await sharp(sprite).resize(meta.width * 2, meta.height * 2, { kernel: 'nearest' }).png().toBuffer();
// Cut the empty rows above and below the drawing so it sits centred over the name.
const trimmed = await sharp(headset).trim().toBuffer({ resolveWithObject: true });
await png(background)
  .composite([{ input: trimmed.data, left: Math.round((1200 - trimmed.info.width) / 2), top: Math.max(0, Math.round((450 - trimmed.info.height) / 2)) }])
  .toFile(`${PUBLIC}og.png`);

// Icon: the headset (DESIGN.md 6.1) drawn on a 32 x 32 grid, big enough to read in a tab.
const box = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
// A block with its corners cut by one pixel, inside a one-pixel ink outline.
const block = (x, y, w, h, fill) =>
  box(x + 1, y - 1, w - 2, h + 2, T.ink) + box(x - 1, y + 1, w + 2, h - 2, T.ink) + box(x, y, w, h, T.ink) +
  box(x + 1, y, w - 2, h, fill) + box(x, y + 1, w, h - 2, fill);
const lens = (x, spot, sx, sy) =>
  box(x + 1, 13, 7, 10, T.ink) + box(x, 14, 9, 8, T.ink) +
  box(x + 2, 15, 5, 6, T.sea) + box(x + sx, sy, 3, 2, spot);
const icon =
  box(0, 0, 32, 32, T.night) +
  box(8, 5, 16, 4, T.ink) + box(9, 6, 14, 3, T.experience) +
  block(2, 11, 28, 15, T.moonSide) + block(2, 9, 28, 15, T.moon) +
  lens(5, T.projects, 3, 18) + lens(18, T.about, 2, 16) +
  box(13, 23, 6, 1, T.ink) + box(14, 22, 4, 1, T.ink);

await writeFile(`${PUBLIC}icon.svg`, svg(32, 32, icon).replace(' width="32" height="32"', '') + '\n');

// favicon.ico: one 32 px PNG inside an ICO wrapper.
const small = await png(svg(32, 32, icon)).toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(small.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(`${PUBLIC}favicon.ico`, Buffer.concat([header, small]));

// Apple touch icon, 180 px: the grid at 5x, with a 10 px border of the same night colour.
await png(svg(32, 32, icon, [160, 160]))
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: T.night })
  .flatten({ background: T.night })
  .toFile(`${PUBLIC}apple-touch-icon.png`);

console.log('Wrote og.png, icon.svg, favicon.ico and apple-touch-icon.png.');
