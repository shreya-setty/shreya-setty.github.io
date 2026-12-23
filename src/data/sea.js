// Where everything on the sea and in the sky goes, and how it moves (DESIGN.md section 7).
// All positions come from `seeded`, so every visit and every build looks the same.
import { FIT, ISLANDS, ROUTES, SANDBAR, WORLD } from './islands.js';
import { seeded } from '../lib/seeded.js';

const snap = (v) => Math.round(v / 3) * 3;
const bySlug = (slug) => ISLANDS.find((i) => i.slug === slug);

/** True when a point is on or close to an island. */
const onLand = (x, y, margin = 70) =>
  ISLANDS.some((i) => ((x - i.x) / (i.w / 2 + margin)) ** 2 + ((y - i.y) / (i.h / 2 + margin)) ** 2 < 1);

/** A seeded spot of open sea inside the map. */
function openSea(id, margin = 70) {
  for (let k = 0; k < 40; k += 1) {
    const x = FIT.x - 200 + seeded(`${id}-x${k}`, 1) * (FIT.w + 400);
    const y = FIT.y - 150 + seeded(`${id}-y${k}`, 2) * (FIT.h + 300);
    if (!onLand(x, y, margin)) return [snap(x), snap(y)];
  }
  return [snap(FIT.x), snap(FIT.y)];
}

/** Where the line from island a to island b leaves a's coast (its jetty). */
function jetty(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const reach = 1 / Math.hypot(dx / (a.w / 2 + 40), dy / (a.h / 2 + 50));
  return [a.x + dx * reach, a.y + dy * reach];
}

const between = (a, b, part, off = 0) => {
  const A = bySlug(a);
  const B = bySlug(b);
  return [snap(A.x + (B.x - A.x) * part), snap(A.y + (B.y - A.y) * part + off)];
};

export function seaLife() {
  const out = [];
  const add = (sprite, x, y, cls, vars = {}) => out.push({ sprite, x: snap(x), y: snap(y), cls, vars });

  // Twelve small islets in the widest gaps, so no patch of sea is bare. Each one is placed
  // at the seeded open spot that is farthest from the islands and from the islets before it.
  const islets = [];
  for (let k = 0; k < 14; k += 1) {
    let best = null;
    for (let c = 0; c < 90; c += 1) {
      const x = FIT.x + 60 + seeded(`islet-${k}-${c}`, 1) * (FIT.w - 120);
      const y = FIT.y + 40 + seeded(`islet-${k}-${c}`, 2) * (FIT.h - 80);
      if (onLand(x, y, 150) || Math.hypot(x - SANDBAR.x, y - SANDBAR.y) < 300) continue;
      const room = Math.min(
        ...ISLANDS.map((i) => Math.hypot(x - i.x, y - i.y) - (i.w + i.h) / 4),
        ...islets.map(([ix, iy]) => Math.hypot(x - ix, y - iy) - 40),
      );
      if (!best || room > best.room) best = { x, y, room };
    }
    if (!best) continue;
    islets.push([best.x, best.y]);
    add(`islet-${(k % 4) + 1}`, best.x, best.y, 'still');
  }
  // Sixty small waves, scattered, each fading in and out over 4 to 8 s.
  for (let k = 0; k < 60; k += 1) {
    const [x, y] = openSea(`wave-${k}`, 30);
    add('wave', x, y, 'fade', { t: `${(4 + seeded(`wave-${k}`, 3) * 4).toFixed(1)}s`, d: `${(-seeded(`wave-${k}`, 4) * 8).toFixed(1)}s` });
  }
  // Ten buoys, alternating colours, bobbing out of step.
  for (let k = 0; k < 10; k += 1) {
    const [x, y] = openSea(`buoy-${k}`, 50);
    add(k % 2 ? 'buoy-b' : 'buoy-a', x, y, 'bob', { d: `${(-seeded(`buoy-${k}`, 3) * 3).toFixed(1)}s` });
  }
  // Four ferries, each on one of the dotted routes: out, pause, turn, back, pause.
  [0, 3, 5, 7].forEach((r, k) => {
    const [a, b] = ROUTES[r].map((n) => ISLANDS[n - 1]);
    const [x1, y1] = jetty(a, b);
    const [x2, y2] = jetty(b, a);
    const far = Math.hypot(x2 - x1, y2 - y1);
    add('ferry', x1, y1, 'ferry', {
      dx: `${snap(x2 - x1)}px`, dy: `${snap(y2 - y1)}px`, f: x2 < x1 ? -1 : 1,
      t: `${Math.round(far / 22 + 8)}s`, d: `${(-seeded(`ferry-${k}`, 1) * 40).toFixed(1)}s`,
    });
  });
  // Five sailing boats drifting in slow ellipses near islands.
  ['projects', 'about', 'education', 'leadership', 'experience'].forEach((slug, k) => {
    const i = bySlug(slug);
    const turn = seeded(`sail-${k}`, 1) * Math.PI * 2;
    let x = i.x + Math.cos(turn) * (i.w / 2 + 150);
    let y = i.y + Math.sin(turn) * (i.h / 2 + 130);
    if (onLand(x, y, 60)) [x, y] = openSea(`sail-${k}`, 90);
    add('sailboat', x, y, 'drift', { t: `${Math.round(26 + seeded(`sail-${k}`, 2) * 16)}s`, d: `${(-seeded(`sail-${k}`, 3) * 30).toFixed(1)}s`, r: '48px' });
  });
  // One rowing boat near Earlier Work; one cargo boat between Projects and Contact.
  const e = bySlug('earlier');
  add('rowboat', e.x + e.w / 2 + 90, e.y + e.h / 2 + 30, 'drift', { t: '34s', d: '-9s', r: '24px' });
  const [cx, cy] = between('projects', 'contact', 0.5, -260);
  add('cargo', cx, cy, 'ferry', { dx: '360px', dy: '45px', f: 1, t: '70s', d: '-20s' });
  add('tug', ...between('skills', 'education', 0.5, 170), 'drift', { t: '40s', d: '-4s', r: '36px' });
  // Three fish that jump now and then; a whale's tail between About Me and Skills.
  for (let k = 0; k < 3; k += 1) {
    const [x, y] = openSea(`fish-${k}`, 80);
    add('fish', x, y, 'jump', { t: `${Math.round(8 + seeded(`fish-${k}`, 3) * 7)}s`, d: `${(-seeded(`fish-${k}`, 4) * 12).toFixed(1)}s` });
  }
  const [wx, wy] = between('about', 'skills', 0.52, 330);
  add('whale', wx, wy, 'breach', {});
  return out;
}

