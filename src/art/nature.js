// Trees, bushes and water. Chunky and slightly irregular: bushes and crowns are
// overlapping circles, never one perfect circle (DESIGN.md 5.3 rule 5). Origin: base centre.
import { T } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { circ, g, oval, path, rect, shadow, smooth } from './draw.js';

/** Overlapping circles drawn as one outlined clump with a darker lower-right side. */
function clump(blobs, fill, dark) {
  const outline = blobs.map(([x, y, r]) => circ(x, y, r, fill)).join('');
  const fills = blobs.map(([x, y, r]) => circ(x, y, r, fill, { sw: 0 })).join('');
  const shadeBlob = blobs[blobs.length - 1];
  const side = path(
    `M${shadeBlob[0] + shadeBlob[2] * 0.75} ${shadeBlob[1] - shadeBlob[2] * 0.5}A${shadeBlob[2]} ${shadeBlob[2]} 0 0 1 ${shadeBlob[0] - shadeBlob[2] * 0.5} ${shadeBlob[1] + shadeBlob[2] * 0.82}A${shadeBlob[2] * 1.5} ${shadeBlob[2] * 1.5} 0 0 0 ${shadeBlob[0] + shadeBlob[2] * 0.75} ${shadeBlob[1] - shadeBlob[2] * 0.5}Z`,
    dark, { sw: 0 },
  );
  return outline + fills + side;
}

/** kind 1: round crown. kind 2: tall, three tiers. kind 3: wide, low. Height 30 to 50 wu. */
export function tree(x, y, kind = 1, o = {}) {
  const fill = o.fill || (kind === 2 ? T.grassDark : T.grass);
  const dark = o.dark || (kind === 2 ? '#34523B' : T.grassDark);
  let body;
  if (kind === 2) {
    body = rect(-3, -14, 6, 14, T.wood, { sw: 2.5 }) +
      path('M-15 -12L0 -30L15 -12Z', fill) + path('M-12 -24L0 -40L12 -24Z', fill) + path('M-9 -35L0 -50L9 -35Z', fill) +
      path('M0 -30L15 -12L5 -12Z', dark, { sw: 0 }) + path('M0 -40L12 -24L4 -24Z', dark, { sw: 0 }) + path('M0 -50L9 -35L3 -35Z', dark, { sw: 0 });
  } else if (kind === 3) {
    body = rect(-3.5, -14, 7, 14, T.wood, { sw: 2.5 }) +
      clump([[-13, -22, 11], [12, -21, 12], [0, -30, 13], [1, -19, 11]], fill, dark);
  } else {
    body = rect(-3, -16, 6, 16, T.wood, { sw: 2.5 }) +
      clump([[-8, -28, 10], [8, -27, 10], [0, -37, 11], [1, -25, 10]], fill, dark);
  }
  return g(x, y, shadow(0, 0, kind === 3 ? 18 : 13) + body, { id: o.id, cls: o.cls });
}

/** kind 1: three blobs. kind 2: five blobs with small flowers. */
export function bush(x, y, kind = 1, o = {}) {
  const fill = o.fill || T.grass;
  const blobs = kind === 2
    ? [[-14, -6, 7], [-5, -10, 9], [6, -9, 8], [14, -5, 6], [0, -5, 7]]
    : [[-7, -6, 7], [6, -6, 7], [0, -10, 8]];
  let out = clump(blobs, fill, o.dark || T.grassDark);
  if (kind === 2) {
    const dot = o.flower || T.leadership;
    out += circ(-8, -11, 1.8, dot, { sw: 0 }) + circ(4, -13, 1.8, dot, { sw: 0 }) + circ(11, -7, 1.8, dot, { sw: 0 });
  }
  return g(x, y, out, { id: o.id });
}

/** A pond: flat sea-coloured blob with a foam curve and optional ducks. Drawn on the ground. */
export function pond(x, y, w, h, id, o = {}) {
  const points = [];
  const count = 9;
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    const k = 0.82 + seeded(id + i, 5) * 0.3;
    points.push([Math.cos(a) * (w / 2) * k, Math.sin(a) * (h / 2) * k]);
  }
  let out = path(smooth(points), o.fill || T.sea, { sw: 2.5 }) +
    path(`M${-w * 0.2} ${-h * 0.1}q6 -4 12 0t12 0`, 'none', { sw: 2, stroke: T.moon, op: 0.55 }) +
    path(`M${w * 0.02} ${h * 0.16}q5 -3 10 0`, 'none', { sw: 2, stroke: T.moon, op: 0.55 });
  for (let i = 0; i < (o.ducks || 0); i += 1) {
    const dx = (i - ((o.ducks - 1) / 2)) * 16;
    out += g(dx, (i % 2) * 6 - 2, duck(), { cls: 'duck' });
  }
  return g(x, y, out, { id: o.id });
}

export const duck = () =>
  oval(0, 0, 5, 3.2, T.moon, { sw: 1.8 }) + circ(4.5, -3.5, 2.6, T.moon, { sw: 1.8 }) + path('M7 -3.5L9.5 -3', 'none', { sw: 1.8, stroke: T.projects });

/** A few rocks. */
export const rocks = (x, y, o = {}) =>
  g(x, y, path('M-12 0Q-13 -9 -5 -10Q2 -11 4 -4L6 0Z', o.fill || T.contactSide, { sw: 2.5 }) + path('M3 0Q4 -7 10 -6Q15 -5 14 0Z', o.fill2 || T.contact, { sw: 2.5 }));

/** A flower bed or planter box. */
export const planter = (x, y, o = {}) =>
  g(x, y, rect(-11, -7, 22, 7, T.wood, { r: 1.5, sw: 2 }) + circ(-6, -9, 3.5, T.grass, { sw: 2 }) + circ(0, -10.5, 4, T.grassDark, { sw: 2 }) + circ(6, -9, 3.5, T.grass, { sw: 2 }) + circ(0, -11, 1.4, o.flower || T.lamp, { sw: 0 }));
