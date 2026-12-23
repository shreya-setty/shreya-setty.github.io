// Drawings that belong only to the Contact island (DESIGN.md 6.9). Origin: base centre.
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, sign, smooth, tint } from './draw.js';
import { door, shell, windows } from './buildings.js';

/** Height of the light room's lamp above the lighthouse's base: the beam starts here. */
export const LAMP_HEIGHT = 213;

/** The tall striped lighthouse on a rock step, with a gallery and a lit light room. */
export function greatLighthouse(x, y) {
  const top = -192;
  const stripes = [];
  const half = (yy) => 27 + ((yy - top) / (-top)) * 18;
  for (let i = 0; i < 6; i += 1) {
    const y0 = top + i * 32;
    const y1 = y0 + 32;
    stripes.push(poly([[-half(y0), y0], [half(y0), y0], [half(y1), y1], [-half(y1), y1]], i % 2 ? T.moon : T.experience));
  }
  let rails = '';
  for (let k = -36; k <= 36; k += 12) rails += line(k, top - 6, k, top - 18, { sw: 3 });
  return g(x, y, [
    shadow(24, 6, 66, 15),
    stripes.join(''),
    // the side away from the light
    poly([[9, top], [27, top], [45, 0], [21, 0]], T.shadow, { sw: 0 }),
    [-150, -102, -54].map((wy, i) => rect(-6, wy, 12, 18, i % 2 ? T.ink : T.lamp, { r: 4.5 })).join(''),
    door(0, 0, 24, 33, T.sea),
    // gallery
    rect(-42, top - 6, 84, 12, T.night3),
    rails,
    line(-39, top - 18, 39, top - 18, { sw: 3 }),
    // light room
    rect(-24, top - 42, 48, 36, T.lamp),
    path(`M-9 ${top - 42}L-9 ${top - 6}M9 ${top - 42}L9 ${top - 6}`, 'none', { sw: 3 }),
    circ(0, -LAMP_HEIGHT, 9, T.moon),
    rect(-30, top - 48, 60, 6, T.night3),
    path(`M-30 ${top - 48}Q-27 ${top - 72} 0 ${top - 75}Q27 ${top - 72} 30 ${top - 48}Z`, T.experience),
    line(0, top - 75, 0, top - 90, { sw: 3 }),
    circ(0, top - 90, 4.5, T.lamp),
  ]);
}

/** The post office: coral walls, a slate roof, a big "POST" sign and a lit window. */
export function postOffice(x, y) {
  const w = 141;
  const h = 78;
  return g(x, y, [
    rect(33, -h - 63, 15, 30, shade(T.experience, 0.2)),
    shell(w, h, { wall: T.experience, roof: T.sea, rh: 39, side: 12, lean: 15 }),
    // awning over the door and window
    rect(-w / 2 + 9, -36, 63, 27, T.lamp),
    path(`M${-w / 2 + 30} -36L${-w / 2 + 30} -9M${-w / 2 + 51} -36L${-w / 2 + 51} -9`, 'none', { sw: 3 }),
    rect(-w / 2 + 6, -9, 69, 6, T.moon),
    windows('post', -w / 2 + 12, -h + 9, 2, 1, { w: 15, h: 18, gx: 87 }),
    door(39, 0, 27, 42, T.sea),
    rect(21, -51, 36, 9, T.moon),
    sign(0, -h - 3, 'POST', { scale: 2 }),
    // a small envelope plate by the door
    rect(3, -33, 15, 12, T.moon, { sw: 3 }), path('M3 -33L10.5 -25.5L18 -33', 'none', { sw: 1.5 }),
  ]);
}

/** A red pillar postbox. */
export const postbox = (x, y) =>
  g(x, y, [
    shadow(5, 2, 18, 5),
    rect(-15, -6, 30, 6, T.night3),
    rect(-12, -39, 24, 33, T.experience),
    poly([[3, -39], [12, -39], [12, -6], [3, -6]], T.experienceSide, { sw: 0 }),
    path('M-15 -39Q-15 -54 0 -54Q15 -54 15 -39Z', T.experience),
    rect(-9, -33, 18, 6, T.ink, { sw: 0 }),
    rect(-6, -21, 12, 9, T.moon, { sw: 3 }),
  ]);

