# Building Headset World with Claude Fable

This guide is for the person doing the build. Each step has a prompt to paste into Claude Code and a way to check the result yourself. Do the steps in order. Finish and merge one before starting the next.

---

## Before you start

1. Accept the GitHub invitation from Shreya, then get the code:
   ```
   git clone https://github.com/shreya-setty/portfolio.git
   cd portfolio
   ```
2. Install Node 22 LTS. Check with `node -v`.
3. Open `docs/style-sample.html` in a browser. This is the look: the headset and one island.
4. Open https://www.polecat.agency/ for five minutes. Notice the loader, the map, the pins, the panel and how crowded it is. Then close it. We copy the ideas only (DESIGN.md section 1). Never save its images into this repository.
5. Read `DESIGN.md` once, all the way through. It takes about 45 minutes and saves days.
6. Start Claude Code in this folder and choose Fable with `/model claude-fable-5-2`. If your account lists a different Fable name, use that one.
7. Claude reads `CLAUDE.md` by itself. The two skills in `.claude/skills/` are available straight away.

## How to work

- **One step, one branch, one pull request.** Name branches like `step-03-camera`. Never push straight to `main`.
- **Start each step in a new Claude session**, so old details do not get in the way.
- **Look at it yourself.** Fable should take screenshots at 375, 768 and 1440 px and compare them with the style sample. You should still open the page, drag the map, zoom, and try it on a real phone.
- **When something looks wrong, be specific.** "The Arcade is half empty. Add the queue, popcorn cart and bunting from DESIGN.md 6.2, and move the scoreboard next to the booth" works. "Make it nicer" does not.
- **When a fact is missing,** leave the `[SHREYA: …]` marker and send Shreya the question.
- **Shreya approves** steps 2, 5, 9 and 15 before you continue. These set the look, the words and the launch.
- If Fable wants to change a rule in the design document, ask Shreya first, then change the document and the code in the same pull request.
- **Every pull request description** lists: what was built, the DESIGN.md sections it covers, screenshots at three widths, the commands run and their results, and anything not checked.

**If a session goes wrong:** ask Fable to stop, commit what works, and write down what is left in the pull request. Then begin a new session with that note.

---

## Step 0. Understand and plan (no code)

> Read CLAUDE.md, DESIGN.md, docs/LEGAL.md, docs/QUALITY.md and docs/style-sample.html in full. Don't write any code yet. Tell me: (1) the idea in three sentences, (2) the five states and how the visitor moves between them, (3) anything in the documents that is unclear, contradictory or seems wrong, (4) every fact still needed from Shreya, (5) your plan for steps 1 to 15 with any risks. Keep it under one page.

**Check:** the answers match the documents. Settle the questions with Shreya before step 1.

## Step 1. Foundation

> Do step 1 only. Replace the old Vite site with a new Astro 7 project in place (the old site is saved under the git tag old-site). Follow DESIGN.md 11.1 and 11.2 exactly: Astro, @astrojs/sitemap, gsap, the two self-hosted fonts, and the dev tools listed. Check each package's current documentation first. Create src/styles/tokens.css with every token from DESIGN.md 5.1, fonts.css, the Base and Plain layouts with the skip link, header and footer from section 3, every page in section 3 as a plain placeholder with its real title and description from docs/QUALITY.md section 4, public/_headers from docs/QUALITY.md section 1, robots.txt, and src/data/content.js holding every fact in DESIGN.md section 13 (nothing else). Add npm scripts: dev, build, preview, test, test:e2e, and check:content (fails if the built site contains "[SHREYA", "lorem", "TODO" or "example.com"). Add a GitHub Actions workflow that runs build, tests and npm audit on pull requests. Delete Portfolio-era files that are not reused.

**Check:** `npm ci && npm run build` works. Every URL in section 3 opens. View source shows real text. Footer links all work. No requests to other sites in the Network tab.

## Step 2. The art kit *(Shreya approves)*

> Do step 2 only. Draw the reusable art kit as SVG files in src/sea/ and src/islands/_kit/, following DESIGN.md 5.3 to 5.5 exactly (outline widths in world units, flat fills from tokens.css, one darker side shade, top-left light, no gradients or filters). Draw: the headset from DESIGN.md 6.1; five people in different poses with mixed skin tones; three trees and two bushes; a lamp post, bench, bike, crate and bin; a house, a shop with an awning, and a tower; a ferry, a sailing boat and a buoy; three clouds; birds; the blimp. Make a page /dev/kit/ (not linked, noindex, excluded from the sitemap) showing every drawing on cream and on the sea with its file name. Take screenshots and compare them with docs/style-sample.html. Redraw anything weaker than the sample before finishing.

**Check:** side by side with the style sample, everything looks like one set, with the same outline thickness and colours. Nothing resembles Polecat's drawings or a real product. Send Shreya the screenshots and wait for a yes.

