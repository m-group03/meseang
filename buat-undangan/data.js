/* Data dasar Studio Undangan: huruf, warna, model, jenis bagian */
var FONT = [
  // [nama, kelompok, faktor ukuran judul, bagian URL Google Fonts]
  ["Great Vibes", "Kaligrafi", 1.1, "Great+Vibes"],
  ["Parisienne", "Kaligrafi", 1, "Parisienne"],
  ["Alex Brush", "Kaligrafi", 1.12, "Alex+Brush"],
  ["Allura", "Kaligrafi", 1.15, "Allura"],
  ["Pinyon Script", "Kaligrafi", 1.08, "Pinyon+Script"],
  ["Sacramento", "Kaligrafi", 1.18, "Sacramento"],
  ["Tangerine", "Kaligrafi", 1.4, "Tangerine:wght@400;700"],
  ["Dancing Script", "Kaligrafi", 1, "Dancing+Script:wght@400;700"],
  ["Cormorant Garamond", "Klasik", 1.04, "Cormorant+Garamond:ital,wght@0,500;0,700;1,500"],
  ["Playfair Display", "Klasik", .9, "Playfair+Display:ital,wght@0,400;0,700;1,400"],
  ["Cinzel", "Klasik", .8, "Cinzel:wght@400;700"],
  ["EB Garamond", "Klasik", 1, "EB+Garamond:ital,wght@0,400;0,700;1,400"],
  ["Lora", "Klasik", .9, "Lora:ital,wght@0,400;0,700;1,400"],
  ["Marcellus", "Klasik", .92, "Marcellus"],
  ["Bodoni Moda", "Klasik", .9, "Bodoni+Moda:ital,wght@0,400;0,700;1,400"],
  ["Gilda Display", "Klasik", .92, "Gilda+Display"],
  ["DM Sans", "Modern", .82, "DM+Sans:ital,wght@0,400;0,700;1,400"],
  ["Figtree", "Modern", .84, "Figtree:ital,wght@0,400;0,700;1,400"],
  ["Montserrat", "Modern", .76, "Montserrat:ital,wght@0,400;0,700;1,400"],
  ["Jost", "Modern", .86, "Jost:ital,wght@0,400;0,700;1,400"],
  ["Poppins", "Modern", .76, "Poppins:ital,wght@0,400;0,700;1,400"],
  ["Raleway", "Modern", .82, "Raleway:ital,wght@0,400;0,700;1,400"],
  ["Josefin Sans", "Modern", .86, "Josefin+Sans:ital,wght@0,400;0,700;1,400"],
  ["Quicksand", "Modern", .82, "Quicksand:wght@400;700"],
  ["Amiri", "Bernuansa", .95, "Amiri:ital,wght@0,400;0,700;1,400"],
  ["Philosopher", "Bernuansa", .9, "Philosopher:ital,wght@0,400;0,700;1,400"],
  ["El Messiri", "Bernuansa", .88, "El+Messiri:wght@400;700"],
  ["Caveat", "Bernuansa", 1.1, "Caveat:wght@400;700"]
];
var PASANGAN_FONT = [
  ["Great Vibes", "Cormorant Garamond"], ["Playfair Display", "DM Sans"], ["Cormorant Garamond", "Figtree"],
  ["Parisienne", "Lora"], ["Cinzel", "EB Garamond"], ["Alex Brush", "Montserrat"],
  ["Marcellus", "Jost"], ["Bodoni Moda", "Raleway"], ["Amiri", "Figtree"], ["Sacramento", "Josefin Sans"]
];
// latar, tinta (teks), utama (judul & tombol), aksen (hiasan)
var WARNA = [
  ["Hijau sage", "#F7F3EC", "#2A2A26", "#4F6B57", "#C9A45C"],
  ["Mawar tua", "#FBF4F1", "#33262A", "#6E3B4A", "#D9A56B"],
  ["Tembaga", "#F6F1EA", "#2B2622", "#2F2A26", "#A7825A"],
  ["Krem", "#F7F2EC", "#3C3934", "#5E4C3D", "#9B8069"],
  ["Krem emas", "#F7F0E5", "#3D3329", "#4A3A28", "#B08B54"],
  ["Abu batu", "#F5F5F2", "#242724", "#242724", "#777F75"],
  ["Merah muda", "#FBF0F1", "#503B43", "#7A4757", "#BD8795"],
  ["Hijau zamrud", "#F1EEE3", "#243B32", "#1F3F33", "#B99A54"],
  ["Tanah liat", "#F4E8D7", "#4B3024", "#6B3823", "#A45F3E"],
  ["Hitam emas", "#171615", "#F3E8D3", "#EBDCBC", "#C6A15B"],
  ["Biru laut", "#F3F5F7", "#22303D", "#2E4A63", "#C9A26B"],
  ["Biru malam", "#141B2D", "#E8ECF5", "#D9C79A", "#8FA6D8"],
  ["Ungu lavendel", "#F6F2FA", "#352C42", "#5D4680", "#B08FC9"],
  ["Persik", "#FFF3EA", "#48302A", "#A34E3A", "#E39A6F"],
  ["Toska", "#EEF6F4", "#1F3534", "#1F5E5B", "#C79A5B"],
  ["Marun", "#FAF3EC", "#38201F", "#7A1F2B", "#BF9550"]
];
var HIASAN = [["daun", "Daun"], ["bunga", "Bunga"], ["islami", "Bintang Islami"], ["batik", "Kawung"], ["garis", "Garis sudut"], ["bintang", "Kilau"], ["tanpa", "Tanpa hiasan"]];
var BENTUK = [["lengkung", "Lengkung"], ["oval", "Oval"], ["bulat", "Bulat"], ["kotak", "Kotak"], ["lembut", "Sudut lembut"], ["daun", "Daun"]];
var MUSIK = [["musik/lembut.mp3", "Lembut", "Piano"], ["musik/kotak-musik.mp3", "Kotak Musik", "Denting manis"], ["musik/petik.mp3", "Petikan Senja", "Gitar petik"], ["musik/khidmat.mp3", "Khidmat", "Alunan panjang"]];

