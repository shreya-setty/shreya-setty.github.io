// Drawings that belong only to the Earlier Work isle (DESIGN.md 6.4). Origin: base centre.
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, sign, tint } from './draw.js';

/** The plinth the giant hand stands on, labelled "STREAMCONTROL". 48 wu tall. */
export const plinth = (x, y) =>
  g(x, y, [
    shadow(14, 3, 96, 11),
    rect(-93, -12, 186, 12, T.moonSide),
    rect(-84, -39, 168, 27, T.moon),
    poly([[84, -39], [93, -45], [93, -12], [84, -12]], shade(T.moon, 0.32)),
    rect(-90, -48, 180, 9, tint(T.moon, 0.2)),
    sign(0, -15, 'STREAMCONTROL', { fill: T.lamp }),
  ]);

/** The giant raised palm, a simple stone cartoon hand. Origin: the bottom of the wrist, where it waves from. */
export function hand() {
  const finger = (x, y, h) =>
    rect(x, y, 27, h, T.moon, { r: 13 }) +
    path(`M${x + 6} ${y + 33}L${x + 21} ${y + 33}M${x + 6} ${y + 57}L${x + 21} ${y + 57}`, 'none', { op: 0.45 });
  return [
    // wrist and cuff
    rect(-27, -36, 54, 36, T.moon), rect(12, -36, 15, 36, T.moonSide, { sw: 0 }),
    rect(-33, -12, 66, 12, T.experience),
    // thumb, then the four fingers
    path('M-36 -51Q-63 -63 -75 -96Q-78 -114 -63 -114Q-51 -114 -48 -99Q-42 -84 -27 -81Z', T.moon),
    finger(-48, -156, 84), finger(-21, -171, 99), finger(6, -165, 93), finger(33, -141, 75),
    // palm
    path('M-48 -96L60 -96Q63 -51 39 -36Q27 -27 0 -30Q-30 -30 -42 -48Q-51 -63 -48 -96Z', T.moon),
    rect(-46, -99, 105, 9, T.moon, { sw: 0 }),
    path('M45 -90Q51 -48 24 -36Q45 -36 54 -51Q60 -66 57 -93Z', T.moonSide, { sw: 0 }),
    path('M-33 -51Q-12 -54 -12 -87M-30 -75Q9 -66 39 -78', 'none', { op: 0.5 }),
  ].join('');
}

/** The big outdoor screen on two legs, with a play symbol and a control bar showing play and pause. */
export const screen = (x, y) =>
  g(x, y, [
    shadow(12, 3, 75, 9),
    rect(-51, -30, 12, 30, T.wood), rect(39, -30, 12, 30, T.wood),
    rect(-75, -135, 150, 108, T.night2),
    rect(-66, -126, 132, 72, T.sea),
    poly([[-15, -111], [21, -90], [-15, -69]], T.moon),
    // control bar: play, pause and a progress line
    poly([[-60, -48], [-48, -42], [-60, -36]], T.lamp, { sw: 0 }),
    rect(-39, -48, 3, 12, T.lamp, { sw: 0 }), rect(-33, -48, 3, 12, T.lamp, { sw: 0 }),
    rect(-21, -45, 81, 6, T.night3, { sw: 0 }), rect(-21, -45, 45, 6, T.experience, { sw: 0 }), circ(24, -42, 5, T.moon),
    circ(-66, -138, 6, T.lamp), circ(66, -138, 6, T.lamp),
  ]);

/** The pause picture that takes turns with the play symbol. Origin: the middle of the picture. */
export const pauseFace = () =>
  rect(-66, -36, 132, 72, T.sea) + rect(-18, -21, 12, 42, T.moon) + rect(6, -21, 12, 42, T.moon);

/** A speech-bubble shaped tower on a stone foot, with a framed picture and the sign "NEURALWORDS". */
export const speechTower = (x, y) =>
  g(x, y, [
    shadow(12, 3, 72, 10),
    rect(-54, -15, 108, 15, T.moonSide),
    // the bubble and its tail, which it stands on
    path('M-57 -183Q-78 -180 -78 -153L-78 -72Q-78 -48 -54 -48L-30 -48L-36 -12L12 -48L54 -48Q78 -48 78 -72L78 -153Q78 -180 54 -183Q0 -195 -57 -183Z', T.moon),
    path('M66 -177Q78 -171 78 -153L78 -72Q78 -48 54 -48L12 -48L3 -42L6 -57L51 -57Q66 -57 66 -75Z', T.moonSide, { sw: 0 }),
    // framed picture of a hill and a sun
    rect(-45, -165, 90, 72, T.wood),
    rect(-36, -156, 72, 54, T.education),
    circ(18, -141, 9, T.lamp),
    path('M-36 -102L-15 -135L3 -111L15 -123L36 -102Z', T.grass),
    sign(0, -66, 'NEURALWORDS'),
    windowSlit(-27), windowSlit(27),
  ]);

