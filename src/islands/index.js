// One drawing function per island, each in its own file.
import { ISLANDS } from '../data/islands.js';
import { projects } from './projects.js';
import { experience } from './experience.js';
import { earlier } from './earlier.js';
import { education } from './education.js';
import { skills } from './skills.js';
import { leadership } from './leadership.js';
import { about } from './about.js';
import { contact } from './contact.js';

const builders = { projects, experience, earlier, education, skills, leadership, about, contact };

export function drawIsland(slug) {
  const meta = ISLANDS.find((i) => i.slug === slug);
  return builders[slug](meta);
}

export const drawAll = () => ISLANDS.map((meta) => ({ meta, art: drawIsland(meta.slug) }));
