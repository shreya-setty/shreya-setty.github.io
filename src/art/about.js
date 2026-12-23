// Drawings that belong only to the About Me island (DESIGN.md 6.8). Origin: base centre.
// Everything here is generic: no real art, names, titles, designs, brands or buildings.
import { T } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, sign, tint, word } from './draw.js';
import { door, shell, windows } from './buildings.js';

const flat = { sw: 0 };

/** A district floor: a rounded slab with a chequer or board pattern, drawn on the ground. */
export function floor(x, y, w, h, a, b, o = {}) {
  const t = o.tile || 24;
  let marks = '';
  for (let r = 0; r * t < h - 12; r += 1) {
    for (let c = 0; c * t < w - 12; c += 1) {
      if (o.boards) {
        if (c === 0) marks += line(-w / 2 + 6, -h / 2 + 6 + r * t, w / 2 - 6, -h / 2 + 6 + r * t, { op: 0.45 });
      } else if ((r + c) % 2 === 0) {
        marks += rect(-w / 2 + 6 + c * t, -h / 2 + 6 + r * t, Math.min(t, w - 12 - c * t), Math.min(t, h - 12 - r * t), b, flat);
      }
    }
  }
  return g(x, y, rect(-w / 2, -h / 2, w, h, a, { r: o.r ?? 24 }) + marks);
}

// ---- Café Corner ----

/** A small cup on a saucer. */
export const cup = (x, y, fill = T.moon) =>
  pix(x, y, ['KKKKK..', 'KBBBKKK', 'KCCCK.K', 'KCCCKKK', '.KKK...', 'KKKKKKK'], { K: T.ink, B: T.wood, C: fill });

/** The landmark: a giant espresso machine you could walk into. 240 wu wide. */
export function espressoMachine(x, y) {
  const chrome = T.moonSide;
  const bright = tint(T.moonSide, 0.45);
  const dark = shade(T.moonSide, 0.32);
  const cups = [-78, -42, 42, 78].map((cx) =>
    path(`M${cx - 12} -228L${cx + 12} -228L${cx + 9} -207L${cx - 9} -207Z`, T.moon) + rect(cx - 12, -231, 24, 6, T.moonSide)).join('');
  return g(x, y, [
    shadow(20, 3, 132, 15),
    // side face and top tray
    poly([[120, -195], [141, -207], [141, -12], [120, 0]], dark),
    poly([[-120, -195], [-102, -210], [141, -210], [120, -195]], bright),
    cups,
    // water tank behind
    rect(-33, -246, 66, 36, T.education, { r: 6 }), rect(-27, -228, 54, 15, T.educationSide, flat), rect(-36, -252, 72, 9, T.night3, { r: 3 }),
    // head of the machine
    rect(-120, -195, 240, 75, chrome, { r: 9 }),
    rect(-111, -189, 222, 9, bright, flat),
    // pressure gauge
    circ(0, -153, 27, T.moon), circ(0, -153, 18, T.night2, flat), line(0, -153, 12, -165, { stroke: T.experience }), circ(0, -153, 4, T.lamp, flat),
    // buttons and dials
    [-93, -69, -45].map((bx, k) => circ(bx, -153, 9, k === 1 ? T.lamp : T.night3)).join(''),
    [57, 93].map((bx) => circ(bx, -153, 12, T.night2) + line(bx, -153, bx, -165, { stroke: T.moon })).join(''),
    // the open bay where the coffee pours
    rect(-120, -120, 240, 93, dark),
    rect(-99, -120, 198, 93, T.night2),
    rect(-120, -120, 21, 93, chrome), rect(99, -120, 21, 93, chrome),
    // group head, handle and spouts
    rect(-33, -120, 66, 18, chrome, { r: 3 }),
    rect(-24, -102, 48, 12, bright, { r: 3 }),
    rect(24, -101, 51, 9, T.ink, { r: 4 }),
    rect(-15, -90, 9, 12, chrome), rect(6, -90, 9, 12, chrome),
    // steam wand
    path('M-99 -108L-75 -90L-75 -54', 'none', { sw: 6, stroke: bright }), rect(-81, -54, 12, 9, chrome),
    // cream cup under the spout
    path('M36 -63Q63 -66 57 -48Q51 -36 33 -39', 'none', { sw: 9 }), path('M36 -63Q63 -66 57 -48Q51 -36 33 -39', 'none', { sw: 4, stroke: T.moon }),
    path('M-39 -72L39 -72L30 -33Q0 -24 -30 -33Z', T.moon),
    oval(0, -72, 39, 9, T.moon), oval(0, -72, 30, 6, T.wood, flat),
    rect(-33, -57, 66, 6, T.experience, flat),
    // drip tray and base
    rect(-108, -30, 216, 12, bright, { r: 3 }),
    Array.from({ length: 13 }, (_, k) => line(-90 + k * 15, -27, -90 + k * 15, -21)).join(''),
    rect(-126, -18, 252, 18, chrome, { r: 6 }),
    rect(-117, -6, 24, 6, T.night3), rect(93, -6, 24, 6, T.night3),
    sign(0, -183, 'CAFE', { scale: 1 }),
  ]);
}

/** The stream from the two spouts into the big cup. */
export const pourStream = () => rect(-12, 0, 3, 15, T.wood, flat) + rect(9, 0, 3, 15, T.wood, flat);

