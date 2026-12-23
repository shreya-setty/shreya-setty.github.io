// Point formations the splat cloud morphs between, one per page section.
// Each function fills a Float32Array of length count*3.

const TAU = Math.PI * 2;

function rand(seed) {
  // deterministic PRNG so every load gives the same layout
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r) {
  return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(TAU * r());
}

// 0: the name, sampled from a 2D canvas
export function nameShape(count, text, isMobile) {
  const out = new Float32Array(count * 3);
  const r = rand(1);
  const lines = isMobile ? text.split(' ') : [text];
  const W = 1024;
  const H = isMobile ? 512 : 256;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const size = isMobile ? 190 : 150;
  g.font = `700 ${size}px "Space Grotesk Variable", "Segoe UI", sans-serif`;
  lines.forEach((l, i) => {
    g.fillText(l.toUpperCase(), W / 2, H / 2 + (i - (lines.length - 1) / 2) * size * 1.05);
  });
  const data = g.getImageData(0, 0, W, H).data;
  const pts = [];
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (data[(y * W + x) * 4 + 3] > 128) pts.push(x, y);
    }
  }
  const scale = (isMobile ? 5.2 : 8.6) / W;
  for (let i = 0; i < count; i++) {
    if (pts.length === 0) break;
    const k = Math.floor(r() * (pts.length / 2)) * 2;
    out[i * 3] = (pts[k] - W / 2 + (r() - 0.5) * 2) * scale;
    out[i * 3 + 1] = -(pts[k + 1] - H / 2 + (r() - 0.5) * 2) * scale;
    out[i * 3 + 2] = gauss(r) * 0.08;
  }
  return out;
}

// 1: a "reconstructed object": dense torus-knot surface, like a splat scene
export function reconstructionShape(count) {
  const out = new Float32Array(count * 3);
  const r = rand(2);
  const p = 2, q = 3, R = 1.6, tube = 0.55;
  for (let i = 0; i < count; i++) {
    const u = r() * TAU;
    const v = r() * TAU;
    const cx = (R + 0.6 * Math.cos(q * u)) * Math.cos(p * u);
    const cy = (R + 0.6 * Math.cos(q * u)) * Math.sin(p * u);
    const cz = 0.6 * Math.sin(q * u);
    // approximate tube frame using offset sample
    const u2 = u + 0.01;
    const nx = (R + 0.6 * Math.cos(q * u2)) * Math.cos(p * u2) - cx;
    const ny = (R + 0.6 * Math.cos(q * u2)) * Math.sin(p * u2) - cy;
    const nz = 0.6 * Math.sin(q * u2) - cz;
    const tl = Math.hypot(nx, ny, nz);
    const T = [nx / tl, ny / tl, nz / tl];
    let B = [T[1] * cz - T[2] * cy, T[2] * cx - T[0] * cz, T[0] * cy - T[1] * cx];
    const bl = Math.hypot(...B) || 1;
    B = B.map((b) => b / bl);
    const N = [B[1] * T[2] - B[2] * T[1], B[2] * T[0] - B[0] * T[2], B[0] * T[1] - B[1] * T[0]];
    const rr = tube * (0.96 + r() * 0.04);
    const s = Math.cos(v) * rr, t = Math.sin(v) * rr;
    out[i * 3] = cx + N[0] * s + B[0] * t;
    out[i * 3 + 1] = cy + N[1] * s + B[1] * t;
    out[i * 3 + 2] = cz + N[2] * s + B[2] * t;
  }
  return out;
}

