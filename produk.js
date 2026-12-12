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
    ringkas: "Undangan digital dengan foto pasangan, nama tamu di sampul, kisah cinta, galeri, musik, peta lokasi, dan buku tamu yang ucapannya tampil langsung.",
    deskripsi: [
      "Undangan pernikahan digital yang dibagikan lewat tautan WhatsApp. Setiap tamu menerima tautan dengan namanya sendiri, jadi sampul langsung menyapa \"Kepada Yth.\" sesuai nama tamu.",
      "Warna bisa disesuaikan dengan tema acara. Data dan foto Anda kirim lewat WhatsApp, undangan siap dibagikan setelah Anda setujui."
    ],
    isi: [
      "Sampul dengan foto pasangan dan nama tamu",
      "Foto dan profil kedua mempelai",
      "Pilihan tema Islami atau Kristiani (atau umum)",
      "Hitung mundur, waktu dan tempat acara, tombol peta, simpan ke kalender",
      "Kisah cinta dan galeri foto",
      "Buku tamu: ucapan dan jumlah tamu hadir tampil langsung di undangan",
      "Musik latar dan tanda kasih dengan tombol salin rekening (opsional)"
    ],
    harga: "Harga sesuai paket, tanyakan lewat WhatsApp",
    gambar: ["/gambar/undangan-contoh.webp"],
    halaman: "",
    demo: "/undangan/contoh-andi-sari?untuk=Tamu+Undangan",
    labelDemo: "Lihat contoh undangan",
    // Pilihan tema: tampil sebagai kartu di halaman produk, masing-masing dengan contoh dan tombol pesan.
    pilihan: [
      { nama: "Tema Islami", ket: "Salam pembuka, ayat Al-Qur'an, akad nikah dan resepsi.", gambar: "/undangan/foto/contoh-andi-sari/sampul.svg", warna: "#4F6B57", contoh: "/undangan/contoh-andi-sari?untuk=Tamu+Undangan" },
      { nama: "Tema Kristiani", ket: "Salam kasih, ayat Alkitab, pemberkatan nikah dan resepsi.", gambar: "/undangan/foto/contoh-daniel-grace/sampul.svg", warna: "#3E4E66", contoh: "/undangan/contoh-daniel-grace?untuk=Tamu+Undangan" }
    ]
  }
];
