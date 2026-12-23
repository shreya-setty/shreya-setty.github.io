// Work Experience island (DESIGN.md 6.3): a loop railway with four stations, one per job,
// clockwise from the top: Esyasoft, Enmaz, London Stock Exchange Group, Leadics.
// The clock tower and the departures board stand in the middle of the loop.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, planter, tree } from '../art/nature.js';
import { bench, bin, cart, crates, lamp } from '../art/props.js';
import { hut } from '../art/buildings.js';
import { rect } from '../art/draw.js';
import {
  barrierArm, barrierPost, cadBoard, canopy, car, carriage, clockTower, departures, engine, lawn,
  luggage, meter, monitorDesk, nameBoard, newsStand, officeTower, pigeons, platform, printer,
  printHead, pylon, serverOffice, serverRack, sketchBoard, stripedDeck, tabletTest, ticketMachine,
  track, trackAt, TRACK_LENGTH, wires, workshop,
} from '../art/experience.js';

export function experience(meta) {
  const i = new Island(meta);
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);
  const folk = (kind, x, y, id, o) => put(kind, person(x, y, id, o), x, y, 22, 12);

  // Ground: lawns, paths, then the track over the paths, then the platforms.
  i.ground(lawn(-153, -30, 114, 66));
  i.ground(lawn(174, -63, 120, 54));
  i.ground(lawn(-342, 87, 90, 60), [-387, 57, 90, 60]);
  i.road([[-45, 75], [12, 114], [30, 195], [30, 228]]);
  i.road([[-45, 75], [-150, 60], [-228, -12], [-348, -15]]);
  i.road([[-45, 75], [30, 0], [150, -15], [246, -9], [345, 24]]);
  i.road([[-45, 75], [-54, -90], [-12, -192], [-120, -192]]);
  i.ground(track());
  for (let s = 0; s < TRACK_LENGTH; s += 15) {
    const p = trackAt(s);
    i.reserve(p.x - 18, p.y - 18, 36, 36);
  }
  i.ground(stripedDeck(30, 174));
  i.ground(platform(0, -171, 210, 27), [-105, -186, 210, 30]);
  i.ground(platform(240, 15, 33, 150), [222, -60, 36, 150]);
  i.ground(platform(-75, 144, 168, 27), [-159, 129, 168, 30]);
  i.ground(platform(-240, 15, 33, 150), [-258, -60, 36, 150]);

  // ---- The clock tower and the departures board ----
  put('clock tower', clockTower(-42, 72), -42, 72, 120, 45);
  put('departures board', departures(132, 135), 132, 135, 222, 36);

  // ---- Station 1, top: Esyasoft Technologies ----
  put('canopy', canopy(0, -165, 120), 0, -165, 120, 18);
  put('name board', nameBoard(0, -216, ['ESYASOFT', 'TECHNOLOGIES']), 0, -216, 160, 9);
  put('pylon', pylon(150, -162), 150, -162, 54, 18);
  put('pylon', pylon(294, -150), 294, -150, 54, 18);
  put('server office', serverOffice(-150, -183), -150, -183, 120, 30);
  [195, 225, 255].forEach((x) => put('utility meter', meter(x, -165), x, -165, 26, 10));
  i.mover('wires', wires(144), 150, -162 - 87, [0, -24, 144, 48], { cls: 'wire', n: 1 });

  // ---- Station 2, right: Enmaz Engineering Services ----
  put('name board', nameBoard(156, -51, ['ENMAZ', 'ENGINEERING', 'SERVICES'], T.grass), 156, -51, 144, 16);
  put('canopy', canopy(258, -60, 54, T.grass), 258, -60, 60, 12);
  put('workshop', workshop(363, -36), 363, -36, 120, 30);
  put('3D printer', printer(339, 39), 339, 39, 66, 18);
  i.mover('print-head', printHead(), 339, 39 - 60, [-18, -6, 36, 15], { cls: 'printhead', n: 0 });
  put('CAD board', cadBoard(408, 48), 408, 48, 60, 12);
  put('tablet test', tabletTest(327, 99), 327, 99, 66, 14, { n: 2 });

  // ---- Station 3, bottom: London Stock Exchange Group ----
  put('office tower', officeTower(-198, 126), -198, 126, 90, 30);
  put('name board', nameBoard(-78, 264, ['LONDON STOCK', 'EXCHANGE GROUP'], T.moonSide), -78, 264, 186, 15);
  put('monitor desk', monitorDesk(-213, 225), -213, 225, 72, 18);
  put('server rack', serverRack(63, 255), 63, 255, 36, 12);
  put('server rack', serverRack(99, 249), 99, 249, 36, 12);
  put('canopy', canopy(-108, 138, 84, T.moonSide), -108, 138, 84, 12);

  // ---- Station 4, left: Leadics Consulting ----
  put('name board', nameBoard(-159, -60, ['LEADICS', 'CONSULTING'], T.about), -159, -60, 140, 14);
  put('canopy', canopy(-258, -60, 54, T.about), -258, -60, 60, 12);
  put('sketch board', sketchBoard(-366, -45), -366, -45, 72, 12);
  folk('sketcher', -318, -39, 'sketcher', { pose: 'point', top: T.moon });
  put('car', car(-357, 36), -357, 36, 96, 27);

  // ---- Commuters on the platforms (8), with luggage, benches and a ticket machine ----
  [
    [-42, -162, 'wave'], [87, -165, 'carry'],
    [240, -3, 'stand'], [240, 75, 'read'],
    [-36, 150, 'walk'], [6, 147, 'stand'],
    [-240, 6, 'carry'], [-243, 72, 'wave'],
  ].forEach(([x, y, pose], k) => folk('commuter', x, y, `commuter-${k}`, { pose }));
  put('luggage', luggage(63, -162), 63, -162, 24, 9);
  put('luggage', luggage(-63, 153, T.experienceSide), -63, 153, 24, 9);
  put('luggage', luggage(-240, 36, T.about), -240, 36, 24, 9);
  put('luggage', luggage(240, 39, T.grass), 240, 39, 24, 9);
  put('ticket machine', ticketMachine(-78, -156), -78, -156, 26, 10);
  put('bench', bench(123, -162), 123, -162, 32, 12);
  put('bench', bench(24, 108), 24, 108, 32, 12);
  put('bench', bench(-135, 75), -135, 75, 32, 12);

  // ---- Level crossing on the path south ----
  put('barrier', barrierPost(-3, 162), -3, 162, 16, 10, { n: 0 });
  i.mover('barrier', barrierArm(60), -3, 141, [-6, -60, 72, 66], { pivot: [0, 0], cls: 'barrier', n: 1 });
  put('barrier', barrierPost(60, 201), 60, 201, 16, 10, { n: 1 });

  // ---- The train: engine and three carriages on the bottom straight, running clockwise ----
  const spacing = 51;
  // Distance along the loop: a quarter of the way round is the middle of the bottom side.
  const head = TRACK_LENGTH * 0.25 - 51;
  [engine(), carriage(0), carriage(1), carriage(2)].forEach((svg, k) => {
    const p = trackAt(head - k * spacing);
    i.mover(k ? `carriage-${k}` : 'engine', svg, p.x, p.y + 6, [-27, -51, 57, 60], { cls: 'train', n: 1 });
  });

  // ---- Round the middle: newspaper stand, café cart, pigeons ----
  put('newspaper stand', newsStand(-135, 42), -135, 42, 72, 18);
  put('café cart', cart(36, 57, { awning: T.education, goods: rect(-9, -24, 6, 9, T.experience) + rect(3, -24, 6, 9, T.moon) }), 36, 57, 40, 16);
  put('pigeons', pigeons(-90, 105), -90, 105, 48, 18, { n: 3 });
  put('pigeons', pigeons(372, 135), 372, 135, 48, 18, { n: 3 });
  folk('person', 9, 60, 'coffee', { pose: 'carry' });
  folk('person', -135, -108, 'stroll-1', { pose: 'walk' });
  folk('person', -90, -96, 'stroll-2', { pose: 'wave' });
  folk('person', 66, -108, 'stroll-3', { pose: 'walk' });
  put('tree', tree(-114, -102, 3), -114, -102, 30, 12);
  put('tree', tree(111, -90, 1), 111, -90, 26, 12);
  put('tree', tree(204, -99, 2), 204, -99, 26, 12);
  put('lamp', lamp(-12, -108), -12, -108, 14, 9);
  put('lamp', lamp(-111, 105), -111, 105, 14, 9);
  put('lamp', lamp(213, 147), 213, 147, 14, 9);
  put('bin', bin(-171, 63), -171, 63, 14, 9);

  [[-327, -108, 2], [-285, -138, 1], [-366, -90, 3], [330, -108, 1], [369, -90, 2], [396, 117, 1], [-240, -159, 3], [-315, 108, 1], [183, 222, 3]]
    .forEach(([x, y, k]) => put('tree', tree(x, y, k), x, y, 26, 12));
  put('hut', hut(-267, -108, 'signal-box', { roof: T.education }), -267, -108, 60, 24);
  put('crates', crates(339, 147), 339, 147, 36, 20);
  put('crates', crates(297, 141), 297, 141, 36, 20);
  i.reserve(300, 60, 60, 45);
  put('luggage', luggage(276, 165, T.education), 276, 165, 24, 9);
  put('bench', bench(228, 213), 228, 213, 32, 12);
  folk('person', 195, 201, 'spotter', { pose: 'point' });

  i.fill([
    ['tree', 5, (x, y, id) => tree(x, y, 1 + ((id.length + Math.abs(Math.round(x))) % 3)), 16],
    ['bush', 3, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2), { flower: T.moon }), 14],
    ['person', 2, (x, y, id) => person(x, y, id), 12],
    ['hut', 2, (x, y, id) => hut(x, y, id, { roof: [T.education, T.grass, T.moonSide][id.length % 3] }), 30],
    ['lamp', 2, (x, y) => lamp(x, y), 9],
    ['crates', 1, (x, y) => crates(x, y), 16],
    ['planter', 1.5, (x, y) => planter(x, y, { flower: T.moon }), 14],
    ['bench', 1, (x, y) => bench(x, y), 18],
  ], { step: 36 });

  // Pins sit just above each station's name board and above the departures board.
  i.pin('station-esyasoft', 0, -282, canopy(0, 0, 120) + nameBoard(0, -51, ['ESYASOFT', 'TECHNOLOGIES']), 180, 120);
  i.pin('station-enmaz', 156, -138, nameBoard(0, 0, ['ENMAZ', 'ENGINEERING', 'SERVICES'], T.grass), 180, 120);
  i.pin('station-lseg', -78, 195, nameBoard(0, 0, ['LONDON STOCK', 'EXCHANGE GROUP'], T.moonSide), 210, 108);
  i.pin('station-leadics', -159, -129, nameBoard(0, 0, ['LEADICS', 'CONSULTING'], T.about), 165, 108);
  i.pin('departures', 213, -57, departures(0, 0), 240, 195);
  return i.render();
}
