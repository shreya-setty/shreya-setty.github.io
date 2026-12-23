// The sprites for the sea and sky, each drawn once (DESIGN.md section 7).
// Where they go and how they move is in src/data/sea.js.
import { T } from '../data/tokens.js';
import { ui } from '../data/content.js';
import { buoy, ferry, rowboat, sailboat, tug, wave } from './sea.js';
import { balloon, birds, blimp, cloud, gull, paperPlane, satellite } from './sky.js';
import { letterWidth } from './letters.js';
import { person } from './people.js';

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
  ];
}
