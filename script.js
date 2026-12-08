/* =========================================================
   HouseWorld — Main Application Logic & Catalog (script.js)
   ========================================================= */

const COUNTRIES_DATA = [
  { name: "O‘zbekiston", flag: "🇺🇿", cities: ["Toshkent", "Samarqand", "Buxoro"] },
  { name: "AQSH", flag: "🇺🇸", cities: ["Nyu-York", "Los-Anjeles", "Mayami"] },
  { name: "Buyuk Britaniya", flag: "🇬🇧", cities: ["London", "Manchester", "Edinburg"] },
  { name: "Germaniya", flag: "🇩🇪", cities: ["Berlin", "Myunxen", "Frankfurt"] },
  { name: "Fransiya", flag: "🇫🇷", cities: ["Parij", "Nitssa", "Lion"] },
  { name: "Italiya", flag: "🇮🇹", cities: ["Milan", "Rim", "Florenziya"] },
  { name: "Ispaniya", flag: "🇪🇸", cities: ["Barselona", "Madrid", "Marbelya"] },
  { name: "Turkiya", flag: "🇹🇷", cities: ["Istanbul", "Antaliya", "Anqara"] },
  { name: "BAA", flag: "🇦🇪", cities: ["Dubay", "Abu-Dabi", "Sharja"] },
  { name: "Saudiya Arabistoni", flag: "🇸🇦", cities: ["Ar-Riyod", "Jidda", "Al-Xobar"] },
  { name: "Qatar", flag: "🇶🇦", cities: ["Doha", "Lusayl"] },
  { name: "Yaponiya", flag: "🇯🇵", cities: ["Tokio", "Osaka", "Kioto"] },
  { name: "Janubiy Koreya", flag: "🇰🇷", cities: ["Seul", "Pusan"] },
  { name: "Xitoy", flag: "🇨🇳", cities: ["Shanxay", "Pekin", "Shenchjen"] },
  { name: "Hindiston", flag: "🇮🇳", cities: ["Mumbay", "Bangalor", "Yangi Dehli"] },
  { name: "Kanada", flag: "🇨🇦", cities: ["Toronto", "Vankuver", "Monreal"] },
  { name: "Avstraliya", flag: "🇦🇺", cities: ["Sidney", "Melburn"] },
  { name: "Shveysariya", flag: "🇨🇭", cities: ["Syurix", "Jeneva"] },
  { name: "Shvetsiya", flag: "🇸🇪", cities: ["Stokgolm", "Gyoteborg"] },
  { name: "Norvegiya", flag: "🇳🇴", cities: ["Oslo", "Bergen"] },
  { name: "Niderlandiya", flag: "🇳🇱", cities: ["Amsterdam", "Rotterdam"] },
  { name: "Polsha", flag: "🇵🇱", cities: ["Varshava", "Krakov"] },
  { name: "Rossiya", flag: "🇷🇺", cities: ["Moskva", "Sankt-Peterburg"] },
  { name: "Singapur", flag: "🇸🇬", cities: ["Singapur"] },
  { name: "Malayziya", flag: "🇲🇾", cities: ["Kuala-Lumpur", "Penang"] },
  { name: "Tailand", flag: "🇹🇭", cities: ["Bangkok", "Pxuket"] }
];

const PROPERTY_TYPES = [
  "Zamonaviy ko‘p qavatli domlar",
  "Hashamatli penthouse uylar",
  "Kottejlar",
  "Villalar",
  "Bir xonali kvartiralar",
  "Ikki xonali kvartiralar",
  "Uch xonali kvartiralar",
  "Oilaviy uylar",
  "Premium apartamentlar",
  "Studiya kvartiralar"
];

const PROPERTY_IMAGES = {
  "Zamonaviy ko‘p qavatli domlar": [
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
  ],
  "Hashamatli penthouse uylar": [
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
  ],
  "Kottejlar": [
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1000&q=80"
  ],
  "Villalar": [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80"
  ],
  "Bir xonali kvartiralar": [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80"
  ],
  "Ikki xonali kvartiralar": [
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80"
  ],
  "Uch xonali kvartiralar": [
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80"
  ],
  "Oilaviy uylar": [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
  ],
  "Premium apartamentlar": [
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80"
  ],
  "Studiya kvartiralar": [
    "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=80"
  ]
};