/** One wisp of steam. */
export const steam = (s = 1) =>
  pix(0, 0, s > 1
    ? ['..MMM..', '.MMMMM.', 'MMMMMM.', '.MMMM..', '..MMM..', '..MMMM.', '.MMMMM.', '..MMM..']
    : ['.MM.', 'MMMM', '.MMM', '.MM.', 'MM..', '.MM.'], { M: T.moon });

/** A brick dome oven with a fire in its mouth and a chimney. */
export function pizzaOven(x, y) {
  let bricks = '';
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const bx = -39 + c * 24 + (r % 2) * 9;
      if (r > 0 || (c > 0 && c < 3)) bricks += rect(bx, -84 + r * 15, 12, 6, T.experienceSide, flat);
    }
  }
  return g(x, y, [
    shadow(10, 3, 57, 9),
    rect(18, -111, 18, 33, T.experienceSide), rect(15, -117, 24, 9, T.night3),
    path('M-54 -24Q-54 -96 0 -96Q54 -96 54 -24Z', T.experience),
    bricks,
    path('M-27 -24L-27 -39Q-27 -60 0 -60Q27 -60 27 -39L27 -24Z', T.ink),
    path('M-18 -24L-12 -42L-6 -33L0 -48L9 -33L15 -39L18 -24Z', T.lamp, flat),
    path('M-9 -24L0 -36L9 -24Z', T.experience, flat),
    rect(-60, -24, 120, 12, T.moon, { r: 3 }),
    rect(-51, -12, 102, 12, T.moonSide),
    rect(-18, -12, 36, 12, T.night2),
    sign(0, -66, 'PIZZA'),
  ]);
}

/** A pizza on a wooden board with exactly one slice missing. */
export function pizza(x, y) {
  const tops = [[-24, -24], [-9, -33], [-27, -15], [-3, -12], [12, -12], [-12, -20], [24, -18], [3, -33]];
  return g(x, y, [
    shadow(4, 0, 42, 8),
    oval(0, -18, 45, 24, T.wood), rect(39, -21, 27, 9, T.wood, { r: 3 }),
    oval(0, -21, 39, 21, T.projects),
    oval(0, -21, 32, 16, T.lamp, flat),
    tops.map(([tx, ty]) => circ(tx, ty, 4, T.experience, flat)).join(''),
    // the gap: a wedge of bare board
    path('M0 -21L39 -30Q42 -12 27 -5Z', T.wood),
  ]);
}

export function pizzaBoxes(x, y) {
  let out = shadow(6, 0, 27, 6);
  [0, 6, -3, 3, -6, 0].forEach((dx, k) => {
    const yy = -12 - k * 12;
    out += rect(-24 + dx, yy, 48, 12, k % 2 ? T.moon : T.sand) + rect(-9 + dx, yy + 3, 18, 6, T.experience, flat);
  });
  return g(x, y, out);
}

/** A big bowl of pasta on a low table with a fork twirled into it. */
export const pasta = (x, y) =>
  g(x, y, [
    shadow(5, 0, 36, 7),
    rect(-30, -15, 9, 15, T.wood), rect(21, -15, 9, 15, T.wood), rect(-39, -21, 78, 9, T.moon),
    path('M-33 -45Q-30 -21 0 -21Q30 -21 33 -45Z', T.education),
    oval(0, -45, 33, 12, T.moon),
    path('M-24 -45q6 -12 12 0t12 0t12 -3t12 3M-18 -51q9 -9 18 0t18 -3M-15 -42q9 6 18 0', 'none', { stroke: T.skills, sw: 4 }),
    circ(-12, -51, 4, T.experience, flat), circ(12, -45, 4, T.experience, flat),
    path('M3 -54L24 -84', 'none', { sw: 6 }), path('M3 -54L24 -84', 'none', { sw: 3, stroke: T.moon }),
    path('M-3 -57q9 -6 12 3q-9 9 -12 -3', T.skills),
  ]);

/** A flat ring donut with icing and sprinkles, seen from above and in front. */
export function donut(x, y, r = 12, icing = T.leadership) {
  return oval(x, y, r, r * 0.6, T.projects) +
    oval(x, y - r * 0.16, r * 0.82, r * 0.42, icing, flat) +
    oval(x, y - r * 0.16, r * 0.28, r * 0.17, T.ink, flat) +
    rect(x - r * 0.6, y - r * 0.24, 3, 3, T.moon, flat) + rect(x + r * 0.42, y - r * 0.24, 3, 3, T.lamp, flat);
}

/** The giant donut on a pole. */
export function giantDonut(x, y) {
  const sprinkles = [[-24, -12, T.moon], [-12, -27, T.lamp], [12, -24, T.education], [24, -9, T.moon], [21, 15, T.lamp], [-24, 12, T.education], [-3, 27, T.moon]];
  return g(x, y, [
    circ(0, 0, 39, T.projects), circ(0, -3, 33, T.leadership, flat),
    path('M-33 3q6 12 12 3t12 6t15 0t12 -3t9 -9', 'none', { sw: 6, stroke: T.leadership }),
    sprinkles.map(([sx, sy, c]) => rect(sx - 3, sy, 9, 3, c, flat)).join(''),
    circ(0, 0, 12, T.night2),
  ]);
}

