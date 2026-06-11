// ============================================
// OuterPedia – Product & Store Data
// ============================================

const PRODUCTS = [
  {
    id: 1,
    name: "Tenda Camping Dome 4 Person Waterproof Double Layer UV Protection",
    price: 899000,
    originalPrice: 1499000,
    discount: 40,
    rating: 4.8,
    reviews: 1243,
    store: "AlpineGear Official",
    location: "Jakarta Selatan",
    category: "tent",
    badge: "HOT",
    image: "https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=400&q=80"
  },
  {
    id: 2,
    name: "Sepatu Hiking Trail Pro Waterproof Sole Anti Slip Outdoor",
    price: 675000,
    originalPrice: 950000,
    discount: 29,
    rating: 4.7,
    reviews: 892,
    store: "TrailMaster Store",
    location: "Bandung",
    category: "hiking",
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&q=80"
  },
  {
    id: 3,
    name: "Ransel Hiking 60L Osprey Series Waterproof Carry System",
    price: 1250000,
    originalPrice: 1800000,
    discount: 31,
    rating: 4.9,
    reviews: 654,
    store: "OutdoorNation",
    location: "Surabaya",
    category: "hiking",
    badge: "TERLARIS",
    image: "https://images.unsplash.com/photo-1524146128017-b9dd0bfd2778?w=400&q=80"
  },
  {
    id: 4,
    name: "Survival Kit Emergency 18in1 Paracord Knife Firestarter Compass",
    price: 185000,
    originalPrice: 299000,
    discount: 38,
    rating: 4.6,
    reviews: 2310,
    store: "SurvivalDepot",
    location: "Yogyakarta",
    category: "survival",
    badge: "HOT",
    image: "https://images.unsplash.com/photo-1563299796-17596ed6b017?w=400&q=80"
  },
  {
    id: 5,
    name: "Jaket Gunung Windbreaker Waterproof Fleece Lining Outdoor",
    price: 425000,
    originalPrice: 650000,
    discount: 35,
    rating: 4.7,
    reviews: 789,
    store: "VerticalClothing",
    location: "Malang",
    category: "apparel",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80"
  },
  {
    id: 6,
    name: "Trekking Pole Aluminum Adjustable Anti Shock Folding 2pcs",
    price: 320000,
    originalPrice: 480000,
    discount: 33,
    rating: 4.5,
    reviews: 423,
    store: "AlpineGear Official",
    location: "Jakarta Selatan",
    category: "hiking",
    badge: null,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80"
  },
  {
    id: 7,
    name: "Headlamp LED 1000 Lumen Waterproof USB Rechargeable Motion Sensor",
    price: 135000,
    originalPrice: 200000,
    discount: 32,
    rating: 4.6,
    reviews: 1876,
    store: "GearLite Official",
    location: "Semarang",
    category: "survival",
    badge: "HEMAT",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80"
  },
  {
    id: 8,
    name: "Sleeping Bag Ultralight -10°C 4 Season Outdoor Camping Kompres",
    price: 545000,
    originalPrice: 799000,
    discount: 32,
    rating: 4.8,
    reviews: 567,
    store: "CampingWorld",
    location: "Bandung",
    category: "tent",
    badge: null,
    image: "https://images.unsplash.com/photo-1527576539890-dfa815648363?w=400&q=80"
  },
  {
    id: 9,
    name: "Kaos Dry Fit Quick Dry Breathable UPF 50+ Trail Running",
    price: 159000,
    originalPrice: 250000,
    discount: 36,
    rating: 4.4,
    reviews: 1123,
    store: "VerticalClothing",
    location: "Malang",
    category: "apparel",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=400&q=80"
  },
  {
    id: 10,
    name: "Kompor Gas Portable Ultralight Backpacking Piezo Ignition",
    price: 245000,
    originalPrice: 380000,
    discount: 35,
    rating: 4.7,
    reviews: 934,
    store: "SurvivalDepot",
    location: "Yogyakarta",
    category: "survival",
    badge: "FLASH",
    image: "https://images.unsplash.com/photo-1499744937866-d7e566a20a61?w=400&q=80"
  },
  {
    id: 11,
    name: "Harness Climbing Full Body Safety Rappelling Carabiner Set",
    price: 750000,
    originalPrice: 1100000,
    discount: 32,
    rating: 4.9,
    reviews: 321,
    store: "ClimbZone Pro",
    location: "Jakarta Utara",
    category: "hiking",
    badge: "RESMI",
    image: "https://images.unsplash.com/photo-1516592673884-4a382d1124c2?w=400&q=80"
  },
  {
    id: 12,
    name: "Water Bottle Insulated 1000ml Stainless Steel Keep Cold 24h",
    price: 189000,
    originalPrice: 280000,
    discount: 32,
    rating: 4.6,
    reviews: 2087,
    store: "HydroGear ID",
    location: "Depok",
    category: "survival",
    badge: null,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80"
  }
];

const FLASH_PRODUCTS = PRODUCTS.slice(0, 6).map(p => ({
  ...p,
  discount: p.discount + 10,
  price: Math.floor(p.originalPrice * 0.5)
}));

function formatPrice(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = "";
  for (let i = 0; i < full; i++) s += '<i class="fa fa-star"></i>';
  if (half) s += '<i class="fa fa-star-half-alt"></i>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) s += '<i class="fa fa-star" style="opacity:0.25"></i>';
  return s;
}

function createProductCard(p, showAddCart = true) {
  const badgeHTML = p.badge ? `<div class="product-badge${p.badge === 'NEW' ? ' badge-new' : ''}">${p.badge}</div>` : "";
  return `
    <div class="product-card" data-category="${p.category}" data-id="${p.id}">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${badgeHTML}
        <button class="product-wishlist" onclick="toggleWishlist(this, ${p.id})" title="Wishlist">
          <i class="fa fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <div class="product-store">${p.store}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${renderStars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString("id-ID")})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">${formatPrice(p.price)}</span>
          <span class="product-discount">${p.discount}%</span>
        </div>
        <div class="product-orig">${formatPrice(p.originalPrice)}</div>
        <div class="product-location"><i class="fa fa-map-marker-alt" style="color:var(--rose)"></i> ${p.location}</div>
        ${showAddCart ? `<button class="btn-add-cart" onclick="addToCart(${p.id})"><i class="fa fa-cart-plus"></i> + Keranjang</button>` : ""}
      </div>
    </div>`;
}
