# Security, SEO, accessibility and UX checks

Everything here was filtered from the articles, video script and tools Shreya collected (sources in section 8), keeping what fits a static portfolio with one form. Section 7 lists what was left out and why, so nobody has to wonder.

Tick a box only after doing the check, and write the evidence (a number, screenshot or command output) in the pull request.

---

## 1. Security setup

- [ ] No secrets in the code or in anything sent to the browser. Local ones go in `.dev.vars`, which `.gitignore` covers. Live ones use `wrangler secret put`. The planned setup needs none.
- [ ] Before each push, search for key-like text. Before launch, scan the full history with `gitleaks` or `trufflehog`. If a secret was ever committed, **replace it**. Deleting it from the code is not enough.
- [ ] Two-factor sign-in on GitHub, Cloudflare, the domain registrar and the email account.
- [ ] `npm audit` reviewed, lockfile committed, `npm ci` used for deployment. Turn on GitHub's dependency alerts.
- [ ] Art, fonts and scripts all come from this site. No outside CDN.
- [ ] HTTPS only. `www` redirects to the main address, or the reverse.

**Headers.** Put these in `public/_headers`:

```
/*
  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; manifest-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin
```

This is a starting point and has not been tested against the finished site. Then:
- If Astro writes small scripts into the page, they will be blocked. Move them to files or add their hashes. Never add `'unsafe-inline'` to `script-src`.
- `'unsafe-inline'` in `style-src` is there because the camera sets inline `transform` styles and Astro may inline small CSS. Remove it if the build works without it. `data:` in `img-src` is only for tiny inline SVG backgrounds; remove it if none are used.
- There is no WebGL, WebAssembly or Web Worker in this design, so `wasm-unsafe-eval`, `blob:` and `worker-src` are not needed. Do not add them.
- Cloudflare does not apply `_headers` to responses the Worker creates. Set the same headers in the Worker's own code.
- [ ] Every page, island, pin, easter egg and the form work with no Content Security Policy errors in the console.

---

## 2. Contact form server

`worker/index.js` handles `POST /api/contact` and nothing else. Configuration, to be checked against current Cloudflare documentation:

```jsonc
{
  "name": "shreya-portfolio",
  "main": "worker/index.js",
  "compatibility_date": "2026-12-01",
  "assets": { "directory": "./dist", "binding": "ASSETS", "not_found_handling": "404-page", "run_worker_first": ["/api/*"] },
  "send_email": [{ "name": "MAIL", "destination_address": "SHREYA_VERIFIED_ADDRESS" }],
  "ratelimits": [{ "name": "FORM_LIMIT", "namespace_id": "1001", "simple": { "limit": 3, "period": 60 } }]
}
```

The email binding only delivers to a verified address, so the form cannot be used to email strangers. The sender must be on a domain set up in Cloudflare. **Until the domain is ready, leave the form out and show the email address.** Do not ship a form that goes nowhere.

The Worker must:
- [ ] Accept only `POST`, only form or JSON content, and only up to 10 KB. Otherwise reply 405, 415 or 413.
- [ ] Check that the `Origin` header matches the site.
- [ ] Limit repeats by IP address. Reply 429 with "Please wait a minute and try again."
- [ ] Repeat every browser check: lengths, email shape, consent ticked. Never trust the browser.
- [ ] Remove line breaks from the name and email before they go near an email header. Use a fixed subject and sender. Put the visitor's address in Reply-To only after checking it.
- [ ] Send plain text only.
- [ ] Include a hidden trap field with `tabindex="-1"`, `autocomplete="off"` and hidden from screen readers. If filled, pretend to succeed and send nothing.
- [ ] Catch every error. Tell visitors something plain and useful. Never reveal error details or versions.
- [ ] Log only the time and an error type. No names, addresses or messages.
- [ ] Say "Sent" only after the mail service has accepted the message.

Tests required: valid message, each invalid field, no consent, filled trap, wrong origin, oversized body, line breaks in the name, 4 quick sends, and mail service failure.

