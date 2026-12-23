// Leadership island (DESIGN.md 6.7): the club stage in the north middle, the robotics
// workshop west, the website office east, the teaching tent south west and the placement
// desk south east, joined by paths that meet in front of the stage.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, planter, tree } from '../art/nature.js';
import { bench, bin, crates, flag, lamp, laptop, table } from '../art/props.js';
import { g } from '../art/draw.js';
import {
  fountain, garage, learner, meetingTable, partsShelf, pennants, placementDesk, pointer, robot, robotTable,
  solderStation, stage, STAGE_LAMPS, STAGE_LAMP_Y, stageLens, stool, tent, webOffice, whiteboard,
} from '../art/leadership.js';

export function leadership(meta) {
  const i = new Island(meta);
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);

  i.road([[-222, 36], [-120, 48], [-30, 42], [0, -54]]);
  i.road([[-30, 42], [90, 57], [204, 66]]);
  i.road([[-30, 42], [-51, 120], [-87, 162]]);
  i.road([[90, 57], [90, 150], [129, 171]]);

  // ---- Club events: the stage, a crowd of six and a pennant banner ----
  const sx = 0;
  const sy = -63;
  put('stage', stage(sx, sy), sx, sy, 252, 54);
  STAGE_LAMPS.forEach((lx, k) => i.mover(`stage-light-${k + 1}`, stageLens(), sx + lx, sy + STAGE_LAMP_Y, [-18, 0, 36, 36], { pivot: [0, 6], cls: 'blink', n: 1 }));
  [[-60, -21, 'cheer'], [-30, -9, 'wave'], [0, -30, 'stand'], [33, -12, 'cheer'], [63, -24, 'point'], [21, 12, 'wave']]
    .forEach(([x, y, pose], k) => put('crowd', person(x, y, `club-${k}`, { pose }), x, y, 24, 12));
  put('pennant banner', pennants(6, 75, 174), 6, 66, 0, 0);

  // ---- Robotics club workshop (west) ----
  put('garage', garage(-210, -57), -210, -57, 180, 42);
  put('robot table', robotTable(-204, 6), -204, 6, 132, 30);
  i.mover('robot-1', robot(T.moon), -237, -24, [-18, -42, 36, 42], { pivot: [0, 0], cls: 'roll', n: 1 });
  i.mover('robot-2', robot(T.skills), -183, -24, [-18, -42, 36, 42], { pivot: [0, 0], cls: 'roll back', n: 1 });
  put('builder', person(-282, 9, 'build-1', { pose: 'carry', top: T.lamp }), -282, 9, 24, 12);
  put('builder', person(-129, 6, 'build-2', { pose: 'point', top: T.grass }), -126, 6, 24, 12);
  put('soldering station', solderStation(-234, 45), -234, 45, 72, 24);
  put('builder', person(-180, 48, 'build-3', { pose: 'read', top: T.education }), -180, 48, 24, 12);
  put('builder', person(-279, 72, 'build-4', { pose: 'wave', top: T.moon }), -279, 72, 24, 12);
  put('parts shelf', partsShelf(-273, -33), -273, -33, 48, 18);

  // ---- Accessible website office (east) ----
  put('website office', webOffice(207, -36), 207, -36, 171, 40);
  put('meeting table', meetingTable(219, 36, T.skin[1], T.skin[3]), 219, 36, 96, 33);
  put('planter', planter(147, -9), 147, -9, 24, 10);
  put('visitor', person(159, 30, 'web-1', { pose: 'walk', top: T.education }), 159, 30, 24, 12);
  put('bench', bench(276, 66), 276, 66, 33, 14);

  // ---- Teaching tent (south west) ----
  const tx = -135;
  const ty = 171;
  put('teaching tent', tent(tx, ty), tx, ty - 6, 192, 60);
  put('whiteboard', whiteboard(tx - 21, ty - 9), tx - 21, ty + 1, 84, 24);
  put('teacher', person(tx + 48, ty - 9, 'teacher', { pose: 'stand', top: T.experience }), tx + 48, ty + 2, 24, 12);
  i.mover('teacher-pointer', pointer(), tx + 39, ty - 21, [-36, -18, 39, 24], { pivot: [0, 0], cls: 'point', n: 0 });
  [[-66, 24, T.sea], [-27, 33, T.lamp], [15, 24, T.grass], [54, 33, T.education]].forEach(([dx, dy, top], k) => {
    put('learner', learner(tx + dx, ty + dy - 3, top, T.skin[(k * 2) % 5], k % 2 ? T.wood : T.ink), tx + dx, ty + dy, 18, 10);
  });
  put('stool', stool(tx - 51, ty), tx - 51, ty + 3, 0, 0);
  put('stool', stool(tx + 75, ty + 18), tx + 75, ty + 18, 18, 10);

  // ---- Placement desk (south east) ----
  put('placement desk', placementDesk(165, 165), 165, 165, 150, 42);
  put('candidate', person(246, 156, 'place-1', { pose: 'carry', top: T.education }), 246, 156, 24, 12);
  put('candidate', person(255, 123, 'place-2', { pose: 'stand', top: T.lamp }), 255, 123, 24, 12);
  put('recruiter', person(108, 180, 'place-3', { pose: 'wave', top: T.sea }), 108, 180, 24, 12);

  // Water feature, and the small things around the paths.
  put('fountain', fountain(21, 141), 21, 147, 96, 45);
  put('bench', bench(21, 189), 21, 189, 33, 14);
  put('reader', person(-33, 138, 'sit-1', { pose: 'read' }), -33, 138, 24, 12);
  put('person', person(78, 108, 'walk-1', { pose: 'walk' }), 78, 108, 24, 12);
  put('lamp', lamp(-96, 33), -96, 33, 15, 9);
  put('lamp', lamp(123, 45), 123, 45, 15, 9);
  put('lamp', lamp(-39, 186), -39, 186, 15, 9);
  put('lamp', lamp(78, 186), 78, 186, 15, 9);
  put('lamp', lamp(-138, -51), -138, -51, 15, 9);
  put('lamp', lamp(135, -63), 135, -63, 15, 9);
  put('club flag', flag(-132, -105, { fill: T.lamp }), -132, -105, 12, 8);
  put('club flag', flag(132, -114, { fill: T.sea }), 132, -114, 12, 8);
  put('bin', bin(114, 96), 114, 96, 15, 10);
  put('laptop table', g(96, 24, table(0, 0, { on: laptop(0, -12) })), 96, 24, 27, 12);
  put('crates', crates(-282, 33), -282, 33, 39, 24);

  // Trees along the north coast, behind the stage and buildings.
  [[-144, -177, 2], [-183, -198, 1], [147, -180, 2], [105, -201, 3], [183, -195, 1], [-102, -204, 3], [-285, -63, 2], [288, -48, 2], [-291, 108, 1], [291, 111, 3]]
    .forEach(([x, y, k]) => { if (i.inside(x, y, 24)) put('tree', tree(x, y, k), x, y, 30, 14); });

  i.fill([
    ['tree', 4, (x, y, id) => tree(x, y, 1 + (id.length + Math.abs(Math.round(x))) % 3), 16],
    ['bush', 4, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2)), 14],
    ['person', 3, (x, y, id) => person(x, y, id), 12],
    ['planter', 1.5, (x, y) => planter(x, y), 14],
    ['crates', 1, (x, y) => crates(x, y), 16],
    ['lamp', 1, (x, y) => lamp(x, y), 9],
    ['bench', 1, (x, y) => bench(x, y), 18],
  ], { step: 36 });
  // A second, finer pass for the small gaps left along the coast and between the paths.
  i.fill([
    ['bush', 3, (x, y) => bush(x, y, 1), 12],
    ['person', 3, (x, y, id) => person(x, y, `${id}-b`), 12],
    ['planter', 2, (x, y) => planter(x, y), 12],
    ['crates', 1, (x, y) => crates(x, y), 14],
    ['lamp', 1, (x, y) => lamp(x, y), 9],
  ], { step: 27 });

  i.pin('robotics-workshop', -210, -204, garage(0, 0), 216, 180);
  i.pin('teaching-tent', tx, ty - 147, tent(0, 0) + whiteboard(-21, -9) + person(48, -9, 'teacher', { pose: 'stand', top: T.experience }) + g(39, -21, pointer(), { free: true }), 216, 180);
  i.pin('website-office', 207, -186, webOffice(0, 0), 216, 168);
  i.pin('club-stage', 0, -288, stage(0, 0) + STAGE_LAMPS.map((lx) => g(lx, STAGE_LAMP_Y, stageLens(), { free: true })).join(''), 270, 222);
  i.pin('placement-desk', 165, 39, placementDesk(0, 0), 168, 138);
  return i.render();
}
