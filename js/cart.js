// ============================================
// OuterPedia – Cart Management
// ============================================

let cart = JSON.parse(localStorage.getItem("outerpedia_cart") || "[]");

function saveCart() {
  localStorage.setItem("outerpedia_cart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badges = document.querySelectorAll("#cartBadge");
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  badges.forEach(b => {
    b.textContent = total;
    b.style.display = total > 0 ? "flex" : "none";
  });
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty, checked: true });
  }
  saveCart();
  showToast(`<i class="fa fa-check-circle" style="color:var(--rose)"></i> ${product.name.substring(0, 35)}... ditambahkan ke keranjang!`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCartPage();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCartPage();
}

function toggleWishlist(btn, id) {
  btn.classList.toggle("active");
  showToast(btn.classList.contains("active")
    ? '<i class="fa fa-heart" style="color:var(--rose)"></i> Ditambahkan ke Wishlist'
    : '<i class="fa fa-heart-broken"></i> Dihapus dari Wishlist');
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    if (!item.checked) return sum;
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return p ? sum + (p.price * item.qty) : sum;
  }, 0);
}

function getCheckedCount() {
  return cart.filter(i => i.checked).length;
}

function renderCartPage() {
  const container = document.getElementById("cartContainer");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <i class="fa fa-shopping-cart"></i>
        <h3>Keranjang Kamu Kosong</h3>
        <p>Yuk, temukan produk outdoor favoritmu!</p>
        <a href="../index.html" class="btn-primary" style="display:inline-flex;align-items:center;gap:8px;padding:12px 28px;text-decoration:none;">
          <i class="fa fa-arrow-left"></i> Belanja Sekarang
        </a>
      </div>`;
    updateSummary();
    return;
  }

  // Group by store
  const byStore = {};
  cart.forEach(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return;
    if (!byStore[p.store]) byStore[p.store] = [];
    byStore[p.store].push({ ...item, product: p });
  });

  let html = "";
  Object.entries(byStore).forEach(([store, items]) => {
    const allChecked = items.every(i => i.checked);
    html += `
      <div class="cart-store">
        <div class="cart-store-header">
          <input type="checkbox" ${allChecked ? "checked" : ""} onchange="toggleStore('${store}', this.checked)" />
          <i class="fa fa-store store-icon"></i>
          <span>${store}</span>
        </div>`;
    items.forEach(item => {
      const p = item.product;
      html += `
        <div class="cart-item">
          <input type="checkbox" ${item.checked ? "checked" : ""} onchange="toggleItem(${p.id}, this.checked)" />
          <div class="cart-item-img">
            <img src="${p.image}" alt="${p.name}" />
          </div>
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-variant">Varian: Standard</div>
            <div class="cart-item-price">${formatPrice(p.price)}</div>
            <div class="cart-item-actions">
              <button class="cart-item-action" onclick="toggleWishlistCart(${p.id})"><i class="fa fa-heart"></i> Simpan</button>
              <button class="cart-item-action" onclick="removeFromCart(${p.id})"><i class="fa fa-trash"></i> Hapus</button>
              <div class="qty-control" style="margin-left:auto">
                <button class="qty-btn" onclick="updateQty(${p.id}, -1)">−</button>
                <input class="qty-num" type="number" value="${item.qty}" min="1" onchange="setQty(${p.id}, this.value)" />
                <button class="qty-btn" onclick="updateQty(${p.id}, 1)">+</button>
              </div>
            </div>
          </div>
        </div>`;
    });
    html += `</div>`;
  });

  container.innerHTML = html;
  updateSummary();
}

function toggleItem(id, checked) {
  const item = cart.find(i => i.id === id);
  if (item) { item.checked = checked; saveCart(); updateSummary(); }
}

function toggleStore(store, checked) {
  cart.forEach(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (p && p.store === store) item.checked = checked;
  });
  saveCart();
  renderCartPage();
}

function toggleAll(checked) {
  cart.forEach(item => item.checked = checked);
  saveCart();
  renderCartPage();
}

function setQty(id, val) {
  const item = cart.find(i => i.id === id);
  if (item) { item.qty = Math.max(1, parseInt(val) || 1); saveCart(); updateSummary(); }
}

function toggleWishlistCart(id) {
  showToast('<i class="fa fa-heart" style="color:var(--rose)"></i> Disimpan ke Wishlist');
}

function updateSummary() {
  const totalEl = document.getElementById("summaryTotal");
  const countEl = document.getElementById("summaryCount");
  const shippingEl = document.getElementById("summaryShipping");
  const grandEl = document.getElementById("summaryGrand");
  if (!totalEl) return;

  const total = getCartTotal();
  const count = getCheckedCount();
  const shipping = count > 0 ? 0 : 0;
  const grand = total + shipping;

  totalEl.textContent = total > 0 ? formatPrice(total) : "-";
  if (countEl) countEl.textContent = `(${count} produk)`;
  if (shippingEl) shippingEl.textContent = shipping === 0 && count > 0 ? "GRATIS" : "-";
  if (grandEl) grandEl.textContent = grand > 0 ? formatPrice(grand) : "-";
}

function checkout() {
  if (getCheckedCount() === 0) {
    showToast('<i class="fa fa-exclamation-circle" style="color:orange"></i> Pilih produk terlebih dahulu!');
    return;
  }
  showToast('<i class="fa fa-check-circle" style="color:var(--rose)"></i> Memproses pesananmu...');
  setTimeout(() => {
    showToast('<i class="fa fa-truck" style="color:var(--rose)"></i> Pesanan berhasil dibuat! 🎉');
  }, 2000);
}

// Init badge on load
document.addEventListener("DOMContentLoaded", updateCartBadge);
