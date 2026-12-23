// The sprites for the sea and sky, each drawn once (DESIGN.md section 7).
// Where they go and how they move is in src/data/sea.js.
import { T } from '../data/tokens.js';
import { ui } from '../data/content.js';
import { buoy, ferry, rowboat, sailboat, tug, wave } from './sea.js';
import { balloon, birds, blimp, cloud, gull, paperPlane, satellite } from './sky.js';
import { letterWidth } from './letters.js';
import { person } from './people.js';
import { g, path, pix, rect, shade, sign, smooth } from './draw.js';
import { bigCrate, crate } from './props.js';
import { bush, rocks, tree } from './nature.js';
import { hut } from './buildings.js';
import { bench, lamp } from './props.js';

export function seaSprites() {
  return [
    { name: 'ferry', body: ferry(0, 0), box: [-39, -45, 78, 57] },
    { name: 'sailboat', body: sailboat(0, 0), box: [-27, -48, 57, 60] },
    { name: 'rowboat', body: rowboat(0, 0, person(-9, -3, 'row-1', { pose: 'stand' }) + person(12, -3, 'row-2', { pose: 'stand' })), box: [-27, -30, 57, 42] },
    { name: 'tug', body: tug(0, 0), box: [-24, -33, 48, 45] },
    { name: 'buoy-a', body: buoy(0, 0, T.experience), box: [-12, -21, 24, 30] },
    { name: 'buoy-b', body: buoy(0, 0, T.moon), box: [-12, -21, 24, 30] },
    { name: 'wave', body: wave(-9, 0, 18), box: [-12, -6, 24, 12] },
    { name: 'cloud-1', body: cloud(0, 0, 1), box: [-66, -36, 141, 66] },
    { name: 'cloud-2', body: cloud(0, 0, 2), box: [-48, -27, 99, 48] },
    { name: 'cloud-3', body: cloud(0, 0, 3), box: [-87, -42, 189, 75] },
    { name: 'birds', body: birds(0, 0, 4), box: [-9, -15, 54, 30] },
    { name: 'gull', body: gull(0, 0), box: [-15, -12, 30, 21] },
    { name: 'blimp', body: blimp(0, 0, ui.blimp), box: [-63, -30, 186 + letterWidth(ui.blimp), 69] },
    { name: 'balloon', body: balloon(0, 0), box: [-33, -75, 66, 108] },
    { name: 'satellite', body: satellite(0, 0), box: [-30, -24, 60, 36] },
    { name: 'plane', body: paperPlane(0, 0), box: [-15, -12, 33, 24] },
    { name: 'cargo', body: cargo(0, 0), box: [-45, -39, 90, 54] },
    { name: 'fish', body: fish(), box: [-12, -15, 24, 18] },
    { name: 'whale', body: whaleTail(), box: [-24, -30, 48, 36] },
    { name: 'sandbar', body: sandbar(), box: [-93, -78, 186, 114] },
    { name: 'islet-1', body: islet(1), box: [-126, -111, 252, 162] },
    { name: 'islet-2', body: islet(2), box: [-126, -111, 252, 162] },
    { name: 'islet-3', body: islet(3), box: [-126, -111, 252, 162] },
    { name: 'islet-4', body: islet(4), box: [-126, -111, 252, 162] },
  ];
}

// A cargo boat carrying crates marked STAR (DESIGN.md 7.1), with a wake and a lantern.
function cargo(x, y) {
  return g(x, y, [
    path('M-42 6q6 -4 12 0t12 0', 'none', { sw: 3, stroke: T.moon, op: 0.5 }),
    path('M-36 -9L39 -9L30 9L-30 9Z', T.night3),
    rect(-33, -12, 69, 3, T.experience),
    bigCrate(-12, -9, 'STAR'),
    rect(18, -27, 12, 18, T.moon),
    rect(21, -24, 6, 6, T.lamp),
    rect(24, -36, 3, 9, T.ink, { sw: 0 }),
  ].join(''));
}

