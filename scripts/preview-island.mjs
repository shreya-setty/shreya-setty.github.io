// Draw one island on its own and save it as a PNG, without building the site.
//   node scripts/preview-island.mjs <slug> <out.png> [scale]
// Used while drawing: look at the picture, fix what is weak, run again.
import sharp from 'sharp';
import { drawIsland } from '../src/islands/index.js';
import { bySlug } from '../src/data/islands.js';
import { inked, PX } from '../src/art/draw.js';
import { T } from '../src/data/tokens.js';

const [slug, out, scale = '2'] = process.argv.slice(2);
if (!slug || !out) { console.error('usage: preview-island.mjs <slug> <out.png> [scale]'); process.exit(1); }
const meta = bySlug(slug);
const drawn = drawIsland(slug);
const b = drawn.box;
const x = Math.floor(b.x / PX) * PX;
const y = Math.floor(b.y / PX) * PX;
const w = Math.ceil((b.x + b.w - x) / PX) * PX;
const h = Math.ceil((b.y + b.h - y) / PX) * PX;
const movers = drawn.movers.map((m) => `<g transform="translate(${m.x} ${m.y})">${inked(m.svg)}</g>`).join('');
const pins = drawn.pins.map((p) => `<g transform="translate(${p.x} ${p.y})"><circle r="9" cy="-12" fill="${T.moon}" stroke="${T.ink}" stroke-width="3"/></g>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w / PX}" height="${h / PX}" shape-rendering="crispEdges"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${T.night}"/>${inked(drawn.body)}${movers}${pins}</svg>`;
const small = await sharp(Buffer.from(svg)).png().toBuffer();
const size = await sharp(small).metadata();
await sharp(small).resize(size.width * Number(scale), null, { kernel: 'nearest' }).png().toFile(out);
console.log(`${meta.name}: ${drawn.count} things, ${drawn.pins.length} pins, ${Object.keys(drawn.kinds).length} kinds -> ${out}`);
console.log(JSON.stringify(drawn.kinds));
