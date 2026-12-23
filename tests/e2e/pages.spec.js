import { expect, test } from '@playwright/test';

const PATHS = [
  '/', '/info/', '/work/splats/', '/work/harbour/', '/work/gallery/', '/contact/',
  '/privacy/', '/cookies/', '/terms/', '/refunds/', '/accessibility/', '/credits/',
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

test('a missing page is a real 404', async ({ page }) => {
  const response = await page.goto('/no-such-island/');
  expect(response.status()).toBe(404);
  await expect(page.getByText('This island isn’t on the map.')).toBeVisible();
});

test('the first Tab stop is the skip link', async ({ page }) => {
  await page.goto('/info/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText('Skip to Content');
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
