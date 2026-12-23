// Data etalase produk digital Olpivandrey.
// - KATEGORI: jenis produk yang ditawarkan. "siap: true" bila sudah bisa dipesan.
// - PRODUK: tambah produk baru cukup dengan menambah satu objek.
//   Produk yang punya website sendiri (seperti Sekolah-Ku): isi "halaman".
//   Produk biasa: kosongkan "halaman"; halamannya otomatis di /produk.html?p=<slug>
//   memakai isi "gambar", "deskripsi", "isi", dan "harga".
window.WA_MESEANG = "6281246473002";

window.KATEGORI = [
  { id: "langganan", nama: "Langganan aplikasi", ket: "Aplikasi siap pakai yang dibayar bulanan atau tahunan, sudah termasuk pembaruan.", warna: "#BFE3FF", siap: true },
  { id: "undangan", nama: "Undangan digital", ket: "Template undangan pernikahan, aqiqah, dan acara lain, atau dibuatkan sesuai pesanan.", warna: "#FFD3E2", siap: true },
  { id: "website", nama: "Template website", ket: "Website siap pakai untuk usaha, sekolah, dan profil pribadi. Tinggal ganti isi.", warna: "#C9F0D9", siap: true },
  { id: "aplikasi", nama: "Template aplikasi", ket: "Aplikasi web ringan yang bisa langsung dicoba gratis, atau dipasang dengan nama dan logo usaha Anda.", warna: "#FFE6A8", siap: true }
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
      "Sepuluh pilihan desain, teks doa dan ayat bisa tema Islami atau Kristiani",
      "Isi dan ubah sendiri lewat editor (kode edit diberikan setelah pembayaran), lengkap dengan pratinjau langsung",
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
    // Pilihan desain: tampil sebagai kartu di halaman produk, masing-masing dengan contoh dan tombol pesan.
    // Setiap desain bisa memakai tema Islami atau Kristiani.
    pilihan: [
      { nama: "Desain Lengkung", ket: "Foto pasangan dalam bingkai melengkung di tengah sampul. Lembut dan klasik.", gambar: "/undangan/foto/contoh-andi-sari/sampul.svg", warna: "#4F6B57",
        contoh: [{ label: "Contoh Islami", url: "/undangan/contoh-andi-sari?untuk=Tamu+Undangan" }, { label: "Contoh Kristiani", url: "/undangan/contoh-daniel-grace?untuk=Tamu+Undangan" }] },
      { nama: "Desain Foto Penuh", ket: "Foto pasangan memenuhi layar, teks di atas gradien agar tetap jelas dibaca.", gambar: "/undangan/foto/contoh-rizky-nadia/sampul.svg", bentuk: "penuh", warna: "#6E3B4A",
        contoh: [{ label: "Contoh Islami", url: "/undangan/contoh-rizky-nadia?untuk=Tamu+Undangan" }, { label: "Contoh Kristiani", url: "/undangan/contoh-jonathan-kezia?untuk=Tamu+Undangan" }] },
      { nama: "Desain Editorial", ket: "Foto persegi di atas, nama besar rata kiri seperti sampul majalah.", gambar: "/undangan/foto/contoh-kevin-angel/sampul.svg", bentuk: "persegi", warna: "#2F2A26",
        contoh: [{ label: "Contoh Islami", url: "/undangan/contoh-fajar-aulia?untuk=Tamu+Undangan" }, { label: "Contoh Kristiani", url: "/undangan/contoh-kevin-angel?untuk=Tamu+Undangan" }] },
      { nama: "Desain Krem Lembut", ket: "Nuansa krem hangat dengan salam pembuka Islami, sapaan tamu di sampul, dan bingkai foto melengkung.", gambar: "/gambar/undangan/krem-lembut.webp", warna: "#7A6552",
        contoh: [{ label: "Lihat contoh", url: "/template/undangan/krem-lembut/?to=Tamu+Undangan" }] },
      { nama: "Desain Elegan Klasik", ket: "Krem dan emas yang klasik, huruf berkait yang anggun.", gambar: "/gambar/undangan/elegan-klasik.webp", warna: "#8A6A3A",
        contoh: [{ label: "Lihat contoh", url: "/template/undangan/elegan-klasik/?to=Tamu+Undangan" }] },
      { nama: "Desain Modern Minimalis", ket: "Bersih dan sederhana dengan warna netral, cocok untuk acara yang santai.", gambar: "/gambar/undangan/modern-minimalis.webp", warna: "#4F574D",
        contoh: [{ label: "Lihat contoh", url: "/template/undangan/modern-minimalis/?to=Tamu+Undangan" }] },
      { nama: "Desain Bunga Romantis", ket: "Merah muda pastel yang lembut dan romantis.", gambar: "/gambar/undangan/bunga-romantis.webp", warna: "#9B5F70",
        contoh: [{ label: "Lihat contoh", url: "/template/undangan/bunga-romantis/?to=Tamu+Undangan" }] },
      { nama: "Desain Islami Mewah", ket: "Hijau tua dan emas, dibuka dengan basmalah.", gambar: "/gambar/undangan/islami-mewah.webp", warna: "#243B32",
        contoh: [{ label: "Lihat contoh", url: "/template/undangan/islami-mewah/?to=Tamu+Undangan" }] },
      { nama: "Desain Tradisional Nusantara", ket: "Warna tanah dengan sentuhan tradisional Indonesia.", gambar: "/gambar/undangan/tradisional-nusantara.webp", warna: "#8A4B2F",
        contoh: [{ label: "Lihat contoh", url: "/template/undangan/tradisional-nusantara/?to=Tamu+Undangan" }] },
      { nama: "Desain Mewah Gelap", ket: "Latar gelap dengan aksen emas, kesan eksklusif.", gambar: "/gambar/undangan/mewah-gelap.webp", warna: "#8F7238",
        contoh: [{ label: "Lihat contoh", url: "/template/undangan/mewah-gelap/?to=Tamu+Undangan" }] }
    ]
  }
  ,{
    slug: "template-landing-produk",
    kategori: "website",
    nama: "Landing Produk Interaktif",
    jenis: "Template website",
    ringkas: "Halaman jualan satu layar: nama produk raksasa di belakang kemasan, bahan melayang, warna latar berganti tiap produk. Cocok untuk minuman, kue, kopi, dan produk UMKM lain.",
    deskripsi: [
      "Template halaman jualan yang langsung menarik perhatian. Setiap produk tampil besar dengan namanya di belakang kemasan, warna latar ikut berganti, dan pengunjung bisa geser antarproduk di HP.",
      "Tombol pesan tiap produk langsung membuka WhatsApp Anda. Nama usaha, produk, harga, warna, dan gambar kemasan disesuaikan dengan usaha Anda."
    ],
    isi: [
      "Satu halaman, tampil rapi di HP dan komputer",
      "Ganti produk dengan tombol panah, gambar kecil, atau geser layar",
      "Warna latar, nama raksasa, dan bahan melayang berbeda tiap produk",
      "Tombol pesan langsung ke WhatsApp",
      "Bisa dipasang di alamat gratis atau domain sendiri"
    ],
    harga: "Harga sesuai paket, tanyakan lewat WhatsApp",
    gambar: ["/gambar/layar-landing.webp"],
    halaman: "",
    demo: "/template/landing-minuman/",
    labelDemo: "Lihat contoh: Kedai Senja"
  },
  {
    slug: "template-umkm-rona-lokal",
    kategori: "website",
    nama: "Website UMKM Editorial",
    jenis: "Template website",
    ringkas: "Website usaha bergaya majalah: warna earthy, aksen terakota, huruf serif elegan, dan foto besar. Ada daftar produk dan harga, cerita usaha, ulasan pelanggan, dan tombol WhatsApp.",
    deskripsi: [
      "Template website untuk usaha kecil dan menengah yang ingin tampil hangat dan berkelas. Tampilannya bergaya majalah dengan foto besar, warna earthy, dan huruf serif, cocok untuk kerajinan, fesyen, kuliner, kopi, dan produk lokal lain.",
      "Nama usaha, foto produk, harga, cerita, ulasan pelanggan, dan nomor WhatsApp disesuaikan dengan usaha Anda. Tombol pesan di setiap produk langsung membuka WhatsApp."
    ],
    isi: [
      "Bagian pembuka, daftar produk dengan harga, cerita usaha, ulasan pelanggan, dan ajakan chat",
      "Tombol pesan tiap produk langsung ke WhatsApp",
      "Menu ringkas di HP, tampil rapi di HP dan komputer",
      "Tidak perlu aplikasi tambahan, ringan dibuka",
      "Bisa dipasang di alamat gratis atau domain sendiri"
    ],
    harga: "Harga sesuai paket, tanyakan lewat WhatsApp",
    gambar: ["/gambar/layar-umkm-rona-lokal.webp"],
    halaman: "",
    demo: "/template/umkm-rona-lokal/",
    labelDemo: "Lihat contoh: Rona Lokal"
  },
  {
    slug: "template-landing-3d",
    kategori: "website",
    nama: "Landing 3D Interaktif",
    jenis: "Template website",
    ringkas: "Landing peluncuran produk dengan model 3D yang bercerita saat digulir, titik info yang bisa diketuk, dan konfigurator warna yang langsung jadi pesanan WhatsApp.",
    deskripsi: [
      "Pengunjung tidak hanya menonton animasi. Saat halaman digulir, kamera bergerak ke tiap fitur produk; titik bercahaya di model bisa diketuk; dan di bagian akhir pengunjung merakit sendiri warna dan ukuran produknya, lalu memesan lewat WhatsApp dengan pilihan yang sudah terisi.",
      "Contohnya jam tangan pintar dengan jam yang benar-benar berjalan di layarnya. Dibuat dengan Three.js r186, ringan di HP, dan tetap bisa dipakai memesan walau perangkat tidak mendukung 3D. Produk, teks, warna, harga, dan nomor WhatsApp disesuaikan untuk usaha Anda."
    ],
    isi: [
      "Scroll bercerita: kamera berpindah ke setiap fitur produk",
      "Titik info di model 3D yang bisa diketuk, dan model bisa diputar dengan jari atau mouse",
      "Konfigurator warna, ukuran, dan harga otomatis, plus tautan konfigurasi yang bisa dibagikan",
      "Demo fitur interaktif: ganti tampilan layar, simulasi pengukuran",
      "Tombol pesan WhatsApp berisi pilihan pengunjung",
      "Rapi di HP dan komputer, menghormati pengaturan kurangi gerakan"
    ],
    harga: "Harga sesuai paket, tanyakan lewat WhatsApp",
    gambar: ["/gambar/layar-3d.webp"],
    halaman: "",
    demo: "/template/landing-3d/",
    labelDemo: "Lihat contoh: Aetheria Watch"  },
  {
    slug: "template-showroom-3d",
    kategori: "website",
    nama: "Showroom 3D Multi-Industri",
    jenis: "Template website",
    ringkas: "Ruang pamer 3D dengan empat contoh: gedung perusahaan, jam tangan marketplace, kemasan UMKM, dan instalasi agensi. Info produk tetap tampil sebagai kartu 3D saat panel disembunyikan.",
    deskripsi: [
      "Website showroom 3D yang bisa diputar 360°, diperbesar, dan digeser. Ada empat tab industri sekaligus sebagai contoh: perusahaan, marketplace, UMKM, dan agensi kreatif. Pilih yang paling dekat dengan usaha Anda.",
      "Saat pengunjung menyembunyikan panel atau masuk mode fokus penuh, informasi produk tidak hilang: berubah menjadi kartu 3D yang melayang di samping produk, ikut berganti saat warna atau varian dipilih. Keranjang dan konsultasi terkirim ke WhatsApp."
    ],
    isi: [
      "Model 3D interaktif dengan panggung putar dan pencahayaan studio",
      "Pilih warna produk dan varian paket, model 3D ikut berubah",
      "Kartu info produk 3D saat panel disembunyikan (ketuk untuk membuka panel)",
      "Keranjang dan formulir konsultasi langsung ke WhatsApp",
      "Rapi di HP dan komputer, hemat baterai"
    ],
    harga: "Harga sesuai paket, tanyakan lewat WhatsApp",
    gambar: ["/gambar/layar-showroom-3d.webp"],
    halaman: "",
    demo: "/template/showroom-3d/",
    labelDemo: "Lihat contoh: Studio Showcase"
  },
  {
    slug: "template-nexora-ai",
    kategori: "website",
    nama: "Nexora AI: Landing Teknologi",
    jenis: "Template website",
    ringkas: "Landing page gelap bergaya startup AI: bola 3D yang mengikuti gerak kursor, kartu fitur miring 3D, dan dashboard pratinjau. Cocok untuk SaaS, agensi digital, dan produk teknologi.",
    deskripsi: [
      "Halaman pembuka modern dengan nuansa teknologi: bola 3D bercincin yang melayang dan mengikuti gerak kursor atau jari, kartu status melayang, serta kartu fitur yang ikut miring saat disentuh.",
      "Ada bagian dashboard pratinjau dengan angka yang bergerak naik, dan ajakan bertindak langsung ke WhatsApp. Ringan karena tanpa pustaka tambahan. Nama merek, teks, warna, dan nomor WhatsApp disesuaikan untuk Anda."
    ],
    isi: [
      "Bola 3D bercincin yang mengikuti gerak kursor dan jari",
      "Kartu fitur miring 3D, dashboard pratinjau dengan angka bergerak",
      "Menu geser rapi di HP, hormati pengaturan kurangi animasi",
      "Ringan: satu halaman tanpa pustaka tambahan",
      "Tombol hubungi langsung ke WhatsApp"
    ],
    harga: "Harga sesuai paket, tanyakan lewat WhatsApp",
    gambar: ["/gambar/layar-nexora.webp"],
    halaman: "",
    demo: "/template/nexora-ai/",
    labelDemo: "Lihat contoh: Nexora AI"
  },
  {
    slug: "alat-catatan-pengeluaran",
    kategori: "aplikasi",
    nama: "Catatan Pengeluaran Kilat",
    jenis: "Aplikasi web",
    ringkas: "Catat pengeluaran kurang dari 5 detik: ketik nominal, ketuk kategori, simpan. Sisa anggaran harian dan mingguan langsung terlihat.",
    deskripsi: ["Aplikasi catatan keuangan yang sengaja dibuat sesederhana mungkin, karena kebanyakan orang berhenti mencatat ketika aplikasinya terlalu ribet.", "Tanpa login: data tersimpan di HP atau komputer pengguna sendiri, dan bisa diekspor ke Excel kapan saja."],
    isi: ["Input nominal dan kategori dalam satu layar", "Sisa anggaran harian/mingguan otomatis, bilah berubah merah saat lewat batas", "Riwayat hari ini dan minggu ini, bisa dihapus per catatan", "Ekspor CSV yang langsung rapi di Excel", "Tanpa login, tanpa iklan"],
    harga: "Gratis dipakai. Versi dengan nama, logo, dan alamat web sendiri: tanyakan lewat WhatsApp",
    gambar: ["/gambar/alat-pengeluaran.webp"],
    halaman: "",
    demo: "/alat/catatan-pengeluaran/",
    labelDemo: "Buka aplikasinya"
  },
  {
    slug: "alat-kwitansi",
    kategori: "aplikasi",
    nama: "Kwitansi & Invoice Instan",
    jenis: "Aplikasi web",
    ringkas: "Isi penjual, pembeli, dan barang; total, diskon, dan ongkir terhitung otomatis. Stempel Lunas/Belum Lunas, unduh gambar atau PDF siap kirim ke WhatsApp.",
    deskripsi: ["Bukti transaksi rapi untuk UMKM, freelancer, dan penjual online tanpa perlu mengedit dokumen manual.", "Hasilnya bisa diunduh sebagai gambar, disimpan sebagai PDF, atau langsung dibagikan ke WhatsApp dari HP."],
    isi: ["Invoice atau kwitansi, nomor dan tanggal otomatis", "Daftar barang/jasa dengan subtotal, diskon (Rp atau %), dan ongkir", "Stempel visual Lunas / Belum Lunas", "Unduh gambar PNG, simpan PDF, atau kirim langsung", "Data penjual diingat untuk dokumen berikutnya"],
    harga: "Gratis dipakai. Versi dengan nama, logo, dan alamat web sendiri: tanyakan lewat WhatsApp",
    gambar: ["/gambar/alat-kwitansi.webp"],
    halaman: "",
    demo: "/alat/kwitansi/",
    labelDemo: "Buka aplikasinya"
  },
  {
    slug: "alat-patungan",
    kategori: "aplikasi",
    nama: "Patungan & Bagi Tagihan",
    jenis: "Aplikasi web",
    ringkas: "Masukkan peserta dan pesanan, centang siapa yang memesan. Pajak, service, diskon, dan ongkir dibagi adil sesuai pesanan, lalu salin rinciannya ke grup chat.",
    deskripsi: ["Tidak perlu lagi menghitung manual saat makan bersama atau patungan acara.", "Pesanan yang dimakan bersama dibagi rata ke pemesannya, biaya tambahan dibagi proporsional, dan pembulatan rupiah dibuat pas dengan total struk."],
    isi: ["Daftar peserta dan pesanan, satu pesanan bisa untuk beberapa orang", "Pajak, service, diskon, dan ongkir dibagi proporsional (ongkir juga bisa rata)", "Rincian per orang yang mudah dicek", "Salin teks rapi untuk grup WhatsApp dengan satu ketukan"],
    harga: "Gratis dipakai. Versi dengan nama, logo, dan alamat web sendiri: tanyakan lewat WhatsApp",
    gambar: ["/gambar/alat-patungan.webp"],
    halaman: "",
    demo: "/alat/patungan/",
    labelDemo: "Buka aplikasinya"
  },
  {
    slug: "alat-catatan-kilat",
    kategori: "aplikasi",
    nama: "Catatan Kilat & To-Do Harian",
    jenis: "Aplikasi web",
    ringkas: "Papan catatan sementara dan daftar tugas harian dalam satu layar, dengan timer fokus 25 menit. Bersih otomatis besok, dan bisa dibagikan sebagai tautan baca-saja.",
    deskripsi: ["Tempat menulis cepat untuk pekerja dan pelajar: tempel teks sementara, susun tugas hari ini, lalu fokus dengan timer Pomodoro.", "Catatan bisa dikirim sebagai tautan baca-saja tanpa membuat file. Isinya tersimpan di dalam tautan itu sendiri, bukan di server."],
    isi: ["Papan teks bebas dan checklist tugas", "Timer fokus 25 menit dan istirahat 5 menit, dengan bunyi dan getar", "Bersih otomatis saat hari berganti (bisa dipulihkan)", "Tautan baca-saja tanpa server", "Tersimpan otomatis di perangkat"],
    harga: "Gratis dipakai. Versi dengan nama, logo, dan alamat web sendiri: tanyakan lewat WhatsApp",
    gambar: ["/gambar/alat-catatan-kilat.webp"],
    halaman: "",
    demo: "/alat/catatan-kilat/",
    labelDemo: "Buka aplikasinya"
  },
  {
    slug: "alat-pengacak",
    kategori: "aplikasi",
    nama: "Pengacak Nama & Pembagi Kelompok",
    jenis: "Aplikasi web",
    ringkas: "Tempel daftar nama, lalu undi pemenang dengan animasi atau bagi ke beberapa kelompok secara adil. Cocok untuk guru, panitia, dan komunitas.",
    deskripsi: ["Pengacakan memakai generator acak bawaan browser, jadi hasilnya adil dan tidak bisa ditebak.", "Pembagian kelompok dibuat seimbang: selisih jumlah anggota antarkelompok paling banyak satu orang."],
    isi: ["Tempel nama langsung dari daftar teks, nama ganda bisa dirapikan", "Undi 1 pemenang dengan animasi dan konfeti", "Nama yang sudah menang bisa dikecualikan di putaran berikutnya", "Bagi ke X kelompok atau X orang per kelompok", "Salin hasil kelompok untuk dibagikan"],
    harga: "Gratis dipakai. Versi dengan nama, logo, dan alamat web sendiri: tanyakan lewat WhatsApp",
    gambar: ["/gambar/alat-pengacak.webp"],
    halaman: "",
    demo: "/alat/pengacak/",
    labelDemo: "Buka aplikasinya"
  }
];

// Sorotan di halaman depan: kata raksasa di belakang layar perangkat, warna latar berganti.
window.SOROTAN = [
  { kata: "UNDANGAN", nama: "Undangan digital", ket: "Sepuluh desain, tema Islami atau Kristiani, buku tamu langsung.", latar: "#C24F72", latar2: "#7A1F3D",
    perangkat: "hp", layar: "/gambar/layar-undangan.webp", tautan: "/produk.html?p=undangan-pernikahan", hiasan: "hati" },
  { kata: "SEKOLAH-KU", nama: "Aplikasi sekolah", ket: "Jadwal, absensi, ujian, rapor, dan portal orang tua dalam satu aplikasi.", latar: "#2F6FD0", latar2: "#163A7A",
    perangkat: "laptop", layar: "/sekolah-ku/layar/beranda-guru.webp", tautan: "/sekolah-ku/", hiasan: "sekolah" },
  { kata: "WEBSITE", nama: "Template website", ket: "Halaman jualan interaktif untuk UMKM, tinggal ganti produk dan warna.", latar: "#1F8A5B", latar2: "#0E4A30",
    perangkat: "laptop", layar: "/gambar/layar-landing.webp", tautan: "/produk.html?p=template-landing-produk", hiasan: "web" }
];
