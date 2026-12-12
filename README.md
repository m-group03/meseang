# Meseang Digital Products

Website etalase produk digital + undangan digital. Situs statis (tanpa build), di-host di **Cloudflare Pages** (proyek `meseang`, otomatis terpasang dari `main`).
Aturan alamat ada di `_redirects` dan `_headers`. (`netlify.toml` sisa hosting lama di Netlify, boleh dihapus.)

## Struktur
| Path | Isi |
|---|---|
| `index.html`, `gaya.css`, `produk.js` | Etalase. Kategori dan produk diatur di `produk.js`. |
| `produk.html?p=<slug>` | Templat halaman produk biasa. |
| `sekolah-ku/` | Website Sekolah-Ku (demo, paket, formulir uji coba). |
| `undangan/index.html` | Templat undangan digital (satu file untuk semua undangan). |
| `undangan/data/<slug>.json` | Data satu undangan. |
| `undangan/foto/<slug>/` | Foto pasangan dan galeri. |
| `undangan/musik/` | Musik latar bebas royalti. |
| `_redirects`, `_headers` | Aturan `/undangan/<slug>` → templat undangan (Cloudflare Pages). |

## Membuat undangan baru
1. **Foto:** unggah foto pasangan ke folder `undangan/foto/<slug>/` (di GitHub: buka folder → *Add file* → *Upload files*).
   Saran: JPG/WebP, lebar ±1200 px, maks. ±400 KB per foto. Biasanya: `sampul.jpg`, `pria.jpg`, `wanita.jpg`, `galeri-1.jpg` … `galeri-6.jpg`.
2. **Data:** salin `undangan/data/contoh-andi-sari.json` (tema Islam) atau `contoh-daniel-grace.json` (tema Kristen) menjadi `undangan/data/<slug>.json`.
   `<slug>` huruf kecil, angka, tanda hubung (mis. `rudi-ayu`).
3. Ganti isinya:
   - `gaya` (desain): `lengkung` (bawaan, foto dalam bingkai melengkung), `penuh` (foto memenuhi layar dengan gradien di bawah teks), atau `editorial` (foto persegi di atas, nama besar rata kiri). Contoh: `contoh-rizky-nadia` (penuh), `contoh-kevin-angel` (editorial).
   - `tema`: `islam`, `kristen`, atau `umum` (mengatur salam dan pilihan kehadiran).
   - Desain `penuh`: foto mengisi bagian atas layar, teks di bawahnya. `posisi_foto` (opsional, mis. `"50% 20%"`) mengatur bagian foto yang tampil: angka kedua kecil = bagian atas foto, besar = bagian bawah (bawaan `50% 30%`). Pakai foto sampul tegak (portrait) beresolusi baik; `foto_pita` (opsional) untuk foto lebar di belakang ayat, bila kosong memakai foto galeri pertama.
   - `foto_sampul`, `mempelai[].foto`, `galeri[]`: alamat foto, mis. `/undangan/foto/rudi-ayu/sampul.jpg`. Hapus bila tidak ada.
   - `acara[]`: tanggal ISO dengan zona waktu WITA, mis. `2027-02-14T08:00:00+08:00`.
   - `kisah[]`: bab kisah cinta (boleh dihapus). `amplop[]`: rekening (boleh dihapus).
   - `musik`: `/undangan/musik/lembut.mp3` (musik bebas royalti bawaan) atau file MP3 lain yang boleh dipakai. Hapus bila tanpa musik.
   - `warna`: `utama`, `aksen`, `latar`.
4. Hapus baris `"contoh": true`.
5. Commit ke `main` → Cloudflare Pages memasang otomatis → bagikan
   `https://meseang.pages.dev/undangan/<slug>?untuk=Nama+Tamu` (`?to=` juga bisa).

## Buku tamu (Supabase)
Ucapan dan konfirmasi kehadiran disimpan di Supabase proyek **Meseang** (`wqulchqfsdgltdvrowlh`):
- Tabel `undangan` (daftar slug) dan `ucapan_undangan` tertutup untuk umum; browser hanya memanggil fungsi `ambil_buku_tamu` dan `kirim_ucapan`.
- Undangan baru terdaftar otomatis saat ucapan pertama masuk.
- Menutup buku tamu: `update public.undangan set aktif = false where slug = '<slug>';`
- Menghapus ucapan tidak pantas: Supabase → Table Editor → `ucapan_undangan`.
- Batas kiriman: nama sama maks. 3 per 10 menit, satu undangan maks. 300 per jam.

## Mencoba di komputer
```
python3 -m http.server 8000
```
Buka `http://localhost:8000/undangan/?u=contoh-andi-sari&untuk=Pak+Rahmat` (di komputer pakai `?u=` karena aturan `_redirects` tidak berlaku).

## Pembayaran
Sementara lewat WhatsApp 0812-4647-3002.
