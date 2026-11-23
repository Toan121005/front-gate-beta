# throttled-connection test, baseline measurements

Date: 23 Nov 2026
Code measured: commit `(run: git log -1 --oneline, paste the hash here)`
Setup: Chrome Incognito, DevTools Network throttling = **Slow 4G**, **Disable cache** ON,
hard reload (Ctrl+Shift+R), page served by Live Server (`http://127.0.0.1:5500/index.html`).
Three runs, same conditions.

## Results (3 runs)

| Run | Requests | Transferred | Resources | DOMContentLoaded | Finish |
|---|---|---|---|---|---|
| 1 | 15 | 2.1 MB | 2.4 MB | 5.50 s | 16.15 s |
| 2 | 15 | 2.1 MB | 2.4 MB | 5.53 s | 16.23 s |
| 3 | 15 | 2.1 MB | 2.4 MB | 5.45 s | 16.12 s |
| **Average** | **15** | **2.1 MB** | **2.4 MB** | **5.49 s** | **16.17 s** |

Not measured yet: Load event time (cut off in the screenshots) and LCP (needs the Performance tab).
The 15 requests include Live Server's WebSocket (`ws`), which is not part of the site itself.

## Largest files (same in all 3 runs)

| File | Size | Time (run 1 / 2 / 3) |
|---|---|---|
| SomTum.jpg | 496 kB | 10.06 s / 10.05 s / 10.05 s |
| padThai.jpg | 387 kB | 9.44 s / 9.43 s / 9.43 s |
| PadKraPao.jpg | 361 kB | 9.13 s / 9.14 s / 9.14 s |
| KhaoPad.jpg | 263 kB | 7.51 s / 7.52 s / 7.51 s |
| about-us3.jpg | 247 kB | 2.69 s / 2.68 s / 2.68 s |
| TomYum.jpg | 194 kB | 5.98 s / 5.98 s / 5.97 s |
| Tailwind script (`3.4.17`) | 127 kB | 1.99 s / 1.99 s / 1.99 s |

## Observations

- The 6 images add up to about 1,950 kB, roughly 90% of the 2.1 MB transferred.
- The 5 dish photos are loaded only after `script.js` has fetched `dishes.json` and drawn the
  cards, so the page waits for a chain: HTML, script, JSON, then images. The last photo
  (SomTum.jpg) finishes at about 10 s and the whole page at about 16 s.
- `about-us3.jpg` is 247 kB in this test; the earlier Lighthouse report (C7) listed it at
  about 3.17 MB.
- The Google Fonts stylesheet is tiny (about 1 kB) but takes about 4.8 s on Slow 4G.
- Results are very stable between runs (DOMContentLoaded 5.45 to 5.53 s), so the numbers
  are reliable for a before/after comparison in C12.

## Evidence

- `docs/screenshots/network-before-run1.png`
- `docs/screenshots/network-before-run2.png`
- `docs/screenshots/network-before-run3.png`