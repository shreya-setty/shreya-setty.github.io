// Drawings that belong only to the Projects island (DESIGN.md 6.2). Origin: base centre.
import { T } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, sign } from './draw.js';
import { door, windows } from './buildings.js';

/** The still life the Splat Lab photographs: a vase and two fruit. */
export const stillLife = (x, y, s = 1) =>
  g(x, y, [
    path('M-9 0L-7 -18Q-13 -26 -6 -32L6 -32Q13 -26 7 -18L9 0Z', T.education),
    path('M-3 -32Q-8 -44 -1 -50M2 -32Q8 -42 4 -52', 'none', { stroke: T.grassDark }),
    circ(-1, -51, 4, T.leadership), circ(5, -53, 4, T.lamp),
    circ(19, -7, 8, T.experience), circ(31, -5, 6, T.lamp),
  ], { t: s !== 1 ? `scale(${s})` : undefined });

/** Lab with a sawtooth roof, big windows, a satellite dish and the sign "LAB". 260 wu wide. */
export function lab(x, y) {
  const w = 258;
  const h = 78;
  const teeth = [];
  for (let i = 0; i < 4; i += 1) {
    const x0 = -w / 2 + i * (w / 4);
    teeth.push(poly([[x0, -h], [x0, -h - 42], [x0 + w / 4, -h]], T.experience));
    teeth.push(poly([[x0, -h], [x0, -h - 42], [x0 + 15, -h - 42], [x0 + 15, -h]], i % 2 ? T.ink : T.lamp));
  }
  return g(x, y, [
    shadow(14, 3, w / 2 + 10, 9),
    poly([[w / 2, -h], [w / 2 + 12, -h - 6], [w / 2 + 12, -5], [w / 2, 0]], shade(T.moon, 0.32)),
    rect(-w / 2, -h, w, h, T.moon),
    teeth.join(''),
    windows('lab', -w / 2 + 15, -h + 15, 5, 1, { w: 27, h: 30, gx: 9 }),
    rect(-w / 2 + 15, -h + 15 + 39, 171, 6, T.moonSide, { sw: 0 }),
    door(96, 0, 30, 45, T.educationSide),
    sign(96, -51, 'LAB', { scale: 1 }),
    // satellite dish on the roof
    line(-84, -h - 30, -84, -h - 51), path(`M-105 ${-h - 66}Q-84 ${-h - 36} -63 ${-h - 66}Z`, T.moon), line(-84, -h - 60, -75, -h - 75), circ(-75, -h - 76, 3, T.lamp, { sw: 0 }),
    // plant and a vent
    circ(-w / 2 + 6, -6, 7, T.grass), rect(w / 2 - 36, -h + 9, 21, 12, T.educationSide),
  ]);
}

/** A phone on a tripod pointing at the still life on a plinth. */
export const captureRig = (x, y) =>
  g(x, y, [
    oval(3, 1, 24, 5, T.shadow, { sw: 0 }),
    path('M-30 -30L-42 0M-30 -30L-18 0M-30 -30L-30 0', 'none'),
    rect(-39, -57, 18, 30, T.ink, { sw: 0 }), rect(-36, -54, 12, 21, T.about, { sw: 0 }),
    rect(12, -18, 39, 18, T.moon), rect(9, -24, 45, 6, T.moonSide),
    stillLife(24, -24, 0.75),
    path('M-18 -42L9 -42', 'none', { dash: '3 6' }),
  ]);

