// The search index, built at build time from the same data as the map (DESIGN.md 8.5):
// island names, district names, element names, pin titles and panel text.
import art from './art.json';
import { ISLANDS } from './islands.js';
import { PINS } from './pins.js';
import { profile, skills, ui } from './content.js';
import { buildIndex } from '../scripts/search.js';

export function searchIndex() {
  const entries = [];
  for (const island of ISLANDS) {
    const drawn = art.islands[island.slug];
    entries.push({
      title: island.name, where: 'Island', island: island.slug,
      text: [...drawn.labels.map((l) => l.text), ...Object.keys(drawn.kinds)].join(' '),
    });
    for (const label of drawn.labels) entries.push({ title: label.text, where: island.name, island: island.slug, text: '' });
    for (const pin of PINS[island.slug]) {
      if (!drawn.pins.some((p) => p.item === pin.item)) continue;
      const text = [
        pin.kicker, ...pin.paras, ...(pin.tags || []), ...(pin.list?.items || []),
        ...(pin.groups || []).flatMap((group) => [group.group, ...group.items]), pin.sign || '',
        ...(pin.stats || []).map((s) => s.label),
      ].join(' ');
      entries.push({ title: pin.title, where: island.name, island: island.slug, item: pin.item, text });
    }
  }
  // Each skill finds the market hall; coffee and resume are the words the empty state suggests.
  for (const group of skills) for (const item of group.items) entries.push({ title: item, where: 'Skills', island: 'skills', item: 'market-hall', text: group.group });
  entries.push({ title: 'Coffee', where: 'About Me', island: 'about', item: 'espresso', text: 'cafe espresso' });
  entries.push({ title: ui.resume, where: 'Contact', island: 'contact', item: 'resume-kiosk', text: 'resume cv' });
  entries.push({ title: profile.name, where: 'Contact', island: 'contact', item: 'postbox', text: 'email contact write' });
  return buildIndex(entries);
}
