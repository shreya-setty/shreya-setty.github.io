// The site's own pixel letters for words on drawn signs: 3 × 5 pixels each, drawn by hand
// here as rows of bits. Own work, so no font licence is involved.
import { T } from '../data/tokens.js';

const P = 3; // one sprite pixel in world units (same as PX in draw.js)

const GLYPHS = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110',
  E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101',
  I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111',
  M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100',
  Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
  U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101',
  Y: '101101010010010', Z: '111001010100111',
  0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110',
  4: '101101111001001', 5: '111100110001110', 6: '011100110101010', 7: '111001010010010',
  8: '010101010101010', 9: '010101011001110',
  '.': '000000000000010', '-': '000000111000000', '+': '000010111010000', '·': '000000010000000',
  '>': '100010001010100', '<': '001010100010001', '/': '001001010100100', ':': '000010000010000', '!': '010010010000010',
  '&': '010101010101011', ' ': '000000000000000',
};

export const letterWidth = (text, scale = 1) => (text.length * 4 - 1) * P * scale;

/** Text centred on x with its baseline at y. Uppercase only. */
export function letters(x, y, text, o = {}) {
  const scale = o.scale || 1;
  const s = P * scale;
  const upper = String(text).toUpperCase().replace('→', '>');
  const width = letterWidth(upper, scale);
  let left = Math.round((o.anchor === 'start' ? x : x - width / 2) / P) * P;
  const top = Math.round(y / P) * P - 5 * s;
  let d = '';
  for (const ch of upper) {
    const bits = GLYPHS[ch] || GLYPHS[' '];
    for (let r = 0; r < 5; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        if (bits[r * 3 + c] === '1') d += `M${left + c * s} ${top + r * s}h${s}v${s}h${-s}z`;
      }
    }
    left += 4 * s;
  }
  return `<path d="${d}" fill="${o.fill || T.ink}" stroke="none"/>`;
}