/** The giant billboard: the same still life, noisy on the left and clean on the right. */
export function billboard(x, y) {
  const w = 186;
  const h = 102;
  let noise = '';
  const colours = [T.educationSide, T.experienceSide, T.night3, T.leadershipSide, T.line, T.skillsSide];
  for (let i = 0; i < 170; i += 1) {
    const nx = -w / 2 + 6 + Math.floor(seeded(`n${i}`, 1) * 27) * 3;
    const ny = -h - 39 + 6 + Math.floor(seeded(`n${i}`, 2) * 29) * 3;
    noise += rect(nx, ny, 3, 3, colours[i % colours.length], { sw: 0 });
  }
  return g(x, y, [
    shadow(10, 3, w / 2, 7),
    rect(-w / 2 + 18, -42, 9, 42, T.wood), rect(w / 2 - 27, -42, 9, 42, T.wood),
    rect(-w / 2, -h - 42, w, h, T.night2, { sw: 3 }),
    rect(0, -h - 39, w / 2 - 3, h - 6, T.sea, { sw: 0 }),
    // noisy half: the still life in dull colours, broken up by scattered dots
    g(-48, -57, stillLife(-9, 0, 1.2), { t: 'translate(0 0)' }).replaceAll(T.education, T.educationSide).replaceAll(T.experience, T.experienceSide).replaceAll(T.lamp, T.skillsSide).replaceAll(T.leadership, T.leadershipSide),
    noise,
    // clean half
    stillLife(36, -57, 1.2),
    line(0, -h - 42, 0, -42),
    rect(-w / 2, -h - 42, w, h, 'none', { sw: 3 }),
    sign(0, -18, 'NOISY > CLEAN'),
  ]);
}

export const gpuCabinet = (x, y) =>
  g(x, y, [
    shadow(5, 2, 24, 5),
    poly([[21, -66], [30, -72], [30, -4], [21, 0]], shade(T.moonSide, 0.3)),
    rect(-21, -66, 42, 66, T.moonSide),
    circ(0, -45, 12, T.night3), path('M0 -57L0 -33M-12 -45L12 -45', 'none', { stroke: T.line }),
    rect(-15, -27, 6, 6, T.lamp, { sw: 0 }), rect(-6, -27, 6, 6, T.grass, { sw: 0 }), rect(3, -27, 6, 6, T.lamp, { sw: 0 }),
    path('M-15 -15L15 -15M-15 -9L15 -9', 'none'),
    sign(0, -72, 'GPU'),
  ]);

/** A bench with a stack of papers held down by a mug, and a laptop. */
export const paperBench = (x, y) =>
  g(x, y, [
    oval(3, 1, 36, 5, T.shadow, { sw: 0 }),
    path('M-27 -15L-27 0M27 -15L27 0', 'none'),
    rect(-36, -21, 72, 9, T.wood),
    rect(-27, -27, 21, 6, T.moon), rect(-24, -30, 21, 6, T.moon),
    rect(-18, -39, 9, 9, T.experience), path('M-9 -36L-6 -36L-6 -33L-9 -33', 'none'),
    path('M9 -21L27 -21L24 -36L12 -36Z', T.education),
  ]);

/** A depth-map poster on an easel: abstract bands from light to dark blue. */
export const depthPoster = (x, y) =>
  g(x, y, [
    oval(3, 1, 21, 4, T.shadow, { sw: 0 }),
    path('M-15 -9L-21 0M15 -9L21 0M0 -9L0 0', 'none'),
    rect(-24, -66, 48, 57, T.moon),
    rect(-18, -60, 36, 9, '#9DB7C7', { sw: 0 }), rect(-18, -51, 36, 9, T.education, { sw: 0 }),
    rect(-18, -42, 36, 9, T.educationSide, { sw: 0 }), rect(-18, -33, 36, 9, T.sea, { sw: 0 }), rect(-18, -24, 36, 9, T.night3, { sw: 0 }),
    path('M-18 -45Q0 -60 18 -39', 'none', { stroke: T.moon }),
  ]);

export const star = (x, y, r = 12, o = {}) => {
  const points = [];
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const k = i % 2 ? r * 0.45 : r;
    points.push([x + Math.cos(a) * k, y + Math.sin(a) * k]);
  }
  return poly(points, o.fill || T.lamp, { sw: o.sw ?? 3 });
};

