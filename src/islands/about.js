// About Me island (DESIGN.md 6.8): the espresso machine in the north, with Café Corner
// around it, the Record Shop west, Reading Nook and Cinema east, Garage and Pool
// south-west, the Model Workshop south and the Physics and Travel Dock south-east.
import { T } from '../data/tokens.js';
import { Island } from '../art/island.js';
import { person } from '../art/people.js';
import { bush, planter, tree } from '../art/nature.js';
import { bench, crates, lamp } from '../art/props.js';
import {
  bigBike, bikeLane, bob, bookTower, cafeTable, caseTable, cat, chalkboard, cinema, cradleBall,
  cradleFrame, cup, cyclist, deckchair, disc, dog, donut, donutStand, espressoMachine, floor,
  georgianDoor, headphones, hill, kitBox, library, pasta, pendulumFrame, pizza, pizzaBoxes,
  pizzaOven, pool, popcornCart, post, pourStream, recordCrate, recordShop, runner, seats, sleeve,
  souvenirShelf, steam, stringLights, suitcase, swimmer, tail, workbench, workshop,
} from '../art/about.js';

export function about(meta) {
  const i = new Island(meta);
  // A fuller coast than the default: still wobbly, but with room in the four corners
  // for this crowded island.
  i.k = i.k.map((k, n) => Math.min(1.04, Math.max(0.96, k)) * (1 + 0.14 * Math.sin((n / i.k.length) * Math.PI * 4) ** 2));
  const put = (kind, svg, x, y, fw, fh, o) => i.add(kind, svg, x, y, fw, fh, o);
  const who = (x, y, id, o) => put('person', person(x, y, id, o), x, y, 22, 12);

  // District floors, each in its own pair of accents.
  i.ground(floor(0, -36, 420, 108, T.sand, T.projects), [-210, -90, 420, 108]);
  i.ground(floor(-318, -30, 246, 126, T.leadership, T.leadershipSide));
  i.ground(floor(318, -24, 252, 150, T.sea, T.night3, { tile: 36 }));
  i.ground(floor(3, 198, 240, 138, T.education, T.educationSide, { tile: 30 }));
  i.ground(floor(309, 162, 246, 156, T.wood, T.wood, { boards: true, tile: 18, r: 9 }));
  i.ground(floor(-285, 153, 270, 162, T.grass, T.grassDark, { tile: 36, r: 36 }));

  // Bike lane along the south of the café, then paths to the districts.
  i.ground(bikeLane([[-435, 69], [-210, 63], [-60, 72], [96, 63], [240, 75], [420, 57]]));
  i.road([[-3, -36], [0, 60], [-3, 132]]);
  i.road([[-204, -30], [-204, 63], [-126, 144], [-117, 270]]);
  i.road([[195, -36], [210, 69], [150, 150], [132, 246]]);
  [[-420, 69], [-90, 72], [120, 63], [390, 60]].forEach(([x, y]) => i.reserve(x - 24, y - 15, 48, 30));
  for (let x = -432; x < 432; x += 48) i.reserve(x, 51, 48, 33);

  // ---- Café Corner ----
  put('espresso machine', espressoMachine(0, -93), 0, -93, 270, 60);
  i.mover('espresso-pour', pourStream(), 0, -171, [-15, 0, 30, 18], { pivot: [0, 0], cls: 'pour' });
  i.mover('steam-1', steam(2), -63, -330, [-12, -24, 24, 24], { pivot: [0, 0], cls: 'steam', n: 1 });
  i.mover('steam-2', steam(2), 60, -333, [-12, -24, 24, 24], { pivot: [0, 0], cls: 'steam late', n: 1 });
  i.mover('steam-3', steam(1), -15, -177, [-6, -18, 12, 18], { pivot: [0, 0], cls: 'steam', n: 1 });
  i.mover('steam-4', steam(1), 18, -177, [-6, -18, 12, 18], { pivot: [0, 0], cls: 'steam late', n: 1 });
  put('pizza oven', pizzaOven(-195, -93), -195, -93, 126, 40);
  put('pizza', pizza(-189, -45), -189, -45, 96, 30);
  put('pizza boxes', pizzaBoxes(-225, -189), -225, -189, 54, 24);
  put('donut stand', donutStand(210, -96), 210, -96, 132, 40);
  put('pasta', pasta(-120, -39), -120, -39, 84, 24);
  put('cafe table', cafeTable(-48, -33, { parasol: T.experience }), -48, -33, 72, 20);
  put('cafe table', cafeTable(54, -27, { parasol: T.projects }), 54, -27, 72, 20);
  put('cafe table', cafeTable(126, -51, { cup: T.education }), 126, -51, 72, 20);
  put('cafe table', cafeTable(69, 30, { cup: T.leadership }), 69, 30, 72, 20);
  put('cafe table', cafeTable(-78, 30, { parasol: T.leadership }), -78, 30, 72, 20);
  who(-12, -30, 'cafe-1', { pose: 'sit' });
  who(93, -24, 'cafe-2', { pose: 'sit' });
  who(33, 33, 'cafe-3', { pose: 'sit' });
  who(-153, -12, 'chef', { pose: 'carry', top: T.moon, hair: T.moon, holding: T.projects });
  who(162, -48, 'donut-1', { pose: 'point' });
  who(246, -60, 'donut-2', { pose: 'cheer' });
  put('donut tray', donut(123, -3, 15) + donut(147, 9, 15, T.lamp) + donut(156, -9, 15, T.experience), 141, 9, 66, 24);
  put('string lights', stringLights(-147, -195, -126, -174) + stringLights(-249, -168, -126, -174) + stringLights(123, -186, 267, -180), 0, -90, 0, 0);
  put('post', post(-249, -90, 81), -249, -90, 10, 8);
  put('post', post(270, -93, 87), 270, -93, 10, 8);
  put('tree', tree(-150, -222, 1), -150, -222, 30, 14);
  put('tree', tree(-186, -240, 2), -186, -240, 30, 14);
  put('tree', tree(156, -219, 3), 156, -219, 36, 14);
  put('tree', tree(195, -237, 2), 195, -237, 30, 14);
  put('planter', planter(-141, -96, { flower: T.experience }), -141, -96, 24, 10);
  put('planter', planter(141, -99, { flower: T.leadership }), 141, -99, 24, 10);

  // ---- Record Shop ----
  put('record shop', recordShop(-330, -63), -330, -63, 174, 40);
  i.mover('turntable', disc(), -357, -114, [-21, -21, 42, 42], { pivot: [0, 0], cls: 'spin', n: 1 });
  put('record crate', recordCrate(-393, -27, 'ra'), -393, -27, 54, 20);
  put('record crate', recordCrate(-336, -18, 'rb'), -336, -18, 54, 20);
  put('record crate', recordCrate(-366, 12, 'rc'), -366, 12, 54, 20);
  put('record sleeve', sleeve(-276, 18), -276, 18, 90, 24);
  put('headphones', headphones(-438, -27), -438, -27, 48, 14);
  who(-306, -9, 'digger', { pose: 'read', top: T.lamp, holding: T.experience });
  who(-423, 18, 'listener', { pose: 'wave' });
  put('planter', planter(-420, -51, { flower: T.lamp }), -420, -51, 24, 10);
  put('tree', tree(-372, -189, 3), -372, -189, 36, 14);
  put('tree', tree(-297, -213, 1), -297, -213, 30, 14);
  put('bench', bench(-228, 24), -228, 24, 34, 16);

  // ---- Reading Nook and Cinema ----
  put('library hut', library(285, -147), 285, -147, 132, 36);
  put('book tower', bookTower(384, -126), 384, -126, 45, 18);
  put('cinema screen', cinema(348, -3), 348, -3, 174, 24);
  put('cinema seats', seats(342, 27, 'row-a', 4), 342, 27, 126, 18);
  put('cinema seats', seats(354, 48, 'row-b', 4), 354, 48, 126, 18);
  put('popcorn cart', popcornCart(429, 36), 429, 36, 60, 20);
  put('bench', bench(228, -51), 228, -51, 34, 16);
  who(228, -48, 'reader', { pose: 'read', top: T.moon, holding: T.experience });
  put('case table', caseTable(246, 9), 246, 9, 96, 24);
  who(195, 18, 'sleuth', { pose: 'point', top: T.moonSide, hair: T.wood });
  put('lamp', lamp(228, -102), 228, -102, 14, 10);
  put('tree', tree(318, -225, 2), 318, -225, 30, 14);
  put('tree', tree(384, -174, 1), 384, -174, 30, 14);

  // ---- Garage and Pool ----
  i.ground(pool(-285, 192, 180, 90), [-390, 132, 210, 120]);
  i.mover('swimmer', swimmer(), -306, 192, [-21, -9, 42, 18], { pivot: [0, 0], cls: 'lengths', n: 1 });
  put('deckchair', deckchair(-156, 222), -156, 222, 72, 20);
  put('hill', hill(-378, 105), -378, 105, 180, 36);
  i.mover('cyclist', cyclist(), -375, 72, [-18, -33, 36, 33], { pivot: [0, 0], cls: 'ride', n: 1 });
  put('bike', bigBike(-225, 117), -225, 117, 120, 20);
  who(-333, 135, 'pool-1', { pose: 'wave', top: T.education });
  who(-231, 276, 'pool-2', { pose: 'stand', top: T.experience });
  put('pool ball', g2(-330, 273), -330, 273, 24, 12);
  put('towel bench', bench(-285, 270, { fill: T.education }), -285, 270, 34, 16);
  put('planter', planter(-375, 261), -375, 261, 24, 10);
  put('lamp', lamp(-174, 270), -174, 270, 14, 10);

  // ---- Model Workshop ----
  put('model shed', workshop(-3, 153), -3, 153, 186, 30);
  put('workbench', workbench(-6, 237), -6, 237, 180, 45);
  put('kit box', kitBox(63, 291), 63, 291, 72, 20);
  put('runner', runner(-81, 267), -81, 267, 54, 18);
  put('runner', runner(-21, 303, T.about), -21, 303, 54, 18);
  put('runner', runner(105, 219, T.skills), 105, 219, 54, 18);
  who(27, 276, 'builder', { pose: 'carry', top: T.experience, holding: T.about });
  who(-99, 171, 'painter', { pose: 'point', top: T.education });

  // ---- Physics and Travel Dock ----
  put('newton cradle', cradleFrame(213, 144), 213, 144, 144, 36);
  i.mover('cradle-left', cradleBall(), 213 - 36, 24, [-12, 0, 24, 72], { pivot: [0, 0], cls: 'cradle left', n: 1 });
  i.mover('cradle-right', cradleBall(), 213 + 36, 24, [-12, 0, 24, 72], { pivot: [0, 0], cls: 'cradle right', n: 1 });
  put('chalkboard', chalkboard(333, 120), 333, 120, 108, 20);
  put('pendulum', pendulumFrame(429, 120), 429, 120, 72, 20);
  i.mover('pendulum-bob', bob(), 429, 21, [-12, 0, 24, 78], { pivot: [0, 0], cls: 'sway', n: 1 });
  put('souvenir shelf', souvenirShelf(219, 291), 219, 291, 234, 36);
  put('georgian door', georgianDoor(393, 264), 393, 264, 108, 30);
  put('suitcase', suitcase(141, 204), 141, 204, 72, 20);
  who(288, 162, 'physicist', { pose: 'point', top: T.moon });
  who(120, 306, 'traveller', { pose: 'wave', top: T.lamp });
  who(339, 195, 'tourist', { pose: 'carry', top: T.about, holding: T.experience });
  put('crates', crates(375, 285), 375, 285, 40, 28);
  put('lamp', lamp(366, 201), 366, 201, 14, 10);

  // Cats asleep in the sun (their tails flick), and a dog.
  // The first one is up on the record shop roof, so it sorts in front of the shop.
  [[-264, -168, T.moon, 200], [-72, 108, T.projects, 0], [138, 36, T.moonSide, 0]].forEach(([cx, cy, c, z], k) => {
    put('cat', cat(cx, cy, c), cx, cy, 42, 18, { z });
    i.mover(`cat-tail-${k + 1}`, tail(c), cx + 18, cy - 6, [-3, -24, 24, 30], { pivot: [0, 0], cls: 'tail', n: 0 });
  });
  put('dog', dog(63, 99), 63, 99, 36, 14);
  who(33, 99, 'walker', { pose: 'walk' });
  who(-168, 75, 'stroller-1', { pose: 'walk' });
  who(156, 84, 'stroller-2', { pose: 'walk' });
  who(-39, 105, 'stroller-3', { pose: 'wave' });
  put('string lights', stringLights(-135, 93, -12, 93) + stringLights(84, 93, 180, 93), 0, 100, 0, 0);
  [-135, -12, 84, 180].forEach((x) => put('post', post(x, 120, 27), x, 120, 10, 8));

  // Fill every remaining gap with small things from this island's own list.
  i.fill([
    ['tree', 4, (x, y, id) => tree(x, y, 1 + (id.length + Math.round(x)) % 3), 18],
    ['bush', 3, (x, y, id) => bush(x, y, 2, { flower: [T.leadership, T.lamp, T.experience, T.moon][id.length % 4 === 0 ? 0 : Math.abs(Math.round(x)) % 4] }), 16],
    ['person', 4, (x, y, id) => person(x, y, id), 12],
    ['cafe table', 1.5, (x, y, id) => cafeTable(x, y, { parasol: [T.experience, T.projects, T.education, T.leadership][Math.abs(Math.round(x + y)) % 4] }), 32],
    ['planter', 2, (x, y) => planter(x, y, { flower: T.leadership }), 14],
    ['lamp', 1, (x, y) => lamp(x, y), 9],
    ['cup stand', 0.5, (x, y) => cup(x, y), 12],
  ], { step: 39 });

  i.label('Café Corner', -171, -390);
  i.label('Record Shop', -333, -126);
  i.label('Reading Nook and Cinema', 330, -402);
  i.label('Garage and Pool', -285, 300);
  i.label('Model Workshop', -3, 387);
  i.label('Physics and Travel Dock', 291, 318);

  i.pin('espresso', 0, -357, espressoMachine(0, 0), 312, 264);
  i.pin('pizza-oven', -195, -219, pizzaOven(0, 0), 144, 129);
  i.pin('donut-stand', 210, -288, donutStand(0, 0), 168, 198);
  i.pin('record-shop', -330, -213, recordShop(0, 0) + g3(-27, -51, disc()), 192, 156);
  i.pin('reading-nook', 285, -282, library(-24, 0) + bookTower(66, 0), 192, 132);
  i.pin('cinema-screen', 348, -159, cinema(0, 0), 192, 180);
  i.pin('bike', -225, 36, bigBike(0, 0), 144, 90);
  i.pin('pool', -285, 123, pool(0, -66, 198, 90) + g3(-21, -66, swimmer()), 240, 135);
  i.pin('model-workbench', -6, 135, workbench(0, 0), 192, 132);
  i.pin('newtons-cradle', 213, 12, cradleFrame(0, 0) + g3(-36, -120, cradleBall()) + g3(36, -120, cradleBall()), 168, 135);
  i.pin('souvenir-shelf', 219, 159, souvenirShelf(0, 0), 264, 135);
  i.pin('georgian-door', 393, 108, georgianDoor(0, 0), 132, 156);
  return i.render();
}

/** A striped beach ball by the pool. */
function g2(x, y) {
  return `<circle cx="${x}" cy="${y - 12}" r="12" fill="${T.moon}"/><path d="M${x} ${y - 24}Q${x - 15} ${y - 12} ${x} ${y}Q${x + 15} ${y - 12} ${x} ${y - 24}Z" fill="${T.experience}"/>`;
}

/** Place a moving part inside a panel picture. */
function g3(x, y, svg) {
  return `<g transform="translate(${x} ${y})">${svg}</g>`;
}
