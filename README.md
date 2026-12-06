# basicshapes.co

Website for **BASICSHAPES™** — brand, websites and digital products, designed and engineered by one team. India | USA.

Designed in **the BASICSHAPES style**: Swiss 12-column grid, monochrome, Montserrat, lots of space.

Built with [Astro](https://astro.build) (static output) and deployed on **Cloudflare Workers** (static assets). Content lives in this repo as Markdown and JSON, so the whole site can be managed from Codex. See **AGENTS.md** for the rules agents follow and **HANDOFF.md** for status, decisions and next steps.

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```
Requires Node 22+.

## Pages
`/` · `/work/` · `/work/<slug>/` (AES, iFOREST, Fragmatic, Royal Enfield, Archies Nose) · `/services/` · `/approach/` · `/studio/` · `/contact/` (+ `/contact/thanks/`) · `404`

## Deploy (Cloudflare Workers, free)
Full step-by-step for **production and staging**: see **HOSTING.md**.

- Push to `main` → Worker `basicshapes` → www.basicshapes.co (live).
- Push to `staging` → Worker `basicshapes-staging` (`npx wrangler deploy --env staging`) → staging.basicshapes.co (team only).
- Config: `wrangler.jsonc`. Pages are served from `dist/`; `worker/index.ts` handles only `/api/*` (the contact form). Set the Secret `CONTACT_WEBHOOK_URL` on each Worker, and add Cloudflare Turnstile before launch.
- `public/_redirects` maps the old Readymag URLs (`/aes/`, `/iforest/`, `/progress/`, `/about/`…) to the new pages; `public/_headers` sets caching and noindex on staging.

Test the Worker locally: `npm run build && npx wrangler dev --env ""`.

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
