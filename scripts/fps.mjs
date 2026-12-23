// Measures frames per second while the map is dragged. node scripts/fps.mjs [path] [cpuThrottle]
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';

const path = process.argv[2] || '/?view=world';
const throttle = Number(process.argv[3] || 1);
const PORT = 4398;
const server = spawn('node', ['scripts/serve.mjs'], { env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 500));
const browser = await chromium.launch();
try {
  for (const [width, height] of [[1440, 900], [375, 812]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    if (throttle > 1) {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
    }
    await page.goto(`http://localhost:${PORT}${path}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__app && !window.__app.camera.moving);
    await page.evaluate(() => { window.__frames = 0; const count = () => { window.__frames += 1; requestAnimationFrame(count); }; requestAnimationFrame(count); });
    const start = Date.now();
    await page.mouse.move(width / 2, height / 2);
    await page.mouse.down();
    for (let i = 0; i < 120; i += 1) await page.mouse.move(width / 2 + Math.sin(i / 10) * width * 0.3, height / 2 + Math.cos(i / 14) * height * 0.25);
    await page.mouse.up();
    const seconds = (Date.now() - start) / 1000;
    const frames = await page.evaluate(() => window.__frames);
    console.log(`${width}px, CPU ×${throttle}: ${(frames / seconds).toFixed(0)} fps while panning (${frames} frames in ${seconds.toFixed(1)} s)`);
    await page.close();
  }
} finally { await browser.close(); server.kill(); }
