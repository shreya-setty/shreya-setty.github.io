// Contact island (DESIGN.md 6.9): the tall lighthouse, the post office with its red postbox,
// the resume kiosk, and the mail boat being loaded at the jetty.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, planter, rocks, tree } from '../art/nature.js';
import { bench, bike, bollard, crates, lamp, ropeCoil } from '../art/props.js';
import { hut } from '../art/buildings.js';
import { beam } from '../art/projects.js';
import {
  boulders, carrierPigeon, envelope, flagPole, flyingGull, greatLighthouse, gull, jetty, kiosk,
  LAMP_HEIGHT, mailBoat, mailSack, parcels, paving, postbox, postOffice, tidePool,
} from '../art/contact.js';

export function contact(meta) {
  const i = new Island(meta);
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);
  const folk = (kind, x, y, id, o) => put(kind, person(x, y, id, o), x, y, 22, 12);

  // Ground: a paved yard, paths to the jetty and lighthouse, the jetty and a tide pool.
  i.ground(paving(-33, 54, 210, 78));
  i.road([[-60, 60], [-78, 105], [-78, 150]]);
  i.road([[-60, 60], [39, 33], [90, -3]]);
  i.road([[39, 33], [96, 93], [132, 93]]);
  i.ground(tidePool(12, -63, 72, 45), [-27, -87, 78, 48]);

  // The jetty runs out past the coast, so it stands rather than lies on the clipped ground.
  put('jetty', jetty(-72, 126, 66, 111), -72, 126, 66, 48);

  // The lighthouse, the landmark, with its sweeping beam.
  put('lighthouse', greatLighthouse(87, -6), 87, -6, 108, 45);
  i.mover('beam', beam(540, 84), 87, -6 - LAMP_HEIGHT, [0, -84, 540, 168], { pivot: [0, 0], cls: 'sweep', n: 0 });

  // The post office, the postbox outside it, and someone posting a letter.
  put('post office', postOffice(-81, 9), -81, 9, 156, 48);
  put('postbox', postbox(-6, 57), -6, 57, 30, 15);
  put('person posting', person(-36, 60, 'poster', { pose: 'point', top: T.education }).concat(envelope(-21, 45)), -36, 60, 30, 12);
  put('flag pole', flagPole(-177, 0), -177, 0, 24, 12);
  put('parcels', parcels(-144, 39), -144, 39, 48, 20);
  put('mail sack', mailSack(-111, 45), -111, 45, 26, 12);
  put('bike', bike(-156, 66, { fill: T.experience }), -156, 66, 36, 12);
  folk('postie', -99, 75, 'postie', { pose: 'carry', top: T.experience });

  // The resume kiosk.
  put('resume kiosk', kiosk(108, 111), 108, 111, 90, 30);
  folk('reader', 48, 108, 'reader', { pose: 'read', top: T.about });

  // The jetty: the mail boat alongside, being loaded with letters.
  i.mover('mail-boat', mailBoat(), -165, 213, [-60, -72, 120, 96], { pivot: [0, 0], cls: 'bob', n: 1 });
  folk('loader', -90, 210, 'loader-1', { pose: 'carry', top: T.lamp });
  folk('loader', -72, 168, 'loader-2', { pose: 'carry', top: T.education });
  put('mail sack', mailSack(-57, 219), -57, 219, 26, 12);
  put('parcels', parcels(-18, 135), -18, 135, 48, 16);
  put('bollard', bollard(-99, 234), -99, 234, 12, 9);
  put('bollard', bollard(-45, 234), -45, 234, 12, 9);
  put('rope coil', ropeCoil(-93, 162), -93, 162, 18, 9);
  put('seagull', gull(-45, 204), -45, 204, 24, 9, { z: 30 });
  put('crates', crates(24, 141), 24, 141, 36, 20);

  // The keeper's cottage beside the lighthouse.
  put('keeper cottage', hut(162, -12, 'keeper', { roof: T.sea, wall: T.moon }), 162, -12, 66, 24);

  // Benches, lamps, gulls and rocks.
  put('bench', bench(15, 93), 15, 93, 32, 12);
  put('bench', bench(150, 75), 150, 75, 32, 12);
  folk('sitter', 147, 72, 'sitter', { pose: 'sit' });
  put('lamp', lamp(33, 60), 33, 60, 15, 9);
  put('lamp', lamp(-120, 105), -120, 105, 15, 9);
  put('lamp', lamp(174, 96), 174, 96, 15, 9);
  put('boulders', boulders(147, -51), 147, -51, 60, 21);
  put('boulders', boulders(27, -126), 27, -126, 60, 21);
  put('tree', tree(-12, -120, 2), -12, -120, 26, 12);
  put('parcels', parcels(180, 75), 180, 75, 48, 16);
  put('rope coil', ropeCoil(183, 30), 183, 30, 18, 9);
  put('mail sack', mailSack(45, -9), 45, -9, 26, 12);
  put('boulders', boulders(54, 156), 54, 156, 60, 21);
  put('boulders', boulders(-171, -54), -171, -54, 60, 21);
  put('seagull', gull(147, -69), 147, -69, 0, 0);
  put('seagull', gull(-180, -72), -180, -72, 0, 0);
  put('seagull', gull(66, 141), 66, 141, 0, 0, { z: 30 });
  put('flying gull', flyingGull(-162, -156), -162, -156, 0, 0);
  put('flying gull', flyingGull(174, -135), 174, -135, 0, 0);
  put('flying gull', flyingGull(-117, -183), -117, -183, 0, 0);

  // The carrier pigeon flies a loop over the post office.
  i.mover('pigeon', carrierPigeon(), -45, -150, [-24, -27, 48, 45], { pivot: [0, 0], cls: 'loop', n: 1 });

  [[-141, 102, 2], [-171, 33, 1], [180, 45, 2], [-36, -105, 1], [111, 147, 1]]
    .forEach(([x, y, k]) => put('tree', tree(x, y, k), x, y, 26, 12));
  put('bench', bench(-135, 132), -135, 132, 32, 12);
  folk('person', 165, 123, 'walker', { pose: 'walk' });

  i.fill([
    ['bush', 3, (x, y) => bush(x, y, 1 + (Math.abs(Math.round(y)) % 2), { flower: T.lamp }), 14],
    ['tree', 3, (x, y) => tree(x, y, 2), 13],
    ['rocks', 2, (x, y) => rocks(x, y), 14],
    ['person', 1, (x, y, id) => person(x, y, id), 12],
    ['planter', 1, (x, y) => planter(x, y, { flower: T.experience }), 13],
    ['crates', 1, (x, y) => crates(x, y), 15],
    ['lamp', 0.5, (x, y) => lamp(x, y), 9],
  ], { step: 24 });

  // Pins sit just above the postbox, the kiosk and the lighthouse.
  i.pin('postbox', -6, 0, postbox(0, 0), 72, 72);
  i.pin('resume-kiosk', 108, 9, kiosk(0, 0), 120, 105);
  i.pin('contact-lighthouse', 87, -297, greatLighthouse(0, 0), 168, 300);
  return i.render();
}