export function skyLife() {
  const out = [];
  const add = (sprite, x, y, cls, vars = {}) => out.push({ sprite, x: snap(x), y: snap(y), cls, vars });
  // Fourteen clouds in three sizes, drifting right to left and wrapping round.
  for (let k = 0; k < 14; k += 1) {
    const y = FIT.y - 200 + ((k * 0.618 + seeded(`cloud-${k}`, 2) * 0.2) % 1) * (FIT.h + 300);
    const t = 260 + seeded(`cloud-${k}`, 3) * 160;
    add(`cloud-${(k % 3) + 1}`, WORLD.w + 300, y, 'cloud', { t: `${Math.round(t)}s`, d: `${(-((k + seeded(`cloud-${k}`, 1)) / 14) * t).toFixed(0)}s`, w: `${-(WORLD.w + 900)}px` });
  }
  // Nine small flocks and three gulls circling islands.
  ISLANDS.forEach((i, k) => {
    add('birds', i.x - i.w * 0.3, i.y - i.h / 2 - 60, 'circle', { t: `${Math.round(14 + seeded(`birds-${k}`, 1) * 10)}s`, d: `${(-seeded(`birds-${k}`, 2) * 20).toFixed(1)}s`, r: `${Math.round(i.w * 0.22)}px` });
  });
  add('birds', ...between('projects', 'about', 0.5, 0), 'circle', { t: '19s', d: '-7s', r: '120px' });
  ['contact', 'projects', 'about'].forEach((slug, k) => {
    const i = bySlug(slug);
    add('gull', i.x + i.w * 0.3, i.y - i.h * 0.2, 'circle', { t: `${16 + k * 5}s`, d: `${-k * 6}s`, r: `${Math.round(i.w * 0.18)}px` });
  });
  // The blimp crosses the map every 40 s; the balloon hangs near Education; the satellite
  // runs along the top edge; two paper planes fly out from Contact.
  add('blimp', -700, bySlug('projects').y - bySlug('projects').h / 2 - 190, 'cross', { w: `${WORLD.w + 1400}px` });
  const ed = bySlug('education');
  add('balloon', ed.x - ed.w / 2 - 110, ed.y - 40, 'rise', {});
  add('satellite', FIT.x, FIT.y - 190, 'orbit', { w: `${FIT.w}px` });
  const c = bySlug('contact');
  ['education', 'projects'].forEach((slug, k) => {
    const to = bySlug(slug);
    add('plane', c.x - 60, c.y - 60, 'mail', { dx: `${snap(to.x - c.x + 60)}px`, dy: `${snap(to.y - c.y)}px`, f: -1, t: `${22 + k * 9}s`, d: `${-k * 11}s` });
  });
  return out;
}

export const sandbar = { x: SANDBAR.x, y: SANDBAR.y };
