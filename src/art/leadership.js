// Drawings that belong only to the Leadership island (DESIGN.md 6.7). Origin: base centre.
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, sign, tint } from './draw.js';
import { windows } from './buildings.js';

/** x positions of the five stage lamps; the lit lenses are separate blinking parts. */
export const STAGE_LAMPS = [-84, -42, 0, 42, 84];
export const STAGE_LAMP_Y = -156;

/** The open-air stage: wooden deck, sea-blue back wall, curtains, light truss and an empty mic stand. */
export function stage(x, y) {
  let truss = '';
  for (let xx = -108; xx < 108; xx += 24) truss += path(`M${xx} -180L${xx + 12} -168L${xx + 24} -180`, 'none');
  const speaker = (sx) => rect(sx - 15, -81, 30, 51, T.night3) + circ(sx, -66, 6, T.moonSide) + circ(sx, -45, 9, T.moonSide) + circ(sx, -45, 3, T.ink, { sw: 0 });
  return g(x, y, [
    shadow(15, 3, 132, 12),
    // back wall with a big star and two strips of boards
    rect(-102, -171, 204, 123, T.sea),
    path('M-102 -141L102 -141M-102 -84L102 -84', 'none', { stroke: T.seaDot }),
    path('M-66 -123Q0 -93 66 -123', 'none'),
    [-48, -24, 0, 24, 48].map((fx, k) => { const fy = fx === 0 ? -108 : Math.abs(fx) === 24 ? -111 : -117; return poly([[fx - 9, fy], [fx + 9, fy], [fx, fy + 21]], [T.lamp, T.grass, T.moon][k % 3]); }).join(''),
    // curtains
    path('M-102 -168L-63 -168Q-69 -105 -93 -84Q-84 -63 -87 -48L-102 -48Z', T.leadershipSide),
    path('M102 -168L63 -168Q69 -105 93 -84Q84 -63 87 -48L102 -48Z', T.leadershipSide),
    path('M-87 -165Q-87 -120 -96 -90M87 -165Q87 -120 96 -90', 'none'),
    // deck: top boards and the front face
    poly([[-108, -51], [108, -51], [123, -24], [-123, -24]], tint(T.wood, 0.25)),
    path('M-72 -51L-81 -24M-36 -51L-39 -24M0 -51L0 -24M36 -51L39 -24M72 -51L81 -24', 'none', { op: 0.45 }),
    rect(-123, -24, 246, 24, T.wood),
    [-90, -54, -18, 18, 54, 90].map((lx) => rect(lx - 6, -15, 12, 6, T.lamp, { sw: 0 })).join(''),
    // steps
    rect(-24, -12, 48, 12, T.moonSide), line(-24, -6, 24, -6),
    speaker(-93), speaker(93),
    // the empty microphone stand
    oval(0, -33, 18, 6, T.moonSide),
    rect(-3, -90, 6, 57, T.moon), path('M0 -90L12 -99', 'none', { sw: 6 }), oval(15, -102, 9, 9, T.moon), rect(12, -105, 3, 3, T.ink, { sw: 0 }), rect(18, -99, 3, 3, T.ink, { sw: 0 }),
    // posts, truss and lamp housings
    rect(-114, -180, 9, 156, T.moonSide), rect(105, -180, 9, 156, T.moonSide),
    rect(-117, -183, 234, 18, T.night3), truss,
    STAGE_LAMPS.map((lx) => poly([[lx - 6, -165], [lx + 6, -165], [lx + 12, -150], [lx - 12, -150]], T.ink)).join(''),
    sign(0, -183, 'AIKYA', { scale: 2, fill: T.lamp }),
  ]);
}

/** One stage lamp lens with a short flat wedge of light. Origin: the lens. */
export const stageLens = () =>
  poly([[-9, 6], [9, 6], [18, 36], [-18, 36]], T.lamp, { sw: 0, op: 0.28 }) + oval(0, 6, 9, 5, T.lamp);

