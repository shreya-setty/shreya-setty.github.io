import { describe, expect, it } from 'vitest';
import { distance, normalise, search } from '../../src/scripts/search.js';
import { searchIndex } from '../../src/data/search-index.js';

const index = searchIndex();
const top = (query) => search(index, query)[0];

describe('search', () => {
  it('normalises case, accents and punctuation', () => {
    expect(normalise('  Café, C++ & Déjà-vu ')).toBe('cafe c++ deja vu');
  });

  it('counts a swap of two neighbours as one typo', () => {
    expect(distance('pyhton', 'python')).toBe(1);
    expect(distance('gaussain', 'gaussian')).toBe(1);
    expect(distance('abc', 'xyz', 2)).toBe(3);
  });

  // Every typo example in DESIGN.md 8.5.
  it.each([
    ['gausian', 'splat-lab'],
    ['gaussain', 'splat-lab'],
    ['expresso', 'espresso'],
    ['constelation', 'star-crane'],
  ])('"%s" finds the %s pin', (query, item) => {
    expect(top(query)?.item).toBe(item);
  });

  it('"unreal5" finds Unreal Engine', () => {
    const found = search(index, 'unreal5');
    expect(found.length).toBeGreaterThan(0);
    expect(found.some((f) => /unreal/i.test(f.title))).toBe(true);
  });

  it('"pyhton" finds Python', () => {
    expect(top('pyhton')?.title).toMatch(/python/i);
  });

  it('"resme" finds the resume', () => {
    expect(top('resme')?.item).toBe('resume-kiosk');
  });

  it('finds islands, districts and things drawn on them', () => {
    expect(top('projects')).toMatchObject({ island: 'projects', where: 'Island' });
    expect(top('star harbour')?.island).toBe('projects');
    expect(search(index, 'coffee')[0]?.item).toBe('espresso');
    expect(search(index, 'lighthouse').length).toBeGreaterThan(0);
  });

  it('gives at most eight results and none for nonsense or an empty query', () => {
    expect(search(index, 'e').length).toBeLessThanOrEqual(8);
    expect(search(index, 'zzzzqqqq')).toEqual([]);
    expect(search(index, '   ')).toEqual([]);
  });
});
