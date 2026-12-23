// The headset (DESIGN.md 6.1). An original design: a wide rounded visor with two big
// round lenses, a coral strap, and three small stickers that hint at Shreya's life.
// It is not modelled on any real product. Drawn in a 600 × 400 box.
// The lenses are real holes, so the live peek at the world shows through from behind.
import { T } from '../data/tokens.js';
import { circ, g, oval, path, rect } from './draw.js';

export const HEADSET = { w: 600, h: 400, lensL: [214, 205], lensR: [386, 205], r: 68, px: 2 };

const roundRect = (x, y, w, h, r) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const hole = ([cx, cy], r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const holes = hole(HEADSET.lensL, HEADSET.r) + hole(HEADSET.lensR, HEADSET.r);
const pierced = (d, fill, o = {}) => `<path d="${d}${holes}" fill="${fill}" fill-rule="evenodd"${o.sw === 0 ? ' stroke="none"' : ` stroke-width="${o.sw || 5}"`}/>`;

const donut = g(138, 132, [
  circ(0, 0, 17, T.projects, { sw: 3.5 }),
  path('M-13 -5q5 -9 13 -5q8 -8 13 3q-3 6 -8 3q-5 6 -10 1q-6 3 -8 -2z', T.leadership, { sw: 2.5 }),
  circ(0, 0, 5.5, T.moon, { sw: 3 }),
], { t: 'rotate(-12)', free: true });

const espresso = g(464, 140, [
  rect(-13, -10, 21, 20, '#BDB5A3', { r: 4, sw: 3.5 }),
  path('M8 -4q10 0 10 6q0 7 -10 7', 'none', { sw: 3.5 }),
  oval(-2.5, -7, 7.5, 2.5, T.wood, { sw: 2 }),
  path('M-8 -17q3 -5 0 -9M-1 -17q3 -5 0 -9', 'none', { sw: 2.5 }),
], { t: 'rotate(10)', free: true });

// An original, generic mech head: a blocky helmet with one visor bar. Our own shapes.
const mech = g(146, 262, [
  path('M-13 8L-15 -6L-8 -14L8 -14L15 -6L13 8L5 13L-5 13Z', T.education, { sw: 3 }),
  rect(-10, -5, 20, 6, T.lamp, { r: 2, sw: 2.2 }),
  path('M0 -14L0 -21M-15 -6L-21 -11M15 -6L21 -11', 'none', { sw: 2.5 }),
  path('M-4 6L4 6', 'none', { sw: 2 }),
], { t: 'rotate(-8) scale(0.9)', free: true });

const STRAP = 'M92 200C40 4 560 4 508 200';
const BAND = roundRect(100, 122, 400, 188, 66);
const FACE = roundRect(100, 108, 400, 188, 66);

/** The strap, behind everything. */
export const strap = () =>
  path(STRAP, 'none', { sw: 32 }) + path(STRAP, 'none', { sw: 26, stroke: T.experience }) +
  path('M190 70C250 52 350 52 410 70', 'none', { sw: 2.5, stroke: T.experienceSide }) +
  rect(282, 44, 36, 20, T.experienceSide, { r: 5, sw: 3 });

/** The visor with its lens holes, rims, glare and stickers. */
export function visor() {
  const [lx, ly] = HEADSET.lensL;
  const [rx, ry] = HEADSET.lensR;
  const r = HEADSET.r;
  return [
    pierced(BAND, T.moonSide),
    pierced(FACE, T.moon),
    path('M258 297Q300 236 342 297Z', T.night, { sw: 5 }),
    donut, espresso, mech,
    circ(300, 138, 7, T.grass, { sw: 3 }),
    rect(482, 214, 30, 13, T.experience, { r: 6.5, sw: 3 }),
    circ(lx, ly, r + 5, 'none', { sw: 11 }), circ(rx, ry, r + 5, 'none', { sw: 11 }),
    path(`M${lx - 42} ${ly - 40}q16 -18 42 -20`, 'none', { sw: 7, stroke: T.moon, op: 0.55 }),
    path(`M${rx - 42} ${ry - 40}q16 -18 42 -20`, 'none', { sw: 7, stroke: T.moon, op: 0.55 }),
  ].join('');
}

/** The same outline filled with ink: fades in during the reveal so only the lenses read. */
export const visorDark = () =>
  path(STRAP, 'none', { sw: 32 }) + pierced(BAND, T.ink) + pierced(FACE, T.ink) +
  circ(HEADSET.lensL[0], HEADSET.lensL[1], HEADSET.r + 5, 'none', { sw: 11 }) +
  circ(HEADSET.lensR[0], HEADSET.lensR[1], HEADSET.r + 5, 'none', { sw: 11 });

/** Tiny islands that drift behind the lenses. Each is its own sprite. */
const blob = (w, fill, side, extra = '') => {
  const d = `M${-w / 2} 0q${w * 0.2} ${-w * 0.36} ${w * 0.54} ${-w * 0.26}q${w * 0.38} ${w * 0.1} ${w * 0.46} ${w * 0.3}q${-w * 0.14} ${w * 0.26} ${-w * 0.56} ${w * 0.22}q${-w * 0.4} ${-w * 0.02} ${-w * 0.44} ${-w * 0.26}z`;
  return path(d, side, { t: 'translate(0 7)' }) + path(d, fill) + extra;
};

export const PEEK = [
  { name: 'peek-projects', lens: 'L', x: -8, y: 20, w: 100, h: 70, draw: () => blob(86, T.projects, T.projectsSide, circ(-14, -6, 7, T.grass, { sw: 2.5 }) + rect(4, -18, 16, 18, T.moon, { r: 2, sw: 2.5 }) + rect(8, -13, 6, 6, T.lamp, { sw: 1.5 })) },
  { name: 'peek-earlier', lens: 'L', x: 30, y: -34, w: 50, h: 40, draw: () => blob(38, T.earlier, T.earlierSide) },
  { name: 'peek-moon', lens: 'L', x: -36, y: -36, w: 26, h: 26, draw: () => circ(0, 0, 9, T.moon, { sw: 2.5 }) },
  { name: 'peek-about', lens: 'R', x: -4, y: -22, w: 94, h: 66, draw: () => blob(80, T.about, T.aboutSide, rect(-12, -16, 14, 16, T.moon, { r: 2, sw: 2.5 }) + circ(14, -4, 6, T.grassDark, { sw: 2.5 })) },
  { name: 'peek-experience', lens: 'R', x: 8, y: 32, w: 76, h: 70, draw: () => blob(62, T.experience, T.experienceSide, rect(-6, -22, 9, 22, T.moon, { r: 1.5, sw: 2.5 }) + circ(-1.5, -24, 3.2, T.lamp, { sw: 1.8 })) },
];

/** The whole headset in one drawing, with plain sea in the lenses: for icons and sheets. */
export function headset() {
  const [lx, ly] = HEADSET.lensL;
  const [rx, ry] = HEADSET.lensR;
  const peek = (lens, cx, cy) =>
    `<g clip-path="url(#lens-${lens})">` + PEEK.filter((p) => p.lens === lens).map((p) => g(cx + p.x, cy + p.y, p.draw(), { free: true })).join('') + '</g>';
  return (
    `<defs><clipPath id="lens-L"><circle cx="${lx}" cy="${ly}" r="${HEADSET.r}"/></clipPath><clipPath id="lens-R"><circle cx="${rx}" cy="${ry}" r="${HEADSET.r}"/></clipPath></defs>` +
    oval(300, 352, 196, 17, T.shadow, { sw: 0 }) + strap() +
    circ(lx, ly, HEADSET.r, T.sea, { sw: 0 }) + circ(rx, ry, HEADSET.r, T.sea, { sw: 0 }) +
    peek('L', lx, ly) + peek('R', rx, ry) + visor()
  );
}
