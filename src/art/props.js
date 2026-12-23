// Street furniture and small props. Origin: base centre. DESIGN.md 5.3.
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, pix, rect, shadow, sign } from './draw.js';

/** A street lamp. Lamps are flat lamp-light, never glows. */
export const lamp = (x, y, o = {}) =>
  pix(x, y, ['.KKKK', 'KLLLK', 'KLLLK', '.KKKK', '..K..', '..K..', '..K..', '..K..', '..K..', '..K..', '.KKK.'], { K: T.ink, L: T.lamp }, { id: o.id });

export const bench = (x, y, o = {}) =>
  g(x, y, [
    oval(2, 1, 14, 3, T.shadow, { sw: 0 }),
    rect(-13, -15, 26, 6, o.fill || T.wood, { r: 1.5, sw: 2 }),
    rect(-14, -8, 28, 5, o.fill || T.wood, { r: 1.5, sw: 2 }),
    path('M-10 -3L-10 0M10 -3L10 0', 'none', { sw: 2.5 }),
  ], { id: o.id });

const BIKE = ['...FF...FF.', '....FFFFF..', '.KKK.F.FKKK', 'K...KFK...K', 'K...K.K...K', '.KKK...KKK.'];
export const bike = (x, y, o = {}) => pix(x, y, BIKE, { K: T.ink, F: o.fill || T.experience }, { id: o.id });

export const bikeRack = (x, y) =>
  g(x, y, rect(-36, -3, 72, 3, T.ink, { sw: 0 }) + bike(-18, 0, { fill: T.education }) + bike(18, 0));

export const crate = (x, y, label, o = {}) =>
  g(x, y, [
    oval(2, 0, 10, 2.5, T.shadow, { sw: 0 }),
    rect(-8, -14, 16, 14, o.fill || T.wood, { r: 1.5, sw: 2 }),
    path('M-8 -9.5L8 -9.5M-8 -4.5L8 -4.5', 'none', { sw: 1.5 }),
    label ? rect(-5, -11, 10, 5, T.moon, { sw: 0 }) : '',
  ], { id: o.id });

export const crates = (x, y, label) => crate(x - 9, y, label) + crate(x + 9, y, label) + crate(x, y - 13, label);

export const bin = (x, y) =>
  g(x, y, oval(1, 0, 6, 2, T.shadow, { sw: 0 }) + path('M-5 -12L5 -12L4 0L-4 0Z', T.education, { sw: 2 }) + rect(-6, -14.5, 12, 3, T.educationSide, { r: 1.2, sw: 2 }));

export const bollard = (x, y) => pix(x, y, ['KKK', 'KMK', 'KKK', 'KWK', 'KKK'], { K: T.ink, M: T.moon, W: T.wood });

export const ropeCoil = (x, y) =>
  g(x, y, oval(0, -2, 7, 3.5, T.sand, { sw: 2 }) + oval(0, -4.5, 6, 3, T.sand, { sw: 2 }) + oval(0, -4.5, 2, 1, T.ink, { sw: 0 }));

/** Bunting: a sagging string of small flags between two points. */
export function bunting(x1, y1, x2, y2, colours = [T.experience, T.moon, T.lamp, T.education]) {
  const sag = 10;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  let out = path(`M${x1} ${y1}Q${mx} ${my + sag} ${x2} ${y2}`, 'none', { sw: 1.5 });
  const count = Math.max(4, Math.round(Math.abs(x2 - x1) / 14));
  for (let i = 1; i < count; i += 1) {
    const t = i / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (my + sag) + t * t * y2;
    out += path(`M${px - 3.5} ${py}L${px + 3.5} ${py}L${px} ${py + 7}Z`, colours[i % colours.length], { sw: 1.5 });
  }
  return out;
}

export const balloons = (x, y) =>
  g(x, y, path('M0 0L-5 -18M0 0L5 -20M0 0L0 -26', 'none', { sw: 1.2 }) + oval(-6, -22, 4.5, 5.5, T.experience, { sw: 2 }) + oval(6, -24, 4.5, 5.5, T.education, { sw: 2 }) + oval(0, -31, 4.5, 5.5, T.lamp, { sw: 2 }));

/** A cart with an awning: `kind` is the word on it (short, from DESIGN.md). */
export const cart = (x, y, o = {}) =>
  g(x, y, [
    oval(2, 1, 17, 3.5, T.shadow, { sw: 0 }),
    path('M-12 -30L-12 -12M12 -30L12 -12', 'none', { sw: 2 }),
    rect(-14, -16, 28, 12, o.fill || T.moon, { r: 2, sw: 2.2 }),
    path('M-17 -30L17 -30L14 -37L-14 -37Z', o.awning || T.experience, { sw: 2.2 }),
    path('M-8 -37L-9 -30M0 -37L0 -30M8 -37L9 -30', 'none', { sw: 1.5, stroke: T.moon }),
    circ(-9, -3, 4, T.wood, { sw: 2 }), circ(9, -3, 4, T.wood, { sw: 2 }),
    o.goods || '',
  ], { id: o.id });

export const flag = (x, y, o = {}) =>
  g(x, y, line(0, 0, 0, -44, { sw: 2.5 }) + path('M0 -44L20 -39L0 -33Z', o.fill || T.experience, { sw: 2, cls: 'flutter' }) + circ(0, -45, 2, T.lamp, { sw: 1.5 }));

export const table = (x, y, o = {}) =>
  g(x, y, oval(1, 1, 11, 3, T.shadow, { sw: 0 }) + path('M-7 -9L-7 0M7 -9L7 0', 'none', { sw: 2 }) + rect(-11, -12, 22, 4.5, o.fill || T.moon, { r: 1.5, sw: 2 }) + (o.on || ''));

export const laptop = (x, y, screen = T.education) =>
  g(x, y, path('M-6 0L6 0L5 -8L-5 -8Z', screen, { sw: 1.8 }) + path('M-7 0L7 0L8 2.5L-8 2.5Z', T.moon, { sw: 1.8 }));

/** An easel or noticeboard on two legs with something pinned to it. */
export const board = (x, y, w, h, o = {}) =>
  g(x, y, [
    path(`M${-w / 2 + 4} ${-6}L${-w / 2 + 1} 0M${w / 2 - 4} ${-6}L${w / 2 - 1} 0`, 'none', { sw: 2.5 }),
    rect(-w / 2, -h - 6, w, h, o.fill || T.moon, { r: 2, sw: 2.5 }),
    o.on || '',
  ], { id: o.id });

/** A big labelled crate, large enough for a word in pixel letters. */
export const bigCrate = (x, y, label) =>
  g(x, y, [
    oval(3, 0, 30, 5, T.shadow, { sw: 0 }),
    rect(-27, -33, 54, 33, T.wood, { sw: 3 }),
    path('M-27 -24L27 -24M-27 -6L27 -6', 'none', { sw: 3 }),
    sign(0, -9, label),
  ]);
