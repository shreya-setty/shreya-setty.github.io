import { expect, test } from '@playwright/test';

const SLUGS = ['projects', 'experience', 'earlier', 'education', 'skills', 'leadership', 'about', 'contact'];
const cam = (page) => page.evaluate(() => ({ ...window.__app.camera.cam }));
const state = (page) => page.evaluate(() => ({ ...window.__app.current }));
const settled = (page) => page.waitForFunction(() => window.__app && !window.__app.camera.moving);

test.beforeEach(async ({ page }) => {
  await page.goto('/?view=world');
  await settled(page);
});

test('keyboard alone opens every island', async ({ page }) => {
  for (const slug of SLUGS) {
    await page.locator(`#isle-${slug}`).focus();
    await page.keyboard.press('Enter');
    await settled(page);
    expect(await state(page)).toMatchObject({ state: 'island', island: slug });
    await expect(page).toHaveURL(new RegExp(`island=${slug}`));
    await page.keyboard.press('Escape');
    await settled(page);
    expect((await state(page)).state).toBe('world');
  }
});

test('square brackets step through the islands in order', async ({ page }) => {
  await page.locator('#map').focus();
  await page.keyboard.press(']');
  await settled(page);
  expect((await state(page)).island).toBe('projects');
  await page.keyboard.press(']');
  await settled(page);
  expect((await state(page)).island).toBe('experience');
  await page.keyboard.press('[');
  await settled(page);
  expect((await state(page)).island).toBe('projects');
});

test('Back and Forward restore states', async ({ page }) => {
  await page.locator('#isle-about').click();
  await settled(page);
  await page.locator('#next-island').click();
  await settled(page);
  expect((await state(page)).island).toBe('contact');
  await page.goBack();
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'about' });
  await page.goBack();
  await settled(page);
  expect((await state(page)).state).toBe('world');
  await page.goForward();
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'about' });
});

test('a pointer drag pans the map', async ({ page }) => {
  // At "Whole map" the sea already fits the screen, so zoom in first to have room to pan.
  await page.locator('#zoom-in').click();
  await settled(page);
  await page.locator('#zoom-in').click();
  await settled(page);
  const before = await cam(page);
  await page.mouse.move(700, 450);
  await page.mouse.down();
  await page.mouse.move(500, 380, { steps: 8 });
  await page.mouse.up();
  await settled(page);
  const after = await cam(page);
  expect(after.x).toBeGreaterThan(before.x + 60);
  expect(after.y).toBeGreaterThan(before.y + 20);
  expect(after.z).toBeCloseTo(before.z, 5);
});

test('the wheel zooms around the pointer', async ({ page }) => {
  const before = await cam(page);
  await page.mouse.move(300, 200);
  await page.mouse.wheel(0, -400);
  await settled(page);
  const after = await cam(page);
  expect(after.z).toBeGreaterThan(before.z * 1.5);
  expect(after.x).toBeLessThan(before.x);
});

test('zoom buttons and arrow keys work without dragging', async ({ page }) => {
  const before = await cam(page);
  await page.locator('#zoom-in').click();
  await settled(page);
  expect((await cam(page)).z).toBeGreaterThan(before.z);
  await page.locator('#map').focus();
  await page.keyboard.press('ArrowRight');
  await settled(page);
  expect((await cam(page)).x).toBeCloseTo(before.x + 120, 0);
  await page.keyboard.press('0');
  await settled(page);
  expect((await cam(page)).z).toBeCloseTo(before.z, 5);
});

test('clicking an island flies to it, and a deep link opens it directly', async ({ page }) => {
  const box = await page.locator('[data-art="skills"] img').first().boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await settled(page);
  expect((await state(page)).island).toBe('skills');
  await page.goto('/?island=education');
  await settled(page);
  expect(await state(page)).toMatchObject({ state: 'island', island: 'education' });
});

test('unknown URL values are ignored', async ({ page }) => {
  await page.goto('/?island=atlantis&item=%3Cscript%3E&view=moon');
  await page.waitForFunction(() => window.__app);
  expect((await state(page)).island).toBeNull();
});
