// Small helpers for writing SVG by hand in code. Every drawing in the site goes through
// these, so the rules in DESIGN.md 5.3 hold everywhere: ink outlines in world units,
// round joins, one flat fill per shape, no gradients, glows or filters.
import { T } from '../data/tokens.js';
import { letters, letterWidth } from './letters.js';

export const n = (v) => Math.round(v * 10) / 10;

// Every drawing is rendered to pixel sprites: one sprite pixel is PX world units.
// Strokes are never thinner than one pixel, and groups sit on the pixel grid.
export { PX } from '../data/px.js';
import { PX } from '../data/px.js';
const snap = (v) => Math.round(v / PX) * PX;

function extra(o = {}) {
  let s = '';
  if (o.sw !== undefined) s += o.sw === 0 ? ' stroke="none"' : ` stroke-width="${Math.max(o.sw, o.thin ? 0 : PX)}"`;
  if (o.stroke) s += ` stroke="${o.stroke}"`;
  if (o.op !== undefined) s += ` opacity="${o.op}"`;
  if (o.dash) s += ` stroke-dasharray="${o.dash}"`;
  if (o.cls) s += ` class="${o.cls}"`;
  if (o.id) s += ` id="${o.id}"`;
  if (o.t) s += ` transform="${o.t}"`;
  if (o.clip) s += ` clip-path="url(#${o.clip})"`;
  return s;
}

export const rect = (x, y, w, h, fill, o = {}) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${o.r ? ` rx="${o.r}"` : ''} fill="${fill}"${extra(o)}/>`;
export const circ = (cx, cy, r, fill, o = {}) =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${extra(o)}/>`;
export const oval = (cx, cy, rx, ry, fill, o = {}) =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${extra(o)}/>`;
export const path = (d, fill = 'none', o = {}) => `<path d="${d}" fill="${fill}"${extra(o)}/>`;
export const poly = (points, fill, o = {}) =>
  `<path d="M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z" fill="${fill}"${extra(o)}/>`;
export const line = (x1, y1, x2, y2, o = {}) =>
  `<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" fill="none"${extra(o)}/>`;

/** A group. `x, y` move it; `o.id` names it for pins, search and animation. */
export const g = (x, y, children, o = {}) => {
  const move = x || y ? `translate(${o.free ? n(x) : snap(x)} ${o.free ? n(y) : snap(y)})` : '';
  const t = [move, o.t].filter(Boolean).join(' ');
  return `<g${extra({ ...o, t: t || undefined })}>${Array.isArray(children) ? children.join('') : children}</g>`;
};

/** A flat cast shadow on the ground, to the bottom right (light comes from the top left). */
export const shadow = (cx, cy, rx, ry = rx * 0.32) => oval(cx + rx * 0.18, cy, rx, ry, T.shadow, { sw: 0 });

/** Short words on a drawn sign, in the site's own pixel letters (art/letters.js). */
export const word = (x, y, text, size = 1, o = {}) => letters(x, y, text, { scale: size > 3 ? 1 : size, fill: o.fill, anchor: o.anchor });

/** A sign board with a word on it, centred on x, with its bottom edge at y. */
export const sign = (x, y, text, o = {}) => {
  const scale = o.scale || 1;
  const w = letterWidth(text, scale) + PX * 4;
  const h = PX * 5 * scale + PX * 4;
  const cx = snap(x);
  const by = snap(y);
  return (
    rect(cx - snap(w / 2), by - h, snap(w / 2) * 2, h, o.fill || T.moon, { sw: PX }) +
    letters(cx, by - PX * 2, text, { scale, fill: o.ink })
  );
};

/** The outline defaults that every shape inherits. */
export const inked = (body) =>
  `<g fill="none" stroke="${T.ink}" stroke-width="${PX}" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;

/** A smooth closed curve through points (Catmull-Rom turned into cubic curves). */
export function smooth(points) {
  const p = points;
  const len = p.length;
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < len; i += 1) {
    const [x0, y0] = p[(i - 1 + len) % len];
    const [x1, y1] = p[i];
    const [x2, y2] = p[(i + 1) % len];
    const [x3, y3] = p[(i + 2) % len];
    d += `C${n(x1 + (x2 - x0) / 6)} ${n(y1 + (y2 - y0) / 6)} ${n(x2 - (x3 - x1) / 6)} ${n(y2 - (y3 - y1) / 6)} ${n(x2)} ${n(y2)}`;
  }
  return d + 'Z';
}

/** Darker flat shade of a token colour, for sides that face away from the light. */
export function shade(hex, amount = 0.3) {
  const v = parseInt(hex.slice(1), 16);
  const c = (shift) => Math.round(((v >> shift) & 255) * (1 - amount)).toString(16).padStart(2, '0');
  return `#${c(16)}${c(8)}${c(0)}`.toUpperCase();
}

/** One step lighter, for roofs. */
export function tint(hex, amount = 0.14) {
  const v = parseInt(hex.slice(1), 16);
  const c = (shift) => {
    const k = (v >> shift) & 255;
    return Math.round(k + (207 - k) * amount).toString(16).padStart(2, '0');
  };
  return `#${c(16)}${c(8)}${c(0)}`.toUpperCase();
}

/**
 * True pixel art for the smallest things, drawn as rows of characters: each character is
 * one sprite pixel, looked up in `palette` ('.' is empty). The grid's bottom centre sits
 * at (x, y). Runs of the same colour are merged into one path.
 */
export function pix(x, y, rows, palette, o = {}) {
  const width = Math.max(...rows.map((r) => r.length));
  const left = snap(x) - Math.floor(width / 2) * PX;
  const top = snap(y) - rows.length * PX;
  const paths = {};
  rows.forEach((row, r) => {
    let c = 0;
    while (c < row.length) {
      const ch = row[c];
      let end = c;
      while (end < row.length && row[end] === ch) end += 1;
      if (ch !== '.' && palette[ch]) {
        paths[ch] = (paths[ch] || '') + `M${left + c * PX} ${top + r * PX}h${(end - c) * PX}v${PX}h${-(end - c) * PX}z`;
      }
      c = end;
    }
  });
  const body = Object.entries(paths).map(([ch, d]) => `<path d="${d}" fill="${palette[ch]}" stroke="none"/>`).join('');
  return o.id || o.cls ? `<g${o.id ? ` id="${o.id}"` : ''}${o.cls ? ` class="${o.cls}"` : ''}>${body}</g>` : body;
}
