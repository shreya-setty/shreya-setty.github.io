// Contact sheets for /dev/<name>/ : each drawing on the sea, the night backdrop or the ground.
import { T } from '../data/tokens.js';
import { ui } from '../data/content.js';
import { person, POSES } from './people.js';
import { bush, planter, pond, rocks, tree } from './nature.js';
import { balloons, bench, bigCrate, bike, bikeRack, bin, board, bollard, bunting, cart, crate, crates, flag, lamp, laptop, ropeCoil, table } from './props.js';
import { block, house, shop, stall, tower } from './buildings.js';
import { buoy, ferry, rowboat, sailboat, tug, wave } from './sea.js';
import { balloon, birds, blimp, cloud, gull, paperPlane, satellite } from './sky.js';
import { headset, HEADSET } from './headset.js';

// Each cell is { name, on, body, w, h, px }: the render script turns it into a pixel sprite.

const cell = (name, body, w = 160, h = 130, on = 'ground') => ({
  name, on, w, h, body: `<g transform="translate(${Math.round(w / 6) * 3} ${Math.round((h - 22) / 3) * 3})">${body}</g>`,
});

export const sheets = {
  headset: () => ({
    title: 'Headset', note: 'DESIGN.md 6.1.', wide: true,
    cells: [{ name: 'art/headset.js', on: 'night', w: HEADSET.w, h: HEADSET.h, px: HEADSET.px, body: headset() }],
  }),
  kit: () => ({
    title: 'Art kit',
    note: 'Step 2. Every reusable drawing, on the surface it will sit on. Outlines 3 wu, details 2 wu, one flat fill per shape, light from the top left.',
    cells: [
      { name: 'art/headset.js', on: 'night', w: HEADSET.w, h: HEADSET.h, px: HEADSET.px, body: headset() },
      cell('people.js: five skin tones', T.skin.map((s, i) => person(-60 + i * 30, 0, `p${i}`, { skin: s, pose: 'stand' })).join(''), 160, 80),
      cell('people.js: poses', POSES.map((p, i) => person(-105 + i * 30, 0, `q${i}`, { pose: p })).join(''), 250, 80),
      cell('nature.js: tree 1', tree(0, 0, 1), 160, 110),
      cell('nature.js: tree 2', tree(0, 0, 2), 160, 110),
      cell('nature.js: tree 3', tree(0, 0, 3), 160, 110),
      cell('nature.js: bush 1, bush 2', bush(-30, 0, 1) + bush(26, 0, 2), 160, 80),
      cell('nature.js: pond, rocks, planter', pond(-20, -18, 70, 36, 'kit', { ducks: 2 }) + rocks(40, 0) + planter(44, -30), 160, 90),
      cell('props.js: lamp, bench, bin', lamp(-44, 0) + bench(0, 0) + bin(42, 0), 160, 90),
      cell('props.js: bike, bike rack', bike(-44, 0) + bikeRack(22, 0), 160, 80),
      cell('props.js: crate, crates, bollard, rope', crate(-52, 0, 'STAR') + crates(-10, 0) + bollard(28, 0) + ropeCoil(50, 0), 160, 90),
      cell('props.js: big crate', bigCrate(0, 0, 'STAR'), 160, 90),
      cell('props.js: cart, table, laptop', cart(-34, 0) + table(32, 0, { on: laptop(0, -14.5) }), 160, 100),
      cell('props.js: flag, balloons, board, bunting', flag(-54, 0) + balloons(-22, 0) + board(22, 0, 34, 26) + bunting(-60, -70, 60, -70), 160, 110),
      cell('buildings.js: house', house(0, 0, 'kit-house'), 180, 140),
      cell('buildings.js: shop', shop(0, 0, 'kit-shop', { all: true }), 180, 140),
      cell('buildings.js: tower', tower(0, 0, 'kit-tower'), 180, 200),
      cell('buildings.js: block', block(0, 0, 'kit-block', { sign: 'MSc' }), 180, 170),
      cell('buildings.js: stall', stall(0, 0, 'kit-stall'), 160, 110),
      cell('sea.js: ferry', ferry(0, 0), 160, 100, 'sea'),
      cell('sea.js: sailing boat', sailboat(0, 0), 160, 100, 'sea'),
      cell('sea.js: rowing boat, tug', rowboat(-36, 0, person(-9, -3, 'r1', { pose: 'stand' }) + person(12, -3, 'r2', { pose: 'stand' })) + tug(36, 0), 160, 90, 'sea'),
      cell('sea.js: buoys, waves', buoy(-30, 0) + buoy(0, 0, T.moon) + wave(22, -4) + wave(34, 8), 160, 70, 'sea'),
      cell('sky.js: cloud 1', cloud(0, -30, 1), 180, 110, 'sea'),
      cell('sky.js: cloud 2', cloud(0, -30, 2), 180, 110, 'sea'),
      cell('sky.js: cloud 3', cloud(0, -30, 3), 220, 110, 'sea'),
      cell('sky.js: birds, gull, paper plane', birds(-50, -30, 4) + gull(14, -30) + paperPlane(50, -26), 180, 90, 'sea'),
      cell('sky.js: balloon, satellite', balloon(-36, -6) + satellite(40, -36), 180, 120, 'sea'),
      { name: 'sky.js: blimp', on: 'sea', w: 480, h: 111, body: `<g transform="translate(90 51)">${blimp(0, 0, ui.blimp)}</g>` },
    ],
  }),
};
