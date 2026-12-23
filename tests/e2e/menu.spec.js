import { expect, test } from '@playwright/test';

const settled = (page) => page.waitForFunction(() => window.__app && !window.__app.camera.moving);
const state = (page) => page.evaluate(() => ({ ...window.__app.current }));

test.beforeEach(async ({ page }) => {
  await page.goto('/?view=world');
  await settled(page);
});

test('MENU opens a modal; Escape closes it and focus returns to MENU', async ({ page }) => {
  await page.locator('#menu-button').click();
  await expect(page.locator('#menu')).toBeVisible();
  await expect(page.locator('#search-input')).toBeFocused();
  await expect(page.locator('.menu-islands a')).toHaveCount(8);
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu')).toBeHidden();
  await expect(page.locator('#menu-button')).toBeFocused();
  // Escape went to the menu, not the map.
  expect((await state(page)).state).toBe('world');
});

test('choosing an island closes the menu and flies there', async ({ page }) => {
  await page.locator('#menu-button').click();
  await page.locator('[data-menu-island="education"]').click();
  await expect(page.locator('#menu')).toBeHidden();
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'education' });
});

test('search forgives a typo; Enter flies to the island and opens the panel', async ({ page }) => {
  await page.locator('#menu-button').click();
  await page.locator('#search-input').fill('gausian');
  await expect(page.locator('#search-results li').first()).toContainText('Gaussian Splatting');
  await expect(page.locator('#search-count')).toContainText(/result/);
  await page.keyboard.press('Enter');
  await expect(page.locator('#menu')).toBeHidden();
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'panel', island: 'projects', item: 'splat-lab' });
  await expect(page.locator('#panel .panel-title')).toContainText('Gaussian Splatting');
  // It now shows under "Recently viewed".
  await page.locator('#menu-button').click();
  await expect(page.locator('#recent-list a')).toHaveCount(1);
  await expect(page.locator('#recent-list a')).toContainText('Gaussian Splatting');
});

test('arrow keys move through results, and an empty result offers three words to try', async ({ page }) => {
  await page.locator('#menu-button').click();
  await page.locator('#search-input').fill('star');
  await expect(page.locator('#search-results li').first()).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('#search-results li').nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.locator('#search-input').fill('zzzzqqqq');
  await expect(page.locator('#search-empty')).toBeVisible();
  await expect(page.locator('#search-empty')).toContainText('Nothing called that on the map.');
  await page.locator('[data-try="coffee"]').click();
  await expect(page.locator('#search-results li').first()).toBeVisible();
});

test('Pause animations stops every loop', async ({ page }) => {
  const running = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length);
  expect(await running()).toBeGreaterThan(20);
  await page.locator('#menu-button').click();
  await page.locator('#pause-animations').click();
  await expect(page.locator('#pause-animations')).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  expect(await running()).toBe(0);
  const train = () => page.evaluate(() => document.querySelector('.mover.train').style.transform);
  const before = await train();
  await page.waitForTimeout(700);
  expect(await train()).toBe(before);
});

test('opening a pin on every island shows the thank-you once', async ({ page }) => {
  const firstPins = await page.evaluate(() => Object.entries(window.__app.items).map(([island, items]) => [island, items[0]]));
  expect(firstPins).toHaveLength(8);
  for (const [island, item] of firstPins) {
    await page.evaluate(([i, p]) => window.__app.go({ type: 'open', island: i, item: p }), [island, item]);
  }
  await expect(page.locator('#toast')).toBeVisible();
  await expect(page.locator('#toast')).toHaveText('You’ve seen every island. Thanks for exploring.');
});
