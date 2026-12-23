# Build log

## Status
Current step: 14 (full review). Steps 0 to 13 are done; step 13 was skipped by its default (email only, no form).
Last updated: 2026-12-23

## Steps
- [x] 0 Plan
- [x] 1 Foundation
- [x] 2 The art kit
- [x] 3 Camera and input
- [x] 4 Loader, headset and reveal
- [x] 5 Projects island
- [x] 6 Work Experience and Earlier Work
- [x] 7 Education, Skills and Leadership
- [x] 8 About Me, Contact and the sea
- [x] 9 Words and plain pages
- [x] 10 Menu, search and controls
- [x] 11 Phones, keyboard and screen readers
- [x] 12 Performance and sound
- [x] 13 Contact form
- [ ] 14 Full review
- [ ] 15 Pull request

## The idea
The portfolio is a small world inside a cartoon VR headset. A loader plays, the headset appears, and "putting it on" zooms through the lenses into a dusk sea of eight crowded islands, one per part of Shreya's work and life. Pins on each island open panels with the real facts, and a plain Quick Version page gives a recruiter everything in two minutes.

## States and transitions
The site is always in exactly one of five states.

| State | Reached from | By |
|---|---|---|
| `loading` | first visit to `/` | page load |
| `headset` | `loading`; `world` or `island` | loader finishes; the `Shreya Setty` pill (Take It Off) |
| `world` | `headset`; `loading`; `island` | Put It On; Skip Intro or `?view=world`; Escape, Back to Map, Whole map |
| `island` | `world`; `island`; `panel`; `loading` | click an island, label or menu entry, or zoom past 1.8× over it; Previous/Next Island; close the panel; a deep link with `island=` |
| `panel` | `island`; `panel`; `loading` | click a pin; Prev/Next in the panel; a deep link with `item=` |

Escape closes the panel, then the menu, then leaves the island for the world. Back and Forward walk the same states through the URL (DESIGN.md 11.6).

## Open items (DESIGN.md section 15) and the default in use
| # | Item | Default used in this build |
|---|---|---|
| 1 | Resume PDF without phone number | Resume buttons link to `/info/#resume`, which shows `[SHREYA: resume PDF]`. No resume generated |
| 2 | Long-term email | `settys@tcd.ie` wherever an email is shown, plus `[SHREYA: long-term email]` in the policies |
| 3 | Domain name | `https://example.invalid` unless the `SITE_URL` environment variable is set at build time (see Decisions: GitHub Pages) |
| 4 | Project images and videos | Picture areas show a large drawing of the pinned element |
| 5 | Teammates' names | "a two-person team", "a four-person team". No names |
| 6 | Each `[SHREYA: …]` in section 13 | Sentence left out of live pages, marker kept in `content.js` |
| 7 | Twelve About Me captions | Placeholder captions from 13.8, each followed by `[SHREYA: rewrite]` |
| 8 | Contact form | No form. `/contact/` shows the email only |
| 9 | Policy dates and approval | `[date of launch]` markers |
| 10 | Sound | Left out and the toggle hidden unless step 12 has time |
| 11 | AI training crawlers | Allowed |
| 12 | Shreya's own sketches | Fable's drawings |

## Unclear or contradictory, and the reading chosen
- **Menu colours.** 8.3 says "Paper background, ink text" and "arrow turns `--sea`"; 18.2 says text links are "Ink" with a `--sea` underline. These are left over from the earlier light palette. Reading: follow 5.1 and 5.5 (DESIGN.md says earlier sections win over section 18): menu is `--night-2` with `--text`, hover accents are `--lamp`.
- **"White" and "paper" in section 6 and 7** (white cane, paper wedge, paper blobs, cream boats). Reading: `--moon`, which 5.1 names as the lightest art colour.
- **Souvenir shelf.** 6.8 says "five small stylised landmarks" and then lists six (five trips plus the Georgian door for Dublin). Reading: draw all six; the door is its own pin.
- **"At random".** 6.2 and 6.3 say targets and clock hands are random; 18.3 bans `Math.random()`. Reading: seeded from the element id.
- **Rule numbers.** Section 1 cites "rule 2.6" for recruiter speed (that is rule 2.2) and 6.0 cites "rule 2.4" correctly. Reading: by meaning.
- **Section 17** has a stray "18. Craft rules" line under its heading. Ignored.
- **Menu page links.** 8.3 lists Quick Version, three case studies, Contact, Resume and six small-print links; 18.5 says "at most 6 page links". Reading: six main page links, with the small print as one compact row beneath (8.3 wins as the earlier section).
- **CI.** Step 1 lists build, test, e2e and audit; QUALITY section 6 adds a link check. Reading: include a link check, written as a small script over `dist/` (no new dependency).
- **URL parameters.** QUALITY section 2 lists `?intro=`, which DESIGN.md never defines. Reading: not implemented; unknown parameters are ignored.
- **Clone address** in BUILD-PROMPTS.md says `scrapbook-portfolio`; the repository is `shreya-setty/portfolio`.
- **Visited pin tick / panel highlight colours** are given in tokens already; no conflict.

