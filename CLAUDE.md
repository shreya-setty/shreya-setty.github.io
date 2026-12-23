# Rules for this repository

This is Shreya Setty's portfolio, "Headset World": a loader reveals a cartoon VR headset, and putting it on zooms into a sea of small islands, one per category of her work and life. Before any work, read `DESIGN.md`, and the step you were asked for in `docs/BUILD-PROMPTS.md`. For visual work, also open `docs/style-sample.html`.

If files disagree: `docs/LEGAL.md`, then `docs/QUALITY.md`, `DESIGN.md`, `docs/BUILD-PROMPTS.md`.

## Always
- Do only the step you were asked for, on its own branch. Never push to `main` or deploy unless told to.
- Take facts and wording only from `DESIGN.md` section 13. If something is missing, write `[SHREYA: what is needed]` and mention it in your summary.
- Draw in the style of DESIGN.md section 5: flat token colours, ink outlines in world units, one darker side shade, three-quarter map view, crowded but clustered.
- Put real text in the HTML. Build keyboard, touch, phone, no-JavaScript and reduced-motion versions together with the feature, not afterwards.
- Check current documentation before using an Astro, GSAP or Cloudflare setting.
- Look at your work: take screenshots at 375, 768 and 1440 px, compare them with the style sample, and fix what is weak before saying it is done.
- Run the build and tests before finishing. Report what you ran, what failed, and what you could not check.

## Never
- Invent numbers, reviews, quotes, memories, project details or captions about real events.
- Show PSNR values that change with the slider. Only +1.5 dB and +2.6 dB were measured.
- Use AI image generators, stock packs, icon sets, emoji, or other people's characters, logos, album art or lyrics.
- Copy artwork, layout, colours or words from polecat.agency, or save its screenshots in this repository.
- Draw a real headset product, a real Gundam design or a real college building.
- Add analytics, outside fonts, embeds, CDNs, WebGL, or any new dependency without asking.
- Store anything in the browser: no cookies, localStorage, sessionStorage or IndexedDB.
- Publish the phone number or a home address.
- Use gradients, glows, blur, glass cards, neon, or the same animation on everything.

## Skills
- `web-design-guidelines`: run on every page before it is finished.
- `security-audit` (Cloudflare): diff review after changing the form, Worker, URL handling, search or headers. Show the plan and cost before anything larger. See `docs/QUALITY.md` section 3.