const CONDITIONS = ["Yevrota’mir", "Dizaynerlik ta’miri", "Yangi qurilgan", "Tayyor kalit"];

// 182 ta uy-joydan iborat katalog generatori (26 davlat, 10 tur)
function generatePropertiesCatalog() {
  const list = [];
  let idCounter = 1;

  COUNTRIES_DATA.forEach((countryObj, cIdx) => {
    const countForCountry = cIdx < 6 ? 8 : 7; // 6*8 + 20*7 = 188 ta uy
    for (let i = 0; i < countForCountry; i++) {
      const type = PROPERTY_TYPES[(idCounter + i) % PROPERTY_TYPES.length];
      const city = countryObj.cities[i % countryObj.cities.length];
      const deal = (idCounter + cIdx) % 3 === 0 ? "Ijaraga beriladi" : "Sotiladi";
      const condition = CONDITIONS[(idCounter + i) % CONDITIONS.length];

      let rooms = 2;
      if (type.includes("Bir xonali") || type.includes("Studya") || type.includes("Studiy")) rooms = 1;
      else if (type.includes("Ikki xonali")) rooms = 2;
      else if (type.includes("Uch xonali")) rooms = 3;
      else if (type.includes("Kottej") || type.includes("Oilaviy")) rooms = 4 + (i % 2);
      else if (type.includes("Villa") || type.includes("penthouse")) rooms = 5 + (i % 2);
      else rooms = 2 + (i % 3);

      const area = rooms * 34 + ((idCounter * 11) % 45) + (type.includes("Villa") ? 140 : 0);
      const floor = type.includes("Villa") || type.includes("Kottej") || type.includes("Oilaviy")
        ? `1–${2 + (i % 2)} (Mulk)`
        : `${2 + ((idCounter * 3) % 28)}-qavat`;

      const baseMultiplier = 1 + ((cIdx * 7 + i * 3) % 18) * 0.14;
      let price = 0;
      if (deal === "Sotiladi") {
        const rawSale = Math.round((area * 1850 * baseMultiplier) / 1000) * 1000;
        price = Math.max(65000, rawSale);
      } else {
        const rawRent = Math.round((area * 16 * baseMultiplier) / 50) * 50;
        price = Math.max(650, rawRent);
      }

      const imgs = PROPERTY_IMAGES[type] || PROPERTY_IMAGES["Zamonaviy ko‘p qavatli domlar"];
      const image = imgs[i % imgs.length];

      const shortType = type.replace("Zamonaviy ", "").replace("Hashamatli ", "");
      const title = `${city} ${shortType} #${100 + idCounter}`;

      list.push({
        id: idCounter,
        title,
        country: countryObj.name,
        flag: countryObj.flag,
        city,
        type,
        deal,
        price,
        rooms,
        area,
        floor,
        condition,
        image,
        popular: idCounter % 4 === 0,
        bestseller: idCounter % 5 === 0,
        premium: price >= 320000 || type.includes("penthouse") || type.includes("Villa") || type.includes("Premium"),
        isNew: idCounter > 155,
        description: `${countryObj.name}ning ${city} shahrida joylashgan ${type.toLowerCase()}. Maydoni ${area} m², ${rooms} xonali, holati — ${condition.toLowerCase()}. Xalqaro standartlarga mos infratuzilma, xavfsizlik va qulay transport bog‘lamalariga ega.`
      });

      idCounter++;
    }
  });

  return list;
}

const PROPERTIES = generatePropertiesCatalog();

// State & LocalStorage helpers
const STORAGE_KEYS = {
  cart: "hw_cart_v1",
  favorites: "hw_favorites_v1",
  theme: "hw_theme_v1",
  user: "hw_user_v1"
};

let state = {
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.cart) || "[]"),
  favorites: JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]"),
  theme: localStorage.getItem(STORAGE_KEYS.theme) || "light",
  user: JSON.parse(localStorage.getItem(STORAGE_KEYS.user) || "null"),
  filters: {
    search: "",
    country: "all",
    city: "all",
    type: "all",
    deal: "all",
    rooms: "all",
    sort: "default"
  },
  currentPage: 1,
  perPage: 9,
  activeCollection: "popular",
  carouselIndex: 0,
  carouselTimer: null
};