const windowSlit = (x) => rect(x - 6, -15, 12, 12, T.lamp);

/** Three wavy lines of sound. Origin: where they leave the tower; they travel up and right. */
export const soundLines = () =>
  [[0, 12], [15, 21], [30, 30]].map(([d, s]) => {
    const path3 = `M${d} ${-s}q12 ${s / 3} 0 ${(s * 2) / 3}t0 ${(s * 2) / 3}t0 ${(s * 2) / 3}`;
    return path(path3, 'none', { sw: 9 }) + path(path3, 'none', { sw: 3, stroke: T.lamp });
  }).join('');

/** A picnic blanket with a basket, fruit and a flask. Drawn on the ground. */
export const blanket = (x, y) =>
  g(x, y, [
    poly([[-69, -27], [63, -27], [75, 24], [-81, 24]], T.experience),
    path('M-42 -27L-48 24M-12 -27L-12 24M18 -27L24 24M45 -27L57 24M-73 -9L67 -9M-77 9L71 9', 'none', { stroke: T.moon, op: 0.5 }),
  ]);

export const basket = (x, y) =>
  pix(x, y, ['..KKKKK..', '.K.....K.', 'KKKKKKKKK', 'KWWWWWWWK', 'KWSWSWSWK', '.KWWWWWK.', '..KKKKK..'], { K: T.ink, W: T.wood, S: T.skills });

/** A person sitting on the ground seen from behind, watching the screen. */
export const watcher = (x, y, top, skin, hair) =>
  pix(x, y, ['..KKK..', '.KHHHK.', '.KHHHK.', '.KSHSK.', 'KCCCCCK', 'KCCCCCK', 'KCCCCCK', 'KKKKKKK'], { K: T.ink, H: hair, S: skin, C: top });

/** A small TV on a little table. */
export const tvTable = (x, y) =>
  g(x, y, [
    oval(3, 1, 33, 5, T.shadow, { sw: 0 }),
    path('M-24 -15L-24 0M24 -15L24 0', 'none', { sw: 6 }),
    rect(-33, -24, 66, 9, T.wood),
    path('M-6 -63L-18 -78M6 -63L18 -78', 'none'),
    rect(-24, -63, 48, 39, T.experience),
    rect(-18, -57, 30, 27, T.sea),
    poly([[-9, -51], [3, -43.5], [-9, -36]], T.moon, { sw: 0 }),
    circ(18, -51, 3, T.lamp, { sw: 0 }), circ(18, -39, 3, T.moon, { sw: 0 }),
  ]);

/** A volume slider built as a sculpture: rising bars, a track and a big round knob. */
export const volumeSculpture = (x, y) =>
  g(x, y, [
    shadow(8, 3, 51, 8),
    rect(-48, -12, 96, 12, T.moonSide),
    [0, 1, 2, 3, 4].map((k) => rect(-42 + k * 18, -24 - k * 12, 12, 12 + k * 12, k < 3 ? T.experience : T.moon)).join(''),
    line(-42, -18, 42, -18, { sw: 9 }), line(-42, -18, 42, -18, { sw: 3, stroke: T.moon }),
    circ(9, -18, 10, T.lamp),
  ]);

/** A textured walking path: a stone strip with rows of raised dots. Flat on the ground. */
export function tactilePath(points) {
  const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  return path(d, 'none', { sw: 30 }) + path(d, 'none', { sw: 24, stroke: T.sand }) +
    path(d, 'none', { sw: 15, stroke: T.moonSide, dash: '6 9' }) +
    path(d, 'none', { sw: 3, stroke: T.sand });
}

/** A person walking with a white cane, held ahead so its tip meets the path. Faces right. */
export const caneWalker = (x, y) =>
  g(x, y, [
    path('M6 -12L27 0', 'none', { sw: 9 }), path('M6 -12L27 0', 'none', { sw: 3, stroke: T.moon }),
    rect(24, -3, 6, 3, T.experience, { sw: 0 }),
    pix(0, 0, ['..KKK..', '.KHHHK.', '.KSSSK.', 'KKCCCKK', 'KSCCCSSK', 'KKCCCKK', 'KPK.KPK', 'KK...KK'], { K: T.ink, H: T.wood, S: T.skin[2], C: T.experience, P: T.night3 }),
  ]);
