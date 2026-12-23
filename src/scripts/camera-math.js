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

/** The CSS transform for the world layer. */
export function worldTransform(cam, vw, vh) {
  return `translate3d(${(vw / 2 - cam.x * cam.z).toFixed(2)}px, ${(vh / 2 - cam.y * cam.z).toFixed(2)}px, 0) scale(${cam.z.toFixed(4)})`;
}

/** The sky moves 1.12× as far as the sea and zooms by z^1.05, for depth. */
export function skyTransform(cam, vw, vh, parallax = true) {
  if (!parallax) return worldTransform(cam, vw, vh);
  const z = cam.z ** 1.05;
  const cx = WORLD.w / 2;
  const cy = WORLD.h / 2;
  const tx = vw / 2 - cx * z - (cam.x - cx) * cam.z * 1.12;
  const ty = vh / 2 - cy * z - (cam.y - cy) * cam.z * 1.12;
  return `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${z.toFixed(4)})`;
}

/** Labels and pins keep their screen size, within 0.8 to 1.2 of natural. DESIGN.md 11.3. */
export function markScale(z, natural = 0.7) {
  return clamp(z / natural, 0.8, 1.2) / z;
}

/** The island whose box contains a world point, if any. */
export function islandAt(islands, x, y) {
  return islands.find((i) => Math.abs(x - i.x) <= i.w / 2 && Math.abs(y - i.y) <= i.h / 2) || null;
}
