# basicshapes.co — Non-disruptive SEO & AIO audit

Branch `seo/aio-optimisation` · base `staging` @ 856ac5e · audited 12 Dec 2026
Scope: technical SEO, AI search readiness (AIO/GEO/AEO), semantic HTML, performance, analytics, QA.
Rule followed throughout: no change to design, content, routes, navigation or interactions; no hidden or crawler-only content; no new runtime dependencies; nothing deployed to production.

---

## 1. Summary

| | Before | After |
|---|---|---|
| sitemap.xml | 404 on the live site | Generated from content, 11 URLs |
| robots.txt | `Allow: /` only, no sitemap, no AI policy | Sitemap + separate groups for AI search and AI training crawlers |
| Structured data | None | Organization, WebSite, WebPage types, BreadcrumbList, Service, Person, CreativeWork, ItemList |
| Social metadata | 3 OG tags, portrait 540×960 image | Full OG + Twitter set, 1200×630 share card |
| Utility pages | 404 and form "thank you" indexable | `noindex, follow` |
| Home — Lighthouse performance (median of 5, mobile) | 89 | 97 |
| Home — Total Blocking Time | 352 ms | 99 ms |
| Home — main-thread work | 4.5 s | 2.0 s |
| Visual regression | — | 39/39 screenshots identical (desktop, tablet, phone × 13 pages) |

No P0 (site-breaking or de-indexing) issue was found. Two items need a dashboard change that code cannot make (apex redirect, AI bot settings): see §10.

---

## 2. Method and evidence

- **Framework:** Astro 7 static output (`build.format: directory`), served by Cloudflare Workers static assets; `worker/index.ts` runs only for `/api/*`. All content is in the server-rendered HTML (no client rendering), so crawlers see everything without executing JS.
- **Live checks** (12 Dec 2026): `www.basicshapes.co/robots.txt` = 2 lines (`User-agent: *`, `Allow: /`); `/sitemap.xml` = 404; `https://basicshapes.co/studio` serves the page (200) instead of redirecting to `www`.
- **Local checks:** every page in the build parsed for title, description, canonical, robots, headings, images, JSON-LD; routes, redirects, headers and the contact form tested on `wrangler dev`.
- **Performance:** Lighthouse 13.8, mobile preset, simulated throttling, served locally with gzip. 5 runs per page, medians reported. Local serving has no CDN cache, so absolute numbers differ from production; before/after use identical conditions.
- **Visual regression:** Playwright + Chrome, reduced-motion, videos at frame 0, lazy images forced and decoded; full-page screenshots at 1440, 834 and 390 px; pixel-exact diff.

---

## 3. Technical SEO audit (Agent 01)

| Check | Finding | Result |
|---|---|---|
| Rendering | Static HTML, one `<h1>` per page, content present without JS | ✅ no change needed |
| HTTP status | Pages 200; unknown URLs 404 with the 404 page | ✅ |
| Canonicals | Self-referencing, `https://www.basicshapes.co/…/` on every page; the 404 page pointed its canonical at `/404/` | Fixed: no canonical + `noindex` on 404 and `/contact/thanks/` |
| sitemap.xml | Missing (404) | Fixed: `src/pages/sitemap.xml.ts`, built from the content collections, excludes noindex pages |
| robots.txt | No `Sitemap:` line | Fixed |
| Trailing slash | `/studio` → `/studio/` was a **307** (temporary, platform default) | Fixed: explicit **301**s in `public/_redirects` |
| Old Readymag URLs | `/aes`, `/progress`, `/about`, `/1`… → 301 to new pages | ✅ verified |
| Duplicate hosts | `basicshapes.co` (apex) serves 200; `*.workers.dev` hosts serve the site | workers.dev: `X-Robots-Tag: noindex` added. Apex: needs a Redirect Rule (dashboard, §10) |
| Staging | `staging.basicshapes.co` sends `X-Robots-Tag: noindex` and is behind Access | ✅ |

## 4. AIO / GEO readiness (Agent 02)

