import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

const settled = (page) => page.waitForFunction(() => window.__app && !window.__app.camera.moving);
const state = (page) => page.evaluate(() => ({ ...window.__app.current }));

test('a deep link on a phone opens the bottom sheet; Expand, the handle and Close all work', async ({ page }) => {
  await page.goto('/?island=about&item=espresso');
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'panel', island: 'about', item: 'espresso' });
  const panel = page.locator('#panel');
  await expect(panel).toBeVisible();
  const box = await panel.boundingBox();
  expect(Math.round(box.x)).toBe(0);
  expect(Math.round(box.width)).toBe(375);
  expect(box.height / 812).toBeGreaterThan(0.5);
  expect(box.height / 812).toBeLessThan(0.6);
  // Nothing in the sheet is wider than the screen.
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  await page.locator('#panel-expand').tap();
  await expect(panel).toHaveClass(/tall/);
  await expect(page.locator('#panel-handle')).toHaveAccessibleName('Resize panel');
  await page.locator('#panel-handle').tap();
  await expect(panel).not.toHaveClass(/tall/);
  await page.locator('#panel-close').tap();
  await settled(page);
  await expect(panel).toBeHidden();
  expect((await state(page)).state).toBe('island');
});

test('the pinned bar: Islands opens the menu at the islands, Quick Version is a link, zoom works', async ({ page }) => {
  await page.goto('/?view=world');
  await settled(page);
  await expect(page.locator('#quick-link')).toBeVisible();
  await expect(page.locator('#zoom-in')).toBeVisible();
  const z = await page.evaluate(() => window.__app.camera.cam.z);
  await page.locator('#zoom-in').tap();
  await settled(page);
  expect(await page.evaluate(() => window.__app.camera.cam.z)).toBeGreaterThan(z);
  await page.locator('#islands-button').tap();
  await expect(page.locator('#menu')).toBeVisible();
  await expect(page.locator('[data-menu-island="projects"]')).toBeFocused();
  // The search field is not focused on phones, so no keyboard jumps up.
  await expect(page.locator('#search-input')).not.toBeFocused();
  await page.locator('[data-menu-island="skills"]').tap();
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'skills' });
});

test('tapping a label flies to the island, and every control is at least 44 px', async ({ page }) => {
  await page.goto('/?view=world');
  await settled(page);
  await page.locator('#isle-experience').tap();
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'experience' });
  const small = await page.evaluate(() => [...document.querySelectorAll('.stage button, .stage a, .stage summary')]
    .filter((el) => el.offsetParent && getComputedStyle(el).visibility !== 'hidden')
    .map((el) => {
      const r = el.getBoundingClientRect();
      const after = getComputedStyle(el, '::after');
      const grow = after.content !== 'none' && after.position === 'absolute' ? -2 * parseFloat(after.top || 0) : 0;
      const scale = el.offsetHeight ? r.height / el.offsetHeight : 1;
      return { id: el.id || el.className, w: r.width + grow * scale, h: r.height + grow * scale };
    })
    .filter((b) => b.w > 0 && (b.h < 43.5 || b.w < 43.5)));
  expect(small).toEqual([]);
});

test('the headset fills most of the width and Put It On is pinned near the bottom', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__app);
  const headset = await page.locator('#headset').boundingBox();
  expect(headset.width / 375).toBeGreaterThan(0.85);
  const button = await page.locator('#put-on').boundingBox();
  expect(button.y + button.height).toBeGreaterThan(812 - 110);
  await page.locator('#put-on').tap();
  await page.waitForFunction(() => window.__app.current.state === 'world' && document.getElementById('headset-screen').hidden);
});