// Format price
function formatPrice(prop) {
  const formatted = "$" + prop.price.toLocaleString("en-US");
  return prop.deal === "Ijaraga beriladi" ? `${formatted} / oy` : formatted;
}

// Toast notification
function showToast(message, icon = "fa-circle-check") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(24px)";
    toast.style.transition = "0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// Save & Sync badges
function saveState() {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
  updateBadges();
}

function updateBadges() {
  document.getElementById("cartCount").textContent = state.cart.length;
  document.getElementById("favCount").textContent = state.favorites.length;
  const authText = document.getElementById("authBtnText");
  if (state.user) {
    authText.textContent = state.user.firstName;
  } else {
    authText.textContent = "Ro‘yxatdan o‘tish";
  }
}

// Theme toggle
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const icon = document.getElementById("themeIcon");
  if (theme === "dark") {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
}

// Carousel setup
function initCarousel() {
  const featured = PROPERTIES.filter((p) => p.premium).slice(0, 5);
  const track = document.getElementById("carouselTrack");
  const dotsWrap = document.getElementById("carouselDots");

  track.innerHTML = featured
    .map(
      (item) => `
      <div class="carousel-slide">
        <img src="${item.image}" alt="${item.title}" />
        <div class="carousel-overlay">
          <div class="container">
            <div class="carousel-caption">
              <span class="slide-kicker"><i class="fa-solid fa-crown"></i> ${item.flag} ${item.country}, ${item.city} • ${item.deal}</span>
              <h1>${item.title}</h1>
              <p>${item.type} • ${item.rooms} xona • ${item.area} m² • ${item.condition}</p>
              <div class="slide-price-row">
                <span class="slide-price">${formatPrice(item)}</span>
                <button type="button" class="btn btn-primary" onclick="openDetailModal(${item.id})">
                  <i class="fa-solid fa-eye"></i> Batafsil ko‘rish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  dotsWrap.innerHTML = featured
    .map(
      (_, idx) =>
        `<button type="button" class="carousel-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slayd ${idx + 1}"></button>`
    )
    .join("");

  dotsWrap.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slide));
      restartCarouselTimer();
    });
  });

  document.getElementById("prevSlide").addEventListener("click", () => {
    goToSlide((state.carouselIndex - 1 + featured.length) % featured.length);
    restartCarouselTimer();
  });

  document.getElementById("nextSlide").addEventListener("click", () => {
    goToSlide((state.carouselIndex + 1) % featured.length);
    restartCarouselTimer();
  });

  startCarouselTimer(featured.length);
}

function goToSlide(index) {
  state.carouselIndex = index;
  document.getElementById("carouselTrack").style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === index);
  });
}

function startCarouselTimer(total) {
  clearInterval(state.carouselTimer);
  state.carouselTimer = setInterval(() => {
    goToSlide((state.carouselIndex + 1) % total);
  }, 4800);
}

function restartCarouselTimer() {
  const total = document.querySelectorAll(".carousel-slide").length;
  if (total) startCarouselTimer(total);
}

// Populate select dropdowns
function initFilterOptions() {
  const countrySelect = document.getElementById("filterCountry");
  const typeSelect = document.getElementById("filterType");

  COUNTRIES_DATA.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.name;
    opt.textContent = `${c.flag} ${c.name}`;
    countrySelect.appendChild(opt);
  });

  PROPERTY_TYPES.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    typeSelect.appendChild(opt);
  });

  updateCityDropdown("all");
}

function updateCityDropdown(selectedCountry) {
  const citySelect = document.getElementById("filterCity");
  citySelect.innerHTML = `<option value="all">Barcha shaharlar</option>`;

  let cities = [];
  if (selectedCountry === "all") {
    COUNTRIES_DATA.forEach((c) => cities.push(...c.cities));
    cities = [...new Set(cities)];
  } else {
    const found = COUNTRIES_DATA.find((c) => c.name === selectedCountry);
    if (found) cities = found.cities;
  }

  cities.forEach((city) => {
    const opt = document.createElement("option");
    opt.value = city;
    opt.textContent = city;
    citySelect.appendChild(opt);
  });

  citySelect.value = "all";
  state.filters.city = "all";
}

// Filtering & Sorting
function getFilteredProperties() {
  const { search, country, city, type, deal, rooms, sort } = state.filters;

  let result = PROPERTIES.filter((p) => {
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${p.title} ${p.country} ${p.city} ${p.type}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (country !== "all" && p.country !== country) return false;
    if (city !== "all" && p.city !== city) return false;
    if (type !== "all" && p.type !== type) return false;
    if (deal !== "all" && p.deal !== deal) return false;
    if (rooms !== "all") {
      if (rooms === "5+") {
        if (p.rooms < 5) return false;
      } else if (p.rooms !== Number(rooms)) {
        return false;
      }
    }
    return true;
  });

  if (sort === "price-asc") {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  return result;
}

// Property Card HTML
function renderPropertyCard(prop) {
  const isFav = state.favorites.includes(prop.id);
  const inCart = state.cart.includes(prop.id);
  const dealClass = prop.deal === "Sotiladi" ? "badge-deal-sale" : "badge-deal-rent";

  return `
    <article class="property-card">
      <div class="property-img-wrap">
        <img src="${prop.image}" alt="${prop.title}" loading="lazy" />
        <div class="property-badges">
          <span class="badge-pill ${dealClass}">${prop.deal}</span>
          <span class="badge-pill badge-condition">${prop.condition}</span>
        </div>
        <button
          type="button"
          class="fav-float-btn ${isFav ? "active" : ""}"
          onclick="toggleFavorite(${prop.id})"
          title="${isFav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo‘shish"}"
          aria-label="Sevimlilarga qo‘shish"
        >
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
      </div>

      <div class="property-body">
        <div class="property-type-label">${prop.type}</div>
        <h3 class="property-title">${prop.title}</h3>
        <div class="property-location">
          <i class="fa-solid fa-location-dot"></i>
          <span>${prop.flag} ${prop.country}, ${prop.city}</span>
        </div>

        <div class="property-specs">
          <span><i class="fa-solid fa-door-open"></i> ${prop.rooms} xona</span>
          <span><i class="fa-solid fa-ruler-combined"></i> ${prop.area} m²</span>
          <span><i class="fa-solid fa-layer-group"></i> ${prop.floor}</span>
        </div>

        <div class="property-price-box">
          <div class="property-price">${formatPrice(prop)}</div>
        </div>

        <div class="property-actions">
          <button type="button" class="btn-detail" onclick="openDetailModal(${prop.id})">
            Batafsil ma'lumot
          </button>
          <button
            type="button"
            class="btn-cart-add"
            onclick="addToCart(${prop.id})"
            title="Savatchaga qo‘shish"
          >
            <i class="fa-solid ${inCart ? "fa-check" : "fa-cart-plus"}"></i>
            ${inCart ? "Savatchada" : "Savatcha"}
          </button>
        </div>
      </div>
    </article>
  `;
}

// Render Catalog & Pagination
function renderCatalog() {
  const filtered = getFilteredProperties();
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / state.perPage));

  if (state.currentPage > totalPages) state.currentPage = 1;

  const start = (state.currentPage - 1) * state.perPage;
  const pageItems = filtered.slice(start, start + state.perPage);

  document.getElementById("resultsCountText").innerHTML =
    `<strong>${totalItems}</strong> ta uy topildi (sahifa ${state.currentPage} / ${totalPages})`;

  const grid = document.getElementById("propertiesGrid");
  if (pageItems.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i class="fa-regular fa-building"></i>
        <h3>Mos uy-joy topilmadi</h3>
        <p>Filter parametrlarini o‘zgartirib ko‘ring yoki filterni tozalang.</p>
      </div>
    `;
  } else {
    grid.innerHTML = pageItems.map(renderPropertyCard).join("");
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const bar = document.getElementById("paginationBar");
  if (totalPages <= 1) {
    bar.innerHTML = "";
    return;
  }

  let html = `
    <button type="button" class="page-btn" ${state.currentPage === 1 ? "disabled" : ""} onclick="changePage(${state.currentPage - 1})">
      <i class="fa-solid fa-chevron-left"></i>
    </button>
  `;

  const maxVisible = 7;
  let startPage = Math.max(1, state.currentPage - 3);
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    html += `
      <button type="button" class="page-btn ${i === state.currentPage ? "active" : ""}" onclick="changePage(${i})">
        ${i}
      </button>
    `;
  }

  html += `
    <button type="button" class="page-btn" ${state.currentPage === totalPages ? "disabled" : ""} onclick="changePage(${state.currentPage + 1})">
      <i class="fa-solid fa-chevron-right"></i>
    </button>
  `;

  bar.innerHTML = html;
}

