// experience island. Not drawn yet: bare coast with a few trees.
import { Island } from '../art/island.js';
import { bush, tree } from '../art/nature.js';

export function experience(meta) {
  const i = new Island(meta);
  i.fill([
    ['tree', 2, (x, y, id) => tree(x, y, 1 + (id.length % 3)), 16],
    ['bush', 1, (x, y) => bush(x, y, 1), 12],
  ], { step: 120 });
  return i.render();
}
