// Drawings that belong only to the Projects island (DESIGN.md 6.2). Origin: base centre.
import { T } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, sign, tint } from './draw.js';
import { door, windows } from './buildings.js';

const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const snap = (v) => Math.round(v / 3) * 3;

// ---------- Ground ----------

/** A district floor: a flat slab with a two-tone check, or planks. (x, y) is the top left. */
export function floor(x, y, w, h, a, b, o = {}) {
  const t = o.tile || 36;
  let marks = '';
  if (o.boards) {
    for (let yy = y + 18; yy < y + h; yy += 18) {
      marks += line(x, yy, x + w, yy, { sw: 3, stroke: b });
      for (let xx = x + 30 + ((yy / 18) % 3) * 33; xx < x + w; xx += 99) marks += rect(xx, yy - 18, 3, 18, b, { sw: 0 });
    }
  } else {
    for (let r = 0; r * t < h; r += 1) {
      for (let c = r % 2; c * t < w; c += 2) marks += rect(x + c * t, y + r * t, Math.min(t, w - c * t), Math.min(t, h - r * t), b, { sw: 0 });
    }
  }
  return rect(x, y, w, h, a, { r: 12 }) + marks + rect(x, y, w, h, 'none', { r: 12 });
}

/** The outdoor range: a mown lawn, three targets on posts at different distances, and a dotted arc. */
export const outdoorRange = (x, y) =>
  g(x, y, [
    path('M-168 6Q-174 -84 -96 -108Q24 -132 132 -96Q180 -54 156 6Q60 42 -60 36Q-156 36 -168 6Z', T.grass),
    times(5, (i) => line(-138 + i * 60, -84 + (i % 2) * 6, -108 + i * 60, 18, { sw: 12, stroke: T.grassDark, op: 0.45 })),
    path('M-120 -12Q-18 -168 120 -66', 'none', { sw: 6, dash: '6 12', stroke: T.moon }),
    post(-42, -30, 33, 18), post(42, -48, 27, 15), post(114, -36, 24, 12),
    // the firing bench with a sandbag wall
    rect(-156, -24, 54, 12, T.wood), path('M-147 -12L-147 6M-111 -12L-111 6', 'none'),
    times(4, (i) => oval(-147 + i * 18, 18, 12, 7, T.sand)), times(3, (i) => oval(-138 + i * 18, 9, 12, 7, T.sand)),
    rect(-147, -33, 30, 9, T.night3),
  ]);

const post = (x, y, h, r) => oval(x, y, r, 4, T.shadow, { sw: 0 }) + rect(x - 3, y - h, 6, h, T.wood) + target(x, y - h - r + 3, r);

// ---------- Splat Lab ----------

/** The still life the lab photographs: a vase with flowers and two fruit. About 54s wide, 60s tall. */
export const stillLife = (x, y, s = 1) => {
  const p = (a, b) => `${snap(x + a * s)} ${snap(y + b * s)}`;
  const dot = (a, b, r, c) => circ(x + a * s, y + b * s, r * s, c);
  return [
    path(`M${p(-9, 0)}L${p(-7, -18)}Q${p(-16, -28)} ${p(-7, -33)}L${p(7, -33)}Q${p(16, -28)} ${p(7, -18)}L${p(9, 0)}Z`, T.education),
    rect(x - 8 * s, y - 20 * s, 16 * s, 4 * s, T.moon, { sw: 0 }),
    path(`M${p(-3, -33)}Q${p(-12, -42)} ${p(-10, -50)}M${p(2, -33)}Q${p(9, -42)} ${p(7, -52)}M${p(0, -33)}L${p(-1, -55)}`, 'none', { stroke: T.grass }),
    dot(-10, -50, 5, T.leadership), dot(7, -53, 5, T.experience), dot(-1, -57, 5, T.lamp),
    dot(20, -9, 9, T.experience), dot(34, -6, 6.5, T.lamp),
    line(x + 20 * s, y - 18 * s, x + 23 * s, y - 23 * s),
  ].join('');
};

