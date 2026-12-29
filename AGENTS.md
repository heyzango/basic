# AGENTS.md — BASICSHAPES website

Rules for Codex (and any coding agent) working in this repo. Read this before every task.
For project status, decisions and next steps, read **HANDOFF.md**.

## What this is
The basicshapes.co website: a static Astro site deployed on Cloudflare Workers (static assets). Hosting and staging: **HOSTING.md**.
Design language — **the BASICSHAPES style**: Swiss 12-column grid, monochrome (ink #151618 on paper #F5F5F3), Montserrat, lots of space.

## Where things live
| To change… | Edit |
|---|---|
| A case study (text, metrics, images, order, featured on Home) | `src/content/work/<slug>.md` |
| A service (Brand, Websites, Products) | `src/content/services/*.md` |
| Contact details, nav, hero copy, showreel, stack | `src/data/site.json` |
| Principles, four stages, ways in | `src/data/approach.json` |
| Team, clients, results, testimonial, careers | `src/data/studio.json` |
| Interactive shape images | `src/lib/visuals.ts` (variant name = `visual:` in content) |
| Colours, spacing, type, motion, breakpoints | `src/styles/global.css` (tokens at the top) |
| Page layouts | `src/pages/**` · shared parts in `src/components/` · shell in `src/layouts/Base.astro` |
| Contact form handling | `worker/index.ts` (runs only for `/api/*`; config in `wrangler.jsonc`) |
| Old URL redirects | `public/_redirects` |

The content schema is enforced in `src/content.config.ts` — a case study with a missing or wrong field fails the build. Keep it that way.

## House rules
1. **Never invent facts.** No made-up metrics, clients, quotes, dates or team members. Unknown values stay as `[ Placeholder ]` in square brackets and get listed in your summary.
2. **Content goes in content files**, not hard-coded in pages.
3. **Design tokens only.** Use the CSS variables and existing classes; don't add new colours, fonts or one-off font sizes.
4. **Grid discipline.** Labels in columns 1–3, content from column 4; 16px gutters; sections start with a small numbered label + one large statement.
5. **Monochrome.** No gradients, shadows, emoji or accent colours.
6. **Images:** put files in `public/media/` (project images in `public/media/work/<slug>/`), prefer `.webp`/`.avif` ≤ 300 KB; video ≤ 3 MB, silent, H.264, `muted loop playsinline`. Always write real `alt` text.
7. **Accessibility:** real `<a>`/`<button>`/`<label>`, visible focus, 4.5:1 text contrast, respect `prefers-reduced-motion`.
8. **Copy voice:** short, plain, confident. Sentence case. No exclamation marks, no buzzwords.
9. **Every change must pass `npm run build`** before you finish. Run it.
10. **Branch → staging → main.** Branch from `staging`, open the PR into `staging` (reviewed at staging.basicshapes.co), then open `staging` → `main` to go live. Never push straight to `main` unless asked.

## Common tasks
- **Add a case study:** copy `src/content/work/aes.md` → `src/content/work/<slug>.md`, fill the fields, set `order`, add images to `public/media/`, run the build.
- **Feature on Home:** set `featured: true` (Home shows the first 4 by `order`).
- **Add a film preview to a case:** put a silent 10–20 s loop (≤ 3 MB, H.264) and a poster in `public/media/work/<slug>/`, then set `video`, `poster` and `videoCaption` in the case file. It plays on the case's card and as the case hero (full-width if the case has fewer than two `stills`).
- **Hero "baby." particles:** markup in `src/components/BabyParticles.astro`, dot data in `src/data/baby-particles.json` (traced from Montserrat Medium at the hero's tracking). If the headline font, weight or tracking changes, the dots must be re-traced.
- **Swap the hero showreel:** run `scripts/encode-hero.sh <master.mp4> <name>` (vertical 9:16 master, 1080×1920 or larger). It writes three files to `public/media/hero/`: AV1 1080 (Chrome, Firefox, Android, newer Apple devices), H.264 720 (phones without AV1) and H.264 1080 (fallback), plus a poster. Point `showreel.sources` and `showreel.poster` in `site.json` at the new files and update `showreel.caption`. Use **new file names** for every swap: `/media/*` is cached as immutable. The hero film is the one exception to the 3 MB video rule; keep the AV1 file under ~8 MB.
- **Add a team member:** add an entry to `team` in `studio.json` and the photo to `public/media/team/`.

## Commands
```bash
npm install        # once
npm run dev        # local preview at http://localhost:4321
npm run build      # must pass before every PR
npx wrangler dev --env ""   # after a build: test the Worker + contact form locally
```
