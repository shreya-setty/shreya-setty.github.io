# The BUILD plan

When someone opens this repository in Claude Code with Fable and types **`BUILD`**, Claude follows this file from the first unfinished step to the end, without stopping to ask. The person only needs to start it, answer permission prompts, and type `BUILD` again if a session ends.

---

## For the person starting the build

1. Accept the GitHub invitation from Shreya, then get the code:
   ```
   git clone https://github.com/shreya-setty/scrapbook-portfolio.git portfolio
   cd portfolio
   ```
   If the repository has been renamed or moved to `shreya-setty/portfolio`, use that address instead. GitHub redirects renamed repositories.
2. Install Node 22 LTS (`node -v`) and Git. Set your own Git name and email (`git config user.name`, `git config user.email`).
3. Start Claude Code in the folder, choose Fable (`/model claude-fable-5-2`, or the Fable name your account lists), and type `BUILD`.
4. Allow it to run `npm`, `npx`, `git` and Playwright. It will not deploy and will not push to `main`.
5. If the session runs out of room or stops, start a new session in the same folder and type `BUILD` again. It continues from `docs/BUILD-LOG.md`.
6. At the end there is one pull request into `main`. Send the link to Shreya. She reviews it; nothing merges without her.

Optional: type `BUILD step 7` to run only one step, or `BUILD status` to get a summary of the log.

---

## Rules Claude follows during BUILD

**Before starting**
- Read `CLAUDE.md`, `DESIGN.md`, `docs/LEGAL.md`, `docs/QUALITY.md` and `docs/style-sample.html` in full. Read `docs/BUILD-LOG.md` if it exists.
- Work on the branch `build`. Create it from `main` if it does not exist; otherwise check it out and pull. Never commit to `main`.

**For every step**
1. Re-read the DESIGN.md sections the step names. Check current documentation for any library setting you use.
2. Build it, including the keyboard, touch, phone, no-JavaScript and reduced-motion versions of that feature.
3. Run `npm run build` and the tests. Fix failures. After a failure, re-run only what failed until it passes, then the whole suite once.
4. Take screenshots with Playwright at 375, 768 and 1440 px (and the zooms named in the step), look at them, and compare them with `docs/style-sample.html` and the step's finish line. Fix what is weak. Up to three rounds of redrawing per step; after that, record what is still weak in the log and move on.
5. Check the ban list (DESIGN.md 18.1) on what you built.
6. Commit with the message `Step N: <what>` and push the `build` branch.
7. Update `docs/BUILD-LOG.md` (format at the end of this file) and commit it.

**When something is missing or unclear**
- A missing fact: use the default in DESIGN.md section 15 and a visible `[SHREYA: …]` placeholder. Never invent the fact. Never stop.
- A gap in the design: follow DESIGN.md section 2, pick the option that breaks the fewest rules, and write the decision in the log under "Decisions".
- A rule that seems wrong: follow it anyway, and write the concern in the log under "Questions for Shreya".
- A new dependency seems necessary: don't add it. Find another way and note it in the log. The only packages allowed are those in DESIGN.md 11.1, plus `svgo` and `sharp` as dev dependencies for optimising art.
- Something only a person can do (a real phone, a screen reader, a real email): do the closest automated check, and list the human check in the log under "Needs a person".

**Never during BUILD:** deploy, push to `main`, merge, force-push, change repository settings, add analytics or third-party requests, store anything in the browser, publish the phone number, or run a security audit larger than a diff review.

**Screenshots** go in `docs/build-screens/` as WebP (quality 80), named `step05-projects-1440-island.webp`. Keep at most about 60 files in total; replace older shots of the same view.

---

## Steps

Each step lists what to build and its **finish line**. A step is done only when every item on its finish line is true.

### Step 0. Plan

Read everything. Write `docs/BUILD-LOG.md` with: the idea in three sentences; the five states and their transitions; every open item from DESIGN.md section 15 with the default you will use; anything in the documents that is unclear or contradictory, with the reading you chose; a short risk list.