/** The Splat Lab: a research building with a sawtooth roof, lit windows, dishes and its name. */
export function lab(x, y) {
  const w = 300;
  const h = 114;
  const tw = w / 4;
  const teeth = times(4, (i) => {
    const x0 = -w / 2 + i * tw;
    return (
      poly([[x0, -h], [x0, -h - 63], [x0 + tw, -h]], i % 2 ? T.education : T.experience) +
      poly([[x0, -h], [x0, -h - 63], [x0 + 21, -h - 63 + 15], [x0 + 21, -h]], i % 3 ? T.night3 : T.lamp) +
      line(x0 + 30, -h - 36, x0 + tw - 15, -h - 9, { sw: 3, op: 0.45 })
    );
  });
  const dish = (dx, dy, r) =>
    rect(dx - 3, dy - r, 6, r, T.moonSide) +
    path(`M${dx - r} ${dy - r * 1.9}Q${dx - r * 0.5} ${dy - r * 0.3} ${dx + r} ${dy - r}Q${dx + r * 0.2} ${dy - r * 2.2} ${dx - r} ${dy - r * 1.9}Z`, T.moon) +
    line(dx - 3, dy - r * 1.3, dx + r * 0.6, dy - r * 2.3) + circ(dx + r * 0.6, dy - r * 2.3, 4.5, T.lamp);
  return g(x, y, [
    shadow(18, 3, w / 2 + 12, 12),
    poly([[w / 2, -h], [w / 2 + 18, -h - 9], [w / 2 + 18, -6], [w / 2, 0]], shade(T.moon, 0.32)),
    teeth,
    dish(-99, -h - 45, 33), dish(114, -h - 36, 18),
    rect(-w / 2, -h, w, h, T.moon),
    rect(-w / 2 - 3, -h - 3, w + 6, 9, T.educationSide),
    // name board
    sign(-12, -h + 51, 'SPLAT LAB', { scale: 2, fill: T.night2, ink: T.lamp }),
    // ground floor: big windows, with desks and screens inside
    times(4, (i) => {
      const wx = -w / 2 + 12 + i * 54;
      return (
        rect(wx, -54, 45, 39, i === 2 ? T.night3 : T.lamp) +
        rect(wx + 9, -39, 18, 12, T.night2, { sw: 0 }) + rect(wx + 12, -36, 12, 6, T.education, { sw: 0 }) +
        rect(wx + 33, -33, 6, 18, T.night3, { sw: 0 }) + rect(wx + 30, -39, 12, 9, T.night3, { sw: 0 }) +
        rect(wx + 3, -24, 39, 3, T.wood, { sw: 0 }) + line(wx + 22.5, -54, wx + 22.5, -42)
      );
    }),
    door(108, 0, 39, 57, T.educationSide), rect(84, -69, 48, 9, T.experience), line(108, -54, 108, 0),
    windows('lab-top', 96, -102, 2, 1, { w: 18, h: 18, gx: 9, all: true }),
    // planting and pipes
    times(9, (i) => circ(-w / 2 + 12 + i * 24, -6, 9, i % 2 ? T.grass : T.grassDark)),
    path(`M${w / 2 - 6} ${-h + 6}L${w / 2 - 6} -12`, 'none', { sw: 6, stroke: T.moonSide }),
  ]);
}

/** A phone on a tripod pointing at a small still life (vase, fruit) on a plinth. */
export const captureRig = (x, y) =>
  g(x, y, [
    oval(6, 1, 75, 9, T.shadow, { sw: 0 }),
    path('M-54 -54L-75 0M-54 -54L-33 0M-54 -54L-54 -6', 'none', { sw: 6 }),
    rect(-69, -105, 33, 54, T.ink), rect(-63, -99, 21, 39, T.sea, { sw: 0 }),
    stillLife(-55, -63, 0.45),
    rect(-9, -36, 78, 36, T.moon), rect(-15, -45, 90, 9, T.moonSide),
    rect(-3, -30, 66, 3, T.moonSide, { sw: 0 }),
    stillLife(18, -45, 1.35),
    path('M-33 -81L-3 -81', 'none', { sw: 6, dash: '6 9', stroke: T.moon }),
  ]);