/** The resume kiosk: a counter with rolled documents under a striped awning. */
export function kiosk(x, y) {
  const stripes = [];
  for (let i = 0; i < 6; i += 1) {
    stripes.push(poly([[-42 + i * 14, -54], [-28 + i * 14, -54], [-28 + i * 14 - (i - 2.5) * 2, -69], [-42 + i * 14 - (i - 3.5) * 2, -69]], i % 2 ? T.moon : T.lamp, { sw: 3 }));
  }
  return g(x, y, [
    shadow(8, 2, 48, 8),
    rect(-33, -54, 6, 54, T.night3), rect(27, -54, 6, 54, T.night3),
    rect(-27, -54, 54, 33, T.night),
    rect(-18, -45, 12, 15, T.moon), path('M-15 -39h6M-15 -34h6', 'none', { sw: 1.5 }),
    rect(-36, -24, 72, 24, T.sea),
    rect(-39, -27, 78, 6, T.wood),
    // the rolled document on the counter
    rect(-3, -36, 30, 9, T.moon, { r: 4.5 }), rect(9, -36, 6, 9, T.experience, { sw: 0 }), circ(27, -31.5, 4.5, T.moon, { sw: 3 }),
    stripes.join(''),
    sign(0, -72, 'RESUME'),
    rect(-18, -18, 36, 12, T.moon, { sw: 3 }), path('M-12 -12h24', 'none', { sw: 3 }),
  ]);
}

/** A wooden jetty running out from the shore, on posts. (x, y) is its landward end. */
export const jetty = (x, y, w, len) =>
  g(x, y, [
    [0, 1, 2].map((k) => [-w / 2, w / 2 - 9].map((px) => rect(px, 18 + (k * (len - 27)) / 2, 9, 24, shade(T.wood, 0.3))).join('')).join(''),
    rect(-w / 2, 0, w, len, T.wood),
    path(Array.from({ length: Math.floor(len / 12) }, (_, i) => `M${-w / 2} ${(i + 1) * 12}h${w}`).join(''), 'none', { sw: 1.5, op: 0.6 }),
  ]);

export const envelope = (x, y) => pix(x, y, ['KKKKKKK', 'KKMMMKK', 'KMKMKMK', 'KMMKMMK', 'KKKKKKK'], { K: T.ink, M: T.moon });

/** The mail boat, with a hold full of letters and sacks. Drawn around its waterline. */
export const mailBoat = () => [
  path('M-57 18q15 -9 30 0t30 0t30 0t30 0', 'none', { sw: 3, stroke: T.moon, op: 0.55 }),
  // cabin and funnel
  rect(-42, -42, 36, 33, T.moon),
  rect(-36, -36, 12, 12, T.lamp), rect(-18, -36, 9, 12, T.ink),
  rect(-45, -48, 42, 9, T.sea),
  rect(-33, -66, 12, 18, T.experience), rect(-33, -66, 12, 6, T.night3),
  // sacks and letters
  path('M0 -9Q-3 -30 12 -30Q27 -30 24 -9Z', T.sand), line(6, -30, 18, -30, { sw: 3 }),
  envelope(36, -9), envelope(27, -21), envelope(12, -9),
  path('M-57 -12L57 -12L42 15L-45 15Z', T.sea),
  path('M42 15L57 -12L42 -12L30 15Z', shade(T.sea, 0.3), { sw: 0 }),
  path('M-57 -12L57 -12L42 15L-45 15Z', 'none'),
  line(-51, -3, 51, -3, { sw: 6, stroke: T.experience }),
  circ(-18, 6, 4.5, T.moon), circ(9, 6, 4.5, T.moon),
  line(51, -12, 51, -36, { sw: 3 }), circ(51, -39, 4.5, T.lamp),
].join('');

const GULL = ['..KKK...', '.KMMMKOO', '.KMMMK..', 'KGGGMMK.', 'KKGGGMK.', '..KKKK..', '...O.O..'];
export const gull = (x, y) => pix(x, y, GULL, { K: T.ink, M: T.moon, G: T.line, O: T.lamp });

