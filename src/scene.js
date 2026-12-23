import * as THREE from 'three';
import {
  nameShape, reconstructionShape, constellationShape, targetsShape,
  waveShape, helixShape, sphereShape, noiseField,
} from './shapes.js';

// Each formation has a pair of colours, a rotation and a camera distance.
// x shifts the formation away from the text card; alpha dims it behind dense text.
const LOOKS = [
  { a: '#cfe8ff', b: '#8a7dff', spin: 0.0, dist: 9.0, x: 0, alpha: 1 },      // name
  { a: '#9ff3ff', b: '#ff8fd2', spin: 0.15, dist: 10.5, x: 2.6, alpha: 1 },  // splats
  { a: '#fff1c9', b: '#6fa8ff', spin: 0.0, dist: 11, x: -2.3, alpha: 1 },    // harbour
  { a: '#ffb38a', b: '#ff5d73', spin: 0.0, dist: 10.5, x: 2.0, alpha: 1 },   // targets
  { a: '#8affd6', b: '#5b8cff', spin: 0.03, dist: 9.0, x: 0, alpha: 0.8 },   // earlier work
  { a: '#d6c8ff', b: '#62e0ff', spin: 0.1, dist: 12, x: 0, alpha: 0.4 },     // timeline
  { a: '#cfe8ff', b: '#b07dff', spin: 0.12, dist: 10.0, x: 0, alpha: 0.65 }, // contact
];

const vertex = /* glsl */ `
  uniform float uMix;
  uniform float uTime;
  uniform float uNoise;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform vec2 uPointer;
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute vec3 aJitter;
  attribute float aSeed;
  varying float vSeed;
  varying float vDepth;

  // per-particle stagger so the cloud flows rather than snapping
  float ease(float t) { return t * t * (3.0 - 2.0 * t); }

  void main() {
    float delay = aSeed * 0.35;
    float m = ease(clamp((uMix - delay) / (1.0 - 0.35), 0.0, 1.0));
    vec3 p = mix(aFrom, aTo, m);

    // mid-transition swirl
    float swirl = sin(m * 3.14159);
    p += aJitter * swirl * 0.9;

    // sensor-noise style offset, removed as the scene "denoises"
    p += aJitter * uNoise * 0.7;

    // idle drift
    p += 0.03 * vec3(
      sin(uTime * 0.7 + aSeed * 40.0),
      cos(uTime * 0.6 + aSeed * 30.0),
      sin(uTime * 0.5 + aSeed * 20.0));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    // pointer repulsion in view space
    vec2 d = mv.xy / -mv.z - uPointer * 0.6;
    float push = exp(-dot(d, d) * 60.0) * 0.25;
    mv.xy += normalize(d + 1e-5) * push * -mv.z * 0.2;

    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.5 + aSeed) * (1.0 + uNoise * 0.8);
    gl_PointSize = size * uPixelRatio * (8.0 / -mv.z);
    vSeed = aSeed;
    vDepth = -mv.z;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uNoise;
  uniform float uAlpha;
  varying float vSeed;
  varying float vDepth;

  void main() {
    // isotropic 2D Gaussian footprint, the same kernel a splat rasterizer uses
    vec2 c = gl_PointCoord - 0.5;
    float r2 = dot(c, c) * 4.0;
    float alpha = exp(-r2 * 4.0);
    if (alpha < 0.02) discard;
    vec3 col = mix(uColorA, uColorB, vSeed);
    float fog = smoothstep(18.0, 6.0, vDepth);
    float grain = 1.0 - uNoise * 0.4;
    gl_FragColor = vec4(col, alpha * 0.85 * fog * grain * uAlpha);
  }
`;