## Step 3. Camera and input

> Do step 3 only: DESIGN.md 11.3 to 11.6 and 10.3. Build src/scripts/camera.js, input.js and state.js. A 6000 × 4000 world with the sea layer (colour plus the dot grid) and eight placeholder island outlines at the positions in 6.0, with their label pills as real buttons. Implement wheel zoom around the pointer, drag with inertia, pinch, double-click zoom, bounds with spring-back, the + − and Whole map buttons, the keyboard keys in 10.3, fly-to with the zoom dip, sky parallax with a few clouds, and URL state with Back and Forward. Counter-scale labels. Write unit tests for the camera maths (zoom keeps the point under the pointer, bounds, fly-to end state) and for URL parsing (unknown values ignored).

**Check:** on a laptop trackpad, a mouse and a phone, panning and zooming feel smooth and never jump. Labels stay the same size. Back and Forward work. Keyboard alone can reach and open every island.

## Step 4. Loader, headset and reveal

> Do step 4 only: DESIGN.md 4.1 to 4.3, 4.7, 4.8 and the reduced-motion rules in 9.6. Build the loader with real progress (fonts, headset SVG, overview art), Skip Intro and Quick Version; the headset screen with floating, the live sea peek in the lenses, tilt on hover and the Put It On button with all its triggers; the 1.6 s reveal as one interruptible GSAP timeline; the hint pill; taking it off from the logo pill; and deep links that skip the intro. Under reduced motion, use the cross-fades described. Add Playwright tests for: full journey by mouse, by keyboard, with reduced motion, and a deep link.

**Check:** the reveal looks like going into the lenses, not a plain zoom. Clicking during the reveal skips to the end cleanly. A slow network (DevTools, "Slow 4G") shows honest progress, and Skip Intro works at any moment.

## Step 5. Projects island in full *(Shreya approves)*

> Do step 5 only: build the Projects island completely as described in DESIGN.md 6.2, using the art kit and rules in section 5. All three districts with every element listed, the island construction in 5.4, every pin, the idle moves, and the Arcade easter egg. Build the panel from DESIGN.md 8.1 and the denoise slider from 8.2 (PSNR numbers fixed, never animated). Put island and pin data in src/data/islands.js and all words in content.js. Render the pins' text into the accessible HTML list from 10.4 from the same data. Take screenshots at overview zoom, island zoom and 2.5× on three widths. Count the elements per district and check the "full, not messy" rule (2.4). Redraw anything weak before finishing.

**Check:** Projects is the bar for every other island, so judge it hard. Is it crowded but readable? Does each district have a clear landmark? Do the pins open the right panels with Prev and Next? Is the slider smooth on a phone? Send Shreya the screenshots and wait for a yes.

## Step 6. Work Experience and Earlier Work islands

> Do step 6 only: DESIGN.md 6.3 and 6.4, at the same quality and density as the merged Projects island. Include the train loop, four stations with their scenes, the destination board, the hand and speech tower, all pins, moves and easter eggs. No logos and no details beyond DESIGN.md 13.3 and 13.4. Screenshots and element counts as in step 5.

**Check:** side by side with Projects, same style and density. Company names are plain text.

## Step 7. Education, Skills and Leadership islands

> Do step 7 only: DESIGN.md 6.5, 6.6 and 6.7, at the same quality and density as Projects. The college building must be generic, not a copy of any real Trinity building, with no crest. Every module, skill and role from section 13 appears on a sign or in a panel. Screenshots and element counts as in step 5.

**Check:** each island is clearly about its category within two seconds of looking. Every skill in 13.6 is findable.

## Step 8. About Me and Contact islands, and the sea

> Do step 8 only: DESIGN.md 6.8, 6.9, section 7 and section 14. About Me has six districts, twelve pins with placeholder captions marked [SHREYA: rewrite], and both easter eggs. The mech kit is an original design that does not resemble any Gundam. The record sleeve says only "ALL CAPS". Contact has the lighthouse, post office, resume kiosk and their pins (the resume button shows the real file size). Then fill the sea with every element in section 7, including the Small Print sandbar, all moving as described. Screenshots and element counts as in step 5.

**Check:** at overview zoom, the whole map looks filled and busy, with no empty patches of sea larger than an island. Nothing here could be taken for someone else's character or artwork.

## Step 9. Words and plain pages *(Shreya approves)*

> Do step 9 only. Write the Quick Version page, the three case studies (order in DESIGN.md 13.2, sections without facts left out), the contact page without the form, the 404 page, and the six policy pages using the exact text in docs/LEGAL.md sections 3 to 6, all with the Plain layout. Use only facts from DESIGN.md section 13. Add structured data and Open Graph tags from docs/QUALITY.md section 4, and llms.txt. List every [SHREYA: …] marker still left, with the question to ask her.