/** A striped donut stall with a stack of donuts and the giant donut sign on top. */
export function donutStand(x, y) {
  const stripes = [];
  for (let k = 0; k < 8; k += 1) {
    stripes.push(poly([[-60 + k * 15, -78], [-45 + k * 15, -78], [-45 + k * 15 - (k - 3.5) * 2, -99], [-60 + k * 15 - (k - 3.5) * 2, -99]], k % 2 ? T.moon : T.leadership));
  }
  return g(x, y, [
    shadow(10, 3, 66, 9),
    rect(-6, -135, 12, 42, T.wood),
    giantDonut(0, -150),
    rect(-54, -84, 6, 84, T.wood), rect(48, -84, 6, 84, T.wood),
    rect(-48, -78, 96, 48, T.night2),
    // the stack of donuts
    [0, 1, 2, 3].map((k) => donut(-24, -39 - k * 9, 18, k % 2 ? T.lamp : T.leadership)).join(''),
    donut(15, -39, 12, T.experience), donut(36, -39, 12, T.moon), donut(24, -54, 12, T.lamp),
    rect(-60, -33, 120, 33, T.projects, { r: 3 }),
    stripes.join(''),
    path('M-60 -78q7 9 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0', T.leadership),
    sign(0, -6, 'DONUTS'),
  ]);
}

/** A round outdoor table with two cups and two stools, under an optional parasol. */
export const cafeTable = (x, y, o = {}) =>
  g(x, y, [
    shadow(3, 0, 30, 6),
    rect(-36, -12, 12, 12, T.wood, { r: 3 }), rect(24, -12, 12, 12, T.wood, { r: 3 }),
    rect(-3, -18, 6, 18, T.night3),
    oval(0, -21, 24, 9, T.moon),
    cup(-9, -21, T.moon), cup(12, -18, o.cup || T.experience),
    o.parasol
      ? rect(-3, -60, 6, 36, T.wood) + path('M-36 -54Q0 -96 36 -54Z', o.parasol) + path('M-12 -54Q-6 -78 0 -75Q6 -78 12 -54Z', T.moon, flat) + path('M-36 -54Q0 -96 36 -54Z', 'none')
      : '',
  ]);

// ---- Record Shop ----

export function recordShop(x, y) {
  const w = 156;
  return g(x, y, [
    shell(w, 93, { wall: T.leadership, roof: T.leadershipSide, flat: true, rh: 27 }),
    // roof details: a vent and a small aerial
    rect(-54, -117, 30, 15, T.moonSide), line(45, -108, 45, -141), circ(45, -144, 4, T.lamp),
    sign(0, -90, 'RECORDS', { scale: 1 }),
    rect(-72, -84, 144, 12, T.lamp),
    [0, 1, 2, 3, 4, 5].map((k) => rect(-60 + k * 24, -84, 12, 12, T.moon, flat)).join(''),
    // big lit window with the turntable
    rect(-69, -66, 93, 54, T.lamp, { r: 3 }),
    rect(-60, -33, 75, 15, T.wood), rect(-60, -39, 75, 9, T.moonSide),
    path('M9 -57L9 -45L-6 -36', 'none', { sw: 3 }), circ(9, -57, 4, T.moon),
    rect(-69, -12, 93, 6, T.leadershipSide),
    door(51, 0, 30, 54, T.leadershipSide),
    rect(42, -48, 18, 18, T.lamp),
  ]);
}

/** The record on the turntable: spins about its centre. */
export const disc = () =>
  circ(0, 0, 18, T.ink) + circ(0, 0, 12, T.night3, flat) + circ(0, 0, 6, T.experience, flat) + rect(-3, -15, 6, 6, T.moon, flat) + rect(0, 0, 3, 3, T.moon, flat);

/** A crate of records with plain coloured sleeve edges. */
export function recordCrate(x, y, id) {
  const cols = [T.experience, T.education, T.lamp, T.moon, T.about, T.leadershipSide];
  let out = shadow(4, 0, 27, 5);
  for (let k = 0; k < 6; k += 1) {
    const h = 12 + Math.round(seeded(`${id}${k}`, 2) * 2) * 3;
    out += rect(-21 + k * 7, -18 - h, 7, h, cols[Math.floor(seeded(`${id}${k}`, 1) * 5.99)]);
  }
  return g(x, y, out + rect(-24, -21, 48, 21, T.wood) + rect(-9, -15, 18, 6, T.ink, flat));
}

/** A plain sleeve on a little easel, hand lettered. */
export const sleeve = (x, y) =>
  g(x, y, [
    shadow(5, 0, 30, 5),
    path('M-21 -9L-27 0M21 -9L27 0', 'none'),
    circ(30, -39, 24, T.ink), circ(30, -39, 9, T.experience, flat),
    rect(-33, -72, 66, 66, T.moon),
    word(-21, -39, 'A', 2), word(0, -36, 'L', 2), word(21, -39, 'L', 2),
    word(-21, -15, 'C', 1), word(-6, -12, 'A', 1), word(9, -15, 'P', 1), word(24, -12, 'S', 1),
  ]);

