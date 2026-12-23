// What each pin's panel says. Every word comes from content.js (DESIGN.md section 13).
// One source: the same data fills the map's pins, the panels and the plain HTML list.
import {
  about, contactNotes, earlier, education, jobs, leadership, nextStop, profile, projectNotes,
  projects, REWRITE, skills, smallPrint, ui,
} from './content.js';

const project = (slug) => projects.find((p) => p.slug === slug);

function projectPin(slug, extra = {}) {
  const p = project(slug);
  return {
    item: p.item,
    title: p.title,
    kicker: p.kicker,
    paras: [[p.team, p.summary].filter(Boolean).join(' '), [p.how, p.result].filter(Boolean).join(' ')],
    stats: p.stats,
    tags: p.tags,
    primary: { label: p.caseButton, href: p.caseHref },
    open: [p.open],
    ...extra,
  };
}

const note = (item, n, extra = {}) => ({ item, title: n.title, kicker: extra.kicker || '', paras: [n.text], open: n.open ? [n.open] : [], ...extra });

export const PINS = {
  projects: [
    projectPin('splats', { slider: true }),
    note('tripod', projectNotes.tripod, { kicker: 'Splat Lab' }),
    note('gpu', projectNotes.gpu, { kicker: 'Splat Lab' }),
    note('depth', projectNotes.depth, { kicker: 'Splat Lab' }),
    projectPin('harbour'),
    note('lighthouse', projectNotes.lighthouse, { kicker: 'Star Harbour' }),
    projectPin('gallery'),
    note('team', projectNotes.team, { kicker: 'The Arcade' }),
    note('desk', projectNotes.desk, { kicker: 'The Arcade' }),
  ],
  experience: [
    ...jobs.map((j) => ({ item: j.item, title: j.where, kicker: `${j.role} · ${j.when}`, paras: [j.what], open: [] })),
    { item: 'departures', title: 'Destination board', kicker: 'Next stop', paras: [profile.goal], sign: nextStop, primary: { label: ui.writeToMe, href: '/contact/' }, open: [] },
  ],
  earlier: earlier.map((e) => ({
    item: e.item, title: e.title, kicker: e.kicker, paras: [e.text, e.credit].filter(Boolean), tags: e.tags,
    links: [{ label: e.linkLabel, href: e.link, external: true }], open: e.open ? [e.open] : [],
  })),
  education: [
    { item: 'college', title: education.msc.title, kicker: `${education.msc.where} · ${education.msc.when}`, paras: [], list: { label: 'Modules', items: education.msc.modules }, open: [] },
    { item: 'be-building', title: education.be.title, kicker: `${education.be.where} · ${education.be.when}`, paras: [], open: [] },
    { item: 'noticeboard', title: 'Certificates', kicker: 'Noticeboard', paras: [], list: { label: 'Certificates', items: education.certificates }, open: [education.certificatesOpen] },
  ],
  skills: [
    { item: 'market-hall', title: 'Skills', kicker: 'Market hall', paras: [], groups: skills, open: [] },
  ],
  leadership: leadership.map((l) => ({ item: l.item, title: l.where, kicker: l.role, paras: [l.what], open: [] })),
  about: about.map((a) => ({ item: a.item, title: a.title, kicker: 'About me', paras: [a.caption], open: [REWRITE] })),
  contact: [
    {
      item: 'postbox', title: contactNotes.postbox.title, kicker: 'Post office', paras: [contactNotes.postbox.text], email: profile.email,
      primary: { label: ui.writeToMe, href: '/contact/' },
      links: [{ label: 'GitHub ↗', href: profile.github, external: true }, { label: 'LinkedIn ↗', href: profile.linkedin, external: true }], open: [],
    },
    { item: 'resume-kiosk', title: contactNotes.resume.title, kicker: 'Kiosk', paras: [contactNotes.resume.text], primary: { label: 'Open Resume (PDF)', href: profile.resumeHref }, open: [profile.resumeOpen] },
    { item: 'contact-lighthouse', title: contactNotes.lighthouse.title, kicker: 'Lighthouse', paras: [contactNotes.lighthouse.text], primary: { label: 'Open Quick Version', href: '/info/' }, open: [] },
  ],
};

// The Small Print sandbar (7.3): a pin on the sea, not on an island.
export const SMALL_PRINT = { item: 'small-print', title: 'Small print', kicker: 'Sandbar', paras: [], pageLinks: smallPrint, open: [] };

export const pinsFor = (slug) => PINS[slug] || [];
