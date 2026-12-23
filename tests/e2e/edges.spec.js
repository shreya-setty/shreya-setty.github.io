// Edge cases from DESIGN.md 18.8 that can be automated.
import { expect, test } from '@playwright/test';

const settled = (page) => page.waitForFunction(() => window.__app && !window.__app.camera.moving);
const state = (page) => page.evaluate(() => ({ ...window.__app.current }));

test('Back after a panel, after three islands, and after the menu', async ({ page }) => {
  await page.goto('/?view=world');
  await settled(page);
  for (const slug of ['projects', 'education', 'about']) {
    await page.evaluate((s) => window.__app.go({ type: 'enter', island: s }), slug);
    await settled(page);
  }
  await page.locator('.isle[data-island="about"] .pin summary').first().focus();
  await page.keyboard.press('Enter');
  await settled(page);
  expect((await state(page)).state).toBe('panel');
  await page.goBack(); await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'about' });
  await page.goBack(); await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'education' });
  await page.goBack(); await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'projects' });
  // The menu adds no history entry: Back after closing it still walks the map.
  await page.locator('#menu-button').click();
  await page.keyboard.press('Escape');
  await page.goBack(); await settled(page);
  expect((await state(page)).state).toBe('world');
});

test('resizing from 1440 to 375 px with a panel open keeps the panel usable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?island=projects&item=splat-lab');
  await settled(page);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.waitForTimeout(400);
  const box = await page.locator('#panel').boundingBox();
  expect(Math.round(box.width)).toBe(375);
  expect(box.y).toBeGreaterThan(300);
  await expect(page.locator('#panel-close')).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  expect((await state(page)).state).toBe('panel');
});

test('one island picture failing and the fonts being blocked do not stop the page', async ({ page }) => {
  await page.route('**/art/island-skills*', (route) => route.fulfill({ status: 404, body: '' }));
  await page.route('**/*.woff2', (route) => route.abort());
  await page.goto('/');
  await page.waitForFunction(() => window.__app);
  await expect(page.locator('#loader')).toHaveCount(0);
  await page.locator('#put-on').click();
  await page.waitForFunction(() => window.__app.current.state === 'world' && document.getElementById('headset-screen').hidden);
  await expect(page.locator('#isle-skills')).toBeVisible();
});

test('search copes with an empty string, 200 characters, accents and right-to-left text', async ({ page }) => {
  await page.goto('/?view=world');
  await settled(page);
  await page.locator('#menu-button').click();
  const input = page.locator('#search-input');
  for (const text of ['   ', 'x'.repeat(200), 'café', 'مرحبا بالعالم', '<img src=x onerror=alert(1)>']) {
    await input.fill(text);
    await page.waitForTimeout(200);
    await expect(page.locator('#menu')).toBeVisible();
  }
  await input.fill('café');
  await expect(page.locator('#search-results li').first()).toBeVisible();
  expect(await page.evaluate(() => document.querySelectorAll('#search-results img').length)).toBe(0);
});

test('keyboard only: from the loader to a case study and back to the same pin', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__app);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__app.current.state === 'world' && document.getElementById('headset-screen').hidden);
  await page.locator('#isle-projects').focus();
  await page.keyboard.press('Enter');
  await settled(page);
  await page.locator('.pin[data-item="arcade-booth"] summary').focus();
  await page.keyboard.press('Enter');
  await settled(page);
  await page.locator('#panel a.btn').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/gallery\/$/);
  await page.goBack();
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'panel', island: 'projects', item: 'arcade-booth' });
});
