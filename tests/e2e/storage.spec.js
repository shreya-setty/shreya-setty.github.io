// docs/LEGAL.md 4.3 on the home page: a full journey, then every store must be empty and
// every request must have stayed on this site. The plain pages are covered in pages.spec.js.
import { expect, test } from '@playwright/test';
import { PINS } from '../../src/data/pins.js';

const stores = (page) => page.evaluate(async () => ({
  local: localStorage.length,
  session: sessionStorage.length,
  indexed: (await indexedDB.databases()).length,
  caches: (await caches.keys()).length,
  workers: (await navigator.serviceWorker.getRegistrations()).length,
  cookie: document.cookie,
}));
const EMPTY = { local: 0, session: 0, indexed: 0, caches: 0, workers: 0, cookie: '' };

test('a full journey stores nothing, stays on this site and breaks no security rule', async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL).origin;
  const outside = [];
  const errors = [];
  const cookieHeaders = [];
  context.on('request', (r) => {
    const url = new URL(r.url());
    if (url.protocol !== 'data:' && url.origin !== origin) outside.push(r.url());
  });
  context.on('response', (r) => { if (r.headers()['set-cookie']) cookieHeaders.push(r.url()); });
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective));
  });

  // Loader, then put the headset on.
  await page.goto('/');
  await page.locator('#loader').waitFor({ state: 'detached' });
  await page.locator('#put-on').click();
  await expect(page.locator('#map')).toHaveAttribute('data-state', 'world');
  await expect(page.locator('#headset-screen')).toBeHidden(); // the reveal has finished

  // Open an island and one of its pins.
  await page.locator('[data-go="projects"]').press('Enter');
  await page.locator('.isle[data-island="projects"] .pin[data-item="splat-lab"] summary').press('Enter');
  await expect(page.locator('#panel')).toBeVisible();
  await page.locator('#panel [data-denoise-input]').fill('60');

  // Every other pin, through the panel's Next button.
  const total = Object.values(PINS).flat().length;
  for (let i = 1; i < total; i += 1) await page.locator('#panel-next').click();
  await page.keyboard.press('Escape');

  // The menu, a search, a result, and the pause button.
  await page.locator('#menu-button').click();
  await page.locator('#search-input').fill('expresso');
  await expect(page.locator('#search-results li').first()).toBeVisible();
  await page.locator('#search-results li').first().click();
  await expect(page.locator('#panel')).toBeVisible();
  await page.locator('#menu-button').click();
  await page.locator('#pause-animations').click();
  await page.locator('#menu-close').click();

  // Easter egg, then take the headset off.
  await page.keyboard.press('Escape');
  await page.locator('[data-go="projects"]').press('Enter');
  const targets = page.locator('.mover.target');
  for (let i = 0; i < 5; i += 1) await targets.nth(i).dispatchEvent('click');
  await page.locator('#take-off').click();

  expect(await stores(page)).toEqual(EMPTY);
  expect(await context.cookies()).toEqual([]);
  expect(cookieHeaders).toEqual([]);
  expect(outside).toEqual([]);
  expect(await page.evaluate(() => window.__csp)).toEqual([]);
  expect(errors).toEqual([]);
});
