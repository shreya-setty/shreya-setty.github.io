// Drawings that belong only to the Education island (DESIGN.md 6.5). Origin: base centre.
// The college is invented: it copies no real building and carries no name or crest.
import { T } from '../data/tokens.js';
import { circ, g, line, oval, path, pix, poly, rect, shade, shadow, smooth, tint } from './draw.js';
import { letters, letterWidth } from './letters.js';
import { lit } from './buildings.js';

/** A window with a pointed top. */
const lancet = (x, y, w, h, on) =>
  path(`M${x} ${y}L${x} ${y - h + 9}Q${x} ${y - h} ${x + w / 2} ${y - h - 3}Q${x + w} ${y - h} ${x + w} ${y - h + 9}L${x + w} ${y}Z`, on ? T.lamp : T.ink, { sw: 3 });

/** A few short mortar lines so the walls read as old stone. */
const stones = (x0, x1, y0, y1) => {
  let d = '';
  for (let y = y0, r = 0; y <= y1; y += 15, r += 1) {
    for (let x = x0 + (r % 2 ? 6 : 18); x < x1 - 9; x += 33) d += `M${x} ${y}h9`;
  }
  return path(d, 'none', { stroke: T.contactSide });
};

/** The old stone college: two gabled wings, a gatehouse with a central arch, a bell tower. */
export function college(x, y) {
  const wing = (x0, id) => {
    const w = 96;
    let windows = '';
    for (let c = 0; c < 4; c += 1) {
      windows += lancet(x0 + 9 + c * 21, -45, 12, 27, lit(id, c)) + lancet(x0 + 9 + c * 21, -9, 12, 21, lit(id, c + 4));
    }
    let tiles = '';
    for (let yy = -93; yy > -126; yy -= 12) tiles += line(x0 + 12, yy, x0 + w - 12, yy, { op: 0.45 });
    return [
      rect(x0, -84, w, 84, T.contact),
      stones(x0, x0 + w, -75, -6),
      poly([[x0 - 3, -81], [x0 + 12, -132], [x0 + w - 12, -132], [x0 + w + 3, -81]], T.projectsSide),
      tiles,
      // two little dormer windows in the roof
      [24, 60].map((dx) => poly([[x0 + dx - 3, -93], [x0 + dx + 6, -114], [x0 + dx + 15, -93]], T.moon) + rect(x0 + dx + 3, -102, 6, 9, lit(id, dx) ? T.lamp : T.ink, { sw: 0 })).join(''),
      rect(x0 + 18, -147, 12, 21, T.contactSide),
      rect(x0 + 66, -147, 12, 21, T.contactSide),
      windows,
    ].join('');
  };
  const merlons = [-51, -30, -9, 12, 33].map((mx) => rect(mx, -138, 18, 15, T.moon)).join('');
  return g(x, y, [
    shadow(15, 3, 150, 12),
    poly([[138, -84], [150, -90], [150, -6], [138, 0]], shade(T.contact, 0.35)),
    wing(-138, 'college-w'),
    wing(42, 'college-e'),
    // bell tower, behind the gatehouse parapet
    rect(-30, -198, 60, 78, T.moon),
    poly([[30, -198], [39, -204], [39, -126], [30, -123]], shade(T.moon, 0.32)),
    path('M-18 -141L-18 -174Q-18 -189 0 -189Q18 -189 18 -174L18 -141Z', T.night),
    line(-18, -180, 18, -180),
    rect(-33, -204, 72, 9, T.contact),
    poly([[-33, -204], [0, -255], [39, -204]], T.projects),
    poly([[0, -255], [39, -204], [9, -204]], T.projectsSide, { sw: 0 }),
    poly([[-33, -204], [0, -255], [39, -204]], 'none'),
    line(0, -255, 0, -270),
    circ(0, -273, 5, T.lamp),
    // gatehouse
    rect(-51, -123, 102, 123, T.moon),
    merlons,
    stones(-51, 51, -108, -9),
    [-51, 39].map((bx) => rect(bx, -96, 12, 96, T.contact) + poly([[bx, -96], [bx + 6, -108], [bx + 12, -96]], T.contact)).join(''),
    // the central arch with lamp-light inside
    path('M-30 0L-30 -36Q-30 -66 0 -75Q30 -66 30 -36L30 0Z', T.contact),
    path('M-21 0L-21 -33Q-21 -57 0 -63Q21 -57 21 -33L21 0Z', T.night),
    path('M-12 0L-12 -27Q-12 -42 0 -45Q12 -42 12 -27L12 0Z', T.lamp, { sw: 0 }),
    line(0, -45, 0, 0),
    circ(0, -96, 12, T.lamp), path('M0 -108L0 -84M-12 -96L12 -96', 'none'),
    lancet(-30, -84, 9, 21, false), lancet(21, -84, 9, 21, true),
    // steps
    rect(-36, -3, 72, 6, T.contactSide),
  ]);
}

