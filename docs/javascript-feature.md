# Two JavaScript features (CP4)

Both features are in **`src/script.js`**. They share one function, `applyFilters()`, so the page always
shows the dishes that match the search word and the selected category together.

## Feature 1: Dish search

**File:** `src/script.js` (the `input` listener on `searchInputEl`, and `applyFilters()`)

The user types a word, in English or Thai, into the "Search dishes" box.
The page shows only the dishes whose name, description or category contains that word, reports "Showing X of 5 dishes", and shows "No dishes found" when nothing matches.

How it works:
1. The `input` event runs every time the user types. `event.target.value` is the text in the box and is saved in the variable `currentQuery`.
2. `applyFilters()` cuts spaces with `.trim()` and makes the word lowercase with `.toLowerCase()`.
3. `dishes.filter(...)` keeps a dish only if its text (English and Thai name, description and category joined into one lowercase string) `.includes(query)`.
4. The result is drawn by `renderDishes()`, and the message in the status area is set (`showing` or `empty`).
5. The original `dishes` array is never changed, so clearing the box shows all 5 dishes again.

## Feature 2: Category filter

**File:** `src/script.js` (the `click` listener on `filterButtons`, and `applyFilters()`)

The user presses All, Stir-fried, Soup or Salad.
The page shows only the dishes of that category together with any word in the search box, and marks the pressed button with `aria-pressed` so its colour changes.

How it works:
1. Each button has `data-category`; on click, `button.dataset.category` is saved in `currentCategory`.
2. A loop sets `aria-pressed` to `"true"` on the pressed button and `"false"` on the others (`String(b === button)`). The Tailwind class `aria-pressed:bg-red-700` changes the colour.
3. `applyFilters()` computes `matchesCategory` (`currentCategory === "all"` or the dish category equals it) and keeps a dish only if `matchesCategory && text.includes(query)`.
4. Search and filter work together because both go through the same function and the same two state variables, `currentQuery` and `currentCategory`.

## Data and states used by both

- `dishes` is filled once by `loadDishes()`, which fetches `data/dishes.json`.
- `loadState` is `"loading"`, `"ready"` or `"error"`. `applyFilters()` starts with `if (loadState !== "ready") return;`, so typing while the data is still loading or after an error does nothing wrong.
- Messages for empty, loading and error come from the `TEXT` object in both English and Thai.