// The dull, broken copy of the still life, built from scattered square dots.
function noisyDots(left, top, w, h, cx, base, s) {
  const inside = (dx, dy) => {
    const a = (dx - cx) / s;
    const b = (dy - base) / s;
    const near = (px, py, r) => (a - px) ** 2 + (b - py) ** 2 < r * r;
    if (b <= 0 && b > -33 && Math.abs(a) < (b < -18 ? 12 : 9)) return T.education;
    if (near(20, -9, 10)) return T.experience;
    if (near(34, -6, 7)) return T.skills;
    if (near(-10, -50, 7)) return T.leadership;
    if (near(7, -53, 7)) return T.experience;
    if (near(-1, -57, 7)) return T.skills;
    if (b < -33 && b > -50 && Math.abs(a) < 5) return T.grass;
    return null;
  };
  const colours = [T.educationSide, T.experienceSide, T.night3, T.leadershipSide, T.line, T.skillsSide, T.cloud];
  let out = '';
  let k = 0;
  for (let yy = top; yy < top + h; yy += 6) {
    for (let xx = left; xx < left + w; xx += 6) {
      k += 1;
      const roll = seeded(`dot${k}`, 1);
      const c = inside(xx + 3, yy + 3);
      if (c && roll < 0.66) out += rect(xx, yy, 6, 6, shade(c, roll < 0.33 ? 0.12 : 0.32), { sw: 0 });
      else if (roll > 0.8) out += rect(xx + (roll > 0.9 ? 3 : 0), yy, roll > 0.93 ? 3 : 6, 6, colours[Math.floor(seeded(`dot${k}`, 2) * 6.99)], { sw: 0 });
    }
  }
  return out;
}

/** The giant billboard: the same still life, noisy on the left and clean on the right. */
export function billboard(x, y) {
  const w = 312;
  const h = 147;
  const top = -h - 60;
  return g(x, y, [
    shadow(14, 3, w / 2, 10),
    // legs and bracing
    path('M-132 -60L-99 0M-99 -60L-132 0M99 -60L132 0M132 -60L99 0', 'none'),
    rect(-141, -60, 15, 60, T.wood), rect(126, -60, 15, 60, T.wood),
    rect(-w / 2, top, w, h, T.moon),
    rect(-w / 2 + 9, top + 9, w / 2 - 9, h - 18, T.night2, { sw: 0 }),
    rect(0, top + 9, w / 2 - 9, h - 18, T.sea, { sw: 0 }),
    noisyDots(-w / 2 + 9, top + 9, w / 2 - 12, h - 18, -96, -81, 1.95),
    rect(0, -90, w / 2 - 9, 18, T.wood, { sw: 0 }), rect(0, -90, w / 2 - 9, 3, T.sand, { sw: 0 }),
    stillLife(48, -87, 1.95),
    rect(-3, top + 3, 6, h - 6, T.moon),
    rect(-w / 2, top, w, h, 'none', { sw: 6 }),
    // lamps over the board
    times(4, (i) => line(-117 + i * 78, top, -117 + i * 78, top - 12) + rect(-126 + i * 78, top - 18, 18, 9, T.lamp)),
    sign(0, -18, 'NOISY > CLEAN', { scale: 2 }),
  ]);
}

/** The GPU server shed: two racks of blinking lights behind glass, big fans and cables. */
export function gpuCabinet(x, y) {
  const fan = (cx, cy, r) =>
    circ(cx, cy, r, T.night3) + path(`M${cx} ${cy - r}L${cx} ${cy + r}M${cx - r} ${cy}L${cx + r} ${cy}M${cx - r * 0.7} ${cy - r * 0.7}L${cx + r * 0.7} ${cy + r * 0.7}`, 'none', { stroke: T.line }) + circ(cx, cy, 4.5, T.moon);
  const rack = (rx) =>
    rect(rx, -78, 36, 72, T.night2) +
    times(6, (r) => rect(rx + 3, -72 + r * 12, 30, 6, T.night3, { sw: 0 }) + times(3, (c) => rect(rx + 6 + c * 9, -72 + r * 12, 3, 3, [T.lamp, T.grass, T.education, T.experience][(r * 3 + c + (rx > 0 ? 1 : 0)) % 4], { sw: 0 })));
  return g(x, y, [
    shadow(12, 3, 75, 9),
    poly([[66, -96], [81, -105], [81, -6], [66, 0]], shade(T.moonSide, 0.32)),
    rect(-66, -96, 132, 96, T.moonSide),
    poly([[-75, -96], [-57, -123], [84, -123], [75, -96]], T.education),
    fan(-27, -126, 18), fan(36, -126, 18),
    rack(-57), rack(-12),
    rect(33, -78, 27, 78, T.educationSide), times(4, (i) => line(39, -66 + i * 9, 54, -66 + i * 9)), circ(39, -27, 3, T.lamp, { sw: 0 }),
    sign(0, -87, 'GPU', { scale: 2 }),
    path('M-66 -36Q-93 -30 -84 0', 'none', { sw: 6, stroke: T.night3 }),
  ]);
}

