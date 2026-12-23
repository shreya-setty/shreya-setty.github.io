// Turns every drawing into pixel sprites. Runs before `astro dev` and `astro build`.
//
// The drawings are hand-written SVG (src/art/). Each is rendered with hard edges at one
// sprite pixel per PX world units, saved as a small PNG in public/art/, and shown scaled
// up with `image-rendering: pixelated`, like an old game. src/data/art.json records where
// each sprite goes.
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { inked, PX } from '../src/art/draw.js';
import { drawAll } from '../src/islands/index.js';
import { seaSprites } from '../src/art/world.js';
import { headset, HEADSET, PEEK, strap, visor, visorDark } from '../src/art/headset.js';
import { sheets } from '../src/art/sheets.js';

const OUT = new URL('../public/art/', import.meta.url).pathname;
const MANIFEST = new URL('../src/data/art.json', import.meta.url).pathname;
const DEV = process.env.DEV_PAGES === '1';

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

let bytes = 0;
let files = 0;

/**
 * Render one drawing. `box` is [x, y, w, h] in the drawing's own units and is widened to
 * whole pixels. Returns where the sprite sits and how big it is, in those same units.
 */
async function sprite(name, body, box, px = PX) {
  const x = Math.floor(box[0] / px) * px;
  const y = Math.floor(box[1] / px) * px;
  const w = Math.ceil((box[0] + box[2] - x) / px);
  const h = Math.ceil((box[1] + box[3] - y) / px);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w * px} ${h * px}" width="${w}" height="${h}" shape-rendering="crispEdges">${inked(body)}</svg>`;
  const png = await sharp(Buffer.from(svg), { density: 72 })
    .png({ palette: true, colours: 128, dither: 0, compressionLevel: 9, effort: 10 })
    .toBuffer();
  const hash = createHash('sha256').update(png).digest('hex').slice(0, 8);
  const file = `${name}.${hash}.png`;
  await writeFile(OUT + file, png);
  bytes += png.length;
  files += 1;
  return { src: `/art/${file}`, x, y, w: w * px, h: h * px, bytes: png.length };
}

const art = { px: PX, islands: {}, sea: {}, headset: {}, sheets: {} };

// Islands: one still sprite each, plus one sprite per moving part.
for (const { meta, art: drawn } of drawAll()) {
  const still = await sprite(`island-${meta.slug}`, drawn.body, [drawn.box.x, drawn.box.y, drawn.box.w, drawn.box.h]);
  const movers = [];
  for (const m of drawn.movers) {
    const s = await sprite(`${meta.slug}-${m.id}`, m.svg, m.box);
    movers.push({ id: m.id, cls: m.cls, src: s.src, x: m.x + s.x, y: m.y + s.y, w: s.w, h: s.h, ox: -s.x + m.pivot[0], oy: -s.y + m.pivot[1] });
  }
  art.islands[meta.slug] = { still, movers, pins: drawn.pins, labels: drawn.labels, count: drawn.count, kinds: drawn.kinds };
}

// Sea and sky: each kind is drawn once and placed many times.
for (const s of seaSprites()) {
  art.sea[s.name] = await sprite(`sea-${s.name}`, s.body, s.box);
}

// Headset: strap, visor (with real lens holes), its dark twin for the reveal, and the peek.
const H = HEADSET;
const full = [0, 0, H.w, H.h];
art.headset = {
  w: H.w, h: H.h, lensL: H.lensL, lensR: H.lensR, r: H.r,
  strap: await sprite('headset-strap', strap(), full, H.px),
  visor: await sprite('headset-visor', visor(), full, H.px),
  dark: await sprite('headset-dark', visorDark(), full, H.px),
  whole: await sprite('headset-whole', headset(), full, H.px),
  peek: [],
};
for (const p of PEEK) {
  const s = await sprite(p.name, p.draw(), [-p.w / 2, -p.h / 2, p.w, p.h], H.px);
  art.headset.peek.push({ name: p.name, lens: p.lens, src: s.src, x: p.x + s.x, y: p.y + s.y, w: s.w, h: s.h });
}

// Contact sheets, only for /dev/ pages.
if (DEV) {
  for (const [key, make] of Object.entries(sheets)) {
    const data = make();
    const cells = [];
    for (const [i, c] of data.cells.entries()) {
      const s = await sprite(`sheet-${key}-${i}`, c.body, [0, 0, c.w, c.h], c.px || PX);
      cells.push({ name: c.name, on: c.on, src: s.src, w: s.w, h: s.h });
    }
    art.sheets[key] = { title: data.title, note: data.note, wide: !!data.wide, cells };
  }
}

await writeFile(MANIFEST, JSON.stringify(art, null, 1) + '\n');
const left = (await readdir(OUT)).length;
console.log(`Art: ${files} sprites, ${(bytes / 1024).toFixed(0)} KB, in public/art/ (${left} files).`);