/** Headphones hanging on a post hook. */
export const headphones = (x, y) =>
  g(x, y, [
    shadow(3, 0, 18, 4),
    rect(-3, -69, 6, 69, T.wood), rect(-3, -72, 18, 6, T.wood),
    path('M-3 -48Q-6 -78 15 -75Q33 -72 30 -48', 'none', { sw: 9 }),
    path('M-3 -48Q-6 -78 15 -75Q33 -72 30 -48', 'none', { sw: 4, stroke: T.moon }),
    rect(-12, -54, 15, 24, T.experience, { r: 6 }), rect(24, -54, 15, 24, T.experience, { r: 6 }),
  ]);

// ---- Reading Nook and Cinema ----

export function library(x, y) {
  let books = '';
  const cols = [T.experience, T.moon, T.lamp, T.about, T.leadership];
  for (let k = 0; k < 11; k += 1) {
    const h = 18 + (k % 3) * 3;
    books += rect(-48 + k * 6, -18 - h, 6, h, cols[(k * 3) % 5]);
  }
  return g(x, y, [
    shell(114, 72, { wall: T.moon, roof: T.sea, rh: 39 }),
    circ(0, -90, 12, T.lamp), path('M0 -102L0 -78M-12 -90L12 -90', 'none'),
    sign(0, -54, 'BOOKS'),
    rect(-51, -48, 72, 36, T.night2), books,
    rect(-54, -15, 78, 6, T.wood),
    door(39, 0, 24, 45, T.sea),
  ]);
}

/** A teetering tower of books. */
export function bookTower(x, y) {
  const cols = [T.experience, T.sea, T.moon, T.about, T.lamp, T.leadership, T.education];
  let out = shadow(5, 0, 24, 5);
  [0, 6, -3, 3, 9, 0, -6, 3, 0, 6].forEach((dx, k) => {
    const yy = -9 - k * 9;
    out += rect(-18 + dx, yy, 36, 9, cols[k % 7]) + rect(9 + dx, yy + 3, 6, 3, T.moon, flat);
  });
  return g(x, y, out);
}

/** A table with a magnifying glass and a case file: a mystery in progress. */
export const caseTable = (x, y) =>
  g(x, y, [
    shadow(5, 0, 45, 7),
    rect(-36, -18, 9, 18, T.wood), rect(27, -18, 9, 18, T.wood),
    poly([[-45, -18], [-36, -45], [36, -45], [45, -18]], T.wood),
    poly([[-33, -24], [-27, -42], [3, -42], [3, -24]], T.sand), rect(-24, -48, 18, 6, T.sand),
    path('M-21 -36L-3 -36M-24 -30L-6 -30', 'none'),
    rect(-9, -42, 9, 9, T.experience),
    path('M30 -33L42 -15', 'none', { sw: 9 }), path('M30 -33L42 -15', 'none', { sw: 3, stroke: T.moonSide }),
    circ(21, -42, 15, T.moonSide), circ(21, -42, 9, T.education),
    rect(15, -48, 6, 6, T.moon, flat),
  ]);

/** An outdoor cinema screen showing colour bars. */
export function cinema(x, y) {
  const bars = [T.moon, T.skills, T.about, T.earlier, T.leadership, T.experience, T.education];
  return g(x, y, [
    shadow(12, 3, 84, 9),
    rect(-66, -36, 9, 36, T.wood), rect(57, -36, 9, 36, T.wood),
    path('M-62 -30L-78 0M62 -30L78 0', 'none'),
    rect(-84, -135, 168, 102, T.night2, { r: 3 }),
    bars.map((c, k) => rect(-75 + k * 21.5, -126, 21.5, 60, c, flat)).join(''),
    bars.map((c, k) => rect(-75 + k * 21.5, -66, 21.5, 12, bars[6 - k], flat)).join(''),
    [T.night, T.sea, T.moon, T.night3, T.ink].map((c, k) => rect(-75 + k * 30, -54, 30, 12, c, flat)).join(''),
    rect(-75, -126, 150, 84, 'none'),
    sign(0, -138, 'CINEMA'),
    [-72, -54, 54, 72].map((lx) => circ(lx, -135, 4, T.lamp)).join(''),
  ]);
}

/** A row of cinema seats seen from behind, with people's heads. */
export function seats(x, y, id, n = 4) {
  let out = '';
  for (let k = 0; k < n; k += 1) {
    const sx = -((n - 1) * 30) / 2 + k * 30;
    if (seeded(`${id}${k}`, 4) < 0.75) {
      out += circ(sx, -24, 9, T.skin[Math.floor(seeded(`${id}${k}`, 1) * 4.99)]) + path(`M${sx - 9} -24Q${sx - 9} -36 ${sx} -33Q${sx + 9} -36 ${sx + 9} -24Z`, seeded(`${id}${k}`, 2) < 0.5 ? T.ink : T.wood);
    }
    out += rect(sx - 12, -18, 24, 18, T.experience, { r: 6 });
  }
  return g(x, y, out);
}

export const popcornCart = (x, y) =>
  g(x, y, [
    shadow(5, 0, 30, 6),
    rect(-24, -63, 48, 30, T.lamp),
    [[-15, -39], [-6, -42], [3, -39], [12, -42], [-9, -48], [6, -48], [18, -39], [-18, -45]].map(([a, b]) => circ(a, b, 5, T.moon)).join(''),
    rect(-27, -33, 54, 24, T.experience, { r: 3 }),
    [-18, -3, 12].map((a) => rect(a, -30, 6, 18, T.moon, flat)).join(''),
    path('M-30 -63L30 -63L21 -75L-21 -75Z', T.experience),
    circ(-18, -9, 9, T.wood), circ(18, -9, 9, T.wood), circ(-18, -9, 3, T.moon, flat), circ(18, -9, 3, T.moon, flat),
  ]);

