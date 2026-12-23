# Pasaraya — Social Commerce PWA

Template marketplace premium berbahasa Indonesia, dibangun dengan React + Vite. Termasuk katalog, filter kategori, pencarian, favorit, keranjang interaktif, halaman pesanan demo, modal akun, aset SVG lokal, manifest, dan service worker.

## 1. Persyaratan
- Node.js 18+ (disarankan Node.js 20 LTS)
- npm

## 2. Menjalankan secara lokal
```bash
npm install
npm run dev
```
Buka URL yang ditampilkan Vite (biasanya http://localhost:5173).

## 3. Build production
```bash
npm run build
npm run preview
```
Hasil build berada di folder `dist/`.

## 4. Instal sebagai PWA
Service worker didaftarkan saat build production. Deploy ke hosting dengan HTTPS (Vercel, Netlify, atau server HTTPS), lalu buka situs melalui Chrome/Edge dan pilih **Install app / Tambahkan ke layar utama**. PWA tidak dapat diinstal dari mode dev biasa; gunakan build/preview atau deployment HTTPS.

## 5. Struktur proyek
```text
public/
  assets/              # ikon aplikasi dan ilustrasi produk SVG lokal
  manifest.webmanifest
  sw.js                # cache shell dan fallback offline
src/
  components/
  data/products.js     # data katalog demo
  App.jsx              # UI dan interaksi marketplace
  main.jsx
  styles.css
index.html
vite.config.js
```

## 6. Mengubah konten
- Edit katalog di `src/data/products.js`.
- Ganti ilustrasi di `public/assets/product-*.svg`.
- Ubah warna, tipografi, dan breakpoint di `src/styles.css`.
- Nama brand dan metadata dapat diubah pada `index.html` serta `public/manifest.webmanifest`.

## 7. Status integrasi
Ini adalah **frontend starter/demo**, bukan sistem transaksi produksi. Data keranjang dan favorit masih state lokal (akan reset saat halaman dimuat ulang). Tombol checkout dan autentikasi memberi pesan demo. Untuk produksi, integrasikan:
- Backend/API dan database untuk akun, produk, stok, toko, pesanan, dan ulasan.
- Payment gateway (mis. Midtrans/Xendit) dengan verifikasi server-side.
- Rajaongkir/Biteship atau layanan logistik untuk ongkir dan pelacakan.
- Upload gambar ke object storage.
- Role-based access untuk pembeli, penjual, dan admin.
- Validasi, rate limiting, audit log, kebijakan privasi, dan pengujian keamanan.

Jangan menaruh secret/API key di frontend. Semua operasi pembayaran dan perubahan status pesanan harus diverifikasi di backend.

## 8. Catatan aset
Semua ilustrasi produk dan ikon pada template ini adalah SVG lokal buatan untuk starter project; tidak memerlukan hotlink gambar eksternal. Font Google Fonts memerlukan koneksi internet; fallback sans-serif/serif tetap tersedia jika offline.
