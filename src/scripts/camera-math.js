// Camera maths with no browser in it, so it can be unit tested. DESIGN.md 11.5.
// A camera is { x, y, z }: the world point at the screen centre, and the zoom.
import { WORLD, FIT } from '../data/islands.js';

export const MAX_ZOOM = 3;
export const FLOOR_ZOOM = 0.15;
export const ENTER_ZOOM = 1.8;   // passing this over an island counts as entering it (4.4)
export const DISTRICT_ZOOM = 2.2;

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** The zoom that shows the whole map with a 6% margin, never below the floor. */
export function minZoom(vw, vh) {
  return Math.max(FLOOR_ZOOM, Math.min((vw * 0.88) / FIT.w, (vh * 0.88) / FIT.h));
}

/** The camera for "Whole map". */
export function fitCamera(vw, vh) {
  return { x: FIT.x + FIT.w / 2, y: FIT.y + FIT.h / 2, z: minZoom(vw, vh) };
}

/** The camera that frames one island at about 80% of the shorter screen side. */
export function islandCamera(island, vw, vh) {
  const z = clamp(Math.min((vw * 0.86) / island.w, (vh * 0.72) / island.h), minZoom(vw, vh), MAX_ZOOM);
  // A little low on the screen, so the top row of pins stays clear of the island's heading.
  return { x: island.x, y: island.y - 10 - 40 / z, z };
}

/** Keep the zoom in range and the centre inside the world box. */
export function bound(cam, vw, vh) {
  return {
    x: clamp(cam.x, 0, WORLD.w),
    y: clamp(cam.y, 0, WORLD.h),
    z: clamp(cam.z, minZoom(vw, vh), MAX_ZOOM),
  };
}

/** How far the centre is outside the world box, in world units. */
export function overshoot(cam) {
  return {
    x: cam.x < 0 ? cam.x : cam.x > WORLD.w ? cam.x - WORLD.w : 0,
    y: cam.y < 0 ? cam.y : cam.y > WORLD.h ? cam.y - WORLD.h : 0,
  };
}

/** Screen point to world point. */
export function toWorld(cam, sx, sy, vw, vh) {
  return { x: cam.x + (sx - vw / 2) / cam.z, y: cam.y + (sy - vh / 2) / cam.z };
}

/** World point to screen point. */
export function toScreen(cam, wx, wy, vw, vh) {
  return { x: (wx - cam.x) * cam.z + vw / 2, y: (wy - cam.y) * cam.z + vh / 2 };
}

/** Zoom by a factor so the world point under (sx, sy) stays under it. */
export function zoomAround(cam, sx, sy, factor, vw, vh) {
  const z = clamp(cam.z * factor, minZoom(vw, vh), MAX_ZOOM);
  const before = toWorld(cam, sx, sy, vw, vh);
  return {
    x: before.x - (sx - vw / 2) / z,
    y: before.y - (sy - vh / 2) / z,
    z,
  };
}

/** Wheel movement to a zoom factor. Trackpad pinch (ctrlKey) is twice as strong. */
export const wheelFactor = (deltaY, pinch = false) => Math.exp(-deltaY * 0.0015 * (pinch ? 2 : 1));

/** Flight time between two cameras: 1.0 to 1.4 seconds, longer for longer hops. */
export function flightTime(from, to) {
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  return clamp(1 + distance / 6000, 1, 1.4);
}

/**
 * The camera at progress t (0 to 1) of a flight. Long flights dip the zoom in the
 * middle (to 85% of the smaller end at half way) so it feels like a hop. DESIGN.md 4.5.
 */
export function flightAt(from, to, t) {
  if (t <= 0) return { ...from };
  if (t >= 1) return { ...to };
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const hop = clamp(distance / 1200, 0, 1) * 0.15;
  const z = Math.exp(Math.log(from.z) + (Math.log(to.z) - Math.log(from.z)) * t) * (1 - hop * Math.sin(Math.PI * t));
  return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, z };
}

/**
 * How big the world is laid out, as a share of full size: 1, 0.5 or 0.25.
 *
 * A browser paints a moving layer at its laid-out size and only then shrinks it, so a
 * 4800 px world shown at a fifth of its size costs as much memory as 25 screens. Phones
 * run out and close the page. Laying the world out near the size it is shown keeps the
 * cost close to one screen. The step only changes when the zoom has clearly left its
 * band, so a pinch that hovers on a boundary does not flip back and forth.
 */
export const LAYOUT_STEPS = [0.25, 0.5, 1];
export function layoutScale(z, current = 0) {
  if (current) {
    const shown = z / current;
    if (current === 1 ? shown >= 0.45 : shown >= 0.45 && shown <= 1.15) return current;
  }
  return LAYOUT_STEPS.find((step) => step >= z) ?? 1;
}

/**
 * Move and scale a layer laid out at `r` of full size. The shift is written as a share of
 * the layer's own size, which CSS zoom does not change, so every browser agrees on it.
 */
function layerTransform(tx, ty, scale, r) {
  const px = (tx / (WORLD.w * r)) * 100;
  const py = (ty / (WORLD.h * r)) * 100;
  return `translate3d(${px.toFixed(4)}%, ${py.toFixed(4)}%, 0) scale(${(scale / r).toFixed(5)})`;
}

/** The CSS transform for the world layer. */
export function worldTransform(cam, vw, vh, r = 1) {
  return layerTransform(vw / 2 - cam.x * cam.z, vh / 2 - cam.y * cam.z, cam.z, r);
}

/** The sky moves 1.12× as far as the sea and zooms by z^1.05, for depth. */
export function skyTransform(cam, vw, vh, parallax = true, r = 1) {
  if (!parallax) return worldTransform(cam, vw, vh, r);
  const z = cam.z ** 1.05;
  const cx = WORLD.w / 2;
  const cy = WORLD.h / 2;
  const tx = vw / 2 - cx * z - (cam.x - cx) * cam.z * 1.12;
  const ty = vh / 2 - cy * z - (cam.y - cy) * cam.z * 1.12;
  return layerTransform(tx, ty, z, r);
}

/** Labels and pins keep their screen size, within 0.8 to 1.2 of natural. DESIGN.md 11.3. */
export function markScale(z, natural = 0.7) {
  return clamp(z / natural, 0.8, 1.2) / z;
}

/** The island whose box contains a world point, if any. */
export function islandAt(islands, x, y) {
  return islands.find((i) => Math.abs(x - i.x) <= i.w / 2 && Math.abs(y - i.y) <= i.h / 2) || null;
}
