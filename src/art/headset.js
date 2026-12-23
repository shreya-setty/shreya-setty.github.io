// The headset (DESIGN.md 6.1). An original design: a wide rounded visor with two big
// round lenses, a coral strap, and three small stickers that hint at Shreya's life.
// It is not modelled on any real product. Drawn in a 600 × 400 box, centred on (300, 200).
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, rect } from './draw.js';

export const HEADSET = { w: 600, h: 400, lensL: [214, 205], lensR: [386, 205], lensR0: 68 };

/** A tiny island for the peek through the lenses. */
const islet = (x, y, w, fill, side, extra = '') =>
  g(x, y, [
    path(`M${-w / 2} 0q${w * 0.2} ${-w * 0.36} ${w * 0.54} ${-w * 0.26}q${w * 0.38} ${w * 0.1} ${w * 0.46} ${w * 0.3}q${-w * 0.14} ${w * 0.26} ${-w * 0.56} ${w * 0.22}q${-w * 0.4} ${-w * 0.02} ${-w * 0.44} ${-w * 0.26}z`, side, { t: 'translate(0 7)' }),
    path(`M${-w / 2} 0q${w * 0.2} ${-w * 0.36} ${w * 0.54} ${-w * 0.26}q${w * 0.38} ${w * 0.1} ${w * 0.46} ${w * 0.3}q${-w * 0.14} ${w * 0.26} ${-w * 0.56} ${w * 0.22}q${-w * 0.4} ${-w * 0.02} ${-w * 0.44} ${-w * 0.26}z`, fill),
    extra,
  ], { cls: 'peek-islet' });

/** What shows through one lens: the dotted sea and a few drifting islets. */
function peek(side) {
  const [cx, cy] = side === 'L' ? HEADSET.lensL : HEADSET.lensR;
  const r = HEADSET.lensR0;
  const sea = rect(cx - r, cy - r, r * 2, r * 2, `url(#peek-dots)`, { sw: 0 });
  const islets = side === 'L'
    ? islet(cx - 8, cy + 20, 86, T.projects, T.projectsSide,
        circ(-14, -6, 7, T.grass, { sw: 2.5 }) + rect(4, -18, 16, 18, T.moon, { r: 2, sw: 2.5 }) + rect(8, -13, 6, 6, T.lamp, { sw: 1.5 })) +
      islet(cx + 30, cy - 34, 38, T.earlier, T.earlierSide) +
      circ(cx - 36, cy - 34, 9, T.moon, { sw: 2.5 })
    : islet(cx - 4, cy - 22, 80, T.about, T.aboutSide,
        rect(-12, -16, 14, 16, T.moon, { r: 2, sw: 2.5 }) + circ(14, -4, 6, T.grassDark, { sw: 2.5 })) +
      islet(cx + 8, cy + 32, 62, T.experience, T.experienceSide, rect(-6, -22, 9, 22, T.moon, { r: 1.5, sw: 2.5 }) + circ(-1.5, -24, 3.2, T.lamp, { sw: 1.8 }));
  return `<g clip-path="url(#lens-${side})" class="lens" id="lens-${side}-view">${sea}${islets}</g>`;
}

const donut = g(138, 132, [
  circ(0, 0, 17, T.projects, { sw: 3.5 }),
  path('M-13 -5q5 -9 13 -5q8 -8 13 3q-3 6 -8 3q-5 6 -10 1q-6 3 -8 -2z', T.leadership, { sw: 2.5 }),
  circ(0, 0, 5.5, T.moon, { sw: 3 }),
], { t: 'rotate(-12)' });

const espresso = g(464, 140, [
  rect(-13, -10, 21, 20, '#BDB5A3', { r: 4, sw: 3.5 }),
  path('M8 -4q10 0 10 6q0 7 -10 7', 'none', { sw: 3.5 }),
  oval(-2.5, -7, 7.5, 2.5, T.wood, { sw: 2 }),
  path('M-8 -17q3 -5 0 -9M-1 -17q3 -5 0 -9', 'none', { sw: 2.5 }),
], { t: 'rotate(10)' });

// An original, generic mech head: a blocky helmet with one visor bar. Our own shapes.
const mech = g(146, 262, [
  path('M-13 8L-15 -6L-8 -14L8 -14L15 -6L13 8L5 13L-5 13Z', T.education, { sw: 3 }),
  rect(-10, -5, 20, 6, T.lamp, { r: 2, sw: 2.2 }),
  path('M0 -14L0 -21M-15 -6L-21 -11M15 -6L21 -11', 'none', { sw: 2.5 }),
  path('M-4 6L4 6', 'none', { sw: 2 }),
], { t: 'rotate(-8) scale(0.85)' });

/** The whole headset. `o.peek === false` leaves the lenses as plain sea (for small icons). */
export function headset(o = {}) {
  const r = HEADSET.lensR0;
  const [lx, ly] = HEADSET.lensL;
  const [rx, ry] = HEADSET.lensR;
  const defs =
    `<defs><pattern id="peek-dots" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="${T.sea}" stroke="none"/><circle cx="9" cy="9" r="1.6" fill="${T.seaDot}" stroke="none"/></pattern>` +
    `<clipPath id="lens-L"><circle cx="${lx}" cy="${ly}" r="${r}"/></clipPath><clipPath id="lens-R"><circle cx="${rx}" cy="${ry}" r="${r}"/></clipPath></defs>`;
  const strap = g(0, 0, [
    path('M92 200C40 4 560 4 508 200', 'none', { sw: 32 }),
    path('M92 200C40 4 560 4 508 200', 'none', { sw: 26, stroke: T.experience }),
    path('M190 70C250 52 350 52 410 70', 'none', { sw: 2.5, op: 0.35 }),
    rect(282, 44, 36, 20, T.experienceSide, { r: 5, sw: 3 }),
  ], { cls: 'strap', id: 'headset-strap' });
  const body = g(0, 0, [
    rect(100, 122, 400, 188, T.moonSide, { r: 66, sw: 5 }),
    rect(100, 108, 400, 188, T.moon, { r: 66, sw: 5, id: 'headset-face' }),
    path('M258 297Q300 236 342 297Z', T.night, { sw: 5, id: 'headset-nose' }),
    donut, espresso, mech,
    circ(300, 138, 7, T.grass, { sw: 3 }),
    rect(482, 214, 30, 13, T.experience, { r: 6.5, sw: 3 }),
    path('M440 262q18 -6 26 -24', 'none', { sw: 2.5, op: 0.3 }),
  ], { id: 'headset-body' });
  const lenses = g(0, 0, [
    circ(lx, ly, r + 10, T.ink, { sw: 0, id: 'rim-L' }),
    circ(rx, ry, r + 10, T.ink, { sw: 0, id: 'rim-R' }),
    o.peek === false
      ? circ(lx, ly, r, T.sea, { sw: 0 }) + circ(rx, ry, r, T.sea, { sw: 0 })
      : peek('L') + peek('R'),
    path(`M${lx - 42} ${ly - 40}q16 -18 42 -20`, 'none', { sw: 7, stroke: T.moon, op: 0.55 }),
    path(`M${rx - 42} ${ry - 40}q16 -18 42 -20`, 'none', { sw: 7, stroke: T.moon, op: 0.55 }),
  ], { id: 'headset-lenses' });
  const floor = oval(300, 352, 196, 17, T.shadow, { sw: 0, id: 'headset-shadow' });
  return defs + floor + g(0, 0, strap + body + lenses, { id: 'headset-float' });
}
