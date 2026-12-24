# Build log

## Status
Current step: finished. All 15 steps are done; the pull request is open and not merged.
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
- [x] 14 Full review
- [x] 15 Pull request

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
- **Before the repository is ever made public or shared: the Git tag `old-site` (on GitHub too) still contains `public/Shreya_Setty_Resume.pdf`, which holds what looks like a phone number.** `main` and `build` do not. To fix, from a clone: `git switch --detach old-site`, `git rm public/Shreya_Setty_Resume.pdf`, commit, `git tag -f old-site`, then `git push -f origin old-site` (or delete the tag: `git push origin :old-site`). Then ask GitHub Support to remove cached copies of commit 9df61e7, and delete old clones. LEGAL.md section 7 says the whole history was already cleaned, which is not true while the tag stands. This build did not touch the tag (no force-push allowed).
- Run the focused security review (needs your yes and a cost estimate first): "Use the security-audit skill for a focused review of `worker/`, `src/scripts/`, `src/pages/`, `public/_headers`, `wrangler.jsonc` and the dependencies. Leave out `.claude/`, `node_modules/` and `docs/`. Show me the planned number of agents and cost before starting, and wait for my yes. Do not fix anything until I have read the report."
- Scan the full history for secrets with `gitleaks git .` or `trufflehog git file://.` (neither is installed here).
- Turn on two-factor sign-in for GitHub, the host, the domain registrar and the email account.
- Turn on Dependabot alerts (GitHub, Settings, Code security). The alerts API answered 404 on 2026-12-23, so they appear to be off.
- On the live host: check HTTPS only, one of `www` or bare domain redirecting to the other, the headers from `public/_headers`, and repeat LEGAL 4.3 in a private window.
- On a real iPhone and a real Android phone, and in Safari and Edge: the whole journey, drag, pinch, swipe up on the headset, browser pinch-zoom, frame rate (Performance panel, 50 fps or more), and PageSpeed Insights.
- WebKit in Playwright needs a system library: `sudo apt-get install libavif16`, then run the browser tests with a WebKit project.
- NVDA with Firefox or Chrome, VoiceOver on a phone, and Windows high contrast.
- Hide the tab for 5 minutes in the middle of a fly-to, then return.
- Three people try the site without help; fix what they struggle with. One independent person looks at the site and code.
- Compare side by side with polecat.agency (no screenshots into the repository): nothing shared but the idea.
- Shreya: set a yearly reminder to delete old messages (including Sent and Bin); accept Cloudflare's data processing terms and check log retention, if Cloudflare is the host; check college rules on using the Trinity address.
- Shreya: confirm you hold evidence for every claim and number; resume, LinkedIn and site agree on dates and titles; teammates agree to be named or shown; Trinity allows coursework to be published; nothing about employers breaks a confidentiality agreement.
- After launch: try restoring the previous version once; verify in Google Search Console and Bing Webmaster Tools and submit the sitemap.

## Questions for Shreya
- **Hosting at `shreya-setty.github.io`.** That address is served only from a repository named `shreya-setty.github.io` on your account. Options: (a) create that repository (public) and publish only the built files there, keeping this source repository private; or (b) rename this repository to `shreya-setty.github.io` and turn Pages on, which on a free account needs the repository to be public, against the README's "keep this repository private". Option (a) fits the documents better.
- **If GitHub Pages is the host,** these documents need a matching edit before launch: the privacy policy names Cloudflare as host (LEGAL.md section 3) and would have to name GitHub; `public/_headers` is ignored by Pages, so the security headers in QUALITY.md section 1 cannot be sent (a `<meta>` Content Security Policy covers part of it, but not `frame-ancestors`, HSTS or the others); and the contact form Worker cannot run there, so the site stays email-only.
- **Pixel art.** Sai asked for a pixelated, old-game look for all art, which changes DESIGN.md section 5.3. The palette and every other rule are kept. If you prefer the smooth outlined style, the same drawings can be shown as vectors again by changing how `scripts/render-art.mjs` outputs them; nothing is lost.
- **The `old-site` tag** still holds the old resume PDF (see Needs a person). May it be removed or rewritten?
- **Some section 6 moves were never built** (billboard shimmer, the star turning on the crane, station clock hands) and the click easter eggs other than the Arcade one are not wired. Build them, or drop them from DESIGN.md?
- **Clicking the headset drawing** puts it on, as DESIGN 4.2 asks, but QUALITY 5 says never a clickable `<div>`. The real `Put It On` button does the same thing, so the drawing was left clickable. Is that acceptable?
- **Did you work on Harbour alone?** LEGAL 7 asks team projects to say how many people; section 13 names no team for it.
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

