# Independent visual and functional QA

38 of 39 final full-page pairs matched exactly on the first comparison. The only differing rectangle was the mobile iFOREST video at (16,578) to (374,779). Pausing autoplay can leave different frames on screen. For that pair, poster.py disabled the media source in both test browsers and waited for the identical poster. The resulting full-page PNGs matched byte for byte. The video files, rendered body and compiled assets are identical. All 39 controlled comparisons therefore passed. Both the initial difference and the poster retest are in the evidence archive.

All four Work filters produced identical visible categories and selected states across viewports. Blank forms failed native validation on both builds without submitting data. Chromium rendered the unmodified staging build and the candidate build locally. Each run covered the home, approach, contact, thank-you, services, studio, work index, five work detail pages and 404 page.

| Viewport | Identical pairs | Work link and in-page jump | Menu open, close and reopen |
|---|---:|---|---|
| 390 × 844 | 13/13 | Passed on both | Passed on both |
| 768 × 1024 | 13/13 | Passed on both | Passed on both |
| 1440 × 900 | 13/13 | Passed on both | Desktop navigation |

All rendered body text, link targets, button labels and document dimensions matched. No uncaught page errors were recorded. The separate production homepage baseline returned HTTP 200 at each viewport with no failed requests, horizontal overflow or script errors. The same navigation checks passed there.

Playwright served local build files through request interception at device scale 1. For screenshot stability the test seeded randomness, paused video, controlled the clock, advanced it 1.8 seconds, loaded images and disabled CSS animations during capture. Navigation tests used normal playback and timing. These comparisons cover deterministic states in Chromium. They do not verify every animation frame, other browser engines, production edge behavior, external bookings or form submissions.

Production evidence is in `before/`. Paired captures, extracted values and navigation results are in `original/` and `candidate/`. To repeat from the QA directory with Playwright, Pillow and Chromium installed, run `python regression.py original PATH_TO_BASELINE_DIST` followed by `python regression.py candidate PATH_TO_CANDIDATE_DIST`. Repeat with `localnav.py` for navigation tests.
