# Three interactions (CP2)

All interactions are in `src/script.js` (logic) and `index.html` (buttons, input, status areas).
Data comes from `data/dishes.json`.

## 1. Language switch (EN / ไทย)

The user presses the **EN** or **ไทย** button in the header.
The page changes all its text, the dish names, descriptions and image alt texts, and the `lang` of the page to the chosen language while keeping the current search word and category, and the loading, empty and error messages also appear in that language.

## 2. Dish search

The user types a word, in English or Thai, into the "Search dishes" box.
The page shows only the dishes that match and reports "Showing X of 5 dishes", or shows the empty message "No dishes found. Try a different word or choose All." when nothing matches.

## 3. Category filter

The user presses one of the buttons **All**, **Stir-fried**, **Soup** or **Salad**.
The page shows only the dishes of that category (together with any word typed in the search box), marks the pressed button with `aria-pressed`, and shows the empty message when no dish fits both.

## Loading, empty and error states

| State | When it happens | What the user sees | How I tested it |
|---|---|---|---|
| **Loading** | First visit, slow network, or after pressing "Try again" | A spinner and "Loading dishes…" in a live region; typing in the search box does nothing until the data is ready | DevTools Network throttling "Slow 4G" |
| **Empty** | Search word or category matches no dish (for example `xyz`, or Soup + `pad`) | "No dishes found. Try a different word or choose All." | Typed `xyz`; pressed Soup and typed `pad` |
| **Error** | `dishes.json` cannot be loaded | A red box "Sorry, we could not load the dishes…" with a **Try again** button; focus returns to the button if it fails again | DevTools "Block request URL" on `dishes.json`, then unblocked and pressed Try again |

All three messages are translated to Thai, and are announced to screen readers through `role="status"` and `role="alert"`.

Evidence: `docs/screenshots/loading-slow4g.png`, `docs/screenshots/empty-state.png`, `docs/screenshots/error-state.png`