- **Crawler access.** The site is static HTML with no bot challenge in the code. `robots.txt` now separates:
  1. all crawlers (Googlebot and Bingbot also power Google AI Overviews and Copilot);
  2. AI search and answer crawlers — `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User` — allowed;
  3. AI training crawlers — `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `meta-externalagent` — **allowed for now; owner decision.** Changing one line in that group opts out of training without affecting search visibility.
  User-initiated fetchers (e.g. `ChatGPT-User`) may not follow robots.txt; that is the operators' stated policy, not something this file can enforce.
- **Cloudflare edge settings can override robots.txt.** Zones onboarded after 15 Sept 2026 may block "Training" and "Agent" bot categories by default on pages with ads (this site has none). Check **AI Crawl Control** and **Security → Bots** (§10).
- **Machine-readable identity.** One `Organization` node on every page: name, logo, share image, description, slogan, email, both studio addresses (Gurugram; Seattle), `knowsAbout` from the services' design/build lists. `WebSite` node references it. No `sameAs` for the company: the site states no company profiles.
- **Services.** `Service` × 3 on `/services/` (name, summary, provider, offer catalogue from the design/build lists).
- **People.** `Person` × 4 on `/studio/` (name, role, photo, LinkedIn, location), all from `studio.json`.
- **Case studies.** `CreativeWork` per case (title, line, overview, client, tags, status) + `BreadcrumbList`. Placeholder copy (text in `[ ]`) is never used in metadata; Royal Enfield's placeholder overview falls back to its line.
- **llms.txt.** Added at `/llms.txt`, generated from the same content (pages, services, cases, team, contact). Optional — no search engine documents it as a ranking signal; it gives AI assistants a clean text map.

## 5. Semantic SEO (Agent 03)

- **Titles** now say what each page is, 23–61 characters, all unique (e.g. `AES case study: Investor experience — BASICSHAPES`).
- **Descriptions:** 56–158 characters, unique on every indexable page, written only from page content. Previously 404, thank-you and Home shared one generic text, and Contact was 33 characters.
- **Open Graph / Twitter:** `og:type`, `og:url`, `og:site_name`, `og:locale`, `og:image:alt`, `twitter:title/description/image/image:alt`. The default share image is a new 1200×630 card in the BASICSHAPES style; case pages use their cover or poster.
- **Headings:** the case-study section labels (01 Overview, 02 Approach, 03 Outcome) were `<p>`; they are now `<h2>` with identical styling, so each case has an outline (verified pixel-identical).
- **Alt text:** every `<img>` already had real alt text; videos have `aria-label`s. No change needed.
- **Landmarks:** `header`, two labelled `nav`s, `main`, `footer` and a skip link already exist. No change needed.
- **Accessibility fix:** the logo link's accessible name ("BASICSHAPES home") did not contain its visible text (WCAG 2.5.3). It is now "BASICSHAPES™ India | USA — home". The Lighthouse `label-content-name-mismatch` failure is gone on all pages.

## 6. Performance (Agent 04)

Lighthouse mobile, median of 5 runs, gzip, same machine:

| Page | Perf | FCP | LCP | TBT | CLS | Speed Index | Weight |
|---|---|---|---|---|---|---|---|
| Home — before | 89 | 0.90 s | 2.40 s | 352 ms | 0 | 1.49 s | 5,543 KiB |
| Home — after | **97** | 0.94 s | 2.40 s | **99 ms** | 0 | **1.32 s** | 5,544 KiB |
| AES case — before | 100 | 0.75 s | 1.50 s | 0 ms | 0 | 0.85 s | 2,034 KiB |
| AES case — after | 100 | 0.75 s | 1.50 s | 5 ms | 0 | 0.85 s | 2,035 KiB |
| Studio — before | 100 | 0.75 s | 1.58 s | 0 ms | 0 | 0.75 s | 198 KiB |
| Studio — after | 100 | 0.75 s | 1.58 s | 3 ms | 0 | 0.76 s | 199 KiB |

- **Cause of Home's blocking time:** the 468 "baby." dots each ran an infinite CSS animation from page load, even while invisible. Keyframes using CSS variables cannot run on the compositor, so the main thread recalculated style every frame (median main-thread work 4.5 s). The dots now bob only from hover until 2 s after leave. Running animations at rest went from **468 to 0**, main-thread work fell to **2.0 s**, and the hover effect was checked frame by frame: dissolve, drift and reverse are unchanged.
- **Tried and rejected, with evidence:** preloading the Montserrat font made Home's LCP worse (2.41 s → 3.00 s in A/B runs), and preloading the showreel poster made no difference. Neither shipped.
- **Caching:** `/media/*` was `immutable` for a year, but media filenames are not hashed, so swapping the showreel (a documented task) would leave visitors on the old file for up to a year. Now `max-age=86400, stale-while-revalidate=604800`. `/_astro/*` (hashed) stays immutable.
- **Not changed (would alter the experience):** the 3.1 MB hero showreel (`preload="auto"`, LCP element), the 13 KB render-blocking stylesheet, image formats of existing stills.

## 7. Analytics (Agent 05)

- **Found:** no GA4, Google Tag Manager or other analytics in the code. There is nothing to deduplicate.
- **Found:** a `google-site-verification` TXT record in the DNS, so a Search Console domain property probably exists already.
- **Requirements (no code added — needs IDs and a decision):**
  1. **Search Console:** confirm the domain property, submit `https://www.basicshapes.co/sitemap.xml`, check Page indexing after deploy.
  2. **Bing Webmaster Tools:** import the site from Search Console (covers Bing and Copilot) and submit the sitemap.
  3. **Site analytics:** Cloudflare Web Analytics (cookieless, no banner) can be switched on in the dashboard without code. If GA4 is preferred, add **one** tag in `Base.astro`, never both GA4 and GTM.
  4. **AI referral tracking:** report on referrers `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com`, and on `utm_source=chatgpt.com`, which ChatGPT appends to links. In GA4: a custom channel group "AI assistants" on those sources. In Cloudflare: AI Crawl Control shows crawler hits per bot.

## 8. Visual and functional regression (Agent 06)

- **Screenshots:** 13 pages × 3 sizes = 39 full-page captures before and after. **39/39 identical.** One case (tablet, Archies Nose) showed 2 differing pixels in one run; three runs of the *unchanged* baseline produced the same 2-pixel flip, so it is rendering noise, not a change.
- **Functional (on `wrangler dev`):**
  - all pages 200; unknown URL 404;
  - old URLs 301; slashless URLs 301;
  - contact form POST → 303 to `/contact/thanks/`; GET → 405;
  - `sitemap.xml` `application/xml`; `robots.txt` and `llms.txt` `text/plain`;
  - `X-Robots-Tag: noindex` on the staging and workers.dev hosts only.
- **Interactions:** phone menu, work filter and pointer-reactive shapes are unchanged (no edits to their code). The particle hover was compared before/after at hover, mid-reverse and rest.
- **Structured data:** JSON-LD parses on every page; all `@id` references resolve inside the page; no placeholder text in any `<head>`. An independent review of the branch is in §12.

---

## 9. Issue and resolution register

| ID | Pri | Area | Finding (evidence) | Resolution | Status |
|---|---|---|---|---|---|
| SEO-01 | P1 | Crawl | `/sitemap.xml` returns 404 on live | Generated sitemap from content | Fixed |
| SEO-02 | P1 | Crawl | robots.txt has no `Sitemap:` and no AI policy | New robots.txt (3 groups + sitemap) | Fixed |
| SEO-03 | P1 | Duplicates | Apex `basicshapes.co` serves 200 copies | Redirect Rule apex → www (dashboard) | **Owner action** |
| SEO-04 | P1 | Duplicates | `*.workers.dev` hosts indexable | `X-Robots-Tag: noindex` for both hosts | Fixed |
| SEO-05 | P1 | Indexing | 404 + `/contact/thanks/` indexable; 404 canonical = `/404/` | `noindex, follow`, no canonical | Fixed |
| AIO-01 | P1 | Identity | No structured data on any page | JSON-LD graph per page | Fixed |
| AIO-02 | P1 | Access | Cloudflare AI bot settings unknown (may block at edge) | Check AI Crawl Control / Bots | **Owner action** |
| PERF-01 | P1 | Runtime | 468 idle CSS animations; Home TBT 352 ms | Animate only while visible | Fixed (TBT 99 ms) |
| OPS-01 | P1 | Caching | Unhashed `/media/*` cached `immutable` for 1 year | 1 day + stale-while-revalidate | Fixed |
| SEO-06 | P2 | Redirects | Slashless URLs → 307 (temporary) | 301 rules in `_redirects` | Fixed |
| META-01 | P2 | Snippets | Duplicate/short descriptions; generic Home title | Unique titles + descriptions from content | Fixed |
| META-02 | P2 | Social | 3 OG tags; 540×960 share image | Full OG/Twitter + 1200×630 card | Fixed |
| SEM-01 | P2 | Semantics | Case sections had no headings | `<h2>` labels, same look | Fixed |
| A11Y-01 | P2 | A11y | Logo name ≠ visible text (WCAG 2.5.3) | aria-label includes visible text | Fixed |
| AIO-03 | P2 | AI | No llms.txt | Generated `/llms.txt` | Fixed (optional) |
| AIO-04 | P2 | Identity | No logo raster / touch icon | 512 px logo, 180 px touch icon | Fixed |
| PERF-02 | P2 | Fonts | Font preload considered | A/B: LCP worse → not shipped | Rejected |
| A11Y-02 | P2 | A11y | Placeholder blocks `#646464` on `#DCDCD7` = 4.3:1 | Changing it alters pixels; goes away when real images replace placeholders | Open |
| PERF-03 | P2 | Weight | 3.1 MB hero showreel is the LCP element | Keep (design); see limitations | Open |
| AN-01 | P2 | Analytics | No analytics/Search Console wiring | Requirements in §7 | **Owner action** |

## 10. Outstanding limitations

- **Apex redirect (SEO-03)** and **edge AI bot settings (AIO-02)** are Cloudflare dashboard settings, not code.
- **Live HTTP behaviour** was only partly observable from here (no direct HTTP access to the live host): redirects and headers were tested on `wrangler dev`. Re-check them on staging (checklist below).
- **Lighthouse is lab data.** Field Core Web Vitals (CrUX) need real traffic; check Search Console → Core Web Vitals after a month.
- **No rich results are promised.** The added types make identity, services, people and case studies explicit; they do not produce special search features on their own. Validate in Google's Rich Results Test and the Schema.org validator after deploy.
- **Placeholders still visible on the site** (e.g. Royal Enfield and Archies Nose case text, reply time, open roles) limit what search and AI systems can say about that work. They are kept out of all metadata.
- **Maintenance:** new pages/cases appear in the sitemap and llms.txt automatically; add their slashless 301 to `public/_redirects` by hand (noted in AGENTS.md).

## 11. Production deployment checklist

1. Open a PR `seo/aio-optimisation` → `staging`; merge after review. Staging rebuilds.
2. On staging (signed in):
   - every page looks and behaves as before; hover "baby." on Home;
   - `/sitemap.xml`, `/robots.txt` and `/llms.txt` load;
   - `/studio` → 301 → `/studio/`;
   - the response headers include `X-Robots-Tag: noindex`.
3. Paste 2–3 page sources into the Rich Results Test (code mode) and validator.schema.org; expect no errors.
4. PR `staging` → `main`; merge. Production rebuilds.
5. Cloudflare → basicshapes.co → **Rules → Redirect Rules**: enable "Redirect from root to WWW" (301). Check `https://basicshapes.co/studio/` → `https://www.basicshapes.co/studio/`.
6. Cloudflare → **AI Crawl Control** and **Security → Bots**: confirm AI search and agent crawlers are not blocked; keep or change the training choice to match robots.txt.
7. Live checks:
   - `curl -I https://www.basicshapes.co/` shows no `X-Robots-Tag` header;
   - `curl -I https://basicshapes.zango.workers.dev/` shows `noindex`;
   - `/sitemap.xml` returns 200.
8. Search Console: submit the sitemap and request indexing for Home. Bing Webmaster Tools: import from Search Console.
9. Share-card check: paste the Home URL into LinkedIn Post Inspector / an X post draft; the 1200×630 card should show.
10. Decide on analytics (§7) and the AI training policy (robots.txt group 3).

## 12. Independent review

(Filled in from the independent QA pass on this branch: see below.)

---

### Modified file inventory

| File | Change |
|---|---|
| `src/layouts/Base.astro` | Metadata props, OG/Twitter, robots meta, JSON-LD output, touch icon, sitemap link |
| `src/lib/seo.ts` (new) | Schema builders, description clipping, placeholder guard |
| `src/pages/sitemap.xml.ts` (new) | Sitemap from content |
| `src/pages/llms.txt.ts` (new) | llms.txt from content |
| `src/pages/index.astro`, `work/index.astro`, `work/[slug].astro`, `services.astro`, `approach.astro`, `studio.astro`, `contact/index.astro` | Titles, descriptions, breadcrumbs, page schema; case section labels → `h2` |
| `src/pages/404.astro`, `contact/thanks.astro` | `noindex` |
| `src/components/BabyParticles.astro` | 8-line script: bob animation only while visible |
| `src/components/Header.astro` | Logo accessible name |
| `src/styles/global.css` | `h2.label` reset; particle `animation-play-state` |
| `public/robots.txt` | Crawler policy + sitemap |
| `public/_headers` | noindex on workers.dev hosts; `/media` cache policy |
| `public/_redirects` | 301 trailing-slash rules |
| `public/media/brand/` (new) | `og-default.png` 1200×630, `logo.png` 512, `apple-touch-icon.png` 180 |
| `AGENTS.md` | SEO rules for future changes |
| `docs/SEO-AIO-AUDIT.md` (new) | This report |

No dependencies added (`package.json` unchanged).
