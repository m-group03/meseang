// Data etalase Meseang Digital Products.
// - KATEGORI: jenis produk yang ditawarkan. "siap: true" bila sudah bisa dipesan.
// - PRODUK: tambah produk baru cukup dengan menambah satu objek.
//   Produk yang punya website sendiri (seperti Sekolah-Ku): isi "halaman".
//   Produk biasa: kosongkan "halaman"; halamannya otomatis di /produk.html?p=<slug>
//   memakai isi "gambar", "deskripsi", "isi", dan "harga".
window.WA_MESEANG = "6281246473002";

window.KATEGORI = [
  { id: "langganan", nama: "Langganan aplikasi", ket: "Aplikasi siap pakai yang dibayar bulanan atau tahunan, sudah termasuk pembaruan.", warna: "#BFE3FF", siap: true },
  { id: "undangan", nama: "Undangan digital", ket: "Template undangan pernikahan, aqiqah, dan acara lain, atau dibuatkan sesuai pesanan.", warna: "#FFD3E2", siap: false },
  { id: "website", nama: "Template website", ket: "Website siap pakai untuk usaha, sekolah, dan profil pribadi. Tinggal ganti isi.", warna: "#C9F0D9", siap: false },
  { id: "aplikasi", nama: "Template aplikasi", ket: "Kode aplikasi siap dikembangkan, dibeli sekali dan jadi milik Anda.", warna: "#FFE6A8", siap: false }
];

window.PRODUK = [
  {
    slug: "sekolah-ku",
    kategori: "langganan",
    nama: "Sekolah-Ku",
    jenis: "Langganan aplikasi",
    ringkas: "Aplikasi sekolah untuk TK sampai SMK. Jadwal, absensi, tugas, ujian, rapor, penerimaan siswa baru, dan portal orang tua ada di satu tempat.",
    harga: "Uji coba gratis 14 hari, lalu paket Standar atau Pro",
    gambar: ["/sekolah-ku/layar/beranda-guru.webp"],
    halaman: "/sekolah-ku/",
    demo: "https://sekolah-ku-id.vercel.app/coba?peran=guru"
  }
];