function changePage(page) {
  state.currentPage = page;
  renderCatalog();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
}

// Collections (Popular, Bestseller, Premium, New)
function renderCollections() {
  const grid = document.getElementById("collectionsGrid");
  let list = [];

  if (state.activeCollection === "popular") {
    list = PROPERTIES.filter((p) => p.popular).slice(0, 6);
  } else if (state.activeCollection === "bestseller") {
    list = PROPERTIES.filter((p) => p.bestseller).slice(0, 6);
  } else if (state.activeCollection === "premium") {
    list = PROPERTIES.filter((p) => p.premium).slice(0, 6);
  } else if (state.activeCollection === "new") {
    list = PROPERTIES.filter((p) => p.isNew).slice(0, 6);
  }

  grid.innerHTML = list.map(renderPropertyCard).join("");
}

// 26+ Countries Grid
function renderCountriesGrid() {
  const grid = document.getElementById("countriesGrid");
  grid.innerHTML = COUNTRIES_DATA.map((c) => {
    const count = PROPERTIES.filter((p) => p.country === c.name).length;
    return `
      <button type="button" class="country-card" onclick="selectCountryFromGrid('${c.name.replace(/'/g, "\\'")}')">
        <div class="country-left">
          <span class="country-flag">${c.flag}</span>
          <div>
            <span class="country-name">${c.name}</span>
            <span class="country-count">${count} ta uy • ${c.cities.join(", ")}</span>
          </div>
        </div>
        <i class="fa-solid fa-arrow-right country-arrow"></i>
      </button>
    `;
  }).join("");
}

