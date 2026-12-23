// Drawings that belong only to the Skills island (DESIGN.md 6.6): the market hall, the
// stalls with one skill each, labelled crates and the Git tree. Origin: base centre.
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow } from './draw.js';
import { letters } from './letters.js';

/** A scalloped edge hanging under an awning. Origin: the middle of the awning's lower edge. */
export function valance(w, fill, alt = T.moon) {
  const count = Math.round(w / 18);
  const step = w / count;
  let out = '';
  for (let k = 0; k < count; k += 1) {
    const x0 = -w / 2 + k * step;
    out += path(`M${x0} 0L${x0 + step} 0L${x0 + step} 3Q${x0 + step / 2} 15 ${x0} 3Z`, k % 2 ? alt : fill, { sw: 3 });
  }
  return out;
}

// The goods on each counter. Origin: the middle of the counter top; about 27 wu tall.
const K = { K: T.ink, M: T.moon, D: T.moonSide, L: T.lamp, E: T.education, X: T.experience, G: T.grass, W: T.wood, A: T.about, P: T.leadership, N: T.night2, S: T.skin[1] };
const grid = (x, rows, y = 0) => pix(x, y, rows, K);

const GEAR = ['...KK...', '.KKDDKK.', '.KDDDDK.', 'KDDKKDDK', 'KDDKKDDK', '.KDDDDK.', '.KKDDKK.', '...KK...'];
const CUBE = ['...KKKK....', '.KKLLLLKK..', 'KLLLLLLLLK.', 'KMMKKKKEEK.', 'KMMMMKEEEK.', 'KMMMMKEEEK.', '.KKMMKEKK..', '...KKKK....'];

export const GOODS = {
  gears: () => grid(-18, GEAR) + grid(9, ['.KKKK.', 'KLLLLK', 'KLKKLK', 'KLLLLK', '.KKKK.']) + grid(33, ['.KKK.', 'KDKDK', '.KKK.']),
  litCube: () => grid(0, CUBE) + rect(-30, -6, 9, 6, T.lamp, { sw: 3 }) + rect(21, -9, 9, 9, T.about, { sw: 3 }),
  mesh: () =>
    rect(-9, -6, 18, 6, T.wood, { sw: 3 }) +
    poly([[-33, -15], [-12, -33], [15, -30], [33, -12], [3, -6]], T.about, { sw: 3 }) +
    path('M-33 -15L3 -21L-12 -33M3 -21L15 -30M3 -21L33 -12M3 -21L3 -6', 'none', { stroke: T.moon }),
  rope: () =>
    oval(-12, -6, 21, 9, T.sand, { sw: 3 }) + oval(-12, -12, 18, 9, T.sand, { sw: 3 }) + oval(-12, -15, 9, 3, T.ink, { sw: 0 }) +
    path('M6 -9Q24 -3 21 -18Q18 -27 33 -24', 'none', { sw: 6 }) + path('M6 -9Q24 -3 21 -18Q18 -27 33 -24', 'none', { sw: 3, stroke: T.sand }),
  photos: () => {
    let out = rect(-33, -30, 66, 30, T.wood, { sw: 3 });
    const fills = [T.education, T.lamp, T.about, T.experience, T.leadership, T.grass, T.moon, T.education, T.projects, T.about];
    fills.forEach((fill, k) => { out += rect(-27 + (k % 5) * 12, -24 + Math.floor(k / 5) * 12, 9, 9, fill, { sw: 0 }); });
    return out;
  },
  camera: () =>
    grid(-9, ['..KKKK......', '.KDDDDK.....', 'KKKKKKKKKKKK', 'KDDDKKKKDLDK', 'KDDKEEEEKDDK', 'KDDKEMEEKDDK', 'KDDDKKKKDDDK', 'KKKKKKKKKKKK']) +
    grid(30, ['KKKK', 'KMMK', 'KMEK', 'KKKK']),
  hand: () =>
    rect(-24, -30, 48, 30, T.night2, { sw: 3 }) +
    grid(0, ['....KK.....', '..KKSSKK...', '..SSKSSKK..', '..SSKSSKSS.', 'KKSSSSSSSS.', 'SSSSSSSSSS.', '.KSSSSSSSK.', '..KSSSSSK..'], -3) +
    [[-9, -21], [-3, -27], [3, -24], [0, -12]].map(([x, y]) => rect(x, y, 3, 3, T.lamp, { sw: 0 })).join(''),
  jar: () => {
    let out = rect(-21, -27, 36, 27, T.education, { r: 6, sw: 3 }) + rect(-18, -33, 30, 6, T.moonSide, { sw: 3 });
    const fills = [T.lamp, T.experience, T.moon, T.grass, T.leadership];
    for (let k = 0; k < 14; k += 1) out += rect(-15 + (k % 5) * 6 + (Math.floor(k / 5) % 2) * 3, -9 - Math.floor(k / 5) * 6, 3, 3, fills[k % 5], { sw: 0 });
    return out + circ(27, -6, 5, T.lamp, { sw: 3 }) + circ(-33, -6, 5, T.leadership, { sw: 3 });
  },
  stage: () =>
    rect(-33, -9, 66, 9, T.wood, { sw: 3 }) +
    rect(-33, -30, 9, 21, T.experience, { sw: 3 }) + rect(24, -30, 9, 21, T.experience, { sw: 3 }) +
    poly([[6, -30], [-18, -9], [6, -9]], T.lamp, { sw: 0, op: 0.6 }) + rect(3, -33, 12, 6, T.night2, { sw: 3 }) +
    grid(-6, ['.K.', 'KMK', 'KXK', 'K.K'], -9),
  cube: () => grid(-18, CUBE) + grid(21, ['..KK..', '.KLLK.', 'KLLLLK', 'KKKKKK']),
  sphere: () =>
    rect(-30, -9, 27, 9, T.moonSide, { sw: 3 }) + circ(-16, -21, 12, T.projects, { sw: 3 }) + rect(-21, -27, 6, 6, T.moon, { sw: 0 }) +
    rect(12, -6, 21, 6, T.moonSide, { sw: 3 }) + poly([[12, -6], [22, -33], [33, -6]], T.about, { sw: 3 }),
  board: () =>
    path('M-24 -3L-27 0M24 -3L27 0', 'none', { sw: 3 }) + rect(-30, -33, 54, 30, T.moon, { sw: 3 }) +
    rect(-24, -27, 18, 9, T.experience, { sw: 0 }) + circ(9, -18, 7, T.about, { sw: 0 }) + rect(-24, -12, 30, 3, T.moonSide, { sw: 0 }) +
    line(27, -3, 36, -24, { sw: 6 }) + line(27, -3, 36, -24, { sw: 3, stroke: T.lamp }),
  shapes: () =>
    circ(-15, -18, 9, T.lamp, { sw: 3 }) + rect(-3, -30, 18, 18, T.education, { sw: 3 }) + poly([[12, -9], [24, -30], [33, -9]], T.experience, { sw: 3 }) +
    rect(-33, -15, 66, 15, T.wood, { sw: 3 }) + line(-33, -9, 33, -9, { op: 0.6 }),
};