## Decisions
- **GitHub Pages as well as Cloudflare.** The collaborator running this build (Sai) asked for the site to be served at `https://shreya-setty.github.io`. DESIGN.md 11.1 plans Cloudflare Workers. The build output is plain static files, so it works on either. This branch adds a GitHub Pages workflow that is **manual only** (`workflow_dispatch`), builds with `SITE_URL=https://shreya-setty.github.io`, and does nothing until Shreya turns Pages on. Nothing is deployed by this build. What changes on Pages is listed under "Questions for Shreya".
- **Local server.** `astro preview` in Astro 7 starts a background process and returns, which Playwright cannot wait on. `scripts/serve.mjs` serves `dist/` instead (no dependency), sends the headers from `public/_headers` so the Content Security Policy is tested on every run, and returns a real 404.
- **svgo not installed.** Its own dependencies fail `npm audit`. The art is written as small drawing functions, so there is nothing for it to optimise. Astro's copy of svgo is pinned to patched sub-dependencies with `overrides` in `package.json`.
- **Icons and sharing image** in `public/` are interim drawings until step 9 remakes them from the finished headset.
- **`robots.txt`** is generated from the site address, so it never points at the placeholder domain once `SITE_URL` is set.
- **Art is written as drawing functions, not `.svg` files.** `src/art/*.js` holds small functions that return hand-written SVG (a person, a house, a ferry). DESIGN.md 11.2 expected one `.svg` file per drawing in `src/islands/`. Functions let the same drawing change colour, pose and lit windows from a seed, and keep outline weights identical everywhere. Each island still renders as one inline `<svg>` with element ids (11.4). Anyone redrawing by hand can replace a function's body with exported SVG.
- **Contact sheets** are at `/dev/<name>/` and are built only with `DEV_PAGES=1`, so they are never in a production build.
- **Pixel art, at Sai's request (2026-12-23).** The collaborator running the build asked for every asset to have a pixelated, old-game feel. DESIGN.md 5.3 describes smooth ink-outlined vector art, so this is a change to the look and is listed under "Questions for Shreya". How it works: the drawings are still hand-written SVG in `src/art/`, but `scripts/render-art.mjs` renders each one with hard edges at one sprite pixel per 3 world units (2 for the headset) into small PNG sprites in `public/art/`, shown scaled up with `image-rendering: pixelated`. The smallest things (people, bikes, lamps) are drawn directly as pixel grids. Words on signs use the site's own 3 × 5 pixel letters (`src/art/letters.js`), so no font is involved. Palette, flat fills, light direction, lit windows and the ban on gradients, glows and other people's art are unchanged. Parts that move are separate sprites. Consequences: islands are images, not inline SVG (11.3, 11.4); the per-island size budget is met many times over (all sprites together were 45 KB at step 2); words too long for pixel letters on a small sign (stall names) are shown as label pills instead.
- **Whole map** fits the box around the eight islands (with room for labels) plus a 6% margin, not the full 6000 × 4000 world, so the islands fill the screen as 4.4 asks. On phones the 0.15 zoom floor from 11.5 applies, so the overview there shows part of the map and is panned.
- **Step order.** Sai asked for the map to look full, like the reference, as soon as possible, so step 5 (Projects island) is being built before step 4 (loader and headset). The two do not depend on each other.
- **Density.** At Sai's request the islands aim for the top of the 25 to 40 range or above, with larger landmarks, so nothing looks empty. The reference is followed for its principles only (DESIGN.md section 1).
- No `.clan` file: DESIGN.md section 17 removed it on purpose. This log is the handover.

