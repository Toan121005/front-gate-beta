
const DISHES_URL = "data/dishes.json";

const dishListEl = document.getElementById("dish-list");
const searchInputEl = document.getElementById("dish-search");
const filterButtons = document.querySelectorAll("[data-category]");
const statusEl = document.getElementById("dish-status");
const errorBoxEl = document.getElementById("dish-error");
const errorMsgEl = document.getElementById("dish-error-msg");
const retryBtn = document.getElementById("retry-btn");
const langButtons = document.querySelectorAll("[data-lang]");

let dishes = [];
let currentLang = "en";
let currentQuery = "";
let currentCategory = "all";
let loadState = "loading";

const TEXT = {
  en: {
    page_title: "Front Gate – Thai Food Heritage",
    meta_description: "Discover five traditional Thai dishes and the family food heritage of Front Gate Restaurant near AIU in Muak Lek.",

    skip: "Skip to main content",

    nav_dishes: "Dishes",
    nav_story: "Our Story",
    nav_visit: "Contact",

    hero_title: "Muak Lek Traditional Thai Food",
    hero_text: "Five signature dishes and stories from the family restaurant near the university gate.",
    hero_cta: "View Menu",

    dishes_title: "Five Core Dishes",

    search_label: "Search dishes",
    search_placeholder: "e.g. Pad Thai, ผัดไทย, soup",

    filter_label: "Filter dishes by category",

    cat_all: "All",
    "cat_stir-fried": "Stir-fried",
    cat_soup: "Soup",
    cat_salad: "Salad",

    retry: "Try again",

    story_title: "Our Story",

    story_p1: "For over 35 years, our family has cooked traditional Thai dishes right outside the university front gate. These recipes have been passed down from generation to generation at the family kitchen table.",

    story_p2: "Every dish is prepared fresh using local ingredients from Muak Lek to give students and visitors a taste of home.",

    story_alt: "The family kitchen at Front Gate",

    // Visit & Contact
    visit_title: "Visit the Restaurant",

    visit_text: "We welcome you to visit Front Gate Restaurant near AIU Gate, Muak Lek, Saraburi.",

    address_title: "Restaurant Address",

    address_text: "Near AIU Gate, Muak Lek, Saraburi, Thailand",

    directions_btn: "Get Directions",

    phone_title: "Contact by Phone",

    call_btn: "Call Now",

    footer_text: "IT363 Project – Front Gate Website © 2026",

    loading: "Loading dishes…",

    empty: "No dishes found. Try a different word or choose All.",

    showing: (count, total) =>
      "Showing " + count + " of " + total + " dishes",

    error: "Sorry, we could not load the dishes. Please check your connection and try again.",
  },

  th: {
    page_title: "Front Gate – มรดกอาหารไทย",

    meta_description: "ค้นพบห้าเมนูอาหารไทยดั้งเดิมและมรดกอาหารของครอบครัวจากร้าน Front Gate ใกล้มหาวิทยาลัย AIU ในมวกเหล็ก",

    skip: "ข้ามไปยังเนื้อหาหลัก",

    nav_dishes: "เมนูอาหาร",
    nav_story: "เรื่องราวของเรา",
    nav_visit: "ติดต่อเรา",

    hero_title: "อาหารไทยดั้งเดิมแห่งมวกเหล็ก",

    hero_text: "ห้าเมนูเด่นและเรื่องราวจากร้านอาหารของครอบครัวใกล้ประตูมหาวิทยาลัย",

    hero_cta: "ดูเมนู",

    dishes_title: "ห้าเมนูหลัก",

    search_label: "ค้นหาเมนู",

    search_placeholder: "เช่น ผัดไทย, Pad Thai, ซุป",

    filter_label: "กรองเมนูตามประเภท",

    cat_all: "ทั้งหมด",
    "cat_stir-fried": "ผัด",
    cat_soup: "ซุป",
    cat_salad: "สลัด",

    retry: "ลองอีกครั้ง",

    story_title: "เรื่องราวของเรา",

    story_p1: "ครอบครัวของเราทำอาหารไทยดั้งเดิมอยู่หน้าประตูมหาวิทยาลัยมากว่า 35 ปี สูตรอาหารเหล่านี้สืบทอดกันมาหลายรุ่นที่โต๊ะอาหารในครัวของครอบครัว",

    story_p2: "ทุกเมนูปรุงสดใหม่จากวัตถุดิบท้องถิ่นของมวกเหล็ก เพื่อให้นักศึกษาและผู้มาเยือนได้ลิ้มรสเหมือนอยู่บ้าน",

    story_alt: "ครัวของครอบครัวที่ Front Gate",

    // Visit & Contact
    visit_title: "มาเยี่ยมร้านของเรา",

    visit_text: "ยินดีต้อนรับสู่ร้าน Front Gate ใกล้ประตูมหาวิทยาลัย AIU อำเภอมวกเหล็ก จังหวัดสระบุรี",

    address_title: "ที่อยู่ร้านอาหาร",

    address_text: "ใกล้ประตูมหาวิทยาลัย AIU อำเภอมวกเหล็ก จังหวัดสระบุรี ประเทศไทย",

    directions_btn: "ดูเส้นทาง",

    phone_title: "ติดต่อทางโทรศัพท์",

    call_btn: "โทรเลย",

    footer_text: "โครงการ IT363 – เว็บไซต์ Front Gate © 2026",

    loading: "กำลังโหลดเมนู…",

    empty: "ไม่พบเมนูที่ค้นหา ลองใช้คำอื่นหรือเลือก ทั้งหมด",

    showing: (count, total) =>
      "แสดง " + count + " จาก " + total + " เมนู",

    error: "ขออภัย ไม่สามารถโหลดเมนูได้ กรุณาตรวจสอบการเชื่อมต่อแล้วลองใหม่อีกครั้ง",
  },
};

