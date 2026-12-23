// Skills island (DESIGN.md 6.6): the market hall in the north and three rows of stalls
// below it, one row per kind of skill, with crates for the languages and a tree for Git.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, planter, tree } from '../art/nature.js';
import { crate, crates, lamp } from '../art/props.js';
import {
  basket, deliveryCart, flags, fountain, gitTree, marketHall, skillCrate, skillStall, valance,
} from '../art/skills.js';

export function skills(meta) {
  const i = new Island(meta);
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);

  // A paved square under the market, and a path across the front of the hall.
  i.ground(`<path d="M-282 -48L-186 -90L186 -90L282 -48L273 111L165 123L159 201L-159 201L-165 123L-273 111Z" fill="${T.sand}" stroke-width="3"/>`);
  i.road([[-300, -60], [-150, -66], [0, -72], [150, -66], [300, -60]]);
  i.road([[-78, -72], [-180, -135], [-135, -189]]);
  i.road([[78, -72], [186, -132], [120, -186]]);

  // Landmark.
  put('market hall', marketHall(0, -78), 0, -78, 282, 60);
  i.mover('hall-awning', valance(276, T.experience), 0, -144, [-138, -3, 276, 15], { pivot: [0, 0], cls: 'flutter', n: 0 });

  // Stalls: graphics and vision, then engines and tools, then languages.
  // Each row is [name on the front, goods, x, width].
  const A = [T.experience, T.about, T.sea, T.grass, T.leadership];
  const rows = [
    [15, 0, [['OPENGL', 'mesh', -213], ['PYTORCH', 'photos', -117], ['OPENCV', 'camera', -21], ['MEDIAPIPE', 'hand', 87, 114], ['SPLATTING', 'jar', 207, 114]]],
    [102, 2, [['UNREAL', 'stage', -204], ['UNITY', 'cube', -102], ['BLENDER', 'sphere', 0], ['FIGMA', 'board', 102], ['REACT', 'shapes', 204]]],
    [189, 4, [['C++', 'gears', -102], ['PYTHON', 'rope', 0], ['GLSL', 'litCube', 102]]],
  ];
  rows.forEach(([y, first, list]) => list.forEach(([name, goods, x, w = 90], k) => {
    const awning = A[(first + k) % A.length];
    put('stall', skillStall(x, y, name, goods, awning, w), x, y, w + 9, 30);
    i.mover(`awning-${name.toLowerCase().replace(/[^a-z]+/g, '') || 'stall'}${name === 'C++' ? 'pp' : ''}`, valance(w + 6, awning), x, y - 69, [-(w + 6) / 2, -3, w + 6, 15], { pivot: [0, 0], cls: 'flutter', n: 0 });
  }));

  // Labelled crates for the other languages, on both sides of the hall.
  put('skill crate', skillCrate(-258, -72, ['C#']), -258, -72, 66, 18);
  put('skill crate', skillCrate(-183, -72, ['JAVA', 'SCRIPT'], 78), -183, -72, 84, 18);
  put('skill crate', skillCrate(-231, -114, ['JAVA']), -231, -114, 66, 18);
  put('skill crate', skillCrate(177, -72, ['HTML']), 177, -72, 66, 18);
  put('skill crate', skillCrate(252, -72, ['CSS']), 252, -72, 66, 18);
  put('skill crate', skillCrate(216, -111, ['SQL']), 216, -111, 66, 18);

  put('git tree', gitTree(-183, -144), -183, -144, 84, 24);
  put('fountain', fountain(174, -147), 174, -147, 90, 30);
  put('delivery cart', deliveryCart(189, 156), 189, 156, 78, 18);

  // Two strings of bunting across the front of the hall, and lamps at the market's ends.
  put('bunting', flags(-120, 0, -135), -60, -77, 0, 0);
  put('bunting', flags(0, 120, -135), 60, -77, 0, 0);
  put('lamp', lamp(-291, -27), -291, -27, 15, 9);
  put('lamp', lamp(291, -27), 291, -27, 15, 9);

  // Eight shoppers. One lifts a crate (the crate is its own moving part).
  put('shopper', person(-132, -66, 'shop-1', { pose: 'walk' }), -132, -66, 24, 12);
  put('shopper', person(-48, -63, 'shop-2', { pose: 'point' }), -48, -63, 24, 12);
  put('shopper', person(126, -66, 'shop-3', { pose: 'carry', holding: T.lamp }), 126, -66, 24, 12);
  put('shopper', person(-285, 24, 'shop-4', { pose: 'wave' }), -285, 24, 24, 12);
  put('shopper', person(288, 39, 'shop-5', { pose: 'carry', holding: T.education }), 288, 39, 24, 12);
  put('shopper', person(225, 129, 'shop-6', { pose: 'stand' }), 225, 129, 24, 12);
  put('shopper', person(-171, 162, 'shop-7', { pose: 'cheer', top: T.about }), -171, 162, 24, 12);
  put('shopper', person(48, 213, 'shop-8', { pose: 'point' }), 48, 213, 24, 12);
  i.mover('lifted-crate', crate(0, 0), -171, 138, [-12, -18, 24, 18], { pivot: [0, 0], cls: 'lift', n: 1 });

  put('crates', crates(-210, 147), -210, 147, 42, 24);
  put('crates', crates(-270, 57), -270, 57, 42, 24);
  put('tree', tree(294, 3, 2), 294, 3, 30, 12);
  put('tree', tree(-294, -12, 1), -294, -12, 30, 12);

  // Keep filler off the stall fronts, so every name stays readable.
  rows.forEach(([y, , list]) => list.forEach(([, , x]) => i.reserve(x - 57, y - 84, 114, 114)));

  // Greenery in the corners the filler's grid misses.
  [[-126, -150, 2], [-252, -144, 1], [-111, -183, 3], [252, -135, 2], [111, -180, 1]]
    .forEach(([x, y, k]) => { if (i.inside(x, y, 15)) put('tree', tree(x, y, k), x, y, 30, 12); });
  [[-45, 213, 'basket'], [-3, 219, 'planter'], [69, 207, 'basket'], [-69, 204, 'planter'], [-255, 93, 'planter'], [261, 72, 'basket']]
    .forEach(([x, y, kind]) => put(kind, kind === 'basket' ? basket(x, y, T.grass) : planter(x, y), x, y, 21, 9));

  i.fill([
    ['tree', 4, (x, y, id) => tree(x, y, 1 + (id.length + Math.abs(Math.round(x))) % 3), 15],
    ['bush', 3, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2)), 12],
    ['basket', 2, (x, y, id) => basket(x, y, [T.experience, T.grass, T.lamp][id.length % 3]), 10],
    ['crates', 1.5, (x, y) => crates(x, y), 16],
    ['lamp', 1, (x, y) => lamp(x, y), 9],
    ['planter', 1, (x, y) => planter(x, y), 12],
  ], { step: 21 });

  i.pin('market-hall', 0, -288, marketHall(0, 0), 312, 216);
  return i.render();
}