// Sepuluh desain standar yang sudah ada, dijadikan titik mulai. w = urutan WARNA.
var MODEL = [
  { id: "lengkung", nama: "Lengkung", w: 0, f: ["Cormorant Garamond", "Figtree"], hias: "daun", bentuk: "lengkung", set: "a", gaya: { sampul: "lengkung", mempelai: "tumpuk", acara: "kartu", hitung: "kotak", galeri: "mozaik", kisah: "garis", kutipan: "biasa" }, latar: { sampul: "utama" }, miring: 1 },
  { id: "penuh", nama: "Foto Penuh", w: 1, f: ["Cormorant Garamond", "Figtree"], hias: "tanpa", bentuk: "lembut", set: "b", gaya: { sampul: "penuh", mempelai: "penuh", acara: "kartu", hitung: "polos", galeri: "geser", kisah: "kartu", kutipan: "foto" }, latar: {}, miring: 1 },
  { id: "editorial", nama: "Editorial", w: 2, f: ["Cormorant Garamond", "Figtree"], hias: "tanpa", bentuk: "kotak", set: "c", gaya: { sampul: "editorial", mempelai: "sejajar", acara: "garis", hitung: "polos", galeri: "mozaik", kisah: "garis", kutipan: "tanda" }, latar: {}, rata: "kiri" },
  { id: "krem-lembut", nama: "Krem Lembut", w: 3, f: ["Playfair Display", "DM Sans"], hias: "bintang", bentuk: "lengkung", set: "c", gaya: { sampul: "tulisan", mempelai: "sejajar", acara: "kartu", hitung: "kotak", galeri: "kisi", kisah: "garis", kutipan: "biasa" }, latar: { mempelai: "lembut" } },
  { id: "elegan-klasik", nama: "Elegan Klasik", w: 4, f: ["Playfair Display", "DM Sans"], hias: "garis", bentuk: "oval", set: "c", gaya: { sampul: "bingkai", mempelai: "tumpuk", acara: "tiket", hitung: "polos", galeri: "kisi", kisah: "garis", kutipan: "biasa" }, latar: { acara: "lembut" } },
  { id: "modern-minimalis", nama: "Modern Minimalis", w: 5, f: ["DM Sans", "DM Sans"], hias: "tanpa", bentuk: "kotak", set: "a", gaya: { sampul: "editorial", mempelai: "selang", acara: "garis", hitung: "polos", galeri: "besar", kisah: "garis", kutipan: "tanda" }, latar: { acara: "utama" }, rata: "kiri" },
  { id: "bunga-romantis", nama: "Bunga Romantis", w: 6, f: ["Great Vibes", "Lora"], hias: "bunga", bentuk: "bulat", set: "b", gaya: { sampul: "bulat", mempelai: "tumpuk", acara: "kartu", hitung: "lingkar", galeri: "mozaik", kisah: "kartu", kutipan: "biasa" }, latar: { kutipan: "lembut", ucapan: "lembut" } },
  { id: "islami-mewah", nama: "Islami Mewah", w: 7, f: ["Amiri", "Figtree"], hias: "islami", bentuk: "lengkung", set: "a", gaya: { sampul: "bingkai", mempelai: "tumpuk", acara: "tiket", hitung: "kotak", galeri: "kisi", kisah: "garis", kutipan: "biasa" }, latar: { sampul: "utama", hitung: "utama" } },
  { id: "tradisional-nusantara", nama: "Tradisional Nusantara", w: 8, f: ["Philosopher", "Lora"], hias: "batik", bentuk: "daun", set: "c", gaya: { sampul: "tulisan", mempelai: "sejajar", acara: "kartu", hitung: "kotak", galeri: "mozaik", kisah: "garis", kutipan: "biasa" }, latar: { acara: "utama" } },
  { id: "mewah-gelap", nama: "Mewah Gelap", w: 9, f: ["Cinzel", "Jost"], hias: "garis", bentuk: "oval", set: "c", gaya: { sampul: "bingkai", mempelai: "selang", acara: "garis", hitung: "lingkar", galeri: "geser", kisah: "garis", kutipan: "foto" }, latar: { mempelai: "lembut" } }
];

