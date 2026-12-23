// Boats and things on the water. Every boat carries one small lamp-light lantern and
// leaves a short foam wake (DESIGN.md 7.1). Origin: waterline centre.
import { T } from '../data/tokens.js';
import { circ, g, line, path, rect } from './draw.js';

const wake = (w) => path(`M${-w} 7q${w / 6} -5 ${w / 3} 0t${w / 3} 0`, 'none', { sw: 2.5, stroke: T.moon, op: 0.55, cls: 'wake' });
const lantern = (x, y) => line(x, y, x, y + 5, { sw: 1.5 }) + circ(x, y + 7, 2.6, T.lamp, { sw: 1.5 });

export const ferry = (x, y, o = {}) =>
  g(x, y, [
    wake(34),
    path('M-34 -8L34 -8L27 6L-27 6Z', T.experience),
    path('M27 6L34 -8L22 -8L18 6Z', T.experienceSide, { sw: 0 }),
    path('M-34 -8L34 -8L27 6L-27 6Z', 'none'),
    rect(-22, -24, 40, 16, T.moon, { r: 2.5 }),
    rect(-17, -20, 7, 7, T.lamp, { r: 1, sw: 1.8 }), rect(-6, -20, 7, 7, T.ink, { r: 1, sw: 1.8 }), rect(5, -20, 7, 7, T.lamp, { r: 1, sw: 1.8 }),
    rect(4, -36, 9, 12, T.experience, { r: 1.5, sw: 2.2 }),
    line(-20, -24, -20, -40, { sw: 2 }),
    path('M-20 -40L-9 -37L-20 -33Z', T.lamp, { sw: 1.8, cls: 'flutter' }),
    lantern(26, -16),
    line(26, -8, 26, -16, { sw: 1.5 }),
  ], { id: o.id, cls: 'boat' });

export const sailboat = (x, y, o = {}) =>
  g(x, y, [
    wake(20),
    path('M-20 -4L20 -4L14 7L-14 7Z', o.hull || T.wood),
    line(0, -4, 0, -42, { sw: 2.5 }),
    path('M2 -40L22 -10L2 -10Z', T.moon),
    path('M-2 -34L-15 -10L-2 -10Z', o.sail || T.moon),
    path('M2 -10L22 -10L12 -25Z', '#A9A293', { sw: 0, op: 0.5 }),
    lantern(-16, -12),
    line(-16, -4, -16, -12, { sw: 1.5 }),
  ], { id: o.id, cls: 'boat', t: 'rotate(-3)' });

export const rowboat = (x, y, people = '') =>
  g(x, y, [
    wake(16),
    path('M-18 -3Q0 9 18 -3Q0 2 -18 -3Z', T.wood),
    path('M-18 -3Q0 9 18 -3L14 5Q0 11 -14 5Z', T.wood),
    people,
    path('M-4 -2L-22 6M6 -2L24 6', 'none', { sw: 2 }),
    lantern(16, -10), line(16, -3, 16, -10, { sw: 1.5 }),
  ], { cls: 'boat' });

export const tug = (x, y) =>
  g(x, y, [
    wake(18),
    path('M-18 -6L18 -6L14 6L-14 6Z', T.education),
    rect(-9, -18, 15, 12, T.moon, { r: 2 }),
    rect(-5, -15, 6, 5, T.lamp, { r: 1, sw: 1.5 }),
    rect(0, -27, 6, 9, T.experience, { r: 1, sw: 2 }),
    lantern(14, -13), line(14, -6, 14, -13, { sw: 1.5 }),
  ], { cls: 'boat' });

export const buoy = (x, y, fill = T.experience) =>
  g(x, y, [
    path('M-8 4q4 -3 8 0t8 0', 'none', { sw: 2, stroke: T.moon, op: 0.55 }),
    path('M-6 2L6 2L3.5 -9L-3.5 -9Z', fill, { sw: 2.2 }),
    rect(-2.5, -6, 5, 3, T.moon, { sw: 0 }),
    line(0, -9, 0, -14, { sw: 2 }),
    circ(0, -15.5, 2.2, T.lamp, { sw: 1.5 }),
  ], { cls: 'buoy' });

/** A small wave: one curved dash of foam. */
export const wave = (x, y, w = 16) =>
  path(`M${x} ${y}q${w / 4} -4 ${w / 2} 0t${w / 2} 0`, 'none', { sw: 2.5, stroke: T.moon, op: 0.5, cls: 'wave' });
