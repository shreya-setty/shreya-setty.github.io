// The menu: open and close, search as you type, islands, recently viewed, Pause
// animations, and the "seen every island" reward. DESIGN.md 8.3, 8.5 and 9.4.
import gsap from 'gsap';
import { search } from './search.js';
import { SLUGS, bySlug } from '../data/islands.js';
import { ui } from '../data/content.js';

const $ = (id) => document.getElementById(id);

export function startMenu(app) {
  const menu = $('menu');
  const button = $('menu-button');
  const form = $('menu-search');
  const input = $('search-input');
  const list = $('search-results');
  const empty = $('search-empty');
  const count = $('search-count');
  const index = JSON.parse(form.dataset.index);
  const recent = [];
  let results = [];
  let active = -1;
  let timer = null;

  // With JavaScript the MENU pill opens the dialog instead of following its link.
  button.setAttribute('role', 'button');
  button.setAttribute('aria-haspopup', 'dialog');

  function open() {
    if (menu.open) return;
    menu.showModal();
    if (!app.camera.reduced) gsap.fromTo(menu, { yPercent: -100 }, { yPercent: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform' });
    else gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.15, clearProps: 'opacity' });
    // Focus goes to the search field on desktop only, never on phones (no surprise keyboard).
    if (window.matchMedia('(min-width: 768px) and (pointer: fine)').matches) input.focus();
    else $('menu-close').focus();
  }
  function close() {
    if (menu.open) menu.close();
  }
  menu.addEventListener('close', () => {
    input.value = '';
    render([]);
    empty.hidden = true;
    button.focus({ preventScroll: true });
  });
  button.addEventListener('click', (e) => { e.preventDefault(); open(); });
  button.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); open(); } });
  $('menu-close').addEventListener('click', close);
  // On phones the pinned bar's Islands button opens the menu at the islands list.
  $('islands-button').addEventListener('click', () => {
    open();
    const first = menu.querySelector('[data-menu-island]');
    first.scrollIntoView({ block: 'start' });
    first.focus({ preventScroll: true });
  });

  /** Leave the menu and go to an island, or straight to one of its pins. */
  function visit(island, item) {
    close();
    if (app.current.state === 'loading') return;
    const inside = app.current.state !== 'headset';
    if (item) app.go({ type: 'open', island, item }, { fly: inside, refly: true });
    else app.go({ type: 'enter', island }, { fly: inside, refly: true });
  }

  // ---- Islands ----
  menu.addEventListener('click', (e) => {
    const link = e.target.closest('[data-menu-island], [data-menu-pin]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (link.dataset.menuPin) { const [island, item] = link.dataset.menuPin.split('/'); visit(island, item); } else visit(link.dataset.menuIsland);
  });

  // ---- Search ----
  function render(found) {
    results = found;
    active = found.length ? 0 : -1;
    list.textContent = '';
    found.forEach((entry, n) => {
      const li = document.createElement('li');
      li.id = `result-${n}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', n === active ? 'true' : 'false');
      const title = document.createElement('span');
      title.textContent = entry.title;
      const where = document.createElement('span');
      where.className = 'where';
      where.textContent = entry.where;
      li.append(title, where);
      li.addEventListener('click', () => choose(n));
      list.append(li);
    });
    list.hidden = !found.length;
    input.setAttribute('aria-expanded', found.length ? 'true' : 'false');
    if (active >= 0) input.setAttribute('aria-activedescendant', `result-${active}`); else input.removeAttribute('aria-activedescendant');
  }
  function run() {
    const query = input.value.trim();
    const found = query ? search(index, query, 8) : [];
    render(found);
    empty.hidden = !query || found.length > 0;
    count.textContent = query ? (found.length ? `${found.length} ${found.length === 1 ? 'result' : 'results'}` : 'No results') : '';
  }
  function move(step) {
    if (!results.length) return;
    active = (active + step + results.length) % results.length;
    [...list.children].forEach((li, n) => li.setAttribute('aria-selected', n === active ? 'true' : 'false'));
    input.setAttribute('aria-activedescendant', `result-${active}`);
    list.children[active].scrollIntoView({ block: 'nearest' });
  }
  function choose(n) {
    const entry = results[n];
    if (entry) visit(entry.island, entry.item);
  }
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 120); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
  });
  form.addEventListener('submit', (e) => { e.preventDefault(); clearTimeout(timer); run(); choose(Math.max(0, active)); });
  empty.addEventListener('click', (e) => {
    const word = e.target.closest('[data-try]')?.dataset.try;
    if (!word) return;
    input.value = word;
    run();
    input.focus();
  });

  // ---- Recently viewed: the last three pins, kept in memory for this visit only ----
  const seenIslands = new Set();
  let thanked = false;
  app.panel.onOpen.push((entry) => {
    const key = `${entry.slug}/${entry.item}`;
    const at = recent.findIndex((r) => r.key === key);
    if (at >= 0) recent.splice(at, 1);
    recent.unshift({ key, name: entry.name, island: entry.slug });
    recent.length = Math.min(recent.length, 3);
    const ul = $('recent-list');
    ul.textContent = '';
    for (const r of recent) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `/?island=${r.island}&item=${r.key.split('/')[1]}`;
      a.dataset.menuPin = r.key;
      a.textContent = `${r.name} (${bySlug(r.island).name})`;
      li.append(a);
      ul.append(li);
    }
    $('menu-recent').hidden = false;
    // Small reward (9.4): a pin opened on every island.
    seenIslands.add(entry.slug);
    if (!thanked && SLUGS.every((slug) => seenIslands.has(slug))) {
      thanked = true;
      toast(ui.allSeen);
    }
  });

  function toast(text, seconds = 3) {
    const pill = $('toast');
    pill.textContent = text;
    pill.hidden = false;
    app.say(text);
    gsap.killTweensOf(pill);
    gsap.fromTo(pill, { opacity: 0 }, { opacity: 1, duration: 0.2 });
    gsap.to(pill, { opacity: 0, duration: 0.3, delay: seconds, onComplete: () => { pill.hidden = true; } });
  }

  // ---- Pause animations, for everyone (WCAG 2.2.2) ----
  const pause = $('pause-animations');
  pause.addEventListener('click', () => {
    const paused = document.documentElement.classList.toggle('paused');
    pause.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pause.textContent = paused ? 'Play animations' : 'Pause animations';
    app.say(paused ? 'Animations paused.' : 'Animations playing.');
  });

  // While the menu is open, Escape belongs to it, not to the map.
  app.escapeBlocked = () => menu.open;
  return { open, close, toast };
}
