// Search that forgives typos (DESIGN.md 8.5). Pure functions, no browser code.

/** Lowercase, accents removed, punctuation to spaces. */
export const normalise = (text) =>
  String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9+#]+/g, ' ').trim();

export const words = (text) => normalise(text).split(' ').filter(Boolean);

/** Damerau-Levenshtein distance (swapping two neighbours counts as one), stopping early past `max`. */
export function distance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d = Array.from({ length: rows }, (_, i) => { const row = new Array(cols).fill(0); row[0] = i; return row; });
  for (let j = 0; j < cols; j += 1) d[0][j] = j;
  for (let i = 1; i < rows; i += 1) {
    let best = max + 1;
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      best = Math.min(best, d[i][j]);
    }
    if (best > max) return max + 1;
  }
  return d[a.length][b.length];
}

/** How many typos a query word of this length may have. */
export const allowed = (length) => (length < 4 ? 0 : length <= 7 ? 1 : 2);

/** How well one query word matches one indexed word: 0 is no match, higher is better. */
export function wordScore(query, word) {
  if (word === query) return 10;
  if (query.length >= 2 && word.startsWith(query)) return 7;
  const slack = allowed(query.length);
  if (!slack) return 0;
  if (distance(query, word, slack) <= slack) return 5;
  // A typo inside the start of a longer word ("constelation" for "constellations").
  if (word.length > query.length && distance(query, word.slice(0, query.length), slack) <= slack) return 3;
  // Letters and digits run together ("unreal5" for "Unreal Engine 5").
  const bare = query.replace(/\d+$/, '');
  if (bare !== query && bare.length >= 4) return Math.max(0, wordScore(bare, word) - 1);
  return 0;
}

/**
 * Entries are `{ title, text, ...rest }`. Returns a compact index: each entry with the
 * normalised words of its title (`w`) and of its other text (`x`).
 */
export const buildIndex = (entries) => entries.map(({ title, text = '', ...rest }) => ({ title, ...rest, w: words(title), x: [...new Set(words(text))] }));

/** The best entries for a query, at most `limit`. Every query word must match something. */
export function search(index, query, limit = 8) {
  const asked = words(query);
  if (!asked.length) return [];
  const found = [];
  index.forEach((entry, order) => {
    let total = 0;
    for (const q of asked) {
      let best = 0;
      for (const w of entry.w) best = Math.max(best, wordScore(q, w) * 3);
      if (best < 15) for (const w of entry.x) best = Math.max(best, wordScore(q, w));
      if (!best) return;
      total += best;
    }
    found.push({ entry, score: total, order });
  });
  return found.sort((a, b) => b.score - a.score || a.order - b.order).slice(0, limit).map((f) => f.entry);
}
