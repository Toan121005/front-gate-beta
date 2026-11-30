# AI note (CP4)

I used Claude (Anthropic) in a chat as a step-by-step guide for this project. The full record
is in `docs/ai-ledger.md`.

## Where AI helped

- **Planning:** the roadmap of commits and the checklists for each checkpoint.
- **`data/dishes.json`:** the field structure (`name_en`, `name_th`, `category`, ...).
- **`src/script.js`:** the first version of the main structure: fetching the data,
  `applyFilters()`, the `TEXT` object for English and Thai, the loading / empty / error
  states, and moving focus after "Try again".
- **`index.html` and `src/style.css`:** the first versions of the search box, filter buttons,
  language buttons, skip link, focus ring and spinner, and the Tailwind focus classes.
- **Documents:** first drafts of the accessibility audit, throttle test, interactions,
  Tailwind notes, JavaScript notes and README. I corrected them to match what I measured.

## What I did myself

- Ran every test and measurement and kept the evidence: Lighthouse, axe, keyboard test,
  Slow 4G runs, screenshots of the empty and error states.
- Added the dish photographs (with `width`, `height` and Thai/English alt text), compressed
  the images, and added the Visit and Contact section with its translations.
- Decided what to keep or skip (for example, which states to test), and made all commits,
  pushes and pull requests.

## Lines I can explain without AI

- `applyFilters()` in `src/script.js`: `trim()`, `toLowerCase()`, `filter()`,
  `matchesCategory && text.includes(query)`, and why `dishes` is not changed.
- The search `input` listener and the category `click` listener
  (`event.target.value`, `button.dataset.category`, `aria-pressed`).
- `if (loadState !== "ready") return;` and what the three load states mean.
- Tailwind: `md:grid-cols-2` (one column on phones, two from 768 px), `hover:` classes,
  `focus-visible:ring-2`, and `aria-pressed:bg-red-700`.

## What I cannot yet explain fully

- The language switch (`applyLanguage()` and the `data-i18n` attributes) line by line.
- `async` / `await` with `try / catch / finally` in `loadDishes()`.
- The details of the focus handling after "Try again" and the `aria-live` regions.

I did not use AI for the Thai text review or the restaurant's content; those come from the
restaurant. The Thai translations were first written with AI help and are not yet reviewed
by a native speaker.