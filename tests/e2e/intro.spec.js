import { expect, test } from '@playwright/test';

const ready = (page) => page.waitForFunction(() => window.__app);
const state = (page) => page.evaluate(() => window.__app.current.state);
const inWorld = (page) => page.waitForFunction(() => window.__app?.current.state === 'world' && document.getElementById('headset-screen').hidden);

test('the journey by mouse: loader, headset, put it on, take it off', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#loader')).toBeVisible();
  await expect(page.locator('.loader-title')).toContainText('Hang on while Shreya’s world loads');
  await ready(page);
  await expect(page.locator('#loader')).toHaveCount(0);
  expect(await state(page)).toBe('headset');
  await expect(page.locator('#headset')).toBeVisible();
  await expect(page.locator('#put-on')).toBeFocused();
  await page.locator('#put-on').click();
  await inWorld(page);
  await expect(page).toHaveURL(/\?view=world$/);
  await expect(page.locator('h1')).toBeFocused();
  await expect(page.locator('#hint')).toBeVisible();
  await expect(page.locator('#isle-projects')).toBeVisible();
  await page.locator('#take-off').click();
  await page.waitForFunction(() => window.__app.current.state === 'headset' && !document.querySelector('.stage').classList.contains('revealing'));
  await expect(page.locator('#put-on')).toBeFocused();
  await expect(page.locator('#isle-projects')).toBeHidden();
  await page.goBack();
  await inWorld(page);
});

test('the journey by keyboard, and clicking the headset itself', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await page.keyboard.press('Enter');
  await inWorld(page);
  await page.goto('/');
  await ready(page);
  await page.keyboard.press('ArrowDown');
  await inWorld(page);
  await page.goto('/');
  await ready(page);
  await page.locator('#headset-move').click();
  // A second key press during the reveal skips to its end.
  await page.keyboard.press('Enter');
  await inWorld(page);
});

test('scrolling down on the headset puts it on', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await page.mouse.move(600, 400);
  await page.mouse.wheel(0, 120);
  await inWorld(page);
});

test('with reduced motion the headset cross-fades to the world', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await ready(page);
  expect(await page.locator('#loader-letters .l').count()).toBe(0);
  await page.locator('#put-on').click();
  await inWorld(page);
  await expect(page.locator('#isle-projects')).toBeVisible();
  await page.locator('#take-off').click();
  await expect(page.locator('#put-on')).toBeFocused();
});

test('a deep link skips the loader animation and the headset', async ({ page }) => {
  await page.goto('/?island=projects&item=star-crane');
  await ready(page);
  expect(await state(page)).toBe('panel');
  await expect(page.locator('#headset-screen')).toBeHidden();
  await expect(page.locator('#panel .panel-title')).toHaveText('Celestial Constellation Harbour');
});

test('on a slow connection the percentage is real and Skip Intro works at any point', async ({ page }) => {
  let release;
  const held = new Promise((resolve) => { release = resolve; });
  await page.route('**/art/island-*', async (route) => { await held; await route.continue(); });
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('#loader-count')).not.toHaveText('0%');
  await page.waitForTimeout(900);
  // Art is still held back, so the count must not have reached 100 and the loader stays.
  const shown = parseInt(await page.locator('#loader-count').textContent(), 10);
  expect(shown).toBeGreaterThan(0);
  expect(shown).toBeLessThan(100);
  await page.locator('#skip-intro').click();
  await expect(page.locator('#loader')).toBeVisible();
  release();
  await inWorld(page);
  await expect(page.locator('#loader')).toHaveCount(0);
  await expect(page.locator('#loader-status')).toHaveCount(0);
});

test('without JavaScript there is no loader or headset in the way', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('#loader')).toBeHidden();
  await expect(page.locator('#headset-screen')).toBeHidden();
  await expect(page.locator('#isle-projects')).toBeVisible();
  await context.close();
});