**Check:** read every page out loud. Does every sentence say something true and specific? Send Shreya the list of markers and links to every page, and wait for her answers and her yes.

## Step 10. Menu, search and controls

> Do step 10 only: DESIGN.md 8.3 to 8.5 and 9.4. Build the menu as a modal dialog with the island list, recently viewed (memory only), pages and Pause animations. Build typo-tolerant search with the exact behaviour in 8.5 and unit tests for every typo example listed there. Build the corner controls with visible labels and the reward pill. Nothing may be stored in the browser.

**Check:** type "expresso", "gausian" and "resme": each finds the right place. Escape closes the menu and focus returns to the MENU button.

## Step 11. Phones, keyboard and screen readers

> Do step 11 only: DESIGN.md section 10. Make the phone layout with the bottom sheet panel and the pinned bar, safe areas and 44 px hit areas. Check every keyboard path in 10.3 and that focus is never hidden. Make the no-JavaScript version from 10.4 with the exported overview picture. Add Playwright tests at 375 px, with JavaScript off, and with axe on every page (zero serious or critical problems).

**Check:** on a real phone, everything works with one thumb. With a screen reader (NVDA or VoiceOver), you can hear every island and pin and open the case studies.

## Step 12. Performance and sound

> Do step 12 only: DESIGN.md 11.7, 11.8, 9.3 and 9.5. Export the overview WebP, optimise SVGs, hide off-screen islands, pause off-screen animations, add the one requestAnimationFrame loop that stops when idle and when the tab is hidden. Measure every budget in 11.8 on a throttled mobile profile and write the numbers in the pull request. Then add optional sounds (off by default), recorded in src/data/assets.json with their source and licence.

**Check:** panning at overview zoom on a mid-range phone stays smooth. Lighthouse mobile numbers meet docs/QUALITY.md section 6.

## Step 13. Contact form

> Do step 13 only, and only if Shreya has a domain on Cloudflare: DESIGN.md section 12, docs/QUALITY.md section 2 and docs/LEGAL.md section 5. Build the form with per-field checks, prefill from fixed values, the consent box unticked, and the Worker with every rule and test listed. Then run the security-audit skill as a diff review of this branch, as written in docs/QUALITY.md section 3.

**Check:** every test in QUALITY section 2 passes. A real test message arrives with the consent record line. The audit has no open medium or higher findings.

## Step 14. Full review

Use a new session for each of these:

> Use web-design-guidelines to review src/. List the problems, then fix them.

> Run the focused security review described in docs/QUALITY.md section 3. Show me the plan and cost first, and wait for my yes.

> Go through docs/QUALITY.md, docs/LEGAL.md and DESIGN.md section 16 line by line. For each checkbox, do the check and give the evidence. Don't tick anything you did not actually test. List everything that fails or needs a person.

**Check:** then do the human parts: a real iPhone and Android phone, a screen reader, the storage test in docs/LEGAL.md 4.3, and three people trying the site while you say nothing.

## Step 15. Launch *(Shreya approves)*

- [ ] `npm run check:content` passes
- [ ] Shreya has read and approved every page, including the policies, and set their dates
- [ ] The resume has no phone number
- [ ] Every box in DESIGN.md section 16 is ticked

> Prepare the launch. Set the final domain, run every check, and give me the exact commands to deploy and to roll back. Don't deploy until I say so.

After launch: test the live site on a phone, send one real message, repeat the storage test, submit the sitemap to Google and Bing, and check that sharing the link on LinkedIn shows the right picture.

---

## Common problems

| What you see | What to ask for |
|---|---|
| An island looks empty | "Count the elements on this island against DESIGN.md section 6. Fill every bare patch larger than a house with the small elements listed for it" |
| Looks messy | "Name this island's landmark. Make it 25% larger and more contrasting, and group the small elements into clusters along the paths" |
| Drawings look like clip art or icons | "Redraw with the rules in DESIGN.md 5.3: three-quarter view, 3 wu outlines, one darker side shade, at least three details per building" |
| Islands look like ellipses | "Follow DESIGN.md 5.4: at least 8 bumps and inlets, and a 22 wu thickness band" |
| Looks too much like Polecat | "Compare with DESIGN.md section 1 table. Change shapes, colours and wording so nothing matches" |
| Everything moves the same way | "Use the different moves listed per island in section 6, with random offsets (9.1)" |
| Jerky panning | "Are you reading layout in the animation frame, or animating more than 60 things? See DESIGN.md 11.8 and 9.3" |
| Fable says it is finished, but it is not | "Open DESIGN.md section 16 and show evidence for each line" |
| Invented text | "Remove anything that isn't in DESIGN.md section 13" |
