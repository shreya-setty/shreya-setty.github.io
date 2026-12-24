// The camera: one transform on the world, set at most once per frame. DESIGN.md 11.3, 11.5.
import gsap from 'gsap';
import {
  bound, clamp, flightAt, flightTime, layoutScale, markScale, minZoom, overshoot, skyTransform,
  worldTransform, zoomAround, fitCamera, MAX_ZOOM,
} from './camera-math.js';
import { PX } from '../data/px.js';

export class Camera {
  constructor({ map, world, sky, onMove }) {
    this.map = map;
    this.world = world;
    this.sky = sky;
    this.onMove = onMove || (() => {});
    this.reduced = false;
    this.parallax = true;
    this.velocity = null;
    this.tween = null;
    this.idle = null;
    this.tick = this.tick.bind(this);
    this.layout = 0;
    this.measure();
    this.cam = fitCamera(this.vw, this.vh);
    this.render();
  }

  /** Read sizes. Only called on load and resize, never inside a frame. */
  measure() {
    this.vw = this.map.clientWidth;
    this.vh = this.map.clientHeight;
  }

  get moving() {
    return !!(this.tween || this.velocity);
  }

  set(cam, { loose = false } = {}) {
    const z = clamp(cam.z, minZoom(this.vw, this.vh), MAX_ZOOM);
    this.cam = loose ? { x: cam.x, y: cam.y, z } : bound({ ...cam, z }, this.vw, this.vh);
    this.render();
  }

  render() {
    const { cam, vw, vh } = this;
    // Lay the world out near the size it is shown (see layoutScale). Rarely changes.
    const r = layoutScale(cam.z, this.layout);
    if (r !== this.layout) {
      this.layout = r;
      this.map.classList.toggle('half', r === 0.5);
      this.map.classList.toggle('quarter', r === 0.25);
      this.world.style.setProperty('--layout', r);
    }
    this.world.style.transform = worldTransform(cam, vw, vh, r);
    if (this.sky) this.sky.style.transform = skyTransform(cam, vw, vh, this.parallax && !this.reduced, r);
    // Labels and pins are laid out at full size whatever the step, so their scale carries it.
    this.world.style.setProperty('--k', (markScale(cam.z) * r).toFixed(4));
    // Below one screen pixel per sprite pixel, smooth scaling looks calmer than hard edges.
    this.map.classList.toggle('fine', cam.z * PX < 1);
    this.map.classList.add('moving');
    clearTimeout(this.idle);
    this.idle = setTimeout(() => this.map.classList.remove('moving'), 160);
    this.onMove(cam);
  }

  stop() {
    if (this.tween) { this.tween.kill(); this.tween = null; }
    if (this.velocity) { this.velocity = null; gsap.ticker.remove(this.tick); }
  }

  /** Fly to a camera. A new flight cancels the current one from where it is. */
  flyTo(target, { duration, instant = false, onDone } = {}) {
    this.stop();
    const to = bound(target, this.vw, this.vh);
    const from = { ...this.cam };
    const done = () => { this.tween = null; this.set(to); if (onDone) onDone(); };
    if (instant) return done();
    if (this.reduced) {
      // Reduced motion: a 250 ms cross-fade instead of a flight (DESIGN.md 4.8).
      this.tween = gsap.timeline({ onComplete: done })
        .to(this.world, { opacity: 0, duration: 0.125, ease: 'none' })
        .add(() => this.set(to))
        .to(this.world, { opacity: 1, duration: 0.125, ease: 'none' });
      return undefined;
    }
    const p = { t: 0 };
    this.tween = gsap.to(p, {
      t: 1,
      duration: duration ?? flightTime(from, to),
      ease: 'power3.inOut',
      onUpdate: () => this.set(flightAt(from, to, p.t), { loose: true }),
      onComplete: done,
    });
    return undefined;
  }

  /** Zoom by a factor around a screen point (the centre by default). */
  zoomBy(factor, sx = this.vw / 2, sy = this.vh / 2, animate = false) {
    const target = zoomAround(this.cam, sx, sy, factor, this.vw, this.vh);
    if (animate && !this.reduced) this.flyToPlain(target, 0.4);
    else { this.stop(); this.set(target); }
  }

  /** A plain eased move with no hop, for zoom buttons and double click. */
  flyToPlain(target, duration = 0.4) {
    this.stop();
    const to = bound(target, this.vw, this.vh);
    this.tween = gsap.to(this.cam, {
      x: to.x, y: to.y, z: to.z, duration, ease: 'power2.out',
      onUpdate: () => this.render(),
      onComplete: () => { this.tween = null; },
    });
  }

  /** Pan by screen pixels. Past the edge it resists, up to 80 px, and springs back on release. */
  panBy(dx, dy) {
    const next = { ...this.cam, x: this.cam.x - dx / this.cam.z, y: this.cam.y - dy / this.cam.z };
    const over = overshoot(next);
    const limit = 80 / this.cam.z;
    if (over.x) next.x -= over.x - clamp(over.x * 0.35, -limit, limit);
    if (over.y) next.y -= over.y - clamp(over.y * 0.35, -limit, limit);
    this.set(next, { loose: true });
  }

  /** Pan by world units (arrow keys). */
  nudge(wx, wy) {
    this.flyToPlain({ ...this.cam, x: this.cam.x + wx, y: this.cam.y + wy }, this.reduced ? 0.001 : 0.2);
  }

  /** Keep moving after a drag, with friction. Velocity is in screen pixels per frame. */
  fling(vx, vy) {
    this.settle();
    if (this.reduced || Math.hypot(vx, vy) < 0.5) return;
    this.velocity = { x: vx, y: vy };
    gsap.ticker.add(this.tick);
  }

  tick() {
    const v = this.velocity;
    if (!v) return;
    const before = this.cam;
    this.set({ ...before, x: before.x - v.x / before.z, y: before.y - v.y / before.z });
    v.x *= 0.92;
    v.y *= 0.92;
    if (Math.hypot(v.x, v.y) < 0.05) { this.velocity = null; gsap.ticker.remove(this.tick); }
  }

  /** Ease back inside the world box after an overscroll. */
  settle() {
    const over = overshoot(this.cam);
    if (over.x || over.y) this.flyToPlain(bound(this.cam, this.vw, this.vh), 0.35);
  }

  resize() {
    this.measure();
    this.set(this.cam);
  }
}
