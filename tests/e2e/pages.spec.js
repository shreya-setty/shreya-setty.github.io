import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pages } from '../../src/data/pages.js';

const PATHS = [
  '/', '/info/', '/work/splats/', '/work/harbour/', '/work/gallery/', '/contact/',
  '/privacy/', '/cookies/', '/terms/', '/refunds/', '/accessibility/', '/credits/',
];
const PLAIN = Object.values(pages).filter((p) => p.path !== '/' && p.path !== '/404');
const CASES = [
  ['/work/splats/', 'splat-lab'],
  ['/work/harbour/', 'star-crane'],
  ['/work/gallery/', 'arcade-booth'],
];

for (const path of PATHS) {
  test(`${path} loads with one h1 and a footer`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-IE');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  });
}

for (const entry of PLAIN) {
  test(`${entry.path} has its title, share tags and finished text`, async ({ page }) => {
    await page.goto(entry.path);
    await expect(page).toHaveTitle(entry.title);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', entry.title);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.png$/);
    await expect(page.locator('footer.site-footer')).toBeVisible();
    await expect(page.getByText('being built')).toHaveCount(0);
    expect(await page.content()).not.toMatch(/lorem|TODO|\[Builder/);
  });

  test(`${entry.path}: every internal link and picture works`, async ({ page, request }) => {
    await page.goto(entry.path);
    const urls = await page.locator('a[href^="/"], img[src^="/"]').evaluateAll((nodes) =>
      nodes.map((n) => n.getAttribute('href') || n.getAttribute('src')));
    for (const url of new Set(urls)) expect((await request.get(url)).status(), url).toBe(200);
    const anchors = await page.locator('a[href^="#"]').evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')));
    for (const anchor of anchors) await expect(page.locator(anchor), anchor).toHaveCount(1);
    for (const image of await page.locator('img').all()) {
      expect(await image.getAttribute('alt')).toBeTruthy();
    }
  });

  test(`${entry.path} has no serious axe problems and no sideways scroll at 320 px`, async ({ page }) => {
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(entry.path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.filter((v) => ['serious', 'critical'].includes(v.impact))).toEqual([]);
    await page.setViewportSize({ width: 320, height: 700 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(errors).toEqual([]);
  });
}

for (const [path, item] of CASES) {
  test(`${path} links back to its pin and carries structured data`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Back to the Map', exact: true }))
      .toHaveAttribute('href', `/?island=projects&item=${item}`);
    await expect(page.getByRole('link', { name: 'Ask Me About This Project' })).toHaveAttribute('href', '/contact/');
    const data = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(data.map((d) => JSON.parse(d)['@type'])).toEqual(['BreadcrumbList', 'CreativeWork']);
  });
}

test('the front page carries WebSite and Person data', async ({ page }) => {
  await page.goto('/');
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(data.map((d) => JSON.parse(d)['@type'])).toEqual(['WebSite', 'Person']);
});

test('the contact page has no form and no phone link', async ({ page }) => {
  await page.goto('/contact/');
  await expect(page.locator('form, input, textarea')).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Write to Me' })).toHaveAttribute('href', 'mailto:settys@tcd.ie');
});

test('the sharing picture, icons and llms.txt are served', async ({ request }) => {
  for (const path of ['/og.png', '/icon.svg', '/favicon.ico', '/apple-touch-icon.png', '/llms.txt']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('a missing page is a real 404', async ({ page }) => {
  const response = await page.goto('/no-such-island/');
  expect(response.status()).toBe(404);
  await expect(page.getByText('This island isn’t on the map.')).toBeVisible();
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page).toHaveTitle(pages.notFound.title);
});

test('the first Tab stop is the skip link', async ({ page }) => {
  await page.goto('/info/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText('Skip to Content');
});

test('plain pages store nothing on the device', async ({ page, context }) => {
  for (const entry of PLAIN) await page.goto(entry.path);
  expect(await context.cookies()).toEqual([]);
  const stored = await page.evaluate(async () => [
    localStorage.length, sessionStorage.length,
    (await indexedDB.databases()).length, (await caches.keys()).length,
    (await navigator.serviceWorker.getRegistrations()).length,
  ]);
  expect(stored).toEqual([0, 0, 0, 0, 0]);
});

test('every request stays on this site', async ({ page }) => {
  const outside = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.hostname !== 'localhost') outside.push(request.url());
  });
  for (const path of PATHS) await page.goto(path);
  expect(outside).toEqual([]);
});