// ---- Garage and Pool ----

/** A large bicycle with a helmet hanging on the handlebar. */
export const bigBike = (x, y) =>
  g(x, y, [
    shadow(4, 0, 54, 6),
    [-33, 33].map((wx) => circ(wx, -24, 24, 'none', { sw: 9 }) + circ(wx, -24, 24, 'none', { sw: 3, stroke: T.moonSide }) + path(`M${wx - 21} -24L${wx + 21} -24M${wx} -45L${wx} -3`, 'none', { stroke: T.moonSide })).join(''),
    path('M-33 -24L-12 -54L21 -54L0 -24ZM-12 -54L0 -24M33 -24L18 -66L30 -69', 'none', { sw: 10 }),
    path('M-33 -24L-12 -54L21 -54L0 -24ZM-12 -54L0 -24M33 -24L18 -66L30 -69', 'none', { sw: 4, stroke: T.lamp }),
    path('M-12 -54L-15 -63', 'none', { sw: 6 }), rect(-27, -69, 24, 9, T.wood, { r: 3 }),
    circ(0, -24, 7, T.night3),
    // helmet
    path('M30 -69L36 -57', 'none'),
    path('M21 -39Q21 -63 39 -60Q57 -57 54 -36Z', T.experience),
    path('M30 -54L48 -48M28 -48L48 -42', 'none', { stroke: T.moon }),
  ]);

/** A small hill with a winding path. */
export const hill = (x, y) =>
  g(x, y, [
    shadow(12, 0, 84, 12),
    path('M-87 0Q-75 -27 -48 -51Q-18 -84 9 -81Q39 -75 54 -45Q81 -24 87 0Z', T.grass),
    path('M24 -75Q54 -54 57 -36Q81 -24 87 0L42 0Q54 -36 24 -75Z', T.grassDark, flat),
    path('M-66 0Q-6 -15 18 -30Q33 -42 -6 -48Q-33 -57 0 -75', 'none', { sw: 15 }),
    path('M-66 0Q-6 -15 18 -30Q33 -42 -6 -48Q-33 -57 0 -75', 'none', { sw: 9, stroke: T.sand }),
    path('M-87 0Q-75 -27 -48 -51Q-18 -84 9 -81Q39 -75 54 -45Q81 -24 87 0Z', 'none'),
    line(0, -78, 0, -105), path('M0 -105L21 -99L0 -93Z', T.lamp),
  ]);

export const cyclist = () =>
  pix(0, 0, [
    '......KKK...', '.....KHHHK..', '.....KSSSK..', '....KCCKK...', '...KCCCSSK..', '...KCCK.K...', '.KKKPPKKKKK.', 'K...KPKFK..K', 'K.K.KFFFK.KK', 'K...K...K..K', '.KKK.....KK.',
  ], { K: T.ink, H: T.experience, S: T.skin[2], C: T.lamp, P: T.night3, F: T.moon });

/** The pool: a tiled deck, water, lane ropes, a ladder. Drawn flat. */
export function pool(x, y, w, h) {
  const ropes = [-h / 6, h / 6].map((ly) =>
    line(-w / 2 + 15, ly, w / 2 - 15, ly, { stroke: T.moon }) +
    Array.from({ length: Math.floor((w - 36) / 18) }, (_, k) => rect(-w / 2 + 18 + k * 18, ly - 3, 9, 6, k % 2 ? T.experience : T.moon, flat)).join('')).join('');
  return g(x, y, [
    rect(-w / 2 - 15, -h / 2 - 15, w + 30, h + 30, T.moon, { r: 18 }),
    Array.from({ length: Math.floor(w / 24) }, (_, k) => line(-w / 2 + k * 24, -h / 2 - 15, -w / 2 + k * 24, h / 2 + 15, { op: 0.3 })).join(''),
    rect(-w / 2, -h / 2, w, h, T.education, { r: 9 }),
    rect(-w / 2, -h / 2, w, 12, T.educationSide, flat),
    path(`M${-w / 2 + 24} ${-h / 3}q6 -6 12 0t12 0M${w / 6} 6q6 -6 12 0t12 0M${-w / 6} ${h / 3 + 3}q6 -6 12 0t12 0`, 'none', { stroke: T.moon, op: 0.6 }),
    ropes,
    path(`M${w / 2 - 24} ${-h / 2 - 12}L${w / 2 - 24} ${-h / 2 + 21}M${w / 2 - 9} ${-h / 2 - 12}L${w / 2 - 9} ${-h / 2 + 21}M${w / 2 - 24} ${-h / 2 + 3}L${w / 2 - 9} ${-h / 2 + 3}M${w / 2 - 24} ${-h / 2 + 15}L${w / 2 - 9} ${-h / 2 + 15}`, 'none', { stroke: T.moonSide }),
    rect(-w / 2, -h / 2, w, h, 'none', { r: 9 }),
  ]);
}

export const swimmer = () =>
  pix(0, 6, ['......KKK.....', '.....KHHHK....', 'MM...KSSSK.SS.', '.MMMSSSSSSSSMM', '..MMMMMMMMMM..'], { K: T.ink, H: T.experience, S: T.skin[1], M: T.moon });