function selectCountryFromGrid(countryName) {
  const countrySelect = document.getElementById("filterCountry");
  countrySelect.value = countryName;
  state.filters.country = countryName;
  updateCityDropdown(countryName);
  state.currentPage = 1;
  renderCatalog();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  showToast(`${countryName} bo‘yicha uylar ko‘rsatilmoqda`, "fa-earth-americas");
}

// Favorites & Cart actions
function toggleFavorite(id) {
  const idx = state.favorites.indexOf(id);
  const prop = PROPERTIES.find((p) => p.id === id);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast(`"${prop.title}" sevimlilardan olib tashlandi`, "fa-heart-crack");
  } else {
    state.favorites.push(id);
    showToast(`"${prop.title}" sevimlilarga qo‘shildi`, "fa-heart");
  }
  saveState();
  renderCatalog();
  renderCollections();
  renderFavoritesModal();
}

function addToCart(id) {
  const prop = PROPERTIES.find((p) => p.id === id);
  if (!state.cart.includes(id)) {
    state.cart.push(id);
    saveState();
    showToast(`"${prop.title}" savatchaga qo‘shildi`, "fa-bag-shopping");
  } else {
    showToast(`"${prop.title}" allaqachon savatchada`, "fa-circle-info");
  }
  renderCatalog();
  renderCollections();
  renderCartModal();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((itemId) => itemId !== id);
  saveState();
  renderCatalog();
  renderCollections();
  renderCartModal();
  showToast("Uy savatchadan o‘chirildi", "fa-trash");
}