## Step 14: full review

Run on 2026-12-23 on this machine (arm64 Linux). Final run: `npm run build` passes, `npm test` 44 passed, `npm run check:links` 552 links none broken, `npm run test:e2e` 115 passed in Chromium, `npm audit` and `npm audit --omit=dev` 0 vulnerabilities. A Firefox run of the 111 tests that existed then passed 110; the one miss was a 20 s time limit set for that run, and it passed alone. WebKit could not start (a system library is missing).

`[x]` checked and passes. `[ ]` not passing or not tested, with why. `[n/a]` does not apply to this build.

### Fixed in this step

- Quick Version was hidden on the headset screen on phones and tablets, on the tablet map, and under the phone sheet (rule 2.2). It is now on screen in all of them (the tall sheet still covers it).
- Phones: `Put It On` jumped sideways on hover or tap. Controls ran into each other at 320 px and with text at 200%. The hint covered controls on tablets and short screens.
- District labels were covered by pins, and some pins sat under the island heading; labels, two pins and the island framing were moved.
- Loader and headset dots used `radial-gradient` (only the sea may); now flat circles.
- Sprites are now lossless WebP (were PNG): 81 KB for all 151.
- Added the missing `Skip to Panel Controls` link; `Skip to Content` now works on the headset screen; `MENU` opens with Space; the sheet handle works with a screen reader; current page is not marked by colour alone; missing hover states; safe-area padding on plain pages; stats no longer overflow at 200% text.
- Words only painted on signs are now also in the HTML. `MENU` is typed in normal case. Wording moved into `content.js`.
- Pages workflow: only the deploy job may publish. Fonts added to `assets.json`.
- New tests: `tests/e2e/storage.spec.js`, `tests/e2e/controls.spec.js`.

### QUALITY

Section 1, security setup
- [x] No secrets: `git grep` for key, token and private-key patterns outside `.claude/` found only the word "tokens" in design-token imports and the workflow's `id-token` permission.
- [ ] Before each push: key-like text searched (above). `gitleaks`/`trufflehog` not installed: needs a person.
- [ ] Two-factor sign-in: needs a person.
- [ ] `npm audit` clean, `package-lock.json` committed, both workflows use `npm ci`. Dependency alerts appear off: needs a person.
- [x] Art, fonts, scripts from this site: built HTML and CSS have no outside `src`, `href` asset or `url()`; the storage test records no outside request.
- [ ] HTTPS and `www`: needs the live host.
- [x] No Content Security Policy errors: the storage test runs the whole journey with `public/_headers` applied and records zero violations and zero console errors (`upgrade-insecure-requests` and HSTS are left out on the plain-HTTP test server). No form exists.

Section 2, contact form server
- [n/a] All ten Worker checks and the Worker tests: no Worker and no form (step 13 skipped).
- [x] No visitor input or URL value through `innerHTML`: no `innerHTML` in `src/`; the only `set:html` is the build-time JSON-LD with `<` escaped.
- [x] URL values: `?view=`, `?island=`, `?item=` are checked against fixed lists (`state.js`, `tests/unit/state.test.js`); `?intro=`, `?about=`, `?topic=` are not read at all.
- [x] Search text shown with `textContent` only (`menu.js`); markup typed into search is tested in `edges.spec.js`.
- [x] Nothing written to cookies or storage: LEGAL 4.3 below.
- [x] New-tab links: there are none (`target=` not found in `src/`); external links in pins carry `rel="noopener"`.

