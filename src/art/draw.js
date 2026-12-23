// Small helpers for writing SVG by hand in code. Every drawing in the site goes through
// these, so the rules in DESIGN.md 5.3 hold everywhere: ink outlines in world units,
// round joins, one flat fill per shape, no gradients, glows or filters.
import { T } from '../data/tokens.js';

export const n = (v) => Math.round(v * 10) / 10;

function extra(o = {}) {
  let s = '';
  if (o.sw !== undefined) s += o.sw === 0 ? ' stroke="none"' : ` stroke-width="${o.sw}"`;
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
  const move = x || y ? `translate(${n(x)} ${n(y)})` : '';
  const t = [move, o.t].filter(Boolean).join(' ');
  return `<g${extra({ ...o, t: t || undefined })}>${Array.isArray(children) ? children.join('') : children}</g>`;
};

/** A flat cast shadow on the ground, to the bottom right (light comes from the top left). */
export const shadow = (cx, cy, rx, ry = rx * 0.32) => oval(cx + rx * 0.18, cy, rx, ry, T.shadow, { sw: 0 });

/** Short words on a drawn sign: Atkinson 700, ink on moon. DESIGN.md 5.3 rule 9. */
export const word = (x, y, text, size = 11, o = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${o.anchor || 'middle'}" font-size="${size}" fill="${o.fill || T.ink}" stroke="none" class="sign">${text}</text>`;

/** A sign board with a word on it, centred on x, with its bottom edge at y. */
export const sign = (x, y, text, o = {}) => {
  const size = o.size || 11;
  const w = o.w || Math.max(26, text.length * size * 0.66 + 12);
  const h = size + 9;
  return (
    rect(x - w / 2, y - h, w, h, o.fill || T.moon, { r: 3, sw: o.sw || 2 }) +
    word(x, y - h / 2 + size * 0.36, text, size, { fill: o.ink })
  );
};

/** The root of any drawing: sets the outline defaults that every shape inherits. */
export const svgRoot = (w, h, body, o = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.vx || 0} ${o.vy || 0} ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}"${o.attrs || ''}>` +
  `<g fill="none" stroke="${T.ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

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