function renderCartModal() {
  const listEl = document.getElementById("cartItemsList");
  const footerEl = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4>Savatcha bo‘sh</h4>
        <p>Katalogdan o‘zingizga ma’qul uylarni savatchaga qo‘shing.</p>
      </div>
    `;
    footerEl.innerHTML = "";
    return;
  }

  const items = state.cart.map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  listEl.innerHTML = items
    .map(
      (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.title}" />
        <div>
          <div class="drawer-item-title">${item.title}</div>
          <div class="drawer-item-sub">${item.flag} ${item.country}, ${item.city} • ${item.deal}</div>
          <div class="drawer-item-price">${formatPrice(item)}</div>
        </div>
        <button type="button" class="remove-item-btn" onclick="removeFromCart(${item.id})" aria-label="O‘chirish">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `
    )
    .join("");

  footerEl.innerHTML = `
    <div class="cart-total-row">
      <span>Tanlangan uylar: ${items.length} ta</span>
      <span>Jami: $${total.toLocaleString("en-US")}</span>
    </div>
    <button type="button" class="btn btn-primary btn-full" onclick="checkoutCart()">
      <i class="fa-solid fa-check-double"></i> Buyurtma berish
    </button>
  `;
}

function checkoutCart() {
  if (state.cart.length === 0) return;
  const count = state.cart.length;
  state.cart = [];
  saveState();
  renderCatalog();
  renderCollections();
  renderCartModal();
  closeModal("cartModal");
  showToast(`${count} ta uy bo‘yicha buyurtma qabul qilindi! Menejerimiz bog‘lanadi.`, "fa-champagne-glasses");
}