/** The robotics garage: open roll-up door, tools on a pegboard, gear and antenna on the roof. */
export function garage(x, y) {
  const w = 162;
  const h = 84;
  return g(x, y, [
    shadow(14, 3, w / 2 + 10, 9),
    poly([[81, -h], [93, -h - 6], [93, -6], [81, 0]], shade(T.education, 0.35)),
    rect(-81, -h, w, h, T.education),
    // gabled roof
    poly([[-90, -h], [-60, -h - 48], [72, -h - 48], [96, -h - 3], [90, -h]], T.grassDark),
    path(`M-72 ${-h - 30}L84 ${-h - 30}M-81 ${-h - 15}L87 ${-h - 15}`, 'none', { op: 0.45 }),
    // antenna and a solar panel
    line(54, -h - 48, 54, -h - 75), circ(54, -h - 75, 5, T.lamp),
    rect(-48, -h - 42, 45, 24, T.sea), path(`M-33 ${-h - 42}L-33 ${-h - 18}M-18 ${-h - 42}L-18 ${-h - 18}`, 'none', { stroke: T.seaDot }),
    // gear badge
    circ(30, -h - 24, 15, T.moon), path(`M30 ${-h - 45}L30 ${-h - 3}M9 ${-h - 24}L51 ${-h - 24}M15 ${-h - 39}L45 ${-h - 9}M45 ${-h - 39}L15 ${-h - 9}`, 'none', { sw: 6, stroke: T.moon }), circ(30, -h - 24, 6, T.ink, { sw: 0 }),
    // open door with shelves and tools inside
    rect(-69, -57, 99, 57, T.night),
    rect(-69, -63, 99, 12, T.moonSide), path('M-69 -57L30 -57', 'none'),
    rect(-60, -42, 30, 6, T.wood), rect(-57, -51, 9, 9, T.skills), rect(-42, -48, 9, 6, T.experience),
    rect(-18, -48, 39, 27, T.wood),
    path('M-12 -42L-12 -27M-3 -42L3 -30M12 -42L12 -27M9 -42L15 -42', 'none', { sw: 3, stroke: T.moon }),
    windows('garage', 42, -54, 2, 2, { w: 12, h: 12, gx: 6, gy: 6 }),
    sign(-3, -63, 'ROBOTICS CLUB'),
  ]);
}

/** A long work table; the two robots on it are separate rolling parts. */
export const robotTable = (x, y) =>
  g(x, y, [
    oval(3, 1, 66, 7, T.shadow, { sw: 0 }),
    path('M-54 -18L-54 0M54 -18L54 0', 'none', { sw: 6 }),
    rect(-66, -33, 132, 12, tint(T.wood, 0.3)),
    rect(-66, -21, 132, 6, T.wood),
    path('M-48 -6L48 -6', 'none'),
  ]);

/** A small wheeled robot with one lamp eye. */
export const robot = (body = T.moon) =>
  [
    line(0, -30, 0, -39), circ(0, -39, 3, T.lamp),
    rect(-15, -30, 30, 21, body, { r: 3 }),
    rect(-9, -24, 6, 6, T.ink, { sw: 0 }), rect(3, -24, 6, 6, T.ink, { sw: 0 }), rect(-9, -24, 3, 3, T.lamp, { sw: 0 }), rect(3, -24, 3, 3, T.lamp, { sw: 0 }),
    circ(-12, -6, 6, T.night3), circ(12, -6, 6, T.night3), circ(-12, -6, 2, T.moon, { sw: 0 }), circ(12, -6, 2, T.moon, { sw: 0 }),
  ].join('');

/** A soldering station: bench, iron in its stand, solder spool, circuit board and arm lamp. */
export const solderStation = (x, y) =>
  g(x, y, [
    oval(3, 1, 36, 5, T.shadow, { sw: 0 }),
    path('M-27 -18L-27 0M27 -18L27 0', 'none'),
    rect(-36, -24, 72, 9, T.wood),
    rect(-27, -33, 27, 9, T.grassDark), rect(-21, -30, 6, 3, T.lamp, { sw: 0 }), rect(-9, -30, 3, 3, T.moon, { sw: 0 }),
    circ(12, -30, 6, T.moon), circ(12, -30, 2, T.ink, { sw: 0 }),
    path('M24 -24L30 -42M24 -36L33 -30', 'none', { sw: 3 }), circ(30, -44, 3, T.experience),
    path('M-33 -24L-33 -54L-18 -60', 'none'), poly([[-24, -63], [-9, -60], [-12, -51], [-24, -57]], T.lamp),
  ]);

/** The teaching tent: striped peaked roof on poles with a soft back wall. */
export function tent(x, y) {
  const stripes = [];
  for (let i = 0; i < 8; i += 1) {
    const x0 = -96 + i * 24;
    stripes.push(poly([[x0, -72], [x0 + 24, -72], [(x0 + 24) * 0.14, -123], [x0 * 0.14, -123]], i % 2 ? T.moon : T.sea));
  }
  let scallops = '';
  for (let i = 0; i < 8; i += 1) scallops += path(`M${-96 + i * 24} -72Q${-72 + i * 24} -66 ${-72 + i * 24} -72Z`, i % 2 ? T.moon : T.sea);
  return g(x, y, [
    shadow(12, 0, 96, 12),
    rect(-87, -72, 174, 72, shade(T.moon, 0.35)),
    path('M-60 -72L-60 -12M60 -72L60 -12', 'none', { op: 0.4 }),
    rect(-93, -72, 6, 84, T.wood), rect(87, -72, 6, 84, T.wood),
    stripes.join(''), scallops,
    line(0, -123, 0, -141), path('M0 -141L24 -135L0 -129Z', T.lamp),
  ]);
}