**In the browser**
- [ ] Never put visitor input or URL values into the page with `innerHTML`. Use `textContent`.
- [ ] Check `?view=`, `?island=`, `?item=`, `?intro=`, `?about=` and `?topic=` against fixed lists. Ignore anything else.
- [ ] Search text typed by the visitor is matched in JavaScript and shown with `textContent` only.
- [ ] Nothing is written to cookies, local storage, session storage or IndexedDB (docs/LEGAL.md 4.3).
- [ ] External links that open a new tab use `rel="noopener"`.

---

## 3. Cloudflare security audit

The skill is already installed in `.claude/skills/security-audit/`. It is Cloudflare's own open-source skill (MIT licence), copied unchanged from https://github.com/cloudflare/security-audit-skill at commit `ff8913ca900023b4b50b7d0db54fb9c321d7d29f`, with its licence file added. It is read-only in purpose: it reviews code and reports problems.

**During the build,** after any change to `worker/`, the form, URL handling, search or headers, ask Fable:

> Use the security-audit skill to do a diff review of this branch against main. Only report problems with a real attacker, a real effect and evidence in the code.

**Before launch,** ask:

> Use the security-audit skill for a focused review of `worker/`, `src/scripts/`, `src/pages/`, `public/_headers`, `wrangler.jsonc` and the dependencies. Leave out `.claude/`, `node_modules/` and `docs/`. Show me the planned number of agents and cost before starting, and wait for my yes. Do not fix anything until I have read the report.

- A full audit can start dozens of agents and take over an hour. When tried on this repository, its planner proposed about 62, mostly because it was counting its own files. This site is small, so the focused review is the right size.
- It recommends running in a disposable container, because it reads code while able to run commands.
- Its dependency check sends package names and versions to a public database. That is fine here, but it will ask.
- [ ] No open findings of medium severity or higher. Any accepted low ones are written down with a reason.

An automated review does not prove the site is secure. It is one check among several.

---

## 4. SEO and sharing

**Being found**
- [ ] Headings and text are in the page source (Ctrl+U), not added by JavaScript.
- [ ] `/robots.txt` allows crawling and links to the sitemap. `/sitemap-index.xml` lists every public page.
- [ ] No `noindex` on public pages. Preview deployments do have it.
- [ ] Every page has one canonical link with the final `https://` address.
- [ ] One version of the domain. Others redirect with 301.
- [ ] Every link works. Every page returns 200. A missing page returns a real 404.
- [ ] `docs/` files are not published.

**Titles and descriptions.** One H1 per page, headings in order, and all titles and descriptions different. Drafts:

| Page | Title (under 60 characters) | Description (under 150 characters) |
|---|---|---|
| `/` | Shreya Setty – XR, Graphics & Computer Vision | Put on the headset and explore islands of real-time graphics, Gaussian splatting and XR work by Shreya Setty, an MSc student in Dublin. |
| `/info/` | Shreya Setty – Projects, Experience & Resume | Projects, experience, skills and contact details for Shreya Setty, seeking XR, graphics and vision internships for 2027. |
| `/work/splats/` | Few-Shot Gaussian Splatting in Noise – Shreya Setty | How a two-person team made few-shot Gaussian splatting work better on noisy and low-light phone photos. |
| `/work/harbour/` | Constellation Harbour in OpenGL – Shreya Setty | A real-time harbour in space with 18 lights, animated cranes, fog and bloom, built in C++ and OpenGL. |
| `/work/gallery/` | TCD Shooting Gallery in Unreal – Shreya Setty | A four-person Unreal Engine 5 game with simulated ballistics, pop-up targets and scripted level building. |
| `/contact/` | Contact Shreya Setty | Write to Shreya Setty about XR, graphics and computer vision internships. |
| `/privacy/`, `/cookies/`, `/terms/`, `/refunds/`, `/accessibility/`, `/credits/` | Privacy Policy – Shreya Setty (and so on) | One plain sentence saying what the page covers |
| `/404` | Page Not Found – Shreya Setty | `noindex` |

- [ ] Open Graph and Twitter tags on every page. Sharing image 1200 × 630, made from the headset and islands art itself, with alt text.
- [ ] Real `favicon.ico`, SVG icon and 180 px Apple touch icon, using a small drawing of the headset from DESIGN.md 6.1.
- [ ] `<html lang="en-IE">`.
- [ ] Links describe their target. Case studies link to each other.
- [ ] No leftover text: search the built site for `lorem`, `example.com`, `TODO`, `placeholder`, `[SHREYA`.

