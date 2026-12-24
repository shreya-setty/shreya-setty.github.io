import { describe, expect, it } from 'vitest';
import {
  bound, fitCamera, flightAt, flightTime, islandAt, islandCamera, layoutScale, markScale, minZoom,
  skyTransform, toScreen, toWorld, wheelFactor, worldTransform, zoomAround, FLOOR_ZOOM, MAX_ZOOM,
} from '../../src/scripts/camera-math.js';
import { ISLANDS, WORLD } from '../../src/data/islands.js';

const VW = 1440;
const VH = 900;

describe('camera', () => {
  it('zooms around a point: the world point under the pointer stays there', () => {
    const cam = { x: 2300, y: 1700, z: 0.5 };
    for (const [sx, sy] of [[100, 80], [720, 450], [1300, 860]]) {
      const before = toWorld(cam, sx, sy, VW, VH);
      const zoomed = zoomAround(cam, sx, sy, 1.7, VW, VH);
      const after = toWorld(zoomed, sx, sy, VW, VH);
      expect(after.x).toBeCloseTo(before.x, 6);
      expect(after.y).toBeCloseTo(before.y, 6);
      expect(zoomed.z).toBeCloseTo(0.85, 6);
    }
  });
  it('never zooms past its limits', () => {
    const cam = { x: 3000, y: 2000, z: 2.9 };
    expect(zoomAround(cam, 10, 10, 4, VW, VH).z).toBe(MAX_ZOOM);
    expect(zoomAround(cam, 10, 10, 0.0001, VW, VH).z).toBe(minZoom(VW, VH));
    expect(minZoom(320, 568)).toBe(0.15);
  });
  it('keeps the centre inside the world box', () => {
    expect(bound({ x: -500, y: 99999, z: 1 }, VW, VH)).toEqual({ x: 0, y: WORLD.h, z: 1 });
  });
  it('screen and world conversions undo each other', () => {
    const cam = { x: 1234, y: 2345, z: 1.3 };
    const w = toWorld(cam, 333, 444, VW, VH);
    const s = toScreen(cam, w.x, w.y, VW, VH);
    expect(s.x).toBeCloseTo(333, 6);
    expect(s.y).toBeCloseTo(444, 6);
  });
  it('fly-to starts and ends exactly on its cameras', () => {
    const from = fitCamera(VW, VH);
    const to = islandCamera(ISLANDS[7], VW, VH);
    expect(flightAt(from, to, 0)).toEqual(from);
    expect(flightAt(from, to, 1)).toEqual(to);
  });
  it('long flights dip the zoom in the middle, short ones do not', () => {
    const a = { x: 1000, y: 1000, z: 1 };
    const far = { x: 4000, y: 3000, z: 1 };
    expect(flightAt(a, far, 0.5).z).toBeCloseTo(0.85, 6);
    expect(flightAt(a, { ...a }, 0.5).z).toBeCloseTo(1, 6);
    expect(flightTime(a, far)).toBeGreaterThan(1);
    expect(flightTime(a, far)).toBeLessThanOrEqual(1.4);
  });
  it('frames every island inside the screen', () => {
    for (const island of ISLANDS) {
      for (const [vw, vh] of [[375, 812], [768, 1024], [1440, 900]]) {
        const cam = islandCamera(island, vw, vh);
        expect(cam.z).toBeLessThanOrEqual(MAX_ZOOM);
        expect(island.w * cam.z).toBeLessThanOrEqual(Math.max(vw, island.w * 0.15) + 0.001);
      }
    }
  });
  it('wheel zoom follows the formula, doubled for pinch', () => {
    expect(wheelFactor(100)).toBeCloseTo(Math.exp(-0.15), 9);
    expect(wheelFactor(100, true)).toBeCloseTo(Math.exp(-0.3), 9);
  });
  it('marks stay between 0.8 and 1.2 of their natural size on screen', () => {
    for (const z of [0.15, 0.3, 0.7, 1.5, 3]) {
      const onScreen = markScale(z) * z;
      expect(onScreen).toBeGreaterThanOrEqual(0.8 - 1e-9);
      expect(onScreen).toBeLessThanOrEqual(1.2 + 1e-9);
    }
  });
  it('lays the world out near the size it is shown, never much bigger', () => {
    // What a phone has to paint is the screen divided by (zoom / layout step), squared.
    for (let z = FLOOR_ZOOM; z <= 1; z += 0.01) {
      const shown = z / layoutScale(z);
      expect(shown).toBeGreaterThan(0.5 - 1e-9);
      expect(shown).toBeLessThanOrEqual(1 + 1e-9);
    }
    for (const z of [1.01, 1.6, MAX_ZOOM]) expect(layoutScale(z)).toBe(1);
  });
  it('keeps its layout step while the zoom hovers on a boundary', () => {
    expect(layoutScale(0.26, 0.25)).toBe(0.25);
    expect(layoutScale(0.24, 0.5)).toBe(0.5);
    expect(layoutScale(0.3, 0.25)).toBe(0.5);
    expect(layoutScale(0.2, 0.5)).toBe(0.25);
    expect(layoutScale(0.4, 1)).toBe(0.5);
    expect(layoutScale(1.1, 0.5)).toBe(1);
    // Wherever it started, it never strays far from the size shown.
    for (const from of [0.25, 0.5, 1]) {
      for (let z = FLOOR_ZOOM; z <= MAX_ZOOM; z += 0.01) {
        const shown = z / layoutScale(z, from);
        if (z <= 1) expect(shown).toBeGreaterThanOrEqual(0.45 - 1e-9);
        if (layoutScale(z, from) < 1) expect(shown).toBeLessThanOrEqual(1.15 + 1e-9);
      }
    }
  });
  it('puts a world point at the same screen place whatever the layout step', () => {
    const c = { x: 1700, y: 1100, z: 0.3 };
    const at = (text, r, wx, wy) => {
      const [, px, py, scale] = text.match(/translate3d\(([-\d.]+)%, ([-\d.]+)%, 0\) scale\(([\d.]+)\)/).map(Number);
      return [(px / 100) * WORLD.w * r + wx * r * scale, (py / 100) * WORLD.h * r + wy * r * scale];
    };
    const want = toScreen(c, 900, 700, 390, 844);
    for (const r of [0.25, 0.5, 1]) {
      const [x, y] = at(worldTransform(c, 390, 844, r), r, 900, 700);
      expect(x).toBeCloseTo(want.x, 1);
      expect(y).toBeCloseTo(want.y, 1);
      // The sky keeps its depth: 1.12 times as far from the centre, zoomed by z^1.05.
      const skyZ = c.z ** 1.05;
      const skyWant = [
        390 / 2 - (WORLD.w / 2) * skyZ - (c.x - WORLD.w / 2) * c.z * 1.12 + 900 * skyZ,
        844 / 2 - (WORLD.h / 2) * skyZ - (c.y - WORLD.h / 2) * c.z * 1.12 + 700 * skyZ,
      ];
      const sky = at(skyTransform(c, 390, 844, true, r), r, 900, 700);
      expect(sky[0]).toBeCloseTo(skyWant[0], 1);
      expect(sky[1]).toBeCloseTo(skyWant[1], 1);
      expect(Math.abs(sky[0] - x)).toBeGreaterThan(1);
      // With depth off (reduced motion) the sky moves with the world.
      const flat = at(skyTransform(c, 390, 844, false, r), r, 900, 700);
      expect(flat[0]).toBeCloseTo(want.x, 1);
    }
  });
  it('finds the island under a point', () => {
    expect(islandAt(ISLANDS, ISLANDS[0].x, ISLANDS[0].y).slug).toBe('projects');
    expect(islandAt(ISLANDS, 100, 100)).toBeNull();
  });
});
