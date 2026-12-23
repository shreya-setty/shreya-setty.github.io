// Wires the map together: camera, input, the five states, the URL and the controls.
import { Camera } from './camera.js';
import { attachInput } from './input.js';
import { ENTER_ZOOM, fitCamera, islandAt, islandCamera } from './camera-math.js';
import { fromUrl, neighbour, next, parseUrl, toUrl } from './state.js';
import { ISLANDS, bySlug } from '../data/islands.js';

const $ = (id) => document.getElementById(id);

export function startApp() {
  const map = $('map');
  if (!map) return null;
  const world = $('world');
  const stage = map.closest('.stage');
  const announce = $('announce');
  const items = {};
  for (const isle of world.querySelectorAll('.isle')) {
    items[isle.dataset.island] = [...isle.querySelectorAll('[data-item]')].map((p) => p.dataset.item);
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = { state: 'world', island: null, item: null };
  const listeners = [];

  const camera = new Camera({
    map, world, sky: $('sky'),
    onMove: (cam) => { for (const fn of listeners) fn(cam); },
  });
  camera.reduced = motion.matches;
  motion.addEventListener('change', () => { camera.reduced = motion.matches; document.documentElement.classList.toggle('reduced', motion.matches); });
  document.documentElement.classList.toggle('reduced', motion.matches);

  const say = (text) => { announce.textContent = ''; requestAnimationFrame(() => { announce.textContent = text; }); };

  function paint() {
    const { state, island } = current;
    const inIsland = state === 'island' || state === 'panel';
    map.dataset.state = state;
    stage.dataset.state = state;
    map.inert = state === 'loading' || state === 'headset';
    for (const isle of world.querySelectorAll('.isle')) isle.classList.toggle('current', inIsland && isle.dataset.island === island);
    $('skip-pins').hidden = !inIsland;
    $('island-bar').hidden = !inIsland;
    $('island-steps').hidden = !inIsland;
    if (inIsland) $('island-name').textContent = bySlug(island).name;
  }

  /** Move to a new state. `how.push` adds a history entry; `how.fly` moves the camera. */
  function go(action, how = {}) {
    const before = current;
    const after = next(current, action);
    if (after === before) return;
    current = after;
    paint();
    if (how.push !== false) history.pushState(null, '', toUrl(current));
    const changedIsland = after.island !== before.island;
    if (how.fly !== false) {
      if ((after.state === 'island' || after.state === 'panel') && (changedIsland || how.refly)) {
        camera.flyTo(islandCamera(bySlug(after.island), camera.vw, camera.vh), { instant: how.instant });
      } else if (after.state === 'world' && before.state !== 'world') {
        camera.flyTo(fitCamera(camera.vw, camera.vh), { instant: how.instant });
      }
    }
    if (after.state === 'island' && changedIsland) {
      const count = (items[after.island] || []).length;
      say(`${bySlug(after.island).name} island. ${count} ${count === 1 ? 'place' : 'places'} to explore.`);
    }
    for (const fn of app.watchers) fn(current, before, how);
  }

  // Zooming past 1.8× over an island counts as entering it (DESIGN.md 4.4).
  listeners.push((cam) => {
    if (camera.tween || current.state !== 'world' || cam.z < ENTER_ZOOM) return;
    const under = islandAt(ISLANDS, cam.x, cam.y);
    if (under) go({ type: 'enter', island: under.slug }, { fly: false });
  });
  // Clouds thin out when you are close, so they never hide pins (DESIGN.md 7.2). Far out,
  // the smallest loops pause so at most about 60 things move at once (9.3).
  const arts = ISLANDS.map((i) => ({ i, el: world.querySelector(`.island-art[data-art="${i.slug}"]`), off: false }));
  let lastCull = '';
  listeners.push((cam) => {
    map.classList.toggle('near', cam.z > 2.5);
    map.classList.toggle('far', cam.z < 0.6);
    // Islands fully off screen are not drawn or animated (11.8). Checked when the camera
    // has moved a noticeable amount, not on every frame.
    const key = `${Math.round(cam.x / 40)},${Math.round(cam.y / 40)},${cam.z.toFixed(2)}`;
    if (key === lastCull) return;
    lastCull = key;
    const halfW = camera.vw / 2 / cam.z + 420;
    const halfH = camera.vh / 2 / cam.z + 420;
    for (const a of arts) {
      const off = Math.abs(a.i.x - cam.x) > halfW + a.i.w / 2 || Math.abs(a.i.y - cam.y) > halfH + a.i.h / 2;
      if (off !== a.off) { a.off = off; a.el.classList.toggle('off', off); }
    }
  });
  // While panning, the URL keeps up without adding history entries.
  let urlTimer = null;
  listeners.push(() => {
    clearTimeout(urlTimer);
    urlTimer = setTimeout(() => history.replaceState(null, '', toUrl(current)), 300);
  });

  let lastTap = null;
  attachInput(map, camera, {
    onTap(point, event) {
      // Double tap zooms in 2x at that point (DESIGN.md 10.1).
      if (event.pointerType === 'touch') {
        const now = performance.now();
        const near = lastTap && now - lastTap.t < 320 && Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 32;
        lastTap = near ? null : { t: now, x: event.clientX, y: event.clientY };
        if (near) return camera.zoomBy(2, event.clientX, event.clientY, true);
      }
      const hit = document.elementFromPoint(event.clientX, event.clientY);
      if (hit?.classList.contains('target')) return app.onTarget?.(hit);
      const under = islandAt(ISLANDS, point.x, point.y);
      if (under && under.slug !== current.island) go({ type: 'enter', island: under.slug });
      else if (!under && current.state === 'panel') go({ type: 'close' });
      return undefined;
    },
    onKey(key) {
      if (key === 'fit') return leaveToWorld();
      const from = current.island || (key === 'next' ? ISLANDS[ISLANDS.length - 1].slug : ISLANDS[0].slug);
      return go({ type: 'enter', island: neighbour(from, key === 'next' ? 1 : -1) });
    },
  });

  function leaveToWorld() {
    if (current.state === 'world') camera.flyTo(fitCamera(camera.vw, camera.vh));
    else go({ type: 'leave' });
  }

  world.addEventListener('click', (e) => {
    const target = e.target.closest('[data-go]');
    if (target) go({ type: 'enter', island: target.dataset.go }, { refly: true });
  });
  $('zoom-in').addEventListener('click', () => camera.zoomBy(1.5, undefined, undefined, true));
  $('zoom-out').addEventListener('click', () => camera.zoomBy(1 / 1.5, undefined, undefined, true));
  $('zoom-fit').addEventListener('click', leaveToWorld);
  $('back-to-map').addEventListener('click', () => { go({ type: 'leave' }); map.focus({ preventScroll: true }); });
  $('prev-island').addEventListener('click', () => go({ type: 'enter', island: neighbour(current.island, -1) }));
  $('next-island').addEventListener('click', () => go({ type: 'enter', island: neighbour(current.island, 1) }));
  // The panel's controls when it is open, the island controls when it is not.
  $('skip-pins').addEventListener('click', (e) => {
    e.preventDefault();
    $(current.state === 'panel' ? 'panel-close' : 'prev-island').focus({ preventScroll: true });
  });
  // "Skip to Content" leads to whatever is on screen: the headset button or the map.
  document.querySelector('a.skip[href="#map"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    (current.state === 'headset' ? $('put-on') : map).focus({ preventScroll: true });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || app.escapeBlocked?.()) return;
    if (current.state === 'panel' || current.state === 'island') { e.preventDefault(); go({ type: 'escape' }); }
  });

  // Back and Forward walk the same states.
  window.addEventListener('popstate', () => app.restore(fromUrl(parseUrl(location.search, items)), { push: false }));

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      camera.resize();
      if (current.state === 'world') camera.set(fitCamera(camera.vw, camera.vh));
    }, 120);
  });

  const app = {
    camera, map, world, items, go, say, watchers: [], escapeBlocked: null,
    get current() { return current; },
    /** Jump straight to a state (deep links, Back and Forward). */
    restore(target, how = {}) {
      const before = current;
      current = { state: 'world', island: null, item: null, ...target };
      if (current.state === 'headset' || current.state === 'loading') {
        for (const fn of app.watchers) fn(current, before, { ...how, restore: true });
        paint();
        return;
      }
      paint();
      const cam = current.island ? islandCamera(bySlug(current.island), camera.vw, camera.vh) : fitCamera(camera.vw, camera.vh);
      camera.flyTo(cam, { instant: how.instant });
      for (const fn of app.watchers) fn(current, before, { ...how, restore: true });
    },
    startUrl: () => fromUrl(parseUrl(location.search, items)),
  };
  paint();
  return app;
}
