// The panel: opens when a pin is chosen, shows that pin's own content (moved in from the
// page, never copied), and walks pins with Prev and Next. DESIGN.md 4.6 and 8.1.
import gsap from 'gsap';
import { islandCamera } from './camera-math.js';
import { bySlug, SLUGS, WORLD } from '../data/islands.js';

const $ = (id) => document.getElementById(id);

export function startPanel(app) {
  const panel = $('panel');
  const stage = panel.closest('.stage');
  const content = $('panel-content');
  const pins = [...app.world.querySelectorAll('.pin')];
  const byKey = new Map();
  const order = [];
  const visited = new Set();
  let openPin = null;

  for (const slug of SLUGS) {
    for (const pin of app.world.querySelectorAll(`.isle[data-island="${slug}"] .pin`)) {
      const entry = { pin, slug, item: pin.dataset.item, body: pin.querySelector('.pin-body'), name: pin.querySelector('.pin-name').textContent };
      byKey.set(`${slug}/${entry.item}`, entry);
      order.push(entry);
      const summary = pin.querySelector('summary');
      summary.setAttribute('role', 'button');
      summary.setAttribute('aria-expanded', 'false');
      // With JavaScript the pin opens the panel instead of unfolding in place.
      summary.addEventListener('click', (e) => { e.preventDefault(); app.go({ type: 'open', island: slug, item: entry.item }); });
    }
  }

  const neighbourOf = (entry, step) => order[(order.indexOf(entry) + step + order.length) % order.length];

  function putBack() {
    if (!openPin) return;
    openPin.pin.appendChild(openPin.body);
    openPin.pin.classList.remove('open');
    openPin.pin.querySelector('summary').setAttribute('aria-expanded', 'false');
    openPin = null;
  }

  function frame(entry) {
    // Keep the pinned element in the part of the screen the panel does not cover.
    const { camera } = app;
    const meta = bySlug(entry.slug);
    const base = islandCamera(meta, camera.vw, camera.vh);
    const z = Math.max(base.z, Math.min(camera.cam.z, 1.6));
    // Pins are placed as a share of the world, so they stay put when its layout size changes.
    const px = (parseFloat(entry.pin.style.left) / 100) * WORLD.w;
    const py = (parseFloat(entry.pin.style.top) / 100) * WORLD.h;
    const wide = camera.vw >= 768;
    const panelW = wide ? panel.offsetWidth + 16 : 0;
    const sheetH = wide ? 0 : camera.vh * 0.55;
    // Aim between the pin and the island's centre, so the island stays in view.
    const tx = wide ? px * 0.55 + meta.x * 0.45 : px;
    const ty = wide ? py * 0.55 + meta.y * 0.45 : py;
    camera.flyTo({ x: tx - panelW / 2 / z, y: ty + sheetH / 2 / z, z });
  }

  function show(entry, how = {}) {
    putBack();
    openPin = entry;
    content.appendChild(entry.body);
    content.scrollTop = 0;
    entry.pin.classList.add('open', 'visited');
    visited.add(`${entry.slug}/${entry.item}`);
    entry.pin.querySelector('.pin-dot').textContent = '✓';
    entry.pin.querySelector('summary').setAttribute('aria-expanded', 'true');
    $('panel-island').textContent = bySlug(entry.slug).name;
    $('panel-prev-name').textContent = neighbourOf(entry, -1).name;
    $('panel-next-name').textContent = neighbourOf(entry, 1).name;
    panel.setAttribute('aria-label', entry.name);
    const wasHidden = panel.hidden;
    panel.hidden = false;
    stage.classList.add('has-panel');
    if (wasHidden) {
      const reduced = app.camera.reduced;
      gsap.fromTo(panel, { opacity: 0, x: reduced ? 0 : -24 }, { opacity: 1, x: 0, duration: reduced ? 0.12 : 0.28, ease: reduced ? 'none' : 'back.out(1.6)', clearProps: 'transform,opacity' });
    }
    frame(entry);
    // Focus moves into the panel, to its heading (it is not announced as a live region).
    entry.body.querySelector('.panel-title')?.focus({ preventScroll: true });
    for (const fn of api.onOpen) fn(entry, visited);
  }

  function hide(returnFocus = true) {
    stage.classList.remove('has-panel');
    panel.classList.remove('tall');
    expand.textContent = 'Expand';
    if (!openPin) { panel.hidden = true; return; }
    const pin = openPin.pin;
    putBack();
    panel.hidden = true;
    if (returnFocus) pin.querySelector('summary').focus({ preventScroll: true });
  }

  app.watchers.push((now, before) => {
    if (now.state === 'panel') {
      const entry = byKey.get(`${now.island}/${now.item}`);
      if (entry) show(entry);
    } else if (before.state === 'panel' || !panel.hidden) {
      hide(now.state === 'island');
    }
  });

  const expand = $('panel-expand');
  expand.hidden = false;
  expand.addEventListener('click', () => setTall(!panel.classList.contains('tall')));
  const setTall = (tall) => { panel.classList.toggle('tall', tall); expand.textContent = tall ? 'Shrink' : 'Expand'; };
  // The sheet's handle: click toggles the height; dragging up expands, dragging down
  // shrinks and then closes (DESIGN.md 10.1). The Expand and Close buttons do the same.
  const handle = $('panel-handle');
  let dragFrom = null;
  handle.addEventListener('pointerdown', (e) => { dragFrom = e.clientY; handle.setPointerCapture(e.pointerId); });
  handle.addEventListener('pointerup', (e) => {
    if (dragFrom === null) return;
    const moved = e.clientY - dragFrom;
    dragFrom = null;
    if (moved < -30) setTall(true);
    else if (moved > 30) { if (panel.classList.contains('tall')) setTall(false); else app.go({ type: 'close' }); }
    else setTall(!panel.classList.contains('tall'));
  });
  // Keyboard and screen readers activate with a click that has no pointer (detail is 0).
  handle.addEventListener('click', (e) => { if (e.detail === 0) setTall(!panel.classList.contains('tall')); });

  // Focus is never hidden under the panel: if a focused pin sits under it, the camera moves.
  app.world.addEventListener('focusin', (e) => {
    if (panel.hidden || !e.target.closest('.pin')) return;
    const r = e.target.getBoundingClientRect();
    const p = panel.getBoundingClientRect();
    if (app.camera.vw >= 768) { if (r.left < p.right + 16) app.camera.panBy(p.right + 48 - r.left, 0); }
    else if (r.bottom > p.top - 16) app.camera.panBy(0, p.top - 48 - r.bottom);
  });

  $('panel-close').addEventListener('click', () => app.go({ type: 'close' }));
  $('panel-prev').addEventListener('click', () => { const e = neighbourOf(openPin, -1); app.go({ type: 'open', island: e.slug, item: e.item }); });
  $('panel-next').addEventListener('click', () => { const e = neighbourOf(openPin, 1); app.go({ type: 'open', island: e.slug, item: e.item }); });

  // The denoise slider: moves each dot between its noisy and clean place and colour.
  const mix = (a, b, t) => {
    const pa = parseInt(a.slice(1), 16);
    const pb = parseInt(b.slice(1), 16);
    const ch = (s) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * t).toString(16).padStart(2, '0');
    return `#${ch(16)}${ch(8)}${ch(0)}`;
  };
  document.addEventListener('input', (e) => {
    if (!e.target.matches('[data-denoise-input]')) return;
    const t = Number(e.target.value) / 100;
    const body = e.target.closest('.pin-body');
    for (const dot of body.querySelectorAll('[data-denoise] rect')) {
      const [cx, cy, cc] = dot.dataset.c.split(',');
      const [nx, ny, nc] = dot.dataset.n.split(',');
      // Dots snap to the 8-unit grid, so they move like pixels, not like smoke.
      dot.setAttribute('x', Math.round((Number(nx) + (Number(cx) - Number(nx)) * t) / 8) * 8);
      dot.setAttribute('y', Math.round((Number(ny) + (Number(cy) - Number(ny)) * t) / 8) * 8);
      dot.setAttribute('fill', mix(nc, cc, t));
    }
  });
  // Page Up and Page Down move the slider by 20 (DESIGN.md 8.2).
  document.addEventListener('keydown', (e) => {
    if (!e.target.matches?.('[data-denoise-input]') || (e.key !== 'PageUp' && e.key !== 'PageDown')) return;
    e.preventDefault();
    e.target.value = Number(e.target.value) + (e.key === 'PageUp' ? 20 : -20);
    e.target.dispatchEvent(new Event('input', { bubbles: true }));
  });

  const api = { byKey, order, visited, onOpen: [], pins };
  return api;
}
