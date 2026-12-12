# Staging follow-up · 12 December 2026

Compared staging d8ef3b1 with the updated homepage using Lighthouse 13.8.0, cold Chromium mobile navigations on the same local Vite server configuration. Order was old, new, new, old, old, new. Mobile median blocking time dropped by 350 ms. Median LCP differed by 1 ms and CLS stayed zero. These three-run samples do not establish real-user performance or INP.

The 468 decorative bobbing animations now run during hover and the reverse fade. The local browser test verified zero running bob animations at rest, 468 on hover and re-entry, zero after exit and zero in reduced motion. The media, font, navigation geometry and existing motion timings were preserved. The home link accessible name now includes its visible text.

Local Wrangler tested all 12 normal routes at three widths, Work filters, native form submission with no external webhook, 14 redirects, missing-page status, sitemap and robots. Both Worker configurations passed local packaging checks. No real lead was submitted.

## Additional mobile runs

Local cold mobile runs, alternating order.

|Build|Performance|FCP ms|LCP ms|TBT ms|CLS|CPU benchmark|
|---|---:|---:|---:|---:|---:|---:|
|old1|89|981|2409|359|0.0|2600|
|old2|81|927|2408|689|0.0|2385|
|old3|96|1068|1894|215|0.0|2632|
|**old median**|89|981|2408|359|0.0|2600|
|new1|91|960|2409|302|0.0|2573|
|new2|100|980|1890|9|0.0|2442|
|new3|98|909|2409|0|0.0|2482|
|**new median**|98|960|2409|9|0.0|2482|

## Visual comparison

At 390, 768 and 1440 CSS pixels, all 39 full-page pairs matched in text, controls, links and dimensions with videos held at poster frames. 38 pairs matched exactly on the first pass. Two pixels on the tablet Archies illustration differed by one RGB level in the sequential run. The candidate matched the earlier original audit capture and both builds matched exactly in a fresh isolated browser test. No illustration styles or markup changed.
