// One drawing function per island. Until an island's own file exists, it is drawn as
// its bare coast with a few trees, so the map, camera and labels can be built first.
import { ISLANDS } from '../data/islands.js';
import { Island } from '../art/island.js';
import { bush, tree } from '../art/nature.js';

const builders = {};

function placeholder(meta) {
  const island = new Island(meta);
  island.fill([
    ['tree', 2, (x, y, id) => tree(x, y, 1 + (id.length % 3)), 16],
    ['bush', 1, (x, y) => bush(x, y, 1), 12],
  ], { step: 120 });
  return island.render();
}

export function drawIsland(slug) {
  const meta = ISLANDS.find((i) => i.slug === slug);
  return (builders[slug] || placeholder)(meta);
}

export const drawAll = () => ISLANDS.map((meta) => ({ meta, art: drawIsland(meta.slug) }));
