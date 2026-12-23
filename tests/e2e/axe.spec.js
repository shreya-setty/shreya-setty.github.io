import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = ['/info/', '/work/splats/', '/work/harbour/', '/work/gallery/', '/contact/', '/privacy/', '/cookies/', '/terms/', '/refunds/', '/accessibility/', '/credits/', '/nope/'];
const settled = (page) => page.waitForFunction(() => window.__app && !window.__app.camera.moving);

async function check(page, label) {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  expect(bad, label).toEqual([]);
}

for (const path of PAGES) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path);
    await check(page, path);
  });
}

test('axe: the headset screen', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__app);
  await check(page, 'headset');
});

test('axe: the world, an island, an open panel and the menu', async ({ page }) => {
  await page.goto('/?view=world');
  await settled(page);
  await check(page, 'world');
  await page.goto('/?island=projects');
  await settled(page);
  await check(page, 'island');
  await page.goto('/?island=projects&item=splat-lab');
  await settled(page);
  await check(page, 'panel');
  await page.locator('#menu-button').click();
  await page.waitForTimeout(450);
  await check(page, 'menu');
});

test('axe: the phone view with the sheet open', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto('/?island=about&item=espresso');
  await settled(page);
  await check(page, 'phone panel');
  await context.close();
});

test('axe: the home page without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  // axe needs scripts, so check the same document with scripts allowed but the .js class removed.
  await context.close();
  const again = await browser.newContext();
  const page2 = await again.newPage();
  await page2.route('**/js-on.js', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));
  await page2.route('**/_astro/*.js', (route) => route.abort());
  await page2.goto('/');
  await check(page2, 'no-js home');
  await again.close();
});