/** A crane: lattice mast, cab, long jib. The cable and star are a separate moving part. */
export function crane(x, y, o = {}) {
  const h = o.h || 300;
  const jib = o.jib || 190;
  const c = o.fill || T.experience;
  let lattice = '';
  for (let yy = -h + 30; yy < -24; yy += 24) lattice += path(`M-9 ${yy}L9 ${yy + 24}M9 ${yy}L-9 ${yy + 24}`, 'none');
  return g(x, y, [
    shadow(8, 3, 36, 8),
    rect(-30, -15, 60, 15, T.moonSide),
    rect(-12, -h + 24, 24, h - 39, c), lattice,
    rect(-21, -h, 42, 30, T.moon), rect(-15, -h + 6, 15, 12, T.lamp),
    poly([[-jib, -h + 9], [-jib, -h - 3], [60, -h - 3], [60, -h + 9]], c),
    path(`M0 ${-h - 30}L${-jib + 6} ${-h - 3}M0 ${-h - 30}L54 ${-h - 3}M0 ${-h - 30}L0 ${-h}`, 'none'),
    rect(39, -h + 9, 27, 21, T.night3),
    circ(0, -h - 31, 4, T.lamp, { sw: 0 }),
  ]);
}

/** The cable and star that hang from a crane's jib. Origin: where the cable meets the jib. */
export const craneLoad = (len = 110) =>
  line(0, 0, 0, len) + path(`M-9 ${len}L0 ${len - 9}L9 ${len}`, 'none') + star(0, len + 18, 18);

/** A striped lighthouse. Its beam is a separate moving part. */
export function lighthouse(x, y, o = {}) {
  const h = o.h || 150;
  const a = o.a || T.education;
  const stripes = [];
  for (let i = 0; i < 5; i += 1) {
    const y0 = -h + (i * h) / 5;
    const w0 = 15 + (i * 9) / 5;
    const w1 = 15 + ((i + 1) * 9) / 5;
    stripes.push(poly([[-w0, y0], [w0, y0], [w1, y0 + h / 5], [-w1, y0 + h / 5]], i % 2 ? T.moon : a));
  }
  return g(x, y, [
    shadow(8, 3, 30, 7),
    stripes.join(''),
    poly([[9, -h], [15, -h], [24, 0], [15, 0]], T.shadow, { sw: 0 }),
    rect(-21, -h - 6, 42, 6, T.night3),
    rect(-12, -h - 30, 24, 24, T.lamp),
    path(`M-12 ${-h - 30}L0 ${-h - 45}L12 ${-h - 30}Z`, a),
    line(0, -h - 45, 0, -h - 54),
    door(0, 0, 12, 21),
  ]);
}

/** The lighthouse beam: a flat, see-through wedge. Origin: the lamp. */
export const beam = (len = 330, spread = 54) =>
  poly([[0, 0], [len, -spread], [len, spread]], T.moon, { sw: 0, op: 0.4 });

/** A constellation: lamp-light stars joined by dotted lines. */
export function constellation(x, y) {
  const pts = [[0, 30], [54, 0], [108, 24], [162, -12], [150, 54], [222, 30], [264, -18], [300, 36]];
  const links = [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [5, 6], [5, 7]];
  return g(x, y, [
    links.map(([a, b]) => line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], { dash: '3 9', stroke: T.moon })).join(''),
    pts.map(([px, py], i) => star(px, py, i % 3 === 0 ? 12 : 9)).join(''),
  ]);
}

/** A wooden quay deck, drawn flat on the ground. */
export const quay = (x, y, w, h) =>
  g(x, y, rect(-w / 2, -h / 2, w, h, T.wood) + path(Array.from({ length: Math.floor(h / 15) }, (_, i) => `M${-w / 2} ${-h / 2 + (i + 1) * 15}L${w / 2} ${-h / 2 + (i + 1) * 15}`).join(''), 'none', { op: 0.5 }));

export const fog = (x, y, w = 90) =>
  path(`M${x - w / 2} ${y}q${w * 0.1} -15 ${w * 0.3} -9q${w * 0.15} -15 ${w * 0.35} -3q${w * 0.2} -6 ${w * 0.35} 12q${-w * 0.2} 12 ${-w * 0.5} 9q${-w * 0.3} 6 ${-w * 0.5} -9z`, T.moon, { sw: 0, op: 0.5 });

/** One round target: rings of coral and moon. */
export const target = (x, y, r = 12) =>
  circ(x, y, r, T.experience) + circ(x, y, r * 0.62, T.moon, { sw: 0 }) + circ(x, y, r * 0.28, T.experience, { sw: 0 });

