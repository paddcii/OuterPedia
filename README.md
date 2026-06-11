# OuterPedia 🏕️
**Platform E-Commerce Perlengkapan Outdoor**

---

## 📁 Struktur Folder

```
OuterPedia/
├── index.html              # Homepage utama
├── css/
│   ├── style.css           # Stylesheet utama (layout, hero, produk, dll)
│   └── components.css      # Stylesheet komponen (cart, profile, form)
├── js/
│   ├── data.js             # Data produk & fungsi render
│   ├── cart.js             # Logika keranjang belanja (localStorage)
│   └── app.js              # Logika utama (slider, timer, filter, dll)
└── pages/
    ├── cart.html           # Halaman keranjang belanja
    └── profile.html        # Halaman profil pengguna
```

---

## 🎨 Desain

- **Palet warna**: Hitam dominan (`#0a0a0a`, `#111`, `#1a1a1a`) + Merah Mawar (`#c0143c`, `#e8194a`)
- **Font**: Bebas Neue (heading/display) + Inter (body)
- **Gaya**: Dark mode modern, aksen merah mawar, clean dan premium

---

## ✨ Fitur

### Homepage (`index.html`)
- Hero banner dengan auto-slide
- Navigasi kategori dropdown
- Flash sale dengan countdown timer real-time
- Kategori visual dengan gambar outdoor
- Grid produk dengan filter (Semua / Tenda / Hiking / Survival / Pakaian)
- Banner promo 3-kolom
- Strip brand resmi
- Footer lengkap

### Keranjang (`pages/cart.html`)
- Tampilan item per toko
- Checkbox pilih item/semua
- Kontrol jumlah (+/-)
- Kode promo (coba: `OUTER25`)
- Ringkasan harga real-time
- Data tersimpan di localStorage

### Profil (`pages/profile.html`)
- Sidebar navigasi lengkap
- Tab: Biodata, Alamat, Pembayaran, Transaksi, Keamanan
- Form biodata dengan field terverifikasi
- Toggle safe mode
- Riwayat transaksi
- Pengaturan keamanan & 2FA

---

## 🚀 Cara Membuka

Buka `index.html` di browser langsung, atau gunakan Live Server di VS Code untuk pengalaman terbaik.

---

© 2025 OuterPedia Indonesia