// Jenis bagian: pilihan gaya dan isian. bidang: [kunci, label, tipe, batas]
var BAGIAN = {
  sampul: { nama: "Sampul", gaya: [["lengkung", "Bingkai foto"], ["penuh", "Foto penuh"], ["editorial", "Majalah"], ["bulat", "Foto bulat"], ["bingkai", "Bingkai garis"], ["tulisan", "Tulisan saja"]], bidang: [["label", "Tulisan kecil di atas nama", "teks", 60], ["foto", "Foto sampul", "foto"], ["kepada", "Sapaan tamu", "teks", 60], ["tombol", "Tulisan tombol", "teks", 30]] },
  salam: { nama: "Salam pembuka", gaya: [["biasa", "Biasa"]], bidang: [["arab", "Tulisan Arab (boleh kosong)", "teks", 80], ["judul", "Salam", "teks", 90], ["teks", "Kalimat pembuka", "paragraf", 500]] },
  mempelai: { nama: "Mempelai", gaya: [["tumpuk", "Bertumpuk"], ["sejajar", "Berdampingan"], ["selang", "Selang-seling"], ["penuh", "Foto besar"]], bidang: [["judul", "Judul (boleh kosong)", "teks", 60], ["@mempelai", "", "mempelai"]] },
  kutipan: { nama: "Ayat atau kutipan", gaya: [["biasa", "Biasa"], ["tanda", "Tanda kutip"], ["foto", "Di atas foto"]], bidang: [["teks", "Isi", "paragraf", 600], ["sumber", "Sumber", "teks", 80], ["foto", "Foto latar", "foto"]] },
  hitung: { nama: "Hitung mundur", gaya: [["kotak", "Kotak"], ["lingkar", "Lingkaran"], ["polos", "Angka saja"]], bidang: [["judul", "Judul", "teks", 60]], catatan: "Menghitung menuju acara pertama." },
  acara: { nama: "Acara", gaya: [["kartu", "Kartu"], ["tiket", "Tiket"], ["garis", "Garis"]], bidang: [["judul", "Judul", "teks", 60], ["@acara", "", "acara"]] },
  kisah: { nama: "Kisah cinta", gaya: [["garis", "Garis waktu"], ["kartu", "Kartu"]], bidang: [["judul", "Judul", "teks", 60], ["daftar", "Cerita", "daftar", { nama: "Cerita", maks: 8, isi: [["waktu", "Waktu", "teks", 30], ["judul", "Judul", "teks", 60], ["teks", "Cerita", "paragraf", 400]] }]] },
  galeri: { nama: "Galeri foto", gaya: [["mozaik", "Mozaik"], ["kisi", "Kisi rapi"], ["geser", "Geser"], ["besar", "Satu per satu"]], bidang: [["judul", "Judul", "teks", 60], ["foto", "Foto", "banyakfoto", 20]] },
  ucapan: { nama: "Ucapan & kehadiran", gaya: [["biasa", "Biasa"]], bidang: [["judul", "Judul", "teks", 60], ["teks", "Keterangan", "paragraf", 200], ["tombol", "Tulisan tombol", "teks", 30]] },
  kasih: { nama: "Tanda kasih", gaya: [["biasa", "Biasa"]], bidang: [["judul", "Judul", "teks", 60], ["teks", "Keterangan", "paragraf", 240], ["daftar", "Rekening", "daftar", { nama: "Rekening", maks: 4, isi: [["bank", "Bank / dompet digital", "teks", 40], ["nomor", "Nomor", "teks", 40], ["an", "Atas nama", "teks", 60]] }]] },
  penutup: { nama: "Penutup", gaya: [["biasa", "Biasa"], ["foto", "Di atas foto"]], bidang: [["teks", "Kalimat penutup", "paragraf", 500], ["salam", "Salam penutup", "teks", 90], ["foto", "Foto latar", "foto"]] },
  teks: { nama: "Teks bebas", tambah: 1, gaya: [["biasa", "Biasa"], ["kartu", "Kartu"]], bidang: [["judul", "Judul", "teks", 80], ["teks", "Isi", "paragraf", 900]] },
  foto: { nama: "Satu foto", tambah: 1, gaya: [["bingkai", "Berbingkai"], ["penuh", "Selebar layar"]], bidang: [["foto", "Foto", "foto"], ["teks", "Keterangan (boleh kosong)", "teks", 120]] },
  busana: { nama: "Warna busana", tambah: 1, gaya: [["biasa", "Biasa"]], bidang: [["judul", "Judul", "teks", 60], ["teks", "Keterangan", "paragraf", 240], ["warna", "Warna", "warna4"]] },
  siaran: { nama: "Siaran langsung", tambah: 1, gaya: [["biasa", "Biasa"]], bidang: [["judul", "Judul", "teks", 60], ["teks", "Keterangan", "paragraf", 240], ["tombol", "Tulisan tombol", "teks", 30], ["tautan", "Tautan (https://…)", "teks", 300]] }
};
var LATAR = [["dasar", "Dasar"], ["lembut", "Lembut"], ["kartu", "Terang"], ["utama", "Warna utama"]];

