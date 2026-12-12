# Performance evidence

Lighthouse 13.8.0 in headless Chromium 156, default simulated throttling for each preset. Includes one cold navigation per configuration on 12 December 2026. Production is https://www.basicshapes.co/. Paired local tests use Vite preview on loopback with HTTP byte ranges. Local hosting lacks the CDN and its injected scripts. Compare only the local rows within each device class. Treat the single runs as diagnostics, since CPU contention, playback and streamed video ranges vary.

| Homepage | Device | Performance /100 | FCP ms | LCP ms | TBT ms | CLS | Transferred KiB |
|---|---|---:|---:|---:|---:|---:|---:|
| Production | mobile | 85 | 1221 | 2615 | 456 | 0.0000 | 3515 |
| Production | desktop | 100 | 356 | 627 | 0 | 0.0000 | 5363 |
| Baseline | mobile | 71 | 1298 | 1935 | 2058 | 0.0000 | 5545 |
| Baseline | desktop | 100 | 268 | 431 | 31 | 0.0000 | 5545 |
| Rejected preload | mobile | 68 | 946 | 2172 | 4076 | 0.0000 | 5545 |
| Rejected preload | desktop | 100 | 256 | 528 | 78 | 0.0000 | 5545 |
| Final candidate | mobile | 76 | 950 | 2411 | 962 | 0.0000 | 5545 |
| Final candidate | desktop | 100 | 259 | 434 | 10 | 0.0000 | 5545 |

Final mobile LCP increased 476 ms and desktop LCP increased 3 ms from baseline. Mobile TBT decreased 1096 ms and desktop TBT decreased 21 ms. CLS stayed at zero throughout. These are mixed single-run observations. Recheck mobile LCP and TBT before release.

The rejected homepage trial preloaded the poster with high fetch priority. Both device profiles requested it once at High priority compared with Medium in the baseline. Mobile passed Lighthouse’s LCP discovery check in that trial, but both profiles had higher LCP and TBT. The final build omits the preload. Timings cannot isolate the effect of the hint. The mobile Lighthouse CPU benchmark index itself varied from 1077.5 at baseline to 1339 for the trial. Repeat on dedicated hardware before attributing any differences to code.

Production mobile attributed LCP to the hero video. Its MP4 accounted for 3,144,701 transferred bytes. The poster was discoverable but lacked a high-priority hint. Preserve autoplay, media fidelity, motion and timing. Re-encoding or deferring playback requires a separate review. Lighthouse estimated about 21 KiB of still-image savings on mobile. The existing locally hosted variable font and hashed static resources already have long cache lifetimes. The cache finding concerned a third-party Cloudflare beacon. Keep mutable media URLs versioned on replacement because of the one-year immutable media policy.

No field Core Web Vitals assessment is available from these runs. TBT measures lab blocking and cannot establish INP. Verify p75 LCP, INP and CLS by device in Search Console or CrUX over the 28-day window when sufficient field traffic is present.

Use the JSON files for raw audits and timestamps. To repeat in an isolated sibling directory with the project named basic, install this folder's audit-only packages via npm ci. Run bash measure.sh for production or bash test-local.sh /path/to/built/site local-before for a local build. Change the label to local-after for a second build. Run python3 report.py to print this report.


## Additional mobile runs

Two more local pairs ran in reverse then forward order. First repeat overlapped the end of browser QA. The table includes the first local pair. Values are per-run observations followed by the median for each build.

|Build|Performance|FCP ms|LCP ms|TBT ms|CLS|CPU benchmark|
|---|---:|---:|---:|---:|---:|---:|
|local-before|71|1298|1935|2058|0|1078|
|base2|84|976|1890|621|0.0|2584|
|base3|95|910|2410|199|0|2456|
|**base median**|84|976|1935|621|0.0|2456|
|local-after|76|950|2411|962|0|2426|
|final2|68|944|2444|2574|0|1996|
|final3|85|915|2415|525|0.0|2564|
|**final median**|76|944|2415|962|0|2426|
