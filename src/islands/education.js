// Education island (DESIGN.md 6.5): the old college and the MSc lab in the north, a lawn of
// module signposts in the south, and the B.E. campus across a canal in the south-east.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, duck, planter, rocks, tree } from '../art/nature.js';
import { bench, bike, bikeRack, bin, lamp } from '../art/props.js';
import {
  backpack, beBuilding, bell, bookStudent, books, bridge, canal, coffeeStudent, college, fountain,
  headsetStudent, lawn, modulePost, mscLab, noticeboard, page, treeReader,
} from '../art/education.js';

export function education(meta) {
  const i = new Island(meta);
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);

  // The lawn, then the paths across it, then the canal and its bridge.
  i.ground(lawn([[-330, 9], [-240, -12], [-90, 6], [30, -9], [96, 24], [93, 135], [105, 213], [0, 246], [-120, 228], [-231, 180], [-315, 105]]));
  i.road([[-36, -60], [-42, -18], [-51, 66], [-27, 138], [-81, 213]]);
  i.road([[-267, -36], [-204, -27], [-42, -24], [60, -30], [204, -45]]);
  i.road([[-51, 66], [-171, 66], [-291, 123]]);
  i.road([[-42, 72], [63, 93], [180, 93], [237, 129]]);
  const water = [[390, -9], [210, 3], [150, 33], [135, 93], [138, 177], [168, 300]];
  i.ground(canal(water));
  for (const [x, y, w, h] of [[186, -21, 180, 48], [129, 9, 48, 54], [111, 45, 48, 144], [117, 177, 63, 100]]) i.reserve(x, y, w, h);
  i.ground(bridge(138, 93));

  // Landmark and buildings.
  put('college', college(-36, -63), -36, -63, 294, 60);
  i.mover('bell', bell(), -36, -63 - 180, [-15, -3, 30, 39], { pivot: [0, 0], cls: 'bell', n: 1 });
  put('msc lab', mscLab(204, -54), 204, -54, 144, 40);
  put('be building', beBuilding(243, 132), 243, 132, 144, 40);
  put('noticeboard', noticeboard(-267, -48), -267, -48, 114, 24);

  // Eight module signposts along the lawn path.
  const posts = [
    [-231, 54, 'COMPUTER', 'VISION'], [-111, 54, 'COMPUTER', 'GRAPHICS'], [9, 54, 'EXTENDED', 'REALITY'],
    [-213, 126, 'REALTIME', 'RENDERING'], [-87, 126, 'REALTIME', 'ANIMATION'], [39, 126, 'MACHINE', 'LEARNING'],
    [-153, 198, 'ADAPTIVE', 'APPLICATIONS'], [-9, 198, 'INTERNET', 'OF THINGS'],
  ];
  posts.forEach(([x, y, a, b]) => put('module signpost', modulePost(x, y, a, b), x, y, 126, 24));
  // Keep small filler off the boards and the students, so every name stays readable.
  posts.forEach(([x, y]) => i.reserve(x - 66, y - 54, 132, 75));

  put('fountain', fountain(96, 9), 96, 9, 72, 24);
  put('bike rack', bikeRack(294, -27), 294, -27, 80, 16);

  // Eight students: reading, with a headset, with coffee, under a tree.
  put('tree', tree(-315, 33, 3), -315, 30, 42, 14);
  put('student', treeReader(-297, 51), -297, 51, 30, 12);
  put('student', headsetStudent(147, -15), 147, -15, 30, 12);
  put('student', coffeeStudent(-180, -12), -180, -12, 24, 12);
  put('student', bookStudent(-132, 231), -132, 231, 36, 12);
  i.mover('page', page(), -132, 231 - 3, [-12, -12, 27, 15], { pivot: [0, 0], cls: 'page-turn', n: 0 });
  put('student', person(78, 177, 'edu-s5', { pose: 'read', top: T.projects }), 78, 177, 24, 12);
  put('student', headsetStudent(189, 180), 189, 180, 30, 12);
  put('student', coffeeStudent(87, 69), 87, 69, 24, 12);
  put('student', person(231, 168, 'edu-s8', { pose: 'read', top: T.lamp }), 231, 168, 24, 12);

  // Three ducks on the canal, each paddling.
  [[255, -3], [327, -6], [135, 147]].forEach(([x, y], k) => {
    i.mover(`duck-${k + 1}`, duck(), x, y, [-12, -9, 24, 15], { pivot: [0, 0], cls: 'paddle', n: 1 });
  });
  i.kinds.duck = 3;

  // Furniture.
  [[-189, -51], [129, -51], [-171, 0], [-330, 30], [105, 156], [57, 213], [-72, 231], [183, 78], [312, 54], [60, -9]]
    .forEach(([x, y]) => put('lamp', lamp(x, y), x, y, 15, 9));
  put('bench', bench(-108, -12), -108, -12, 33, 12);
  put('bench', bench(195, 147), 195, 147, 33, 12);
  put('bench', bench(-183, 207), -183, 207, 33, 12);
  put('bin', bin(-75, -12), -75, -12, 18, 9);
  put('backpack', backpack(-96, 231), -96, 231, 15, 9);
  put('backpack', backpack(-270, 54, T.education), -270, 54, 15, 9);
  put('books', books(75, 204), 75, 204, 21, 9);

  // Trees along the north coast and round both campuses.
  [
    [-231, -141, 2], [-204, -105, 1], [-297, -114, 3], [-192, -174, 1], [99, -102, 2], [117, -156, 1], [108, -66, 3],
    [288, -90, 1], [-153, -204, 2], [48, -204, 2], [192, 51, 1], [318, 93, 2], [306, 153, 1], [255, 192, 3], [198, 204, 2], [-333, -30, 2],
  ].forEach(([x, y, k]) => { if (i.inside(x, y, 24)) put('tree', tree(x, y, k), x, y, 30, 12); });

  // The B.E. side of the canal: a bike, a bench and a flower bed by the door.
  put('bike', bike(195, 156), 195, 156, 36, 9);
  put('flower bed', planter(294, 135), 294, 135, 24, 9);
  put('flower bed', planter(207, 135), 207, 135, 24, 9);
  i.reserve(-333, 6, 60, 57);
  // The south-west corner and the lawn's near edge.
  [[-240, 147, 2], [-168, 222, 1], [-60, 237, 2], [30, 228, 1], [-327, 9, 1], [-243, 9, 2]]
    .forEach(([x, y, k]) => put('bush', bush(x, y, k), x, y, 30, 9));
  [[-219, 183], [-9, 231], [-252, 123]].forEach(([x, y]) => put('flower bed', planter(x, y, { flower: T.moon }), x, y, 24, 9));

  i.fill([
    // No tall trees on the lawn: they would hide the module names.
    ['tree', 3, (x, y, id) => (x < 108 && y > -6 ? bush(x, y, 1) : tree(x, y, 1 + (id.length + Math.abs(Math.round(x))) % 3)), 15],
    ['bush', 4, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2)), 12],
    ['flower bed', 3, (x, y, id) => planter(x, y, { flower: [T.lamp, T.experience, T.moon][id.length % 3] }), 12],
    ['rocks', 0.6, (x, y) => rocks(x, y), 12],
    ['books', 0.6, (x, y) => books(x, y), 9],
    ['lamp', 0.5, (x, y) => lamp(x, y), 9],
  ], { step: 24 });

  i.pin('college', 9, -267, college(0, 0), 312, 288);
  i.pin('be-building', 243, -30, beBuilding(0, 0), 168, 156);
  i.pin('noticeboard', -267, -162, noticeboard(0, 0), 132, 114);
  return i.render();
}
