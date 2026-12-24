// The world is laid out at half or quarter size when it is shown small, so a phone does not
// have to paint it at full size and run out of memory (BUILD-LOG, "The map on phones").
// Nothing on screen may move or change size when the layout step changes.
import { expect, test } from '@playwright/test';

const ZOOMS = [0.16, 0.24, 0.3, 0.46, 0.62, 0.97, 1.6, 0.46, 0.2];
const at = (page, z) => page.evaluate((zoom) => {
  const { camera } = window.__app;
  camera.stop();
  camera.set({ x: 1700, y: 1100, z: zoom }, { loose: true });
  const box = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; };
  const world = document.getElementById('world');
  const still = document.querySelector('.island-art[data-art="projects"] > img');
  const label = document.getElementById('isle-projects');
  const cam = camera.cam;
  const want = (x, y) => [camera.vw / 2 + (x - cam.x) * cam.z, camera.vh / 2 + (y - cam.y) * cam.z];
  return {
    step: camera.layout,
    shown: cam.z / camera.layout,
    world: box(world),
    wantWorld: [...want(0, 0), parseFloat(world.style.width) * cam.z, parseFloat(world.style.height) * cam.z],
    still: box(still),
    label: box(label),
    labelFont: parseFloat(getComputedStyle(label).fontSize),
    hit: (() => { const [x, y, w, h] = box(label); const el = document.elementFromPoint(x + w / 2, y + h / 2); return !!el && (el === label || label.contains(el)); })(),
  };
}, z);

for (const size of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
  test(`nothing moves when the layout step changes, at ${size.width} px`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('/?view=world');
    await page.waitForFunction(() => window.__app && !window.__app.camera.moving);
    const first = {};
    const steps = new Set();
    for (const z of ZOOMS) {
      const now = await at(page, z);
      steps.add(now.step);
      // The world sits where the camera says, and is laid out near the size it is shown.
      now.world.forEach((v, i) => expect(Math.abs(v - now.wantWorld[i]), `world box at zoom ${z}`).toBeLessThan(1));
      if (z <= 1) expect(now.shown).toBeGreaterThanOrEqual(0.45);
      // Label text is always laid out at its real size, and the label can be pressed.
      expect(now.labelFont).toBeCloseTo(15, 0);
      if (z < 1) expect(now.hit, `label under the pointer at zoom ${z}`).toBe(true);
      // The same zoom reached from a different step gives the same picture.
      if (first[z]) {
        for (const key of ['still', 'label']) now[key].forEach((v, i) => expect(Math.abs(v - first[z][key][i]), `${key} at zoom ${z}`).toBeLessThan(1));
      } else first[z] = now;
    }
    // A wide screen never zooms out far enough to need the quarter step.
    expect([...steps].sort()).toEqual(size.width < 500 ? [0.25, 0.5, 1] : [0.5, 1]);
  });
}