**Structured data.** On `/` use `WebSite` and `Person` (name, url, jobTitle "MSc student", alumniOf RNS Institute of Technology, affiliation Trinity College Dublin, sameAs GitHub and LinkedIn). On case studies use `BreadcrumbList` and `CreativeWork`. Do not use LocalBusiness, reviews, ratings or FAQ. It must match what visitors can see. Check it with Google's Rich Results Test.

**AI search.** Allow search crawlers, including AI ones. Add `/llms.txt` with a short factual summary and links to the main pages. `[SHREYA: do you also want to allow AI training crawlers? Default in this plan: yes, as visibility is the goal. Your drawings would be included.]`

**After launch.** Verify the site in Google Search Console and Bing Webmaster Tools, using a DNS record, and submit the sitemap. No analytics script (docs/LEGAL.md, section 4).

---

## 5. Accessibility and interface

Target: WCAG 2.2 AA. The `web-design-guidelines` skill in `.claude/skills/` holds the detailed interface rules. Run it on every page: "Use web-design-guidelines to review `src/`."

- [ ] The first Tab stop is `Skip to Content`. On `/`, the second is `Quick Version`.
- [ ] Everything works by keyboard, in a sensible order, with no traps. Focus is always visible and never hidden behind fixed controls.
- [ ] Decorative art (people, trees, boats, clouds) cannot be focused and is `aria-hidden`. Only labels, pins and controls are in the Tab order. In island state, a `Skip to Panel Controls` link lets keyboard users jump past an island's pins.
- [ ] Every island and pin is also in the HTML list described in DESIGN.md 10.4, readable with JavaScript off.
- [ ] Real `<button>`, `<a>`, `<dialog>`, `<input>` elements. Never a clickable `<div>`.
- [ ] Every dragging action has a button or arrow-key way to do it. No single-key shortcuts that clash with screen readers.
- [ ] Meaningful images have specific alt text. Decorative ones use `alt=""`. SVG drawings inside buttons use `aria-hidden="true"`, and the button carries the name.
- [ ] The headset has its `role="img"` label. The no-JavaScript map picture has alt text listing all eight islands. Words on drawn signs are also in the HTML.
- [ ] Entering an island, rewards, search counts and form results are announced with `aria-live="polite"`.
- [ ] Nothing is explained by colour alone. Nothing flashes more than three times a second.
- [ ] Contrast matches DESIGN.md section 5.1. No text sits directly on the sea or an island colour.
- [ ] Pins and labels have a 44 × 44 px hit area at every zoom (WCAG 2.5.8 needs at least 24 × 24).
- [ ] Panning and zooming have button and key alternatives (WCAG 2.5.7). Moving content over 5 seconds can be paused (WCAG 2.2.2).
- [ ] Videos have captions, or a description if silent. No autoplay with sound.
- [ ] Text at 200%, zoom at 400%, and 320 px width all work. Zoom is never disabled.
- [ ] Tested with: axe on every page (zero serious problems), keyboard only, NVDA with Firefox or Chrome, VoiceOver on a phone, Windows high contrast, reduced motion.

**Example alt text.** Good: "Dark harbour scene with two cranes lifting glowing stars." Bad: "image1", "Project screenshot".

---

## 6. UX, performance and reliability

**From the shop-design advice, adapted to a portfolio**

| Advice | Here |
|---|---|
| Keep the main button pinned while scrolling | `Put It On ↓` stays near the bottom on the headset screen. On phones, a pinned bar with `Islands`, `Quick Version` and zoom (DESIGN.md 10.1) |
| One filled button per screen | One ink-filled button: `Put It On`, a panel's main action, `Send Message`. Everything else is an outline pill or link (DESIGN.md rule 2.6) |
| Show the real cost early | Say the time: `Quick Version (2 min)`. Real loading percentage, never fake. Say when a link opens a PDF (with size) or another site (`↗`) |
| Show results while editing, not after saving | Denoise slider, live search results, form character count |
| Search forgives typing mistakes | `Search the map` in the menu, with the typo tests in DESIGN.md 8.5 |
| A small label under every icon | `MENU`, Zoom in, Zoom out, Whole map, Sound, Close (DESIGN.md 8.4) |
| Check each field as it is finished | Contact form |
| Fill in the obvious | Browser autofill. `Ask Me About This Project` on a case study opens the form with "A project" selected and "About Celestial Constellation Harbour: " already in the message (DESIGN.md 12) |
| Recently viewed | Menu, last three pins opened, in memory only |
| Keep forms short | One optional and two required fields, plus consent |
| Large images from several angles | Case study images can be enlarged, with captions |
| Short text, clear trail of pages | Breadcrumbs on case studies |
| Real contact details, easy to find | Footer of every page |

