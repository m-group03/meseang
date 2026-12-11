// Data etalase Meseang Digital Products.
// - KATEGORI: jenis produk yang ditawarkan. "siap: true" bila sudah bisa dipesan.
// - PRODUK: tambah produk baru cukup dengan menambah satu objek.
//   Produk yang punya website sendiri (seperti Sekolah-Ku): isi "halaman".
//   Produk biasa: kosongkan "halaman"; halamannya otomatis di /produk.html?p=<slug>
//   memakai isi "gambar", "deskripsi", "isi", dan "harga".
window.WA_MESEANG = "6281246473002";

window.KATEGORI = [
  { id: "langganan", nama: "Langganan aplikasi", ket: "Aplikasi siap pakai yang dibayar bulanan atau tahunan, sudah termasuk pembaruan.", warna: "#BFE3FF", siap: true },
  { id: "undangan", nama: "Undangan digital", ket: "Template undangan pernikahan, aqiqah, dan acara lain, atau dibuatkan sesuai pesanan.", warna: "#FFD3E2", siap: true },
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
  },
  {
    slug: "undangan-pernikahan",
    kategori: "undangan",
    nama: "Undangan Pernikahan",
    jenis: "Undangan digital",
    ringkas: "Undangan digital yang dibagikan lewat WhatsApp. Nama tamu tampil di sampul, ada hitung mundur, peta lokasi, simpan ke kalender, konfirmasi kehadiran, dan tanda kasih.",
    deskripsi: [
      "Undangan pernikahan digital yang dibagikan lewat tautan WhatsApp. Setiap tamu menerima tautan dengan namanya sendiri, jadi sampul langsung menyapa \"Kepada Yth.\" sesuai nama tamu.",
      "Warna bisa disesuaikan dengan tema acara. Data dan foto Anda kirim lewat WhatsApp, undangan siap dibagikan setelah Anda setujui."
    ],
    isi: [
      "Sampul dengan nama tamu",
      "Profil kedua mempelai dan orang tua",
      "Hitung mundur ke hari acara",
      "Akad dan resepsi: waktu, tempat, tombol peta, simpan ke kalender",
      "Konfirmasi kehadiran dan ucapan, terkirim ke WhatsApp keluarga",
      "Tanda kasih dengan tombol salin nomor rekening (opsional)"
    ],
    harga: "Harga sesuai paket, tanyakan lewat WhatsApp",
    gambar: ["/gambar/undangan-contoh.webp"],
    halaman: "",
    demo: "/undangan/contoh-andi-sari?untuk=Tamu+Undangan",
    labelDemo: "Lihat contoh undangan"
  }
];