/** A market stall, `w` wide: striped awning, goods on the counter, the skill's name on the front.
 *  The scalloped edge is added by the island as its own moving part. */
export function skillStall(x, y, name, goods, awning, w = 90) {
  const half = w / 2;
  const top = (w + 6) / 6;
  const stripes = [];
  for (let k = 0; k < 6; k += 1) {
    const x0 = -half - 3 + k * top;
    const t0 = -half + 3 + k * (top - 2);
    stripes.push(poly([[x0, -69], [x0 + top, -69], [t0 + top - 2, -84], [t0, -84]], k % 2 ? T.moon : awning, { sw: 3 }));
  }
  return g(x, y, [
    shadow(6, 0, half + 6, 6),
    rect(-half + 3, -69, w - 6, 42, T.night3, { sw: 3 }),
    rect(-half + 3, -69, 6, 42, T.wood, { sw: 0 }), rect(half - 9, -69, 6, 42, T.wood, { sw: 0 }),
    g(0, -30, GOODS[goods]()),
    rect(-half - 3, -30, w + 6, 6, T.wood, { sw: 3 }),
    rect(-half, -24, w, 24, T.moon, { sw: 3 }),
    letters(0, -6, name),
    stripes.join(''),
  ]);
}

/** The market hall: stone walls with lit arches, a big striped roof and the sign "SKILLS". */
export function marketHall(x, y) {
  const arches = [-93, -48, 48, 93].map((ax, k) =>
    path(`M${ax - 15} 0L${ax - 15} -30Q${ax} -57 ${ax + 15} -30L${ax + 15} 0Z`, k % 3 === 0 ? T.lamp : T.night) +
    rect(ax - 9, -12, 18, 12, T.wood, { sw: 3 })).join('');
  const stripes = [];
  for (let k = 0; k < 12; k += 1) {
    const b0 = -138 + k * 23;
    const t0 = -96 + k * 16;
    stripes.push(poly([[b0, -66], [b0 + 23, -66], [t0 + 16, -138], [t0, -138]], k % 2 ? T.moon : T.experience, { sw: 3 }));
  }
  return g(x, y, [
    shadow(15, 3, 132, 12),
    poly([[120, -66], [135, -72], [135, -6], [120, 0]], shade(T.contact, 0.35)),
    rect(-120, -66, 240, 66, T.contact),
    arches,
    path('M-24 0L-24 -33Q0 -69 24 -33L24 0Z', T.night),
    path('M-15 0L-15 -30Q0 -51 15 -30L15 0Z', T.lamp, { sw: 0 }),
    stripes.join(''),
    poly([[96, -138], [114, -141], [150, -72], [138, -66]], T.experienceSide, { sw: 3 }),
    rect(-102, -144, 204, 9, T.wood, { sw: 3 }),
    // the sign stands on the ridge
    rect(-60, -153, 9, 12, T.wood), rect(51, -153, 9, 12, T.wood),
    rect(-81, -195, 162, 45, T.moon, { sw: 3 }),
    letters(0, -156, 'SKILLS', { scale: 2 }),
    line(-96, -144, -96, -183), path('M-96 -183L-132 -174L-96 -165Z', T.lamp),
    line(96, -144, 96, -183), path('M96 -183L132 -174L96 -165Z', T.lamp),
  ]);
}

