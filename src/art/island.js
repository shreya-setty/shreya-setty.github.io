// Builds one island: an irregular coast with a thickness band, sandy paths, standing
// elements sorted from back to front, and small filler in every remaining gap.
// DESIGN.md 5.4. Coordinates are in world units with the origin at the island's centre.
import { T } from '../data/tokens.js';
import { seeded } from '../lib/seeded.js';
import { g, inked, n, path, PX, smooth } from './draw.js';

export const PAD = 70;   // room around the coast for things that stick out
export const BAND = 22;  // thickness band, DESIGN.md 5.4

export class Island {
  constructor(meta, o = {}) {
    this.meta = meta;
    this.id = meta.slug;
    this.flat = [];      // drawn on the ground, in the order added
    this.standing = [];  // sorted by y, back to front
    this.boxes = [];     // footprints, so filler never lands on something
    this.pins = [];
    this.movers = [];    // parts that move: each becomes its own sprite above the island
    this.labels = [];    // district labels
    this.count = 0;      // elements drawn, for the log
    this.kinds = {};
    const points = o.points || Math.max(16, Math.round((meta.w + meta.h) / 95));
    this.k = [];
    for (let i = 0; i < points; i += 1) {
      const inlet = seeded(`${this.id}-in${i}`, 3) < 0.2 ? -0.12 : 0;
      this.k.push(0.9 + seeded(`${this.id}-c${i}`, 1) * 0.2 + inlet);
    }
  }

  /** Coast radius factor at an angle, interpolated between the coast points. */
  factor(angle) {
    const len = this.k.length;
    const t = ((angle / (Math.PI * 2)) % 1 + 1) % 1 * len;
    const i = Math.floor(t);
    const f = t - i;
    const s = f * f * (3 - 2 * f);
    return this.k[i % len] * (1 - s) + this.k[(i + 1) % len] * s;
  }

  /** True when a point is on the island, at least `margin` wu from the coast. */
  inside(x, y, margin = 26) {
    const rx = this.meta.w / 2;
    const ry = this.meta.h / 2;
    const angle = Math.atan2(y / ry, x / rx);
    const k = this.factor(angle);
    const ex = Math.cos(angle) * (rx * k - margin);
    const ey = Math.sin(angle) * (ry * k - margin);
    return x * x + y * y <= ex * ex + ey * ey;
  }

  /** The point on the coast at an angle (0 is east, a quarter turn is south). */
  edge(angle, out = 0) {
    const k = this.factor(angle);
    return [Math.cos(angle) * (this.meta.w / 2 * k + out), Math.sin(angle) * (this.meta.h / 2 * k + out)];
  }

  coast() {
    const rx = this.meta.w / 2;
    const ry = this.meta.h / 2;
    return this.k.map((k, i) => {
      const a = (i / this.k.length) * Math.PI * 2;
      return [Math.cos(a) * rx * k, Math.sin(a) * ry * k];
    });
  }

  /** Something flat on the ground: a lawn, a pond, a plaza. */
  ground(svg, box) {
    this.flat.push(svg);
    if (box) this.boxes.push(box);
    return this;
  }

  /** A standing element with its base at (x, y). `fw × fh` is its footprint on the ground. */
  add(kind, svg, x, y, fw = 20, fh = 12, o = {}) {
    this.standing.push({ y: y + (o.z || 0), svg });
    this.boxes.push([x - fw / 2, y - fh, fw, fh + 4]);
    this.count += o.n ?? 1;
    this.kinds[kind] = (this.kinds[kind] || 0) + (o.n ?? 1);
    return this;
  }