**Finish line:** the log exists, is committed on `build`, and lists every section 15 item.

### Step 1. Foundation

Replace the old Vite site with Astro 7, in place (the old site stays in the first commit of the history). Follow DESIGN.md 11.1 and 11.2 exactly.
- Packages from 11.1 only. Lockfile committed.
- `src/styles/tokens.css` with every token in 5.1 and the motion tokens in 18.3; `fonts.css` (self-hosted, subset, `size-adjust` fallbacks, 18.4); `ui.css` with every control and all its states (5.5, 18.2); `plain.css`.
- `Base` and `Plain` layouts with the skip link, header and footer (section 3).
- Every page in section 3 as a plain placeholder with its real title and description (docs/QUALITY.md section 4).
- `public/_headers` (docs/QUALITY.md section 1), `robots.txt`, sitemap, `llms.txt` stub.
- `src/data/content.js` with every fact in DESIGN.md section 13 and nothing else. `[SHREYA: …]` markers kept as data.
- A `Placeholder` component for the dashed `[SHREYA: …]` box (section 15).
- `src/lib/seeded.js` from 18.3.
- npm scripts: `dev`, `build`, `preview`, `test` (vitest), `test:e2e` (Playwright), `shots` (screenshots), `check:content` (fails if the built site contains `[SHREYA`, `lorem`, `TODO` or `example.invalid`). `check:content` is for launch and is **not** part of CI.
- GitHub Actions on pull requests: `npm ci`, build, `test`, `test:e2e` (Chromium), `npm audit --omit=dev`.
- `npx playwright install chromium` documented in the README.

**Finish line:** `npm ci && npm run build && npm test` pass. Every URL in section 3 returns 200 locally, `/404` is a real 404. View source shows real text. Footer links work. Network panel shows only this site.

### Step 2. The art kit

Draw the reusable art as SVG in `src/islands/_kit/` and `src/sea/`, following DESIGN.md 5.3 to 5.5 exactly: the headset (6.1); five people in different poses and skin tones; three trees, two bushes; lamp post, bench, bike, crate, bin; a house, a shop with awning, a tower; ferry, sailing boat, buoy; three clouds; birds; the blimp. Build `/dev/kit/` (not linked, `noindex`, excluded from the sitemap and the production build) showing each drawing on `--night` and on the sea with its file name.

**Finish line (quality gate):** screenshots of `/dev/kit/` side by side with the style sample. Same outline weight, same palette, same three-quarter view, at least three details per building. Nothing resembles Polecat's drawings, a real headset or a known character. All drawings listed in `src/data/assets.json` as own work.

### Step 3. Camera and input

DESIGN.md 11.3 to 11.6 and 10.3: the 6000 × 4000 world, sea layer with dot grid, sea routes, eight placeholder island outlines at the positions in 6.0, label pills as real buttons, `camera.js`, `input.js`, `state.js`. Wheel zoom around the pointer, drag with inertia, pinch, double-click zoom, bounds with spring-back, `+` `−` and Whole map buttons, keys, fly-to with the zoom dip, sky parallax, URL state with Back and Forward, counter-scaled labels.

**Finish line:** unit tests pass for zoom-around-point, bounds, fly-to end state and URL parsing (unknown values ignored). Playwright: keyboard alone opens every island; Back and Forward restore states; a pointer drag pans; wheel zooms. Frame rate while panning measured and logged.

### Step 4. Loader, headset and reveal

DESIGN.md 4.1 to 4.3, 4.7, 4.8 and 9.6: loader with real progress, Skip Intro and Quick Version; headset screen with float, lens peek, tilt and all Put It On triggers; the 1.6 s interruptible reveal; hint pill; Take It Off; deep links skipping the intro; reduced-motion cross-fades; the reduced-motion listener (18.3).

