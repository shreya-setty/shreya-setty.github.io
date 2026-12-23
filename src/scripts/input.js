// Pointer, wheel, pinch and keyboard for the map. DESIGN.md 11.5 and 10.3.
// Pointer Events only. Layout is never read here: the camera knows the sizes.
import { toWorld, wheelFactor } from './camera-math.js';

const INTERACTIVE = 'button, a, summary, input, select, textarea, [role="button"]';
const CLICK_SLOP = 6;

export function attachInput(map, camera, handlers) {
  const pointers = new Map();
  let moved = 0;
  let samples = [];
  let pinch = null;
  let origin = { left: 0, top: 0 };

  const local = (e) => ({ x: e.clientX - origin.left, y: e.clientY - origin.top });
  const remember = () => { const r = map.getBoundingClientRect(); origin = { left: r.left, top: r.top }; };
  remember();
  window.addEventListener('resize', remember);

  map.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target.closest(INTERACTIVE)) return;
    camera.stop();
    map.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, local(e));
    moved = 0;
    samples = [{ t: e.timeStamp, ...local(e) }];
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }
    map.classList.add('grabbing');
  });

  map.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const now = local(e);
    pointers.set(e.pointerId, now);
    if (pointers.size === 1) {
      moved += Math.hypot(now.x - prev.x, now.y - prev.y);
      if (moved < CLICK_SLOP) return;
      camera.panBy(now.x - prev.x, now.y - prev.y);
      samples.push({ t: e.timeStamp, ...now });
      while (samples.length > 2 && e.timeStamp - samples[0].t > 80) samples.shift();
    } else if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      camera.panBy(mid.x - pinch.x, mid.y - pinch.y);
      if (pinch.distance > 0) camera.zoomBy(distance / pinch.distance, mid.x, mid.y);
      pinch = { distance, ...mid };
      moved += CLICK_SLOP;
    }
  });

  const release = (e) => {
    if (!pointers.has(e.pointerId)) return;
    const point = pointers.get(e.pointerId);
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size > 0) return;
    map.classList.remove('grabbing');
    if (e.type === 'pointercancel') return camera.settle();
    if (moved < CLICK_SLOP) {
      const world = toWorld(camera.cam, point.x, point.y, camera.vw, camera.vh);
      return handlers.onTap(world, e);
    }
    const first = samples[0];
    const last = samples[samples.length - 1];
    const dt = Math.max(1, last.t - first.t);
    // Pixels per frame at 60 frames a second.
    return camera.fling(((last.x - first.x) / dt) * 16.7, ((last.y - first.y) / dt) * 16.7);
  };
  map.addEventListener('pointerup', release);
  map.addEventListener('pointercancel', release);

  map.addEventListener('wheel', (e) => {
    e.preventDefault();
    const p = local(e);
    const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    camera.zoomBy(wheelFactor(delta, e.ctrlKey), p.x, p.y);
    handlers.onZoom?.();
  }, { passive: false });

  map.addEventListener('dblclick', (e) => {
    if (e.target.closest(INTERACTIVE)) return;
    const p = local(e);
    camera.zoomBy(2, p.x, p.y, true);
    handlers.onZoom?.();
  });

  // Single-character keys only work while focus is in the map region (WCAG 2.1.4).
  map.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest('input, select, textarea')) return;
    const step = 120;
    const keys = {
      ArrowLeft: () => camera.nudge(-step, 0),
      ArrowRight: () => camera.nudge(step, 0),
      ArrowUp: () => camera.nudge(0, -step),
      ArrowDown: () => camera.nudge(0, step),
      '+': () => camera.zoomBy(1.4, undefined, undefined, true),
      '=': () => camera.zoomBy(1.4, undefined, undefined, true),
      '-': () => camera.zoomBy(1 / 1.4, undefined, undefined, true),
      0: () => handlers.onKey('fit'),
      '[': () => handlers.onKey('previous'),
      ']': () => handlers.onKey('next'),
    };
    const action = keys[e.key];
    if (!action) return;
    e.preventDefault();
    action();
    handlers.onZoom?.();
  });
}