/** A whiteboard on legs showing a simple circuit: battery, wire, resistor and a lit bulb. */
export const whiteboard = (x, y) =>
  g(x, y, [
    path('M-30 -9L-33 0M30 -9L33 0', 'none'),
    rect(-39, -57, 78, 48, T.moon),
    path('M-27 -27L-27 -45L-9 -45L-6 -51L0 -39L6 -51L12 -39L15 -45L27 -45L27 -36M27 -27L27 -18L-27 -18L-27 -21', 'none'),
    path('M-33 -27L-21 -27M-30 -21L-24 -21', 'none'),
    circ(27, -30, 6, T.lamp),
  ]);

/** The teacher's pointer stick. Origin: the hand; it reaches left to the board. */
export const pointer = () => path('M0 0L-30 -12', 'none', { sw: 6 }) + path('M0 0L-30 -12', 'none', { sw: 3, stroke: T.moon }) + circ(-30, -12, 3, T.experience, { sw: 0 });

/** A child-sized learner sitting on a small stool, seen from behind. */
export const learner = (x, y, top, skin, hair) =>
  pix(x, y, ['.KKK.', 'KHHHK', 'KHHHK', 'KSHSK', 'KCCCK', 'KCCCK', 'KKKKK', 'KWWWK', 'K...K'], { K: T.ink, H: hair, S: skin, C: top, W: T.wood });

export const stool = (x, y) => pix(x, y, ['KKKKK', 'KWWWK', 'KKKKK', 'K...K', 'K...K'], { K: T.ink, W: T.wood });

/** The website office: a wide wall screen with a simple page layout, a door, a ramp and handrail. */
export function webOffice(x, y) {
  const w = 147;
  const h = 99;
  return g(x, y, [
    shadow(14, 3, 90, 9),
    poly([[72, -h], [84, -h - 6], [84, -6], [72, 0]], shade(T.moon, 0.35)),
    rect(-75, -h, w, h, T.moon),
    poly([[-81, -h], [-66, -h - 30], [81, -h - 30], [87, -h - 3], [78, -h]], T.sea),
    path(`M-72 ${-h - 15}L81 ${-h - 15}`, 'none', { op: 0.6 }),
    rect(36, -h - 45, 30, 18, T.moonSide), path(`M42 ${-h - 39}L60 ${-h - 39}`, 'none'),
    circ(-48, -h - 24, 9, T.grass), circ(-36, -h - 27, 9, T.grass), rect(-54, -h - 21, 27, 12, T.wood),
    // the screen: header bar, menu dots, picture block, text lines and a button
    rect(-66, -93, 87, 60, T.night2),
    rect(-60, -87, 75, 48, T.text, { sw: 0 }),
    rect(-60, -87, 75, 9, T.leadershipSide, { sw: 0 }),
    [-54, -45, -36].map((dx) => rect(dx, -84, 3, 3, T.lamp, { sw: 0 })).join(''),
    rect(-54, -72, 30, 21, T.education, { sw: 0 }), poly([[-54, -51], [-42, -66], [-33, -57], [-30, -60], [-24, -51]], T.grass, { sw: 0 }),
    path('M-18 -69L9 -69M-18 -60L9 -60M-18 -54L3 -54M-54 -45L-12 -45', 'none', { stroke: T.sea }),
    rect(-3, -48, 15, 6, T.lamp, { sw: 0 }),
    // door, level with the top of the ramp
    rect(33, -63, 30, 57, T.educationSide), circ(39, -33, 3, T.lamp, { sw: 0 }),
    sign(9, -h + 6, 'EMPATHWAY'),
    // landing, ramp and handrail
    rect(27, -6, 45, 6, T.moonSide),
    poly([[27, -6], [27, 6], [-60, 6]], tint(T.moonSide, 0.3)),
    path('M-57 -12L27 -24L69 -24M-57 -12L-57 6M-15 -18L-15 0M27 -24L27 -6M69 -24L69 -6', 'none', { sw: 6 }),
    path('M-57 -12L27 -24L69 -24', 'none', { stroke: T.lamp }),
  ]);
}

