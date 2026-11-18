// Your JavaScript goes here.
const DISHES_URL = "data/dishes.json";
const dishListEl = document.getElementById("dish-list");
const searchInputEl = document.getElementById("dish-search");
const filterButtons = document.querySelectorAll("[data-category]");
let currentQuery = "";
let currentCategory = "all";

let dishes = [];        // toàn bộ món sau khi tải
let currentLang = "en"; // C3 sẽ đổi giá trị này

function renderDishes(list) {
  if (list.length === 0) {
    dishListEl.innerHTML = "<p>No dishes found.</p>";
    return;
  }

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

async function loadDishes() {
  try {
    const response = await fetch(DISHES_URL);
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    dishes = await response.json();
    applyFilters();
  } catch (error) {
    console.error("Could not load dishes:", error);
    dishListEl.innerHTML = "<p>Could not load dishes.</p>";
  }
}

function applyFilters() {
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

loadDishes();