/** The shooting-gallery booth: striped awning, sign "ARCADE", dark back wall for the targets. */
export function arcadeBooth(x, y) {
  const w = 246;
  const stripes = [];
  for (let i = 0; i < 10; i += 1) {
    stripes.push(poly([[-w / 2 - 9 + i * 26.4, -111], [-w / 2 - 9 + (i + 1) * 26.4, -111], [-w / 2 - 9 + (i + 1) * 26.4 - (i - 4.5) * 2.4, -141], [-w / 2 - 9 + i * 26.4 - (i - 5.5) * 2.4, -141]], i % 2 ? T.moon : T.experience));
  }
  return g(x, y, [
    shadow(12, 3, w / 2 + 8, 9),
    poly([[w / 2, -111], [w / 2 + 12, -117], [w / 2 + 12, -5], [w / 2, 0]], shade(T.education, 0.35)),
    rect(-w / 2, -111, w, 111, T.education),
    rect(-w / 2 + 12, -102, w - 24, 69, T.night),
    rect(-w / 2 + 12, -72, w - 24, 6, T.wood, { sw: 0 }), rect(-w / 2 + 12, -39, w - 24, 6, T.wood, { sw: 0 }),
    rect(-w / 2 - 6, -33, w + 12, 12, T.wood),
    path(`M${-w / 2 + 30} -21L${-w / 2 + 30} 0M0 -21L0 0M${w / 2 - 30} -21L${w / 2 - 30} 0`, 'none', { op: 0.5 }),
    stripes.join(''),
    sign(0, -144, 'ARCADE', { scale: 2 }),
    circ(-w / 2 + 3, -114, 5, T.lamp), circ(w / 2 - 3, -114, 5, T.lamp),
  ]);
}

/** The outdoor range: a lawn, three targets on posts at different distances, and a dotted arc. */
export const outdoorRange = (x, y) =>
  g(x, y, [
    path('M-120 0Q-126 -60 -60 -72Q30 -84 108 -60Q132 -30 114 6Q30 24 -60 18Q-114 18 -120 0Z', T.grass),
    path('M-96 -6Q-30 -84 84 -42', 'none', { dash: '3 9', stroke: T.moon }),
    line(-33, -24, -33, -45), target(-33, -54, 10),
    line(30, -39, 30, -57), target(30, -65, 9),
    line(87, -33, 87, -48), target(87, -55, 7),
    rect(-108, -15, 24, 9, T.wood), line(-96, -15, -96, -27),
  ]);

/** A scoreboard with blank boxes: no invented scores. */
export const scoreboard = (x, y) =>
  g(x, y, [
    oval(3, 1, 30, 5, T.shadow, { sw: 0 }),
    rect(-27, -24, 6, 24, T.wood), rect(21, -24, 6, 24, T.wood),
    rect(-36, -78, 72, 54, T.night2),
    [0, 1, 2].map((r) => [0, 1, 2].map((c) => rect(-27 + c * 20, -72 + r * 15, 14, 9, T.moon, { sw: 0 })).join('')).join(''),
  ]);

/** A control desk with a laptop showing a level grid. */
export const controlDesk = (x, y) =>
  g(x, y, [
    oval(3, 1, 33, 5, T.shadow, { sw: 0 }),
    rect(-33, -24, 66, 24, T.wood), rect(-36, -30, 72, 6, T.moon),
    rect(-18, -57, 36, 27, T.night2),
    path('M-12 -51L12 -51M-12 -45L12 -45M-12 -39L12 -39M-6 -54L-6 -33M0 -54L0 -33M6 -54L6 -33', 'none', { stroke: T.about }),
    rect(-9, -48, 6, 6, T.lamp, { sw: 0 }), rect(3, -42, 6, 6, T.experience, { sw: 0 }),
  ]);

/** A prize plush: an original round creature with two small ears. Not a known character. */
export const plush = (x, y) =>
  pix(x, y, ['.K...K.', 'KMK.KMK', 'KMMMMMK', 'KMKMKMK', 'KMMMMMK', '.KMMMK.', '..KKK..'], { K: T.ink, M: T.leadership });
