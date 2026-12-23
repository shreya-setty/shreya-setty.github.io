// Drawings that belong only to the Work Experience island (DESIGN.md 6.3). Origin: base centre.
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, sign, word } from './draw.js';
import { door, shell, windows } from './buildings.js';
import { letterWidth } from './letters.js';
import { person } from './people.js';

// ---- The loop railway ----

/** The loop: a rounded rectangle (superellipse). The train follows the same numbers. */
export const TRACK = { cx: 0, cy: 15, a: 276, b: 159, power: 3.5 };

const loopPoints = (() => {
  const { cx, cy, a, b, power } = TRACK;
  const pts = [];
  for (let k = 0; k <= 360; k += 1) {
    const t = (k / 360) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    pts.push([cx + a * Math.sign(c) * Math.abs(c) ** (2 / power), cy + b * Math.sign(s) * Math.abs(s) ** (2 / power)]);
  }
  return pts;
})();

const lengths = loopPoints.reduce((acc, p, i) => {
  acc.push(i ? acc[i - 1] + Math.hypot(p[0] - loopPoints[i - 1][0], p[1] - loopPoints[i - 1][1]) : 0);
  return acc;
}, []);

export const TRACK_LENGTH = lengths[lengths.length - 1];

/** Point and direction at a distance along the loop (0 is the east side, clockwise). */
export function trackAt(d) {
  const s = ((d % TRACK_LENGTH) + TRACK_LENGTH) % TRACK_LENGTH;
  let i = lengths.findIndex((v) => v >= s);
  if (i < 1) i = 1;
  const [x1, y1] = loopPoints[i - 1];
  const [x2, y2] = loopPoints[i];
  const f = (s - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  return { x: x1 + (x2 - x1) * f, y: y1 + (y2 - y1) * f, dx: (x2 - x1) / len, dy: (y2 - y1) / len };
}

/** Gravel bed, wooden sleepers and two ink rails, drawn flat on the ground. */
export function track() {
  const d = `M${loopPoints.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
  let sleepers = '';
  for (let s = 0; s < TRACK_LENGTH; s += 15) {
    const p = trackAt(s);
    sleepers += line(p.x - p.dy * 12, p.y + p.dx * 12, p.x + p.dy * 12, p.y - p.dx * 12, { sw: 6, stroke: T.wood });
  }
  const rail = (off) => {
    let out = '';
    for (let s = 0; s <= TRACK_LENGTH + 6; s += 6) {
      const p = trackAt(s);
      out += `${s ? 'L' : 'M'}${(p.x - p.dy * off).toFixed(1)} ${(p.y + p.dx * off).toFixed(1)}`;
    }
    return path(out, 'none', { sw: 3 });
  };
  return path(d, 'none', { sw: 33, stroke: T.experienceSide }) + path(d, 'none', { sw: 27, stroke: T.moonSide }) + sleepers + rail(-6) + rail(6);
}

const wheels = (xs) => xs.map((x) => circ(x, 0, 4.5, T.night3, { sw: 3 })).join('');

/** The engine: a short boiler front, a cab and a chimney. 45 wu wide. */
export const engine = () => [
  shadow(3, 3, 24, 6),
  rect(-21, -9, 45, 9, T.night3),
  rect(-21, -30, 24, 21, T.experience, { r: 6 }),
  rect(-18, -45, 9, 15, T.night3),
  rect(-21, -48, 15, 6, T.moon),
  circ(-21, -18, 4, T.lamp),
  rect(3, -39, 21, 30, T.experience),
  rect(0, -45, 27, 6, T.moon),
  rect(9, -33, 9, 12, T.lamp),
  line(3, -15, 24, -15, { sw: 3, stroke: T.moon }),
  wheels([-12, 3, 18]),
].join('');

/** One carriage: cream body, coral roof, three windows. */
export const carriage = (i = 0) => [
  shadow(3, 3, 24, 6),
  rect(-21, -30, 42, 30, T.moon, { r: 3 }),
  rect(-21, -39, 42, 12, i % 2 ? T.experienceSide : T.experience, { r: 4.5 }),
  [-15, -3, 9].map((x, k) => rect(x, -24, 9, 9, (k + i) % 3 ? T.lamp : T.ink)).join(''),
  rect(-21, -9, 42, 6, T.experience),
  wheels([-12, 12]),
].join('');

// ---- Stations ----

/** A platform slab with a pale warning edge, drawn flat. (x, y) is its centre. */
export const platform = (x, y, w, h) =>
  g(x, y, rect(-w / 2, -h / 2 + 6, w, h, T.experienceSide) + rect(-w / 2, -h / 2, w, h, T.sand) + line(-w / 2 + 6, h / 2 - 6, w / 2 - 6, h / 2 - 6, { dash: '6 9', sw: 3 }));

/** A platform canopy on two posts with a scalloped edge. */
export function canopy(x, y, w = 108, fill = T.education) {
  let teeth = '';
  for (let k = -w / 2; k < w / 2 - 6; k += 12) teeth += poly([[k, -33], [k + 12, -33], [k + 6, -27]], (k / 12) % 2 ? T.moon : fill);
  return g(x, y, [
    shadow(8, 2, w / 2, 6),
    rect(-w / 2 + 9, -33, 6, 33, T.night3), rect(w / 2 - 15, -33, 6, 33, T.night3),
    poly([[-w / 2, -33], [-w / 2 + 9, -51], [w / 2 + 9, -51], [w / 2, -33]], fill),
    line(-w / 2 + 6, -42, w / 2 + 3, -42, { sw: 3, op: 0.4 }),
    teeth,
  ]);
}

/** A name board on two legs, with a company name over several lines. */
export function nameBoard(x, y, rows, band = T.education) {
  const w = Math.max(...rows.map((r) => letterWidth(r))) + 18;
  const h = rows.length * 21 + 9;
  return g(x, y, [
    shadow(5, 1, w / 2, 5),
    rect(-w / 2 + 9, -12, 6, 12, T.night3), rect(w / 2 - 15, -12, 6, 12, T.night3),
    rect(-w / 2, -h - 12, w, h, T.moon),
    rect(-w / 2, -h - 18, w, 9, band),
    rows.map((r, i) => word(0, -h - 12 + 24 + i * 21 - 3, r)).join(''),
  ]);
}

// ---- Clock tower and departures ----

/** The station clock tower: brick base with an arch, tall shaft, big clock, pointed roof. */
export function clockTower(x, y) {
  const wall = T.moon;
  let ticks = '';
  for (let k = 0; k < 12; k += 1) {
    const a = (k * Math.PI) / 6;
    ticks += line(Math.cos(a) * 21, -144 + Math.sin(a) * 21, Math.cos(a) * 25, -144 + Math.sin(a) * 25, { sw: 3 });
  }
  return g(x, y, [
    shadow(18, 3, 66, 12),
    // side wings
    poly([[51, -48], [63, -54], [63, -6], [51, 0]], shade(wall, 0.32)),
    rect(-51, -48, 102, 48, wall),
    poly([[-60, -48], [-48, -66], [63, -66], [57, -48]], T.education),
    windows('clockwing', -45, -36, 2, 1, { w: 12, h: 18, gx: 66 }),
    path('M-18 0L-18 -24Q0 -48 18 -24L18 0Z', T.ink),
    path('M-12 0L-12 -21Q0 -36 12 -21L12 0Z', T.lamp, { sw: 0 }),
    line(0, -30, 0, 0, { sw: 3 }),
    // shaft
    poly([[27, -117], [36, -123], [36, -66], [27, -66]], shade(wall, 0.32)),
    rect(-27, -117, 54, 51, wall),
    rect(-15, -108, 9, 24, T.ink), rect(6, -108, 9, 24, T.lamp),
    line(-27, -75, 27, -75, { sw: 3, op: 0.5 }),
    // clock stage
    poly([[36, -180], [48, -186], [48, -120], [36, -111]], shade(wall, 0.32)),
    rect(-36, -180, 72, 69, wall),
    rect(-42, -117, 84, 9, T.educationSide),
    circ(0, -144, 27, T.night3), circ(0, -144, 25, T.moon, { sw: 3 }),
    ticks,
    path('M0 -144L-12 -153M0 -144L9 -126', 'none', { sw: 3 }),
    circ(0, -144, 3, T.experience, { sw: 0 }),
    // roof
    poly([[-45, -180], [0, -225], [54, -186], [45, -180]], T.education),
    poly([[0, -225], [54, -186], [45, -180], [9, -180]], T.educationSide),
    line(0, -225, 0, -240, { sw: 3 }),
    poly([[0, -240], [18, -234], [0, -228]], T.lamp),
  ]);
}

/** The departures board: ink text on paper rows, one row per stop and the next one. */
export function departures(x, y) {
  const rows = ['ESYASOFT 2025-26', 'ENMAZ 2025', 'LSEG 2024-25', 'LEADICS 2023-24', 'NEXT: XR GRAPHICS', 'OR VISION 2027'];
  const w = 219;
  const h = rows.length * 24 + 27;
  return g(x, y, [
    shadow(8, 2, w / 2, 7),
    rect(-w / 2 + 18, -18, 9, 18, T.night3), rect(w / 2 - 27, -18, 9, 18, T.night3),
    rect(-w / 2, -18 - h, w, h, T.night2),
    word(0, -h + 3, 'DEPARTURES', 1, { fill: T.lamp }),
    // paper rows: one per stop, then the next one in lamp-light
    [0, 1, 2, 3].map((i) => rect(-w / 2 + 6, -h + 9 + i * 24, w - 12, 21, T.moon, { sw: 3 })).join(''),
    rect(-w / 2 + 6, -h + 105, w - 12, 45, T.lamp),
    rows.map((r, i) => word(0, -h + 9 + (i === 5 ? 4 * 24 + 39 : i * 24 + 18), r)).join(''),
  ]);
}

// ---- Esyasoft: power lines, meters, an office with a server rack ----

export function pylon(x, y) {
  return g(x, y, [
    shadow(6, 2, 24, 6),
    path('M-21 0L-6 -96L6 -96L21 0', 'none', { sw: 6 }),
    path('M-21 0L-6 -96L6 -96L21 0', 'none', { sw: 3, stroke: T.moon }),
    path('M-18 -18L12 -54M18 -18L-12 -54M-12 -54L9 -81M12 -54L-9 -81M-18 -18L18 -18M-12 -54L12 -54', 'none', { sw: 3 }),
    rect(-30, -87, 60, 6, T.moonSide),
    rect(-21, -105, 42, 6, T.moonSide),
    [-27, 27].map((px) => rect(px - 3, -81, 6, 9, T.education)).join(''),
    [-18, 18].map((px) => rect(px - 3, -99, 6, 9, T.education)).join(''),
  ]);
}

/** Drooping wires between two points, drawn from the first one. */
export const wires = (len) =>
  path(`M0 0Q${len / 2} 36 ${len} 0M9 -18Q${len / 2} 12 ${len - 9} -18`, 'none', { sw: 3 });

export const meter = (x, y) =>
  g(x, y, [
    shadow(3, 1, 12, 3),
    rect(-3, -18, 6, 18, T.wood),
    rect(-12, -45, 24, 30, T.moon, { r: 3 }),
    circ(0, -33, 6, T.night2), line(0, -33, 4, -36, { sw: 3, stroke: T.lamp }),
    rect(-6, -24, 12, 3, T.education, { sw: 0 }),
  ]);

const rackFace = (x, y, w, h) => {
  let out = rect(x, y, w, h, T.night2);
  for (let r = 0; r < Math.floor((h - 6) / 9); r += 1) {
    out += rect(x + 3, y + 3 + r * 9, w - 6, 6, T.night3, { sw: 0 }) + rect(x + 6, y + 6 + r * 9, 3, 3, r % 2 ? T.lamp : T.grass, { sw: 0 }) + rect(x + w - 12, y + 6 + r * 9, 3, 3, T.education, { sw: 0 });
  }
  return out;
};

export const serverRack = (x, y) => g(x, y, [shadow(5, 2, 18, 5), poly([[15, -54], [21, -60], [21, -4], [15, 0]], T.ink), rackFace(-15, -54, 30, 54)]);

export const serverOffice = (x, y) =>
  g(x, y, [
    shell(108, 63, { wall: T.moon, roof: T.education, flat: true, rh: 18 }),
    rect(-45, -54, 51, 45, T.lamp),
    rackFace(-39, -48, 18, 39), rackFace(-18, -48, 18, 39),
    path('M-45 -54L6 -54L6 -9L-45 -9Z', 'none'),
    door(30, 0, 21, 39, T.educationSide),
    rect(15, -54, 30, 9, T.education),
    rect(18, -93, 27, 12, T.moonSide), line(-27, -81, -27, -102, { sw: 3 }), circ(-27, -103, 4, T.lamp),
  ]);

// ---- Enmaz: workshop, 3D printer, CAD drawing, tablet test ----

export const workshop = (x, y) =>
  g(x, y, [
    shell(105, 60, { wall: T.moon, roof: T.experienceSide, rh: 27 }),
    rect(-42, -48, 48, 48, T.night),
    path('M-42 -39L6 -39', 'none', { sw: 3 }),
    rect(-36, -18, 36, 6, T.wood), rect(-30, -27, 12, 9, T.education), circ(-9, -24, 6, T.moonSide),
    windows('workshop', 15, -45, 2, 1, { w: 12, h: 18, gx: 9 }),
    rect(12, -18, 36, 6, T.education),
    rect(21, -96, 12, 18, T.moonSide),
  ]);

/** A 3D printer on a table with a small gear on its bed. The head is a separate moving part. */
export const printer = (x, y) =>
  g(x, y, [
    shadow(6, 2, 33, 6),
    path('M-24 -18L-24 0M24 -18L24 0', 'none', { sw: 6 }),
    rect(-33, -24, 66, 9, T.wood),
    rect(-27, -33, 54, 9, T.night3),
    rect(-27, -75, 6, 42, T.education), rect(21, -75, 6, 42, T.education),
    rect(-27, -81, 54, 9, T.education),
    // the gear being printed
    path('M-9 -36L-9 -42L-12 -45L-6 -48L-3 -45L3 -45L6 -48L12 -45L9 -42L9 -36Z', T.lamp),
    rect(-3, -42, 6, 6, T.wood, { sw: 0 }),
  ]);

export const printHead = () => line(-18, 0, 18, 0, { sw: 3 }) + rect(-6, -6, 12, 12, T.moon) + poly([[-3, 6], [3, 6], [0, 9]], T.lamp, { sw: 0 });

/** A CAD drawing of a part, pinned on a board. */
export const cadBoard = (x, y) =>
  g(x, y, [
    shadow(5, 1, 27, 5),
    path('M-18 -12L-24 0M18 -12L24 0', 'none', { sw: 6 }),
    rect(-30, -63, 60, 51, T.wood),
    rect(-24, -57, 48, 39, T.education),
    path('M-15 -48L3 -48L3 -39L15 -39L15 -27L-15 -27Z', 'none', { sw: 3, stroke: T.moon }),
    circ(-6, -36, 4, 'none', { sw: 3, stroke: T.moon }),
    path('M-18 -21L18 -21M18 -48L18 -42', 'none', { sw: 3, stroke: T.moon, dash: '3 3' }),
    circ(-24, -57, 2, T.experience, { sw: 0 }), circ(24, -57, 2, T.experience, { sw: 0 }),
  ]);

/** One person tests a tablet while another watches and points. */
export const tabletTest = (x, y) =>
  g(x, y, [
    person(-15, 0, 'tester', { pose: 'stand', top: T.education }),
    rect(-9, -15, 15, 12, T.night2), rect(-6, -12, 9, 6, T.lamp, { sw: 0 }),
    person(21, 0, 'watcher', { pose: 'read', top: T.about }),
  ]);

// ---- London Stock Exchange Group: a plain office tower, a desk, a rack ----

export function officeTower(x, y) {
  return g(x, y, [
    shadow(14, 3, 42, 10),
    poly([[33, -141], [45, -147], [45, -6], [33, 0]], shade(T.education, 0.35)),
    rect(-33, -141, 66, 141, T.education),
    poly([[-36, -141], [-24, -156], [48, -156], [36, -141]], T.moonSide),
    rect(-9, -165, 24, 12, T.night3), line(-18, -150, -18, -174, { sw: 3 }),
    windows('lseg', -24, -132, 3, 5, { w: 12, h: 15, gx: 6, gy: 6 }),
    door(0, 0, 21, 24),
    rect(-18, -30, 36, 6, T.moon),
  ]);
}

/** A person at a desk with two monitors. */
export const monitorDesk = (x, y) =>
  g(x, y, [
    shadow(6, 1, 36, 6),
    person(0, -27, 'ops', { pose: 'stand', top: T.moon }),
    path('M-27 -12L-27 0M27 -12L27 0', 'none', { sw: 6 }),
    rect(-33, -21, 66, 9, T.wood),
    [-24, 24].map((mx) => line(mx, -21, mx, -27, { sw: 3 }) + rect(mx - 12, -48, 27, 21, T.night2) + path(`M${mx - 6} -42h9M${mx - 6} -36h15`, 'none', { sw: 3, stroke: T.about })).join(''),
  ]);

// ---- Leadics: a small car with a big screen, a whiteboard ----

export const car = (x, y) =>
  g(x, y, [
    shadow(6, 3, 48, 9),
    path('M-45 -9L-45 -27L-33 -30L-21 -54L21 -54L33 -30L45 -27L45 -9Z', T.education),
    // the open cabin, with the big media screen on the dashboard
    path('M-27 -30L-18 -48L18 -48L27 -30Z', T.night),
    rect(-15, -45, 30, 18, T.night2), rect(-12, -42, 9, 6, T.lamp, { sw: 0 }), rect(0, -42, 12, 3, T.moon, { sw: 0 }), rect(0, -36, 9, 3, T.about, { sw: 0 }), rect(-12, -33, 24, 3, T.education, { sw: 0 }),
    rect(-42, -24, 12, 6, T.lamp), rect(30, -24, 12, 6, T.lamp),
    rect(-21, -18, 42, 6, T.night3),
    circ(-27, -6, 9, T.night3), circ(27, -6, 9, T.night3), circ(-27, -6, 3, T.moon, { sw: 0 }), circ(27, -6, 3, T.moon, { sw: 0 }),
  ]);

/** A whiteboard with a sketched interface: a bar, buttons and boxes. */
export const sketchBoard = (x, y) =>
  g(x, y, [
    shadow(5, 1, 30, 5),
    path('M-24 -12L-30 0M24 -12L30 0', 'none', { sw: 6 }),
    rect(-36, -66, 72, 54, T.moon),
    rect(-30, -60, 60, 9, T.education),
    rect(-30, -45, 27, 24, 'none', { sw: 3 }), path('M-30 -45L-3 -21', 'none', { sw: 3 }),
    path('M3 -42h24M3 -33h18', 'none', { sw: 3 }),
    rect(6, -27, 18, 9, T.experience),
  ]);

// ---- Small things round the stations ----

export const ticketMachine = (x, y) =>
  g(x, y, [shadow(4, 1, 15, 4), rect(-12, -45, 24, 45, T.education), rect(-9, -39, 18, 12, T.lamp), rect(-9, -21, 9, 9, T.moon), rect(3, -18, 6, 3, T.ink), rect(-12, -51, 24, 6, T.moon)]);

export const newsStand = (x, y) =>
  g(x, y, [
    shadow(6, 2, 36, 6),
    rect(-30, -51, 6, 51, T.wood), rect(24, -51, 6, 51, T.wood),
    rect(-27, -24, 54, 24, T.education),
    [-21, -3, 15].map((px) => rect(px - 3, -33, 15, 12, T.moon) + path(`M${px} -27h9`, 'none', { sw: 1.5, op: 0.5 })).join(''),
    poly([[-36, -48], [-27, -63], [27, -63], [36, -48]], T.grass),
  ]);

export const pigeons = (x, y) => {
  const bird = ['.KK.....', 'KMMK....', '.KMMKKK.', '..KMMMMK', '...KKKK.', '...K.K..'];
  const pal = { K: T.ink, M: T.moonSide };
  return pix(x - 15, y, bird, pal) + pix(x + 12, y - 9, bird, pal) + pix(x + 6, y + 12, bird, pal);
};

export const luggage = (x, y, fill = T.education) =>
  pix(x, y, ['..KKK....', '..K.K....', 'KKKKKK...', 'KCCCCK.KK', 'KCMCCKKKK', 'KCCCCKKAK', 'KCCCCKKAK', 'KKKKKKKKK'], { K: T.ink, C: fill, M: T.moon, A: T.wood });

/** The level crossing's barrier arm, hinged at its own origin and lying to the right. */
export const barrierArm = (len = 57) => {
  let out = rect(0, -6, len, 9, T.moon);
  for (let k = 9; k < len - 6; k += 18) out += rect(k, -6, 9, 9, T.experienceSide, { sw: 0 });
  return out + rect(0, -6, len, 9, 'none') + circ(len, -1.5, 4.5, T.lamp);
};

export const barrierPost = (x, y) => g(x, y, shadow(4, 1, 12, 4) + rect(-6, -27, 12, 27, T.night3) + circ(0, -33, 6, T.lamp));

export const stripedDeck = (x, y) => g(x, y, rect(-21, -21, 42, 42, T.wood) + path('M-12 -21L-12 21M0 -21L0 21M12 -21L12 21', 'none', { sw: 3, op: 0.6 }));

export const lawn = (x, y, w, h) =>
  g(x, y, path(`M${-w / 2} 0Q${-w / 2} ${-h / 2} 0 ${-h / 2}Q${w / 2} ${-h / 2} ${w / 2} 0Q${w / 2} ${h / 2} 0 ${h / 2}Q${-w / 2} ${h / 2} ${-w / 2} 0Z`, T.grass) + oval(-w / 6, h / 8, 3, 2, T.lamp, { sw: 0 }) + oval(w / 5, -h / 6, 3, 2, T.moon, { sw: 0 }) + oval(w / 12, h / 5, 3, 2, T.moon, { sw: 0 }));

export const stationSign = (x, y, text) => g(x, y, rect(-3, -15, 6, 15, T.night3) + sign(0, -12, text));
