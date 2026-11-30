# Tailwind notes (CP4)

The site is styled with Tailwind CSS, loaded from the CDN script in the `<head>` of `index.html`.
Line numbers below refer to `index.html` at the commit I submit. The dish cards are drawn by
`src/script.js` (function `renderDishes`), so their classes are in that file.

## 1. Responsive classes (`md:`)

Tailwind is mobile-first: a class without a prefix applies to every screen, and `md:` applies from
768 px wide and up. On a phone the page is one column; on a tablet or laptop it becomes two columns.

| Line | Element | Class | What changes |
|---|---|---|---|
| 85 | Hero title `<h1>` | `text-3xl md:text-4xl` | Title is larger on wider screens |
| 209 | Dish list `#dish-list` | `grid md:grid-cols-2` | 1 column on phones, 2 columns from `md` |
| 217 | Our Story section | `grid md:grid-cols-2` | Photo and text side by side from `md` |
| 254 | Visit title `<h2>` | `text-2xl md:text-3xl` | Larger title on wider screens |
| 264 | Contact cards | `grid md:grid-cols-2` | Address and phone cards side by side from `md` |

I tested these by opening DevTools device toolbar (Ctrl+Shift+M) and changing the width below and above 768 px.

## 2. Hover states (`hover:`)

| Line | Element | Class |
|---|---|---|
| 39, 43, 47 | Three navigation links | `hover:text-red-600` |
| 96 | "View Menu" button | `hover:bg-yellow-300` |
| 290 | "Get Directions" button | `hover:bg-red-800 transition` |
| 313 | Phone number link | `hover:text-red-700` |
| 322 | "Call Now" button | `hover:bg-red-800 transition` |

## 3. Focus states (`focus-visible:`)

Every link, button and the search box uses the same four classes (16 elements; lines 31, 39, 43, 47,
60, 69, 96, 126, 142, 151, 160, 169, 200, 290, 313, 322):

```
focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2
```

- `focus-visible:` applies only when the user navigates with the keyboard, so mouse clicks show no ring.
- `ring-2 ring-blue-700` draws a 2 px blue ring; `ring-offset-2` leaves a white gap so the ring is visible on red, yellow and green backgrounds.
- `outline-none` removes the browser outline so there is one ring, not two.

The skip link and the `main` element keep their focus rules in `src/style.css` (see section 6).

## 4. Other state variant: `aria-pressed:`

The filter and language buttons change colour with the attribute `aria-pressed`, not with a JavaScript class:

```
bg-white text-gray-800  aria-pressed:bg-red-700 aria-pressed:text-white aria-pressed:border-red-700
```

JavaScript only sets `aria-pressed="true"` or `"false"`; Tailwind does the colour change, and screen readers
also hear which button is selected (lines 60, 69, 142, 151, 160, 169).

## 5. Patterns I reuse at least three times

| Pattern | Times | Where |
|---|---|---|
| **Dish card** | 5 | One template in `renderDishes()` in `src/script.js`: `<article class="dish-card bg-white rounded-lg shadow border border-gray-100 overflow-hidden">` is drawn once for each dish. Image `w-full h-52 object-cover`, text block `p-5`. |
| **Category filter button** | 4 | Lines 142, 151, 160, 169 (All, Stir-fried, Soup, Salad), same class string: `px-4 py-2 rounded border border-gray-500 bg-white text-gray-800 aria-pressed:...` |
| Language button | 2 | Lines 60, 69 |
| Red call-to-action button | 2 | Lines 290, 322 |
| Contact card | 2 | Address and phone cards (`bg-white rounded-xl shadow-sm p-8`) |

The two patterns that meet the "at least three times" rule are the dish card (5) and the filter button (4).

## 6. What is not Tailwind (own CSS in `src/style.css`)

- Fonts (Nunito and Noto Sans Thai), the loading spinner and its animation.
- The skip link position, and a fallback `:focus-visible` outline for elements without Tailwind focus classes.
- The card lift effect (`.dish-card:hover`).