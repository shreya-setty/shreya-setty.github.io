# Rules for this repository

This is Shreya Setty's portfolio, "Headset World": a loader reveals a cartoon VR headset, and putting it on zooms into a sea of small islands, one per category of her work and life.

## If the user types `BUILD`

Follow `docs/BUILD-PROMPTS.md` from the first unfinished step to the end, without stopping to ask. Progress is kept in `docs/BUILD-LOG.md`; if it exists, continue from it. Missing facts use the defaults in `DESIGN.md` section 15 and never stop the build. Work on the `build` branch and finish with one pull request into `main`. `BUILD step N` runs one step; `BUILD status` summarises the log.

## Before any work

Read `DESIGN.md` in full, and `docs/BUILD-PROMPTS.md`. For visual work, also open `docs/style-sample.html`.

If files disagree: `docs/LEGAL.md`, then `docs/QUALITY.md`, `DESIGN.md`, `docs/BUILD-PROMPTS.md`.

## Always
- Work on a branch (`build` during BUILD). Never push to `main`, merge, force-push or deploy.
- Take facts and wording only from `DESIGN.md` section 13. If something is missing, use the section 15 default and a visible `[SHREYA: …]` placeholder, and note it in `docs/BUILD-LOG.md`.
- Draw in the style of DESIGN.md section 5: the dark, mellow dusk palette (never bright, neon or pure white), flat token colours, ink outlines in world units, one darker side shade, lit `--lamp` windows, three-quarter map view, crowded but clustered.
- Follow the craft rules in DESIGN.md section 18, including the ban list.
- Put real text in the HTML. Build keyboard, touch, phone, no-JavaScript and reduced-motion versions together with the feature, not afterwards.
- Check current documentation before using an Astro, GSAP or Cloudflare setting.
- Look at your work: take screenshots at 375, 768 and 1440 px, compare them with the style sample, and fix what is weak before calling a step done.
- Run the build and tests before finishing a step. Record what you ran, what failed, and what you could not check.

## Never
- Invent numbers, reviews, quotes, memories, project details or captions about real events.
- Show PSNR values that change with the slider. Only +1.5 dB and +2.6 dB were measured.
- Use AI image generators, stock packs, icon sets, emoji, or other people's characters, logos, album art or lyrics.
- Copy artwork, layout, colours or words from polecat.agency, or save its screenshots in this repository.
- Draw a real headset product, a real Gundam design or a real college building.
- Add analytics, outside fonts, embeds, CDNs, WebGL, or any dependency not listed in DESIGN.md 11.1 or docs/BUILD-PROMPTS.md.
- Store anything in the browser: no cookies, localStorage, sessionStorage or IndexedDB.
- Publish the phone number or a home address.
- Use `Math.random()` for anything visible (DESIGN.md 18.3).

## Skills
- `web-design-guidelines`: run on every page before it is finished.
- `security-audit` (Cloudflare): diff review after changing the form, Worker, URL handling, search or headers. Anything larger needs a person's yes after seeing the plan and cost. See `docs/QUALITY.md` section 3.
