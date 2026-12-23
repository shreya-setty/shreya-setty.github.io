// Projects island (DESIGN.md 6.2): Splat Lab in the west, Star Harbour in the east,
// The Arcade in the south, joined by paths that cross in the middle.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person, crowd } from '../art/people.js';
import { bush, pond, tree, planter } from '../art/nature.js';
import { balloons, bench, bigCrate, bikeRack, bin, bollard, bunting, cart, crates, lamp, ropeCoil } from '../art/props.js';
import { block, hut } from '../art/buildings.js';
import { sailboat, tug } from '../art/sea.js';
import { g, sign } from '../art/draw.js';
import {
  arcadeBooth, beam, billboard, captureRig, constellation, controlDesk, crane, craneLoad, depthPoster,
  fog, gpuCabinet, lab, lighthouse, outdoorRange, paperBench, plush, quay, scoreboard, target,
} from '../art/projects.js';

export function projects(meta) {
  const i = new Island(meta);
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);

  // Paths: a crossing in the middle, one arm to each district and one to the pond.
  i.road([[-510, 36], [-250, 30], [-90, 18], [0, 12], [150, 6], [270, 12], [420, 42]]);
  i.road([[0, 12], [6, 70], [0, 108]]);
  i.road([[0, 12], [-12, -90], [60, -180]]);
  i.road([[-250, 30], [-300, 110], [-210, 170]]);
  i.road([[270, 12], [250, 110], [190, 180]]);

  // Water feature in the north: a pond with ducks.
  i.ground(pond(120, -252, 200, 96, 'projects-pond', { ducks: 3 }), [15, -305, 210, 106]);

  // ---- District A: Splat Lab (west) ----
  put('lab', lab(-336, -72), -336, -72, 282, 44);
  put('billboard', billboard(-108, -96), -108, -96, 200, 30);
  put('capture rig', captureRig(-420, 120), -420, 120, 104, 30);
  put('gpu cabinet', gpuCabinet(-516, -42), -516, -42, 54, 24);
  put('paper bench', paperBench(-150, 84), -150, 84, 80, 24);
  put('depth poster', depthPoster(-396, 12), -396, 12, 54, 20);
  put('person', person(-168, -66, 'sci-1', { pose: 'point', top: T.moon }), -168, -66, 22, 12);
  put('person', person(-60, -72, 'sci-2', { pose: 'carry', top: T.moon }), -60, -72, 22, 12);
  put('person', person(-105, 99, 'sci-3', { pose: 'read', top: T.education }), -105, 99, 22, 12);
  put('person', person(-354, 96, 'sci-4', { pose: 'carry', top: T.moon }), -354, 96, 22, 12);
  put('person', person(-474, 108, 'sci-5', { pose: 'stand', top: T.about }), -474, 108, 22, 12);
  put('bike rack', bikeRack(-498, 84), -498, 84, 80, 16);
  put('bench', bench(-300, -30), -300, -30, 34, 16);
  put('lamp', lamp(-246, -24), -246, -24, 14, 10);
  put('lamp', lamp(-450, -18), -450, -18, 14, 10);
  put('crates', crates(-528, 30), -528, 30, 40, 28);
  put('tree', tree(-486, -150, 2), -486, -150, 30, 14);
  put('planter', planter(-216, -72), -216, -72, 24, 10);

  // ---- District B: Star Harbour (east, on the coast) ----
  i.ground(quay(450, 126, 138, 162), [378, 42, 144, 168]);
  put('crane', crane(318, -36), 318, -36, 80, 30);
  i.mover('crane-load', craneLoad(120), 318 - 190 + 6, -36 - 300 + 9, [-24, -3, 48, 165], { pivot: [0, 0], cls: 'swing', n: 1 });
  put('small crane', crane(456, 96, { h: 190, jib: 120, fill: T.education }), 456, 96, 70, 30);
  i.mover('crane-load-2', craneLoad(66), 456 - 120 + 6, 96 - 190 + 9, [-24, -3, 48, 111], { pivot: [0, 0], cls: 'swing slow', n: 1 });
  put('constellation', constellation(186, -348), 186, -348, 0, 0, { z: 2000 });
  put('lighthouse', lighthouse(516, -66), 516, -66, 60, 26);
  i.mover('beam', beam(), 516, -66 - 150 - 18, [0, -57, 333, 114], { pivot: [0, 0], cls: 'sweep', n: 0 });
  [[393, 66], [393, 126], [393, 192], [507, 66], [507, 192]].forEach(([x, y]) => put('bollard', bollard(x, y), x, y, 12, 10));
  put('rope coil', ropeCoil(420, 198), 420, 198, 18, 10);
  put('rope coil', ropeCoil(495, 138), 495, 138, 18, 10);
  put('star crate', bigCrate(450, 180, 'STAR'), 450, 180, 60, 24);
  put('star crate', bigCrate(246, 66, 'STAR'), 246, 66, 60, 24);
  // Fifteen small round lamps along the harbour path and the quay.
  for (let k = 0; k < 15; k += 1) {
    const x = k < 9 ? 198 + k * 36 : 300 + (k - 9) * 36;
    const y = k < 9 ? -18 + (k > 5 ? (k - 5) * 9 : 0) : 228;
    put('quay lamp', lamp(x, y), x, y, 12, 8);
  }
  put('dock worker', person(366, 114, 'dock-1', { pose: 'wave', top: T.lamp }), 366, 114, 22, 12);
  put('dock worker', person(354, 12, 'dock-2', { pose: 'cheer', top: T.lamp }), 354, 12, 22, 12);
  put('dock worker', person(486, 174, 'dock-3', { pose: 'read', top: T.education }), 486, 174, 22, 12);
  put('dock worker', person(288, 96, 'dock-4', { pose: 'wave', top: T.lamp }), 288, 96, 22, 12);
  const [ex, ey] = i.edge(0.2, 42);
  put('moored boat', sailboat(ex, ey), ex, ey, 0, 0);
  const [fx, fy] = i.edge(0.04, 46);
  put('moored boat', sailboat(fx, fy, { hull: T.experience }), fx, fy, 0, 0);
  const [tx, ty] = i.edge(0.4, 40);
  put('tugboat', tug(tx, ty), tx, ty, 0, 0);
  put('fog', fog(ex - 24, ey + 36, 110) + fog(fx + 12, fy - 48, 90) + fog(tx + 24, ty + 30, 100), 0, 600, 0, 0, { n: 3 });

  // ---- District C: The Arcade (south) ----
  const bx = 12;
  const by = 282;
  put('arcade booth', arcadeBooth(bx, by), bx, by, 270, 50);
  // Nine pop-up targets inside the booth, each its own moving part.
  for (let k = 0; k < 9; k += 1) {
    const row = k < 5 ? 0 : 1;
    const col = row ? k - 5 : k;
    i.mover(`target-${k + 1}`, target(0, 0, 12), bx - 87 + col * 45 + row * 21, by - 84 + row * 33, [-15, -15, 30, 30], { pivot: [0, 15], cls: 'target', n: 1 });
  }
  i.ground(outdoorRange(-252, 246), [-378, 162, 252, 108]);
  i.count += 1;
  put('indoor range', block(252, 294, 'range-2', { w: 126, h: 66, wall: T.about, sign: 'RANGE 2', rows: 1, cols: 3 }), 252, 294, 140, 40);
  put('scoreboard', scoreboard(186, 216), 186, 216, 76, 20);
  put('control desk', controlDesk(-162, 318), -162, 318, 76, 24);
  put('person', person(-204, 318, 'desk-1', { pose: 'stand', top: T.about }), -204, 318, 22, 10);
  put('team huddle', g(60, 336, person(-24, -9, 'team-1', { pose: 'point' }) + person(21, -12, 'team-2', { pose: 'stand' }) + person(-12, 12, 'team-3', { pose: 'cheer' }) + person(27, 15, 'team-4', { pose: 'wave' })), 60, 351, 90, 50, { n: 4 });
  put('visitor', person(-66, 303, 'queue-1', { pose: 'stand' }), -66, 303, 22, 12);
  put('visitor', person(-39, 306, 'queue-2', { pose: 'walk' }), -39, 306, 22, 12);
  put('visitor', g(-9, 309, person(0, 0, 'queue-3', { pose: 'stand' }) + plush(21, -3)), -9, 309, 44, 12);
  put('popcorn cart', cart(-120, 150, { awning: T.lamp }), -120, 150, 40, 20);
  put('balloons', balloons(-84, 150), -84, 150, 16, 10);
  put('balloons', balloons(156, 318), 156, 318, 16, 10);
  put('bunting', bunting(bx - 123, by - 141, bx + 123, by - 141), bx, by + 1, 0, 0);
  put('bin', bin(162, 276), 162, 276, 14, 10);
  put('lamp', lamp(-132, 282), -132, 282, 14, 10);

  // The crossing: a small plaza with a signpost.
  put('bench', bench(-54, -18), -54, -18, 34, 16);
  put('signpost', sign(72, -18, 'LAB < > STAR'), 72, -12, 110, 30);
  put('person', crowd(96, 54, 'plaza', 3), 96, 54, 80, 20, { n: 3 });
  put('person', person(30, -192, 'pond-1', { pose: 'read' }), 30, -192, 22, 12);
  put('bench', bench(204, -192), 204, -192, 34, 16);

  // Fill every remaining gap with small things from this island's own list.
  i.fill([
    ['tree', 5, (x, y, id) => tree(x, y, 1 + (id.length + Math.round(x)) % 3), 18],
    ['bush', 3, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2)), 14],
    ['person', 5, (x, y, id) => person(x, y, id), 12],
    ['workshop', 4, (x, y, id) => hut(x, y, id, { roof: [T.experience, T.education, T.about][id.length % 3] }), 32],
    ['lamp', 1.5, (x, y) => lamp(x, y), 9],
    ['crates', 1.5, (x, y) => crates(x, y), 16],
    ['bench', 1, (x, y) => bench(x, y), 18],
    ['planter', 1, (x, y) => planter(x, y), 14],
  ], { step: 50 });

  // District labels and pins. Pin positions sit just above what they describe.
  i.label('Splat Lab', -336, -222);
  i.label('Star Harbour', 420, -264);
  i.label('The Arcade', 12, 372);
  i.pin('splat-lab', -108, -246, billboard(0, 0), 240, 168);
  i.pin('tripod', -453, 60, captureRig(0, 0), 144, 90);
  i.pin('gpu', -516, -150, gpuCabinet(0, 0), 144, 108);
  i.pin('depth', -396, -60, depthPoster(0, 0), 144, 90);
  i.pin('star-crane', 318, -372, crane(60, 0) + g(-124, -291, craneLoad(120), { free: true }), 432, 345);
  i.pin('lighthouse', 516, -282, lighthouse(-60, 0) + g(-60, -168, beam(180, 36), { free: true }), 288, 222);
  i.pin('arcade-booth', 132, 132, arcadeBooth(0, 0) + [0, 1, 2, 3, 4].map((k) => target(-87 + k * 45, -84)).join('') + [0, 1, 2, 3].map((k) => target(-66 + k * 45, -51)).join(''), 288, 198);
  i.pin('team', 60, 294, person(-36, -6, 'team-1', { pose: 'point' }) + person(-9, -9, 'team-2', { pose: 'stand' }) + person(18, -3, 'team-3', { pose: 'cheer' }) + person(45, -6, 'team-4', { pose: 'wave' }), 144, 90);
  i.pin('desk', -162, 255, controlDesk(0, 0), 144, 90);
  return i.render();
}
