// The picture behind the "Denoise the capture" slider (DESIGN.md 8.2): the still life from
// the billboard as a grid of dots. Each dot has a clean place and colour and a noisy one.
// The slider only moves between them. It is an illustration, not a result.
import { T } from './tokens.js';
import { seeded } from '../lib/seeded.js';

const MAP = [
  '..........................',
  '........L.....P...........',
  '.......LLL...PPP..........',
  '........G.....G...........',
  '........G....G............',
  '.........G..G.............',
  '........BBBBBB............',
  '........BBBBBB............',
  '.........BBBB.............',
  '........BBBBBB............',
  '.......BBBBBBBB...........',
  '.......BBBBBBBB....RR.....',
  '.......BBBBBBBB...RRRR.YY.',
  '.......BBBBBBBB...RRRRYYYY',
  '........BBBBBB.....RR..YY.',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
];
const CLEAN = { L: T.lamp, P: T.leadership, G: T.grass, B: T.education, R: T.experience, Y: T.lamp, T: T.moonSide };
const NOISY = [T.educationSide, T.experienceSide, T.night3, T.leadershipSide, T.line, T.skillsSide, T.aboutSide];

export const DENOISE = { cell: 8, cols: MAP[0].length, rows: MAP.length + 1 };

export function denoiseDots() {
  const dots = [];
  MAP.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      if (ch === '.') return;
      const id = `dn-${r}-${c}`;
      const nx = Math.max(0, Math.min(DENOISE.cols - 1, c + Math.round((seeded(id, 1) - 0.5) * 12)));
      const ny = Math.max(0, Math.min(DENOISE.rows - 1, r + Math.round((seeded(id, 2) - 0.5) * 9)));
      dots.push({ cx: c, cy: r, cc: CLEAN[ch], nx, ny, nc: NOISY[Math.floor(seeded(id, 3) * (NOISY.length - 0.001))] });
    });
  });
  return dots;
}
