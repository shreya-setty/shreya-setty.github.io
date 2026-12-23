// The map: where each island sits and how big it is. DESIGN.md 6.0.
// Sizes and positions are in world units (1 wu = 1 CSS pixel at zoom 1).
import { T } from './tokens.js';

// DESIGN.md 6.0 gives centres and sizes for a 6000 × 4000 world. Everything is drawn at
// 0.8 of that, so the same drawings fill more of each island and of the screen: the map
// should look crowded, never empty. Numbers below are the DESIGN.md ones; `at` scales them
// and keeps them on the 3 wu pixel grid.
const S = 0.8;
const at = (v) => Math.round((v * S) / 3) * 3;

export const WORLD = { w: at(6000), h: at(4000) };

// The box that "Whole map" fits: all eight islands with room for labels and sky.
export const FIT = { x: at(600), y: at(640), w: at(5120), h: at(3040) };

const island = (slug, name, x, y, w, h, ground, side) => ({ slug, name, x: at(x), y: at(y), w: at(w), h: at(h), ground, side });

export const ISLANDS = [
  island('projects', 'Projects', 2300, 1700, 1500, 1000, T.projects, T.projectsSide),
  island('experience', 'Work Experience', 4100, 1300, 1100, 700, T.experience, T.experienceSide),
  island('earlier', 'Earlier Work', 1000, 1050, 650, 450, T.earlier, T.earlierSide),
  island('education', 'Education', 4550, 2600, 900, 650, T.education, T.educationSide),
  island('skills', 'Skills', 3300, 3000, 800, 550, T.skills, T.skillsSide),
  island('leadership', 'Leadership', 1250, 2900, 800, 600, T.leadership, T.leadershipSide),
  island('about', 'About Me', 2350, 3150, 1200, 800, T.about, T.aboutSide),
  island('contact', 'Contact', 5350, 1500, 550, 450, T.contact, T.contactSide),
];

export const SLUGS = ISLANDS.map((i) => i.slug);
export const bySlug = (slug) => ISLANDS.find((i) => i.slug === slug);

// Sea routes, as pairs of island numbers from DESIGN.md 6.0 (1 = Projects … 8 = Contact).
export const ROUTES = [[1, 2], [1, 3], [1, 5], [1, 6], [2, 8], [2, 4], [4, 5], [5, 7], [6, 7], [3, 6]];

// The Small Print sandbar (7.3), near the bottom right of the map.
export const SANDBAR = { x: at(5380), y: at(3420) };
