// Screenshots for the build log and pull request.
//   node scripts/shots.mjs <name> <path> [--widths 375,768,1440] [--height 900] [--wait 800]
//                          [--full] [--reduced] [--click "<selector>"]... [--keys "Enter,Tab"]
// Writes docs/build-screens/<name>-<width>.webp (quality 80). Needs a build in dist/.
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';

const args = process.argv.slice(2);
const [name, path = '/'] = args;
const option = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i === -1 ? fallback : args[i + 1];
};
const all = (flag) => args.flatMap((a, i) => (a === flag ? [args[i + 1]] : []));
if (!name) {
  console.error('Usage: node scripts/shots.mjs <name> <path> [--widths 375,768,1440]');
  process.exit(1);
}

const widths = option('--widths', '375,768,1440').split(',').map(Number);
const height = Number(option('--height', 0));
const wait = Number(option('--wait', 800));
const PORT = 4399;
const OUT = new URL('../docs/build-screens/', import.meta.url).pathname;
await mkdir(OUT, { recursive: true });

const server = spawn('node', ['scripts/serve.mjs'], { env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' });
await new Promise((done) => setTimeout(done, 500));

const browser = await chromium.launch();
try {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: height || (width < 768 ? 812 : width < 1200 ? 1024 : 900) },
      deviceScaleFactor: width < 768 ? 2 : 1,
      reducedMotion: args.includes('--reduced') ? 'reduce' : 'no-preference',
      hasTouch: width < 768,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`http://localhost:${PORT}${path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(wait);
    for (const selector of all('--click')) {
      await page.locator(selector).first().click();
      await page.waitForTimeout(wait);
    }
    for (const key of (option('--keys', '') || '').split(',').filter(Boolean)) {
      await page.keyboard.press(key);
      await page.waitForTimeout(250);
    }
    if (option('--keys', '')) await page.waitForTimeout(wait);
    const png = await page.screenshot({ fullPage: args.includes('--full') });
    const file = `${OUT}${name}-${width}.webp`;
    // WebP stops at 16383 px, which a long page at 2x can pass.
    await sharp(png).resize({ width: 16383, height: 16383, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(file);
    console.log(file + (errors.length ? `\n  console errors: ${errors.join(' | ')}` : ''));
    await context.close();
  }
} finally {
  await browser.close();
  server.kill();
}