/** A long bench with stacks of papers, one held down by a mug, and a laptop. */
export const paperBench = (x, y) =>
  g(x, y, [
    oval(6, 1, 63, 8, T.shadow, { sw: 0 }),
    path('M-48 -27L-48 0M48 -27L48 0M-48 -12L48 -12', 'none', { sw: 6 }),
    rect(-60, -36, 120, 12, T.wood),
    times(4, (i) => rect(-51 + (i % 2) * 3, -42 - i * 6, 33, 6, T.moon)),
    rect(-45, -75, 18, 15, T.experience), path('M-27 -72L-21 -72L-21 -66L-27 -66', 'none'),
    times(2, (i) => rect(-9 + i * 3, -42 - i * 6, 24, 6, T.moon)),
    path('M21 -36L57 -36L54 -66L24 -66Z', T.night2), rect(30, -60, 18, 18, T.education, { sw: 0 }), rect(33, -54, 6, 6, T.lamp, { sw: 0 }),
  ]);

/** A depth-map poster on an easel: abstract bands from light to dark blue. */
export const depthPoster = (x, y) => {
  const bands = [tint(T.education, 0.6), tint(T.education, 0.3), T.education, T.educationSide, T.sea, T.night3];
  return g(x, y, [
    oval(6, 1, 45, 7, T.shadow, { sw: 0 }),
    path('M-30 -30L-42 0M30 -30L42 0M0 -30L0 -6', 'none', { sw: 6 }),
    rect(-48, -126, 96, 105, T.moon),
    bands.map((c, i) => rect(-39, -117 + i * 15, 78, 15, c, { sw: 0 })).join(''),
    path('M-39 -72Q-18 -108 6 -81Q21 -66 39 -87', 'none', { sw: 6, stroke: T.moon }),
    path('M-39 -45Q-12 -63 39 -42', 'none', { sw: 3, stroke: T.education }),
    rect(-54, -24, 108, 9, T.wood),
  ]);
};

// ---------- Star Harbour ----------

export const star = (x, y, r = 12, o = {}) => {
  const points = [];
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const k = i % 2 ? r * 0.48 : r;
    points.push([x + Math.cos(a) * k, y + Math.sin(a) * k]);
  }
  return poly(points, o.fill || T.lamp, { sw: o.sw ?? 3 });
};

/** A tower crane: wide lattice mast, lit cab, trussed jib and counterweight. */
export function crane(x, y, o = {}) {
  const h = o.h || 330;
  const jib = o.jib || 210;
  const c = o.fill || T.experience;
  let lattice = '';
  for (let yy = -h + 48; yy < -48; yy += 33) lattice += path(`M-18 ${yy}L18 ${yy + 33}M18 ${yy}L-18 ${yy + 33}M-18 ${yy}L18 ${yy}`, 'none');
  const truss = times(Math.floor((jib + 69) / 27), (i) => {
    const x0 = -jib + 6 + i * 27;
    return path(`M${x0} ${-h + 12}L${x0 + 13} ${-h - 12}L${x0 + 27} ${-h + 12}`, 'none');
  });
  return g(x, y, [
    shadow(12, 3, 60, 12),
    rect(-48, -24, 96, 24, T.moonSide), rect(-36, -39, 72, 15, T.night3),
    times(5, (i) => rect(-45 + i * 21, -15, 9, 9, i % 2 ? T.lamp : T.ink, { sw: 0 })),
    rect(-21, -h + 30, 42, h - 69, c), lattice,
    path(`M0 ${-h - 57}L${-jib + 9} ${-h - 12}M0 ${-h - 57}L78 ${-h - 12}`, 'none'),
    rect(-9, -h - 57, 18, 45, c),
    rect(-jib, -h - 12, jib + 84, 27, c), truss,
    rect(48, -h + 15, 45, 30, T.night3), line(48, -h + 30, 93, -h + 30, { stroke: T.line }),
    rect(-33, -h + 15, 66, 45, T.moon), rect(-24, -h + 24, 24, 21, T.lamp), rect(9, -h + 24, 15, 21, T.night3),
    rect(-jib, -h + 15, 18, 9, T.night3),
    circ(0, -h - 60, 6, T.lamp),
  ]);
}

