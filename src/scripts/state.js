// The five states and the URL. DESIGN.md section 4 and 11.6. No browser code here.
import { SLUGS } from '../data/islands.js';

export const STATES = ['loading', 'headset', 'world', 'island', 'panel'];

/**
 * Read a query string. Only known parameters with known values are kept; anything else
 * is ignored and never reaches the page (docs/QUALITY.md section 2).
 * `items` maps each island slug to the list of its pin ids.
 */
export function parseUrl(search, items = {}) {
  const params = new URLSearchParams(search);
  const island = params.get('island');
  const item = params.get('item');
  const out = { view: null, island: null, item: null };
  if (params.get('view') === 'world') out.view = 'world';
  if (SLUGS.includes(island)) {
    out.island = island;
    if (item && (items[island] || []).includes(item)) out.item = item;
  }
  return out;
}

/** The query string for a state. */
export function toUrl({ state, island, item }) {
  if (state === 'panel' && island && item) return `/?island=${island}&item=${item}`;
  if ((state === 'island' || state === 'panel') && island) return `/?island=${island}`;
  if (state === 'world') return '/?view=world';
  return '/';
}

/** The state a URL asks for. */
export function fromUrl(parsed) {
  if (parsed.island && parsed.item) return { state: 'panel', island: parsed.island, item: parsed.item };
  if (parsed.island) return { state: 'island', island: parsed.island, item: null };
  if (parsed.view === 'world') return { state: 'world', island: null, item: null };
  return { state: 'headset', island: null, item: null };
}

/**
 * The next state for an action. Unknown actions leave the state alone.
 * Actions: loaded, skip, putOn, takeOff, enter(island), open(item), close, leave, escape.
 */
export function next(current, action) {
  const { state, island } = current;
  switch (action.type) {
    case 'loaded':
      return state === 'loading' ? { state: 'headset', island: null, item: null } : current;
    case 'skip':
    case 'putOn':
      return state === 'loading' || state === 'headset' ? { state: 'world', island: null, item: null } : current;
    case 'takeOff':
      return state === 'world' || state === 'island' || state === 'panel' ? { state: 'headset', island: null, item: null } : current;
    case 'enter':
      if (!SLUGS.includes(action.island)) return current;
      return { state: 'island', island: action.island, item: null };
    case 'open':
      if (!SLUGS.includes(action.island ?? island)) return current;
      return { state: 'panel', island: action.island ?? island, item: action.item };
    case 'close':
      return state === 'panel' ? { state: 'island', island, item: null } : current;
    case 'leave':
      return state === 'island' || state === 'panel' ? { state: 'world', island: null, item: null } : current;
    case 'escape':
      if (state === 'panel') return { state: 'island', island, item: null };
      if (state === 'island') return { state: 'world', island: null, item: null };
      return current;
    default:
      return current;
  }
}

/** Previous or next island in the order of DESIGN.md section 6. */
export function neighbour(slug, step) {
  const i = SLUGS.indexOf(slug);
  return SLUGS[(i + step + SLUGS.length) % SLUGS.length];
}
