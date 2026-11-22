# Accessibility audit: BEFORE fixes

Project: Front Gate Restaurant: Thai Food Heritage Website
Author: Nguyen Huu Toan (202400268)
Date measured: 19 Nov 2026
Page tested: `http://127.0.0.1:5500/index.html` (Live Server, Chrome)

## 1. Tools and method

| Tool / method | Version / setting | What it checks |
|---|---|---|
| Lighthouse (Chrome DevTools) | Navigation mode, Desktop and Mobile, simulated throttling | Automated accessibility, performance, SEO, best practices |
| axe DevTools | axe-core 4.13.0, WCAG 2.1 AA | Automated WCAG rules, guided and manual checks |
| Manual keyboard test | Tab, Shift+Tab, Enter, Space only, no mouse | Tab order, focus visibility, focus after actions |

Pages states scanned: normal (5 dishes), empty (search `xyz`), error (wrong JSON path, then restored).

Raw reports are saved in `docs/screenshots/` (`lighthouse-before-desktop_html.html`, `lighthouse-before-mobile_html.html`, axe screenshots).

## 2. Automated results (before)

| Tool | State | Accessibility result |
|---|---|---|
| Lighthouse | Desktop | 100 |
| Lighthouse | Mobile | 100 |
| axe DevTools | Normal | 0 issues (Automatic 0, Guided 0, Manual 0) |
| axe DevTools | Empty | 0 issues |
| axe DevTools | Error | 0 issues |

Note: automated tools find only part of all accessibility problems, so a score of 100 does not prove the page is fully accessible. The manual checks below cover the rest.

## 3. Results by area

| Area | Method | Result before fixes |
|---|---|---|
| Keyboard use | Manual Tab test | Navigation links, search box and the 4 filter buttons can be reached and used with Tab, Enter and Space. No keyboard trap found. |
| Colour contrast | Lighthouse `color-contrast`, axe, WebAIM Contrast Checker | Body text passed. Search and button borders, and the default search placeholder, failed manual contrast checks; see findings 9 and 10. |
| Image text | Code review, Lighthouse `image-alt` | `about-us3.jpg` has an `alt` text and passed the automated check. The alt text still needs to be confirmed against the real photo (is it really the family kitchen?). |
| Form labels | Lighthouse `label`, axe | The search box has a `<label for="dish-search">`. Passed. |

## 4. Findings

| # | Finding | Found by | Area | Severity |
|---|---|---|---|---|
| 1 | No "Skip to main content" link: keyboard users must Tab through the whole header on every visit. | Code review, keyboard test | Keyboard | Medium |
| 2 | After clicking "Try again" the error box is hidden, so the focused button disappears and keyboard focus is lost. Focus should move to a meaningful element. | Keyboard test (expected from code, confirm) | Keyboard | High |
| 3 | Focus outline relies on the browser default and is not styled; visibility on red and white buttons should be improved with `:focus-visible`. | Keyboard test | Keyboard | Medium |
| 4 | `alt` text of `about-us3.jpg` is not yet confirmed with the restaurant. | Code review | Image text | Low |
| 9 | Border of search box and buttons (`border-gray-400`, #9ca3af) has 2.42:1 contrast against the page background; WCAG 1.4.11 needs 3:1. Not detected by Lighthouse or axe. | Manual check with WebAIM Contrast Checker | Colour contrast | Medium |
| 10 | Tailwind default placeholder colour (#9ca3af) is 2.53:1 on white. Confirmed in DevTools computed styles. | DevTools computed style | Colour contrast | Low |

Other findings from Lighthouse (not accessibility, but real and measured):

| # | Finding | Evidence |
|---|---|---|
| 5 | `about-us3.jpg` is about 3.17 MB but is displayed at about 380 x 256 px. It is the LCP element: LCP 18.0 s on mobile (simulated). | Lighthouse mobile |
| 6 | Missing `<meta name="description">` (SEO 91). | Lighthouse |
| 7 | `favicon.ico` returns 404 (Best Practices 92). | Lighthouse console |
| 8 | Chrome extensions affected the first measurement. Re-test in Incognito before using the numbers as the official baseline. | Lighthouse warning |

Lighthouse scores before fixes: Performance 46 (desktop) and 63 (mobile); Best Practices 92; SEO 91.

## 5. Planned fixes

| Finding | Planned fix | Commit |
|---|---|---|
| 1 | Add skip link to `#main` | C8 |
| 2 | After retry, move focus to the status area or first result | C8 |
| 3 | Add visible `:focus-visible` outline in `src/style.css` | C8 |
| 4, contrast | Confirm alt text with the restaurant; darken grey text if checker fails | C9, C10 |
| 5 | Compress and resize image, add `width`, `height`, `loading="lazy"` | C12 |
| 6, 7 | Add meta description and favicon | C10 |
| 9 | Change search and button borders to `border-gray-500` | Done (C9) |
| 10 | Set the search placeholder to `text-gray-600` | Done (C9) |

## 6. After fixes

To be filled after C10 and C12 (same tools, same method, Incognito):

| Tool | Before | After |
|---|---|---|
| Lighthouse Accessibility (desktop / mobile) | 100 / 100 | 100 / 100 |
| axe issues (normal / empty / error) | 0 / 0 / 0 | 0 / 0 / 0 |
| Keyboard findings 1 to 3 | Open | Closed: skip link, focus-visible, and retry focus behavior are implemented |
| Lighthouse Performance (desktop / mobile) | 46 / 63 | 91 / 95 |
| Lighthouse Best Practices (desktop / mobile) | 92 / 92 | 100 / 100 |
| Lighthouse SEO (desktop / mobile) | 91 / 91 | 100 / 100 |

Date re-measured: 22 Nov 2026
Method: Lighthouse 13.6.0 with Chrome headless and `--incognito`; axe-core 4.14.1
through the CLI and axe-core 4.10.3 through Playwright for normal, empty, and error states.
Raw reports: `docs/screenshot/lighthouse-after-desktop.report.html`,
`docs/screenshot/lighthouse-after-desktop.report.json`,
`docs/screenshot/lighthouse-after-mobile.report.html`, and
`docs/screenshot/lighthouse-after-mobile.report.json`.

## Image, metadata and favicon checks

| Item | Before | After |
|---|---|---|
| Meta description | Missing | Added and translated dynamically for EN/TH |
| Favicon | 404 for `favicon.ico` | Added `favicon.svg` and `<link rel="icon">` |
| Dish image alt text | Names only or missing equivalent context | Accurate English and Thai descriptions for all five dishes |
| Story image alt text | English description | Translated for Thai with `data-i18n-alt` |
| Large images | 3.17 MB story image; 3.40 MB Tom Yum image | Story 241 KB at 1200 x 900; Tom Yum 190 KB at 900 x 1200 |

## Colour contrast: before vs after (C9)

| Element | Before | After |
|---|---|---|
| Input and button borders | #9ca3af, 2.42:1 | #6b7280, 4.62:1 |
| Placeholder | #9ca3af, 2.53:1 | #4b5563, 7.55:1 |
| Body text, headings, buttons, footer | 4.62:1 to 17.74:1, all passed | unchanged |

Method: WebAIM Contrast Checker (reported ratios), Lighthouse, axe-core 4.10.3, and DevTools computed styles. Axe reported 0 violations (43 passes) in the normal state.

## Form labels

The only text input (search) has a visible `<label for="dish-search">`. Clicking the label
focuses the input, whose accessible name is "Search dishes". Language and category buttons
have visible text; their groups have accessible names. The search label changes to
"ค้นหาเมนู" in Thai; the placeholder is not used as the label. No issues found.