## Risks
- **Art quality and volume.** About 250 hand-written SVG elements. Mitigation: a shared kit and drawing helpers first (step 2), Projects as the bar (step 5), contact sheets and up to three redraw rounds per step.
- **Performance** with eight dense inline SVGs. Mitigation: off-screen hiding, overview WebP, animation budget (step 12).
- **Content Security Policy** against Astro's inline scripts and styles. Mitigation: scripts as files from step 1, test with the header applied in preview.
- **Context length.** Mitigation: commit and update this log at every step.
- **Launch blockers** that only Shreya can clear (resume, email, captions, images, permissions). The build does not wait for them.

## Measurements
- Step 3 (placeholder islands, headless Chromium on the build machine): panning held 60 fps at 1440 px and 375 px, and still 60 fps with 4× CPU slowdown. To be measured again once all islands are drawn (step 12). Command: `node scripts/fps.mjs`.

## Placeholders still open

## Needs a person
- Turning on GitHub Pages (repository settings) and choosing how `shreya-setty.github.io` is served: see Questions.

## Questions for Shreya
- **Hosting at `shreya-setty.github.io`.** That address is served only from a repository named `shreya-setty.github.io` on your account. Options: (a) create that repository (public) and publish only the built files there, keeping this source repository private; or (b) rename this repository to `shreya-setty.github.io` and turn Pages on, which on a free account needs the repository to be public, against the README's "keep this repository private". Option (a) fits the documents better.
- **If GitHub Pages is the host,** these documents need a matching edit before launch: the privacy policy names Cloudflare as host (LEGAL.md section 3) and would have to name GitHub; `public/_headers` is ignored by Pages, so the security headers in QUALITY.md section 1 cannot be sent (a `<meta>` Content Security Policy covers part of it, but not `frame-ancestors`, HSTS or the others); and the contact form Worker cannot run there, so the site stays email-only.
- **Pixel art.** Sai asked for a pixelated, old-game look for all art, which changes DESIGN.md section 5.3. The palette and every other rule are kept. If you prefer the smooth outlined style, the same drawings can be shown as vectors again by changing how `scripts/render-art.mjs` outputs them; nothing is lost.
- **Launch blockers still apply on any host:** DESIGN.md section 15 says the site must not launch without the resume PDF, the long-term email, the rewritten captions and at least one real image per project.

## Step 5 notes (Projects island, pins, panel, slider)

- Projects island drawn in full: 181 things of 38 kinds (Splat Lab, Star Harbour, The Arcade), 12 moving parts (two crane loads, lighthouse beam, nine targets). Check with `node scripts/preview-island.mjs projects out.png`.
- **World drawn at 0.8 of the DESIGN.md 6.0 sizes** (`src/data/islands.js`, `at()`): same layout and proportions, but drawings fill more of each island and of the screen. Reason: Sai asked that the map never look empty. DESIGN 6.0 numbers are kept in the file and scaled in one place.
- Pins are `<details>` elements in the page HTML holding their own text (`PinBody.astro`); with JavaScript the text is moved into the panel, never copied. Without JavaScript they unfold in place (step 11 styles that list).
- Panel pictures are sprites of the pinned thing on its own (`shot-<item>`), drawn by the same functions as the map.
- Denoise slider: 0 to 100 in steps of 5, Page Up/Down move 20, dots snap to an 8-unit grid. The measured sentence is fixed text and a test checks only 1.5 dB and 2.6 dB appear.
- Arcade targets are clickable movers; the "5 for 5" reward is step 12, as DESIGN 6 says.
- `scripts/preview-island.mjs <slug> <out.png>` draws one island without a full build.
- Ran: build, unit tests (29 pass), browser tests (28 pass), link check (262, none broken).
- Not checked yet: axe on the panel (step 11), frame rate with every island drawn (step 12).

## Step 4 notes (loader, headset, reveal)

