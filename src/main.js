import '@fontsource-variable/space-grotesk';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { profile, projects, earlier, experience, skills } from './content.js';
import { createScene } from './scene.js';

gsap.registerPlugin(ScrollTrigger);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- markup ----------
const app = document.getElementById('app');
app.innerHTML = `
  <section class="panel hero" id="top" data-panel>
    <div class="hero-inner">
      <p class="mono eyebrow reveal">${esc(profile.role)}</p>
      <h1 class="sr-only">${esc(profile.name)}</h1>
      <p class="lede reveal">${esc(profile.tagline)}</p>
      <div class="hero-cta reveal">
        <a class="btn" href="#work">See the work</a>
        <a class="btn ghost" href="${esc(profile.resume)}" target="_blank" rel="noopener">Resume</a>
      </div>
    </div>
    <p class="mono scroll-hint">Scroll to denoise ↓</p>
  </section>

  <div id="work"></div>
  ${projects.map((p, i) => `
  <section class="panel project ${i % 2 ? 'right' : 'left'}" id="${esc(p.id)}" data-panel>
    <article class="card">
      <p class="mono eyebrow reveal"><span class="idx">${esc(p.index)}</span> ${esc(p.kicker)}</p>
      <h2 class="reveal">${esc(p.title)}</h2>
      <p class="reveal">${esc(p.blurb)}</p>
      <div class="stats reveal">
        ${p.stats.map((s) => `<div><strong>${esc(s.value)}</strong><span class="mono">${esc(s.label)}</span></div>`).join('')}
      </div>
      <ul class="tags reveal">${p.tags.map((t) => `<li class="mono">${esc(t)}</li>`).join('')}</ul>
      ${p.links.length ? `<p class="links reveal">${p.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</p>` : ''}
    </article>
  </section>`).join('')}

  <section class="panel earlier" data-panel>
    <div class="wide">
      <p class="mono eyebrow reveal"><span class="idx">04</span> Earlier work</p>
      <div class="grid">
        ${earlier.map((e) => `
        <a class="tile reveal" href="${esc(e.link)}" target="_blank" rel="noopener">
          <h3>${esc(e.title)} <span>↗</span></h3>
          <p>${esc(e.text)}</p>
          <ul class="tags">${e.tags.map((t) => `<li class="mono">${esc(t)}</li>`).join('')}</ul>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="panel experience" id="experience" data-panel>
    <div class="wide">
      <p class="mono eyebrow reveal"><span class="idx">05</span> Experience</p>
      <ol class="timeline">
        ${experience.map((x) => `
        <li class="reveal">
          <span class="mono when">${esc(x.when)}</span>
          <div><h3>${esc(x.what)} <em>· ${esc(x.where)}</em></h3><p>${esc(x.note)}</p></div>
        </li>`).join('')}
      </ol>
      <ul class="tags skills reveal">${skills.map((s) => `<li class="mono">${esc(s)}</li>`).join('')}</ul>
    </div>
  </section>

  <section class="panel contact" id="contact" data-panel>
    <div class="contact-inner">
      <p class="mono eyebrow reveal"><span class="idx">06</span> Contact</p>
      <h2 class="big reveal">Looking for XR, graphics and vision internships for 2027.</h2>
      <a class="mail reveal" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
      <p class="socials reveal mono">
        <a href="${esc(profile.github)}" target="_blank" rel="noopener">GitHub</a>
        <a href="${esc(profile.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${esc(profile.resume)}" target="_blank" rel="noopener">Resume PDF</a>
      </p>
      <p class="mono foot">${esc(profile.location)} · Rendered live with Three.js and custom GLSL</p>
    </div>
  </section>
`;

// ---------- 3D ----------
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const panels = [...document.querySelectorAll('[data-panel]')];
document.getElementById('hud-total').textContent = String(panels.length - 1).padStart(2, '0');

let state = null;
// the name is sampled from canvas text, so wait for the font (max 1.5 s)
await Promise.race([
  document.fonts.load('700 150px "Space Grotesk Variable"'),
  new Promise((r) => setTimeout(r, 1500)),
]).catch(() => {});
try {
  state = createScene(document.getElementById('gl'), { name: profile.name });
} catch (e) {
  document.body.classList.add('no-webgl');
  console.warn('WebGL unavailable', e);
}

// ---------- smooth scroll ----------
const lenis = reduced ? null : new Lenis({ lerp: 0.09 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (ev) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { ev.preventDefault(); lenis.scrollTo(target, { offset: 0 }); }
    }));
}

// scroll position → float section index, 0 when hero is centred, 1 at project 1, ...
function sectionProgress() {
  const mid = window.scrollY + window.innerHeight / 2;
  const centres = panels.map((p) => p.offsetTop + p.offsetHeight / 2);
  if (mid <= centres[0]) return 0;
  for (let i = 0; i < centres.length - 1; i++) {
    if (mid < centres[i + 1]) return i + (mid - centres[i]) / (centres[i + 1] - centres[i]);
  }
  return centres.length - 1;
}

const hud = document.getElementById('hud-section');
const fill = document.getElementById('scroll-fill');
gsap.ticker.add(() => {
  const p = sectionProgress();
  if (state) state.progress = p;
  hud.textContent = String(Math.round(p)).padStart(2, '0');
  const max = document.documentElement.scrollHeight - window.innerHeight;
  fill.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
});

// intro: the cloud starts as pure noise and resolves into the name
if (state) {
  gsap.to(state, { intro: 0, duration: reduced ? 0.01 : 2.6, ease: 'power3.out', delay: 0.2 });
}

window.addEventListener('pointermove', (e) => {
  if (!state) return;
  state.pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
});

// ---------- text reveals ----------
if (!reduced) {
  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.from(el, {
      y: 28, opacity: 0, filter: 'blur(8px)', duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
    });
  });
  // count-up for numeric stats
  document.querySelectorAll('.stats strong').forEach((el) => {
    const m = el.textContent.match(/^([^\d]*)([\d.]+)(.*)$/);
    if (!m || !/^[~+\-]*$/.test(m[1])) return;
    const [, pre, num, post] = m;
    const decimals = (num.split('.')[1] || '').length;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: parseFloat(num), duration: 1.6, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => { el.textContent = pre + obj.v.toFixed(decimals) + post; },
    });
  });
}