var TEMA = {
  islam: { nama: "Islami", arab: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ", salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh", buka: "Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami.", ayat: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.", sumber: "QS. Ar-Rum: 21", acara: "Akad Nikah", tempat: "Masjid Contoh", akhir: "Wassalamu'alaikum Warahmatullahi Wabarakatuh" },
  kristen: { nama: "Kristiani", arab: "", salam: "Salam sejahtera dalam kasih Kristus", buka: "Dengan penuh syukur atas kasih karunia Tuhan, kami bermaksud menyelenggarakan pernikahan putra-putri kami.", ayat: "Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.", sumber: "Matius 19:6", acara: "Pemberkatan Nikah", tempat: "Gereja Contoh", akhir: "Tuhan memberkati" },
  umum: { nama: "Umum", arab: "", salam: "Dengan penuh sukacita", buka: "Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan berbagi kebahagiaan di hari pernikahan kami.", ayat: "Dua hati, dua keluarga, satu perjalanan yang dimulai hari ini.", sumber: "", acara: "Upacara Pernikahan", tempat: "Gedung Contoh", akhir: "Terima kasih" }
};

var _n = 0;
function idBaru() { return Date.now().toString(36).slice(-5) + (_n++).toString(36) + Math.random().toString(36).slice(2, 5); }
function fotoObj(src) { return { src: src || "", x: 50, y: 50, z: 1 }; }

function isiBaku(jenis, tema, s) {
  var t = TEMA[tema] || TEMA.umum, F = function (n) { return fotoObj("foto/" + s + "-" + n + ".svg"); };
  return {
    sampul: { label: "Undangan Pernikahan", foto: F("sampul"), kepada: "Kepada Yth. Bapak/Ibu/Saudara/i", tombol: "Buka undangan" },
    salam: { arab: t.arab, judul: t.salam, teks: t.buka },
    mempelai: { judul: "" },
    kutipan: { teks: t.ayat, sumber: t.sumber, foto: F("galeri-1") },
    hitung: { judul: "Menuju hari bahagia" },
    acara: { judul: "Waktu & tempat" },
    kisah: { judul: "Kisah kami", daftar: [{ waktu: "2021", judul: "Awal bertemu", teks: "Kami pertama kali bertemu di sebuah kegiatan sosial, lalu mulai sering bertukar cerita." }, { waktu: "2023", judul: "Saling mengenal", teks: "Obrolan singkat berubah menjadi kebiasaan, sampai kami yakin untuk melangkah lebih jauh." }, { waktu: "2026", judul: "Lamaran", teks: "Dengan restu kedua keluarga, lamaran dilangsungkan sederhana di rumah." }] },
    galeri: { judul: "Galeri", foto: [F("galeri-1"), F("galeri-2"), F("galeri-3"), F("galeri-4"), F("galeri-5")] },
    ucapan: { judul: "Ucapan & kehadiran", teks: "Konfirmasi kehadiran dan kirim doa untuk kami.", tombol: "Kirim ucapan" },
    kasih: { judul: "Tanda kasih", teks: "Doa restu Anda sudah sangat berarti. Bagi yang ingin memberi tanda kasih, dapat melalui:", daftar: [{ bank: "Bank Contoh", nomor: "0000 1111 2222", an: "Nama Pemilik" }] },
    penutup: { teks: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.", salam: t.akhir, foto: F("sampul") },
    teks: { judul: "Judul baru", teks: "Tulis apa saja di sini, misalnya pesan untuk tamu atau informasi parkir." },
    foto: { foto: F("galeri-4"), teks: "" },
    busana: { judul: "Warna busana", teks: "Kami akan senang bila Anda mengenakan warna berikut.", warna: ["#4F6B57", "#C9A45C", "#EDE3D2", "#8A6A54"] },
    siaran: { judul: "Siaran langsung", teks: "Bagi yang berhalangan hadir, ikuti acara kami secara daring.", tombol: "Tonton siaran", tautan: "" }
  }[jenis];
}
function bagianBaru(jenis, tema, m) {
  return Object.assign({ id: idBaru(), jenis: jenis, gaya: (m.gaya || {})[jenis] || BAGIAN[jenis].gaya[0][0], latar: (m.latar || {})[jenis] || "dasar", rata: m.rata || "tengah", jarak: 1, sembunyi: false }, isiBaku(jenis, tema, m.set || "a"));
}
function warnaDari(i) { var w = WARNA[i]; return { latar: w[1], tinta: w[2], utama: w[3], aksen: w[4] }; }
function proyekBaru(modelId, o) {
  o = o || {};
  var m = MODEL.filter(function (x) { return x.id === modelId; })[0] || MODEL[0], tema = o.tema || "islam", t = TEMA[tema], tgl = o.tgl || "2027-02-14";
  return {
    v: 1, id: idBaru(), model: m.id, tema: tema, diubah: Date.now(),
    warna: warnaDari(m.w), font: { judul: m.f[0], isi: m.f[1], sj: 1, si: 1, miring: !!m.miring },
    hiasan: m.hias, bentuk: m.bentuk, animasi: "naik", buka: "geser", zona: "WITA",
    musik: { src: "musik/lembut.mp3", nama: "Lembut", mulai: 0 },
    mempelai: [
      { panggilan: o.p1 || "Andi", nama: o.p1 ? o.p1 : "Andi Pratama", ortu: "Putra dari Bapak Hasan & Ibu Rahma", foto: fotoObj("foto/" + m.set + "-pria.svg") },
      { panggilan: o.p2 || "Sari", nama: o.p2 ? o.p2 : "Sari Lestari", ortu: "Putri dari Bapak Yusuf & Ibu Nur", foto: fotoObj("foto/" + m.set + "-wanita.svg") }],
    acara: [
      { nama: t.acara, tgl: tgl, mulai: "08:00", selesai: "10:00", tempat: t.tempat, alamat: "Jl. Contoh No. 1, Kota Gorontalo", peta: "" },
      { nama: "Resepsi", tgl: tgl, mulai: "11:00", selesai: "14:00", tempat: "Gedung Contoh", alamat: "Jl. Contoh No. 2, Kota Gorontalo", peta: "" }],
    bagian: ["sampul", "salam", "mempelai", "kutipan", "hitung", "acara", "kisah", "galeri", "ucapan", "kasih", "penutup"].map(function (j) { return bagianBaru(j, tema, m); }),
    gt: {}, tamu: [],
    pesan: t.salam + "\n\nYth. {nama},\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di hari pernikahan kami. Undangan lengkapnya bisa dibuka di tautan berikut:\n\n{tautan}\n\nTerima kasih atas doa dan restunya.\n{pasangan}"
  };
}
// Ganti model: tampilan berubah, isi dan foto milik pengguna tetap
function pakaiModel(d, modelId) {
  var m = MODEL.filter(function (x) { return x.id === modelId; })[0];
  d.model = m.id; d.warna = warnaDari(m.w); d.font = { judul: m.f[0], isi: m.f[1], sj: 1, si: 1, miring: !!m.miring }; d.hiasan = m.hias; d.bentuk = m.bentuk; d.gt = {};
  var ganti = function (f) { var c = f && /^foto\/[a-d]-(.+)$/.exec(f.src); if (c) f.src = "foto/" + m.set + "-" + c[1]; };
  d.mempelai.forEach(function (x) { ganti(x.foto); });
  d.bagian.forEach(function (b) {
    b.gaya = m.gaya[b.jenis] || BAGIAN[b.jenis].gaya[0][0]; b.latar = m.latar[b.jenis] || "dasar"; b.rata = m.rata || "tengah";
    Array.isArray(b.foto) ? b.foto.forEach(ganti) : ganti(b.foto);
  });
}

/* Data dari server diperiksa ulang bentuknya sebelum ditampilkan: hanya nilai yang dikenal yang dipakai. */
function rapikanProyek(x) {
  x = x && typeof x === "object" ? x : {};
  var asal = proyekBaru(x.model), T = function (v, n) { return typeof v === "string" || typeof v === "number" ? String(v).slice(0, n || 1000) : ""; }, L = function (v, n) { return Array.isArray(v) ? v.slice(0, n) : []; }, O = function (v) { return v && typeof v === "object" ? v : {}; };
  var N = function (v, a, b, z) { v = +v; return v >= a && v <= b ? v : z; }, S = function (v, l, z) { return l.some(function (o) { return (Array.isArray(o) ? o[0] : o) === v; }) ? v : z; }, H = function (v, z) { return /^#[0-9a-f]{6}$/i.test(v) ? v : z; };
  var F = function (f) { f = O(f); return { src: T(f.src, 500), x: N(f.x, 0, 100, 50), y: N(f.y, 0, 100, 50), z: N(f.z, 1, 3, 1) }; }, ID = function (v) { return /^[a-z0-9]{4,20}$/.test(v) ? v : idBaru(); };
  var d = { v: 1, id: ID(x.id), model: asal.model, tema: S(x.tema, Object.keys(TEMA), "umum"), diubah: Date.now(), warna: {}, tamu: [], pesan: asal.pesan, gt: {} }, w = O(x.warna), f = O(x.font), m = O(x.musik);
  ["latar", "tinta", "utama", "aksen"].forEach(function (k) { d.warna[k] = H(w[k], asal.warna[k]); });
  d.font = { judul: S(f.judul, FONT, asal.font.judul), isi: S(f.isi, FONT, asal.font.isi), sj: N(f.sj, .5, 2, 1), si: N(f.si, .5, 2, 1), miring: !!f.miring };
  d.hiasan = S(x.hiasan, HIASAN, "tanpa"); d.bentuk = S(x.bentuk, BENTUK, "lengkung"); d.animasi = S(x.animasi, ["naik", "zoom", "tanpa"], "naik"); d.buka = S(x.buka, ["geser", "pudar", "besar"], "geser"); d.zona = S(x.zona, ["WIB", "WITA", "WIT"], "WITA");
  d.musik = { src: T(m.src, 500), nama: T(m.nama, 60), mulai: N(m.mulai, 0, 600, 0) };
  d.mempelai = [0, 1].map(function (i) { var p = O(L(x.mempelai, 2)[i]); return { panggilan: T(p.panggilan, 30), nama: T(p.nama, 80), ortu: T(p.ortu, 160), foto: F(p.foto) }; });
  d.acara = L(x.acara, 5).map(function (a) { a = O(a); return { nama: T(a.nama, 40), tgl: /^\d{4}-\d\d-\d\d$/.test(a.tgl) ? a.tgl : "", mulai: /^\d\d:\d\d$/.test(a.mulai) ? a.mulai : "", selesai: /^\d\d:\d\d$/.test(a.selesai) ? a.selesai : "", tempat: T(a.tempat, 80), alamat: T(a.alamat, 160), peta: T(a.peta, 400) }; });
  if (!d.acara.length) d.acara = asal.acara;
  d.bagian = L(x.bagian, 40).filter(function (b) { return b && BAGIAN.hasOwnProperty(b.jenis); }).map(function (b) {
    var B = BAGIAN[b.jenis], r = { id: ID(b.id), jenis: b.jenis, gaya: S(b.gaya, B.gaya, B.gaya[0][0]), latar: S(b.latar, LATAR, "dasar"), rata: S(b.rata, ["kiri", "tengah", "kanan"], "tengah"), jarak: N(b.jarak, .3, 3, 1), sembunyi: !!b.sembunyi };
    B.bidang.forEach(function (y) {
      var k = y[0], v = b[k];
      if (k.charAt(0) === "@") return;
      if (y[2] === "foto") r[k] = F(v); else if (y[2] === "banyakfoto") r[k] = L(v, y[3]).map(F);
      else if (y[2] === "warna4") r[k] = [0, 1, 2, 3].map(function (i) { return H(L(v, 4)[i], "#cccccc"); });
      else if (y[2] === "daftar") r[k] = L(v, y[3].maks).map(function (it) { var q = {}; y[3].isi.forEach(function (z) { q[z[0]] = T(O(it)[z[0]], z[3]); }); return q; });
      else r[k] = T(v, y[3]);
    });
    return r;
  });
  var s = d.bagian.filter(function (b) { return b.jenis === "sampul"; })[0] || asal.bagian[0]; s.sembunyi = false;
  d.bagian = [s].concat(d.bagian.filter(function (b) { return b.jenis !== "sampul"; }));
  Object.keys(O(x.gt)).slice(0, 200).forEach(function (k) {
    if (!/^[\w.]{3,80}$/.test(k)) return; var g = O(x.gt[k]), r = {};
    if (S(g.font, FONT)) r.font = g.font; if (N(g.ukuran, .3, 3)) r.ukuran = +g.ukuran; if (N(g.renggang, -.1, 1)) r.renggang = +g.renggang; if (H(g.warna)) r.warna = g.warna;
    if (typeof g.tebal === "boolean") r.tebal = g.tebal; if (typeof g.miring === "boolean") r.miring = g.miring; if (S(g.rata, ["kiri", "tengah", "kanan"])) r.rata = g.rata; d.gt[k] = r;
  });
  return d;
}
