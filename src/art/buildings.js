// Buildings in three-quarter map view: we see the front face and the roof, plus a thin
// darker side on the right, away from the light (DESIGN.md 5.3 rules 1 to 4).
// Every building has at least three details. Origin: bottom centre of the front face.
import { T } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { circ, g, line, path, poly, rect, shade, shadow, sign, tint } from './draw.js';

/** About a third of windows are lit with lamp-light, the rest are ink. Repeatable per id. */
export const lit = (id, i) => seeded(`${id}-w${i}`, 11) < 0.36;

export function windows(id, x, y, cols, rows, o = {}) {
  const w = o.w || 12;
  const h = o.h || 13;
  const gx = o.gx || 8;
  const gy = o.gy || 7;
  let out = '';
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const on = o.all || lit(id, r * cols + c + (o.offset || 0));
      out += rect(x + c * (w + gx), y + r * (h + gy), w, h, on ? T.lamp : T.ink, { r: o.r ?? 1.5, sw: 2 });
    }
  }
  return out;
}

export const door = (x, y, w = 13, h = 22, fill = T.ink) =>
  rect(x - w / 2, y - h, w, h, fill, { r: 2, sw: 2 }) + circ(x + w / 2 - 3.5, y - h / 2, 1.1, T.lamp, { sw: 0 });

/** The shared shell: front face, right side sliver, and a roof slab leaning back. */
export function shell(w, h, o = {}) {
  const wall = o.wall || T.moon;
  const roof = o.roof || T.experience;
  const rh = o.rh ?? Math.max(18, h * 0.42);
  const sideW = o.side ?? 9;
  const lean = o.lean ?? 12;
  const eave = 5;
  let out = shadow(sideW, 2, w / 2 + 8, 7);
  out += poly([[w / 2, -h], [w / 2 + sideW, -h - 5], [w / 2 + sideW, -4], [w / 2, 0]], shade(wall, 0.32));
  out += rect(-w / 2, -h, w, h, wall);
  if (o.flat) {
    out += poly([[-w / 2 - 3, -h], [-w / 2 + lean - 3, -h - rh], [w / 2 + lean + sideW, -h - rh], [w / 2 + sideW + 1, -h - 4], [w / 2 + 3, -h]], roof);
    out += line(-w / 2 + lean + 3, -h - rh + 5, w / 2 + lean + sideW - 6, -h - rh + 5, { sw: 1.5, op: 0.5 });
  } else {
    out += poly([[-w / 2 - eave, -h], [-w / 2 + lean, -h - rh], [w / 2 + lean + sideW - 2, -h - rh], [w / 2 + sideW + eave - 2, -h - 3], [w / 2 + eave, -h]], roof);
    out += poly([[w / 2 + eave, -h], [w / 2 + lean + sideW - 2, -h - rh], [w / 2 + sideW + eave - 2, -h - 3]], shade(roof, 0.28), { sw: 2 });
    out += line(-w / 2 + lean - 3, -h - rh * 0.5, w / 2 + lean * 0.4 + 2, -h - rh * 0.5, { sw: 1.5, op: 0.45 });
  }
  return out;
}

/** A house, 90 to 120 wu wide: door, windows, chimney, a plant. */
export function house(x, y, id, o = {}) {
  const w = o.w || 96;
  const h = o.h || 50;
  const rh = Math.max(18, h * 0.42);
  return g(x, y, [
    rect(w / 2 - 22, -h - rh - 12, 11, 20, shade(o.wall || T.moon, 0.2), { sw: 2.5 }),
    shell(w, h, o),
    windows(id, -w / 2 + 10, -h + 11, 2, 1, { gx: w - 44 }),
    door(0, 0, 14, 24, o.door || T.ink),
    circ(-w / 2 + 9, -5, 5, T.grass, { sw: 2 }),
    rect(-w / 2 + 5, -4, 8, 4, T.wood, { sw: 1.8 }),
    o.sign ? sign(0, -h + 8, o.sign, { size: 8 }) : '',
  ], { id: o.id || id });
}

/** A shop: striped awning, big lit window, sign, door. */
export function shop(x, y, id, o = {}) {
  const w = o.w || 100;
  const h = o.h || 54;
  const a = o.awning || T.experience;
  const stripes = [];
  const count = Math.round(w / 12);
  for (let i = 0; i < count; i += 1) {
    const sx = -w / 2 - 3 + (i * (w + 6)) / count;
    if (i % 2) stripes.push(rect(sx, -h + 20, (w + 6) / count, 11, T.moon, { sw: 0 }));
  }
  return g(x, y, [
    shell(w, h, { ...o, flat: true, rh: o.rh ?? 16 }),
    sign(0, -h + 18, o.sign || 'SHOP', { size: o.signSize || 10 }),
    rect(-w / 2 - 3, -h + 20, w + 6, 11, a, { r: 2 }),
    stripes.join(''),
    rect(-w / 2 - 3, -h + 20, w + 6, 11, 'none', { r: 2 }),
    rect(-w / 2 + 8, -22, w * 0.48, 16, lit(id, 0) || o.all ? T.lamp : T.ink, { r: 1.5, sw: 2 }),
    o.inWindow || '',
    door(w / 2 - 18, 0, 14, 23, o.door || shade(a, 0.3)),
    o.extra || '',
  ], { id: o.id || id });
}