export function createScene(canvas, { name, onReady }) {
  const isMobile = window.matchMedia('(max-width: 760px)').matches;
  const count = isMobile ? 16000 : 42000;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, LOOKS[0].dist);

  const shapes = [
    nameShape(count, name, isMobile),
    reconstructionShape(count),
    constellationShape(count),
    targetsShape(count),
    waveShape(count),
    helixShape(count),
    sphereShape(count),
  ];

  const geo = new THREE.BufferGeometry();
  const from = new Float32Array(shapes[0]);
  const to = new Float32Array(shapes[1]);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) seeds[i] = Math.random();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geo.setAttribute('aFrom', new THREE.BufferAttribute(from, 3));
  geo.setAttribute('aTo', new THREE.BufferAttribute(to, 3));
  geo.setAttribute('aJitter', new THREE.BufferAttribute(noiseField(count), 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);

  const uniforms = {
    uMix: { value: 0 },
    uTime: { value: 0 },
    uNoise: { value: 3.0 },
    uPixelRatio: { value: renderer.getPixelRatio() },
    uSize: { value: isMobile ? 5.0 : 4.2 },
    uPointer: { value: new THREE.Vector2(9, 9) },
    uAlpha: { value: 1 },
    uColorA: { value: new THREE.Color(LOOKS[0].a) },
    uColorB: { value: new THREE.Color(LOOKS[0].b) },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  scene.add(points);

  // state driven from main.js
  const state = {
    progress: 0,    // float section index, e.g. 1.4 = 40% from section 1 to 2
    intro: 1,       // 1 = full noise on load, animated to 0 by GSAP
    pointer: new THREE.Vector2(9, 9), // off-screen until the mouse moves
  };
  let segment = 0;
  const colA = new THREE.Color(), colB = new THREE.Color();
  const tmpA = new THREE.Color(), tmpB = new THREE.Color();

  function setSegment(i) {
    if (i === segment) return;
    segment = i;
    from.set(shapes[i]);
    to.set(shapes[Math.min(i + 1, shapes.length - 1)]);
    geo.attributes.aFrom.needsUpdate = true;
    geo.attributes.aTo.needsUpdate = true;
  }

  const smooth = (t) => {
    // hold each formation for the middle of its section
    const x = Math.min(Math.max((t - 0.2) / 0.6, 0), 1);
    return x * x * (3 - 2 * x);
  };

  let last = performance.now();
  let t = 0;
  let rotY = 0;
  function frame() {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    const p = Math.min(Math.max(state.progress, 0), shapes.length - 1);
    const i = Math.min(Math.floor(p), shapes.length - 2);
    setSegment(i);
    const f = smooth(p - i);
    uniforms.uMix.value = f;
    uniforms.uTime.value = t;

    // splat chapter: particles arrive noisy and denoise as you settle on it
    const toSplat = p - 1;
    const splatNoise = toSplat > -1 && toSplat < 0 ? Math.pow(-toSplat, 0.6) * 1.4 : 0;
    uniforms.uNoise.value = state.intro * 3.0 + splatNoise * (i === 0 ? f : 0);

    const la = LOOKS[i], lb = LOOKS[i + 1];
    colA.set(la.a).lerp(tmpA.set(lb.a), f);
    colB.set(la.b).lerp(tmpB.set(lb.b), f);
    uniforms.uColorA.value.copy(colA);
    uniforms.uColorB.value.copy(colB);

    const spin = la.spin + (lb.spin - la.spin) * f;
    rotY += spin * dt;
    // flat formations (name, targets) ease back to facing the camera
    const facing = 1 - Math.min(spin / 0.04, 1);
    const home = Math.round(rotY / (Math.PI * 2)) * Math.PI * 2;
    rotY += (home - rotY) * 0.06 * facing;
    points.rotation.y = rotY;

    uniforms.uPointer.value.lerp(state.pointer, 0.08);

    uniforms.uAlpha.value = la.alpha + (lb.alpha - la.alpha) * f;
    const offX = la.x + (lb.x - la.x) * f;
    points.position.x += (offX * (isMobile ? 0 : 1) - points.position.x) * 0.08;

    const dist = la.dist + (lb.dist - la.dist) * f;
    const px = Math.abs(state.pointer.x) <= 1 ? state.pointer.x : 0;
    const py = Math.abs(state.pointer.y) <= 1 ? state.pointer.y : 0;
    camera.position.x += (px * 0.6 - camera.position.x) * 0.05;
    camera.position.y += (py * 0.4 - camera.position.y) * 0.05;
    camera.position.z += (dist - camera.position.z) * 0.08;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    uniforms.uPixelRatio.value = renderer.getPixelRatio();
  }
  window.addEventListener('resize', resize);

  requestAnimationFrame(frame);
  onReady?.();
  return state;
}