/** A table with two people and two laptops. */
export const meetingTable = (x, y, skinA, skinB) =>
  g(x, y, [
    oval(3, 1, 45, 6, T.shadow, { sw: 0 }),
    pix(-27, -12, ['..KKK..', '.KHHHK.', '.KSSSK.', 'KKCCCKK', 'KSCCCSK', 'KKCCCKK'], { K: T.ink, H: T.wood, S: skinA, C: T.grass }),
    pix(27, -12, ['..KKK..', '.KHHHK.', '.KSSSK.', 'KKCCCKK', 'KSCCCSK', 'KKCCCKK'], { K: T.ink, H: T.ink, S: skinB, C: T.lamp }),
    path('M-33 -9L-33 0M33 -9L33 0', 'none'),
    rect(-42, -18, 84, 9, T.wood),
    path('M-27 -18L-9 -18L-12 -30L-24 -30Z', T.education),
    path('M9 -18L27 -18L24 -30L12 -30Z', T.moon),
    rect(-3, -24, 6, 6, T.experience),
  ]);

/** The placement desk: a parasol, a table, two chairs and a stack of folders. */
export const placementDesk = (x, y) =>
  g(x, y, [
    oval(6, 3, 72, 9, T.shadow, { sw: 0 }),
    // parasol behind the desk
    rect(-3, -90, 6, 72, T.wood),
    path('M-54 -84Q-45 -117 0 -120Q45 -117 54 -84Z', T.grass),
    path('M0 -120Q-21 -111 -21 -84L21 -84Q21 -111 0 -120Z', T.moon),
    circ(0, -122, 3, T.lamp),
    // chairs
    [-57, 57].map((cx) => rect(cx - 12, -42, 24, 24, T.sea) + rect(cx - 15, -18, 30, 6, T.sea) + path(`M${cx - 12} -12L${cx - 12} 0M${cx + 12} -12L${cx + 12} 0`, 'none')).join(''),
    // table and folder stack
    path('M-33 -18L-33 0M33 -18L33 0', 'none', { sw: 6 }),
    rect(-42, -30, 84, 9, tint(T.wood, 0.3)), rect(-39, -21, 78, 9, T.wood),
    rect(9, -36, 24, 6, T.experience), rect(12, -42, 24, 6, T.education), rect(9, -48, 24, 6, T.lamp), rect(12, -54, 24, 6, T.moon),
    rect(-27, -36, 21, 6, T.moon),
    sign(-6, -3, 'PLACEMENT'),
  ]);

/** A fountain: stone ring, water, a middle bowl and drops. */
export const fountain = (x, y) =>
  g(x, y, [
    oval(6, 6, 45, 18, T.shadow, { sw: 0 }),
    oval(0, 0, 45, 18, T.moonSide),
    oval(0, -6, 45, 18, T.moon),
    oval(0, -6, 36, 12, T.sea),
    rect(-6, -33, 12, 27, T.moonSide),
    oval(0, -33, 18, 6, T.moon),
    path('M0 -36L0 -51M-3 -48Q-21 -48 -24 -12M3 -48Q21 -48 24 -12', 'none', { stroke: T.moon, dash: '6 6' }),
  ]);

/** A cloth banner of blank pennants strung between two poles. */
export function pennants(x, y, w) {
  const colours = [T.lamp, T.sea, T.grass, T.moon];
  let flags = '';
  const n = Math.floor(w / 30);
  for (let i = 0; i < n; i += 1) {
    const fx = -w / 2 + 6 + i * (w / n);
    const t = (i + 0.5) / n;
    const fy = -57 + Math.round((4 * t * (1 - t) * 12) / 3) * 3;
    flags += poly([[fx, fy], [fx + 21, fy], [fx + 12, fy + 27]], colours[i % 4]);
  }
  return g(x, y, [
    path(`M${-w / 2} -57Q0 -33 ${w / 2} -57`, 'none', { sw: 6 }),
    flags,
    rect(-w / 2 - 6, -66, 6, 66, T.wood), rect(w / 2, -66, 6, 66, T.wood),
    circ(-w / 2 - 3, -69, 5, T.lamp), circ(w / 2 + 3, -69, 5, T.lamp),
  ]);
}

/** A parts shelf with boxes and a spare wheel. */
export const partsShelf = (x, y) =>
  g(x, y, [
    oval(3, 1, 27, 5, T.shadow, { sw: 0 }),
    rect(-24, -51, 48, 51, T.wood),
    path('M-24 -33L24 -33M-24 -15L24 -15', 'none'),
    rect(-18, -45, 12, 12, T.skills), rect(3, -42, 15, 9, T.education),
    circ(-9, -24, 8, T.night3), circ(-9, -24, 3, T.moon, { sw: 0 }), rect(6, -27, 12, 12, T.experience),
    rect(-18, -12, 36, 9, T.moonSide),
  ]);