function renderFavoritesModal() {
  const favEl = document.getElementById("favoritesList");
  if (state.favorites.length === 0) {
    favEl.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-heart"></i>
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Yurakcha tugmasi orqali uylarni saqlab qo‘ying.</p>
      </div>
    `;
    return;
  }

  const items = state.favorites.map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean);
  favEl.innerHTML = items
    .map(
      (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.title}" />
        <div>
          <div class="drawer-item-title">${item.title}</div>
          <div class="drawer-item-sub">${item.flag} ${item.country}, ${item.city} • ${item.rooms} xona</div>
          <div class="drawer-item-price">${formatPrice(item)}</div>
        </div>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn btn-sm btn-primary" onclick="addToCart(${item.id})">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
          <button type="button" class="remove-item-btn" onclick="toggleFavorite(${item.id})" aria-label="Olib tashlash">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

// Detail Modal
function openDetailModal(id) {
  const prop = PROPERTIES.find((p) => p.id === id);
  if (!prop) return;

  const isFav = state.favorites.includes(prop.id);
  const content = document.getElementById("detailModalContent");

  content.innerHTML = `
    <div class="detail-grid">
      <img src="${prop.image}" alt="${prop.title}" class="detail-img" />
      <div>
        <span class="section-tag">${prop.flag} ${prop.country}, ${prop.city}</span>
        <h2 style="font-size:1.55rem; margin:8px 0;">${prop.title}</h2>
        <p style="color:var(--text-secondary); font-size:0.92rem;">${prop.description}</p>

        <div class="detail-specs-list">
          <div class="detail-spec-box"><span>Uy turi</span><strong>${prop.type}</strong></div>
          <div class="detail-spec-box"><span>Bitim turi</span><strong>${prop.deal}</strong></div>
          <div class="detail-spec-box"><span>Xonalar / Maydon</span><strong>${prop.rooms} xona • ${prop.area} m²</strong></div>
          <div class="detail-spec-box"><span>Qavat / Holati</span><strong>${prop.floor} • ${prop.condition}</strong></div>
        </div>

        <div style="font-size:1.5rem; font-weight:800; color:var(--primary); margin-bottom:16px;">
          ${formatPrice(prop)}
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button type="button" class="btn btn-primary" onclick="addToCart(${prop.id}); closeModal('detailModal');">
            <i class="fa-solid fa-cart-plus"></i> Savatchaga qo‘shish
          </button>
          <button type="button" class="btn btn-outline" onclick="toggleFavorite(${prop.id}); openDetailModal(${prop.id});">
            <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i> ${isFav ? "Sevimlida" : "Sevimlilarga"}
          </button>
        </div>
      </div>
    </div>
  `;

  openModal("detailModal");
}

// Modal helpers
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.remove("open");
  el.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Form Validation Helpers
function setFieldError(input, msg) {
  input.classList.add("invalid");
  const small = input.parentElement.querySelector(".error-msg");
  if (small) small.textContent = msg;
}

function clearFieldError(input) {
  input.classList.remove("invalid");
  const small = input.parentElement.querySelector(".error-msg");
  if (small) small.textContent = "";
}

function bindEvents() {
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
    showToast(state.theme === "dark" ? "Tun rejimi yoqildi" : "Kun rejimi yoqildi", "fa-palette");
  });

  // Mobile Hamburger
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("active");
    });
  });

  // Navbar scroll shadow
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 12);
  });

  // Search & Filter Events
  document.getElementById("quickSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.filters.search = document.getElementById("searchName").value;
    state.currentPage = 1;
    renderCatalog();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("searchName").addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  document.getElementById("filterCountry").addEventListener("change", (e) => {
    state.filters.country = e.target.value;
    updateCityDropdown(e.target.value);
    state.currentPage = 1;
    renderCatalog();
  });

  document.getElementById("filterCity").addEventListener("change", (e) => {
    state.filters.city = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  document.getElementById("filterType").addEventListener("change", (e) => {
    state.filters.type = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  document.getElementById("filterDeal").addEventListener("change", (e) => {
    state.filters.deal = e.target.value;
    syncDealPills(e.target.value);
    state.currentPage = 1;
    renderCatalog();
  });

  document.getElementById("filterRooms").addEventListener("change", (e) => {
    state.filters.rooms = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  document.getElementById("filterSort").addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    state.currentPage = 1;
    renderCatalog();
  });

  document.querySelectorAll(".pill-btn").forEach((pill) => {
    pill.addEventListener("click", () => {
      const dealVal = pill.dataset.deal;
      state.filters.deal = dealVal;
      document.getElementById("filterDeal").value = dealVal;
      syncDealPills(dealVal);
      state.currentPage = 1;
      renderCatalog();
    });
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.filters = {
      search: "",
      country: "all",
      city: "all",
      type: "all",
      deal: "all",
      rooms: "all",
      sort: "default"
    };
    document.getElementById("searchName").value = "";
    document.getElementById("filterCountry").value = "all";
    updateCityDropdown("all");
    document.getElementById("filterType").value = "all";
    document.getElementById("filterDeal").value = "all";
    document.getElementById("filterRooms").value = "all";
    document.getElementById("filterSort").value = "default";
    syncDealPills("all");
    state.currentPage = 1;
    renderCatalog();
    showToast("Barcha filterlar tozalandi", "fa-rotate-left");
  });

  // Footer quick property type links
  document.querySelectorAll("[data-quick-type]").forEach((link) => {
    link.addEventListener("click", () => {
      const t = link.dataset.quickType;
      state.filters.type = t;
      document.getElementById("filterType").value = t;
      state.currentPage = 1;
      renderCatalog();
    });
  });

  // Collection tabs
  document.querySelectorAll(".collection-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".collection-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.activeCollection = tab.dataset.collection;
      renderCollections();
    });
  });

  // Modals open/close
  document.getElementById("cartBtn").addEventListener("click", () => {
    renderCartModal();
    openModal("cartModal");
  });

  document.getElementById("favoritesBtn").addEventListener("click", () => {
    renderFavoritesModal();
    openModal("favoritesModal");
  });

  document.getElementById("openAuthBtn").addEventListener("click", () => {
    openModal("authModal");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
    }
  });

  // Register <-> Login switch
  document.getElementById("switchToLoginBtn").addEventListener("click", () => {
    document.getElementById("registerView").hidden = true;
    document.getElementById("loginView").hidden = false;
  });

  document.getElementById("switchToRegisterBtn").addEventListener("click", () => {
    document.getElementById("loginView").hidden = true;
    document.getElementById("registerView").hidden = false;
  });

  // Register Form Validation
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fn = document.getElementById("regFirstName");
    const ln = document.getElementById("regLastName");
    const em = document.getElementById("regEmail");
    const ph = document.getElementById("regPhone");
    const pw = document.getElementById("regPassword");
    const cpw = document.getElementById("regConfirmPassword");
    const successEl = document.getElementById("registerSuccess");

    [fn, ln, em, ph, pw, cpw].forEach(clearFieldError);
    successEl.hidden = true;

    let valid = true;
    if (fn.value.trim().length < 2) {
      setFieldError(fn, "Ism kamida 2 ta harfdan iborat bo‘lsin.");
      valid = false;
    }
    if (ln.value.trim().length < 2) {
      setFieldError(ln, "Familiya kamida 2 ta harfdan iborat bo‘lsin.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) {
      setFieldError(em, "To‘g‘ri email manzil kiriting.");
      valid = false;
    }
    if (ph.value.trim().replace(/\D/g, "").length < 9) {
      setFieldError(ph, "Telefon raqamini to‘liq kiriting.");
      valid = false;
    }
    if (pw.value.length < 6) {
      setFieldError(pw, "Parol kamida 6 ta belgidan iborat bo‘lsin.");
      valid = false;
    }
    if (cpw.value !== pw.value || !cpw.value) {
      setFieldError(cpw, "Parollar bir-biriga mos kelmadi.");
      valid = false;
    }

    if (!valid) return;

    state.user = {
      firstName: fn.value.trim(),
      lastName: ln.value.trim(),
      email: em.value.trim()
    };
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(state.user));
    updateBadges();

    successEl.textContent = `Tabriklaymiz, ${state.user.firstName}! Siz muvaffaqiyatli ro‘yxatdan o‘tdingiz.`;
    successEl.hidden = false;
    showToast(`Xush kelibsiz, ${state.user.firstName}!`, "fa-user-check");
    e.target.reset();
  });

  // Login Form Validation
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const em = document.getElementById("loginEmail");
    const pw = document.getElementById("loginPassword");
    const successEl = document.getElementById("loginSuccess");

    [em, pw].forEach(clearFieldError);
    successEl.hidden = true;

    let valid = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) {
      setFieldError(em, "Email formati noto‘g‘ri.");
      valid = false;
    }
    if (pw.value.length < 6) {
      setFieldError(pw, "Parol kamida 6 ta belgi bo‘lsin.");
      valid = false;
    }

    if (!valid) return;

    const namePart = em.value.split("@")[0];
    state.user = {
      firstName: namePart.charAt(0).toUpperCase() + namePart.slice(1),
      email: em.value.trim()
    };
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(state.user));
    updateBadges();

    successEl.textContent = `Hisobga kirdingiz: ${state.user.email}`;
    successEl.hidden = false;
    showToast("Tizimga muvaffaqiyatli kirdingiz!", "fa-right-to-bracket");
  });

  // Contact Form Validation
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const subject = document.getElementById("contactSubject");
    const message = document.getElementById("contactMessage");
    const successEl = document.getElementById("contactSuccess");

    [name, email, subject, message].forEach(clearFieldError);
    successEl.hidden = true;

    let valid = true;
    if (name.value.trim().length < 2) {
      setFieldError(name, "Ismingizni kiriting.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setFieldError(email, "Yaroqli email kiriting.");
      valid = false;
    }
    if (subject.value.trim().length < 3) {
      setFieldError(subject, "Mavzuni kiriting.");
      valid = false;
    }
    if (message.value.trim().length < 10) {
      setFieldError(message, "Xabar kamida 10 ta belgidan iborat bo‘lsin.");
      valid = false;
    }

    if (!valid) return;

    successEl.textContent = "Xabaringiz yuborildi! Mutaxassislarimiz tez orada siz bilan bog‘lanishadi.";
    successEl.hidden = false;
    showToast("Xabar muvaffaqiyatli yuborildi!", "fa-paper-plane");
    e.target.reset();
  });
}

function syncDealPills(dealVal) {
  document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.deal === dealVal);
  });
}

// Scroll Reveal Observer
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  updateBadges();

  document.getElementById("totalCatalogStat").textContent = `${PROPERTIES.length}+`;
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  initFilterOptions();
  initCarousel();
  renderCatalog();
  renderCollections();
  renderCountriesGrid();
  bindEvents();
  initScrollReveal();

  window.addEventListener("load", () => {
    document.getElementById("preloader").classList.add("hidden");
  });
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 600);
});