/** The bell. Origin: the point it swings from. */
export const bell = () =>
  path('M-6 3Q-6 0 0 0Q6 0 6 3L9 21L12 27L-12 27L-9 21Z', T.lamp) + circ(0, 30, 3, T.skillsSide);

/** A modern glass lab block with a roof panel and the sign "MSc". */
export function mscLab(x, y) {
  let panes = '';
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      panes += rect(-54 + c * 27, -102 + r * 27, 24, 21, lit('msc', r * 4 + c) ? T.lamp : (c + r) % 3 ? T.sea : T.educationSide, { sw: 3 });
    }
  }
  return g(x, y, [
    shadow(12, 3, 72, 9),
    poly([[63, -117], [75, -123], [75, -6], [63, 0]], shade(T.moon, 0.32)),
    rect(-63, -117, 126, 117, T.moon),
    poly([[-66, -117], [-54, -141], [75, -141], [66, -117]], T.educationSide),
    poly([[-42, -123], [-33, -135], [3, -135], [-6, -123]], T.sea), poly([[9, -123], [18, -135], [54, -135], [45, -123]], T.sea),
    line(45, -141, 45, -159), circ(45, -162, 4, T.lamp),
    panes,
    // entrance over the bottom row of glass
    rect(-18, -33, 36, 33, T.educationSide), rect(-12, -27, 12, 27, T.lamp, { sw: 0 }), rect(0, -27, 12, 27, T.ink, { sw: 0 }),
    rect(-27, -39, 54, 6, T.projects),
    // the sign, with its own pixel letters so the small c stays small
    rect(-48, -153, 96, 42, T.moon, { sw: 3 }),
    pix(0, -117, [
      'KK...KK..KKKK........',
      'KKK.KKK.KK...........',
      'KKKKKKK.KK......KKKK.',
      'KK.K.KK..KKK...KK....',
      'KK...KK....KK..KK....',
      'KK...KK....KK..KK....',
      'KK...KK.KKKK....KKKK.',
    ], { K: T.ink }),
  ]);
}

/** The undergraduate campus: a concrete block with sunshade slabs and a "B.E." banner. */
export function beBuilding(x, y) {
  const wall = T.moonSide;
  let floors = '';
  for (let r = 0; r < 3; r += 1) {
    const yy = -96 + r * 30;
    for (let c = 0; c < 5; c += 1) floors += rect(-60 + c * 25, yy, 18, 18, lit('be', r * 5 + c) ? T.lamp : T.ink, { sw: 3 });
    floors += rect(-69, yy - 6, 138, 6, T.contact);
  }
  return g(x, y, [
    shadow(12, 3, 76, 9),
    poly([[66, -108], [78, -114], [78, -6], [66, 0]], shade(wall, 0.32)),
    rect(-66, -108, 132, 108, wall),
    poly([[-69, -108], [-57, -129], [78, -129], [69, -108]], T.contact),
    rect(-45, -144, 30, 21, T.contactSide), rect(12, -138, 36, 15, T.contactSide),
    floors,
    rect(-18, -27, 36, 27, T.night), line(0, -27, 0, 0, { stroke: T.lamp }),
    // the banner
    line(-54, -105, 54, -105),
    path('M-51 -105L51 -105L51 -60L0 -69L-51 -60Z', T.experience),
    letters(0, -75, 'B.E.', { scale: 2, fill: T.moon }),
  ]);
}

/** A signpost on the lawn with one module name on two lines. */
export function modulePost(x, y, a, b, fill = T.moon) {
  const w = Math.max(letterWidth(a), letterWidth(b)) + 12;
  const half = Math.ceil(w / 6) * 3;
  return g(x, y, [
    shadow(3, 0, 15, 4),
    rect(-3, -18, 6, 18, T.wood),
    rect(-half, -54, half * 2, 39, fill, { sw: 3 }),
    letters(0, -36, a), letters(0, -18, b),
  ]);
}

/** A roofed noticeboard with six small certificates pinned on it. */
export function noticeboard(x, y) {
  let papers = '';
  [T.lamp, T.education, T.experience, T.about, T.leadership, T.projects].forEach((seal, k) => {
    const px = -45 + (k % 3) * 33;
    const py = -81 + Math.floor(k / 3) * 33;
    papers += rect(px, py, 24, 27, T.moon, { sw: 3 }) + path(`M${px + 6} ${py + 9}h12M${px + 6} ${py + 15}h9`, 'none', { stroke: T.moonSide }) + rect(px + 12, py + 18, 6, 6, seal, { sw: 0 }) + rect(px + 9, py - 3, 6, 6, T.experience, { sw: 0 });
  });
  return g(x, y, [
    shadow(6, 0, 57, 7),
    rect(-48, -18, 9, 18, T.wood), rect(39, -18, 9, 18, T.wood),
    rect(-54, -90, 108, 75, T.wood),
    poly([[-60, -90], [-45, -105], [45, -105], [60, -90]], T.projects),
    papers,
  ]);
}

