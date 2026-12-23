# Shreya Setty: portfolio

The portfolio of Shreya Setty, MSc Augmented and Virtual Reality at Trinity College Dublin. A loader reveals a cartoon VR headset. Put it on, and the lenses open into a busy sea of hand-drawn islands: Projects, Work Experience, Earlier Work, Education, Skills, Leadership, About Me and Contact. Zoom in, explore, and click the pins for the real details.

**Status:** designed, not built yet. The code in `src/` is the old site and will be replaced in build step 1. It is saved under the Git tag `old-site`.

## Building it? Start here

1. Open [docs/style-sample.html](docs/style-sample.html) in a browser. That is the art style.
2. Read [DESIGN.md](DESIGN.md). It decides everything about the look, content and behaviour.
3. Follow [docs/BUILD-PROMPTS.md](docs/BUILD-PROMPTS.md): a planning step and 15 build steps, with a prompt for Claude Fable in each.
4. Use [docs/LEGAL.md](docs/LEGAL.md) and [docs/QUALITY.md](docs/QUALITY.md) when the steps send you there, and before launch.

| Also here | What it is |
|---|---|
| `CLAUDE.md` | Rules Claude reads automatically |
| `.claude/skills/web-design-guidelines/` | Interface review skill |
| `.claude/skills/security-audit/` | Cloudflare's security audit skill (MIT), see docs/QUALITY.md section 3 |

**Keep this repository private.** The resume PDF is not in the repository. Shreya will add a version without her phone number as `public/Shreya_Setty_Resume.pdf` before launch (DESIGN.md section 15). Never commit a resume that shows a phone number or home address.

## Run the old site (until step 1)

```
npm install
npm run dev
```

It opens at http://localhost:5173.
