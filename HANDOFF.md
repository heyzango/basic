# HANDOFF — basicshapes.co redesign

Read this first. It tells any person or agent where the project stands and what to do next.
Rules for editing code live in **AGENTS.md**. Setup and deploy commands live in **README.md**.

_Last updated: 4 December 2026_

---

## 1. What this is

The new website for **BASICSHAPES™** (India | USA), a studio that **designs and builds** brands, websites and digital products.
It replaces the current Readymag site at basicshapes.co.

| | |
|---|---|
| **Code** | https://github.com/heyzango/basic (branch `main`) |
| **Design canvas** | https://claude.ai/artifact/JbFCpC2uySYuKTpFXHJwr9 (all pages + phone/tablet previews) |
| **Stack** | Astro 7, static output · Montserrat (self-hosted) · no database |
| **Hosting** | Cloudflare Workers (static assets), free plan — Workers `basicshapes` (main) and `basicshapes-staging` (staging) |
| **Domain** | basicshapes.co — registered at **GoDaddy** |
| **Content editing** | Markdown/JSON in this repo, edited through Codex (see AGENTS.md) |

## 2. Status

| Area | State |
|---|---|
| Design (desktop, tablet, phone) | ✅ Done and approved on the canvas |
| Code — all 13 pages | ✅ Built, `npm run build` passes |
| Pushed to GitHub | ✅ `main` |
| Live site on Cloudflare (Worker `basicshapes`) | ✅ basicshapes.co is live |
| Staging (`staging` branch → Worker `basicshapes-staging` → staging.basicshapes.co) | ⏳ Code ready; create the Worker, domain and Access — HOSTING.md §B |
| Domain moved to Cloudflare DNS | ✅ Done (DNSSEC still to re-enable) |
| Real content (images, team, metrics…) | ⏳ Placeholders — see section 6 |
| Contact form delivery | ⏳ Handler exists, destination not set |

## 3. Decisions already made (don't reopen without the owner)

- **Look — the BASICSHAPES style:** Swiss 12-column grid, monochrome (ink `#151618` on paper `#F5F5F3`), Montserrat, lots of space. It replaces the old branding (no orange, no serif).
- **Logo:** plain text `BASICSHAPES™` + `India | USA`.
- **Headline:** "Designed fast. Delivered faster, baby." — plain Swiss type, no outline lettering.
- **Hero:** "Split stack" — headline left, tall vertical showreel right (Royal Enfield Ice Hockey League film).
- **Home sections:** Hero → 02 Selected work → 03 What we do → 04 Results → 05 Studio → 06 Start here. "How we work" and "Who we work with" were removed from Home on purpose (they live on `/approach/`).
- **Menu:** "What We Do" is a plain link — no mega-menu.
- **Images:** generative, pointer-reactive shape compositions stand in where no real project image exists. Never use AI-generated "fake screenshots" of client work.
- **Motion:** page fade-in, section rise on scroll, smooth scrolling; all off when the visitor prefers reduced motion.

## 4. Map of the repo

```
src/content/work/*.md        case studies (AES, iFOREST, Fragmatic, Royal Enfield, Archies Nose)
src/content/services/*.md    Brand, Websites, Products
src/data/site.json           contact, nav, hero copy, showreel, stack
src/data/approach.json       principles, four stages, ways in
src/data/studio.json         team, clients, results, testimonial, careers
src/lib/visuals.ts           interactive shape images (one variant per project/service)
src/styles/global.css        all design tokens, grid, motion, breakpoints
src/pages/                   page templates · src/components/ shared parts
worker/index.ts              contact form handler (Worker; runs only for /api/*)
wrangler.jsonc               Cloudflare Workers config (production + staging env)
public/media/                showreel video · public/media/work/<slug>/ project images
public/_redirects            old Readymag URLs → new pages
```

## 5. Next steps, in order
Full clicks for every step, plus staging: **HOSTING.md**.

**A–C. Deploy, DNS, domain** — ✅ done. basicshapes.co is live on Worker `basicshapes`.

**Staging** — create Worker `basicshapes-staging` from this repo (branch `staging`, deploy command `npx wrangler deploy --env staging`), add `staging.basicshapes.co`, protect it with Access. HOSTING.md §B.

**D. Switch off Readymag** — confirm the new site and old-URL redirects (`/aes/`, `/progress/`, `/about/`…), remove the domain from Readymag, delete leftover Readymag DNS records, cancel Readymag. Re-enable DNSSEC from Cloudflare (add its DS record in GoDaddy).

**E. Before announcing** — set the Secret `CONTACT_WEBHOOK_URL` on each Worker (Settings → Variables and Secrets), add Cloudflare Turnstile to the form, turn on Web Analytics, fill the placeholders below.

## 6. Placeholders to fill (search the repo for `[`)

- Real images for AES, iFOREST, Fragmatic (gallery slots)
- AES metric labels for –54%, +60%, +64% (only "+49% pages per session" is confirmed)
- Fragmatic outcome · Royal Enfield and Archies Nose case text and practice
- Team names, roles, portraits · open roles
- Reply-time promise · tech stack line
- Project lines for Canon, BXL Digital, Gotomamma, Project Sneh

**Copy written for the redesign and still awaiting the owner's sign-off:** service descriptions, principles, four-stage descriptions, "You get" lines, careers headline, contact intro.

## 7. Facts and sources

- Case-study text, client names, the +49% figure and "17+ sites" come from the current basicshapes.co.
- AES was delivered in partnership with **OpenSense Labs** — keep that credit.
- Showreel and stills are from the studio's own Royal Enfield Ice Hockey League footage.
- The AES preview is the 9-second web cut of the AES brand film supplied by the studio (silent, re-encoded); the full film is not in the repo.
- The iFOREST preview is the 5-second office loop supplied by the studio (audio removed).
- Booking link: https://cal.com/basicshapes/30min · Studio: DLF Forum, DLF Cybercity, Phase III, Gurugram · USA: Seattle · Email: someone@basicshapes.co.

## 8. How to pick this up as an agent

1. Read AGENTS.md, then this file.
2. `npm install && npm run dev` → http://localhost:4321
3. Branch from `staging`, run `npm run build`, open a PR into `staging`; after review on staging.basicshapes.co, open `staging` → `main` to go live.
4. Never invent facts — leave `[ Placeholder ]` and list it in your PR description.
5. When you finish a step in section 5, tick it in section 2 and update the date at the top.
