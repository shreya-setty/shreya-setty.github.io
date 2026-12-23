# Shreya Setty: portfolio

The portfolio of Shreya Setty, MSc Augmented and Virtual Reality at Trinity College Dublin. A loader reveals a cartoon VR headset. Put it on, and the lenses open into a busy sea of hand-drawn islands: Projects, Work Experience, Earlier Work, Education, Skills, Leadership, About Me and Contact. Zoom in, explore, and click the pins for the real details.

**Status:** designed, not built yet. The code in `src/` is the old site and will be replaced in build step 1. It is saved under the Git tag `old-site`.

## Building it? Start here

Open this folder in Claude Code, choose Fable, and type `BUILD`. Claude follows [docs/BUILD-PROMPTS.md](docs/BUILD-PROMPTS.md) step by step on the `build` branch, keeps its progress in `docs/BUILD-LOG.md`, and ends with one pull request for Shreya to review. If a session stops, type `BUILD` again to continue.

Before starting: Node 22 LTS, Git with your own name and email, and `npx playwright install chromium` once.

To see the look first, open [docs/style-sample.html](docs/style-sample.html) in a browser. [DESIGN.md](DESIGN.md) decides everything about the look, content and behaviour. [docs/LEGAL.md](docs/LEGAL.md) and [docs/QUALITY.md](docs/QUALITY.md) hold the legal text and the launch checks.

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