  /** A sand path, 16 wu wide, with a dotted ink centre line. */
  road(points, o = {}) {
    const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y)}`).join('');
    const w = o.w || 16;
    this.flat.push(
      path(d, 'none', { sw: w + 5 }) + path(d, 'none', { sw: w, stroke: T.sand }) +
      path(d, 'none', { sw: 2, dash: '2 10' }),
    );
    for (let i = 1; i < points.length; i += 1) {
      const [x1, y1] = points[i - 1];
      const [x2, y2] = points[i];
      const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 14);
      for (let s = 0; s <= steps; s += 1) {
        const px = x1 + ((x2 - x1) * s) / steps;
        const py = y1 + ((y2 - y1) * s) / steps;
        this.boxes.push([px - w / 2 - 3, py - w / 2 - 3, w + 6, w + 6]);
      }
    }
    return this;
  }

  /**
   * A part that moves on its own (a crane arm, a train, a flag). It is drawn around its
   * own origin, which is placed at (x, y) on the island. `box` is [left, top, width, height]
   * around that origin. `o.pivot` is the point it turns about, `o.cls` its animation.
   */
  mover(id, svg, x, y, box, o = {}) {
    this.movers.push({ id, svg, x: Math.round(x / PX) * PX, y: Math.round(y / PX) * PX, box, pivot: o.pivot || [0, 0], cls: o.cls || '' });
    this.count += o.n ?? 0;
    return this;
  }

  /** Keep filler out of an area without drawing anything. */
  reserve(x, y, w, h) {
    this.boxes.push([x, y, w, h]);
    return this;
  }

  /** A pin above an element. `shot` is a drawing of that element for the panel's picture. */
  pin(item, x, y, shot, shotW = 240, shotH = 150) {
    this.pins.push({ item, x: n(x), y: n(y), shot: shot ? { svg: shot, w: shotW, h: shotH } : null });
    return this;
  }

  label(text, x, y) {
    this.labels.push({ text, x: n(x), y: n(y) });
    return this;
  }

  free(x, y, r) {
    for (const [bx, by, bw, bh] of this.boxes) {
      if (x + r > bx && x - r < bx + bw && y + r > by && y - r < by + bh) return false;
    }
    return true;
  }

  /**
   * Fill every remaining gap with small things from this island's own list.
   * `makers` is a list of [kind, weight, (x, y, id) => svg, radius]. DESIGN.md rule 2.4.
   */
  fill(makers, o = {}) {
    const step = o.step || 44;
    const total = makers.reduce((sum, m) => sum + m[1], 0);
    const { w, h } = this.meta;
    let i = 0;
    for (let gy = -h / 2; gy < h / 2; gy += step) {
      for (let gx = -w / 2; gx < w / 2; gx += step) {
        i += 1;
        const id = `${this.id}-f${i}`;
        const x = gx + seeded(id, 1) * step * 0.7;
        const y = gy + seeded(id, 2) * step * 0.7;
        let pick = seeded(id, 3) * total;
        let maker = makers[0];
        for (const m of makers) { pick -= m[1]; if (pick <= 0) { maker = m; break; } }
        const r = maker[3] || 12;
        if (!this.inside(x, y, 30 + r * 0.4) || !this.free(x, y - 4, r)) continue;
        this.add(maker[0], maker[2](x, y, id), x, y, r * 2, r * 1.3);
      }
    }
    return this;
  }

  /** The finished drawing: the inner SVG markup and the box it needs. */
  render() {
    const { w, h, ground, side } = this.meta;
    const coast = smooth(this.coast());
    const clip = `coast-${this.id}`;
    const shore =
      `<g clip-path="url(#${clip})">` +
      path(coast, 'none', { sw: 26, stroke: T.sand, dash: `${n(w * 0.34)} ${n(w * 0.2)}` }) +
      path(coast, 'none', { sw: 2, dash: '1 13', t: 'scale(0.972)' }) +
      '</g>';
    // Ground texture: small tufts and pebbles, so no patch of ground is flat colour.
    let specks = '';
    const area = (w * h) / 2600;
    for (let k = 0; k < area; k += 1) {
      const sx = Math.round(((seeded(`${this.id}-s${k}`, 1) - 0.5) * w) / PX) * PX;
      const sy = Math.round(((seeded(`${this.id}-s${k}`, 2) - 0.5) * h) / PX) * PX;
      const kind = seeded(`${this.id}-s${k}`, 3);
      specks += kind < 0.5
        ? `<path d="M${sx} ${sy}h${PX}v${PX}h${-PX}zM${sx + PX * 2} ${sy - PX}h${PX}v${PX}h${-PX}z" fill="${side}" stroke="none"/>`
        : kind < 0.8
          ? `<path d="M${sx} ${sy}h${PX * 2}v${PX}h${-PX * 2}z" fill="${T.sand}" stroke="none" opacity="0.7"/>`
          : `<path d="M${sx} ${sy}h${PX}v${PX}h${-PX}zM${sx + PX} ${sy - PX}h${PX}v${PX}h${-PX}zM${sx + PX * 2} ${sy}h${PX}v${PX}h${-PX}z" fill="${T.grassDark}" stroke="none"/>`;
    }
    const body =
      `<defs><clipPath id="${clip}"><path d="${coast}"/></clipPath></defs>` +
      path(coast, side, { sw: 3.5, t: `translate(0 ${BAND})` }) +
      path(coast, ground, { sw: 3.5, cls: 'ground' }) +
      `<g clip-path="url(#${clip})">${specks}</g>` +
      shore +
      `<g clip-path="url(#${clip})">${this.flat.join('')}</g>` +
      path(coast, 'none', { sw: 3.5 }) +
      this.standing.sort((a, b) => a.y - b.y).map((s) => s.svg).join('');
    return {
      body: g(0, 0, body, { id: `art-${this.id}` }),
      box: { x: -w / 2 - PAD, y: -h / 2 - PAD * 2, w: w + PAD * 2, h: h + PAD * 3 + BAND },
      pins: this.pins,
      labels: this.labels,
      movers: this.movers,
      count: this.count,
      kinds: this.kinds,
    };
  }
}
