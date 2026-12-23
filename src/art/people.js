// Small people, as true pixel art: 7 pixels wide and 8 tall (21 × 24 wu), round head,
// no face, each doing one thing. Original and simple on purpose (DESIGN.md 5.3 rules 7, 8).
// K ink, H hair, S skin, C clothes, P trousers, B what they hold. Origin: between the feet.
import { T, CLOTHES } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { pix } from './draw.js';

const HEAD = ['..KKK..', '.KHHHK.', '.KSSSK.'];
const LEGS = ['.KPKPK.', '.KK.KK.'];

const GRID = {
  stand: [...HEAD, 'KKCCCKK', 'KSCCCSK', 'KKCCCKK', ...LEGS],
  wave: ['..KKK.K', '.KHHHKS', '.KSSSKK', 'KKCCCK.', 'KSCCCK.', 'KKCCCK.', ...LEGS],
  cheer: ['K.KKK.K', 'SKHHHKS', 'KKSSSKK', '.KCCCK.', '.KCCCK.', '.KCCCK.', ...LEGS],
  point: [...HEAD, 'KKCCCKKK', 'KSCCCSSK', 'KKCCCKKK', ...LEGS],
  carry: [...HEAD, 'KKKKKKK', 'KSBBBSK', 'KKBBBKK', ...LEGS],
  read: [...HEAD, 'KKCCCKK', 'KSBBBSK', 'KKKKKKK', ...LEGS],
  walk: [...HEAD, 'KKCCCKK', 'KSCCCSK', 'KKCCCKK', 'KPK.KPK', 'KK...KK'],
  sit: [...HEAD, 'KKCCCKK', 'KSCCCSK', 'KKCCCKKK', '.KPPPPPK', '.KKKKKKK'],
};

export const POSES = Object.keys(GRID);
const HAIR = [T.ink, T.ink, T.wood, T.moonSide, T.ink];
const TROUSERS = [T.night3, T.educationSide, T.wood, T.night3];

/** One person. `id` seeds skin, clothes, hair and pose so every visit looks the same. */
export function person(x, y, id, o = {}) {
  const skin = o.skin ?? T.skin[Math.floor(seeded(id, 1) * 4.999)];
  const pose = o.pose ?? ['stand', 'wave', 'carry', 'point', 'walk', 'stand'][Math.floor(seeded(id, 3) * 5.999)];
  return pix(x, y, GRID[pose] || GRID.stand, {
    K: T.ink,
    S: skin,
    H: o.hair ?? HAIR[Math.floor(seeded(id, 4) * 4.999)],
    C: o.top ?? CLOTHES[Math.floor(seeded(id, 2) * (CLOTHES.length - 0.001))],
    P: TROUSERS[Math.floor(seeded(id, 5) * 3.999)],
    B: o.holding || T.moon,
  }, { id: o.id, cls: o.cls });
}

/** A small group standing together. */
export function crowd(x, y, id, count, spread = 24) {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const dx = (i - (count - 1) / 2) * spread;
    const dy = Math.round((seeded(id + i, 8) - 0.5) * 4) * 3;
    out += person(x + dx, y + dy, `${id}-${i}`);
  }
  return out;
}