**Finish line:** Playwright passes the full journey by mouse, by keyboard, with reduced motion, and with a deep link. Throttled to Slow 4G, the percentage moves honestly and Skip Intro works at any point. Screenshots of loader, headset and mid-reveal at three widths.

### Step 5. Projects island

DESIGN.md 6.2 in full with section 5 rules: three districts and every element listed, island construction (5.4), every pin, idle moves (seeded, 18.3), the Arcade easter egg. Build the panel (8.1) with Prev and Next and the denoise slider (8.2; PSNR text fixed). Island and pin data in `src/data/islands.js`, words in `content.js`. Render the pins' text into the accessible HTML list (10.4) from the same data.

**Finish line (quality gate):** element count per district logged and within section 6. Screenshots at overview, island zoom and 2.5× at three widths. Rule 2.4 holds (no bare patch larger than a house). Every pin opens the right panel; Prev and Next walk the pins in reading order. Slider works by keyboard and touch. This island is the quality bar for all the others.

### Step 6. Work Experience and Earlier Work

DESIGN.md 6.3 and 6.4 at the same density as Projects: train loop, four stations, destination board, hand, speech tower, pins, moves, easter eggs. Company names as plain text only.

**Finish line:** as step 5, compared against the Projects screenshots.

### Step 7. Education, Skills and Leadership

DESIGN.md 6.5, 6.6 and 6.7. The college building is generic, with no crest. Every module, skill and role in section 13 appears on a sign or in a panel.

**Finish line:** as step 5. A search of the rendered HTML finds every skill in 13.6.

### Step 8. About Me, Contact and the sea

DESIGN.md 6.8, 6.9, section 7 and section 14. Six About Me districts, twelve pins with placeholder captions plus `[SHREYA: rewrite]`, both easter eggs, an original mech kit, the "ALL CAPS" sleeve only. Contact island with lighthouse, post office, resume kiosk (resume default from section 15). Then every sea and sky element in section 7, including the Small Print sandbar.

**Finish line (quality gate):** as step 5, plus an overview screenshot at 1440 px where no empty patch of sea is larger than an island. Nothing could be taken for someone else's character or artwork.

### Step 9. Words and plain pages

Quick Version, three case studies (order in 13.2; sections without facts left out), contact page without the form, 404, and the six policy pages using the exact text in docs/LEGAL.md sections 3 to 6, all with the Plain layout and 18.4 to 18.5 rules. Structured data and Open Graph tags (docs/QUALITY.md section 4), sharing image 1200 × 630 made from the headset art, favicon set, full `llms.txt`.

