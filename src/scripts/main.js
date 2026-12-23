// Entry for the home page.
import { startApp } from './app.js';

const app = startApp();
if (app) {
  const start = app.startUrl();
  app.restore(start.state === 'headset' ? { state: 'world' } : start, { instant: true, push: false });
  window.__app = app;
}