export const deckchair = (x, y) =>
  g(x, y, [
    shadow(5, 0, 33, 6),
    path('M-27 0L3 -54M27 0L-9 -33M-18 -18L27 -18', 'none', { sw: 6 }),
    poly([[-18, -15], [3, -54], [24, -54], [6, -15]], T.moon),
    poly([[-11, -28], [-6, -37], [15, -37], [10, -28]], T.education, flat),
    poly([[-18, -15], [33, -15], [27, -6], [-21, -6]], T.moon),
    // towel over the back and goggles on the seat
    poly([[0, -57], [27, -57], [30, -30], [15, -33]], T.experience),
    circ(12, -18, 5, T.lamp), circ(24, -18, 5, T.lamp), path('M16 -18L20 -18M29 -18L36 -21', 'none'),
  ]);

// ---- Model Workshop ----

/** The workshop's back wall: a shed with a tool board. */
export const workshop = (x, y) =>
  g(x, y, [
    shell(168, 66, { wall: T.education, roof: T.experience, rh: 33 }),
    sign(0, -51, 'MODELS'),
    windows('mw', -72, -42, 2, 1, { w: 24, h: 24, gx: 6 }),
    rect(-9, -45, 54, 33, T.wood),
    path('M0 -39L0 -21M-3 -39L3 -39M15 -39L21 -21M24 -39L15 -21M33 -39L33 -18', 'none', { stroke: T.moon }),
    door(63, 0, 24, 42, T.experienceSide),
  ]);

/** An invented robot, half built: round helmet with one visor, teal and ochre plates,
    one arm still missing. It copies no existing design. */
export const robot = (x, y) =>
  g(x, y, [
    rect(-18, -18, 12, 18, T.about, { r: 3 }), rect(6, -18, 12, 18, T.moonSide),
    rect(-24, -6, 18, 6, T.skills), rect(6, -6, 18, 6, T.moonSide),
    rect(-21, -45, 42, 27, T.about, { r: 9 }),
    circ(0, -33, 6, T.lamp),
    circ(-24, -39, 9, T.skills), rect(-33, -33, 12, 24, T.about, { r: 6 }), circ(-27, -9, 6, T.skills),
    // bare joint where the other arm goes
    circ(24, -39, 6, T.moonSide), rect(24, -41, 9, 4, T.ink, flat),
    circ(0, -57, 15, T.skills), rect(-12, -63, 24, 9, T.night2, { r: 3 }), rect(3, -60, 6, 3, T.lamp, flat),
    line(-9, -69, -15, -78), circ(-15, -78, 3, T.leadership),
  ]);

/** The bench: cutting mat with grid, the robot, loose parts, nippers and a desk lamp. */
export const workbench = (x, y) =>
  g(x, y, [
    shadow(10, 2, 90, 10),
    rect(-75, -27, 12, 27, T.wood), rect(63, -27, 12, 27, T.wood),
    poly([[-84, -27], [-72, -63], [72, -63], [84, -27]], T.wood),
    rect(-84, -27, 168, 9, shade(T.wood, 0.3)),
    poly([[-60, -33], [-51, -57], [57, -57], [66, -33]], T.grassDark),
    path('M-54 -45L60 -45M-30 -57L-33 -33M0 -57L0 -33M30 -57L33 -33', 'none', { stroke: T.grass }),
    robot(-6, -39),
    // loose arm and plates waiting to go on
    rect(30, -48, 9, 18, T.about, { r: 3 }), rect(42, -39, 12, 9, T.skills), rect(-48, -45, 15, 9, T.about), rect(-42, -36, 9, 6, T.moon),
    // nippers
    path('M54 -51L69 -36M69 -51L54 -36', 'none', { sw: 6 }), path('M54 -51L60 -45M69 -51L63 -45', 'none', { sw: 3, stroke: T.moon }), path('M63 -42L69 -36M60 -42L54 -36', 'none', { sw: 3, stroke: T.experience }),
    // desk lamp
    path('M-72 -48L-78 -78L-60 -87', 'none', { sw: 3 }), path('M-69 -93L-48 -84L-57 -75Z', T.lamp),
  ]);

/** The kit box: a plain lid with a simple drawing of the same invented robot's head. */
export const kitBox = (x, y) =>
  g(x, y, [
    shadow(6, 0, 36, 7),
    poly([[30, -51], [39, -57], [39, -9], [30, 0]], T.experienceSide),
    poly([[-30, -51], [-21, -57], [39, -57], [30, -51]], tint(T.experience, 0.3)),
    rect(-30, -51, 60, 51, T.experience),
    rect(-24, -45, 48, 30, T.sea),
    circ(0, -30, 12, T.skills), rect(-9, -34, 18, 6, T.night2), rect(-21, -24, 9, 9, T.about), rect(12, -24, 9, 9, T.about),
    rect(-21, -10, 27, 4, T.moon, flat), rect(12, -10, 9, 4, T.lamp, flat),
  ]);

