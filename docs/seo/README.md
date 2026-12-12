# BASICSHAPES search readiness · 12 December 2026
See the [staging follow-up](staging-followup.md) for the latest mobile measurements and regression results.

The candidate is local on `seo/verified`, based on staging 856ac5e. This is an alternative to [PR 1](https://github.com/heyzango/basic/pull/1). Review one implementation before merging. Applying both would duplicate metadata, crawler directives and sitemap work. The working baseline and production branch 62d427d have identical trees. No deployment or account settings changed.

## Issue and resolution register

| Priority | Evidence on baseline | Candidate or outstanding decision |
|---|---|---|
| P0 | No site-wide crawl block or broken public landing route in the sample | Stop release on unexpected visual, interaction or indexing differences |
| P1 | Sitemap returned 404 and robots lacked discovery link | Generate XML at build from six primary routes and five work records. Advertise in robots. Update the fixed route list if navigation expands. |
| P1 | Confirmation page indexable and missing-page template advertised a generic canonical | Noindex both, omit canonical, OG URL and structured data. Preserve error status. |
| P1 for lead reporting | Confirmation URL alone does not prove delivery | Verify delivery independently before enabling analytics events. See [measurement plan](analytics.md). |
| P2 | Generic titles, partial social previews, no linked company or service entities | Reused metadata and schema work from da206cb. Added public email, website language and utility URL suppression. |
| P2 | One implicit policy for all bots | Separate AI search and training groups while retaining existing allow policy. |
| P2 | Production mobile LCP identified the showreel | Rejected a poster preload after a slower mobile lab result. No animation, playback, font, caching or image encoding changes. |
| P2 | Apex served duplicate 200s | Existing www canonicals retained. Host redirects need edge review. See [HTTP evidence](technical.md). |
| P2 | Lighthouse flagged logo accessible naming and desktop target size | Logo naming corrected in follow-up. Desktop target geometry retained to preserve the layout. |

## AI discovery and semantics

Astro emits the text, headings and internal links in static HTML. Every template already has one H1, a main landmark, header, footer and named navigation. The 11 image instances reviewed have descriptive alt text. The generated page bodies match staging byte for byte after excluding the new Service JSON-LD. The compiled _astro trees also match. No hidden copy, crawler-specific rendering, routes for new pages or dependencies were introduced.

The Organization and WebSite share stable production identifiers across public pages. Three Service entries reference the organization and actual visible service anchors. No inferred service territories, ratings or guarantees. Search agents OAI-SearchBot, Claude-SearchBot and PerplexityBot have a separate group from GPTBot and ClaudeBot. Unlisted agents follow the wildcard. This preserves access and allows a future independent training decision. Robots directives do not guarantee edge access, inclusion or citation. Optional llms.txt was omitted because it would duplicate a small, crawlable inventory without a verified consumer requirement.

## Modified files

- `public/robots.txt` and `src/pages/sitemap.xml.ts` control crawl discovery.
- `src/layouts/Base.astro` sets shared metadata, indexing rules and schema.
- Under `src/pages/`, `approach.astro`, `studio.astro`, `work/index.astro` and `contact/index.astro` refine head copy. `services.astro` also emits service data.
- `docs/seo/` contains this report, evidence and checks.

## Release checklist

1. Reconcile PR 1 and other pending branches. Review the isolated diff against staging. Run npm ci and npm run build with Node 22+.
2. Review through staging only. Verify noindex on staging and preview hosts, protect previews, test form delivery with a controlled staging sink and repeat navigation, video and visual checks on real devices.
3. Validate generated markup in Schema.org Validator and XML on the hosted build. Check actual Cloudflare bot events and effective robots response. Verify apex and HTTP behavior off-proxy. Configure a path and query preserving permanent redirect to HTTPS www only after checking for loops and API impact.
4. Obtain release approval before staging-to-main promotion. Retain the prior Worker version for rollback. Recheck public 200s, legacy 301s, genuine 404s, utility noindex, canonical and sitemap responses after release. Revert on unexplained regression.
5. Submit the sitemap and monitor field metrics and referrals as described in the measurement plan. No search visibility, citation or field performance gain has been measured.

## Verification and release gate

The 13-page Astro build passed. Run `python3 docs/seo/check.py dist` from the repository after building. The check matched all 11 public canonicals to XML entries, validated eight crawler policies, unique metadata, social images, entity links and service text, and confirmed both utility exclusions.

See [visual QA](visual.md) and [Lighthouse measurements](Performance.md). Across three runs per build, median mobile performance fell from 84 to 76, median LCP increased from 1,935 to 2,415 ms and median TBT increased from 621 to 962 ms. Desktop scored 100 in both runs. CLS was zero throughout. CPU availability varied and desktop has one run per build. Hold release until repeated, interleaved tests under stable load resolve the mobile LCP difference. Field INP and other real-user metrics remain unknown.
