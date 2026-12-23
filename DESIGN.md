# Headset World: design and build document

**Owner:** Shreya Setty. **Builder:** a collaborator working with Claude Fable in Claude Code.
**Updated:** 2026-12-23. **Replaces:** the earlier versions of this file. Their ideas are dropped completely (section 17).

This is the single source of truth for what the site is, how it looks and how it behaves. It is written so that the builder never has to ask Shreya how something should work. If something is genuinely not covered, follow section 2, pick the option that breaks the fewest rules, and write the decision in `docs/BUILD-LOG.md` and the pull request.

**To build the whole site:** open this repository in Claude Code with Fable and type `BUILD`. `CLAUDE.md` tells Claude what that means. Missing facts never stop the build (section 15).

| File | Covers |
|---|---|
| `DESIGN.md` (this file) | What the site is, every island and element, look, motion, technology, content |
| [docs/BUILD-PROMPTS.md](docs/BUILD-PROMPTS.md) | The build plan Claude follows when told `BUILD`: 16 steps, each with its finish line and checks |
| [docs/LEGAL.md](docs/LEGAL.md) | Privacy, terms, cookies, refunds, form consent, Irish and EU law, risks |
| [docs/QUALITY.md](docs/QUALITY.md) | Security, SEO, accessibility, performance and UX checks before launch |
| [docs/style-sample.html](docs/style-sample.html) | The art style in one file: the headset and one island. Open it in a browser |
| `CLAUDE.md` | Short rules that Claude reads automatically |
| `.claude/skills/` | `web-design-guidelines` (interface review) and Cloudflare's `security-audit` |

**If two files disagree, this order wins:** LEGAL, QUALITY, DESIGN, BUILD-PROMPTS.

**Words used here.**
- *Must*: the site is not finished without it.
- *Should*: do it unless you write down why not.
- `[SHREYA: …]`: a fact only Shreya can supply. Leave the marker in place, never guess, never ship a page that still contains one.
- *World units* (wu): the coordinate system of the map, explained in 11.4.
- *Element*: one drawn thing on an island (a building, a person, a boat).
- *Pin*: the soft cream "i" bubble that opens a panel.

---

## Contents

1. The idea
2. Rules that settle arguments
3. Site map
4. The journey, screen by screen
5. Visual system
6. The islands, element by element
7. The sea and sky between islands
8. Panels, menu and controls
9. Motion
10. Phones, tablets, keyboard and screen readers
11. How to build it
12. Contact form
13. Content (the only source of facts)
14. Things Shreya loves that other people own
15. Open items and the default to use
16. Finished means
17. What was removed from earlier versions, and why
18. Craft rules

---

## 1. The idea

**The portfolio is a small world inside a VR headset.**

1. A loader plays first.
2. When it finishes, a big cartoon VR headset sits in the middle of the screen.
3. The visitor "puts it on": the camera zooms into the lenses, and the lenses open into a sea dotted with small islands.
4. Each island is one category of Shreya's life and work: Projects, Work Experience, Earlier Work, Education, Skills, Leadership, About Me and Contact.
5. Each island is crowded with drawn elements that belong to its category. Zooming in shows more detail. Clicking a pin opens a panel with the real information.

**Why it fits Shreya.** She is doing an MSc in Augmented and Virtual Reality and wants XR, graphics and computer vision internships. A world you enter through a headset says that before a single word is read. Exploring a space is also exactly what she studies: how people move through virtual places.

**The feeling we want:** busy, cheerful, curious. A visitor should keep zooming because there is always one more thing to find. A recruiter should still get the facts in 30 seconds (rule 2.6).

### What we take from Polecat, and what we leave