/** The cable and star that hang from a crane's jib. Origin: where the cable meets the jib. */
export const craneLoad = (len = 140, r = 30) =>
  line(0, 0, 0, len - 12, { sw: 3 }) + rect(-6, len - 18, 12, 12, T.moonSide) +
  path(`M0 ${len - 6}L${-r * 0.6} ${len + r * 0.55}M0 ${len - 6}L${r * 0.6} ${len + r * 0.55}`, 'none') +
  star(0, len + r, r) + circ(0, len + r, r * 0.24, T.moon, { sw: 0 });

/** A tall striped lighthouse on a rock, with a keeper's door. Its beam is a separate part. */
export function lighthouse(x, y, o = {}) {
  const h = o.h || 216;
  const a = o.a || T.education;
  const stripes = times(6, (i) => {
    const y0 = -h + (i * h) / 6;
    const w0 = 27 + i * 3;
    return poly([[-w0, y0], [w0, y0], [w0 + 3, y0 + h / 6], [-w0 - 3, y0 + h / 6]], i % 2 ? T.moon : a);
  });
  return g(x, y, [
    shadow(12, 6, 66, 12),
    path('M-63 9Q-66 -21 -33 -24L33 -24Q69 -18 63 9Z', T.contactSide),
    stripes,
    poly([[18, -h], [27, -h], [45, -6], [30, -6]], T.shadow, { sw: 0 }),
    windows('light', -6, -h + 45, 1, 3, { w: 12, h: 15, gy: 33, all: true }),
    rect(-39, -h - 9, 78, 9, T.night3), times(7, (i) => line(-36 + i * 12, -h - 21, -36 + i * 12, -h - 9)), line(-39, -h - 21, 39, -h - 21),
    rect(-24, -h - 48, 48, 39, T.lamp), line(-9, -h - 48, -9, -h - 9), line(9, -h - 48, 9, -h - 9),
    path(`M-33 ${-h - 48}Q0 ${-h - 90} 33 ${-h - 48}Z`, a),
    line(0, -h - 69, 0, -h - 87), circ(0, -h - 87, 4.5, T.lamp),
    door(0, -3, 24, 36, T.wood),
  ]);
}

/** The lighthouse beam: a flat, see-through wedge. Origin: the lamp. */
export const beam = (len = 360, spread = 63) =>
  poly([[0, 0], [len, -spread], [len, spread]], T.moon, { sw: 0, op: 0.4 });

/** A constellation: eight lamp-light stars joined by dotted lines. */
export function constellation(x, y) {
  const pts = [[0, 48], [66, 6], [138, 39], [210, -9], [189, 81], [285, 45], [345, -15], [390, 45]];
  const links = [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [5, 6], [5, 7]];
  return g(x, y, [
    links.map(([a, b]) => line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], { sw: 3, dash: '3 9', stroke: T.moon })).join(''),
    pts.map(([px, py], i) => star(px, py, i % 3 === 0 ? 21 : 15)).join(''),
  ]);
}

/** Cargo containers in a stack, each a ribbed box; the labelled ones say STAR. Listed bottom up. */
export const containers = (x, y, stack) =>
  g(x, y, [
    shadow(9, 2, 60, 8),
    stack.map(([fill, label], i) => {
      const by = -i * 45;
      const dx = i % 2 ? 9 : 0;
      return (
        poly([[dx + 51, by - 45], [dx + 60, by - 51], [dx + 60, by - 6], [dx + 51, by]], shade(fill, 0.32)) +
        poly([[dx - 51, by - 45], [dx - 42, by - 51], [dx + 60, by - 51], [dx + 51, by - 45]], tint(fill, 0.25)) +
        rect(dx - 51, by - 45, 102, 45, fill) +
        times(8, (k) => rect(dx - 42 + k * 12, by - 39, 3, 33, shade(fill, 0.3), { sw: 0 })) +
        (label ? sign(dx, by - 9, label) : '')
      );
    }).join(''),
  ]);

