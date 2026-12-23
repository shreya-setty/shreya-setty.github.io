import { describe, expect, it } from 'vitest';
import { seeded, generator, between } from '../../src/lib/seeded.js';

describe('seeded', () => {
  it('gives the same value for the same id', () => {
    expect(seeded('crane')).toBe(seeded('crane'));
    expect(seeded('crane', 2)).toBe(seeded('crane', 2));
  });
  it('stays between 0 and 1', () => {
    for (const id of ['a', 'target-3', 'ferry-1', 'cloud-14', '']) {
      const v = seeded(id);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
    }
  });
  it('differs between ids and salts', () => {
    expect(seeded('target-1')).not.toBe(seeded('target-2'));
    expect(seeded('target-1', 1)).not.toBe(seeded('target-1', 2));
  });
  it('generator repeats its sequence', () => {
    const a = generator('targets');
    const b = generator('targets');
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it('between respects its limits', () => {
    const v = between('buoy-4', 3, 7);
    expect(v).toBeGreaterThanOrEqual(3);
    expect(v).toBeLessThanOrEqual(7);
  });
});