The reference is [polecat.agency](https://www.polecat.agency/) (catalogued at [details.so](https://www.details.so/inspo/polecat-yjjuac) under Drawer Navigation, Playful, Maximalist, Experimental). What was observed on 2026-12-23:

- A loader with very large uppercase type on one flat colour and a percentage counter at the bottom left.
- A map of joined islands on a flat sea covered in a regular dot grid, with clouds drifting over it.
- Island areas named with white rounded labels ("Works Town", "Service District", "About Island").
- Dozens of white speech-bubble pins with an "i". Clicking one opens a white panel on the left with a picture, a title, a short line, tags, a "Read the Case →" button and Prev and Next.
- A crowded flat cartoon style: black outlines, saturated flat colours, tiny people, vehicles, buildings and props filling every gap.
- Corner controls: name top left, `MENU =` top right, `+` and `−` bottom right.
- A drawer menu. A cookie banner (we do **not** need one: docs/LEGAL.md section 4).

| Take the principle | Leave the actual thing |
|---|---|
| Loader that is part of the show | Their sentence, their dotted letter style, their bright cyan. Our whole site is a dark, mellow dusk (5.1) |
| An object that reveals the world (their washing machine) | The washing machine. Ours is a VR headset, drawn from scratch |
| Separate islands on a dotted sea, named with label pills | Their island shapes, their names, their map layout |
| Info pins and a left panel with Prev and Next | Their exact panel layout, words and icons |
| Crowded flat cartoon art with outlines | Every one of their drawings, characters and colours |
| Corner pill controls, `+` and `−` zoom, drawer menu | Their wording |

Polecat's work belongs to Polecat. Copy principles only, never artwork, characters, layout, wording or exact colours (section 5.1 lists ours, chosen to be different). Never trace a screenshot.

---

## 2. Rules that settle arguments

When two choices are both acceptable, pick the one that follows more of these, in this order.

1. **Nothing invented.** No made-up numbers, reviews, quotes, memories, employers' details or claims. Facts come only from section 13.
2. **The game never blocks the content.** Resume, email and the Quick Version (`/info/`) are one click away from every screen, including the loader and the headset.
3. **It works without the fancy parts.** With JavaScript off, a keyboard only, motion reduced or a screen reader, every fact is still there and every page is reachable.
4. **Full, not messy.** Each island holds 25 to 40 elements, clustered, with one landmark that is clearly the largest and most contrasting. No bare ground bigger than about 15% of an island.
5. **Every element means something.** If it could be on anyone's site, replace it with something from section 13 or section 6.
6. **One filled button per screen.** The filled ink button is the one main action. Everything else is an outline pill or a plain link.
7. **Text is always readable.** Text sits on a dark panel or pill in soft cream (5.1), never directly on the sea or on busy art. Mellow does not mean hard to read.
8. **It feels smooth.** No jumps, no frozen frames. Every move eases. Every animation can be interrupted.
9. **It is ours.** No traced, generated or stock art (section 5.6).

---

## 3. Site map

Every page **must** have its real text in the HTML (view source shows it).

| URL | Page | Notes |
|---|---|---|
| `/` | The world: loader, headset, islands | Also contains, in the HTML, every island's text as an accessible list (10.4) |
| `/info/` | Quick Version | Everything a recruiter needs on one plain page. Linked as "Quick Version (2 min)" |
| `/work/splats/` | Case study: Robust Few-Shot Gaussian Splatting | Section 13.2 order |
| `/work/harbour/` | Case study: Celestial Constellation Harbour | |
| `/work/gallery/` | Case study: TCD Shooting Gallery | |
| `/contact/` | Contact page with the form (section 12) | Until the form works, show the email address only |
| `/privacy/` | Privacy Policy | Text from docs/LEGAL.md |
| `/cookies/` | Cookie Policy | Text from docs/LEGAL.md |
| `/terms/` | Terms and Conditions | Text from docs/LEGAL.md |
| `/refunds/` | Refund Policy | Text from docs/LEGAL.md |
| `/accessibility/` | Accessibility statement | Text from docs/LEGAL.md |
| `/credits/` | Fonts, libraries, sounds, teammates | docs/LEGAL.md section 6.4 |
| `/404` | Not found | A small lost boat drawing, "This island isn't on the map." and links to `/`, `/info/`, `/contact/` |
| `/robots.txt`, `/sitemap-index.xml`, `/llms.txt` | | docs/QUALITY.md section 4 |

**Footer on every page except the world's full-screen view:** name, "Personal portfolio of an individual in Dublin, Ireland", email, then links: Quick Version, Resume (PDF), Privacy, Cookies, Terms, Refunds, Accessibility, Credits. In the world view, the same links are in the menu (8.3) and in the "Small Print" signpost (7.3).

**Words in the URL** (`/?island=projects&item=splat-lab`) are explained in 11.6.

---

## 4. The journey, screen by screen

There are five states. The site is always in exactly one.

| State | What the visitor sees | How they get here |
|---|---|---|
| `loading` | Loader | First visit to `/` |
| `headset` | The headset on a dark dotted backdrop | Loader finished, or "Take It Off" |
| `world` | The whole sea with all islands | "Put It On", or Escape from an island |
| `island` | Zoomed in on one island | Click an island, its label, or its menu entry |
| `panel` | A panel open on top of `island` | Click a pin |

### 4.1 `loading` (0.6 to 3 seconds)

- Full screen, colour `--night`, with a dot grid in `--night-3` (as in the style sample).
- Top left, in the display font, uppercase, as large as fits in three or four lines (about `clamp(2.6rem, 8vw, 7.5rem)`), line height 0.95:
  **"HANG ON WHILE SHREYA'S WORLD LOADS"**
  In `--text`. Typed in normal case in the HTML ("Hang on while Shreya's world loads") and uppercased with CSS (18.4). No full stop.
- The letters appear in a stagger of 30 ms each, rising 12 px from below, each with a slightly different overshoot (`back.out(1.4)` to `back.out(2.2)`).
- Bottom left, the percentage in the display font at about 6rem, in `--lamp`: `0%` to `100%`, with `font-variant-numeric: tabular-nums`. It counts **real** progress: fonts, the headset SVG, and the island art for the overview (11.7). Never a fake timer.
- Bottom right, two outline pills: `Skip Intro` (goes straight to `world`) and `Quick Version (2 min)` (goes to `/info/`).
- Minimum 600 ms on screen so it doesn't flash. If loading takes more than 8 seconds, show "Still loading… the map is big." under the counter, and keep `Skip Intro` working (it shows the world as soon as the overview art is ready).
- For screen readers: one hidden live region says "Loading…" once, then "Loaded." once. Not every percentage.
- Exit: the whole loader slides up and off (600 ms, `power3.inOut`), uncovering the headset underneath.

### 4.2 `headset`

- Backdrop: `--night` with the dot grid, exactly like the loader, so the slide reveals continuity.
- Centre: the headset (drawing spec in 6.1), about 62% of the viewport width on desktop and 88% on phones, with a soft flat shadow ellipse under it.
- It floats: up and down 6 px over 4 s, `sine.inOut`, endless. The strap sways 2 degrees.
- Inside the two lenses, a live peek at the world: the sea with its dot grid and two or three tiny island shapes drifting very slowly. This hints at what is inside.
- Under the headset: one filled `--lamp` pill **`Put It On ↓`** (the one filled button on this screen).
- Small outline pills stay in the corners: `Shreya Setty` top left (does nothing here), `MENU =` top right, `Quick Version` and `Resume (PDF)` bottom left.
- Hovering the headset tilts it up to 4 degrees toward the pointer. Hovering a lens makes its islands wiggle once.
- **Put It On** is triggered by: clicking the button, clicking the headset, pressing Enter or Space when the button is focused, scrolling down (wheel delta over 40), swiping up on a phone, or pressing the down arrow.

### 4.3 The reveal (headset to world, 1.6 s)

All of it with GSAP, one timeline, interruptible (a second click or key skips to the end).

| Time | What happens |
|---|---|
| 0 to 0.5 s | The headset scales up from 1 to 2.2 and moves so that the point between the two lenses goes to the screen centre. `power2.in` |
| 0.3 to 0.7 s | The visor's cream body darkens to ink, so only the two lenses read |
| 0.5 to 1.1 s | The two lens circles slide toward each other and merge into one circle (morph or simply grow both until they overlap) |
| 0.7 to 1.6 s | A circular `clip-path` on the world layer grows from the merged lens at the centre to cover the whole screen (`circle(0px at 50% 50%)` to `circle(150vmax at 50% 50%)`), `power3.inOut`. Inside it, the world is already at its overview zoom, and drifts from 1.15× to 1× as it opens |
| 1.6 s | The headset layer is hidden (`hidden` attribute, not just transparent). Focus moves to the world's heading (10.4). The hint appears |

**The hint** (once per page load, not stored): a `--night-2` pill at the bottom centre, "Drag to explore · Scroll or + − to zoom · Click an island". It fades after 6 seconds or on the first interaction.

### 4.4 `world`

- The whole sea fills the screen, with all eight islands visible and fitted with a margin of about 6%.
- Each island has its label pill (6.0) above its landmark. Labels are buttons.
- Pins are **not** shown at this zoom. Only labels. (Too many pins at overview is noise.)
- Everything in section 7 moves: boats on their routes, clouds, birds, the blimp.
- Clicking an island's ground, landmark or label flies to it (state `island`).
- The visitor can drag to pan and zoom freely (11.5). When zoom passes 1.8× over an island, that island counts as entered: its pins appear and the URL updates, exactly as if it had been clicked.
- Corner controls (8.4) are visible.

### 4.5 `island`

- The camera flies to the island: duration 1.0 to 1.4 s depending on distance, `power3.inOut`, with a slight zoom out in the middle of long flights (zoom dips to 85% of the start zoom at the halfway point) so it feels like a hop.
- Final framing: the island fills about 80% of the shorter screen side.
- Pins on this island appear one by one (40 ms stagger, `back.out(2)` from scale 0).
- The other islands stay visible around the edges and still move. Clicking one flies there directly.
- The label pill of the current island becomes a heading-style pill at the top centre: island name, and a small `×` button "Back to Map".
- A small row of pills at the bottom: `← Previous Island` and `Next Island →`, in the order of section 6.
- The visitor can still pan and zoom freely within limits (11.5).

### 4.6 `panel`

- Clicking a pin opens the panel (8.1) on the left (desktop) or as a bottom sheet (phone).
- The camera eases so the pinned element sits in the visible part of the screen, not under the panel (shift the camera by half the panel width).
- The pinned element gets a thick `--moon` stroke (8 wu) drawn behind its ink outline, so it stands out from its neighbours, and bobs once. No glow or blur.
- Prev and Next in the panel move through the pins of this island in reading order (left to right, top to bottom) and then on to the next island.
- Escape, the `Close` button, or clicking the sea closes the panel. Focus goes back to the pin.

### 4.7 Taking it off

The logo pill `Shreya Setty` (top left) in `world` or `island` states plays the reveal backwards (1.2 s) and returns to `headset`. Its accessible name is "Shreya Setty: back to the headset". This is a delight, not a requirement for navigation, so it must not be the only way to reach anything.

### 4.8 Going straight in

- `Skip Intro` on the loader, any link to `/?view=world`, and any deep link with `island=` skip the loader animation (still wait for the overview art) and the headset, and go straight to that state.
- Links back from case studies go to `/?island=projects&item=<project>` so the visitor returns where they were.
- With `prefers-reduced-motion: reduce`, the loader shows text and percentage without letter animation, and `Put It On` cross-fades (300 ms) from headset to world. Fly-to becomes a 250 ms cross-fade.

---

## 5. Visual system

Open `docs/style-sample.html` side by side with this section. The sample is the minimum quality bar. The real art must be denser and more detailed.

### 5.1 Colour

**Mood: dusk.** The whole site is dark and mellow, like the world at evening: a deep slate sea, muted island colours, and warm lamp-light in windows and on the main button. Nothing is neon, pure white or fully saturated. Text is soft cream on dark, not pure white on black, and still passes WCAG AA with room to spare.

Define these as CSS custom properties in `src/styles/tokens.css` and use only these. They were chosen to be different from Polecat's bright cyan sea and orange-red islands.

**Interface and page colours**

| Token | Hex | Use |
|---|---|---|
| `--night` | `#1B1A24` | Loader, headset backdrop, plain page background, 404 |
| `--night-2` | `#24222F` | Panels, menu, label pills, outline pills, form fields |
| `--night-3` | `#2F2C3B` | Hover fill, dot grid on `--night`, dividers |
| `--line` | `#8A84A0` | Borders of pills, panels and fields (4.8:1 on `--night`, 3.4:1 on `--sea`) |
| `--text` | `#D8D1C2` | All text (11.3:1 on `--night`, 10.3:1 on `--night-2`) |
| `--text-soft` | `#A9A293` | Secondary text, captions, kickers (6.8:1 on `--night`, 6.2:1 on `--night-2`) |
| `--lamp` | `#E8B45A` | The one filled button, focus ring, loader percentage, lit windows, lamps (9.1:1 on `--night`) |
| `--lamp-hover` | `#F0C47A` | Filled button hover |
| `--error` | `#D98A7F` | Error borders and error text (5.9:1 on `--night-2`) |

**Art colours**

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#121019` | Every outline in the art; text on `--lamp` and `--moon` (10:1 and 11.2:1) |
| `--moon` | `#CFC7B5` | The lightest art colour: headset body, sails, pins, signs, glare. Never pure white |
| `--cloud` | `#4E5470` | Clouds |
| `--sea` | `#2A3550` | The sea |
| `--sea-dot` | `#3A4766` | Dot grid on the sea |
| `--sea-foam` | `#CFC7B5` at 55% | Wakes behind boats, waves |
| `--shadow` | `rgba(8,7,12,0.45)` | All flat cast shadows |
| `--projects` / `--projects-side` | `#C98B4A` / `#8E5F2F` | Projects island ground / its thickness band |
| `--experience` / `--experience-side` | `#B85C55` / `#7F3D39` | Work Experience island |
| `--earlier` / `--earlier-side` | `#6E9E77` / `#4A6E52` | Earlier Work isle |
| `--education` / `--education-side` | `#6F92A8` / `#4B6878` | Education island |
| `--skills` / `--skills-side` | `#C9AE5D` / `#8C773C` | Skills island |
| `--leadership` / `--leadership-side` | `#B07A93` / `#7A5266` | Leadership island |
| `--about` / `--about-side` | `#5E9C92` / `#3F6C65` | About Me island |
| `--contact` / `--contact-side` | `#BDB3A0` / `#857D6E` | Contact island |
| `--sand` | `#C9B994` | Paths, shores |
| `--grass`, `--grass-dark` | `#5F8F62`, `#41664A` | Trees, lawns on any island |
| `--wood` | `#6E4E3A` | Trunks, piers, crates |
| `--skin-1` to `--skin-5` | `#E3BC96`, `#C9966F`, `#A8744F`, `#7E5236`, `#553623` | Small people. Use all five, mixed, on every island |

**Rules**
- Every shape has one flat fill. No gradients anywhere, on art or UI.
- Shading is one flat darker shade of the same hue (about 30% darker), only on sides that face away from the light. Light comes from the top left everywhere.
- Each island uses its ground colour plus 2 or 3 accent colours from the table. Never all of them on one island.
- **Evening light:** windows, street lamps, the lighthouse lamp, the stage lights and boat lanterns are `--lamp`. About a third of windows are lit, the rest `--ink`. This is what makes the dark world feel warm, so do it on every island. Lamps are flat circles, never glows.
- Outlines are `--ink` on every art shape. The islands and objects are always lighter than the sea, so the outlines read against their own fills, and the island's thickness band separates it from the sea.
- **Text is never on `--sea` or on an island colour.** Labels sit in a `--night-2` pill with a `--line` border.
- Contrast is calculated above for every text and UI pair. Do not introduce a new pair without checking it reaches 4.5:1 for text and 3:1 for borders and icons.
- `color-scheme: dark` on `<html>`. `<meta name="theme-color" content="#1B1A24">` on every page. There is no light mode.

### 5.2 Type

Self-host every font file (no Google Fonts link: docs/LEGAL.md rule 4). Two families only.

| Role | Font | npm package (checked 2026-12-23) | Settings |
|---|---|---|---|
| Display: loader, island names on plain pages, headings, big numbers | **Bricolage Grotesque** (variable) | `@fontsource-variable/bricolage-grotesque` 5.3.2 | Weight 800, uppercase on the loader and page H1s, line height 0.95, letter spacing −0.02em |
| Everything else: labels, pins, panels, body, buttons, menu | **Atkinson Hyperlegible Next** (variable) | `@fontsource-variable/atkinson-hyperlegible-next` 5.3.1 | 400 body, 700 labels and buttons. Body 1.0625rem (17 px) minimum, line height 1.5 |

- Label pills: Atkinson 700, 15 px at the island's natural zoom. They are DOM elements, not SVG text, so they stay sharp (11.4).
- Buttons and pills: Atkinson 700, 15 px, sentence case or Title Case as written in this document. Never all caps in the UI except the loader sentence and `MENU =`.
- Headings: `text-wrap: balance`. Paragraphs: `text-wrap: pretty`. Max 65 characters per line in panels and plain pages.
- Real typography: `…` not `...`, curly quotes, non-breaking space between numbers and units (`1.5&nbsp;dB`, `18&nbsp;lights`).
- Load only the weights used. Preload the display font file used by the loader.

### 5.3 How to draw any element

These rules make every element look like part of one set. Fable draws everything as SVG.

1. **View:** three-quarter top-down ("map view"): we see the top of things and a little of their front. Every element on an island uses the same angle. Buildings show their front face and roof, not their side.
2. **Outline:** every closed shape has an ink stroke of **3 wu** (world units, 11.4), `stroke-linejoin="round"`, `stroke-linecap="round"`. Small details inside a shape (windows, buttons) use 2 wu. Nothing has a stroke thicker than 4 wu except the headset (5 wu).
3. **Fill:** one flat token colour per shape. Windows are `--lamp` (lit, about a third) or `--ink` (unlit).
4. **Shade:** fronts of buildings are the base colour, roofs one step lighter or a contrasting accent, sides use the `-side` darker shade. One flat cast shadow (`--shadow`) to the bottom right of tall elements.
5. **Shapes:** chunky and rounded. Corners rounded by 2 to 6 wu. Slightly irregular: no perfect circles for bushes (use 3 to 5 overlapping circles), no ruler-straight coastlines.
6. **Scale:** a small person is 18 to 24 wu tall. A house about 90 to 120 wu wide. A landmark 220 to 340 wu. Trees 30 to 50 wu. Keep these ratios on every island.
7. **Detail level:** every building has at least 3 details (windows, door, sign, antenna, awning, plant). Every person has a body colour, a head, and one thing they are doing (carrying, pointing, riding, sitting, waving).
8. **People:** original, simple, friendly: round head, no facial features except, at most, two dots for eyes on a few. Mixed skin tones from `--skin-1` to `--skin-5`, mixed clothes colours. No characters that look like any existing cartoon, game or anime character.
9. **Text in art:** only on signs, and only short words from this document ("LAB", "ARCADE", "POST"). Signs are drawn shapes; the word is SVG text in Atkinson 700, ink on paper. Every sign's words also appear in the DOM list (10.4).
10. **Never:** gradients, glows, blur filters, drop-shadow filters, photo textures, emoji, real logos, real brand shapes.

### 5.4 Island construction

- **Top:** a blobby closed shape in the island's ground colour, with a 3.5 wu ink outline. Irregular coastline: at least 8 bumps and inlets, never an ellipse.
- **Thickness band:** the same shape, offset 22 wu down, filled with the `-side` colour and outlined, drawn first (behind the top). This gives the "floating cake slice" depth seen in the style sample.
- **Shore:** along the bottom edge, a 6 wu wide band of `--sand` on parts of the coast, with tiny ink dashes for pebbles.
- **Paths:** sand-coloured paths (16 wu wide) with a dotted ink centre line join the landmark to every district.
- **Districts:** larger islands are divided into named districts by paths, lawns or water inlets. Each district has its own small label pill at higher zoom (zoom above 2.2×).
- **Water features:** at least one per island: a pond, a canal, a fountain or a pool.
- **Gap filling:** after placing landmark and districts, fill every remaining gap with small elements from that island's list in section 6 (people, trees, benches, lamps, crates, bikes). Then look at the whole island at overview zoom: if any bare patch is larger than a house, fill it.

### 5.5 UI elements

All UI is DOM (HTML and CSS), not part of the SVG art.

| Element | Look |
|---|---|
| **Label pill** | `--night-2` fill, 2.5 px `--line` border, fully rounded, padding 7 × 16 px, Atkinson 700 15 px, `--text`. 3 px flat `--shadow` below. Hover and focus: fill `--night-3`, lifts 2 px |
| **Pin** | `--moon` speech-bubble circle, 34 px wide at 1×, 2.5 px `--ink` border, tail pointing down at the element, "i" in Atkinson 700 20 px `--ink`. It is a `<button>`. Visited pins show a small ink tick instead of "i" (in memory only) |
| **Filled button** | `--lamp` fill, `--ink` text, 2.5 px `--ink` border, fully rounded, min height 44 px, padding 0 × 22 px. Hover: `--lamp-hover`. Active: scale 0.97. One per screen |
| **Outline pill** | `--night-2` fill, 2.5 px `--line` border, `--text`, min height 44 px. Hover: fill `--night-3`, border `--text-soft` |
| **Links in text** | `--text`, underlined 2 px in `--text-soft`, offset 3 px. Hover: underline `--lamp` |
| **Panel** | `--night-2`, 2.5 px `--line` border, radius 18 px, 4 px flat `--shadow` (section 8.1) |
| **Focus** | `:focus-visible { outline: 3px solid var(--lamp); outline-offset: 3px; }` everywhere. Never removed |
| **Cursor** | Native. Pointer cursor on pins, labels and islands; grab and grabbing while dragging the map |

### 5.6 Where the art comes from

- Fable draws every element as hand-written SVG, following 5.3, one island at a time, and reviews each batch on a contact sheet (docs/BUILD-PROMPTS.md step 2 and each island step).
- Shreya or the builder may redraw or improve any element by hand in Figma, Illustrator or Inkscape, exported as plain SVG with token colours.
- **Not allowed:** AI image generators, stock illustration packs, icon sets (beyond the few UI icons in 8.4, which are drawn by us too), traced screenshots of Polecat or anything else, clip art.
- Every asset is listed in `src/data/assets.json` (file, who made it, date, licence "own work") for the Credits page.

---

## 6. The islands, element by element

Island order (used by Next and Previous, the menu, the keyboard and the DOM list):

1. Projects
2. Work Experience
3. Earlier Work
4. Education
5. Skills
6. Leadership
7. About Me
8. Contact

**How to read each island below**
- *Ground* is its colour pair from 5.1.
- *Landmark* is the single largest element. It sits roughly in the middle and is what the label points at.
- *Pins* lists every element that has an "i" pin, with what its panel shows. Panel text comes **only** from section 13.
- *Elements* lists everything that must be drawn. Numbers in brackets are how many to draw. Add more small filler of the same kinds until the island is full (rule 2.4), never different kinds.
- *Moves* lists idle animations (section 9.3).
- *Easter egg* is optional fun, built in step 12.

### 6.0 Map layout

The world is 6000 × 4000 wu. Island centres and approximate sizes (width × height of the top shape):

| # | Island | Centre (x, y) | Size | Notes |
|---|---|---|---|---|
| 1 | Projects | 2300, 1700 | 1500 × 1000 | The biggest, near the middle. Three districts |
| 2 | Work Experience | 4100, 1300 | 1100 × 700 | A railway loops round it |
| 3 | Earlier Work | 1000, 1050 | 650 × 450 | Small |
| 4 | Education | 4550, 2600 | 900 × 650 | |
| 5 | Skills | 3300, 3000 | 800 × 550 | |
| 6 | Leadership | 1250, 2900 | 800 × 600 | |
| 7 | About Me | 2350, 3150 | 1200 × 800 | Second biggest. Six districts |
| 8 | Contact | 5350, 1500 | 550 × 450 | Lighthouse visible from far away |

Sea routes (dotted ink lines, 2 wu, dash 2 × 14) join: 1–2, 1–3, 1–5, 1–6, 2–8, 2–4, 4–5, 5–7, 6–7, 3–6. Ferries travel along them (7.1). A small rope bridge joins Projects and About Me where they come closest.

### 6.1 The headset (not an island, but drawn with the same rules)

- Original design. Not a copy of any real headset (no Meta, Apple, Pico, Valve or HTC shapes or logos).
- **Body:** a wide rounded rectangle, ratio about 2:1, corner radius 35% of the height, `--moon` fill, 5 wu ink outline. A thickness band below it in `#8F8878`, offset 14 wu.
- **Lenses:** two large circles, each 38% of the body height in radius, ink rims 10 wu wide, glass showing the live sea peek (4.2). One flat `--moon` glare curve at 55% opacity on each lens, and a small moon in the left lens, top left.
- **Nose cut:** a rounded triangle notch in the bottom middle, showing the backdrop.
- **Strap:** a thick `--experience` coral band behind, curving over the top, outlined.
- **Details:** a `--grass` status light at the top middle (a flat circle, no glow); a coral side button on the right; two or three small stickers on the visor that hint at Shreya's life (a donut with pink icing, a tiny espresso cup, a small original mech head silhouette). These stickers are the only "personal" items on the headset.
- **Shadow:** a flat `--shadow` ellipse under it.
- In the HTML it is an `<svg role="img">` with `aria-label="A cartoon VR headset. Put it on to enter Shreya's world."`

### 6.2 Projects island

*Ground:* `--projects` orange. *Accents:* `--experience`, `--education`, `--about`.
*Landmark:* none single: each district has its own, and the island label sits over the centre path crossing. The three district labels are always shown on this island (not only at high zoom).

**District A: Splat Lab** (Robust Few-Shot Gaussian Splatting). West third.

| Elements | Count |
|---|---|
| Lab building with a sawtooth roof, big windows, sign "LAB" (district landmark, 260 wu) | 1 |
| A phone on a tripod pointing at a small still life (vase, fruit) on a plinth | 1 |
| A giant billboard frame on two legs showing the same still life twice: left half drawn as scattered noisy dots in muted colours, right half clean and bright. Sign under it "NOISY → CLEAN" | 1 |
| A small server cabinet with a fan and blinking lights, label "GPU" | 1 |
| A stack of papers on a bench, one held down by a mug | 1 |
| A satellite dish on the roof | 1 |
| A depth-map poster on an easel (bands of light-to-dark blue, abstract) | 1 |
| Scientists or students carrying papers, pointing at the billboard, sitting at a bench with a laptop | 5 |
| Bushes, two trees, a bike rack with 2 bikes, a bench, a lamp post, crates | 8+ |

**District B: Star Harbour** (Celestial Constellation Harbour). East third, on the coast.

| Elements | Count |
|---|---|
| A tall crane (district landmark, 300 wu) lifting a glowing five-point star on a cable | 1 |
| A second smaller crane placing another star | 1 |
| A constellation drawn above the harbour in the sky: 8 stars (`--lamp` fill, ink outline), joined by dotted lines | 1 |
| A lighthouse with a spot-light beam (flat translucent paper wedge, 40% opacity) | 1 |
| A quay with bollards, rope coils, crates labelled "STAR" | 6 |
| Two boats moored, one tiny tugboat | 3 |
| Lamp posts along the quay (count them: 15 small round lamps, a nod to 15 point lights, purely visual, not labelled as a claim) | 15 |
| Dock workers waving at the crane operator, one with a clipboard | 4 |
| Fog: three soft paper blobs low over the water at 50% opacity (flat, not blurred) | 3 |

**District C: The Arcade** (TCD Shooting Gallery). South third.

| Elements | Count |
|---|---|
| A fairground shooting-gallery booth with a striped awning, sign "ARCADE" (district landmark, 240 wu) | 1 |
| Rows of pop-up targets (round, `--experience` and `--moon` rings) inside the booth, some up, some down | 9 |
| An outdoor range: a lawn with three targets on posts at different distances and a dotted arc showing a bullet's curved path | 1 |
| An indoor range building with a door and "RANGE 2" sign | 1 |
| A scoreboard with blank boxes (no invented scores) | 1 |
| A small control desk with a laptop showing a level grid (the Python level-building scripts) | 1 |
| Four people in a team huddle (four-person team) | 4 |
| Visitors queueing, one holding a prize plush (an original round creature, not a known character) | 3 |
| Bunting, balloons, a popcorn cart, a bin, lamps | 8+ |

**Pins**

| Pin on | Panel |
|---|---|
| Splat Lab billboard | Project card for Robust Few-Shot Gaussian Splatting (8.1). Includes the denoise slider (8.2). Button: `Read the Splat Lab Case Study` → `/work/splats/` |
| Phone on tripod | "Few-shot means few photos. This project used a handful of views from phone-style captures." `[SHREYA: confirm or replace this sentence]` |
| GPU cabinet | "We reproduced FSGS on Kaggle GPUs before changing anything." |
| Depth-map poster | "Under noise, the depth prior FSGS relies on got more than twice as wrong. We swapped in Depth Anything V2." |
| Star Harbour crane | Project card for Celestial Constellation Harbour. Button: `Read the Harbour Case Study` → `/work/harbour/` |
| Lighthouse | "Lighting: Blinn-Phong per pixel, with 1 directional, 15 point and 2 spot lights, plus rim lighting, fog, gamma correction and bloom." |
| Arcade booth | Project card for TCD Shooting Gallery. Button: `Read the Arcade Case Study` → `/work/gallery/` |
| Team huddle | "A four-person team. I built the indoor and outdoor ranges, the menu, the pop-up targets, and Python scripts that rebuild levels." |
| Control desk | "Python scripts rebuild the levels automatically." |

*Moves:* crane cable swings 3 degrees over 5 s; the star on it turns slowly; targets in the booth pop up and down at random (each 3 to 7 s); lighthouse beam sweeps 30 degrees; billboard dots shimmer slightly on the noisy half only.
*Easter egg:* click any 5 targets in the booth (each falls with a little bounce): a `--night-2` pill "5 for 5. Nice aim." appears for 3 s and is announced politely.

### 6.3 Work Experience island

*Ground:* `--experience` coral. *Accents:* `--education`, `--moon`, `--grass`.
*Landmark:* a railway station clock tower in the middle (240 wu) with a big round clock face (hands at random positions, no numbers that could be read as claims).

A railway track (two ink rails, wooden sleepers) loops round the whole island. A small train (engine plus 3 carriages, coral and cream) runs round it, endlessly, at one lap per 40 s.

Four stations stand on the loop, one per job, in date order clockwise from the top. Each station has a platform, a canopy, a name board (company name as plain text, no logo) and a small scene in front:

| Station | Scene (all generic, no logos, nothing beyond section 13) |
|---|---|
| Esyasoft Technologies | Electricity pylons with drooping wires, a row of three utility meters on posts, a small office with a server rack visible through the window |
| Enmaz Engineering Services | A workshop with a 3D printer printing a small gear, a CAD drawing pinned on a board, a person testing a tablet with another person watching |
| London Stock Exchange Group | A tall plain office tower with lit windows, a person at a desk with two monitors, a rack of servers. No stock tickers, charts or anything suggesting finance results |
| Leadics Consulting | A small car parked with a big media screen on its dashboard, a person sketching an interface on a whiteboard |

Also: commuters on platforms (8), a ticket machine, benches, a level crossing with a barrier, trees, a newspaper stand with blank papers, a café cart, pigeons, luggage.

**A destination board** at the clock tower lists the stations with dates, like a departures board (paper rows, ink text), and the last row says "Next: XR, graphics or vision internship, 2027". This is Shreya's goal from section 13.1, not a claim.

**Pins:** one on each station (panel: role, company, dates, what she did: section 13.4), one on the destination board (panel: "Looking for XR, graphics and vision internships for 2027." with the filled button `Write to Me` → `/contact/`).

*Moves:* the train; barrier lifts as the train approaches; pylon wires sway; 3D printer head moves side to side.
*Easter egg:* click the train: it toots (if sound is on) and does one faster lap.

### 6.4 Earlier Work isle

*Ground:* `--earlier` green. *Accents:* `--experience`, `--moon`, `--sea`.
*Landmark:* a giant hand (raised palm, original, simple cartoon, 260 wu tall) standing like a statue on a plinth labelled "STREAMCONTROL", facing a big outdoor screen with a play and pause symbol.

Also: a speech-bubble shaped tower (`--moon` with ink outline) on the other side, labelled "NEURALWORDS", with a picture frame on its front and three wavy lines coming out of it (sound); a picnic area with people watching the screen; a person pointing their hand at a small TV on a table; a volume slider drawn as a sculpture; a person with a white cane walking on a textured path toward the speech tower (drawn respectfully, simple, as everyone else); trees; a pond with ducks; benches.

**Pins:** the hand (StreamControl card from 13.3 with its GitHub link as `Open StreamControl on GitHub ↗`); the speech tower (NeuralWords card from 13.3 with its link and the fork credit line).

*Moves:* the hand waves 10 degrees every 6 s; the screen toggles between play and pause each wave; the sound lines pulse.
*Easter egg:* move the pointer left and right quickly over the hand: it waves back.

### 6.5 Education island

*Ground:* `--education` light blue. *Accents:* `--moon`, `--grass`, `--projects`.
*Landmark:* a generic old stone college building with a central arch and a small bell tower (280 wu). **Not** a copy of any real Trinity College building. No crest, no name on the building.

Also:
- A modern lab building beside it with a sign "MSc".
- A lawn with a path of signposts, one post per module, each sign with one module name: Computer Vision, Computer Graphics, Extended Reality, Realtime Rendering, Realtime Animation, Machine Learning, Internet of Things, Adaptive Applications (8 signs).
- A second, smaller campus area across a little bridge for the undergraduate degree: a concrete building with a "B.E." banner.
- A noticeboard with six small certificate shapes pinned on it.
- Students on the lawn: reading, carrying a VR headset, walking with coffee, sitting under a tree (8).
- A bike rack, a fountain, trees, lamp posts, a bin, a bench, ducks on the canal.

**Pins:** the stone building (MSc: name, college, dates "Sep 2026 – Aug 2027 (expected)", modules list); the B.E. building (B.E. degree, RNS Institute of Technology, 2021 – 2025); the noticeboard (certificates list from 13.5).

*Moves:* bell tower bell swings every 15 s; ducks paddle; a student turns a page.

### 6.6 Skills island

*Ground:* `--skills` muted gold. *Accents:* `--experience`, `--sea`, `--grass`.
*Landmark:* a market hall with a big striped roof and the sign "SKILLS" (240 wu).

Around it, three rows of market stalls, one row per skill group in section 13.6. Each stall has an awning, a counter and a small sign with one skill name. The goods on each counter hint at the skill without logos:

| Stall examples | Goods (drawn, generic) |
|---|---|
| C++, GLSL, OpenGL | Gears, a triangle mesh on a stand, a little lit cube |
| Python, PyTorch, OpenCV | A coiled rope, a camera, a grid of tiny photos |
| Unreal Engine 5, Unity, Blender | A tiny stage with a spotlight, a cube and sphere sculpture |
| Figma, React | A drawing board, a box of shapes |
| Gaussian Splatting, MediaPipe | A jar of coloured dots, a hand silhouette on a screen |
| C#, Java, JavaScript, SQL, HTML, CSS, Git | Labelled crates, a branching tree sculpture for Git |

Shoppers (8), a delivery cart, crates, bunting, a fountain, trees.

**Pins:** one on the market hall (the full skills list from 13.6, grouped). No pin per stall (the stall signs are readable at zoom and listed in the DOM).

*Moves:* awnings flutter; a shopper lifts a crate.

### 6.7 Leadership island

*Ground:* `--leadership` dusty pink. *Accents:* `--lamp`, `--sea`, `--grass`.
*Landmark:* a small open-air stage with lights and an empty microphone stand (230 wu), for the technical club events.

| Area | Elements |
|---|---|
| Robotics club workshop | A garage with "ROBOTICS CLUB" sign, two small wheeled robots on a table, a soldering station, people building |
| Teaching tent | A tent with a whiteboard showing a simple circuit, children-sized stools, one teacher figure and four learners |
| Accessible website office | A small building with a ramp and handrail, a large screen showing a simple web page layout, two people at a table |
| Club events | The stage, a crowd of six, a banner with blank pennants |
| Placement desk | A table with two chairs and a folder stack |

**Pins:** robotics workshop (Founder, CYBOTRYX Robotics Club, Arduino workshops); teaching tent (Volunteer Educator, Trinity Walton Club, IoT, mechanical engineering and computer science); website office (Technical and Design Lead, EMPATHWAY, accessible website for a mental health initiative); stage (Lead, AIKYA CSE Technical Club, events, workshops and seminars); placement desk (Training and Placement Committee Member, RNSIT).

*Moves:* robots roll back and forth; stage lights blink; teacher points at the board.

### 6.8 About Me island

*Ground:* `--about` mint. *Accents:* every district has its own pair (below). This is the most colourful and most crowded island. Every element here is about Shreya (section 13.8). Captions are placeholders until Shreya rewrites them.
*Landmark:* a giant espresso machine as a building (300 wu), chrome-grey with a cream cup under the spout and steam rising.

Six districts, each with a small label at zoom above 2.2×:

| District | Accents | Elements |
|---|---|---|
| **Café Corner** | `--experience`, `--projects` | The espresso machine landmark, outdoor tables with tiny cups, a pizza oven with a pizza missing one slice, a tower of pizza boxes, a bowl of pasta with a fork twirled in, a donut stand with a stack of donuts and a giant donut sign |
| **Record Shop** | `--leadership`, `--lamp` | A shop with a turntable in the window, crates of records outside, one plain record sleeve with "ALL CAPS" handwritten on it, headphones on a hook, a person flipping through records |
| **Reading Nook and Cinema** | `--sea`, `--moon` | A small library hut with a book tower, a person reading on a bench, a magnifying glass and a case file on a table, an outdoor cinema screen showing colour bars (no film still), a popcorn cart |
| **Garage and Pool** | `--education`, `--grass` | A bike with a helmet hanging on the handlebar, a small hill path with a cyclist, a pool with lane ropes and a swimmer, goggles and a towel on a deckchair |
| **Model Workshop** | `--experience`, `--education` | A workbench with an **original** mech model kit half built (follow section 14), a kit box, plastic runners with parts, nippers and a cutting mat |
| **Physics and Travel Dock** | `--projects`, `--lamp` | A Newton's cradle on a plinth, a chalkboard with simple drawn wave lines (no formulas that could be wrong), a pendulum; a dock with a suitcase covered in stickers and five small stylised landmarks as souvenirs on a shelf: a cluster of towers (Singapore), twin towers (Malaysia), one very tall needle tower (Dubai), three pyramids (Egypt), a train on an arched bridge with a cup of tea (Sri Lanka), and a Georgian door with a fanlight (Dublin) |

Plus filler: people strolling, a dog, cats sleeping in the sun, string lights between buildings, planters, a bike lane.

**Pins** (one panel each, with caption text from 13.8): espresso machine, pizza oven, donut stand, record shop, reading nook, cinema screen, bike, pool, model workbench, Newton's cradle, souvenir shelf, Georgian door. Twelve in total.

*Moves:* steam rises from the machine; the turntable spins; the swimmer does lengths; the Newton's cradle swings when clicked (2 swings, then stops); cats' tails flick.
*Easter eggs:* click the espresso machine: it pours a cup (1.5 s), and the caption pill says "Fuel for every shader." (placeholder, 13.8); click the donut and then the espresso cup within 5 s: a pill says "A donut and a mug are the same shape. Topology."

### 6.9 Contact island

*Ground:* `--contact` stone. *Accents:* `--experience`, `--sea`, `--lamp`.
*Landmark:* a tall lighthouse striped `--experience` and `--moon` (320 wu), with a `--lamp` light room whose beam sweeps across the whole sea. It is visible from every island at overview zoom.

Also: a post office building with a big "POST" sign and a red postbox outside; a mail boat at the jetty being loaded with letters; a person posting a letter; a pigeon carrying an envelope; a small kiosk with a "RESUME" sign and a rolled document on the counter; benches; a flag pole; rocks; seagulls.

**Pins:**
- Postbox: panel with "Looking for XR, graphics and vision internships for 2027.", the email as a `mailto:` link, the filled button `Write to Me` → `/contact/`, and outline pills `GitHub ↗` and `LinkedIn ↗`.
- Resume kiosk: panel with "My resume, one page." and the filled button `Open Resume (PDF, [size] KB)` (fill in the real size at build time from the file).
- Lighthouse: "Lost? The Quick Version has everything on one page." with `Open Quick Version`.

*Moves:* lighthouse beam; mail boat bobs; pigeon flies a loop every 12 s.

---

## 7. The sea and sky between islands

The sea must feel as busy as the islands. These are drawn once and reused.

### 7.1 On the water

| Element | Count | Behaviour |
|---|---|---|
| Ferries (cream and coral) on the dotted routes in 6.0 | 4 | Travel along their route, pause 2 s at each island's jetty, turn round. Each has a tiny flag |
| Sailing boats | 5 | Drift in slow ellipses near islands, sails lean with the "wind" (all lean the same way) |
| Rowing boat with two people | 1 | Near Earlier Work |
| Cargo boat with crates labelled "STAR" | 1 | Between Projects and Contact |
| Buoys, `--experience` and `--moon` | 10 | Bob 3 wu, out of sync |
| Small waves (`--sea-foam` curved dashes) | 60 | Scattered, each fades in and out over 4 to 8 s |
| Fish jumping out and back | 3 | One jump every 8 to 15 s at random spots |
| A whale tail breaking the surface | 1 | Once every 30 s, somewhere between About Me and Skills |

All boats leave a short `--sea-foam` wake, and carry one small `--lamp` lantern.

### 7.2 In the sky

Sky elements are drawn above the islands and move with a **parallax** factor (11.5): they move slightly more than the sea when panning, so the world has depth.

| Element | Count | Behaviour |
|---|---|---|
| Clouds (paper, ink outline, flat) | 14 | Drift slowly right to left, wrap around. Three sizes. At zoom above 2.5× they fade to 30% so they never hide pins |
| Birds (two-curve ink "v" shapes, plus 3 drawn seagulls) | 12 | Small flocks circle islands |
| A blimp with a long banner "XR · GRAPHICS · VISION" | 1 | Crosses the map every 40 s |
| A hot-air balloon in `--leadership` and `--lamp` stripes | 1 | Rises and falls slowly near Education |
| A tiny satellite with solar panels | 1 | Orbits the top edge of the map |
| Paper planes | 2 | Fly from Contact island to random islands (mail theme) |

### 7.3 Small Print sandbar

A tiny sandbar near the bottom right of the map with a signpost reading "SMALL PRINT". It is a pin. Its panel lists: Privacy, Cookies, Terms, Refunds, Accessibility, Credits, as plain links. This exists because the world view has no footer.

---

## 8. Panels, menu and controls

### 8.1 Panel

Desktop (width 1024 px and up): fixed to the left, 16 px from top, left and bottom, width `min(420px, 36vw)`. Tablet: width 380 px. Phone: bottom sheet (10.1).

Contents, top to bottom:

1. A row: island name as a small outline pill (left) and `Close ×` outline pill (right, accessible name "Close panel").
2. Picture area, 16:10, radius 12 px, 2.5 px ink border. For projects: the real project image or video from Shreya (`[SHREYA: image]`); until then, a large drawing of the pinned element on `--night-3`. Video: `<video muted loop playsinline>` with a poster, controls visible, no autoplay with sound, captions if it has speech. Always meaningful `alt` text.
3. Kicker: small text, category (for example "Computer vision · Research").
4. Title: Atkinson 700, 1.6rem.
5. One or two short paragraphs. First person. From section 13 only.
6. Stats, if any, as two big numbers in the display font with labels (projects only).
7. Tags: plain text separated by " · " (not pill tags).
8. The one filled button (if the panel has an action), then outline pills for secondary links.
9. Bottom bar: `← Prev` and `Next →`, each showing the name of the element it goes to.

Behaviour: it is a non-modal `<aside>` with a heading. It does **not** trap focus (the map stays usable), but focus moves into it on open (to its heading, `tabindex="-1"`) and back to the pin on close. Escape closes. `overscroll-behavior: contain`. Opening animation: slides in 24 px and fades, 280 ms, `back.out(1.6)`. Under reduced motion: 120 ms fade.

### 8.2 The denoise slider (Splat Lab panel only)

A small interactive inside the Splat Lab project card. It shows the research idea; it does not fake results.

- Picture area shows the billboard still life. A real `<input type="range" min="0" max="100" value="0">` labelled **"Denoise the capture"**.
- Dragging it moves the image from scattered, muted dots (noisy) to clean, bright shapes. Built with SVG: each dot has a "noisy" and a "clean" position and colour; the slider value interpolates them. Real-time, no button to apply.
- Below it, **fixed text that never changes with the slider:** "Our measured result: mean PSNR rose by 1.5&nbsp;dB on noisy images and 2.6&nbsp;dB on low-light images." The numbers must **not** count up, animate or change with the slider. Only these two values were measured.
- A one-line note under it: "The slider is an illustration of the idea, not the real output."
- Keyboard: arrow keys change by 5, Page Up/Down by 20, Home and End jump. Touch: the thumb is at least 44 px.

### 8.3 Menu

`MENU =` (top right) opens a full-screen drawer that slides down from the top (360 ms, `power3.out`). Paper background, ink text.

Contents:
1. A search field labelled "Search the map" (8.5), with focus placed in it on desktop only (never autofocus on phones).
2. **Islands:** eight huge words in the display font, uppercase, `clamp(2.2rem, 6vw, 5.5rem)`, each in a row with its number and an arrow `→`. Each is a link to `/?island=<slug>`. Clicking one closes the menu and flies there. Hover: the word shifts right 8 px and the arrow turns `--sea`.
3. **Recently viewed:** the last three pins opened in this visit (in memory only, never stored). Hidden if empty.
4. **Pages:** Quick Version (2 min), the three case studies, Contact, Resume (PDF, size), and the small print links.
5. `Close ×` top right. Escape closes. Focus is trapped inside while open (it is modal: `<dialog>` with `showModal()`), and returns to the `MENU` button on close.

### 8.4 Controls on screen

Every icon has a visible text label under or beside it (no icon-only controls).

| Position | Controls |
|---|---|
| Top left | `Shreya Setty` pill (4.7) |
| Top right | `MENU =` pill |
| Bottom left | `Quick Version` and `Resume (PDF)` outline pills. On phones these move into the menu and a single pinned `Quick Version` pill remains (10.1) |
| Bottom right | Zoom: `+` and `−` round buttons with labels "Zoom in" and "Zoom out" under them; `Fit` button (shows all islands) labelled "Whole map"; `Sound: Off` toggle (9.5) |
| Bottom centre | The hint (4.3) and achievements pills (9.4) |

### 8.5 Search

- Searches island names, district names, element names, pin titles and panel text. Data is built at build time from `src/data/` into a small index.
- **Forgives typos:** use a simple fuzzy match (normalised lowercase, accents removed, then Damerau-Levenshtein distance up to 1 for words of 4 to 7 letters and up to 2 for longer words, plus prefix matching). Tests must show that "gausian", "gaussain", "expresso", "unreal5", "constelation", "pyhton" and "resme" find the right things.
- Results update as you type (debounced 120 ms), at most 8, each with the island name. Arrow keys move through them, Enter opens. Choosing one closes the menu, flies to the island and opens the pin's panel.
- Empty result: "Nothing called that on the map. Try 'projects', 'coffee' or 'resume'." with those three as buttons.
- Result count announced politely ("3 results").

---

## 9. Motion

### 9.1 Principles

- Everything eases. Default `power3.inOut` for camera moves, `back.out(1.4–2.2)` for things that appear, `sine.inOut` for idle loops.
- Never animate everything the same way. Each element type has its own move (section 6 "Moves").
- Animate only `transform` and `opacity` in CSS and SVG. Never `transition: all`. Set `transform-box: fill-box; transform-origin: center` (or the right pivot, e.g. the crane's base) on animated SVG groups.
- Every animation can be interrupted by input. A new fly-to cancels the current one from where it is.
- Idle loops have random offsets so nothing moves in step.

### 9.2 Durations

| Kind | Duration |
|---|---|
| Hover reactions | 150–250 ms |
| Pins appearing | 40 ms stagger, each 300 ms |
| Panel open | 280 ms |
| Menu open | 360 ms |
| Fly to island | 1.0–1.4 s |
| Reveal (headset to world) | 1.6 s |
| Idle loops | 3–15 s each |

### 9.3 Idle animation budget

Only animate what is on screen (11.8). At most 60 animated elements at once; if more are visible (overview zoom), pause the smallest ones (people, waves) and keep boats, clouds, train, cranes and lighthouse.

### 9.4 Small rewards

Light, never a gate. In memory only for the visit (nothing stored: docs/LEGAL.md section 4).
- When the visitor has opened pins on all eight islands: a pill "You've seen every island. Thanks for exploring." (3 s, polite live region).
- The easter eggs in section 6.
- No points, no counters on screen, no collectibles to hunt. The world itself is the reward.

### 9.5 Sound (optional, build last)

Off by default. The toggle reads `Sound: Off` / `Sound: On`, remembered only for the visit. Soft sounds only: a pop on pin open, a whoosh on fly-to, a toot for the train, waves at very low volume while on. Total under 500 KB. Only sounds the builder made or that have a licence allowing use without attribution problems, recorded in `assets.json`. Never autoplay.

### 9.6 Reduced motion

Under `prefers-reduced-motion: reduce`: no idle loops, no parallax, no reveal animation (cross-fade), fly-to becomes a 250 ms cross-fade, panels and menu fade only, easter egg animations are replaced with their result shown instantly. All content and all controls stay. Also provide a `Pause animations` button in the menu for everyone (WCAG 2.2.2, motion over 5 s).

---

## 10. Phones, tablets, keyboard and screen readers

### 10.1 Phones (up to 767 px wide)

- The headset fills 88% of the width. `Put It On` is pinned near the bottom (above the safe area).
- In the world: one finger drags to pan, two fingers pinch to zoom, double tap zooms in 2× at that point. Tapping a label flies to the island.
- The panel is a **bottom sheet**: it opens to 55% of the screen height, can be dragged up to 92% or down to close. It has a visible drag handle with the accessible name "Resize panel" and `Expand` / `Close` buttons too (no gesture-only actions).
- Pinned at the bottom of the screen at all times in world and island states: one bar with `Islands` (opens the menu at the islands list), `Quick Version`, and the zoom buttons. This follows the "keep the button pinned while scrolling" advice.
- Labels scale so they are always at least 14 px.
- Hit areas of pins and labels are at least 44 × 44 px even when they look smaller.
- Respect `env(safe-area-inset-*)` on every edge.

### 10.2 Tablets (768–1023 px)

Like desktop, with the panel at 380 px and the bottom-left pills moved into the menu.

### 10.3 Keyboard

| Key | Does |
|---|---|
| Tab / Shift+Tab | Moves through: skip link, top controls, the island labels (world) or the pins of the current island (island), panel contents, bottom controls |
| Enter / Space | Activates the focused label, pin or button |
| Arrow keys | Pan the map 120 wu per press (when focus is on the map region) |
| `+` / `=` and `-` | Zoom in and out (when focus is on the map region) |
| `0` | Whole map |
| `[` and `]` | Previous and next island |
| Escape | Close panel, then close menu, then leave island to world |

Single-character shortcuts only work when focus is on the map region (`role="application"` is **not** used; the map region is a `<section>` with `aria-label="Map"` and these keys are documented in its description). This avoids clashes with screen readers (WCAG 2.1.4).

Focus must never be hidden under the panel, menu or controls: when a focused pin would sit under the panel, the camera moves.

### 10.4 Screen readers and no JavaScript

- `<h1>` on `/` is "Shreya Setty: XR, graphics and computer vision". The headset, map art and sea are `aria-hidden` except the headset's `role="img"` label.
- The HTML of `/` contains, **in source order and visible without JavaScript**, a nav list of the eight islands, each a section with an `<h2>`, and inside it every pin as a `<button>` (with JS) or `<details>` (without JS) holding exactly the panel's text and links. With JavaScript on, this list is the same set of labels and pins, positioned over the art. There must never be two versions of the text that can drift apart: one source in `src/data/`, rendered once.
- Without JavaScript: the loader and headset are not shown; the page shows a static picture of the whole map (a WebP exported at build time, with alt text listing the islands) followed by the island sections. Everything is readable and every link works.
- Announcements (`aria-live="polite"`): entering an island ("Projects island. 9 places to explore."), panel opening is not announced (focus moves instead), rewards, search counts.

---

## 11. How to build it

### 11.1 Tools

Versions checked on 2026-12-23 with `npm view`. Commit the lockfile. Before using any setting, check the current documentation for that version.

| Tool | Version | Why |
|---|---|---|
| Node | 22 LTS (22.23.5 checked) | Needed by Astro. Check Astro's stated minimum before installing |
| Astro | 7.5.3 | Puts all text into HTML pages; good for SEO and for the plain pages |
| `@astrojs/sitemap` | 3.7.8 | Sitemap |
| gsap | 3.15.1 | Camera moves, reveal, panel and idle animations. Free "Standard License": credit it on `/credits/` |
| wrangler | 4.177.0 | Cloudflare deploy and local Worker testing (dev dependency) |
| vitest | 5.1.2 | Unit tests (dev) |
| @playwright/test | 1.66.1 | Browser tests and screenshots (dev) |
| @axe-core/playwright | 4.14.1 | Accessibility checks in browser tests (dev) |
| Fonts | see 5.2 | Self-hosted |

**Not used:** no React, no Tailwind, no three.js, no WebGL, no Lenis, no map library, no animation library other than GSAP, no analytics, no outside CDN. Pan and zoom are written by hand (11.5); it is about 200 lines. Do not add any dependency without asking Shreya (docs/LEGAL.md rule 4).

**Hosting:** Cloudflare Workers with static assets. One small Worker handles the contact form (section 12). Everything else is static files. No database. No user accounts.

### 11.2 Repository layout

Build in place on branches. The old Vite site is saved under the git tag `old-site`, so `src/` can be replaced in step 1.

```
astro.config.mjs        site URL, sitemap
wrangler.jsonc          hosting, form limits, email binding
worker/index.js         POST /api/contact only
public/                 _headers, robots.txt, llms.txt, favicon.ico, icons, resume PDF, og image
src/
  pages/                one file per URL in section 3
  layouts/Base.astro    head tags, skip link, header, footer
  layouts/Plain.astro   plain pages (info, case studies, policies)
  components/           Loader, Headset, World, Island, LabelPill, Pin, Panel, Menu, Controls, Footer
  islands/              one folder per island: art .svg files + index.astro placing them
  sea/                  boats, clouds, birds, blimp, waves (svg)
  data/                 content.js (section 13), islands.js (positions, pins, elements), assets.json
  scripts/
    state.js            the five states, transitions, URL sync
    camera.js           pan, zoom, fly-to, bounds, parallax
    input.js            pointer, wheel, pinch, keyboard
    panel.js, menu.js, search.js, denoise.js, idle.js, sound.js
  styles/               tokens.css, fonts.css, ui.css, plain.css
tests/
  unit/                 search, state machine, camera math, form rules, worker
  e2e/                  every page, keyboard journeys, reduced motion, no-JS, axe
docs/                   design docs (not published)
```

**Rules:** all wording lives in `src/data/content.js`; components never hard-code facts. No file over about 300 lines without a reason. Data, logic and display stay in separate files.

### 11.3 How the world is put together

- One `<div class="world">` of 6000 × 4000 CSS pixels at scale 1, containing:
  1. the sea layer: one `<div>` with the sea colour and the dot grid as a repeating CSS `radial-gradient` background (a pattern of solid dots, not a colour gradient: this is the only allowed use of `radial-gradient`), and the dotted sea routes as one SVG;
  2. the islands layer: one inline `<svg>` per island, absolutely positioned at its centre;
  3. the moving sea elements (boats, buoys, waves) as SVG;
  4. the sky layer (clouds, birds, blimp, balloon) in a separate container that moves with parallax;
  5. the DOM layer: label pills and pins as real buttons, positioned in world coordinates.
- The camera is one CSS transform on `.world`: `transform: translate3d(x, y, 0) scale(z)`, set once per animation frame from `camera.js`. The sky layer gets its own transform with parallax (11.5).
- Label pills and pins are counter-scaled so they stay the same size on screen: each sits in a wrapper that gets `scale(1 / z)` (clamped so they never get smaller than 0.8 or larger than 1.2 of their natural size).
- `will-change: transform` on `.world` only while moving; remove it when still so text re-rasterises sharply.

### 11.4 World units and art files

- 1 wu = 1 CSS pixel at zoom 1.
- Each island's SVG has a `viewBox` in wu with its origin at the island's top-left, and its element groups have `id`s matching `src/data/islands.js` (for pins, animation and search).
- Stroke widths are in wu (section 5.3), so outlines thicken as you zoom in, like a real drawing. Zoom limits (11.5) keep them between about 1.5 and 7 px on screen.
- Every animated part is its own `<g>` with a clear `id` and a pivot set by `transform-origin`.
- Optimise each SVG with SVGO at build time (keep `id`s and `viewBox`), or by hand. Each island file should be under 150 KB before compression.

### 11.5 Camera: pan, zoom, fly-to

State: `{ x, y, z }`, the world point at the screen centre and the zoom.

| Setting | Value |
|---|---|
| Minimum zoom | The zoom that fits the whole world with 6% margin (computed on resize), never below 0.15 |
| Maximum zoom | 3.0 |
| Island zoom | Fits the island's box to 80% of the shorter screen side |
| Wheel | Zoom by `exp(-deltaY × 0.0015)`, around the pointer position (the world point under the pointer stays under it). Trackpad pinch (wheel with `ctrlKey`) uses the same formula ×2. Call `preventDefault` only on the map |
| Drag | Mouse or one finger. Pan 1:1. On release, keep moving with inertia: velocity from the last 80 ms, friction 0.92 per frame, stop below 0.05 px/frame |
| Pinch | Two pointers: zoom by distance ratio around their midpoint, pan by midpoint movement |
| Double click / double tap | Zoom in 2× around that point, 400 ms |
| Bounds | The centre can't leave the world box; if it would, it springs back (overscroll up to 80 px on screen with resistance, then eases back on release) |
| Parallax | Sky layer moves by `1.12 ×` the sea's movement and zooms by `z^1.05` |
| Fly-to | GSAP tween of `x`, `y`, `z` with the zoom dip described in 4.5 |
| Click vs drag | A pointer that moves less than 6 px between down and up is a click |

Use Pointer Events for everything (`pointerdown/move/up/cancel`, `setPointerCapture`). `touch-action: none` on the map only. Read layout (sizes) only on load and resize, never inside the animation frame.

### 11.6 State in the URL

- `/?island=projects` opens that island. `/?island=projects&item=splat-lab` also opens that pin's panel. `/?view=world` opens the world, skipping the intro.
- Slugs: `projects`, `experience`, `earlier`, `education`, `skills`, `leadership`, `about`, `contact`. Item slugs are the element ids in `islands.js`.
- Update with `history.pushState` when entering an island or opening a panel, `replaceState` while panning. Back and Forward move between states.
- Read parameters only from a fixed list; ignore anything unknown. Never insert URL values into the page as HTML.

### 11.7 Loading strategy

- First, the loader HTML and CSS are inline-small and the display font is preloaded, so the loader text appears almost at once.
- Load in parallel: fonts, headset SVG, a **low-detail overview** of the world (one WebP, about 3000 × 2000 px, under 400 KB), then each island's full SVG.
- The `100%` point is when the headset, fonts and overview WebP are ready. Island SVGs keep loading in the background; until an island's SVG has arrived, the overview WebP shows in its place, and its pins are already clickable.
- Clouds, boats and the rest load after the reveal.

### 11.8 Performance

| Measure | Limit |
|---|---|
| Largest Contentful Paint, mobile | 2.5 s |
| Interaction to Next Paint | 200 ms |
| Cumulative Layout Shift | 0.1 |
| JavaScript, compressed, all of it | 90 KB (GSAP is about 28 KB of that) |
| First screen (loader + headset), everything | 600 KB |
| Overview WebP | 400 KB |
| Each island SVG, compressed | 60 KB |
| Frame rate while panning | 60 on a mid-range laptop, 50 or more on a mid-range phone |

Rules: hide islands that are fully off screen (`content-visibility: hidden` or `display:none` on their container, computed on camera change, not every frame); pause idle loops that are off screen; at overview zoom, show islands from the overview WebP instead of SVG if frame rate drops below 50 (measure); one `requestAnimationFrame` loop for the whole site; stop it when nothing moves and the tab is hidden.

### 11.9 Storage

**Nothing is stored on the visitor's device.** No cookies, localStorage, sessionStorage or IndexedDB set by this site. Visited pins, recently viewed, sound, pause and rewards live in memory and are forgotten on reload. This is why there is no cookie banner (docs/LEGAL.md section 4). If anyone wants to store something later, read LEGAL section 4.4 first.

---

## 12. Contact form

The email address is always shown as text beside the form, so the form is optional. **Until the domain is set up on Cloudflare, ship `/contact/` without the form**, showing the email only (docs/QUALITY.md section 2).

| Field | Rules |
|---|---|
| `Name (optional)` | `autocomplete="name"`, up to 100 characters |
| `Your email` | Required, `type="email"`, `autocomplete="email"`, `spellcheck="false"`, up to 254 characters |
| `About` | Optional `<select>`: General, Internship, A project, Something else. Prefilled from the link (below) |
| `Message` | Required, 10 to 2,000 characters, with a live count "120 / 2,000" |
| Consent box | Required, **not ticked in advance**. Wording in docs/LEGAL.md section 5 |
| Button | `Send Message` (the one filled button on the page) |

- Do not ask for a phone number, company, address, or how they found the site.
- Labels are always visible above the fields. Never use placeholders as labels.
- Check each field when the visitor leaves it, not on every key press. Show the message directly under the field, linked with `aria-describedby`, and say how to fix it: "Add an @ and a domain, like name@example.com." Remove it as soon as it's fixed.
- On sending with errors, move focus to the first one. Never clear what was typed.
- **Prefill the obvious:** links from a project ("Ask Me About This Project") open `/contact/?about=project&topic=harbour`, which selects "A project" and starts the message with "About Celestial Constellation Harbour: ". Only fixed values from a list, never free text from the URL.
- While sending: the button reads `Sending…` and is disabled for that request only. After success: a drawn envelope flies off (or appears, under reduced motion) and the text "Sent. Shreya will reply to name@…". On failure: "That didn't send. Your message is still here. Try again, or email settys@tcd.ie." (use the long-term email once Shreya chooses it).
- Fields: `--night-2` fill, `--text`, 2.5 px `--line` border, radius 10 px, min height 48 px. Error state: border and message in `--error` plus an icon and text (never colour alone).
- Without JavaScript the form still posts and returns a plain result page.
- Server rules: docs/QUALITY.md section 2.

---

## 13. Content (the only source of facts)

Everything here comes from Shreya's resume (updated 2026-12-19) or what she said directly. **Do not add to it.** Anything not here is either a `[SHREYA: …]` question or left out.

### 13.1 Profile

- Shreya Setty. XR, graphics and computer vision.
- "MSc Augmented & Virtual Reality at Trinity College Dublin. I build real-time worlds, reconstruct them from pixels, and design how people move through them."
- Looking for XR, graphics and vision internships for 2027.
- Dublin, Ireland. settys@tcd.ie `[SHREYA: long-term email to use instead, docs/LEGAL.md]`
- https://github.com/shreya-setty and https://www.linkedin.com/in/shreya-setty-09710b254
- **Never publish her phone number or home address.**

### 13.2 Main projects

**Robust Few-Shot Gaussian Splatting.** Research, computer vision. **Two-person project.**
Makes few-shot Gaussian splatting (FSGS, ECCV 2024) hold up on noisy and low-light photos for mobile AR. The team reproduced FSGS on Kaggle GPUs and showed that its depth prior's error more than doubles under noise. Their pipeline adds denoising, Depth Anything V2 and test-time augmentation. Mean PSNR rose by 1.5 dB on noisy and 2.6 dB on low-light images. Python, PyTorch, OpenCV.
`[SHREYA: your part, teammate's name and permission, test scenes used, before and after images, code link]`

**Celestial Constellation Harbour.** Real-time rendering.
An interactive harbour in space where animated cranes rearrange a constellation. Per-pixel Blinn-Phong lighting with 1 directional, 15 point and 2 spot lights, rim lighting, fog, gamma correction and bloom. C++, OpenGL, GLSL, GLFW, GLM, assimp.
`[SHREYA: screen recording, screenshots, code link, model sources and licences, whether "about 2,400 lines of C++" is right before it is used anywhere]`

**TCD Shooting Gallery.** Unreal Engine 5. **Four-person team.**
A first-person game with simulated ballistics. Shreya built the indoor and outdoor ranges, the menu, the pop-up targets, and Python scripts that rebuild levels. Unreal Engine 5, Blueprints, Python.
`[SHREYA: gameplay video, screenshots, teammates' names and permission, asset licences]`

**Case study page order:** result in one sentence; the problem; team and her part; how it worked; what did not work; the result and how it was measured; what she would do next; links. Say "we" for team work and "I" only for her part. If a section has no facts yet, leave it out of the live page. Each case study ends with `Ask Me About This Project` (to the prefilled form) and `Back to the Map` (to `/?island=projects&item=<slug>`).

**Stats shown in project cards:**
- Splats: "+1.5 dB" (mean PSNR, noisy input) and "+2.6 dB" (mean PSNR, low light).
- Harbour: "18" (lights: 1 directional, 15 point, 2 spot) and "C++ / OpenGL".
- Gallery: "4" (people in the team) and "2" (ranges built by Shreya: indoor and outdoor).

### 13.3 Earlier work

- **StreamControl.** Hands-free video control using real-time hand gestures, including volume and playback speed. MediaPipe, Flask, Socket.IO. https://github.com/shreya-setty/StreamControl
- **NeuralWords.** Reads the text in images aloud and describes pictures for visually impaired people. Python, OCR, Gradio. https://github.com/shreya-setty/NeuralWords-Image-to-Speech-Converter. GitHub marks this repository as a fork, so credit the original project in the panel. `[SHREYA: what you contributed, and the original project's name and link]`

### 13.4 Work experience

| When | Role | Where | What |
|---|---|---|---|
| Aug 2025 – Jul 2026 | Software Engineer | Esyasoft Technologies | Backend and REST API integration for large-scale utility systems. C#, SQL |
| Mar – May 2025 | Frontend Development Intern | Enmaz Engineering Services | Interactive 3D assets, CAD models, and React components shaped by user testing |
| Sep 2024 – Feb 2025 | Windows Intern | London Stock Exchange Group | Windows server operations, incident resolution, virtualisation |
| Nov 2023 – Mar 2024 | Full Stack Intern | Leadics Consulting | Frontend for an in-car media system. AngularJS |

Company names appear as plain text. Never use their logos. Never add details beyond this table (confidentiality: docs/LEGAL.md section 7).

### 13.5 Education and certificates

- MSc Computer Science (Augmented and Virtual Reality), Trinity College Dublin, Sep 2026 – Aug 2027 (expected). Modules: Computer Vision, Computer Graphics, Extended Reality, Realtime Rendering, Realtime Animation, Machine Learning, Internet of Things, Adaptive Applications.
- B.E. Computer Science and Engineering, RNS Institute of Technology, 2021 – 2025.
- Certificates (titles as on the resume): AI-Powered Graphic Design: Mastering Figma & Emerging Tech; Essential UI/UX Design with Figma; User Experience Personas 101; UX/UI Design Principles Compact (Theory + Figma Exercise); Introduction to Graphic Design using Photoshop (Great Learning); Java Full Stack Developer (Infosys Springboard). `[SHREYA: confirm you want these shown, and the exact issuer names]`
- College names as plain text. No crests or logos.

### 13.6 Skills

- **Languages:** C++, Python, C#, Java, JavaScript, GLSL, SQL, HTML, CSS
- **Graphics and vision:** OpenGL, GLFW, GLM, assimp, PyTorch, OpenCV, MediaPipe, Gaussian splatting
- **Frameworks:** React, AngularJS, Flask, Gradio, REST APIs, Git
- **Engines and tools:** Unreal Engine 5 (Blueprints), Unity, Blender, Figma, Webflow, Photoshop, Canva

### 13.7 Leadership and volunteering

- Technical and Design Lead, EMPATHWAY: technical and design work, including an accessible website, for a mental health initiative.
- Volunteer Educator, Trinity Walton Club: part-time teaching of IoT, mechanical engineering and computer science.
- Founder, CYBOTRYX Robotics Club (RNSIT): founded and led a robotics club running hands-on Arduino workshops.
- Lead, AIKYA CSE Technical Club (RNSIT): planned and led technical events, workshops and seminars.
- Training and Placement Committee Member (RNSIT): coordinated between students and recruiters.

### 13.8 About Me (things she loves)

What Shreya said she loves: cycling and swimming; fiction; films, especially thrillers and mysteries; rap, pop, rock and indie, and MF DOOM; food, especially pizza, pasta and donuts; espresso from her own espresso machine; travel to Singapore, Malaysia, Dubai, Egypt and Sri Lanka, and Dublin where she lives now; collecting and building Gundam model kits; cartoons as a child; physics and anime.

**Captions for the twelve About Me pins are placeholders.** Each must be rewritten by Shreya with a real memory before launch. Show them with `[SHREYA: rewrite]` in development. Starting points:

| Pin | Placeholder caption |
|---|---|
| Espresso machine | "My own espresso machine. Fuel for every shader." |
| Pizza oven | "Someone took a slice. It was me." |
| Donut stand | "Torus count: delicious." |
| Record shop | "Rap, pop, rock and indie, on shuffle." |
| Reading nook | "Fiction, one more chapter at a time." |
| Cinema screen | "Thrillers and mysteries. I'm guessing the ending." |
| Bike | "Cycling around Dublin." |
| Pool | "Swimming clears my head." |
| Model workbench | "I collect and build model kits." |
| Newton's cradle | "Physics: the original game engine." |
| Souvenir shelf | "Singapore, Malaysia, Dubai, Egypt, Sri Lanka." |
| Georgian door | "Dublin. Home, for now." |

### 13.9 Voice

Short, warm and a bit dry. First person. Buttons say exactly what happens: `Read the Harbour Case Study`, not `Learn More`. External links and files say so: `Open Resume (PDF, 120 KB)`, `GitHub ↗`. Avoid "passionate", "innovative", "cutting-edge", "seamless", "world-class", "expert". No superlatives about herself that aren't facts.

---

## 14. Things Shreya loves that other people own

| Subject | Fine | Not fine |
|---|---|---|
| Gundam | An **original** mech model kit design (our own shapes and colours, not resembling any Gundam mobile suit), generic kit box, runners, nippers. In a panel: "I collect and build model kits." | Drawing any real Gundam design, the word "Gundam" on a box, logos, box art, official pictures |
| MF DOOM | A plain record sleeve with the handwritten words "ALL CAPS" | His mask, face, album covers, lyrics, recordings, or suggesting he endorsed this |
| Films, books, cartoons, anime | Generic props (book tower, colour bars, popcorn) and original drawings | Real characters, posters, covers, stills or logos |
| Places | Simple original stylised drawings of skylines and landmarks | Other people's photos; detailed copies of protected modern artworks |
| Companies and colleges | Their names as plain text | Logos, crests, brand colours used to suggest endorsement |
| Real headsets | An original headset | Any real product's shape, name or logo |
| Polecat Agency | The principles in section 1 | Any of their art, characters, layout, words or colours |

---

## 15. Open items and the default to use

The build never stops for these. Use the default, show a visible placeholder where a visitor would see the gap, and keep going. Placeholders are styled as a small dashed ink box with the text `[SHREYA: …]`, so they are impossible to miss in a preview. `npm run check:content` fails while any remain, which blocks launch but not the build.

| # | Open item | Default during the build | Blocks launch |
|---|---|---|---|
| 1 | Resume PDF without the phone number (`public/Shreya_Setty_Resume.pdf`; the old one was removed from the repository) | Resume buttons link to `/info/#resume`, where a placeholder box says `[SHREYA: resume PDF]`. Never generate a resume | **Yes** |
| 2 | Long-term email address | `settys@tcd.ie` everywhere an email is shown, plus one `[SHREYA: long-term email]` marker in the policies | **Yes** |
| 3 | Domain name | `https://example.invalid` in `astro.config.mjs` `site`, canonical links and sitemap, with a `[SHREYA: domain]` comment. Previews are `noindex` | **Yes** |
| 4 | Project images and videos | The panel and case study picture area shows a large drawing of the pinned element (8.1) | **Yes**, at least one real image per main project |
| 5 | Teammates' names and permission | Say "a two-person team" or "a four-person team". No names | **Yes**, if names are used |
| 6 | Each `[SHREYA: …]` in section 13 | Leave the sentence out of the live page. Keep the marker in `content.js` | **Yes** |
| 7 | The twelve About Me captions | Use the placeholder captions in 13.8, each followed by a `[SHREYA: rewrite]` marker | **Yes** |
| 8 | Contact form | No form. `/contact/` shows the email address only (section 12) | No |
| 9 | Policy dates and approval | `[date of launch]` markers | **Yes** |
| 10 | Sound | Build the toggle and sounds only if step 12 has time. Otherwise leave sound out and hide the toggle | No |
| 11 | AI training crawlers (docs/QUALITY.md section 4) | Allowed | No |
| 12 | Shreya's own sketches | Fable's drawings | No |

**What Shreya reviews:** one pull request at the end of the build (docs/BUILD-PROMPTS.md), with screenshots of every island and every page. Nothing merges or deploys without her yes.

---

## 16. Finished means

**Look**
- [ ] Side by side with `docs/style-sample.html`, every element clearly belongs to the same set, and is more detailed than the sample
- [ ] Each island has 25 to 40 elements and no bare patch larger than a house
- [ ] Every island has its landmark, its pins and its moves from section 6
- [ ] The sea has everything in section 7
- [ ] Side by side with polecat.agency, it is obviously inspired by the principle but shares no artwork, wording, colour or layout
- [ ] No gradients, glows, blur, stock art, generated art, emoji, logos
- [ ] One filled button per screen

**Craft**
- [ ] Section 18.7 passes on every page and every island

**Behaviour**
- [ ] Loader with real progress, headset, reveal, world, island, panel and take-it-off all work and can be interrupted
- [ ] Pan, zoom, pinch, inertia, bounds, fly-to and parallax feel smooth at the frame rates in 11.8
- [ ] Every island, pin and control works with mouse, touch and keyboard
- [ ] Every fact can be read with JavaScript off and with motion reduced
- [ ] Deep links and Back/Forward work
- [ ] Search finds the typo examples in 8.5
- [ ] Nothing is stored on the device (docs/LEGAL.md test 4.3)
- [ ] Resume, email and Quick Version are one click from every screen
- [ ] Budgets in 11.8 are met, with measured numbers written in the pull request

**Truth and safety** (the first item is for launch, not for the end of the build)
- [ ] No `[SHREYA:` left in the built site (`npm run check:content`)
- [ ] Every number and claim is in section 13
- [ ] Everything in docs/LEGAL.md and docs/QUALITY.md is ticked with evidence
- [ ] Three people have tried it without help, and what they struggled with is fixed

---

## 17. What was removed from earlier versions, and why
18. Craft rules

| Removed | Why |
|---|---|
| The "Dot World" idea: everything built from Gaussian-splat dots, WebGL, three.js, scroll-driven camera, Lenis | Shreya asked to leave the dot theme |
| Collecting 12 mech parts, achievements list, localStorage progress | Came with the earlier ideas. Removing storage also removes any need for a cookie banner |
| Splat captures with Spark (`@sparkjsdev/spark`) | No WebGL in this design |
| igloo.inc as a reference | The reference is now Polecat only |
| `Portfolio.clan` | It described the Dot World plan and would mislead. This file replaces it |

What carries over: the content in section 13, the legal and quality work (updated), the Cloudflare hosting plan and contact form, and both Claude skills.

---

## 18. Craft rules

General interface rules that apply on top of everything above. When one of these conflicts with an earlier section, the earlier section wins.

### 18.1 Ban list: what makes a site look machine-made

Check every screen against this list. Any match is a bug.

**Colour and surface**
1. Gradients of any kind. Our sea is one flat colour with a dot pattern.
2. Neon glow, halos, glowing borders. Use the flat ink shadow from 5.5.
3. Glass cards with blur. Panels are solid paper.
4. Gradient text. Text is ink.
5. Blurry colour blobs in the background.

**Type**
6. Inter or the system font for everything. Use the two fonts in 5.2.
7. A huge vague headline ("Crafting digital experiences"). Use the specific loader sentence and specific page headings.

**Layout**
8. A centred hero with two buttons and a mockup.
9. A "New" pill or sparkle above headings.
10. Three identical icon cards in a row. Bento grids.
11. "01 / 02 / 03" step numbers.
12. Counters ("10k+ lines of code", "5+ years"). The only numbers are the measured ones in 13.2.
13. A four-column footer of links. Use the single-row footer in section 3.
14. Every plain-page section with the same height and padding. Vary on purpose.

**Pictures and components**
15. Emoji, stock icon sets, sparkle icons.
16. Faceless blob people, AI illustrations, stock photos. People follow 5.3 rule 8.
17. Testimonial carousels, fake avatars, star ratings.
18. Shimmer or light-sweep buttons, glowing cursors, custom cursors.

**Motion**
19. Fade-up on every element. Each element type has its own move (section 6).
20. Particles, floating 3D shapes, shader backgrounds.
21. Scroll hijacking on plain pages. The map is the only place where the wheel zooms.
22. Endless marquees and carousels.

**Words**
23. Vague uplift ("Unlock your potential", "passionate about pixels").
24. Long dashes and lists of three adjectives.
25. "Get Started", "Learn More", "Submit". Say what happens.
26. Lorem ipsum or placeholder text that could ship. Placeholders are only the `[SHREYA: …]` boxes from section 15.

### 18.2 Every control has every state

Normal, hover, keyboard focus, pressed, disabled (only where truly needed), loading, error, success. Lists and search results also need an empty state. Hover, focus and pressed have **more** contrast than normal, never less.

| Control | Normal | Hover | Pressed | Loading |
|---|---|---|---|---|
| Filled button | `--lamp` fill, `--ink` text, min 44 px tall (48 px on phones), 3 px flat `--shadow` below | `--lamp-hover`, lifts 2 px, shadow 5 px | Down 1 px, shadow 1 px, scale 0.97 | Keeps its width, words change ("Sending…") |
| Outline pill | `--night-2` fill, 2.5 px `--line` border | Fill `--night-3` | Down 1 px | Same as filled |
| Label pill | 5.5 | Lifts 2 px | Down 1 px | n/a |
| Pin | 5.5 | Scales to 1.1, 150 ms | Scale 0.95 | n/a |
| Text link | Ink, underlined | Underline `--sea`, arrow moves 4 px right | n/a | n/a |

Feedback changes more than colour: shape, position, icon or words too.

### 18.3 Motion details

| Token | Value | Use |
|---|---|---|
| `--ease` | `cubic-bezier(.22, .61, .36, 1)` | CSS transitions (GSAP uses the eases in 9.1) |
| `--d-press` | 100 ms | Button press |
| `--d-quick` | 200 ms | Hover, focus |
| `--d-settle` | 300 ms | Panels, menus |
| `--d-exit` | 170 ms | Anything leaving. Exits are faster than entrances |

- Nobody waits for an animation. Any input interrupts it.
- Nothing bounces more than once.
- Try CSS first, then GSAP.
- Listen for changes to `prefers-reduced-motion` while the page is open, not only on load.
- Never use `Math.random()` for anything visible. Idle-animation offsets, pop-up target timings and small placement jitter come from a seeded function of the element id, so every visit and every server render looks the same:

```js
export function seeded(id, salt = 0) {
  let h = 2166136261 ^ salt;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return ((h >>> 0) % 10000) / 9999; // 0 to 1
}
```

  For repeated random events (targets popping up), seed a small generator (mulberry32) with this value.

### 18.4 Type details

- Self-host fonts as WOFF2, subset to the characters used. `font-display: swap`. Fallbacks have `size-adjust` set so text does not jump when the real font arrives.
- Uppercase text (loader, `MENU`, page H1s) is typed in normal case in the HTML and uppercased with `text-transform`, so screen readers do not spell it out.
- Left-align reading text. Centre only short text of 3 lines or fewer.
- Hierarchy comes from size first, then weight, then colour.
- `font-variant-numeric: tabular-nums` on the loader percentage and the form character count.
- Input text is at least 16 px, so iPhones do not zoom in.

### 18.5 Layout details

- 8 px spacing grid (4 px for small type adjustments). Steps: 8, 16, 24, 32, 48, 64, 96, 120.
- Plain pages: content width 1,080 px, reading width 65 characters, form width 640 px, side margins 24 px (16 px below 360 px).
- Design phone first, then widen. Test at 320, 375, 768, 1024, 1440 and 1920 px, portrait and landscape, and at a height of 600 px.
- Main actions sit where the thumb is: the lower half of the screen on phones (Fitts's law). Few choices at once (Hick's law): the menu has 8 islands and at most 6 page links.
- Corners: pills fully rounded, panels 18 px, picture areas and fields 10–12 px. A corner inside another is never rounder than the one around it.

| Layer | `z-index` |
|---|---|
| World (sea, islands, sky) | 0–9 |
| Labels and pins | 10 |
| Corner controls and phone bar | 20 |
| Panel | 30 |
| Hint and reward pills | 35 |
| Menu dialog | 50 |
| Headset screen | 80 |
| Loader | 90 |
| Skip link | 100 |

### 18.6 Forms, loading and feedback

- Never grey out `Send Message`. Let people send, then move focus to the first problem.
- Correct `type`, `name`, `autocomplete` and `inputmode`. Never block pasting. Trim spaces at the ends.
- Enter sends from single-line fields. In the message box it makes a new line.
- Warn before leaving `/contact/` with an unsent message (`beforeunload`, only when the message box has text).
- Wait 200 ms before showing a loading state, then keep it at least 400 ms, so it never flickers.
- Every action gets a visible response within 100 ms.
- Every failure says what to do next.

| Place | Words |
|---|---|
| Email empty | "Add your email so Shreya can reply." |
| Bad email | "Add an @ and a domain, like name@example.com." |
| Message too short | "Add a few more words (at least 10 characters)." |
| Message too long | "That's a bit long. Please keep it under 2,000 characters." |
| Consent missing | "Tick this box so Shreya can reply to you." |
| Too many tries | "That's a few tries in a row. Please wait a minute and try again." |
| Offline | "You're offline. The map still works, and you can email settys@tcd.ie." |
| Copied (email copy button) | "Copied." |

### 18.7 Release checks for every screen

- [ ] **Cover the name:** with "Shreya Setty" hidden, the site could still only be hers (headset, her islands, her facts).
- [ ] **Ban list (18.1):** no matches.
- [ ] **States (18.2):** every control shows all its states.
- [ ] **Five questions:** Is there one clear main action? Do destructive or leaving actions look and read differently? Do empty states say what to do next? Are errors specific and fixable? Does the phone version keep the same order of choices?
- [ ] **Sizes (18.5)**, 200% text, a real iPhone and Android phone. Nothing covers text.
- [ ] **Privacy:** the Network panel shows requests to this site only; storage is empty (docs/LEGAL.md 4.3).

**Prompt for reviewing a screen with Claude:**

> Restate the visitor's goal on this screen and list your assumptions. Then return: (1) the hierarchy and the one primary action, (2) states for default, hover, focus, disabled, loading, empty and error, (3) every piece of text with its character limit, (4) accessibility checks, (5) open questions ranked by risk. Mark anything unsupported as ASSUMPTION. Compare with DESIGN.md and quote the rule for each problem.

### 18.8 Edge cases to test

- A deep link (`/?island=about&item=espresso`) opened on a phone, and during a slow load.
- `Skip Intro` pressed at 3% loading.
- Back button after opening a panel, after flying between three islands, and after the menu.
- Tab hidden for 5 minutes in the middle of a fly-to, then shown again.
- Window resized from 1440 px to 375 px with a panel open.
- Pinch-zooming the whole page on a phone (browser zoom) while the map is open.
- Search with an empty string, 200 characters, accents ("café") and right-to-left text pasted in.
- JavaScript blocked; fonts blocked; one island SVG returning 404.
- Keyboard only from the loader to a case study and back to the same pin.

