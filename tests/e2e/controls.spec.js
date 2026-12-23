// Keyboard and screen reader details fixed in the full review (docs/BUILD-LOG.md, step 14).
import { expect, test } from '@playwright/test';

const ready = (page) => page.locator('#loader').waitFor({ state: 'detached' });

test('Quick Version is on screen on the headset and the map at tablet and phone widths', async ({ page }) => {
  for (const [width, height] of [[768, 1024], [375, 812], [320, 600]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await ready(page);
    await expect(page.locator('#quick-link')).toBeVisible();
    await page.locator('#put-on').click(); // fails if anything covers the button
    await expect(page.locator('#headset-screen')).toBeHidden();
    await expect(page.locator('#quick-link')).toBeVisible();
  }
});

test('the skip links lead to what is on screen', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await page.locator('a.skip[href="#map"]').press('Enter');
  await expect(page.locator('#put-on')).toBeFocused();

  await page.goto('/?island=projects');
  await ready(page);
  await page.locator('#skip-pins').press('Enter');
  await expect(page.locator('#prev-island')).toBeFocused();

  await page.goto('/?island=projects&item=splat-lab');
  await ready(page);
  await page.locator('#skip-pins').press('Enter');
  await expect(page.locator('#panel-close')).toBeFocused();
});

test('MENU opens with Space', async ({ page }) => {
  await page.goto('/?view=world');
  await ready(page);
  await page.locator('#menu-button').press(' ');
  await expect(page.locator('#menu')).toBeVisible();
});

test('the sheet handle works from a click with no pointer, as screen readers send it', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/?island=projects&item=splat-lab');
  await ready(page);
  await page.locator('#panel-handle').dispatchEvent('click');
  await expect(page.locator('#panel')).toHaveClass(/tall/);
  await page.locator('#panel-handle').press('Enter');
  await expect(page.locator('#panel')).not.toHaveClass(/tall/);
});
