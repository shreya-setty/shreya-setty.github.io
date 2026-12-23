// The opening: loader with real progress, the headset screen, the reveal, taking it off.
// DESIGN.md 4.1 to 4.3, 4.7, 4.8 and 9.6.
import gsap from 'gsap';
import { fitCamera } from './camera-math.js';
import { seeded } from '../lib/seeded.js';

const $ = (id) => document.getElementById(id);
const MIN_LOADER = 600;
const SLOW_AFTER = 8000;

/** Count what really loads: the fonts, the headset drawings and the overview art. */
function watchLoading(onProgress) {
  const images = [...document.querySelectorAll('#headset img, .sea img:not([loading="lazy"])')];
  const total = images.length + 1;
  let done = 0;
  const tick = () => { done += 1; onProgress(done / total); };
  const waits = images.map((img) => new Promise((resolve) => {
    const finish = () => { tick(); resolve(); };
    if (img.complete) finish();
    else { img.addEventListener('load', finish, { once: true }); img.addEventListener('error', finish, { once: true }); }
  }));
  waits.push(document.fonts.ready.then(tick, tick));
  return Promise.all(waits);
}

export function startIntro(app, target) {
  const stage = app.map.closest('.stage');
  const loader = $('loader');
  const screen = $('headset-screen');
  const move = $('headset-move');
  const tilt = $('headset-tilt');
  const dark = $('headset-dark');
  const merges = [...screen.querySelectorAll('.lens.merge')];
  const hint = $('hint');
  const status = $('loader-status');
  const count = $('loader-count');
  const heading = document.querySelector('h1');
  const straightIn = target.state !== 'headset';
  const began = performance.now();
  let loaded = false;
  let skipAsked = false;
  let reveal = null;
  let hintShown = false;

  // ---- Loader ----
  status.textContent = 'Loading…';
  const letters = $('loader-letters');
  if (!straightIn && !app.camera.reduced) {
    const words = letters.textContent.split(' ');
    letters.textContent = '';
    let n = 0;
    for (const word of words) {
      const w = document.createElement('span');
      w.className = 'w';
      for (const ch of word) {
        const l = document.createElement('span');
        l.className = 'l';
        l.textContent = ch;
        w.append(l);
        gsap.from(l, { y: 12, opacity: 0, duration: 0.5, delay: n * 0.03, ease: `back.out(${(1.4 + seeded(`loader-${n}`, 1) * 0.8).toFixed(2)})` });
        n += 1;
      }
      letters.append(w, ' ');
    }
  }
  const slowTimer = setTimeout(() => { $('loader-slow').hidden = false; }, SLOW_AFTER);

  function leaveLoader(to) {
    clearTimeout(slowTimer);
    status.textContent = 'Loaded.';
    document.documentElement.classList.remove('from-start');
    const gone = () => { loader.remove(); window.__app = app; };
    if (to === 'headset') {
      app.go({ type: 'loaded' }, { push: false, fly: false });
      if (app.camera.reduced) gsap.to(loader, { opacity: 0, duration: 0.3, onComplete: gone });
      else gsap.to(loader, { yPercent: -100, duration: 0.6, ease: 'power3.inOut', onComplete: gone });
      $('put-on').focus({ preventScroll: true });
    } else {
      if (to === 'skip') app.go({ type: 'skip' }, { fly: false });
      app.camera.resize();
      gsap.to(loader, { opacity: 0, duration: 0.2, onComplete: gone });
      if (to === 'skip') { heading.focus({ preventScroll: true }); showHint(); }
    }
  }

  watchLoading((part) => { count.textContent = `${Math.round(part * 100)}%`; }).then(() => {
    loaded = true;
    if (skipAsked) return leaveLoader('skip');
    if (straightIn) return leaveLoader('deep');
    const wait = Math.max(0, MIN_LOADER - (performance.now() - began));
    return setTimeout(() => leaveLoader(skipAsked ? 'skip' : 'headset'), wait);
  });
  $('skip-intro').addEventListener('click', () => {
    if (skipAsked) return;
    skipAsked = true;
    // Skip works at any point: the world shows as soon as its art is ready.
    if (loaded) { clearTimeout(slowTimer); gsap.killTweensOf(loader); leaveLoader('skip'); }
  });

  // ---- Hint ----
  function showHint() {
    if (hintShown) return;
    hintShown = true;
    hint.hidden = false;
    gsap.from(hint, { opacity: 0, duration: 0.3 });
    const hide = () => {
      for (const type of ['pointerdown', 'keydown', 'wheel']) window.removeEventListener(type, hide);
      gsap.to(hint, { opacity: 0, duration: 0.3, onComplete: () => { hint.hidden = true; } });
    };
    setTimeout(hide, 6000);
    for (const type of ['pointerdown', 'keydown', 'wheel']) window.addEventListener(type, hide, { once: true, passive: true });
  }

  // ---- Headset screen ----
  function showHeadset() {
    screen.hidden = false;
    gsap.set([move, dark, ...merges, app.map], { clearProps: 'all' });
    stage.classList.remove('revealing');
  }
  function hideHeadset() {
    screen.hidden = true;
    stage.classList.remove('revealing');
    gsap.set(app.map, { clearProps: 'clipPath,opacity' });
  }

  function buildReveal() {
    const box = move.getBoundingClientRect();
    const fit = fitCamera(app.camera.vw, app.camera.vh);
    const lens = { r: 0, drift: 1.15 };
    const paintMap = () => {
      app.map.style.clipPath = `circle(${lens.r}vmax at 50% 50%)`;
      app.camera.set({ x: fit.x, y: fit.y, z: fit.z * lens.drift });
    };
    const tl = gsap.timeline({ paused: true });
    tl.to(move, { scale: 2.2, x: app.camera.vw / 2 - (box.left + box.width / 2), y: app.camera.vh / 2 - (box.top + box.height * 0.5125), duration: 0.5, ease: 'power2.in' }, 0)
      .to('#put-on', { opacity: 0, duration: 0.2 }, 0)
      .to(dark, { opacity: 1, duration: 0.4, ease: 'none' }, 0.3)
      .set(merges, { opacity: 1 }, 0.5)
      .to(merges[0], { xPercent: 63, scale: 1.3, duration: 0.6, ease: 'power2.inOut' }, 0.5)
      .to(merges[1], { xPercent: -63, scale: 1.3, duration: 0.6, ease: 'power2.inOut' }, 0.5)
      .to(lens, { r: 150, drift: 1, duration: 0.9, ease: 'power3.inOut', onUpdate: paintMap }, 0.7);
    return tl;
  }

  function putOn() {
    if (app.current.state !== 'headset') return;
    if (reveal?.isActive()) { reveal.progress(1); return; }
    app.go({ type: 'putOn' }, { fly: false });
  }
  function takeOff() {
    if (reveal?.isActive()) { reveal.progress(0); return; }
    app.go({ type: 'takeOff' }, { fly: false });
  }

  function arrived() {
    hideHeadset();
    heading.focus({ preventScroll: true });
    showHint();
  }

  app.watchers.push((now, before, how = {}) => {
    const wasOff = before.state === 'headset' || before.state === 'loading';
    if (now.state === 'headset' && before.state !== 'headset') {
      // Take it off: the reveal played backwards in 1.2 s (4.7).
      const from = before.state;
      showHeadset();
      if (from === 'loading' || how.restore || app.camera.reduced) {
        if (app.camera.reduced && from !== 'loading') gsap.from(screen, { opacity: 0, duration: 0.3 });
        if (from !== 'loading') $('put-on').focus({ preventScroll: true });
        return;
      }
      app.camera.set(fitCamera(app.camera.vw, app.camera.vh));
      stage.classList.add('revealing');
      reveal = buildReveal();
      reveal.progress(1).timeScale(1.6 / 1.2).reverse();
      reveal.eventCallback('onReverseComplete', () => { showHeadset(); $('put-on').focus({ preventScroll: true }); });
    } else if (wasOff && now.state !== 'headset' && now.state !== 'loading') {
      if (before.state === 'loading' || how.restore) { app.camera.set(fitCamera(app.camera.vw, app.camera.vh)); hideHeadset(); return; }
      app.camera.resize();
      if (app.camera.reduced) {
        // Reduced motion: a 300 ms cross-fade instead of the reveal (4.8).
        app.camera.set(fitCamera(app.camera.vw, app.camera.vh));
        stage.classList.add('revealing');
        gsap.fromTo(app.map, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'none', onComplete: arrived });
        return;
      }
      stage.classList.add('revealing');
      reveal = buildReveal();
      reveal.eventCallback('onComplete', arrived);
      reveal.play(0);
    }
  });

  $('put-on').addEventListener('click', putOn);
  move.addEventListener('click', putOn);
  $('take-off').addEventListener('click', () => { if (app.current.state !== 'headset') takeOff(); });
  // A second click or key during the reveal skips to its end.
  window.addEventListener('pointerdown', (e) => { if (reveal?.isActive() && !e.target.closest('#put-on, #headset-move, #take-off')) reveal.progress(reveal.reversed() ? 0 : 1); });
  window.addEventListener('keydown', (e) => {
    if (reveal?.isActive()) { if (e.key !== 'Tab') reveal.progress(reveal.reversed() ? 0 : 1); return; }
    if (app.current.state === 'headset' && e.key === 'ArrowDown') { e.preventDefault(); putOn(); }
  });
  screen.addEventListener('wheel', (e) => { if (e.deltaY > 40) putOn(); }, { passive: true });
  let touchY = null;
  screen.addEventListener('pointerdown', (e) => { touchY = e.pointerType === 'touch' ? e.clientY : null; });
  screen.addEventListener('pointerup', (e) => { if (touchY !== null && touchY - e.clientY > 40) putOn(); touchY = null; });

  // Hovering tilts the headset up to 4 degrees toward the pointer.
  screen.addEventListener('pointermove', (e) => {
    if (app.camera.reduced || e.pointerType === 'touch') return;
    const box = move.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (box.width / 2)));
    tilt.style.transform = `rotate(${(dx * 4).toFixed(2)}deg)`;
  });
  screen.addEventListener('pointerleave', () => { tilt.style.transform = ''; });

  return { putOn, takeOff, showHint };
}
