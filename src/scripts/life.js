// Small moving life that CSS alone cannot do: the train on its loop and the barrier.
// Runs on the shared GSAP ticker and only while its island is on screen.
import gsap from 'gsap';
import { ui } from '../data/content.js';

const LAP = 40; // seconds for one lap (DESIGN.md 6.3)

export function startLife(app) {
  // The Arcade easter egg (DESIGN.md 6.2): knock down any five targets.
  let hits = 0;
  app.onTarget = (target) => {
    if (target.classList.contains('hit')) return;
    target.classList.add('hit');
    hits += 1;
    if (hits === 5) app.menu?.toast(ui.arcadeEgg);
  };

  const art = app.world.querySelector('.island-art[data-art="experience"]');
  if (!art?.dataset.track) return;
  const { points, start, gap } = JSON.parse(art.dataset.track);
  const cars = [...art.querySelectorAll('.mover.train')];
  const barrier = art.querySelector('.mover.barrier');
  const count = points.length;
  const at = (part) => {
    const f = (((part % 1) + 1) % 1) * count;
    const i = Math.floor(f);
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % count];
    return [x1 + (x2 - x1) * (f - i), y1 + (y2 - y1) * (f - i)];
  };
  const homes = cars.map((_, k) => at(start - k * gap));
  // The barrier sits where the track crosses the south path.
  const gate = points.reduce((best, p, k) => (Math.hypot(p[0] + 3, p[1] - 150) < Math.hypot(points[best][0] + 3, points[best][1] - 150) ? k : best), 0) / count;
  let t = 0;
  let extra = 0;

  gsap.ticker.add((time, delta) => {
    const root = document.documentElement.classList;
    if (root.contains('reduced') || root.contains('paused')) return;
    const island = app.current.island;
    if (app.current.state !== 'world' && island !== 'experience') return;
    const speed = extra > 0 ? 3 : 1;
    extra = Math.max(0, extra - delta / 1000);
    t += (delta / 1000 / LAP) * speed;
    cars.forEach((car, k) => {
      const [x, y] = at(start - k * gap + t);
      // Whole world pixels, so the train steps like the rest of the art.
      car.style.transform = `translate(${Math.round((x - homes[k][0]) / 3) * 3}px, ${Math.round((y - homes[k][1]) / 3) * 3}px)`;
    });
    if (barrier) {
      const head = (((start + t - gate) % 1) + 1.5) % 1 - 0.5;
      barrier.classList.toggle('up', Math.abs(head) > 0.09);
    }
  });

  // Easter egg hook (DESIGN.md 6.3): one faster lap.
  return { fastLap: () => { extra = LAP / 3; } };
}