Section 3, security audit
- [ ] No open findings of medium or higher: the diff review below found none in the code, but the `old-site` tag still holds the old resume (privacy), so this stays open.

Section 4, SEO and sharing
- [x] Headings and text in the page source: read from `dist/` (h1, island h2s, pin text) and `nojs.spec.js`.
- [x] `robots.txt` allows crawling and names the sitemap; `sitemap-index.xml` lists the 12 public pages (built with `SITE_URL=https://shreya-setty.github.io`).
- [x] No `noindex` on public pages: with `SITE_URL` set only `404.html` has it; without it, or with `PUBLIC_PREVIEW=1`, every page has it.
- [ ] One canonical link each: yes, one per page; the final address is not chosen.
- [ ] One domain version with 301: needs the live host.
- [x] Links work, pages 200, missing page 404: `check:links`, `pages.spec.js`.
- [x] `docs/` not published: not in `dist/`.
- [x] Titles and descriptions: all different, titles 20 to 51 characters, descriptions 28 to 135, one h1 per page, no skipped heading level (script over every page).
- [x] Open Graph and Twitter tags on every page; `og.png` 1200 x 630 with alt text.
- [x] `favicon.ico`, `icon.svg`, `apple-touch-icon.png` served (`pages.spec.js`).
- [x] `<html lang="en-IE">` (`pages.spec.js`).
- [x] Links describe their target; each case study links to the other two.
- [ ] No leftover text: `npm run check:content` fails as expected, 32 file and word matches for `[SHREYA`, `[date of launch]` and `example.invalid`. No `lorem`, `TODO` or `example.com`.

Section 5, accessibility
- [x] First Tab stop `Skip to Content`, second `Quick Version` on `/` (Tab walk on the headset screen at 1440 px). While loading, `Skip Intro` comes before it, in the order DESIGN 4.1 draws them.
- [x] Keyboard: `edges.spec.js`, `map.spec.js`, `intro.spec.js`; focus ring on all 39 focusable things on `/info/`; a focused pin under the panel moves the camera; no pin starts under a control at 1440 x 900, 1024 x 600, 768 and 375 px. The five Arcade targets (an easter egg) are mouse and touch only.
- [x] Decorative art is `aria-hidden` or `alt=""` and not focusable; `Skip to Panel Controls` added and tested.
- [x] Every island and pin in the HTML, readable without JavaScript (`nojs.spec.js`).
- [ ] Real elements: yes, except that the headset drawing is also clickable (a `div`), duplicating the `Put It On` button. See Questions.
- [x] Every drag has another way: arrows, zoom buttons, Expand, Close, slider keys; single-key shortcuts only with focus on the map.
- [x] Alt text: no image without `alt` on any page; drawings in panels are described; decorative ones empty.
- [x] Headset `role="img"` label; no-JavaScript map lists the eight islands; sign words are in the HTML (added for Projects and About Me; checked against every string the pixel letters draw).
- [x] `aria-live` for entering an island, rewards and search counts (`#announce`, `#search-count`). No form.
- [x] Colour is never the only cue (visited pins get a tick, pressed buttons change words, current page is underlined). No animation flashes faster than three times a second (shortest loop 1.5 s).
- [x] Contrast computed from the tokens: text 8.95 to 11.33, soft text 5.36 to 6.78, lamp 6.44 to 9.11, ink on lamp 9.97, control borders 4.38 and 4.83. Labels and pins sit on pills.
- [x] Hit areas: smallest label or pin 45 px, on the overview and all eight islands at 1440 and 375 px.
- [x] Button and key alternatives for pan and zoom; `Pause animations` leaves 0 running animations and stops the train.
- [n/a] Videos and sound: none.
- [x] 200% text (desktop and plain pages; on a 375 px phone the controls wrap and stay usable but crowd the map), 320 px width with no sideways scroll, zoom not disabled. Browser zoom to 400% equals the 320 px layout.
- [ ] Tested with axe on every page (zero serious), keyboard only and reduced motion (0 running animations). NVDA, VoiceOver and Windows high contrast: need a person.

