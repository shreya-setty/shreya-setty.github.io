// Entry for the home page.
import { startApp } from './app.js';
import { startPanel } from './panel.js';
import { startIntro } from './intro.js';
import { startLife } from './life.js';
import { startMenu } from './menu.js';

const app = startApp();
if (app) {
  app.panel = startPanel(app);
  const start = app.startUrl();
  // A plain visit starts at the loader; a deep link waits under it and goes straight in (4.8).
  app.restore(start.state === 'headset' ? { state: 'loading' } : start, { instant: true, push: false });
  app.intro = startIntro(app, start);
  app.life = startLife(app);
  app.menu = startMenu(app);
}
