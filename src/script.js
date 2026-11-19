// Your JavaScript goes here.
const DISHES_URL = "data/dishes.json";
const dishListEl = document.getElementById("dish-list");
const searchInputEl = document.getElementById("dish-search");
const filterButtons = document.querySelectorAll("[data-category]");
const statusEl = document.getElementById("dish-status");
const errorBoxEl = document.getElementById("dish-error");
const errorMsgEl = document.getElementById("dish-error-msg");
const retryBtn = document.getElementById("retry-btn");

let dishes = [];
let currentLang = "en"; // C3 sẽ đổi giá trị này
let currentQuery = "";
let currentCategory = "all";
let loadState = "loading";

function renderDishes(list) {
  dishListEl.innerHTML = list
    .map(
      (dish) => `
      <article class="bg-white p-6 rounded-lg shadow border border-gray-100">
        <h3 class="text-xl font-bold text-red-600">${dish["name_" + currentLang]}</h3>
        <p class="mt-2 text-gray-600">${dish["desc_" + currentLang]}</p>
      </article>`
    )
    .join("");
}

function applyFilters() {
  if (loadState !== "ready") return;

  const query = currentQuery.trim().toLowerCase();

  const result = dishes.filter((dish) => {
    const matchesCategory =
      currentCategory === "all" || dish.category === currentCategory;

    const text = (
      dish.name_en + " " + dish.name_th + " " +
      dish.desc_en + " " + dish.desc_th + " " +
      dish.category
    ).toLowerCase();
    return matchesCategory && text.includes(query);
  });

  renderDishes(result);

  if (result.length === 0) {
    statusEl.textContent =
      "No dishes found. Try a different word or choose All.";
  } else {
    statusEl.textContent =
      "Showing " + result.length + " of " + dishes.length + " dishes";
  }
}

async function loadDishes() {
  loadState = "loading";
  errorBoxEl.hidden = true;
  errorMsgEl.textContent = "";
  dishListEl.innerHTML = "";
  dishListEl.setAttribute("aria-busy", "true");
  statusEl.innerHTML =
    '<div class="spinner" aria-hidden="true"></div><p>Loading dishes…</p>';

  try {
    const response = await fetch(DISHES_URL);
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    dishes = await response.json();
    loadState = "ready";
    applyFilters();
  } catch (error) {
    console.error("Could not load dishes:", error);
    loadState = "error";
    statusEl.textContent = "";
    errorMsgEl.textContent =
      "Sorry, we could not load the dishes. Please check your connection and try again.";
    errorBoxEl.hidden = false;
  } finally {
    dishListEl.removeAttribute("aria-busy");
  }
}

searchInputEl.addEventListener("input", (event) => {
  currentQuery = event.target.value;
  applyFilters();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    filterButtons.forEach((b) => {
      b.setAttribute("aria-pressed", String(b === button));
    });

    applyFilters();
  });
});

retryBtn.addEventListener("click", loadDishes);

loadDishes();