/** A big moored boat: hull, deckhouse, mast with a sail or a funnel, lantern and wake. */
export const boat = (x, y, hull, o = {}) =>
  g(x, y, [
    path('M-72 21q12 -9 24 0t24 0M24 24q12 -9 24 0t24 0', 'none', { sw: 3, stroke: T.moon, op: 0.55 }),
    o.sail
      ? line(-6, -12, -6, -123, { sw: 6 }) + path('M0 -117L48 -30L0 -30Z', T.moon) + path('M-12 -102L-48 -30L-12 -30Z', o.sail) + poly([[-6, -123], [18, -114], [-6, -108]], T.experience)
      : rect(-36, -48, 57, 36, T.moon) + windows('boat', -27, -39, 2, 1, { w: 15, h: 15, gx: 12, all: true }) + rect(-21, -75, 21, 27, T.experience) + rect(-21, -75, 21, 9, T.night3),
    path('M-66 -15L66 -18L48 15L-51 15Z', hull),
    path('M-60 -3L59 -6', 'none', { sw: 6, stroke: T.moon }),
    line(51, -18, 51, -39), rect(45, -39, 12, 12, T.lamp),
    times(3, (i) => circ(-33 + i * 30, 6, 4.5, T.moon)),
  ], { cls: 'boat' });

export const fog = (x, y, w = 90) =>
  path(`M${x - w / 2} ${y}q${w * 0.1} -24 ${w * 0.3} -15q${w * 0.15} -21 ${w * 0.35} -6q${w * 0.2} -9 ${w * 0.35} 21q${-w * 0.2} 18 ${-w * 0.5} 12q${-w * 0.3} 9 ${-w * 0.5} -12z`, T.moon, { sw: 0, op: 0.5 });

// ---------- The Arcade ----------

/** One round target: rings of coral and moon. */
export const target = (x, y, r = 18) =>
  circ(x, y, r, T.experience) + circ(x, y, r * 0.66, T.moon, { sw: 0 }) + circ(x, y, r * 0.32, T.experience, { sw: 0 });

/** The shooting-gallery booth: striped awning, sign "ARCADE", dark back wall for the targets. */
export function arcadeBooth(x, y) {
  const w = 324;
  const n = 12;
  const sw = (w + 30) / n;
  const stripes = times(n, (i) => {
    const x0 = -w / 2 - 15 + i * sw;
    const c = i % 2 ? T.moon : T.experience;
    return (
      poly([[x0, -147], [x0 + sw, -147], [x0 + sw - (i - n / 2 + 1) * 2.4, -186], [x0 - (i - n / 2) * 2.4, -186]], c) +
      path(`M${x0} -147q${sw / 2} 24 ${sw} 0z`, c)
    );
  });
  return g(x, y, [
    shadow(18, 3, w / 2 + 12, 12),
    poly([[w / 2, -150], [w / 2 + 18, -159], [w / 2 + 18, -6], [w / 2, 0]], shade(T.education, 0.35)),
    rect(-w / 2, -150, w, 150, T.education),
    rect(-w / 2 + 24, -144, w - 48, 105, T.night),
    rect(-w / 2 + 24, -102, w - 48, 9, T.wood), rect(-w / 2 + 24, -54, w - 48, 9, T.wood),
    // prize shelves in the side posts
    times(3, (i) => plush(-w / 2 + 12, -99 + i * 33) + plush(w / 2 - 12, -99 + i * 33)),
    rect(-w / 2 - 12, -42, w + 24, 15, T.wood),
    times(6, (i) => rect(-w / 2 + 12 + i * 51, -21, 36, 15, i % 2 ? T.moon : T.experience) + star(-w / 2 + 30 + i * 51, -13.5, 7.5)),
    // cork guns resting on the counter
    times(3, (i) => rect(-105 + i * 96, -51, 33, 9, T.night3) + rect(-99 + i * 96, -45, 9, 12, T.wood)),
    stripes,
    rect(-129, -249, 258, 63, T.night2),
    sign(0, -189, 'ARCADE', { scale: 3 }),
    times(15, (i) => rect(-126 + i * 18, -252, 6, 6, i % 2 ? T.lamp : T.moon)),
    line(-w / 2 - 6, -186, -w / 2 - 6, -222), line(w / 2 + 6, -186, w / 2 + 6, -222),
    poly([[-w / 2 - 6, -222], [-w / 2 + 21, -213], [-w / 2 - 6, -204]], T.lamp), poly([[w / 2 + 6, -222], [w / 2 - 21, -213], [w / 2 + 6, -204]], T.lamp),
  ]);
}

