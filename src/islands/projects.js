// Projects island (DESIGN.md 6.2): Splat Lab in the west, Star Harbour in the east,
// The Arcade in the south, joined by paths that cross in the middle.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, pond, tree, planter } from '../art/nature.js';
import { balloons, bench, bigCrate, bikeRack, bin, bollard, bunting, cart, crates, lamp, ropeCoil } from '../art/props.js';
import { stall } from '../art/buildings.js';
import { g, shade, sign } from '../art/draw.js';
import {
  arcadeBooth, beam, billboard, boat, cableDrum, captureRig, constellation, containers, controlDesk, crane,
  craneLoad, depthPoster, fence, floor, fog, gpuCabinet, groundDish, lab, lighthouse, outdoorRange,
  paperBench, plush, rangeHall, scoreboard, shed, target, tripodProp,
} from '../art/projects.js';

export function projects(meta) {
  const i = new Island(meta);
  // A fuller coast than the default, with room in the four corners for the three districts.
  i.k = i.k.map((k, n) => Math.min(1.03, Math.max(0.97, k)) * (1 + 0.14 * Math.sin((n / i.k.length) * Math.PI * 4) ** 2));
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);
  const who = (kind, x, y, id, pose, top) => put(kind, person(x, y, id, { pose, top }), x, y, 22, 12);

  // District floors: a paved lab campus, the plank quay and the fairground paving.
  i.ground(floor(-573, -123, 489, 276, T.moonSide, shade(T.moonSide, 0.12)));
  i.ground(floor(186, -36, 450, 270, T.wood, shade(T.wood, 0.3), { boards: true }));
  i.ground(floor(-156, 192, 339, 180, T.sand, T.projectsSide, { tile: 30 }));
  i.ground(floor(-198, -96, 351, 87, T.contact, T.contactSide, { tile: 30 }));

  // Narrow paths: a crossing in the middle and one arm to each district.
  i.road([[-540, 162], [-300, 150], [-90, 72], [0, 30], [150, 30], [216, 18], [420, 60]]);
  i.road([[0, 30], [-18, 90], [-177, 180], [-186, 390]]);
  i.road([[0, 30], [-12, -90], [39, -330]]);
  i.road([[150, 30], [204, 120], [195, 330]]);
  i.ground(pond(126, -285, 144, 78, 'projects-pond', { ducks: 3 }), [51, -327, 150, 84]);

  // ---- District A: Splat Lab (west) ----
  put('lab', lab(-378, -102), -378, -102, 330, 48);
  i.reserve(-540, -285, 330, 183);
  put('billboard', billboard(-51, -96), -51, -96, 318, 36);
  i.reserve(-210, -318, 318, 222);
  put('gpu cabinet', gpuCabinet(-501, 24), -501, 24, 162, 36);
  put('depth poster', depthPoster(-252, 48), -252, 48, 108, 30);
  put('capture rig', captureRig(-381, 87), -381, 87, 156, 36);
  put('paper bench', paperBench(-132, 57), -132, 57, 132, 30);
  who('person', -177, -63, 'sci-1', 'point', T.moon);
  who('person', 45, -69, 'sci-2', 'carry', T.moon);
  who('person', -90, 66, 'sci-3', 'sit', T.education);
  who('person', -309, -51, 'sci-4', 'carry', T.moon);
  who('person', -450, 81, 'sci-5', 'point', T.about);
  who('lab crew', -141, -54, 'lab-1', 'point', T.about);
  who('lab crew', -387, -60, 'lab-2', 'read', T.moon);
  who('lab crew', -195, 75, 'lab-3', 'walk', T.moon);
  who('lab crew', -303, 93, 'lab-4', 'stand', T.moon);
  put('bike rack', bikeRack(-519, 117), -519, 117, 80, 16);
  put('bench', bench(-294, -27), -294, -27, 34, 16);
  put('bench', bench(-33, -36), -33, -36, 34, 16);
  put('lamp', lamp(-204, -12), -204, -12, 14, 10);
  put('lamp', lamp(-417, -36), -417, -36, 14, 10);
  put('lamp', lamp(-75, -30), -75, -30, 14, 10);
  put('crates', crates(-423, 33), -423, 33, 40, 28);
  put('crates', crates(-399, 24), -399, 24, 40, 28);
  put('tree', tree(-564, -102, 2), -564, -102, 30, 14);
  put('tree', tree(-540, -84, 1), -540, -84, 30, 14);
  put('planter', planter(-231, -87), -231, -87, 24, 10);
  put('dish', groundDish(-333, -12), -333, -12, 60, 20);
  put('cable drum', cableDrum(-438, 141), -438, 141, 48, 18);
  put('cable drum', cableDrum(-189, 33, T.experienceSide), -189, 33, 48, 18);
  put('tripod stand', tripodProp(-336, 108), -336, 108, 30, 12);
  put('tripod stand', tripodProp(-198, -36), -198, -36, 30, 12);

  // Campus annexes along the north and west edge.
  put('annex', shed(-318, -303, 'annex-a', { w: 102, h: 57, roofType: 'barrel', roof: T.education, front: 'garage' }), -318, -303, 122, 30);
  put('annex', shed(-192, -321, 'annex-b', { w: 96, h: 54, roof: T.experience, front: 'house' }), -192, -321, 116, 30);
  put('annex', shed(-447, -282, 'annex-c', { w: 90, h: 48, roofType: 'flat', roof: T.moonSide, wall: T.education }), -447, -282, 108, 28);
  put('annex', shed(-21, -327, 'annex-d', { w: 96, h: 54, roof: T.about, front: 'shop', awning: T.leadership }), -21, -327, 116, 30);
  put('tree', tree(-255, -309, 2), -255, -309, 30, 14);
  put('tree', tree(-99, -327, 3), -99, -327, 36, 14);

  // ---- District B: Star Harbour (east, on the coast) ----
  put('crane', crane(345, -30, { jib: 189 }), 345, -30, 108, 36);
  i.mover('crane-load', craneLoad(141, 33), 345 - 180, -30 - 330 + 15, [-36, -3, 72, 213], { pivot: [0, 0], cls: 'swing', n: 1 });
  put('lighthouse', lighthouse(516, -87), 516, -87, 132, 36);
  i.mover('beam', beam(), 516, -87 - 216 - 30, [0, -66, 363, 132], { pivot: [0, 0], cls: 'sweep', n: 0 });
  put('small crane', crane(468, 141, { h: 192, jib: 150, fill: T.education }), 468, 141, 108, 36);
  i.mover('crane-load-2', craneLoad(63, 24), 468 - 141, 141 - 192 + 15, [-27, -3, 54, 117], { pivot: [0, 0], cls: 'swing slow', n: 1 });
  put('constellation', constellation(177, -492), 177, -492, 0, 0, { z: 2000 });

  // Harbour buildings behind the quay.
  put('harbour shed', shed(225, -63, 'harbour-a', { w: 120, h: 72, roofType: 'barrel', roof: T.experience, wall: T.moon, front: 'garage' }), 225, -63, 140, 36);
  put('harbour office', shed(414, -87, 'harbour-b', { w: 96, h: 87, roof: T.education, wall: T.contact, front: 'house' }), 414, -87, 116, 36);
  put('net loft', shed(198, -180, 'harbour-c', { w: 108, h: 63, roof: T.about, front: 'house' }), 198, -180, 128, 30);
  put('chandlery', shed(381, -225, 'harbour-d', { w: 96, h: 54, roofType: 'flat', roof: T.leadership, front: 'shop', awning: T.education }), 381, -225, 114, 30);
  put('tree', tree(291, -210, 2), 291, -210, 30, 14);
  put('tree', tree(456, -183, 1), 456, -183, 30, 14);
  put('tree', tree(135, -144, 3), 135, -144, 36, 14);

  put('container stack', containers(564, 66, [[T.experience, 'STAR'], [T.education, 'STAR']]), 564, 66, 120, 30);
  put('container stack', containers(333, 93, [[T.about, 'STAR'], [T.skills, ''], [T.experience, 'STAR']]), 333, 93, 120, 30);
  put('container stack', containers(417, 183, [[T.education, ''], [T.leadership, 'STAR']]), 417, 183, 120, 30);
  put('star crate', bigCrate(486, 201, 'STAR'), 486, 201, 60, 24);
  put('star crate', bigCrate(552, 144, 'STAR'), 552, 144, 60, 24);
  put('star crate', bigCrate(231, 48, 'STAR'), 231, 48, 60, 24);
  [[570, 108], [537, 189], [477, 243], [417, 252], [345, 252]].forEach(([x, y]) => put('bollard', bollard(x, y), x, y, 12, 10));
  put('rope coil', ropeCoil(534, 165), 534, 165, 18, 10);
  put('rope coil', ropeCoil(447, 210), 447, 210, 18, 10);
  put('cable drum', cableDrum(393, 57, T.skillsSide), 393, 57, 48, 18);
  // Fifteen small round lamps along the harbour path and the edge of the quay.
  [
    [183, -9], [264, -6], [369, -15], [453, -15], [525, 15], [588, 30], [597, 120], [561, 186],
    [510, 231], [447, 252], [381, 261], [312, 261], [252, 243], [234, 180], [240, 135],
  ].forEach(([x, y]) => put('quay lamp', lamp(x, y), x, y, 12, 8));
  who('dock worker', 405, 108, 'dock-1', 'wave', T.lamp);
  who('dock worker', 363, 15, 'dock-2', 'cheer', T.lamp);
  who('dock worker', 495, 162, 'dock-3', 'read', T.education);
  who('dock worker', 204, 78, 'dock-4', 'wave', T.lamp);
  who('harbour crew', 279, 24, 'crew-1', 'carry', T.education);
  who('harbour crew', 447, 33, 'crew-2', 'point', T.lamp);
  who('harbour crew', 522, 111, 'crew-3', 'walk', T.about);
  who('harbour crew', 327, 222, 'crew-4', 'carry', T.lamp);
  who('harbour crew', 165, -42, 'crew-5', 'stand', T.education);
  const [ex, ey] = i.edge(0.56, 45);
  put('moored boat', boat(ex, ey, T.experience, { sail: T.moon }), ex, ey, 0, 0);
  const [fx, fy] = i.edge(0.14, 30);
  put('moored boat', boat(fx, fy, T.education), fx, fy, 0, 0);
  const [tx, ty] = i.edge(-0.52, 6);
  put('tugboat', boat(tx, ty, T.about), tx, ty, 0, 0);
  put('fog', fog(ex + 12, ey + 45, 150) + fog(fx - 3, fy - 87, 114) + fog(tx + 45, ty + 33, 132), 0, 600, 0, 0, { n: 3 });

  // ---- District C: The Arcade (south) ----
  const bx = 15;
  const by = 306;
  put('arcade booth', arcadeBooth(bx, by), bx, by, 360, 48);
  i.reserve(-165, 75, 360, 231);
  // Nine pop-up targets inside the booth, each its own moving part.
  for (let k = 0; k < 9; k += 1) {
    const row = k < 5 ? 0 : 1;
    const col = row ? k - 5 : k;
    i.mover(`target-${k + 1}`, target(0, 0), bx - 114 + col * 57 + row * 27, by - 120 + row * 48, [-21, -21, 42, 42], { pivot: [0, 18], cls: 'target', n: 1 });
  }
  i.ground(outdoorRange(-354, 282), [-528, 150, 342, 180]);
  i.count += 1;
  put('indoor range', rangeHall(318, 342), 318, 342, 216, 45);
  i.reserve(216, 189, 216, 153);
  put('scoreboard', scoreboard(231, 189), 231, 189, 108, 30);
  put('control desk', controlDesk(-126, 369), -126, 369, 126, 30);
  who('person', -51, 363, 'desk-1', 'point', T.about);
  put('team huddle', g(93, 372, person(-33, -9, 'team-1', { pose: 'point' }) + person(9, -18, 'team-2', { pose: 'stand' }) + person(-12, 9, 'team-3', { pose: 'cheer' }) + person(33, 3, 'team-4', { pose: 'wave' })), 93, 381, 96, 48, { n: 4 });
  put('visitor', person(-3, 342, 'queue-1', { pose: 'stand' }), -3, 342, 22, 12);
  put('visitor', person(24, 345, 'queue-2', { pose: 'walk' }), 24, 345, 22, 12);
  put('visitor', g(-36, 345, person(0, 0, 'queue-3', { pose: 'stand' }) + plush(21, -3)), -36, 345, 44, 12);
  who('player', -99, 321, 'play-1', 'point', T.experience);
  who('player', 120, 321, 'play-2', 'point', T.lamp);
  put('popcorn cart', cart(-192, 147, { awning: T.lamp }) + person(-219, 147, 'popper', { pose: 'wave', top: T.moon }), -198, 147, 72, 24);
  put('balloons', balloons(-171, 147), -171, 147, 16, 10);
  put('balloons', balloons(195, 342), 195, 342, 16, 10);
  put('balloons', balloons(-159, 279), -159, 279, 16, 10);
  put('bunting', bunting(-177, 84, bx - 168, 120) + bunting(bx + 168, 120, 210, 75), bx, by + 1, 0, 0);
  put('post', fence(-354, 342, 150), -354, 342, 150, 12);
  put('ticket stall', stall(-108, 147, 'ticket', { awning: T.education }), -108, 147, 60, 24);
  put('prize stall', stall(153, 381, 'prize', { awning: T.leadership, goods: plush(-9, -15) + plush(12, -15) }), 153, 381, 60, 24);
  put('bin', bin(201, 297), 201, 297, 14, 10);
  put('bin', bin(-174, 330), -174, 330, 14, 10);
  put('lamp', lamp(-171, 225), -171, 225, 14, 10);
  put('lamp', lamp(192, 252), 192, 252, 14, 10);
  put('bench', bench(-228, 387), -228, 387, 34, 16);
  put('club house', shed(-501, 225, 'arcade-a', { w: 90, h: 57, roof: T.leadership, wall: T.contact, front: 'house' }), -501, 225, 110, 30);
  put('tool shed', shed(-270, 372, 'arcade-b', { w: 84, h: 48, roofType: 'barrel', roof: T.about, front: 'garage' }), -270, 372, 100, 28);

  // The crossing: a small plaza with a signpost.
  put('bench', bench(-57, 15), -57, 15, 34, 16);
  put('signpost', sign(75, 0, 'LAB < > STAR'), 75, 6, 156, 24);
  put('planter', planter(-39, 66), -39, 66, 24, 10);
  who('person', 39, 69, 'plaza-1', 'walk');
  who('person', 75, 63, 'plaza-2', 'carry');
  who('person', 141, 66, 'plaza-3', 'wave');
  who('person', 24, -192, 'pond-1', 'read');
  put('bench', bench(78, -213), 78, -213, 34, 16);
  put('lamp', lamp(9, -225), 9, -225, 14, 10);

  // Trees and flowers around the rim.
  [[-585, -24], [-570, 180], [-546, 204], [-489, -183], [-564, -147], [465, 300], [444, 324], [-129, -282], [90, -315]]
    .forEach(([x, y], k) => { if (i.inside(x, y, 18)) put('tree', tree(x, y, 1 + (k % 3)), x, y, 30, 14); });

  // Fill every remaining gap with small things from this island's own list. No lamps here:
  // the harbour has exactly fifteen.
  const roofs = [T.experience, T.education, T.about, T.leadership];
  i.fill([
    ['workshop', 4, (x, y, id) => shed(x, y, id, { w: 60, h: 42, roof: roofs[(id.length + Math.round(Math.abs(x))) % 4], roofType: ['gable', 'barrel', 'flat'][Math.round(Math.abs(y)) % 3] }), 39],
    ['stall', 2, (x, y, id) => stall(x, y, id, { awning: roofs[Math.round(Math.abs(x)) % 4] }), 30],
  ], { step: 51 });
  i.fill([
    ['tree', 6, (x, y, id) => tree(x, y, 1 + (id.length + Math.round(Math.abs(x))) % 3), 18],
    ['bush', 3, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2)), 14],
    ['person', 4, (x, y, id) => person(x, y, id), 11],
    ['crates', 3, (x, y) => crates(x, y), 18],
    ['bench', 1, (x, y) => bench(x, y), 16],
    ['planter', 2, (x, y) => planter(x, y), 13],
    ['cable drum', 1, (x, y) => cableDrum(x, y), 22],
    ['tripod stand', 0.7, (x, y) => tripodProp(x, y), 15],
    ['fence', 1, (x, y) => fence(x, y, 45), 24],
  ], { step: 33 });
  i.fill([
    ['bush', 3, (x, y) => bush(x, y, 1), 10],
    ['person', 3, (x, y, id) => person(x, y, id), 9],
    ['crates', 1, (x, y) => crates(x, y), 11],
    ['planter', 1, (x, y) => planter(x, y), 9],
  ], { step: 21 });

  // District labels and pins. Pin positions sit just above what they describe.
  i.label('Splat Lab', -378, -351);
  i.label('Star Harbour', 366, -291);
  i.label('The Arcade', 15, 402);
  i.pin('splat-lab', -51, -321, billboard(0, 0), 342, 252);
  i.pin('tripod', -432, -30, captureRig(0, 0), 180, 156);
  i.pin('gpu', -501, -123, gpuCabinet(0, 0), 204, 171);
  i.pin('depth', -252, -87, depthPoster(0, 0), 144, 150);
  i.pin('star-crane', 345, -396, crane(48, 0, { jib: 189 }) + g(48 - 180, -315, craneLoad(141, 33), { free: true }), 420, 420);
  i.pin('lighthouse', 516, -384, lighthouse(-120, 0) + g(-120, -246, beam(264, 45), { free: true }), 420, 333);
  i.pin('arcade-booth', 153, 54, arcadeBooth(0, 0) + [0, 1, 2, 3, 4].map((k) => target(-114 + k * 57, -120)).join('') + [0, 1, 2, 3].map((k) => target(-87 + k * 57, -72)).join(''), 384, 276);
  i.pin('team', 93, 327, person(-42, -6, 'team-1', { pose: 'point' }) + person(-15, -9, 'team-2', { pose: 'stand' }) + person(12, -3, 'team-3', { pose: 'cheer' }) + person(39, -6, 'team-4', { pose: 'wave' }), 120, 60);
  i.pin('desk', -126, 252, controlDesk(0, 0), 144, 132);
  return i.render();
}