function t(key) {
  return TEXT[currentLang][key];
}

// Render dish cards
function renderDishes(list) {
  dishListEl.innerHTML = list
    .map(
      (dish) => `
      <article class="dish-card bg-white rounded-lg shadow border border-gray-100 overflow-hidden">

        <img
          src="${dish.image}"
          alt="${dish["alt_" + currentLang]}"
          class="dish-image w-full h-52 object-cover"
          loading="lazy"
          width="${dish.width}"
          height="${dish.height}"
        >

        <div class="p-5">

          <h3 class="dish-name text-xl font-bold text-red-600">
            ${dish["name_" + currentLang]}
          </h3>

          <p class="dish-description mt-2 text-gray-600 leading-relaxed">
            ${dish["desc_" + currentLang]}
          </p>

        </div>
      </article>`
    )
    .join("");
}

// Search and category filtering
function applyFilters() {
  if (loadState !== "ready") return;

  const query = currentQuery.trim().toLowerCase();

  const result = dishes.filter((dish) => {
    const matchesCategory =
      currentCategory === "all" || dish.category === currentCategory;

    const text = (
      dish.name_en + " " +
      dish.name_th + " " +
      dish.desc_en + " " +
      dish.desc_th + " " +
      dish.category
    ).toLowerCase();

    return matchesCategory && text.includes(query);
  });

  renderDishes(result);

  statusEl.textContent =
    result.length === 0
      ? t("empty")
      : t("showing")(result.length, dishes.length);
}

// Loading state
function showLoading() {
  loadState = "loading";

  errorBoxEl.hidden = true;
  errorMsgEl.textContent = "";

  dishListEl.innerHTML = "";

  dishListEl.setAttribute("aria-busy", "true");

  statusEl.innerHTML =
    '<div class="spinner" aria-hidden="true"></div><p>' +
    t("loading") +
    "</p>";
}

// Error state
function showError() {
  loadState = "error";

  statusEl.textContent = "";

  errorMsgEl.textContent = t("error");

  errorBoxEl.hidden = false;
}

// Apply selected language
function applyLanguage() {
  document.documentElement.lang = currentLang;

  document.title = t("page_title");

  const metaDescription = document.querySelector(
    'meta[name="description"]'
  );

  if (metaDescription) {
    metaDescription.content = t("meta_description");
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = t(el.dataset.i18nAlt);
  });

  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nLabel));
  });

  langButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.lang === currentLang)
    );
  });

  if (loadState === "ready") {
    applyFilters();
  } else if (loadState === "error") {
    showError();
  } else {
    showLoading();
  }
}

// Load dishes from JSON
async function loadDishes(fromRetry = false) {
  showLoading();

  if (fromRetry) {
    statusEl.focus();
  }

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

    showError();

    if (fromRetry) {
      retryBtn.focus();
    }

  } finally {
    dishListEl.removeAttribute("aria-busy");
  }
}

// Search event
searchInputEl.addEventListener("input", (event) => {
  currentQuery = event.target.value;

  applyFilters();
});

// Category filter events
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    filterButtons.forEach((b) => {
      b.setAttribute("aria-pressed", String(b === button));
    });

    applyFilters();
  });
});

// Language switch events
langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentLang = button.dataset.lang;

    applyLanguage();
  });
});

// Retry event
retryBtn.addEventListener("click", () => {
  loadDishes(true);
});

// Initial loading
loadDishes();