/** The indoor range: a long low building with a door, high windows and the "RANGE 2" sign. */
export const rangeHall = (x, y) =>
  g(x, y, [
    shadow(14, 3, 102, 10),
    poly([[93, -93], [108, -102], [108, -6], [93, 0]], shade(T.about, 0.35)),
    rect(-93, -93, 186, 93, T.about),
    path('M-102 -93Q-90 -150 0 -153Q102 -150 108 -96L93 -93Z', T.experience),
    path('M-72 -96Q-60 -135 -18 -150M-24 -96Q-15 -132 18 -153M30 -96Q42 -129 57 -144', 'none', { op: 0.45 }),
    sign(0, -66, 'RANGE 2', { scale: 2 }),
    windows('range', -81, -57, 2, 1, { w: 27, h: 24, gx: 9, all: true }),
    door(18, 0, 36, 54, T.night3), line(18, -54, 18, 0),
    circ(63, -33, 21, T.moon), target(63, -33, 15),
  ]);

/** A scoreboard with blank boxes: no invented scores. */
export const scoreboard = (x, y) =>
  g(x, y, [
    oval(6, 1, 45, 7, T.shadow, { sw: 0 }),
    rect(-39, -36, 9, 36, T.wood), rect(30, -36, 9, 36, T.wood),
    rect(-51, -111, 102, 78, T.night2),
    times(3, (r) => star(-36, -93 + r * 21, 9) + times(3, (c) => rect(-21 + c * 23, -102 + r * 21, 18, 15, T.moon, { sw: 0 }))),
    times(4, (i) => circ(-36 + i * 24, -117, 6, i % 2 ? T.experience : T.lamp)),
  ]);

/** A control desk with a laptop showing a level grid. */
export const controlDesk = (x, y) =>
  g(x, y, [
    oval(6, 1, 60, 8, T.shadow, { sw: 0 }),
    rect(-54, -39, 108, 39, T.wood), rect(-60, -48, 120, 9, T.moon),
    line(-18, -39, -18, 0), line(18, -39, 18, 0),
    rect(-36, -108, 72, 54, T.night2), poly([[-42, -48], [42, -48], [36, -54], [-36, -54]], T.moonSide),
    times(4, (i) => line(-30, -96 + i * 12, 30, -96 + i * 12, { stroke: T.about })),
    times(5, (i) => line(-24 + i * 12, -102, -24 + i * 12, -60, { stroke: T.about })),
    rect(-21, -93, 9, 9, T.lamp, { sw: 0 }), rect(3, -81, 9, 9, T.experience, { sw: 0 }), rect(15, -69, 9, 9, T.grass, { sw: 0 }),
    rect(42, -63, 12, 15, T.experience),
  ]);

/** A prize plush: an original round creature with two small ears. Not a known character. */
export const plush = (x, y) =>
  pix(x, y, ['.K...K.', 'KMK.KMK', 'KMMMMMK', 'KMKMKMK', 'KMMMMMK', '.KMMMK.', '..KKK..'], { K: T.ink, M: T.leadership });

// ---------- Neighbourhood buildings and clutter ----------

