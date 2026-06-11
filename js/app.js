// ============================================
// OuterPedia – Main App Logic
// ============================================

// ---- TOAST ----
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.innerHTML = msg;
  el.classList.add("show");
  clearTimeout(el._timeout);
  el._timeout = setTimeout(() => el.classList.remove("show"), 3000);
}

// ---- HERO SLIDER ----
let currentSlide = 0;
function goSlide(idx) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".dot");
  slides.forEach(s => s.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));
  if (slides[idx]) { slides[idx].classList.add("active"); currentSlide = idx; }
  if (dots[idx]) dots[idx].classList.add("active");
}
setInterval(() => {
  const slides = document.querySelectorAll(".hero-slide");
  if (slides.length > 0) goSlide((currentSlide + 1) % slides.length);
}, 5000);

// ---- CATEGORY DROPDOWN ----
function toggleCategory() {
  const dd = document.getElementById("catDropdown");
  if (dd) dd.classList.toggle("open");
}
document.addEventListener("click", (e) => {
  const dd = document.getElementById("catDropdown");
  const btn = document.querySelector(".btn-kategori");
  if (dd && !dd.contains(e.target) && btn && !btn.contains(e.target)) {
    dd.classList.remove("open");
  }
});

// ---- SEARCH ----
function handleSearch() {
  const val = document.getElementById("searchInput")?.value.trim();
  if (!val) return;
  showToast(`<i class="fa fa-search" style="color:var(--rose)"></i> Mencari "<strong>${val}</strong>"...`);
}
document.getElementById("searchInput")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

// ---- FLASH SALE TIMER ----
function startTimer() {
  const end = Date.now() + (8 * 3600 + 45 * 60 + 30) * 1000;
  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const hEl = document.getElementById("hours");
    const mEl = document.getElementById("minutes");
    const sEl = document.getElementById("seconds");
    if (hEl) hEl.textContent = String(h).padStart(2, "0");
    if (mEl) mEl.textContent = String(m).padStart(2, "0");
    if (sEl) sEl.textContent = String(s).padStart(2, "0");
    if (diff > 0) setTimeout(tick, 1000);
  }
  tick();
}

// ---- RENDER PRODUCTS ----
let visibleCount = 8;
let currentFilter = "all";

function renderFlashSale() {
  const el = document.getElementById("flashSaleProducts");
  if (!el) return;
  el.innerHTML = FLASH_PRODUCTS.map(p => createProductCard(p)).join("");
}

function renderMainProducts() {
  const el = document.getElementById("mainProducts");
  if (!el) return;
  let filtered = currentFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === currentFilter);
  el.innerHTML = filtered.slice(0, visibleCount).map(p => createProductCard(p)).join("");
}

function filterProducts(cat, btn) {
  currentFilter = cat;
  visibleCount = 8;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderMainProducts();
}

function loadMore() {
  visibleCount += 4;
  renderMainProducts();
}

function scrollToProducts() {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
  renderFlashSale();
  renderMainProducts();
  startTimer();
  updateCartBadge();
});