/** A round stone fountain with two arcs of water. */
export const fountain = (x, y) =>
  g(x, y, [
    shadow(5, 0, 36, 9),
    oval(0, -9, 36, 15, T.contactSide), oval(0, -15, 36, 15, T.contact), oval(0, -15, 27, 9, T.sea),
    rect(-6, -39, 12, 24, T.moon), oval(0, -39, 15, 6, T.contact),
    path('M0 -45Q-18 -63 -21 -18M0 -45Q18 -63 21 -18M0 -45L0 -57', 'none', { stroke: T.moon }),
  ]);

/** The little bridge over the canal, seen from above: planks and two rails. */
export function bridge(x, y) {
  let planks = '';
  for (let px = -36; px <= 36; px += 12) planks += line(px, -18, px, 18, { op: 0.5 });
  const rail = (yy) => rect(-45, yy - 12, 90, 6, T.moon) + [-42, -15, 12, 36].map((px) => rect(px, yy - 9, 6, 12, T.moon)).join('');
  return g(x, y, [rect(-45, 18, 90, 9, T.shadow, { sw: 0 }), rect(-45, -18, 90, 36, T.wood), planks, rail(-15), rail(21)]);
}

/** The canal: a wide stroke of water with stone banks and a few ripples. */
export function canal(points) {
  const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  return path(d, 'none', { sw: 48 }) + path(d, 'none', { sw: 42, stroke: T.contact }) +
    path(d, 'none', { sw: 33 }) + path(d, 'none', { sw: 30, stroke: T.sea }) +
    path(d, 'none', { sw: 3, stroke: T.moon, op: 0.5, dash: '15 48' });
}

/** A lawn blob. */
export const lawn = (points) => path(smooth(points), T.grass, { sw: 3 }) + path(smooth(points), 'none', { sw: 6, stroke: tint(T.grass, 0.18), dash: '3 21', t: 'scale(0.999)' });

// Students, as pixel grids like the other small people.
const KEY = (skin, top) => ({ K: T.ink, S: skin, H: T.ink, C: top, P: T.night3, B: T.moon, D: T.night2, L: T.lamp, G: T.grass, W: T.wood });

/** Carrying a VR headset in both hands. */
export const headsetStudent = (x, y) =>
  pix(x, y, ['..KKK....', '.KHHHK...', '.KSSSK...', 'KKCCCKKKK', 'KSCCCSDDD', 'KKCCCKDLD', '.KPKPKKKK', '.KK.KK...'], KEY(T.skin[2], T.moon));

/** Walking with a coffee cup. */
export const coffeeStudent = (x, y) =>
  pix(x, y, ['..KKK...', '.KHHHK..', '.KSSSK..', 'KKCCCKKK', 'KSCCCSBK', 'KKCCCKWK', '.KPK.KPK', '.KK...KK'], KEY(T.skin[0], T.experience));

/** Sitting on the grass, leaning back against a trunk, with an open book. */
export const treeReader = (x, y) =>
  pix(x, y, ['..KKK.....', '.KHHHK....', '.KSSSK....', 'KKCCCKKKK.', 'KCCCSKBBK.', 'KCCCKKBBKK', '.KPPPPPPPK', '.KKKKKKKKK'], KEY(T.skin[3], T.lamp));

/** Sitting cross-legged with a book; the turning page is a separate moving part. */
export const bookStudent = (x, y) =>
  pix(x, y, ['....KKK....', '...KHHHK...', '...KSSSK...', '..KKCCCKK..', 'KKSKCCCKSKK', 'KBBBKKKBBBK', 'KBBBBKBBBBK', 'KKKKKKKKKKK', 'KPPPPPPPPPK'], KEY(T.skin[1], T.about));

/** One page of that book. Origin: the spine. */
export const page = () => rect(0, -9, 12, 9, T.moon, { sw: 3 });

/** A backpack left on the grass. */
export const backpack = (x, y, fill = T.experience) =>
  pix(x, y, ['.KKK.', 'KFFFK', 'KFMFK', 'KFFFK', 'KKKKK'], { K: T.ink, F: fill, M: T.moon });

/** A small stack of books. */
export const books = (x, y) =>
  pix(x, y, ['.KKKKK.', '.KEEEK.', 'KKKKKKK', 'KMMMMMK', 'KKKKKKK', 'KOOOOOK', 'KKKKKKK'], { K: T.ink, E: T.education, M: T.moon, O: T.projects });