/** A supporting building. o.roofType: 'gable', 'flat' or 'barrel'; o.front: 'shop', 'garage' or 'house'. */
export function shed(x, y, id, o = {}) {
  const w = o.w || 108;
  const h = o.h || 66;
  const wall = o.wall || T.moon;
  const roof = o.roof || T.education;
  const hw = w / 2;
  let top;
  if (o.roofType === 'flat') {
    top = poly([[-hw - 6, -h], [-hw + 9, -h - 30], [hw + 15, -h - 30], [hw + 6, -h]], roof) +
      rect(-hw + 18, -h - 27, 27, 18, T.moonSide) + circ(-hw + 31, -h - 18, 6, T.night3) + rect(hw - 27, -h - 39, 12, 27, T.moonSide);
  } else if (o.roofType === 'barrel') {
    top = path(`M${-hw - 6} ${-h}Q${-hw + 6} ${-h - 54} 0 ${-h - 54}Q${hw + 12} ${-h - 51} ${hw + 12} ${-h - 3}L${hw + 6} ${-h}Z`, roof) +
      times(4, (i) => path(`M${-hw + 15 + i * (w / 4)} ${-h - 3}q3 -36 21 -48`, 'none', { op: 0.45 }));
  } else {
    top = rect(hw - 30, -h - 60, 15, 30, shade(wall, 0.2)) +
      poly([[-hw - 9, -h], [-hw + 15, -h - 45], [hw + 9, -h - 45], [hw + 18, -h - 3], [hw + 9, -h]], roof) +
      poly([[hw + 9, -h], [hw + 9, -h - 45], [hw + 18, -h - 3]], shade(roof, 0.28)) +
      times(2, (i) => line(-hw + 3 + i * 9, -h - 15 - i * 15, hw + 12 - i * 3, -h - 15 - i * 15, { op: 0.45 }));
  }
  let front;
  if (o.front === 'garage') {
    front = rect(-hw + 12, -h + 18, w - 51, h - 18, T.night3) + times(4, (i) => line(-hw + 12, -h + 27 + i * 9, hw - 39, -h + 27 + i * 9, { stroke: T.line })) +
      door(hw - 18, 0, 21, 39, T.wood) + rect(-hw + 12, -h + 6, w - 51, 9, T.lamp);
  } else if (o.front === 'shop') {
    front = rect(-hw + 9, -h + 30, w - 48, 27, T.lamp) + times(3, (i) => rect(-hw + 18 + i * ((w - 66) / 2), -h + 45, 12, 12, [T.experience, T.about, T.leadership][i], { sw: 0 })) +
      door(hw - 18, 0, 21, 39, shade(roof, 0.3)) +
      rect(-hw - 6, -h + 12, w + 12, 15, o.awning || T.experience) + times(Math.floor(w / 24), (i) => rect(-hw + 6 + i * 24, -h + 12, 12, 15, T.moon));
  } else {
    front = windows(id, -hw + 12, -h + 12, Math.max(2, Math.floor((w - 45) / 30)), 1, { w: 18, h: 21, gx: 12 }) +
      door(hw - 21, 0, 21, 36, T.wood) + rect(-hw + 9, -h + 36, 24, 6, T.wood) + circ(-hw + 15, -h + 33, 4.5, T.grass) + circ(-hw + 27, -h + 33, 4.5, T.grass);
  }
  return g(x, y, [
    shadow(12, 3, hw + 9, 9),
    poly([[hw, -h], [hw + 12, -h - 6], [hw + 12, -5], [hw, 0]], shade(wall, 0.32)),
    rect(-hw, -h, w, h, wall),
    top,
    front,
  ]);
}

/** A wooden cable drum lying on its side, with a loose end. */
export const cableDrum = (x, y, c = T.night3) =>
  g(x, y, oval(3, 0, 24, 5, T.shadow, { sw: 0 }) + circ(0, -18, 18, T.wood) + circ(0, -18, 12, c) + circ(0, -18, 5, T.sand) + path('M12 -9q12 9 24 6', 'none', { sw: 3 }));

/** A satellite dish on a ground mount. */
export const groundDish = (x, y) =>
  g(x, y, [
    oval(3, 0, 24, 5, T.shadow, { sw: 0 }),
    path('M-12 0L0 -27L12 0', 'none', { sw: 6 }),
    path('M-30 -57Q-18 -18 30 -36Q9 -72 -30 -57Z', T.moon),
    line(0, -42, 18, -63), circ(18, -63, 4.5, T.lamp),
  ]);

/** A spare camera tripod or a survey stand. */
export const tripodProp = (x, y) =>
  g(x, y, path('M0 -30L-15 0M0 -30L15 0M0 -30L3 -3', 'none', { sw: 3 }) + rect(-12, -45, 24, 15, T.night3) + circ(6, -37.5, 4.5, T.education));

/** A run of picket fence. */
export const fence = (x, y, w = 90) =>
  g(x, y, [
    rect(-w / 2, -18, w, 3, T.moonSide), rect(-w / 2, -9, w, 3, T.moonSide),
    times(Math.floor(w / 15) + 1, (i) => rect(-w / 2 + i * 15 - 3, -24, 6, 24, T.moon)),
  ]);
