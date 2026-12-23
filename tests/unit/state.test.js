import { describe, expect, it } from 'vitest';
import { fromUrl, neighbour, next, parseUrl, toUrl } from '../../src/scripts/state.js';

const items = { projects: ['splat-lab', 'tripod'], about: ['espresso'] };

describe('URL parsing', () => {
  it('reads known values', () => {
    expect(parseUrl('?island=projects&item=splat-lab', items)).toEqual({ view: null, island: 'projects', item: 'splat-lab' });
    expect(parseUrl('?view=world', items)).toEqual({ view: 'world', island: null, item: null });
  });
  it('ignores unknown values', () => {
    expect(parseUrl('?island=atlantis&item=splat-lab', items)).toEqual({ view: null, island: null, item: null });
    expect(parseUrl('?island=projects&item=<script>', items)).toEqual({ view: null, island: 'projects', item: null });
    expect(parseUrl('?island=about&item=splat-lab', items).item).toBeNull();
    expect(parseUrl('?view=<img src=x>&intro=1&x=y', items)).toEqual({ view: null, island: null, item: null });
    expect(parseUrl('', items)).toEqual({ view: null, island: null, item: null });
  });
  it('round-trips through toUrl', () => {
    for (const s of [
      { state: 'world', island: null, item: null },
      { state: 'island', island: 'about', item: null },
      { state: 'panel', island: 'projects', item: 'tripod' },
    ]) {
      expect(fromUrl(parseUrl(toUrl(s).slice(1), items))).toEqual(s);
    }
    expect(toUrl({ state: 'headset' })).toBe('/');
  });
});

describe('state machine', () => {
  const start = { state: 'loading', island: null, item: null };
  it('walks the main journey', () => {
    let s = next(start, { type: 'loaded' });
    expect(s.state).toBe('headset');
    s = next(s, { type: 'putOn' });
    expect(s.state).toBe('world');
    s = next(s, { type: 'enter', island: 'projects' });
    expect(s).toEqual({ state: 'island', island: 'projects', item: null });
    s = next(s, { type: 'open', item: 'tripod' });
    expect(s).toEqual({ state: 'panel', island: 'projects', item: 'tripod' });
    s = next(s, { type: 'escape' });
    expect(s.state).toBe('island');
    s = next(s, { type: 'escape' });
    expect(s.state).toBe('world');
    s = next(s, { type: 'takeOff' });
    expect(s.state).toBe('headset');
  });
  it('skips the intro from the loader', () => {
    expect(next(start, { type: 'skip' }).state).toBe('world');
  });
  it('refuses unknown islands and actions', () => {
    const world = { state: 'world', island: null, item: null };
    expect(next(world, { type: 'enter', island: 'nowhere' })).toBe(world);
    expect(next(world, { type: 'dance' })).toBe(world);
    expect(next(world, { type: 'close' })).toBe(world);
  });
  it('steps round the islands in order', () => {
    expect(neighbour('projects', 1)).toBe('experience');
    expect(neighbour('projects', -1)).toBe('contact');
    expect(neighbour('contact', 1)).toBe('projects');
  });
});
