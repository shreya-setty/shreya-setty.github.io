// The map: where each island sits and how big it is. DESIGN.md 6.0.
// Sizes and positions are in world units (1 wu = 1 CSS pixel at zoom 1).
import { T } from './tokens.js';

export const WORLD = { w: 6000, h: 4000 };

// The box that "Whole map" fits: all eight islands with room for labels and sky.
export const FIT = { x: 520, y: 560, w: 5280, h: 3180 };

export const ISLANDS = [
  { slug: 'projects', name: 'Projects', x: 2300, y: 1700, w: 1500, h: 1000, ground: T.projects, side: T.projectsSide },
  { slug: 'experience', name: 'Work Experience', x: 4100, y: 1300, w: 1100, h: 700, ground: T.experience, side: T.experienceSide },
  { slug: 'earlier', name: 'Earlier Work', x: 1000, y: 1050, w: 650, h: 450, ground: T.earlier, side: T.earlierSide },
  { slug: 'education', name: 'Education', x: 4550, y: 2600, w: 900, h: 650, ground: T.education, side: T.educationSide },
  { slug: 'skills', name: 'Skills', x: 3300, y: 3000, w: 800, h: 550, ground: T.skills, side: T.skillsSide },
  { slug: 'leadership', name: 'Leadership', x: 1250, y: 2900, w: 800, h: 600, ground: T.leadership, side: T.leadershipSide },
  { slug: 'about', name: 'About Me', x: 2350, y: 3150, w: 1200, h: 800, ground: T.about, side: T.aboutSide },
  { slug: 'contact', name: 'Contact', x: 5350, y: 1500, w: 550, h: 450, ground: T.contact, side: T.contactSide },
];

export const SLUGS = ISLANDS.map((i) => i.slug);
export const bySlug = (slug) => ISLANDS.find((i) => i.slug === slug);

// Sea routes, as pairs of island numbers from DESIGN.md 6.0 (1 = Projects … 8 = Contact).
export const ROUTES = [[1, 2], [1, 3], [1, 5], [1, 6], [2, 8], [2, 4], [4, 5], [5, 7], [6, 7], [3, 6]];

// The Small Print sandbar (7.3), near the bottom right of the map.
export const SANDBAR = { x: 5380, y: 3420 };
