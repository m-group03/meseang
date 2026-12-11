# Meseang Digital Products

Website etalase produk digital + undangan digital. Situs statis (tanpa build), di-host di Netlify proyek **meseang** (https://meseang.netlify.app).

## Struktur
| Path | Isi |
|---|---|
| `index.html`, `gaya.css`, `produk.js` | Etalase. Kategori dan produk diatur di `produk.js`. |
| `produk.html?p=<slug>` | Templat halaman produk biasa. |
| `sekolah-ku/` | Website Sekolah-Ku (demo, paket, formulir uji coba). |
| `undangan/index.html` | Templat undangan digital (satu file untuk semua undangan). |
| `undangan/data/<slug>.json` | Data satu undangan. |
| `netlify.toml` | Aturan `/undangan/<slug>` → templat undangan. |

## Membuat undangan baru
1. Salin `undangan/data/contoh-andi-sari.json` menjadi `undangan/data/<slug>.json` (huruf kecil, angka, tanda hubung; mis. `rudi-ayu`).
2. Ganti isinya: judul, mempelai, acara (tanggal ISO dengan zona waktu, mis. `2027-02-14T08:00:00+08:00`), nomor WhatsApp RSVP, rekening (boleh dihapus), warna.
3. Hapus baris `"contoh": true`.
4. Commit → Netlify memasang otomatis (bila repo sudah disambungkan) → bagikan:
   `https://meseang.netlify.app/undangan/<slug>?untuk=Nama+Tamu`

Nama di `?untuk=` muncul di sampul ("Kepada Yth.") dan terisi di formulir konfirmasi.

## Mencoba di komputer
```
python3 -m http.server 8000
```
Buka `http://localhost:8000/undangan/?u=contoh-andi-sari&untuk=Pak+Rahmat` (di komputer pakai `?u=` karena aturan Netlify tidak berlaku).

## Pembayaran
Sementara lewat WhatsApp 0812-4647-3002.