// A fish mid-jump and a whale's tail, both as pixel grids.
const fish = () => pix(0, 0, ['..KKK...', '.KMMMK.K', 'KMMOMMKK', '.KMMMK.K', '..KKK...'], { K: T.ink, M: T.moon, O: T.ink });
const whaleTail = () => pix(0, 0, [
  'KKK.......KKK', 'KEEKK...KKEEK', '.KEEEK.KEEEK.', '..KEEEKEEEK..', '...KEEEEEK...', '....KEEEK....', '....KEEEK....', '...FKEEEKF...', '..FFFFFFFFF..',
], { K: T.ink, E: T.educationSide, F: T.moon });

// The Small Print sandbar (7.3): a spit of sand with a signpost, a rock and a little boat pulled up.
function sandbar() {
  return [
    path(smooth([[-84, 12], [-48, -6], [0, -12], [51, -6], [87, 9], [54, 24], [0, 30], [-51, 24]]), shade(T.sand, 0.25), { t: 'translate(0 9)' }),
    path(smooth([[-84, 12], [-48, -6], [0, -12], [51, -6], [87, 9], [54, 24], [0, 30], [-51, 24]]), T.sand),
    rocks(-54, 9),
    tree(54, 6, 2),
    rect(-3, -21, 6, 30, T.wood),
    sign(0, -21, 'SMALL PRINT'),
    crate(30, 18),
  ].join('');
}

// Small uninhabited islets that break up the open sea. Four kinds, all with a darker
// side band like the big islands: a wood, a hut with a jetty, a beacon rock, a picnic spot.
function islet(kind) {
  const shapes = {
    1: [[-108, 6], [-66, -21], [-6, -30], [60, -24], [108, 3], [72, 27], [6, 36], [-63, 30]],
    2: [[-96, 0], [-54, -24], [12, -27], [78, -15], [99, 9], [54, 30], [-15, 33], [-72, 24]],
    3: [[-63, 3], [-36, -18], [9, -21], [51, -12], [66, 6], [36, 21], [-9, 24], [-45, 18]],
    4: [[-102, 9], [-72, -15], [-15, -27], [45, -27], [96, -6], [84, 21], [21, 33], [-57, 30]],
  };
  const ground = { 1: T.grass, 2: T.sand, 3: T.moonSide, 4: T.grass }[kind];
  const coast = smooth(shapes[kind]);
  const base = path(coast, shade(ground, 0.28), { t: 'translate(0 12)' }) + path(coast, ground) +
    path(coast, 'none', { sw: 3, stroke: T.sand, dash: '3 9', t: 'scale(0.9)' });
  const things = {
    1: [tree(-60, 3, 2), tree(-24, -9, 1), tree(15, 9, 3), tree(48, -6, 2), tree(75, 9, 1), bush(-84, 12, 1), bush(-3, 21, 2), rocks(36, 21), person(-39, 18, 'islet-1a'), lamp(63, 21)],
    2: [hut(-18, 3, 'islet-hut', { roof: T.experience }), tree(-69, 6, 1), tree(63, 3, 3), bush(33, 18, 1), rect(-12, 24, 9, 30, T.wood), rect(-15, 51, 15, 6, T.wood), person(18, 15, 'islet-2a', { pose: 'wave' }), lamp(-45, 18), bench(48, 21)],
    3: [rocks(-33, 6), rocks(24, 9), rect(-6, -54, 12, 54, T.moon), rect(-6, -39, 12, 9, T.experience), rect(-9, -66, 18, 12, T.lamp), rect(-12, -69, 24, 3, T.ink, { sw: 0 }), bush(39, 6, 1), person(-21, 15, 'islet-3a', { pose: 'read' })],
    4: [tree(-75, 3, 3), tree(-48, -9, 2), tree(66, -3, 1), bush(-18, -12, 2), bush(84, 12, 1), rect(-9, 3, 36, 21, T.experience), rect(-3, 6, 9, 6, T.moon, { sw: 0 }), rect(12, 12, 9, 6, T.moon, { sw: 0 }), person(-27, 21, 'islet-4a'), person(42, 18, 'islet-4b', { pose: 'cheer' }), bench(-57, 24), lamp(36, -6), rocks(63, 24)],
  }[kind];
  return base + things.join('');
}