**Finish line (quality gate):** every sentence traces to DESIGN.md section 13 or docs/LEGAL.md. Ban list words (18.1, items 23 to 26) absent. Every remaining `[SHREYA: …]` listed in the log with the question to ask. Structured data validates (use a local schema check; note that Google's Rich Results Test needs a person).

### Step 10. Menu, search and controls

DESIGN.md 8.3 to 8.5 and 9.4: modal menu with islands, recently viewed (memory only), pages and Pause animations; typo-tolerant search; corner controls with visible labels; reward pill.

**Finish line:** unit tests for every typo example in 8.5 pass. Playwright: Escape closes the menu and focus returns to `MENU`; choosing a result flies to the island and opens the panel; Pause animations stops every loop.

### Step 11. Phones, keyboard and screen readers

DESIGN.md section 10: bottom-sheet panel, pinned phone bar, safe areas, 44 px hit areas, keyboard paths, focus never hidden, the no-JavaScript version with the exported overview picture. Edge cases in 18.8.

**Finish line:** Playwright passes at 375 px (touch emulation), with JavaScript disabled, and with axe on every page and on the world in each state (zero serious or critical). Every edge case in 18.8 that can be automated has a test. The rest go under "Needs a person".

### Step 12. Performance and sound

DESIGN.md 11.7, 11.8, 9.3 and 9.5: overview WebP, optimised SVGs, off-screen hiding, paused off-screen loops, one `requestAnimationFrame` loop that stops when idle and when the tab is hidden. Measure every budget with Lighthouse (mobile) and the Performance panel; log the numbers. Sound only if section 15 item 10's default allows it.

**Finish line:** every budget in 11.8 met, or the gap and its cause logged. Lighthouse numbers in docs/QUALITY.md section 6 met on `/` and one plain page.

### Step 13. Contact form

Default (section 15 item 8): skip. Build the form only if `docs/BUILD-LOG.md` or DESIGN.md says a domain is set up on Cloudflare. If building it: DESIGN.md section 12, docs/QUALITY.md section 2, docs/LEGAL.md section 5, every Worker test, then a security-audit diff review of the change.

**Finish line:** either "skipped, email only" in the log, or every test in QUALITY section 2 passing and no open medium or higher findings.

### Step 14. Full review

1. Run the `web-design-guidelines` skill on `src/` and fix what it finds (we do not follow its Title Case rule where DESIGN.md says sentence case).
2. Run the `security-audit` skill as a **diff review** of `build` against `main` (docs/QUALITY.md section 3). Fix real findings. The larger focused review needs a person's yes, so list it under "Needs a person".
3. Go through docs/QUALITY.md, docs/LEGAL.md, DESIGN.md sections 16 and 18.7 line by line. For each checkbox, do the check and write the evidence in the log. Don't tick anything not actually tested.
4. Run the storage test (docs/LEGAL.md 4.3) in Playwright.

**Finish line:** the log has a line of evidence or a "Needs a person" entry for every checkbox in those sections.

### Step 15. Pull request

Open one pull request from `build` into `main` with `gh` or the GitHub website. Do not merge it. If the repository has a pull request template, follow its headings. The description has:
- What was built, step by step, with the DESIGN.md sections covered.
- Screenshots: loader, headset, overview, each island at island zoom, one panel, the menu, the phone view, Quick Version and one policy page (link to the files in `docs/build-screens/`).
- Measured numbers: Lighthouse, budgets, frame rates.
- Test results: commands run and their outcomes.
- Every remaining `[SHREYA: …]` with its question.
- "Needs a person": the human checks still to do.
- Decisions made and questions for Shreya, copied from the log.

**Finish line:** the pull request exists and its link is the last line of the log.

---

## `docs/BUILD-LOG.md` format

```
# Build log

## Status
Current step: 6 (in progress)
Last updated: 2027-01-04

## Steps
- [x] 0 Plan (commit abc1234)
- [x] 1 Foundation (commit def5678)
- [ ] 6 Work Experience and Earlier Work: stations done, train loop next

## Decisions
- 4.3: merged lenses by growing both circles, because path morphing jittered in Safari.

## Measurements
- Step 3: panning 60 fps at 1440 px on a laptop; 52 fps with 4× CPU throttle.

## Placeholders still open
- [SHREYA: resume PDF] on /info/#resume and the Contact island kiosk.

## Needs a person
- Real iPhone and Android test.

## Questions for Shreya
- 13.2: is "phone-style captures" right for the Splat Lab tripod pin?
```

---

## Common problems and what to do

| What you see | What to do |
|---|---|
| An island looks empty | Count the elements against DESIGN.md section 6. Fill every bare patch larger than a house with the small elements listed for that island |
| Looks messy | Make the landmark 25% larger and more contrasting. Group small elements into clusters along the paths |
| Drawings look like clip art | Redraw with 5.3: three-quarter view, 3 wu outlines, one darker side shade, at least three details per building |
| Islands look like ellipses | Follow 5.4: at least 8 bumps and inlets and a 22 wu thickness band |
| Looks too much like Polecat | Compare with the table in section 1. Change shapes, colours and wording so nothing matches |
| Everything moves the same way | Use the per-island moves in section 6 with seeded offsets (18.3) |
| Jerky panning | Stop reading layout in the animation frame; cap animated elements at 60 (9.3, 11.8) |
| Running out of context | Commit, update the log with exactly what is next, and stop. The next `BUILD` continues |