Section 6, speed
- [ ] DESIGN 11.8 on a mid-range phone: only simulated here (table below). Needs a person.
- [x] Lighthouse 13.9.1 mobile, built with `SITE_URL` set: `/` Performance 100, Accessibility 100, Best Practices 96, SEO 100; `/info/` and `/work/harbour/` 100 in all four. LCP 1.8 s and 0.9 s, CLS 0.
- [x] Images are WebP with width and height (icons and `og.png` stay PNG for platform support); sea life, sky and below-fold pictures are lazy; island sprites load at once because the loader counts them.
- [x] No layout reads in animation frames: the only reads are on load, resize, a pointer or focus event, and once when a panel or reveal starts.
- [x] Memory settles: 305 s of flying, dragging, zooming and opening pins (77 rounds, headless Chromium): heap 2.41 MB at 64 s, 2.44 MB at 302 s; DOM nodes 1920 and listeners 106 throughout.
- [ ] Frame rate: `node scripts/fps.mjs` gives 60 fps at 1440 and 375 px on this machine. The Performance panel on a mid-range phone needs a person.

Section 6, reliability
- [x] A missing island picture or blocked fonts leave a usable page (`edges.spec.js`); the loader has `Skip Intro` and `Quick Version`. No sounds.
- [x] With JavaScript off every fact and link is reachable (`nojs.spec.js`).
- [x] Data, logic and display are separate. Over 300 lines: drawing files in `src/art/` (they are drawings) and `content.js` (all the wording, in one place on purpose).
- [x] Tests cover search typos, state machine, camera maths, URL parsing, journeys by mouse and keyboard, deep links, Back and Forward, reduced motion, no JavaScript, axe and storage. Form and Worker tests: n/a.
- [ ] GitHub Actions: `ci.yml` runs build, tests, link check, browser tests and `npm audit --omit=dev` on pull requests. It has not run yet; the step 15 pull request is its first run.
- [ ] Chrome, Firefox, Safari, Edge, iPhone, Android: Chromium and Firefox automated only.
- [ ] Restore the previous version: nothing is deployed yet.
- [ ] Independent person: needs a person.

### LEGAL

Section 3, before publishing the privacy policy
- [ ] Yearly reminder to delete messages: needs Shreya.
- [n/a] Worker does not log personal data: there is no Worker.
- [ ] Cloudflare terms and log retention: needs Shreya.
- [ ] Trinity address allowed: needs Shreya. The policy still mentions a form and Cloudflare (see step 13).

Section 4.3, storage test (`tests/e2e/storage.spec.js` for the home page, `pages.spec.js` for the other pages)
- [x] Cookies, local storage, session storage, IndexedDB and Cache Storage empty after: loader, Put It On, island, pin, slider, all 40 pins, menu, search, result, Pause, Arcade targets, take off. No `Set-Cookie` header.
- [x] No service worker registered.
- [x] Every request stays on the site's own origin.
- [x] Repeated automatically by the tests. Repeat by hand on the real host.

