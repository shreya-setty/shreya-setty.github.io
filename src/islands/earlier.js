// Earlier Work isle (DESIGN.md 6.4): the giant hand on its plinth in the west, the big screen
// it faces in the north middle, the speech tower in the east, and the picnic, TV table,
// volume sculpture, textured path and duck pond along the south.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, planter, pond, tree } from '../art/nature.js';
import { bench, lamp } from '../art/props.js';
import { g } from '../art/draw.js';
import {
  basket, blanket, caneWalker, hand, pauseFace, plinth, screen, soundLines, speechTower, tactilePath,
  tvTable, volumeSculpture, watcher,
} from '../art/earlier.js';

export function earlier(meta) {
  const i = new Island(meta);
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);

  i.road([[-204, 57], [-111, 48], [-12, 27], [75, 39]]);
  i.road([[-12, 27], [-9, -54]]);
  i.road([[-111, 48], [-75, 117]]);

  // The textured path runs from the south east up to the foot of the speech tower.
  i.ground(tactilePath([[60, 123], [135, 114], [156, 87], [156, 24]]));
  [[60, 108, 90, 33], [123, 24, 48, 108]].forEach((b) => i.reserve(...b));

  // ---- The hand, facing the screen ----
  const hx = -141;
  const hy = 9;
  put('plinth', plinth(hx, hy), hx, hy, 186, 36);
  i.mover('hand', hand(), hx, hy - 48, [-81, -174, 144, 177], { pivot: [0, 0], cls: 'wave', n: 1 });

  const sx = 12;
  const sy = -60;
  put('screen', screen(sx, sy), sx, sy, 150, 24);
  i.mover('screen-pause', pauseFace(), sx, sy - 90, [-69, -39, 138, 78], { pivot: [0, 0], cls: 'toggle', n: 0 });

  // ---- The speech tower ----
  const tx = 156;
  const ty = 12;
  put('speech tower', speechTower(tx, ty), tx, ty, 156, 36);
  i.mover('sound-lines', soundLines(), tx + 84, ty - 141, [-6, -36, 60, 72], { pivot: [0, 0], cls: 'pulse', n: 1 });

  // ---- Picnic: people watching the screen ----
  i.ground(blanket(-6, 75), [-87, 48, 162, 54]);
  [[-54, 69, T.education, 0, T.ink], [-21, 63, T.moon, 2, T.wood], [15, 75, T.lamp, 4, T.ink], [45, 66, T.leadership, 1, T.wood]]
    .forEach(([x, y, top, skin, hair]) => put('watcher', watcher(x, y, top, T.skin[skin], hair), x, y, 0, 0));
  put('picnic basket', basket(-18, 93), -18, 93, 0, 0);

  // ---- The TV table and the person pointing at it ----
  put('tv table', tvTable(-129, 111), -129, 111, 72, 24);
  put('pointing person', person(-171, 105, 'tv-point', { pose: 'point', top: T.moon }), -171, 105, 24, 12);

  put('volume sculpture', volumeSculpture(12, 150), 12, 150, 99, 24);
  put('cane walker', caneWalker(96, 123), 102, 126, 48, 15);

  // Pond with ducks in the south west.
  i.ground(pond(-90, 141, 96, 45, 'earlier-pond', { ducks: 2 }), [-141, 117, 102, 48]);

  put('bench', bench(-207, 57), -207, 57, 33, 14);
  put('bench', bench(84, 54), 84, 54, 33, 14);
  put('bench', bench(-33, 6), -33, 6, 33, 14);
  put('lamp', lamp(-222, 87), -222, 87, 15, 9);
  put('lamp', lamp(33, 18), 33, 18, 15, 9);
  put('lamp', lamp(183, 93), 183, 93, 15, 9);
  put('lamp', lamp(-60, -42), -60, -42, 15, 9);
  put('visitor', person(63, -6, 'ear-1', { pose: 'wave', top: T.sea }), 63, -6, 24, 12);
  put('visitor', person(195, 57, 'ear-2', { pose: 'stand', top: T.moon }), 195, 57, 24, 12);

  [[-213, -51, 2], [-183, -84, 1], [-132, -135, 3], [-84, -144, 2], [114, -135, 1], [222, -30, 2], [-231, -6, 3], [213, 33, 1], [-57, -84, 1], [99, -96, 2],
    [219, 9, 3], [-168, 141, 1], [-21, 165, 3], [120, 147, 2], [198, 123, 1], [63, 9, 1], [-147, 69, 1], [-99, 87, 2], [99, 84, 2]]
    .forEach(([x, y, k]) => { if (i.inside(x, y, 24)) put('tree', tree(x, y, k), x, y, 30, 14); });

  i.fill([
    ['tree', 3, (x, y, id) => tree(x, y, 1 + (id.length + Math.abs(Math.round(x))) % 3), 16],
    ['bush', 4, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2)), 14],
    ['person', 2, (x, y, id) => person(x, y, id), 12],
    ['planter', 1.5, (x, y) => planter(x, y), 14],
    ['bench', 1, (x, y) => bench(x, y), 18],
  ], { step: 29 });
  i.fill([
    ['bush', 3, (x, y) => bush(x, y, 1), 12],
    ['planter', 2, (x, y) => planter(x, y), 12],
    ['person', 1.5, (x, y, id) => person(x, y, `${id}-b`), 12],
    ['lamp', 1, (x, y) => lamp(x, y), 9],
  ], { step: 22 });

  // Small things placed by hand in the last open spots.
  put('person', person(-57, 30, 'ear-3', { pose: 'walk', top: T.education }), -57, 30, 24, 12);
  put('person', person(120, 60, 'ear-4', { pose: 'read', top: T.lamp }), 120, 60, 24, 12);
  put('person', person(-204, 108, 'ear-5', { pose: 'sit', top: T.leadership }), -204, 108, 24, 12);
  [[-105, 39], [108, 30], [126, 96], [-159, 129], [-39, 135], [153, 135], [-30, -15], [30, -9], [87, 153], [192, 120], [48, 162], [-207, 132]]
    .forEach(([x, y], k) => { if (i.inside(x, y, 27)) put(k % 2 ? 'planter' : 'bush', k % 2 ? planter(x, y) : bush(x, y, 1 + (k % 4 === 0 ? 1 : 0)), x, y, 24, 10); });

  i.pin('stream-hand', hx, hy - 228, plinth(0, 0) + g(0, -48, hand()), 216, 228);
  i.pin('speech-tower', tx, ty - 201, speechTower(0, 0) + g(84, -141, soundLines(), { free: true }), 270, 204);
  return i.render();
}
