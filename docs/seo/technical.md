# Technical crawl evidence · 12 December 2026

Read-only GET requests through the workspace network without following redirects. Empty cells indicate no matching field observed. H1 counts come from the initial HTML. No form was submitted.

Astro 7 generates static directory HTML on Cloudflare Workers Assets. The Worker handles API requests. The staging tree at 856ac5e and main at 62d427d have identical tracked files. All 11 public landing and work pages returned 200 with one H1 and corresponding HTTPS www canonical. These tests do not establish actual index inclusion.

- P1. Sitemap returned an HTML 404. Robots allowed all and did not advertise a sitemap. Each pending implementation (da206cb, 2d77fe9, 18f1915) includes a generated sitemap with six primary URLs plus work entries. Require XML escaping and exclude utility pages.
- P1. The contact confirmation page returned 200 without a robots exclusion. Exclude it with noindex. Keep error responses at 404 and omit the generic error canonical.
- P2. All 14 legacy mappings returned the declared 301 to successful destinations. Preserve them. Cloudflare normalizes the sampled slashless URLs with 307. Both HTTPS apex samples served duplicates with correct www canonicals. Configure a permanent apex-to-www rule in Cloudflare preserving paths and queries after confirming no conflicting rule. Recheck HTTP against an independent network before enabling HTTPS enforcement since intermediary upgrades may affect these responses.
- Staging returned 403 from this network. Verify Access protection and the configured staging X-Robots-Tag after authorized entry. Also check alternate preview domains before release.

| URL | HTTP | Location | X-Robots-Tag | Meta robots | Canonical | H1 count |
|---|---|---|---|---|---|---|
| https://www.basicshapes.co/ | 200 |  |  |  | https://www.basicshapes.co/ | 1 |
| https://www.basicshapes.co/work/ | 200 |  |  |  | https://www.basicshapes.co/work/ | 1 |
| https://www.basicshapes.co/services/ | 200 |  |  |  | https://www.basicshapes.co/services/ | 1 |
| https://www.basicshapes.co/approach/ | 200 |  |  |  | https://www.basicshapes.co/approach/ | 1 |
| https://www.basicshapes.co/studio/ | 200 |  |  |  | https://www.basicshapes.co/studio/ | 1 |
| https://www.basicshapes.co/contact/ | 200 |  |  |  | https://www.basicshapes.co/contact/ | 1 |
| https://www.basicshapes.co/work/aes/ | 200 |  |  |  | https://www.basicshapes.co/work/aes/ | 1 |
| https://www.basicshapes.co/work/archies-nose/ | 200 |  |  |  | https://www.basicshapes.co/work/archies-nose/ | 1 |
| https://www.basicshapes.co/work/royal-enfield/ | 200 |  |  |  | https://www.basicshapes.co/work/royal-enfield/ | 1 |
| https://www.basicshapes.co/work/fragmatic/ | 200 |  |  |  | https://www.basicshapes.co/work/fragmatic/ | 1 |
| https://www.basicshapes.co/work/iforest/ | 200 |  |  |  | https://www.basicshapes.co/work/iforest/ | 1 |
| https://www.basicshapes.co/robots.txt | 200 |  |  |  |  | 0 |
| https://www.basicshapes.co/sitemap.xml | 404 |  |  |  | https://www.basicshapes.co/404/ | 1 |
| https://www.basicshapes.co/contact/thanks/ | 200 |  |  |  | https://www.basicshapes.co/contact/thanks/ | 1 |
| https://www.basicshapes.co/test-missing-404/ | 404 |  |  |  | https://www.basicshapes.co/404/ | 1 |
| https://www.basicshapes.co/work | 307 | /work/ |  |  |  | 0 |
| https://www.basicshapes.co/services | 307 | /services/ |  |  |  | 0 |
| https://www.basicshapes.co/index.html | 307 | / |  |  |  | 0 |
| https://www.basicshapes.co/1 | 301 | / |  |  |  | 0 |
| https://www.basicshapes.co/1/ | 301 | / |  |  |  | 0 |
| https://www.basicshapes.co/progress | 301 | /work/ |  |  |  | 0 |
| https://www.basicshapes.co/progress/ | 301 | /work/ |  |  |  | 0 |
| https://www.basicshapes.co/about | 301 | /studio/ |  |  |  | 0 |
| https://www.basicshapes.co/about/ | 301 | /studio/ |  |  |  | 0 |
| https://www.basicshapes.co/aes | 301 | /work/aes/ |  |  |  | 0 |
| https://www.basicshapes.co/aes/ | 301 | /work/aes/ |  |  |  | 0 |
| https://www.basicshapes.co/iforest | 301 | /work/iforest/ |  |  |  | 0 |
| https://www.basicshapes.co/iforest/ | 301 | /work/iforest/ |  |  |  | 0 |
| https://www.basicshapes.co/fragmatic | 301 | /work/fragmatic/ |  |  |  | 0 |
| https://www.basicshapes.co/fragmatic/ | 301 | /work/fragmatic/ |  |  |  | 0 |
| https://www.basicshapes.co/royalenfield | 301 | /work/royal-enfield/ |  |  |  | 0 |
| https://www.basicshapes.co/royalenfield/ | 301 | /work/royal-enfield/ |  |  |  | 0 |
| https://basicshapes.co/ | 200 |  |  |  | https://www.basicshapes.co/ | 1 |
| https://basicshapes.co/work/ | 200 |  |  |  | https://www.basicshapes.co/work/ | 1 |
| http://www.basicshapes.co/ | 200 |  |  |  | https://www.basicshapes.co/ | 1 |
| http://basicshapes.co/ | 200 |  |  |  | https://www.basicshapes.co/ | 1 |
| https://staging.basicshapes.co/ | 403 |  |  |  |  | 0 |
