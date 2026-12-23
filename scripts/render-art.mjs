// Turns every drawing into pixel sprites. Runs before `astro dev` and `astro build`.
//
// The drawings are hand-written SVG (src/art/). Each is rendered with hard edges at one
// sprite pixel per PX world units, saved as a small lossless WebP in public/art/, and shown scaled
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
import { T } from '../src/data/tokens.js';
import { FIT, ISLANDS, ROUTES, WORLD } from '../src/data/islands.js';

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
  // Reduced to 128 colours first, then stored as lossless WebP so no pixel changes again.
  const png = await sharp(Buffer.from(svg), { density: 72 })
    .png({ palette: true, colours: 128, dither: 0 })
    .toBuffer();
  const webp = await sharp(png).webp({ lossless: true, effort: 6 }).toBuffer();
  const hash = createHash('sha256').update(webp).digest('hex').slice(0, 8);
  const file = `${name}.${hash}.webp`;
  await writeFile(OUT + file, webp);
  bytes += webp.length;
  files += 1;
  return { src: `/art/${file}`, x, y, w: w * px, h: h * px, bytes: webp.length };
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
  const pins = [];
  for (const p of drawn.pins) {
    // The panel's picture: the pinned element on its own, in a 16:10 frame.
    const shot = p.shot ? await sprite(`shot-${p.item}`, p.shot.svg, [-p.shot.w / 2, -p.shot.h + 18, p.shot.w, p.shot.h]) : null;
    pins.push({ item: p.item, x: p.x, y: p.y, shot: shot && { src: shot.src, w: shot.w, h: shot.h } });
  }
  art.islands[meta.slug] = { still, movers, pins, labels: drawn.labels, count: drawn.count, kinds: drawn.kinds };
}

// Sea and sky: each kind is drawn once and placed many times.
for (const s of seaSprites()) {
  art.sea[s.name] = await sprite(`sea-${s.name}`, s.body, s.box);
}

// Background tiles: flat colour with one square dot, repeated by CSS.
const tile = (fill, dot) => `<rect width="60" height="60" fill="${fill}" stroke="none"/><rect x="27" y="27" width="6" height="6" fill="${dot}" stroke="none"/>`;
art.tiles = {
  sea: await sprite('tile-sea', tile(T.sea, T.seaDot), [0, 0, 60, 60]),
  night: await sprite('tile-night', tile(T.night, T.night3), [0, 0, 60, 60]),
};

// The whole map as one picture, for visitors without JavaScript (DESIGN.md 10.4).
{
  const width = Math.round(FIT.w / PX);
  const height = Math.round(FIT.h / PX);
  const layers = [];
  for (const meta of ISLANDS) {
    const still = art.islands[meta.slug].still;
    const left = Math.round((meta.x + still.x - FIT.x) / PX);
    const top = Math.round((meta.y + still.y - FIT.y) / PX);
    if (left < 0 || top < 0) continue;
    layers.push({ input: OUT + still.src.split('/').pop(), left, top });
  }
  const webp = await sharp({ create: { width, height, channels: 3, background: T.sea } }).composite(layers).webp({ lossless: true, effort: 6 }).toBuffer();
  const file = `overview.${createHash('sha256').update(webp).digest('hex').slice(0, 8)}.webp`;
  await writeFile(OUT + file, webp);
  art.overview = { src: `/art/${file}`, w: width, h: height, bytes: webp.length };
}

// Sea routes: dotted ink lines between islands, one sprite for the whole world.
const routes = ROUTES.map(([a, b]) => {
  const p = ISLANDS[a - 1];
  const q = ISLANDS[b - 1];
  const mx = (p.x + q.x) / 2 + (q.y - p.y) * 0.08;
  const my = (p.y + q.y) / 2 - (q.x - p.x) * 0.08;
  return `<path d="M${p.x} ${p.y}Q${mx} ${my} ${q.x} ${q.y}" fill="none" stroke="${T.ink}" stroke-width="6" stroke-dasharray="6 30" stroke-linecap="butt" opacity="0.7"/>`;
}).join('');
art.routes = await sprite('routes', routes, [0, 0, WORLD.w, WORLD.h], 6);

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