// 2: constellation with a crane arm
export function constellationShape(count) {
  const out = new Float32Array(count * 3);
  const r = rand(3);
  const stars = [
    [-3.6, 1.2, 0], [-2.4, 2.1, 0.4], [-1.1, 1.5, -0.3], [0.2, 2.4, 0.2], [1.5, 1.6, -0.2],
    [2.9, 2.2, 0.3], [3.8, 0.9, 0], [2.2, 0.3, 0.5], [0.6, 0.6, -0.4], [-0.9, -0.1, 0.2],
    [-2.6, -0.2, -0.2],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0], [2, 9], [4, 8]];
  // crane: mast, jib and cable down to the harbour floor
  const crane = [
    [[1.0, -2.6, 0], [1.0, -0.4, 0]],
    [[1.0, -0.4, 0], [-1.8, -0.2, 0]],
    [[1.0, -0.4, 0], [2.2, -0.5, 0]],
    [[-1.4, -0.25, 0], [-1.4, -1.4, 0]],
    [[-4.5, -2.6, 0], [4.5, -2.6, 0]],
  ];
  const segs = [...edges.map(([a, b]) => [stars[a], stars[b]]), ...crane];
  for (let i = 0; i < count; i++) {
    const k = r();
    let x, y, z;
    if (k < 0.3) {
      const s = stars[Math.floor(r() * stars.length)];
      const rad = Math.pow(r(), 2.2) * 0.32;
      const a = r() * TAU, b = Math.acos(2 * r() - 1);
      x = s[0] + rad * Math.sin(b) * Math.cos(a);
      y = s[1] + rad * Math.sin(b) * Math.sin(a);
      z = s[2] + rad * Math.cos(b);
    } else if (k < 0.85) {
      const [a, b] = segs[Math.floor(r() * segs.length)];
      const t = r();
      x = a[0] + (b[0] - a[0]) * t + gauss(r) * 0.02;
      y = a[1] + (b[1] - a[1]) * t + gauss(r) * 0.02;
      z = a[2] + (b[2] - a[2]) * t + gauss(r) * 0.02;
    } else {
      // faint background star field
      x = (r() - 0.5) * 12;
      y = (r() - 0.5) * 7;
      z = -2 - r() * 4;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

// 3: three pop-up targets at different depths
export function targetsShape(count) {
  const out = new Float32Array(count * 3);
  const r = rand(4);
  const targets = [
    [-2.6, 0.2, -1.2, 1.1],
    [0.4, -0.3, 0.6, 1.4],
    [3.0, 0.6, -2.0, 0.9],
  ];
  for (let i = 0; i < count; i++) {
    const [cx, cy, cz, R] = targets[Math.floor(r() * targets.length)];
    const k = r();
    let x, y, z;
    if (k < 0.12) {
      // stand post
      x = cx + gauss(r) * 0.03;
      y = cy - R - r() * 2.2;
      z = cz;
    } else {
      const ring = Math.floor(r() * 5); // 5 concentric rings + bullseye
      const rad = ring === 0 ? Math.sqrt(r()) * R * 0.14 : R * (ring / 4) * (0.98 + r() * 0.04);
      const a = r() * TAU;
      x = cx + Math.cos(a) * rad;
      y = cy + Math.sin(a) * rad;
      z = cz + gauss(r) * 0.02;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

// 4: a rippling signal surface (gesture / vision streams)
export function waveShape(count) {
  const out = new Float32Array(count * 3);
  const r = rand(5);
  for (let i = 0; i < count; i++) {
    const x = (r() - 0.5) * 10;
    const z = (r() - 0.5) * 6;
    const d = Math.hypot(x + 1.5, z);
    const y = Math.sin(d * 2.2) * 0.35 * Math.exp(-d * 0.25) + Math.sin(x * 0.8) * 0.2 - 0.6;
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z - 1;
  }
  return out;
}

// 5: helix timeline
export function helixShape(count) {
  const out = new Float32Array(count * 3);
  const r = rand(6);
  for (let i = 0; i < count; i++) {
    const t = r();
    const strand = r() < 0.5 ? 0 : Math.PI;
    const a = t * TAU * 3 + strand;
    const rad = 1.3;
    let x = (t - 0.5) * 11;
    let y = Math.cos(a) * rad;
    let z = Math.sin(a) * rad;
    if (r() < 0.18) {
      // rungs
      const s = r() * 2 - 1;
      y = Math.cos(a) * rad * s;
      z = Math.sin(a) * rad * s;
    }
    out[i * 3] = x + gauss(r) * 0.02;
    out[i * 3 + 1] = y + gauss(r) * 0.02;
    out[i * 3 + 2] = z + gauss(r) * 0.02;
  }
  return out;
}

// 6: open sphere shell with an orbit ring (contact)
export function sphereShape(count) {
  const out = new Float32Array(count * 3);
  const r = rand(7);
  for (let i = 0; i < count; i++) {
    let x, y, z;
    if (r() < 0.75) {
      const a = r() * TAU;
      const b = Math.acos(2 * r() - 1);
      const rad = 2.2 + gauss(r) * 0.03;
      x = rad * Math.sin(b) * Math.cos(a);
      y = rad * Math.cos(b);
      z = rad * Math.sin(b) * Math.sin(a);
    } else {
      const a = r() * TAU;
      const rad = 3.4 + gauss(r) * 0.06;
      x = Math.cos(a) * rad;
      y = Math.sin(a) * rad * 0.18;
      z = Math.sin(a) * rad;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

// scattered random cloud used as per-particle noise offsets
export function noiseField(count) {
  const out = new Float32Array(count * 3);
  const r = rand(99);
  for (let i = 0; i < count * 3; i++) out[i] = gauss(r);
  return out;
}
