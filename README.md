# basicshapes.co

Website for **BASICSHAPES™** — brand, websites and digital products, designed and engineered by one team. India | USA.

Designed in **the BASICSHAPES style**: Swiss 12-column grid, monochrome, Montserrat, lots of space.

Built with [Astro](https://astro.build) (static output) and deployed on **Cloudflare Pages**. Content lives in this repo as Markdown and JSON, so the whole site can be managed from Codex. See **AGENTS.md** for the rules agents follow and **HANDOFF.md** for status, decisions and next steps.

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```
Requires Node 22+.

## Pages
`/` · `/work/` · `/work/<slug>/` (AES, iFOREST, Fragmatic, Royal Enfield, Archies Nose) · `/services/` · `/approach/` · `/studio/` · `/contact/` (+ `/contact/thanks/`) · `404`

## Deploy (Cloudflare Pages, free)
Full step-by-step for **production and staging**: see **HOSTING.md**.

1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect this GitHub repo.
2. Build command `npm run build` · output directory `dist` · env var `NODE_VERSION=22`.
3. Add the custom domain `www.basicshapes.co` (move DNS to Cloudflare first).
4. `functions/api/contact.ts` deploys automatically as the form handler. Set `CONTACT_WEBHOOK_URL` (Settings → Variables) to where briefs should go, and add Cloudflare Turnstile before launch.
5. `public/_redirects` maps the old Readymag URLs (`/aes/`, `/iforest/`, `/progress/`, `/about/`…) to the new pages.

Every PR gets its own preview URL; merging to `main` publishes.

## Media
Video and images live in `public/media/`. If the library grows past a few hundred MB, move it to Cloudflare R2 and change the paths in the content files.

## Before launch — placeholders to fill
Search the repo for `[` to find them all:
- Case images for AES, iFOREST, Fragmatic (gallery placeholders)
- AES metric labels (3), Fragmatic outcome, Royal Enfield and Archies Nose case text
- Team names, roles and portraits · open roles
- Contact email, USA city, reply time · tech stack line · client testimonial
- Form delivery (`CONTACT_WEBHOOK_URL`) and Turnstile

## Credits
Showreel and stills: Royal Enfield Ice Hockey League.