/** A plastic runner: a frame with small parts still attached. */
export function runner(x, y, fill = T.moon) {
  const parts = [[-18, -39, 9, 12], [-3, -42, 15, 9], [15, -36, 6, 15], [-15, -18, 15, 9], [6, -15, 9, 9]];
  return g(x, y, [
    shadow(4, 0, 27, 5),
    rect(-24, -48, 48, 48, 'none', { sw: 9, r: 3 }), rect(-24, -48, 48, 48, 'none', { sw: 3, stroke: fill, r: 3 }),
    path('M-24 -24L24 -24M0 -48L0 0', 'none', { stroke: fill }),
    parts.map(([a, b, w, h]) => rect(a, b, w, h, fill, { r: 3 })).join(''),
  ]);
}

// ---- Physics and Travel Dock ----

/** Newton's cradle on a plinth: the frame and the three still balls. The end balls move. */
export const cradleFrame = (x, y) =>
  g(x, y, [
    shadow(8, 2, 66, 9),
    rect(-63, -30, 126, 30, T.projects, { r: 3 }), rect(-69, -39, 138, 12, T.moon, { r: 3 }),
    rect(-18, -21, 36, 12, T.lamp),
    rect(-48, -114, 96, 75, T.education),
    path('M-57 -39L-57 -123L57 -123L57 -39', 'none', { sw: 12 }), path('M-57 -39L-57 -123L57 -123L57 -39', 'none', { sw: 6, stroke: T.moonSide }),
    [-18, 0, 18].map((bx) => line(bx, -120, bx, -66) + circ(bx, -60, 9, T.moon) + rect(bx - 6, -66, 3, 3, T.lamp, flat)).join(''),
  ]);

/** One swinging ball. Origin: where its string meets the bar. */
export const cradleBall = () => line(0, 0, 0, 54) + circ(0, 60, 9, T.moon) + rect(-6, 54, 3, 3, T.lamp, flat);

/** A chalkboard with simple drawn waves. */
export const chalkboard = (x, y) =>
  g(x, y, [
    shadow(6, 0, 48, 6),
    path('M-36 -15L-45 0M36 -15L45 0', 'none', { sw: 6 }),
    rect(-51, -81, 102, 69, T.wood, { r: 3 }),
    rect(-45, -75, 90, 57, T.night3),
    path('M-39 -60q9 -15 18 0t18 0t18 0t18 0', 'none', { stroke: T.moon }),
    path('M-39 -42q18 -18 36 0t36 0', 'none', { stroke: T.lamp }),
    path('M-39 -27L39 -27', 'none', { stroke: T.line, dash: '6 6' }),
    rect(-18, -15, 12, 3, T.moon, flat),
  ]);

export const pendulumFrame = (x, y) =>
  g(x, y, [
    shadow(5, 0, 33, 6),
    rect(-33, -9, 66, 9, T.wood),
    path('M-27 -9L0 -99L27 -9', 'none', { sw: 9 }), path('M-27 -9L0 -99L27 -9', 'none', { sw: 3, stroke: T.moonSide }),
    circ(0, -99, 5, T.lamp),
  ]);

export const bob = () => line(0, 0, 0, 57) + path('M-9 63Q0 48 9 63Q9 75 0 75Q-9 75 -9 63Z', T.lamp);

export function suitcase(x, y) {
  return g(x, y, [
    shadow(6, 0, 36, 6),
    path('M-12 -48L-12 -60L12 -60L12 -48', 'none', { sw: 6 }),
    rect(-33, -48, 66, 48, T.experience, { r: 9 }),
    rect(-21, -48, 6, 48, T.experienceSide), rect(15, -48, 6, 48, T.experienceSide),
    // stickers: plain shapes
    circ(-3, -33, 9, T.lamp), path('M-9 -33L3 -33', 'none'),
    rect(-30, -21, 18, 12, T.education), rect(0, -18, 12, 12, T.moon), path('M3 -9L6 -15L9 -9Z', T.earlier),
    poly([[21, -39], [30, -27], [18, -27]], T.about),
  ]);
}

/* Five small souvenirs, simple invented shapes. Origin: base centre, about 39 wu wide. */
const cluster = () =>
  rect(-18, -33, 9, 33, T.education) + rect(-6, -45, 12, 45, T.moon) + rect(9, -27, 9, 27, T.about) +
  path('M-18 -33L-13 -39L-9 -33Z', T.lamp) + rect(-3, -36, 6, 3, T.ink, flat) + rect(-3, -27, 6, 3, T.ink, flat) + rect(-3, -18, 6, 3, T.ink, flat) + circ(0, -48, 4, T.lamp);
const twins = () =>
  [-10, 10].map((a) => rect(a - 6, -36, 12, 36, T.moon) + rect(a - 3, -45, 6, 9, T.moon) + line(a, -45, a, -57) + rect(a - 3, -27, 6, 3, T.ink, flat) + rect(a - 3, -15, 6, 3, T.ink, flat)).join('') +
  rect(-4, -24, 8, 6, T.moonSide);
const needle = () =>
  path('M-15 0L-6 -24L-3 -48L0 -69L3 -48L9 -30L15 0Z', T.education) + path('M0 -69L0 0', 'none') + line(0, -69, 0, -75);
const pyramids = () =>
  poly([[-9, -3], [6, -36], [21, -3]], T.skills) + poly([[-21, 0], [-9, -24], [3, 0]], T.sand) + poly([[3, 0], [13, -18], [21, 0]], T.sand) +
  poly([[6, -36], [21, -3], [9, -3]], T.skillsSide, flat) + circ(-15, -39, 5, T.lamp);
