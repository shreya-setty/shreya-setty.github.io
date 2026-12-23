import { expect, test } from '@playwright/test';

const settled = (page) => page.waitForFunction(() => window.__app && !window.__app.camera.moving);
const state = (page) => page.evaluate(() => ({ ...window.__app.current }));

test.beforeEach(async ({ page }) => {
  await page.goto('/?island=projects');
  await settled(page);
});

test('every pin on Projects opens its own panel', async ({ page }) => {
  const pins = page.locator('.isle[data-island="projects"] .pin');
  await expect(pins).toHaveCount(9);
  for (const item of ['splat-lab', 'tripod', 'gpu', 'depth', 'star-crane', 'lighthouse', 'arcade-booth', 'team', 'desk']) {
    await page.locator(`.pin[data-item="${item}"] summary`).focus();
    await page.keyboard.press('Enter');
    await settled(page);
    expect(await state(page)).toMatchObject({ state: 'panel', island: 'projects', item });
    const name = await page.locator(`.pin[data-item="${item}"] .pin-name`).textContent();
    await expect(page.locator('#panel .panel-title')).toHaveText(name);
    await expect(page.locator('#panel .panel-title')).toBeFocused();
    await page.keyboard.press('Escape');
    await settled(page);
    await expect(page.locator('#panel')).toBeHidden();
    await expect(page.locator(`.pin[data-item="${item}"] summary`)).toBeFocused();
  }
});

test('Prev and Next walk the pins in reading order and then on to the next island', async ({ page }) => {
  const expected = await page.locator('.isle[data-island="projects"] .pin').evaluateAll((pins) => pins.map((p) => p.dataset.item));
  await page.locator(`.pin[data-item="${expected[0]}"] summary`).click();
  await settled(page);
  for (const item of expected.slice(1)) {
    await page.locator('#panel-next').click();
    await settled(page);
    expect((await state(page)).item).toBe(item);
  }
  await page.locator('#panel-prev').click();
  await settled(page);
  expect((await state(page)).item).toBe(expected[expected.length - 2]);
});

test('a deep link opens the panel, and Back closes it', async ({ page }) => {
  await page.goto('/?island=projects&item=star-crane');
  await settled(page);
  await expect(page.locator('#panel .panel-title')).toHaveText('Celestial Constellation Harbour');
  await expect(page.locator('#panel a.btn')).toHaveAttribute('href', '/work/harbour/');
  await page.locator('#panel-close').click();
  await settled(page);
  expect((await state(page)).state).toBe('island');
});

test('the denoise slider moves the dots by keyboard, and the measured text never changes', async ({ page }) => {
  await page.locator('.pin[data-item="splat-lab"] summary').click();
  await settled(page);
  const result = page.locator('#panel .fixed-result');
  const before = await result.textContent();
  expect(before).toContain('1.5');
  expect(before).toContain('2.6');
  const dot = page.locator('#panel [data-denoise] rect').first();
  const startX = await dot.getAttribute('x');
  const slider = page.locator('#panel input[type="range"]');
  await slider.focus();
  await page.keyboard.press('End');
  await expect(slider).toHaveValue('100');
  const clean = (await dot.getAttribute('data-c')).split(',');
  expect(await dot.getAttribute('x')).toBe(clean[0]);
  expect((await dot.getAttribute('fill')).toLowerCase()).toBe(clean[2].toLowerCase());
  await page.keyboard.press('Home');
  expect(await dot.getAttribute('x')).toBe(startX);
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('5');
  await page.keyboard.press('PageUp');
  await expect(slider).toHaveValue('25');
  expect(await result.textContent()).toBe(before);
  // Only the two measured values appear anywhere in the panel.
  const numbers = (await page.locator('#panel').innerText()).match(/\d+(\.\d+)?\s*dB/g) || [];
  expect(new Set(numbers.map((n) => n.replace(/\s/g, '')))).toEqual(new Set(['1.5dB', '2.6dB']));
});

test('pins only show on the island you are on', async ({ page }) => {
  await expect(page.locator('.pin[data-item="splat-lab"] summary')).toBeVisible();
  await page.keyboard.press('Escape');
  await settled(page);
  await expect(page.locator('.pin[data-item="splat-lab"] summary')).toBeHidden();
});

test('knocking down five Arcade targets shows the reward once', async ({ page }) => {
  for (let k = 1; k <= 5; k += 1) await page.evaluate((n) => window.__app.onTarget(document.getElementById(`m-projects-target-${n}`)), k);
  await expect(page.locator('#toast')).toHaveText('5 for 5. Nice aim.');
  await expect(page.locator('.mover.target.hit')).toHaveCount(5);
});

test('a target can be knocked down with a real click', async ({ page }) => {
  await page.evaluate(() => document.documentElement.classList.add('paused'));
  const box = await page.locator('#m-projects-target-3').boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page.locator('#m-projects-target-3')).toHaveClass(/hit/);
});
