import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('without JavaScript the home page is a picture of the map and every island as a readable section', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#loader')).toBeHidden();
  await expect(page.locator('#headset-screen')).toBeHidden();
  const picture = page.locator('img.overview');
  await expect(picture).toBeVisible();
  await expect(picture).toHaveAttribute('alt', /eight islands: Projects, Work Experience, Earlier Work, Education, Skills, Leadership, About Me, Contact/);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.isle h2')).toHaveCount(8);
  for (const name of ['Projects', 'Work Experience', 'Earlier Work', 'Education', 'Skills', 'Leadership', 'About Me', 'Contact']) {
    await expect(page.locator('.isle h2', { hasText: name }).first()).toBeVisible();
  }
  // Pins are <details>: closed they show their name, open they show the panel's text and links.
  const pin = page.locator('.pin[data-item="star-crane"]');
  await expect(pin.locator('summary')).toBeVisible();
  await expect(pin.locator('.pin-body')).toBeHidden();
  await pin.locator('summary').click();
  await expect(pin.locator('.pin-body')).toBeVisible();
  await expect(pin.locator('.pin-body a.btn')).toHaveAttribute('href', '/work/harbour/');
  // The page scrolls as a document and nothing is wider than the screen.
  const size = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, vw: innerWidth }));
  expect(size.h).toBeGreaterThan(1500);
  expect(size.w).toBeLessThanOrEqual(size.vw);
});

test('without JavaScript every link on the home page leads somewhere', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page.locator('main a[href^="/"]').evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href').split('#')[0]))]);
  expect(hrefs.length).toBeGreaterThan(5);
  for (const href of hrefs) expect((await request.get(href)).status(), href).toBe(200);
  await page.locator('#menu-button').click();
  await expect(page).toHaveURL(/\/info\/$/);
});