/** A tower: tall, narrow, with a pointed cap and stacked windows. */
export function tower(x, y, id, o = {}) {
  const w = o.w || 44;
  const h = o.h || 110;
  const wall = o.wall || T.moon;
  const roof = o.roof || T.education;
  return g(x, y, [
    shadow(8, 2, w / 2 + 8, 6),
    poly([[w / 2, -h], [w / 2 + 8, -h - 4], [w / 2 + 8, -3], [w / 2, 0]], shade(wall, 0.32)),
    rect(-w / 2, -h, w, h, wall),
    poly([[-w / 2 - 5, -h], [0, -h - 30], [w / 2 + 12, -h - 3], [w / 2 + 5, -h]], roof),
    poly([[0, -h - 30], [w / 2 + 12, -h - 3], [w / 2 + 5, -h], [4, -h]], shade(roof, 0.28), { sw: 0 }),
    poly([[-w / 2 - 5, -h], [0, -h - 30], [w / 2 + 12, -h - 3], [w / 2 + 5, -h]], 'none'),
    windows(id, -6, -h + 12, 1, Math.max(2, Math.floor((h - 44) / 24)), { gy: 11 }),
    door(0, 0, 13, 22),
    line(0, -h - 30, 0, -h - 42, { sw: 2 }),
    circ(0, -h - 43, 2.5, T.lamp, { sw: 1.5 }),
    o.extra || '',
  ], { id: o.id || id });
}

/** A plain office or college block with a grid of windows. */
export function block(x, y, id, o = {}) {
  const w = o.w || 80;
  const h = o.h || 90;
  const cols = o.cols || Math.max(2, Math.floor((w - 12) / 20));
  const rows = o.rows || Math.max(2, Math.floor((h - 34) / 20));
  const gx = (w - 16 - cols * 12) / Math.max(1, cols - 1);
  return g(x, y, [
    shell(w, h, { ...o, flat: true, rh: o.rh ?? 14, roof: o.roof || shade(o.wall || T.moon, 0.15) }),
    windows(id, -w / 2 + 8, -h + 9, cols, rows, { gx, gy: 7 }),
    door(0, 0, 16, 20),
    o.sign ? sign(0, -h - 2, o.sign, { size: o.signSize || 9 }) : '',
    o.extra || '',
  ], { id: o.id || id });
}

/** A market stall or tent: awning on poles, counter, optional sign and goods. */
export function stall(x, y, id, o = {}) {
  const w = o.w || 46;
  const a = o.awning || T.experience;
  const b = o.awning2 || T.moon;
  const stripes = [];
  for (let i = 0; i < 5; i += 1) {
    const x0 = -w / 2 - 3 + (i * (w + 6)) / 5;
    const x1 = x0 + (w + 6) / 5;
    stripes.push(poly([[x0, -30], [x1, -30], [x1 - (i - 2) * 1.4 - 1.5, -41], [x0 - (i - 2) * 1.4 + 1.5, -41]], i % 2 ? b : a, { sw: 1.5 }));
  }
  return g(x, y, [
    shadow(3, 1, w / 2 + 4, 4.5),
    path(`M${-w / 2} -30L${-w / 2} 0M${w / 2} -30L${w / 2} 0`, 'none', { sw: 2.5 }),
    rect(-w / 2 - 2, -15, w + 4, 13, o.counter || T.wood, { r: 2, sw: 2.2 }),
    o.goods || '',
    stripes.join(''),
    path(`M${-w / 2 - 3} -30q${(w + 6) / 10} 5 ${(w + 6) / 5} 0t${(w + 6) / 5} 0t${(w + 6) / 5} 0t${(w + 6) / 5} 0t${(w + 6) / 5} 0`, 'none', { sw: 1.5, cls: 'flutter' }),
    o.sign ? sign(0, -43, o.sign, { size: o.signSize || 6.5, sw: 1.5 }) : '',
  ], { id: o.id || id });
}

/** A small hut or shed, about 54 wu wide: one lit window, a door, a chimney or vent. */
export function hut(x, y, id, o = {}) {
  const w = o.w || 54;
  const h = o.h || 33;
  const lit0 = lit(id, 0);
  return g(x, y, [
    shell(w, h, { wall: o.wall || T.moon, roof: o.roof || T.experience, rh: 18, side: 6, lean: 9 }),
    rect(-w / 2 + 6, -h + 9, 12, 12, lit0 ? T.lamp : T.ink),
    door(w / 2 - 15, 0, 12, 21, o.door || T.ink),
    rect(-6, -h - 30, 9, 15, shade(o.wall || T.moon, 0.2)),
  ], { id: o.id });
}