- Loader counts real loads: the fonts, the headset drawings and every sea and island sprite in the page. A test holds the island art back and checks the count stays under 100 and the loader stays up; Skip Intro pressed early takes effect the moment the art arrives.
- The headset is five pixel sprites in a `div role="img"` (strap, two lenses with the sea peek, visor, dark visor), not one inline SVG as DESIGN 6.1 says, because all art is now pixel sprites (Sai's request). Same accessible name.
- Reveal is one GSAP timeline (1.6 s): grow and centre, visor darkens, lenses slide together, the map opens through a growing circle while drifting from 1.15x to 1x. A second click or key jumps to the end. Take It Off plays it backwards in 1.2 s.
- Reduced motion: no letter animation, 300 ms cross-fades.
- Deep links (`?view=world`, `?island=`) wait under the loader for the art, then go straight in.
- `MENU` pill on the headset screen comes with step 10.
- Ran: build, unit tests (29 pass), browser tests (35 pass: the journey by mouse, by keyboard, by wheel, with reduced motion, by deep link, on a held-back connection, and with JavaScript off).
- Not checked: swipe up on a real phone (the code path is the same pointer handler; needs a person with a phone).

## Step 9 notes (words and plain pages)

**Built**
- Quick Version, three case studies, contact page without a form, 404 and the six policy pages, all on the `Plain` layout. Shared pieces in `src/components/plain/`, page styles in `src/styles/plain.css`.
- JSON-LD (`src/data/structured.js`): `WebSite` and `Person` on `/` (added by `Base.astro`), `BreadcrumbList` and `CreativeWork` on case studies. It is a data block, so `script-src 'self'` does not block it; no header change. `contributor` is used rather than `author`, because two projects are team work.
- `public/og.png` (1200 × 630), `icon.svg`, `favicon.ico`, `apple-touch-icon.png`, made by `scripts/make-share-images.mjs` from our own art (run `npm run art` first). Full `public/llms.txt`. `src/data/assets.json` now lists all the art files and the images.
- `scripts/shots.mjs`: a page taller than WebP allows is now scaled down instead of crashing.

**Readings chosen (LEGAL, then QUALITY, DESIGN, BUILD-PROMPTS)**
- `/privacy/` and `/terms/` use the exact LEGAL.md words, which mention a contact form that is not built yet (DESIGN.md 15, item 8), and name Cloudflare as host. **Both statements must be true before launch:** either step 13 adds the form, or LEGAL.md and the pages change. GitHub Pages hosting would also need the change (see Questions for Shreya).
- `/cookies/` leaves out the Cloudflare security cookie sentence, as LEGAL.md's builder note says. Repeat test 4.3 on the real host.
- LEGAL.md's `[list …]` and `[date]` blanks on `/accessibility/` are written as `[SHREYA: …]` so `check:content` catches them.
- "Ask Me About This Project" goes to `/contact/` (there is no form to prefill).
- Case study sections with no facts ("what did not work", "what next", links, Harbour's problem and team, Gallery's problem, how it worked and result) are left out.
- Headings are in sentence case as DESIGN.md writes them, not the Title Case of the web-design-guidelines skill.

**Ran** (2026-12-23): `npm run build` passes; `npm test` 44 passed; `npm run check:links` 552 links, none broken; `npm run test:e2e` 108 passed (includes axe on every plain page with no serious or critical problems, no sideways scroll at 320 px, empty storage, no outside requests). Some earlier runs failed while other work was rebuilding `dist/` and editing `world.css`. `npm run check:content` fails as expected: the placeholders below, the `[date of launch]` markers and `example.invalid` (no domain yet). Screenshots: `docs/build-screens/step09-*`. No banned words, long dashes or emoji found in the built text.

**Placeholders and the question to ask Shreya**
| Placeholder (where) | Question |
|---|---|
| `[SHREYA: long-term email]` (privacy, terms, refunds, accessibility) | Which email address will you keep after college? |
| `[SHREYA: resume PDF]` (Quick Version, map) | Can you send a resume PDF without your phone number or address? |
| Splats: your part, teammate's name and permission, test scenes, images, code link | What was your part? May we name your teammate? Which test scenes? Before and after images? Code link? |
| Harbour: recording, screenshots, code link, model licences, line count | Can you send a recording and screenshots, the code link, and each model's source and licence? Is "about 2,400 lines of C++" right? |
| Gallery: video, screenshots, teammates, asset licences | Can you send gameplay video and screenshots? Did your teammates agree to be named? What licences do the assets have? |
| NeuralWords: your contribution, original project | What did you add, and what is the original project's name and link? |
| Certificates: confirm and issuers (Quick Version, map) | Do you want these six shown, and what are the exact issuer names? |
| `[SHREYA: confirm or replace this sentence]` (tripod pin) | Is the sentence about phone-style captures true? |
| `[SHREYA: rewrite]` × 12 (About Me pins) | What is a real memory for each of the twelve pins? |
| `[SHREYA: email provider]` (privacy) | Who provides the inbox? |
| Provider transfer safeguards (privacy) | For Cloudflare and the email provider, which safeguard applies, with a link? |
| What was tested, test date, known problems (accessibility) | What did you or a tester really try, when, and what did not work? |
| How to credit the drawings (credits) | The asset record says Claude made the drawings from DESIGN.md. What should the public page say? |
| Teammates to be named (credits) | Who agreed to be named? |
| `[date of launch]` (five policy pages) | What is the launch date? |

**Needs a person**
- Google's Rich Results Test on the live address (only a local shape check was run, `tests/unit/structured.test.js`).
- Shreya reads every policy page; ask a solicitor or Trinity's student legal service where LEGAL.md says **Ask**.
- Check the sharing preview on LinkedIn once there is a public address.
- Before launch, re-check the font and library credits against the versions shipped.

## Steps 6 to 8 notes (the other seven islands, sea and sky)

Element counts as drawn (`node scripts/preview-island.mjs <slug> out.png` prints them):

| Island | Things | Kinds | Pins | Moving parts |
|---|---|---|---|---|
| Projects (redrawn in step 11 to match the others) | 312 | 56 | 9 | 12 |
| Work Experience | 108 | 33 | 5 | 7 |
| Earlier Work | 64 | 16 | 2 | 3 |
| Education | 103 | 19 | 3 | 5 |
| Skills | 56 | 14 | 1 | 15 |
| Leadership | 103 | 31 | 5 | 8 |
| About Me | 162 | 45 | 12 | 14 |
| Contact | 62 | 28 | 3 | 3 |

- All art is 151 sprites, about 100 KB in total. The largest island sprite is under 20 KB (limit 60 KB).
- Sea (7.1): 4 ferries on the dotted routes, 5 sailing boats, a rowing boat, a cargo boat with STAR crates, a tug, 10 buoys, 60 waves, 3 jumping fish, a whale tail. Sky (7.2): 14 clouds, 9 bird flocks and 3 gulls, blimp with the banner, balloon near Education, satellite, 2 paper planes.
- **Added beyond DESIGN 7: 14 small islets** in the widest gaps of sea (four drawings reused), so no empty patch of sea is larger than an island. Reason: Sai asked that the map never look empty.
- Small Print sandbar (7.3) is a `<details>` pin that unfolds its six links in place, not a panel: it sits on no island, and the panel's address (`?island=&item=`) needs one. It works without JavaScript.
- Shortened or changed on signs because the pixel letters are capitals only and wide: the departures board ("NEXT: XR GRAPHICS OR VISION 2027" for the full sentence, which the pin's panel shows unshortened), stall signs "UNREAL" and "SPLATTING", lab sign "SPLAT LAB".
- Skills in 13.6 with no stall in the 6.6 table (GLFW, GLM, assimp, Flask and others) appear in the market hall's panel text and in search.
- Not animated: the billboard's noisy-half shimmer, the star's slow turn on the crane, the clock hands. Easter eggs that need a click (train toot and fast lap, espresso pour, Newton's cradle, donut then cup, the waving hand answering the pointer) have their moving parts drawn and hooks in the code (`app.life.fastLap`, `.pour.on`, `.cradle`) but are **not wired**. The Arcade one is wired and tested: any five targets, then "5 for 5. Nice aim." They are optional in DESIGN 6 ("optional fun, built in step 12"); listed under Needs a person as a follow-up.

## Step 10 notes (menu, search, controls)

- Menu is a `<dialog>` opened with `showModal()`: search, eight islands, recently viewed (memory only), pages, Pause animations. Without JavaScript the MENU pill is a link to the Quick Version.
- Search index is built at build time from the same data as the map (`src/data/search-index.js`). Unit tests cover every typo in 8.5: gausian, gaussain, expresso, unreal5, constelation, pyhton, resme.
- Reward pill after a pin has been opened on all eight islands. No sound toggle (section 15 item 10 default: no sound).

## Step 11 notes (phones, keyboard, screen readers, no JavaScript)

- Phones: bottom sheet at 55% with a "Resize panel" handle (click, keys or drag), Expand and Close; pinned bar with Islands, Quick Version, Zoom in, Zoom out ("Whole map" is left off the phone bar for room; Back to Map and zooming out cover it); double tap zooms 2x; Put It On pinned near the bottom.
- Tablets: bottom-left pills are in the menu.
- Without JavaScript: `overview.webp` (45 KB, built by `scripts/render-art.mjs`) with alt text naming the islands, then the eight sections with pins as `<details>`.
- axe (`tests/e2e/axe.spec.js`): zero serious or critical on all 12 plain pages, the headset, world, island, open panel, menu, the phone sheet and the no-JavaScript home page.
- 18.8 edge cases with a test (`tests/e2e/edges.spec.js`, `intro.spec.js`, `phone.spec.js`): deep link on a phone; deep link during a held-back load; Skip Intro pressed early; Back after a panel, three islands and the menu; resize 1440 to 375 with a panel open; search with empty, 200-character, accented, right-to-left and markup text; JavaScript blocked; fonts blocked; one island picture returning 404; keyboard only from the loader to a case study and back to the same pin.
- 18.8 without a test (Needs a person): tab hidden for 5 minutes during a fly-to; browser pinch-zoom of the whole page on a real phone.

## Step 12 notes (performance)

Measured on this machine (arm64 Linux, headless Chromium), local server sending gzip as a real host does:

| Measure | Limit | Measured |
|---|---|---|
| JavaScript, compressed, all of it | 90 KB | 37.4 KB |
| First screen (HTML, CSS, JS, fonts, headset art) | 600 KB | about 152 KB |
| Whole home page, everything | none | 300 KB |
| Overview WebP | 400 KB | 45 KB |
| Largest island sprite | 60 KB | under 20 KB |
| Frame rate while panning, 1440 px and 375 px | 60 / 50 | 60 fps, also with the CPU slowed 4x |
| Lighthouse mobile, `/` | Performance 85 | Performance 100, Accessibility 100, Best Practices 96, SEO 69 |
| Lighthouse mobile, `/info/` | Performance 95 | Performance 100, Accessibility 100, Best Practices 100, SEO 69 |
| LCP, mobile (Lighthouse simulated slow 4G), `/` | 2.5 s | 1.8 s |
| CLS | 0.1 | 0 |
| Total blocking time | none | 0 ms |

- SEO 69 has one cause: `noindex` is set on purpose while the address is `example.invalid` (`SITE_URL` not set). With a real `SITE_URL` the tag is not written.
- Best Practices 96 on `/`: Lighthouse flags the pixel sprites as "low resolution" because they are drawn small and scaled up with `image-rendering: pixelated`. That is the pixel-art look, on purpose.
- Islands fully off screen are `display: none` (checked when the camera has moved, not every frame). Below zoom 0.6 the small loops pause and only boats, clouds, the train, cranes and lighthouse beams move. One loop (GSAP's ticker) drives the camera and the train.
- Not measured (Needs a person): INP on a real phone; memory after 5 minutes of use; frame rate on a real mid-range phone.
- Lighthouse was run with `npx lighthouse` (not added to package.json).

## Step 13: skipped, email only

Section 15 item 8 default: no domain is set up on Cloudflare, so the form is not built. The contact page has the email link and profile links. **docs/LEGAL.md's privacy and terms text still mentions a contact form and Cloudflare hosting** (kept word for word, as LEGAL.md has precedence); before launch either the form is built on Cloudflare or that text is changed by Shreya. With GitHub Pages hosting the text must change. See Questions for Shreya.