// A "#" in the same 3 × 5 pixel style, which the site's letters do not have.
const hash = (x, y) => pix(x, y, ['.K.K.', 'KKKKK', '.K.K.', 'KKKKK', '.K.K.'], { K: T.ink });

/** A crate with a language on its label. `names` is one or two short lines. */
export function skillCrate(x, y, names, w = 60) {
  const two = names.length === 2;
  const h = two ? 51 : 39;
  let label;
  if (names[0] === 'C#') label = letters(-9, -12, 'C') + hash(9, -12);
  else label = two ? letters(0, -27, names[0]) + letters(0, -9, names[1]) : letters(0, -12, names[0]);
  return g(x, y, [
    shadow(5, 0, w / 2 + 3, 6),
    rect(-w / 2 - 3, -h, w + 6, h, T.wood, { sw: 3 }),
    rect(-w / 2 + 3, two ? -45 : -33, w - 6, two ? 39 : 27, T.moon, { sw: 3 }),
    label,
  ]);
}

/** A branching tree sculpture for Git: one trunk, branches that split and join, round commits. */
export function gitTree(x, y) {
  const limbs = 'M0 -18L0 -105M0 -36L-27 -54L-27 -81L0 -96M0 -51L30 -69L30 -102M30 -87L48 -99';
  const dots = [[0, -36, T.lamp], [0, -66, T.lamp], [0, -105, T.lamp], [-27, -54, T.about], [-27, -81, T.about], [30, -69, T.experience], [30, -102, T.experience], [48, -99, T.education]];
  return g(x, y, [
    shadow(5, 0, 30, 7),
    path(limbs, 'none', { sw: 12 }), path(limbs, 'none', { sw: 6, stroke: T.moon }),
    dots.map(([cx, cy, fill]) => circ(cx, cy, 8, fill)).join(''),
    rect(-27, -24, 54, 24, T.moonSide, { sw: 3 }),
    letters(0, -6, 'GIT', { fill: T.ink }),
  ]);
}

/** A round stone fountain. */
export const fountain = (x, y) =>
  g(x, y, [
    shadow(5, 0, 42, 9),
    oval(0, -9, 42, 18, T.contactSide), oval(0, -15, 42, 18, T.contact), oval(0, -15, 33, 12, T.sea),
    rect(-6, -45, 12, 30, T.moon), oval(0, -45, 18, 6, T.contact),
    path('M0 -51Q-24 -72 -27 -18M0 -51Q24 -72 27 -18M0 -51L0 -66', 'none', { stroke: T.moon }),
  ]);

/** A delivery cart: a flat bed of boxes, two wheels and a handle. */
export const deliveryCart = (x, y) =>
  g(x, y, [
    shadow(5, 0, 36, 6),
    rect(-24, -39, 21, 24, T.sand, { sw: 3 }), rect(0, -33, 24, 18, T.projects, { sw: 3 }), rect(-15, -54, 18, 15, T.education, { sw: 3 }),
    rect(-30, -18, 60, 9, T.wood, { sw: 3 }),
    path('M30 -15L45 -33L51 -33', 'none', { sw: 3 }),
    circ(-18, -6, 9, T.moonSide), circ(18, -6, 9, T.moonSide),
  ]);

/** A bare pole for bunting, with a lamp on top. */
export const pole = (x, y, h = 66) => g(x, y, shadow(0, 0, 9, 3) + rect(-3, -h, 6, h, T.wood, { sw: 3 }) + circ(0, -h - 3, 6, T.lamp, { sw: 3 }));

/** A basket of goods on the ground. */
export const basket = (x, y, fill = T.experience) =>
  pix(x, y, ['.FF.FF.', 'FFFFFFF', 'KKKKKKK', 'KWWWWWK', '.KWWWK.', '..KKK..'], { K: T.ink, W: T.wood, F: fill });

/** Bunting in pixels, big enough for each flag to keep its colour. A sagging string from
 *  (x1, y) to (x2, y). */
export function flags(x1, x2, y) {
  let out = '';
  const count = Math.floor((x2 - x1) / 18);
  const mid = (x1 + x2) / 2;
  const half = (x2 - x1) / 2;
  const at = (x) => y + Math.round((12 * (1 - ((x - mid) / half) ** 2)) / 3) * 3;
  out += path(`M${x1} ${y}Q${mid} ${y + 24} ${x2} ${y}`, 'none', { sw: 3 });
  for (let k = 0; k < count; k += 1) {
    const x = x1 + 12 + k * 18;
    const fill = [T.lamp, T.education, T.leadership, T.grass][k % 4];
    out += pix(x, at(x) + 15, ['KKKKK', 'KFFFK', '.KFK.', '.KFK.', '..K..'], { K: T.ink, F: fill });
  }
  return out;
}