Section 7, claims
- [ ] Numbers: every number in the visible text of `/`, `/info/` and the case studies is in DESIGN 13 (the only others are the menu's island numbers 01 to 08, DESIGN 8.3); the only PSNR values are +1.5 and +2.6 dB. Shreya's evidence: needs Shreya.
- [x] No reviews, testimonials, ratings, logos, counts or outside awards.
- [ ] Team projects: Splats and Gallery say how many; Shreya's part on Splats is an open placeholder; Harbour names no team.
- [ ] Resume, LinkedIn and site agree: needs Shreya (no resume yet).
- [x] Nothing suggests endorsement: names appear as plain text; no logos or brand colours.

Section 7, pictures
- [x] A record for every asset in `src/data/assets.json` (all drawing files, share images, and now the two fonts).
- [x] No picture from a search engine, game, film or album: every picture is drawn by code in this repository.
- [n/a] Project screenshots: none yet.
- [x] Nothing from polecat.agency in the site; the repository mentions it only in words.
- [x] Every drawing original and listed.
- [x] Headset and model kit are not copies (judged by eye from the screenshots).

Section 7, people
- [ ] Teammates agreed: needs Shreya. No names are on the site.
- [ ] Trinity coursework rules: needs Shreya.
- [ ] Employers and confidentiality: the text matches DESIGN 13.4; any agreement needs Shreya.
- [x] No photos at all, so no faces, addresses or location data.

Privacy check: the phone number (read from the old PDF only to search for it) is in no tracked file, not in `dist/`, and not in the history of `main` or `build`. No street address found. It is in the `old-site` tag's PDF (see Needs a person).

### DESIGN 16

Look
- [ ] Same set as the style sample: the art is pixel art at Sai's request, so it shares the palette and outlines but not the smooth style. See Questions.
- [ ] 25 to 40 elements, no bare patch: every island has 56 or more (deliberately over, see Decisions); no bare patch seen.
- [ ] Landmark, pins and moves: landmarks and pins yes. Missing moves: billboard shimmer, star turn, clock hands (and the click eggs other than the Arcade).
- [x] Sea has everything in section 7: counted from `src/data/sea.js` (4 ferries, 5 sailing boats, rowing and cargo boats, 10 buoys, 60 waves, 3 fish, whale, 14 clouds, 12 birds, blimp, balloon, satellite, 2 planes).
- [ ] Beside polecat.agency: needs a person.
- [x] No gradients (after this step), glows, blur, stock or generated pictures, emoji, logos: grep of built CSS and HTML.
- [x] One filled button per screen: counted on every page, the headset, the world and all 40 panels; never more than one.

Craft
- [ ] 18.7 on every page and island: see below.

Behaviour
- [x] Loader, headset, reveal, world, island, panel, take off work and can be interrupted (`intro.spec.js`; a key during the reveal skips to its end).
- [ ] Pan, zoom, pinch, inertia, bounds, fly-to, parallax feel smooth: 60 fps measured; pinch and "feel" need a person on a touch device.
- [x] Every island, pin and control works with mouse, touch and keyboard (browser tests; touch is emulated).
- [x] Every fact readable with JavaScript off and motion reduced.
- [x] Deep links and Back/Forward (`map.spec.js`, `edges.spec.js`).
- [x] Search finds the typo examples (`search.test.js`).
- [x] Nothing stored (LEGAL 4.3).
- [x] Resume, email, Quick Version one click from every screen: Quick Version is on every screen except under the tall phone sheet; it holds the email and the resume section.
- [ ] Budgets met and written in the pull request: met here; step 15 copies them.

Measured: JavaScript 38.4 KB compressed (limit 90), `/` 292 KB in all (600), overview 45 KB (400), largest island sprite 14 KB (60).

Truth and safety
- [ ] No `[SHREYA:` in the built site: launch only.
- [x] Every number and claim in section 13 (checked as in LEGAL 7).
- [ ] Everything in LEGAL and QUALITY ticked: not yet, see above.
- [ ] Three people have tried it: needs a person.

### DESIGN 18.7

- [x] Cover the name: the map, headset, panels and Quick Version are still clearly hers (islands, signs, projects). Policy pages are plain legal text by design.
- [x] Ban list: banned words, long dashes, emoji, `Math.random` in `src/`: none (the one in the built script is GSAP's own). The menu's island numbers look like ban 11 but DESIGN 8.3 asks for them, and earlier sections win.
- [x] States: hover changes and a focus ring measured on labels, pins, pills, zoom, panel, menu and plain-page controls; pressed rules in CSS; loader is the loading state; search has an empty state. No control is disabled.
- [x] Five questions: one filled button; leaving links say where they go (`GitHub ↗`); empty search offers three words; no form, so no errors to word; the phone keeps the same order.
- [ ] Sizes, 200% text, real phones, nothing covers text: checked at 320 x 600 to 1920 x 1080 and at 200%; real phones need a person. At whole-map zoom on phones, labels can cover parts of the art.
- [x] Privacy: requests to this site only, storage empty.

### Web design guidelines

Checked `src/` against `.claude/skills/web-design-guidelines/references/command.md` (local copy). Fixed: tap highlight and `touch-action: manipulation`, safe areas, hover states, Space on the link with a button role, sheet handle for assistive technology, `translate="no"` on the name and library names, curly apostrophes, current-page cue. Not followed on purpose: Title Case and second person (DESIGN.md wording and sentence case win). Left: the headset tilt reads the box on pointer move (not inside an animation frame).

### Security diff review

`main...build`, by hand against the areas in QUALITY 3, without the skill's packet and gate scripts. No finding of medium or higher.
- Headers and CSP as in QUALITY 1; `default-src 'none'`, `script-src 'self'`. `'unsafe-inline'` styles are needed for the camera's inline transforms; `data:` images for the dot tiles.
- URL values pass fixed lists; search text reaches the DOM only as `textContent`.
- Workflows: the Pages build job had publish and token rights while running package scripts; fixed. Actions are GitHub's own, pinned by major tag (accepted).
- Accepted, low: `scripts/serve.mjs` (local test server only) stops on a malformed `%` address.
- `npm audit` and `npm audit --omit=dev`: 0.
- Outside the diff: the `old-site` tag holds the old resume PDF (see Needs a person).

## Step 15: pull request

One pull request from `build` into `main`, open, not merged, nothing deployed.

https://github.com/shreya-setty/portfolio/pull/1

## After launch: published, and the map on phones

**Published.** The repository is now `shreya-setty/shreya-setty.github.io`, with Pages set to GitHub Actions, and the site is live at https://shreya-setty.github.io. It is published by running the "Publish to GitHub Pages" workflow by hand on `main`.

**The map closed the page on an iPhone.** On 24 December 2026 a real iPhone showed "A problem repeatedly occurred" on `/?view=world`. No test here reproduces it: the test browsers show no error.

The likely cause is memory, and this is reasoning from the code, not a measurement on a phone. The world is one moving layer, 4800 px wide, shown on a phone at about a fifth of its size. Safari paints such a layer at its laid-out size and shrinks it afterwards, so the part on screen cost roughly 25 screens of memory, and the sky layer cost the same again.

**The change.** The world and the sky are now laid out at half or quarter size when they are shown small (CSS `zoom`, picked by `layoutScale` in `src/scripts/camera-math.js`), and scaled the rest of the way as before. What a phone has to paint is now between one and five screens.

- Labels and pins undo the zoom, so their text is laid out at its real size, and are placed as a share of the world, not in pixels.
- The layer's shift is written as a share of its own size, which zoom does not change, so browsers agree on it.
- The step changes only when the zoom has clearly left its band, so a pinch on a boundary does not flicker.

**Checked.** 47 unit tests and 118 browser tests pass. Labels and the Projects island sit at the same place and size as on the published site at nine zoom levels, in Chromium and WebKit, and screenshots match in Chromium, WebKit and Firefox at 390 and 1440 px.

**Not checked.** Whether this stops the page closing on a real iPhone. That needs the phone.
