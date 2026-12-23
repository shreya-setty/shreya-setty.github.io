// Clouds, birds, the blimp and other things in the sky (DESIGN.md 7.2).
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, poly, rect, word } from './draw.js';
import { letterWidth } from './letters.js';

const CLOUDS = [
  'M-50 14q-16 -4 -8 -18q-2 -18 18 -18q8 -16 28 -10q16 -12 32 2q22 -2 22 18q16 8 2 20q-4 8 -16 6h-66q-12 4 -12 0z',
  'M-34 10q-12 -4 -4 -14q0 -14 16 -12q8 -12 24 -4q18 -4 18 12q12 6 0 16q-2 4 -10 2h-36q-8 2 -8 0z',
  'M-70 14q-18 -2 -10 -18q-4 -18 18 -20q6 -18 30 -12q14 -16 36 -4q20 -12 36 6q24 0 22 20q14 10 -2 22q-6 8 -20 6h-92q-16 4 -18 0z',
];

/** size 1, 2 or 3. Flat, outlined, never blurred. */
export const cloud = (x, y, size = 1, o = {}) =>
  g(x, y, path(CLOUDS[size - 1], T.cloud) + path(size === 3 ? 'M-40 6q20 6 44 0' : 'M-18 4q10 4 22 0', 'none', { sw: 2, op: 0.35 }), { cls: 'cloud', id: o.id });

/** A small flock: two-curve ink "v" shapes. */
export function birds(x, y, count = 3) {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const bx = i * 13 - (i % 2) * 4;
    const by = (i % 2) * 8 - i * 2;
    out += path(`M${bx - 5} ${by - 3}q3 -1 5 3q2 -4 5 -3`, 'none', { sw: 1.8 });
  }
  return g(x, y, out, { cls: 'birds' });
}

export const gull = (x, y) =>
  g(x, y, path('M-11 -2Q-5 -8 0 0Q5 -8 11 -2Q5 -3 0 3Q-5 -3 -11 -2Z', T.moon, { sw: 1.8 }) + path('M0 1L3 3', 'none', { sw: 1.5, stroke: T.projects }), { cls: 'birds' });

export const blimp = (x, y, text) =>
  g(x, y, [
    path('M52 -6L74 -22L74 14Z', T.experience),
    oval(0, 0, 60, 24, T.moon),
    path('M-58 4Q0 30 58 6Q0 16 -58 4Z', T.moonSide, { sw: 0 }),
    oval(0, 0, 60, 24, 'none'),
    path('M-30 -21Q-26 0 -30 21M10 -24Q16 0 10 24', 'none', { sw: 1.8, op: 0.5 }),
    rect(-16, 24, 30, 10, T.experience, { r: 4, sw: 2.5 }),
    rect(-10, 26.5, 5, 4, T.lamp, { sw: 1.2 }), rect(-1, 26.5, 5, 4, T.lamp, { sw: 1.2 }),
    line(74, -4, 96, -4, { sw: 1.5 }),
    path(`M96 -18L${114 + letterWidth(text)} -18L${105 + letterWidth(text)} -4.5L${114 + letterWidth(text)} 9L96 9Z`, T.moon, { sw: 3 }),
    word(102 + letterWidth(text) / 2, 3, text),
  ], { cls: 'blimp' });

export const balloon = (x, y) =>
  g(x, y, [
    path('M-26 -40Q-30 -4 -7 8L7 8Q30 -4 26 -40Q24 -70 0 -70Q-24 -70 -26 -40Z', T.leadership),
    path('M-9 -69Q-16 -30 -5 8L5 8Q16 -30 9 -69Q0 -72 -9 -69Z', T.lamp, { sw: 2 }),
    path('M-7 8L-5 20M7 8L5 20', 'none', { sw: 1.5 }),
    rect(-7, 20, 14, 10, T.wood, { r: 2, sw: 2.2 }),
  ], { cls: 'balloon' });

export const satellite = (x, y) =>
  g(x, y, [
    rect(-26, -6, 16, 12, T.education, { sw: 2 }), rect(10, -6, 16, 12, T.education, { sw: 2 }),
    path('M-18 -6L-18 6M18 -6L18 6', 'none', { sw: 1.2 }),
    rect(-9, -8, 18, 16, T.moon, { r: 3, sw: 2.2 }),
    line(0, -8, 0, -16, { sw: 1.8 }), circ(0, -17.5, 2.4, T.lamp, { sw: 1.5 }),
  ], { cls: 'satellite' });

export const paperPlane = (x, y) =>
  g(x, y, poly([[-12, 2], [14, -8], [-2, 8], [-3, 2]], T.moon, { sw: 1.8 }) + line(-3, 2, 14, -8, { sw: 1.2 }), { cls: 'plane' });
