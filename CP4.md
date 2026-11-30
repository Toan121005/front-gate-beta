# CP4 Submission – ROOTED: Originate

- **Project:** AIU Front Gate Restaurant Website
- **Student:** Nguyen Huu Toan
- **Repository Link:** https://github.com/Frontend-Web-Development-2026/it363-project-toan121005
- **Live Beta URL:** https://toan121005.github.io/front-gate-beta/
- **Branch:** `main`
- **Commit to Grade:** ef9e4576551d6750eaab2defc2f9ec41732f1b65

---

# 1. Tailwind CSS Usage

The site is styled with Tailwind CSS, loaded from the CDN script in the `<head>` of `index.html`. Line numbers below refer to `index.html` at the graded commit. The dish cards are rendered dynamically by `renderDishes()` in `src/script.js`, so their classes live in that file.

## 1.1 Responsive Classes (`md:`)
Tailwind is mobile-first: unprefixed classes apply to all screen sizes, while `md:` applies from `768px` wide and up (shifting single-column mobile layouts into two-column layouts on tablets and desktops).

| Line | Element | Tailwind Class | Responsive Behavior |
| :--- | :--- | :--- | :--- |
| 85 | Hero title `<h1>` | `text-3xl md:text-4xl` | Increases heading size on screens $\ge 768\text{px}$ |
| 209 | Dish list `#dish-list` | `grid md:grid-cols-2` | 1 column on mobile, 2 columns from `md` |
| 217 | Our Story section | `grid md:grid-cols-2` | Stacks image and text on mobile; side-by-side from `md` |
| 254 | Visit title `<h2>` | `text-2xl md:text-3xl` | Increases section title size on wider screens |
| 264 | Contact cards wrapper | `grid md:grid-cols-2` | Stacks Address and Phone cards on mobile; side-by-side from `md` |

*Verified using browser DevTools device toolbar (`Ctrl+Shift+M`) below and above `768px`.*

## 1.2 Hover & Focus States (`hover:` and `focus-visible:`)

**Hover States (`hover:`):**
- **Lines 39, 43, 47** (Navigation links): `hover:text-red-600`
- **Line 96** ("View Menu" CTA button): `hover:bg-yellow-300`
- **Line 290** ("Get Directions" button): `hover:bg-red-800 transition`
- **Line 313** (Phone number link): `hover:text-red-700`
- **Line 322** ("Call Now" button): `hover:bg-red-800 transition`

**Keyboard Focus States (`focus-visible:`):**
Every link, button, and the search input (16 elements across lines 31, 39, 43, 47, 60, 69, 96, 126, 142, 151, 160, 169, 200, 290, 313, 322) shares the same accessible focus ring classes:
```text
focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2