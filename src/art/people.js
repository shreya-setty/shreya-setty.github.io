// Small people: 18 to 24 wu tall, round head, no face, each doing one thing.
// Original and simple on purpose (DESIGN.md 5.3 rules 7 and 8). Origin: between the feet.
import { T, CLOTHES } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { circ, g, line, path, rect } from './draw.js';

export const POSES = ['stand', 'wave', 'carry', 'point', 'walk', 'sit', 'cheer', 'read'];

const ARMS = {
  stand: 'M-4.5 -12L-6.5 -5M4.5 -12L6.5 -5',
  wave: 'M-4.5 -12L-6.5 -5M4.5 -12L9 -19',
  carry: 'M-4.5 -11L-2 -7M4.5 -11L2 -7',
  point: 'M-4.5 -12L-6.5 -5M4.5 -12L12 -14',
  walk: 'M-4.5 -12L-7.5 -6M4.5 -12L7.5 -7',
  sit: 'M-4.5 -12L-6 -6M4.5 -12L6 -6',
  cheer: 'M-4.5 -12L-8.5 -19M4.5 -12L8.5 -19',
  read: 'M-4.5 -11L-2 -8M4.5 -11L2 -8',
};
const LEGS = {
  walk: 'M-2 -4L-5 0M2 -4L4.5 0',
  sit: 'M-2.5 -4L-2.5 -1L-6 -1M2.5 -4L2.5 -1L-1 -1',
};

/** One person. `id` seeds skin, clothes and pose so every visit looks the same. */
export function person(x, y, id, o = {}) {
  const skin = o.skin ?? T.skin[Math.floor(seeded(id, 1) * 4.999)];
  const top = o.top ?? CLOTHES[Math.floor(seeded(id, 2) * (CLOTHES.length - 0.001))];
  const pose = o.pose ?? POSES[Math.floor(seeded(id, 3) * 4.999)];
  const scale = o.scale ?? 1;
  const parts = [
    path(LEGS[pose] || 'M-2 -4L-2.5 0M2 -4L2.5 0', 'none', { sw: 2 }),
    path(ARMS[pose] || ARMS.stand, 'none', { sw: 2 }),
    rect(-4.5, -14, 9, 10.5, top, { r: 3, sw: 2 }),
    circ(0, -18, 4.4, skin, { sw: 2 }),
  ];
  if (o.hair !== false && seeded(id, 4) > 0.45) {
    parts.push(path('M-4.4 -18.6A4.4 4.4 0 0 1 4.4 -18.6Q0 -21 -4.4 -18.6Z', T.ink, { sw: 0 }));
  }
  if (pose === 'carry') parts.push(rect(-4, -10, 8, 6, o.holding || T.moon, { r: 1, sw: 2 }));
  if (pose === 'read') parts.push(path('M-4 -9L0 -8L4 -9L4 -5L0 -4L-4 -5Z', T.moon, { sw: 1.5 }));
  if (o.extra) parts.push(o.extra);
  return g(x, y, parts, { id: o.id, cls: o.cls, t: scale !== 1 ? `scale(${scale})` : undefined });
}

/** A small group standing together. */
export function crowd(x, y, id, count, spread = 16) {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const dx = (i - (count - 1) / 2) * spread + (seeded(id + i, 7) - 0.5) * 6;
    const dy = (seeded(id + i, 8) - 0.5) * 12;
    out += person(x + dx, y + dy, `${id}-${i}`);
  }
  return out;
}
