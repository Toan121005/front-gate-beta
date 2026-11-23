# Front Gate Restaurant: Thai Food Heritage Website

Student name: Nguyen Huu Toan
Student ID: 202400268
Community partner: Front Gate Restaurant (AIU Front Gate)
Partner contact: Restaurant Manager
Knowledge-holder: Owner / Chef


## What this project is

This project is a responsive bilingual (Thai and English) website about
Front Gate Restaurant's Thai food heritage. It is for local residents, AIU
students, and other customers who want to learn about the restaurant and five
dishes: Pad Thai, Pad Kra Pao, Tom Yum Goong, Khao Pad, and Som Tum. The site
shares only information approved by the restaurant, credits the family as
the source of its food knowledge, and supports, not replaces, learning directly
from the family.

Current state (23 Nov 2026): the site works with five dishes, photographs, a
Thai/English switch, dish search, category filter, and loading, empty and error
states. An accessibility audit and a throttled-connection test are done
(see `docs/`). Dish descriptions and the "Our Story" text are still drafts until
the restaurant reviews them.

## Features

- **Language switch (EN / ไทย):** changes all page text, dish names and
  descriptions, image alt texts, the page `lang`, and the page title.
- **Dish search:** finds dishes by English or Thai name, description or category.
- **Category filter:** All, Stir-fried, Soup, Salad; works together with search.
- **States:** loading spinner, empty message, and an error box with a
  "Try again" button, all translated and announced to screen readers.
- **Accessibility:** skip link, visible focus ring, labelled search box,
  contrast checked, managed focus after retry, `prefers-reduced-motion`.
- **Performance:** images resized and compressed, with `width`, `height` and
  `loading="lazy"`.

## My SMAART mission
- **Specific:** Build a responsive Thai-and-English website about Front Gate
  Restaurant, its five selected dishes, and family food knowledge approved for
  publication.
- **Measurable (my numbers):** 1 bilingual website; 5 dishes; at least 5
  photographs with permission; 5 reviewed dish descriptions; at least 3
  interactive features (language switching, dish search, and category
  filtering); at least 1 knowledge-holder content review; and at least 1
  community user-testing session.
- **Achievable:** Complete the project individually with HTML, CSS, and
  JavaScript, using about 8 hours per week. Keep the scope to the five dishes
  and essential site features; exclude ordering, payments, and customer
  accounts. Publish exact recipes, ingredients, methods, photographs, names,
  or stories only with the appropriate permission and review.
- **Accountable (owner and date for each task):** Nguyen Huu Toan is responsible
  for research, design, development, testing, documentation, and submission.
  Complete the repository and page skeleton by 6 Nov 2026; interactions and
  accessibility audit by 18 Nov; partner review and classmate beta testing by
  25 Nov; and final package by 9 Dec 2026, 23:59. The Restaurant Manager is the
  partner contact, and the Owner / Chef is the knowledge-holder asked to review
  cultural content. Confirm permission before publishing either person's name.
- **Relevant:** Document family food knowledge for local residents and AIU
  students while applying responsive, accessible front-end development to a
  real community project. The restaurant manager reported that Front Gate has
  operated for about 35 years, across three generations, and that its recipes
  were passed down from the manager's grandmother.
- **Time-bound:** M2 documentation due 4 Nov 2026; repository and skeleton by
  6 Nov; interactions and accessibility audit by 18 Nov; partner review and
  classmate beta by 25 Nov; final package by 9 Dec 2026, 23:59. The final
  defense date is to be confirmed.

## SMAART progress (as of 23 Nov 2026)

| Measurable (target) | Now | Status | Note |
|---|---|---|---|
| 1 bilingual website | Working Thai/English site | In progress | Remaining: partner review, beta link, community test |
| 5 dishes | 5 dishes in `data/dishes.json`, each with a photo and a bilingual description | Met | Descriptions are still `draft` |
| At least 5 photographs with permission | 6 photographs (5 dish photos and 1 story photo), all used with the restaurant's permission | Met | Permission is recorded in `docs/cultural-documentation.md` |
| 5 reviewed dish descriptions | 0 of 5 | Not yet | All descriptions have `status: "draft"`. Plan: ask the manager to review them by 25 Nov, then change the status to `reviewed` |
| At least 3 interactive features | 3 (language switch, dish search, category filter) | Met | See `docs/interactions.md` |
| At least 1 knowledge-holder content review | 0 | Not yet | Plan: review with the Owner / Chef by 25 Nov; the "Our Story" text stays marked as draft until then |
| At least 1 community user-testing session | 0 | Not yet | Plan: classmate beta by 25 Nov, then a test with at least 3 people, results in `docs/user-testing.md` |

## How to run it

The page loads its dish data with `fetch()`, so it must be served over HTTP,
not opened as a file.

1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.
3. An internet connection is needed: Tailwind CSS and the Google Fonts load
   from a CDN.

The beta version is also published on GitHub Pages (link at the top).

## Where things are

```
index.html                       the page (HTML and Tailwind classes)
src/script.js                    all JavaScript: data loading, search, filter, language, states
src/style.css                    spinner, focus ring, skip link
data/dishes.json                 the five dishes (single source of data)
images/                          optimised photographs (see note in the cultural documentation)
docs/accessibility-audit.md      accessibility audit, before and after
docs/throttle-test.md            throttled-connection test, before and after
docs/interactions.md             the three interactions and their states
docs/screenshots/                evidence (Lighthouse, axe, Network, states)
docs/decision-log.md             project decision log
docs/cultural-documentation.md   cultural sources, permissions, and credits
docs/ai-ledger.md                AI use ledger
docs/roadmap.md                  my working checklist for CP2 to Defense
```

## For developers

**Add or change a dish.** Edit `data/dishes.json`. Each dish has:
`id`, `category` (`stir-fried`, `soup` or `salad`), `name_en`, `name_th`,
`desc_en`, `desc_th`, `image`, `width`, `height` (real size of the image file),
`alt_en`, `alt_th`, and `status` (`draft` until the restaurant has reviewed it).
The page is drawn from this file, so nothing else needs to change.

**Add a category.** Add a button with `data-category="<name>"` in `index.html`,
and add `cat_<name>` to both languages in `TEXT` in `src/script.js`.

**Change a translation.** All page text is in the `TEXT` object at the top of
`src/script.js`, with the same keys for `en` and `th`. HTML elements use
`data-i18n="key"` (and `data-i18n-placeholder`, `data-i18n-alt`,
`data-i18n-label` for attributes).

**How the code is organised.** `loadDishes()` fetches the JSON and sets
`loadState` (`loading`, `ready`, `error`). `applyFilters()` combines the search
word and the category and calls `renderDishes()`. `applyLanguage()` updates all
text and redraws the dishes.

## Known limitations

- Dish descriptions and "Our Story" are drafts until reviewed by the restaurant.
- The Thai text has not been reviewed by a native speaker.
- Not tested with a screen reader (NVDA or VoiceOver); accessibility was checked
  with Lighthouse, axe and a keyboard test.
- Tailwind is loaded from a CDN, which is heavier than a compiled stylesheet.

## Rules for this repository
- Commit small and often, on different days, with clear messages.
- Everything for CP1 to CP4, Package and Defense lives in this one repository.
- Do not delete history. The commit history is part of your grade.