export const flyingGull = (x, y) =>
  pix(x, y, ['KK.......KK', 'KMKK...KKMK', '.KMMKKKMMK.', '..KKMMMKK..', '....KKK....'], { K: T.ink, M: T.moon });

/** The carrier pigeon in flight, holding an envelope. */
export const carrierPigeon = () =>
  pix(0, 0, ['..KK.........', '..KGK........', '..KGGK....KK.', '...KGGKKKKGGK', 'KK..KGGGGGGOO', 'KGKKGGGGGKK..', '.KGGGGGGK....', '..KKKKKK.....'], { K: T.ink, G: T.line, O: T.lamp }) +
  envelope(3, 15);

export const parcels = (x, y) =>
  g(x, y, [
    shadow(3, 1, 24, 5),
    rect(-21, -18, 21, 18, T.wood), path('M-10.5 -18v18M-21 -9h21', 'none', { sw: 3, stroke: T.sand }),
    rect(3, -15, 18, 15, T.sand), path('M12 -15v15', 'none', { sw: 3, stroke: T.experience }),
    rect(-12, -33, 18, 15, T.sand), path('M-3 -33v15M-12 -25.5h18', 'none', { sw: 3, stroke: T.experience }),
  ]);

export const mailSack = (x, y) =>
  g(x, y, path('M-12 0Q-15 -18 -3 -21L-6 -27L6 -27L3 -21Q15 -18 12 0Z', T.sand) + line(-6, -21, 6, -21, { sw: 3 }) + envelope(3, -3));

/** A flag pole with a coral pennant. */
export const flagPole = (x, y) =>
  g(x, y, [
    shadow(5, 2, 12, 4),
    rect(-9, -6, 18, 6, T.contactSide),
    rect(-3, -126, 6, 120, T.moonSide),
    path('M3 -123q15 -6 24 0t21 0l0 24q-12 6 -21 0t-24 0Z', T.experience, { cls: 'flutter' }),
    circ(0, -129, 4.5, T.lamp),
  ]);

/** A clump of boulders, bigger than the kit's pebbles. */
export const boulders = (x, y, s = 1) =>
  g(x, y, [
    path('M-27 3Q-30 -18 -12 -21Q3 -24 6 -6L9 3Z', T.contactSide),
    path('M3 3Q3 -15 18 -15Q30 -12 27 3Z', tint(T.contactSide, 0.25)),
    path('M-9 9Q-9 -6 3 -6Q15 -3 12 9Z', T.contactSide),
    path('M-21 -12q6 -6 12 -3', 'none', { sw: 3, stroke: T.moon, op: 0.6 }),
  ], { t: s === 1 ? undefined : `scale(${s})` });

/** A paved yard of flagstones, drawn flat on the ground. */
export function paving(x, y, w, h) {
  let lines = '';
  for (let yy = -h / 2 + 15; yy < h / 2; yy += 15) lines += `M${-w / 2} ${yy}h${w}`;
  for (let r = 0; r * 15 < h; r += 1) {
    for (let xx = -w / 2 + (r % 2 ? 15 : 30); xx < w / 2; xx += 30) lines += `M${xx} ${-h / 2 + r * 15}v15`;
  }
  return g(x, y, rect(-w / 2, -h / 2, w, h, T.contactSide) + path(lines, 'none', { sw: 1.5, op: 0.6 }));
}

/** A tide pool: the island's water, ringed with stones. */
export function tidePool(x, y, w, h) {
  const ring = [];
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * Math.PI * 2;
    const k = i % 3 ? 1 : 0.82;
    ring.push([Math.cos(a) * (w / 2) * k, Math.sin(a) * (h / 2) * k]);
  }
  return g(x, y, [
    path(smooth(ring), T.sea, { sw: 3 }),
    path(`M${-w * 0.2} ${-h * 0.1}q6 -6 12 0t12 0M0 ${h * 0.2}q6 -3 12 0`, 'none', { sw: 3, stroke: T.moon, op: 0.55 }),
    [[-0.46, 0.1], [-0.3, 0.36], [0.4, -0.3], [0.46, 0.18]].map(([px, py]) => oval(px * w, py * h, 7.5, 6, T.contactSide, { sw: 3 })).join(''),
  ]);
}