**Speed**
- [ ] DESIGN.md section 11.8 limits met on a mid-range phone, using PageSpeed Insights or Lighthouse. Record the numbers.
- [ ] Lighthouse mobile: Performance 85 or more on `/`, 95 on others. Accessibility, Best Practices and SEO 95 or more.
- [ ] Images are WebP or AVIF, with width and height set. Lazy loading for all except the first screen.
- [ ] Animation frames never read layout. Sizes are measured on load and resize only.
- [ ] After 5 minutes of panning, zooming and flying between islands, memory use has settled.
- [ ] Panning holds the frame rates in DESIGN.md 11.8 (record with the browser's Performance panel).

**Reliability**
- [ ] A missing island SVG, font or sound leaves a usable page (the overview picture stays in its place) and no endless loader. The loader always offers `Skip Intro` and `Quick Version`.
- [ ] With JavaScript off, every fact and link is reachable.
- [ ] Code is separated into data, logic and display (DESIGN.md section 11.2). No file over about 300 lines without a reason.
- [ ] Automated tests cover: form rules, Worker, search typos, the state machine, camera maths (zoom around a point, bounds), URL parsing. Browser tests cover every page, the full journey by mouse and by keyboard, deep links, Back and Forward, reduced motion, no JavaScript, axe on every page, and the storage check in docs/LEGAL.md 4.3.
- [ ] GitHub Actions runs build, tests, link check and `npm audit` on every pull request.
- [ ] Tested in current Chrome, Firefox, Safari and Edge, on one real iPhone and one real Android phone.
- [ ] The previous version can be restored. Try it once: `npx wrangler rollback`.
- [ ] An independent person has looked at the site and the form code.

---

## 7. Left out on purpose

| Advice | Why it does not apply |
|---|---|
| Database row-level security, indexes, slow queries, pagination | No database |
| Logins, sessions, password resets, account deletion | No accounts. Deleting messages is covered in LEGAL.md |
| Stripe webhooks, failed payments, refunds | No payments |
| Cart, delivery fees, guest checkout, stock levels, free-delivery offers | Not a shop |
| Trust badges, payment logos, reviews near the button | None exist, so showing them would be false |
| Address autofill, country, quantity, recommended plan | Nothing is posted or sold. Collecting an address would break the "only necessary data" rule. The idea of prefilling is kept for the form's `About` field |
| Refund and shipping details shown early | Nothing is sold. A refund page exists only to say so (docs/LEGAL.md 6.2) |
| Remembering recently viewed between visits | Would need storage and consent. Kept in memory only |
| Filters by price, size or rating | Three main projects do not need them |
| Analytics, conversion tracking, session recording, A/B tests | Would need consent, and add tracking for little benefit |
| LocalBusiness data, street address, phone | A person, not a business. Publishing them is a safety risk |
| Load testing with k6 | Pages are static files. The form is limited by address. Test the limiter instead |
| Concern about being tied to one supplier | Pages are plain files that can move anywhere. Only the small Worker is Cloudflare-specific |

If accounts, a database or payments are ever added, stop, and bring these back **before** writing that code.

---

## 8. Sources

- SEO checklist: https://mail.raseshkoirala.com/blog/seo-checklist-for-claude-websites/
- Production failures: https://beesoul.co/insight/why-your-vibe-coded-apps-will-fail-in-production/
- Where vibe-coded apps break: https://mobilions.com/blog/vibe-coding-apps-break/
- Shop UX: https://webxoo.com/blog/ecommerce-ux-best-practices-that-boost-sales
- David Feldman's video script, supplied by Shreya
- Cloudflare: [headers](https://developers.cloudflare.com/workers/static-assets/headers/), [rate limits](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/), [email binding](https://developers.cloudflare.com/email-service/configuration/send-bindings/)