const trainBridge = () =>
  rect(-24, -21, 48, 21, T.moonSide) + path('M-21 0Q-21 -18 -12 -18Q-3 -18 -3 0ZM3 0Q3 -18 12 -18Q21 -18 21 0Z', T.night2) +
  rect(-24, -33, 33, 12, T.experience, { r: 3 }) + rect(-18, -30, 6, 6, T.lamp, flat) + rect(-6, -30, 6, 6, T.lamp, flat) +
  // the cup of tea beside the train
  path('M12 -33L24 -33L21 -24L15 -24Z', T.moon) + path('M15 -39q3 -3 0 -6M21 -39q3 -3 0 -6', 'none', { stroke: T.moon });

/** A long two-post shelf holding the five souvenirs in a row. */
export const souvenirShelf = (x, y) =>
  g(x, y, [
    shadow(10, 2, 117, 9),
    rect(-111, -120, 9, 120, T.wood), rect(102, -120, 9, 120, T.wood),
    rect(-105, -117, 210, 87, T.night2),
    g(-84, -33, cluster()), g(-45, -33, twins()), g(-6, -33, needle()), g(33, -33, pyramids()), g(81, -33, trainBridge()),
    rect(-117, -33, 234, 9, T.wood),
    rect(-117, -129, 234, 12, T.projects),
    [-90, -30, 30, 90].map((a) => circ(a, -114, 4, T.lamp)).join(''),
    sign(0, -3, 'TRAVELS'),
  ]);

/** A Georgian-style door with a fanlight, in an invented brick front. */
export function georgianDoor(x, y) {
  let bricks = '';
  for (let r = 0; r < 10; r += 1) {
    for (let c = 0; c < 4; c += 1) bricks += rect(-42 + c * 24 + (r % 2) * 9, -126 + r * 12, 9, 3, T.experienceSide, flat);
  }
  return g(x, y, [
    shadow(10, 2, 57, 9),
    rect(-48, -135, 96, 135, T.experience), bricks,
    rect(-54, -144, 108, 12, T.moon),
    rect(-33, -114, 66, 108, T.moon),
    path('M-27 -84Q-27 -111 0 -111Q27 -111 27 -84Z', T.lamp),
    path('M0 -84L0 -111M0 -84L-19 -103M0 -84L19 -103M-12 -84Q-12 -96 0 -96Q12 -96 12 -84', 'none'),
    rect(-24, -81, 48, 75, T.education),
    [-18, 6].map((a) => rect(a, -75, 12, 21, T.educationSide) + rect(a, -45, 12, 30, T.educationSide)).join(''),
    circ(0, -45, 4, T.lamp), rect(-6, -63, 12, 6, T.lamp),
    rect(-39, -9, 78, 9, T.moonSide), rect(-45, -3, 90, 6, T.moon),
    circ(-42, -18, 9, T.grass), rect(-48, -12, 12, 12, T.wood), circ(42, -18, 9, T.grass), rect(36, -12, 12, 12, T.wood),
  ]);
}

// ---- Filler ----

const CAT = ['.K...K.......', 'KCK.KCK......', 'KCCCCCKKKKK..', 'KCKCKCCCCCCK.', 'KCCCCCCCCCCCK', '.KCCCCCCCCCK.', '..KKKKKKKKK..'];
export const cat = (x, y, fill = T.moonSide) => pix(x, y, CAT, { K: T.ink, C: fill });
/** The cat's tail. Origin: where it joins the body. */
export const tail = (fill = T.moonSide) => pix(6, 3, ['.KKK.', 'KCCCK', 'KCKCK', 'KCK..', 'KCKK.', 'KCCCK', '.KKK.'].reverse(), { K: T.ink, C: fill });

export const dog = (x, y) =>
  pix(x, y, ['........KK..', '.......KDDK.', 'K......KDDKK', 'KK.....KDDDK', '.KKKKKKKDKK.', '.KDDDDDDDK..', '.KDDDDDDDK..', '.KDK...KDK..', '.KK....KK...'], { K: T.ink, D: T.projects });

/** A string of small lamps between two posts. */
export function stringLights(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + 24;
  let out = path(`M${x1} ${y1}Q${mx} ${my + 12} ${x2} ${y2}`, 'none');
  const count = Math.max(4, Math.round(Math.abs(x2 - x1) / 24));
  const cols = [T.lamp, T.moon, T.lamp, T.leadership];
  for (let k = 1; k < count; k += 1) {
    const t = k / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (my + 12) + t * t * y2;
    out += rect(Math.round(px / 3) * 3 - 3, Math.round(py / 3) * 3, 6, 9, cols[k % 4]);
  }
  return out;
}

export const post = (x, y, h) => g(x, y, shadow(0, 0, 9, 3) + rect(-3, -h, 6, h, T.wood) + circ(0, -h - 3, 4, T.lamp));

/** A green cycle lane with a dashed centre, painted along a route. */
export const bikeLane = (points) => {
  const d = points.map(([a, b], k) => `${k ? 'L' : 'M'}${a} ${b}`).join('');
  return path(d, 'none', { sw: 27 }) + path(d, 'none', { sw: 21, stroke: T.grassDark }) + path(d, 'none', { sw: 3, stroke: T.moon, dash: '12 12' });
};
