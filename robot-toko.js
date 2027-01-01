// Robot asisten di halaman toko. Gambar dan gerak robot dimuat dari aplikasi NEXORA; sapaan dan jawabannya diatur di sini.
// Jawaban diambil dari produk.js dan aturan di bawah, tanpa AI dan tanpa biaya. Yang tidak dikenali diarahkan ke WhatsApp.
// Karakter, suara, ukuran, dan on/off mengikuti NEXORA > Robot (pengaturan halaman depan).
const ASAL = "https://nexora-olpivandrey.vercel.app/robot/", NEXORA = ASAL + "tampil.js";
export const SAPAAN = "Hai Kak, selamat datang, perkenalkan, saya asisten Olpivandrey. Jangan ragu untuk bertanya, jika kakak butuh bantuan.";
const PILIHAN = ["Tunjukkan produknya", "Jelaskan yang di layar", "Bagaimana cara pesan?", "Berapa harganya?"]; // tombol siap ketuk

// Kata kunci tiap produk. Yang paling khusus ditulis lebih dulu. Produk baru tanpa baris di sini dikenali dari namanya.
const KENALI = [
  ["sekolah-ku", /sekolah ?ku|\bsekolah|\brapor\b|\babsensi\b|\bsiswa\b|\bguru\b/],
  ["studio-undangan", /studio undangan|(buat|bikin|edit|susun).*undangan.*sendiri|(buat|bikin) sendiri.*undangan/],
  ["undangan-pernikahan", /\bundangan|\bnikah|\bwedding\b/],
  ["template-landing-3d", /landing 3d|\b3d\b|tiga dimensi/],
  ["template-umkm-rona-lokal", /umkm editorial|rona lokal|\bmajalah\b/],
  ["template-landing-produk", /landing|halaman jualan|kedai senja/],
  ["alat-catatan-pengeluaran", /pengeluaran|keuangan/],
  ["alat-kwitansi", /kwitansi|kuitansi|invoice|\bnota\b|faktur/],
  ["alat-patungan", /patungan|bagi tagihan|split bill/],
  ["alat-catatan-kilat", /catatan kilat|to ?do|pomodoro|daftar tugas/],
  ["alat-pengacak", /pengacak|undian|\bundi\b|bagi kelompok|pembagi kelompok/],
  ["template-pasaraya", /pasaraya|toko online|marketplace/],
];
const rapi = t => " " + t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim() + " ";

const alamat = x => new URL(x, "https://x").pathname.replace(/index\.html$/, "");
/** Produk yang halamannya sedang dibuka: halaman produk, halamannya sendiri, atau aplikasinya. */
export function produkDibuka({ pathname, search }, PRODUK) {
  const jalur = alamat(pathname);
  if (/^\/produk(\.html)?$/.test(jalur)) return PRODUK.find(p => p.slug === new URLSearchParams(search).get("p"));
  return PRODUK.find(p => [p.halaman, p.demo].some(x => x && x.startsWith("/") && alamat(x) === jalur));
}
export const jelaskan = p => `Ini ${p.nama}, Kak. ${p.ringkas}`;

// ---------- mengantar pengunjung ke produk ----------
const halamanProduk = p => p.halaman || "/produk.html?p=" + encodeURIComponent(p.slug);
const BUKA = /^ ke (?!mana)|\b(buka|bukakan|bukain|bukalah|bukak|membuka|bukakanlah|open|klik|mengantar\w*|pergi ke|kunjungi|bawa|bawakan|antar|antarkan|anterin|masuk ke|pindah ke|ke halaman)\b/;
const TUNJUK = /\b(tun?juk\w*|menun?juk\w*|menampilkan|mengarahkan|memperlihatkan|melihatkan|scroll|gulir|gulirkan|tampil|tampilkan|tampilin|nampilin|perlihatkan|lihat|lihatkan|melihat|liat|liatin|lihatin|pilih|arahkan|cari|carikan|cariin|mencari|nyari|di ?mana|dimana|rekomendasi\w*|sarankan|saran|pilihkan)\b/;
const MAU = /\b(butuh|perlu|pengen|pengin|ingin|mau|ada)\b/;
const KATA_KATEGORI = [["langganan", /\blangganan\b|\bberlangganan\b/], ["undangan", /\bundangan\b/], ["website", /\bwebsite\b|\bweb\b|\bsitus\b/], ["aplikasi", /\baplikasi\b|\bapp\b/]];
const BAGIAN = [["tentang", /\btentang (olpi\w*|toko|kami|kamu|anda)\b|\bprofil\b/, "bagian tentang Olpivandrey"], ["cara-beli", /\bcara beli\b/, "cara beli"], ["kontak", /\bkontak\b/, "bagian kontak"]];
// Kata yang tidak membantu mengenali produk
const UMUM = new Set("bisakah bolehkah tahu tau pergi sini sana nih terbaru baru kasih kasi tertarik pilihan pilihannya langsung boleh please gitu itu saya aku kami kita kak kakak dong ya deh sih nih tolong coba mohon bisa boleh mau ingin pengen pengin butuh perlu ada yang untuk buat bikin dari dan atau dengan ini itu ke di pada apa apakah saja aja semua lain lainnya halaman produk produknya template desain model tema contoh digital barang jualan olpivandrey olpi toko website web situs aplikasi app undangan langganan page bagus cocok paling dulu sekarang satu sebuah punya jual menjual menu daftar katalog robot kamu anda tempat bagian nya usaha bisnis acara lagi juga sama seperti kayak biar agar supaya jadi gimana bagaimana mana dimana lihat melihat buka tunjukkan tunjukan cari carikan mencari nyari tampilkan antar antarkan arahkan bawa rekomendasi rekomendasikan sarankan saran pilihkan perlihatkan masuk pindah hp".split(" "));
const KE = [/pertama|kesatu|\bsatu\b|\b1\b/, /kedua|\bdua\b|\b2\b/, /ketiga|\btiga\b|\b3\b/, /keempat|\bempat\b|\b4\b/, /kelima|\blima\b|\b5\b/, /keenam|\benam\b|\b6\b/];
// Ucapan sering tertangkap sedikit berbeda ("udangan", "aplikas"), jadi kata yang hampir sama dibetulkan dulu.
const KOSAKATA = ["undangan", "pernikahan", "sekolah", "website", "aplikasi", "template", "kwitansi", "patungan", "catatan", "pengeluaran", "pengacak", "langganan", "landing", "romantis", "produk"];
function selisih(a, b) {
  let d = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const e = [i]; for (let j = 1; j <= b.length; j++) e[j] = Math.min(d[j] + 1, e[j - 1] + 1, d[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); d = e; }
  return d[b.length];
}
const betulkan = t => t.replace(/\b(undangan|website|web|situs|template|produk|sekolah|katalog|desain|barang|semua|(?<!(?:buka|coba|pakai|membuka) )aplikasi)nya\b/g, "$1").replace(/[a-z]{6,}/g, k => KOSAKATA.includes(k) ? k : KOSAKATA.find(x => Math.abs(x.length - k.length) < 3 && selisih(k, x) <= (x.length > 8 ? 2 : 1)) || k);
const sambung = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + (a.length > 2 ? "," : "") + " dan " + a.at(-1);
const kalimatPertama = t => t.split(/(?<=[.!?])\s/)[0];

/** Nilai kecocokan satu produk dengan kata-kata pengunjung. */
function nilai(p, kata) {
  const ada = (x, k) => rapi([].concat(x || []).join(" ")).includes(" " + k);
  return kata.reduce((n, k) => n + (ada(p.nama, k) ? 3 : ada([p.jenis, p.ringkas], k) ? 2 : ada([...(p.isi || []), ...(p.deskripsi || [])], k) ? 1 : 0), 0);
}
/** Cari yang diminta: { produk }, { desain, produk }, { daftar, kategori?, persis }, { semua }, { bagian }, atau null. */
export function cariTujuan(t, { PRODUK, KATEGORI }) {
  const ada = r => r.test(t), kata = t.trim().split(" ").filter(k => k.length > 2 && !UMUM.has(k) && !BUKA.test(" " + k + " ") && !TUNJUK.test(" " + k + " "));
  if (ada(/\b(beranda|halaman (utama|depan|awal))\b/)) return { bagian: "", nama: "beranda" };
  const bagian = BAGIAN.find(([, r]) => ada(r)); if (bagian) return { bagian: bagian[0], nama: bagian[2] };
  // desain undangan, misalnya "undangan bunga romantis"
  for (const p of PRODUK.filter(x => x.pilihan)) {
    const n = p.pilihan.map(d => rapi(d.nama.replace(/^Desain /, "")).trim().split(" ").filter(k => t.includes(" " + k + " ")).length), atas = Math.max(...n);
    if (!atas || (atas < 2 && !ada(/\b(undangan|desain|tema|model)\b/))) continue;
    const cocok = p.pilihan.filter((_, i) => n[i] === atas);
    return cocok.length === 1 ? { produk: p, desain: cocok[0] } : { produk: p, desain2: cocok };
  }
  if (!(ada(/landing/) && !ada(/\b3d\b|dimensi|produk|jualan|senja/))) {
    const slug = (KENALI.find(([s, r]) => s === "undangan-pernikahan" ? ada(/\bnikah|\bpernikahan|\bwedding\b|\bkawin/) : ada(r)) || [])[0];
    const p = PRODUK.find(x => x.slug === slug) || PRODUK.find(x => t.includes(rapi(x.nama))); if (p) return { produk: p };
  }
  const k = KATEGORI.find(x => x.id === (KATA_KATEGORI.find(([, r]) => ada(r)) || [])[0]), calon = k ? PRODUK.filter(p => p.kategori === k.id) : PRODUK;
  const bernilai = calon.map(p => [nilai(p, kata), p]).filter(x => x[0]).sort((a, b) => b[0] - a[0]), atas = bernilai.filter(x => x[0] >= bernilai[0][0] / 2).slice(0, 4).map(x => x[1]);
  if (atas.length === 1) return { produk: atas[0] };
  if (atas.length) return { daftar: atas, persis: true };
  if (k && calon.length) return calon.length === 1 ? { produk: calon[0] } : { daftar: calon, kategori: k, persis: !kata.length };
  return ada(/\b(produk|produknya|katalog|semua|jualan|barang|template)\b/) && !kata.length || (!kata.length && (BUKA.test(t) || TUNJUK.test(t))) ? { semua: true } : null;
}
/** Susun jawaban untuk tujuan itu. cara: "buka" atau "tunjuk". arah dijalankan oleh antar() di halaman. */
function jawabTujuan(x, cara, { PRODUK, KATEGORI }, dibuka) {
  const p = x.produk, chip = a => a.map(y => [y.nama, "buka " + y.nama]);
  if (x.desain) return { teks: cara === "buka" ? `Baik, Kak. Saya bukakan ${x.desain.nama}.` : `Ini ${x.desain.nama}, Kak. ${x.desain.ket}`, teksBuka: `Saya antar ke ${x.desain.nama} ya, Kak.`, arah: { cara: dibuka === p ? "tunjuk" : cara, url: halamanProduk(p) + "#pilihan", desain: x.desain.nama }, tautan: { href: [].concat(x.desain.contoh)[0].url, nama: "Lihat contohnya" } };
  if (x.desain2) return { teks: `Ada ${x.desain2.length} desain yang cocok, Kak: ${sambung(x.desain2.map(d => d.nama.replace(/^Desain /, "")))}. Mau lihat yang mana?`, pilihan: x.desain2.map(d => [d.nama.replace(/^Desain /, ""), "buka undangan " + d.nama]) };
  if (p && dibuka === p) return { teks: `Kakak sudah di halaman ${p.nama}. ${p.ringkas}`, wajah: "happy" };
  if (p && cara === "buka") return { teks: `Baik, Kak. Saya buka halaman ${p.nama}.`, wajah: "happy", arah: { cara, url: halamanProduk(p) }, produk: p };
  if (p) return { teks: `Ini ${p.nama}, Kak. ${kalimatPertama(p.ringkas)} Mau saya buka halamannya?`, teksBuka: `Ada, Kak. Saya antar ke halaman ${p.nama}.`, wajah: "happy", arah: { cara, url: halamanProduk(p), slug: p.slug }, pilihan: [["Ya, buka halamannya", "buka " + p.nama]], produk: p };
  if (x.daftar) {
    const k = x.kategori, n = x.daftar.length, isi = n > 4 ? "" : ": " + sambung(x.daftar.map(y => y.nama));
    return { teks: (x.persis ? `Ada ${n} ${k ? "pilihan " + k.nama.toLowerCase() : "yang cocok"}, Kak${isi}.` : `Yang persis seperti itu belum ada di daftar, Kak. Di ${k.nama.toLowerCase()} ada ${n} pilihan${isi}.`) + " Mau saya buka yang mana?", wajah: "happy", pilihan: chip(x.daftar), daftar: x.daftar, arah: k && { cara: cara === "buka" && x.persis ? "buka" : "tunjuk-saja", url: "/kategori.html?k=" + k.id, kategori: k.id }, ...(k && cara === "buka" && x.persis ? { teks: `Baik, Kak. Saya buka daftar ${k.nama.toLowerCase()}.` } : {}) };
  }
  if (x.semua) return { teks: `Ini semua produknya, Kak. Ada ${sambung(KATEGORI.map(k => k.nama.toLowerCase()))}. Mau lihat yang mana?`, teksBuka: "Saya antar ke daftar produknya ya, Kak.", wajah: "happy", arah: { cara: "tunjuk", url: "/#semua", bagian: "semua" }, pilihan: KATEGORI.map(k => [k.nama, "tunjukkan " + k.nama]) };
  return { teks: `Ini ${x.nama}, Kak.`, teksBuka: `Baik, Kak. Saya antar ke ${x.nama}.`, wajah: "happy", arah: { cara: "tunjuk", url: x.bagian ? "/#" + x.bagian : "/", bagian: x.bagian || "beranda" } };
}

// ---------- membaca layar ----------
const LAYAR = /\b(layar\w*|screen|tampilan(nya)? ini|halaman ini|bagian ini|(yang|apa) (tampil|terlihat|kelihatan|muncul)|(ini|itu) (apa|apaan|maksudnya|untuk apa|buat apa|produk apa)|apa(an)? (ini|itu)|(jelaskan|jelasin|ceritakan|terangkan)( (yang|tentang|soal|produk))? (ini|itu)|(kamu|robot|bisa) (bisa )?(lihat|melihat|liat) (apa|ini))\b/;
const BACAKAN = /\b(bacakan|bacain|baca|membaca|membacakan)\b/;
const potong = (t, n) => { if (t.length <= n) return t; const k = t.slice(0, n), i = Math.max(k.lastIndexOf(". "), k.lastIndexOf("? "), k.lastIndexOf("! ")); return i > n / 3 ? k.slice(0, i + 1) : k.replace(/\s+\S*$/, "") + "…"; };
const titik = t => /[.!?…:]$/.test(t) ? t : t + ".";

/** Jawaban tentang yang sedang terlihat. layar: hasil lihatLayar(). Mengembalikan null bila tidak ada yang bisa dijelaskan. */
export function jawabLayar(t, layar, data, dibuka) {
  if (!layar) return null;
  const { kartu, judul, teks, tombol } = layar, f = kartu[0], lain = kartu.slice(1, 4);
  if (BACAKAN.test(t)) { const isi = [...new Set([judul, ...teks])].filter(Boolean).map(titik).join(" "); if (isi) return { teks: (/\b(bisa|bisakah|dapat)\b/.test(t) ? "Bisa, Kak. " : "") + "Di layar Kakak tertulis: " + potong(isi, 480), wajah: "happy" }; }
  const sebut = k => k.desain ? k.desain.nama : k.produk ? k.produk.nama : k.nama, isi = k => k.desain ? k.desain.ket : kalimatPertama(k.produk ? k.produk.ringkas : k.ket || "");
  if (f) return {
    teks: (lain.length ? `Di layar Kakak ada ${sambung([f, ...lain].map(sebut))}. ${sebut(f)}: ` : `Yang terlihat di layar Kakak adalah ${sebut(f)}. `) + isi(f) + (f.desain ? "" : lain.length ? " Mau saya buka yang mana?" : " Mau saya buka halamannya?"),
    wajah: "happy", tandai: f.el, produk: f.desain ? undefined : f.produk, daftar: lain.length && kartu.every(k => k.produk && !k.desain) ? [f, ...lain].map(k => k.produk) : undefined,
    tautan: f.desain ? { href: [].concat(f.desain.contoh)[0].url, nama: "Lihat contohnya" } : undefined, pilihan: [f, ...lain].map(k => [lain.length || k.desain ? sebut(k) : "Ya, buka halamannya", (k.produk || k.desain ? "buka " : "tunjukkan ") + (k.desain ? "undangan " : "") + sebut(k)]),
  };
  if (dibuka && (!judul || layar.atas)) return { teks: jelaskan(dibuka), wajah: "happy", tautan: { href: halamanProduk(dibuka), nama: "Lihat " + dibuka.nama } };
  const uraian = potong(layar.bagian.map(titik).join(" "), 320), ada = uraian.length < 60 && tombol.length ? ` Di sini ada ${sambung(tombol.slice(0, 5))}.` : "";
  return judul || uraian ? { teks: (judul ? `Kakak sedang melihat bagian "${judul.replace(/[.?!]+$/, "")}". ` : "Di layar Kakak tertulis: ") + uraian + ada, wajah: "happy", tandai: layar.el } : null;
}

/** Jawaban untuk satu pertanyaan: { teks, wajah, tautan }. dibuka: produk yang halamannya sedang dilihat.
 *  ingat: { produk, daftar } dari jawaban sebelumnya, untuk "ya, buka" dan "yang kedua".
 *  layar: yang sedang terlihat (lihatLayar()), untuk "ini apa?" dan "harga yang ini". */
export function jawab(tanya, data, dibuka, ingat = {}, layar = null) {
  const { PRODUK, KATEGORI, WA_MESEANG } = data;
  const dengar = tanya.trim().replace(/"/g, "").replace(/[.?!]+$/, "").slice(0, 80);
  const t = betulkan(rapi(tanya)), ada = r => r.test(t);
  const wa = (pesan, nama = "Chat WhatsApp") => ({ href: "https://wa.me/" + WA_MESEANG + "?text=" + encodeURIComponent("Halo Olpivandrey, " + pesan), nama });
  const slug = (KENALI.find(([, r]) => ada(r)) || [])[0];
  const disebut = PRODUK.find(x => x.slug === slug) || PRODUK.find(x => t.includes(rapi(x.nama)));
  // "harga yang ini", "buka yang ini": yang dimaksud adalah kartu yang sedang terlihat
  const ini = !disebut && ada(/\b(ini|itu)\b/) && !KATA_KATEGORI.some(([, r]) => ada(r)) && layar?.kartu[0], cocok = disebut || (ini && !dibuka && ini.produk) || undefined;
  const p = cocok || (ada(/\b(website|web|situs|aplikasi|template)\b/) ? undefined : dibuka);
  const buka = p && { href: p.halaman || "/produk.html?p=" + encodeURIComponent(p.slug), nama: "Lihat " + p.nama };
  const kat = ada(/\bwebsite\b|\bweb\b|\bsitus\b/) ? "website" : ada(/\baplikasi\b/) ? "aplikasi" : "", k = KATEGORI.find(x => x.id === kat);
  const sekolah = p && p.slug === "sekolah-ku", antar = cara => { const x = cariTujuan(t, data); return x && jawabTujuan(x, cara, data, dibuka); };

  // Lanjutan dari tawaran sebelumnya: "ya, buka", "yang kedua"
  if (ingat.produk && ada(/^ (ya|iya|yap|yup|boleh|mau|oke|ok|silakan|lanjut|buka|bukakan|bukain)( (ya|iya|boleh|mau|buka|bukakan|bukain|dong|kak|saja|aja|itu|yang itu|halamannya|silakan))* $/)) return jawabTujuan({ produk: ingat.produk }, "buka", data, dibuka);
  if (ingat.daftar && ada(/^ ((saya|mau|pilih|buka|bukakan|tunjukkan|lihat|coba|yang|nomor|nomer|no|ke) )*(pertama|kesatu|satu|1|kedua|dua|2|ketiga|tiga|3|keempat|empat|4|kelima|lima|5|keenam|enam|6|terakhir)( (saja|aja|dong|kak|ya))* $/)) {
    const pilih = ada(/terakhir/) ? ingat.daftar.at(-1) : ingat.daftar[KE.findIndex(ada)]; if (pilih) return jawabTujuan({ produk: pilih }, "buka", data, dibuka);
  }

  if (ini && ada(BUKA) && (ini.produk || ini.desain)) return jawabTujuan(ini, "buka", data, dibuka);
  const tanyaLayar = !disebut && (ada(LAYAR) || ada(BACAKAN)) && !ada(/harga|biaya|berapa|tarif|\bpesan\b|\bbeli\b|\bbayar/) && jawabLayar(t, layar, data, dibuka);
  if (tanyaLayar) return tanyaLayar;

  // Sekolah-Ku, sama dengan tanya jawab di halamannya
  if (ada(/\bdana bos\b|\bbos\b.*sekolah|sekolah.*\bbos\b|(pakai|dengan) bos\b/)) return { teks: "Untuk pembelian dengan dana BOS, cara yang sesuai aturan pengadaan sekolah dibicarakan dulu lewat WhatsApp ya, Kak.", tautan: wa("saya ingin bertanya tentang Sekolah-Ku dengan dana BOS.") };
  if (ada(/14 hari|masa uji|uji coba.*(habis|selesai)|(setelah|sesudah|habis).*uji coba/)) return { teks: "Sekolah-Ku bisa dicoba 14 hari tanpa bayar. Setelah itu, bila belum memilih paket, aplikasinya menjadi baca-saja dan datanya tetap aman.", tautan: { href: "/sekolah-ku/", nama: "Lihat Sekolah-Ku" } };
  if (sekolah && ada(/\bpaket\b|standar|\bpro\b|\bbeda/)) return { teks: "Sekolah-Ku punya paket Standar dan Pro. Semua fitur sekolah ada di keduanya; Pro menambah asisten AI dan kelas daring untuk satu kelas penuh.", tautan: buka };
  if (sekolah && ada(/harga|biaya|berapa|tarif|bayar/)) return { teks: "Harga Sekolah-Ku dihitung dari jumlah siswa aktif dan paketnya, dibayar bulanan atau tahunan. Uji coba 14 hari gratis. Penawarannya lewat WhatsApp ya, Kak.", tautan: wa("saya ingin tahu harga Sekolah-Ku untuk sekolah saya.") };

  if (ada(/\b(scroll|gulir\w*|bagian)\b/)) { const x = cariTujuan(t, data); if (x && x.bagian !== undefined) return jawabTujuan(x, "tunjuk", data, dibuka); }

  // Hal yang hanya bisa dipastikan Olpivandrey sendiri
  if (ada(/berapa (lama|hari)|\bkapan\b|\bdiskon\b|\bpromo\b|\bnego\b|\bgaransi\b|\brefund\b|\bkomplain\b|\bkeluhan\b|\berror\b|\brusak\b/)) return tanyaOlpi();
  if (ada(/\bwhatsapp\b|\bwa\b|\bnomor\b|\bkontak\b|\bhubungi\b|\btelepon\b|\badmin\b|\bcustomer service\b|\bcs\b|\bmanusia\b|orangnya/)) return { teks: "Kakak bisa chat langsung dengan Olpivandrey lewat WhatsApp di 0812-4647-3002.", wajah: "happy", tautan: wa("saya ingin bertanya tentang produk Anda.") };
  if (ada(/\b(cara|gimana|bagaimana|langkah)\b.*\b(pesan|order|beli|memesan|membeli|pesannya|belinya)\b|\b(mau|ingin|bisa) (pesan|order|beli)\b/)) return { teks: "Caranya mudah, Kak. Pilih produknya, lalu tekan tombol pesan untuk chat lewat WhatsApp. Setelah itu pesanan Kakak diproses.", wajah: "happy", tautan: p ? wa("saya ingin memesan " + p.nama + ".", "Pesan " + p.nama) : wa("saya ingin memesan produk.") };
  if (ada(/harga|biaya|berapa|tarif|\bongkos\b|\bmahal\b|\bmurah\b/)) {
    if (p) return { teks: p.nama + ": " + p.harga + ".", tautan: /whatsapp/i.test(p.harga) ? wa("saya ingin tahu harga " + p.nama + ".", "Tanya harga") : buka };
    return { teks: "Harganya sesuai paket dan kebutuhan Kakak, jadi ditanyakan dulu lewat WhatsApp. Aplikasi kecil seperti kwitansi dan patungan gratis dipakai.", tautan: wa("saya ingin tahu harga produk Anda.", "Tanya harga") };
  }
  if (ada(/\bbayar|pembayaran|transfer|rekening|\bqris\b|\bcicil/)) return { teks: "Pembayaran dibicarakan langsung lewat WhatsApp setelah Kakak memilih produk.", tautan: wa("saya ingin bertanya cara pembayaran.") };
  if ((ada(BUKA) || ada(TUNJUK) ? ada(/\b(contoh|contohnya|demo|demonya|pratinjau|aplikasinya)\b/) : ada(/\b(coba|pakai)\b/)) && !cariTujuan(t, data)?.desain) {
    const c = cocok || ingat.produk || dibuka; if (c && c.demo) return c.demo.startsWith("/alat/") && dibuka !== c ? { teks: `Baik, Kak. Saya buka ${c.nama}, bisa langsung dipakai.`, wajah: "happy", arah: { cara: "buka", url: c.demo } } : { teks: `Ini contoh ${c.nama}, Kak. Ketuk tautannya untuk membuka.`, wajah: "happy", tautan: { href: c.demo, nama: c.labelDemo || "Lihat contohnya" }, produk: c };
  }
  if (ada(BUKA) || ada(TUNJUK)) { const j = antar(ada(BUKA) ? "buka" : "tunjuk"); if (j) return j; }
  if (p && ada(/\bisinya\b|\bisi\b|\bfitur|dapat apa|\bkelebihan|\bkeunggulan|apa saja yang/) && p.isi && p.isi.length) return { teks: "Yang Kakak dapat: " + p.isi.slice(0, 3).join(". ") + "." + (p.isi.length > 3 ? " Selengkapnya ada di halaman produknya." : ""), wajah: "happy", tautan: buka };
  if (p && ada(/\b(ini|itu) (apa|untuk apa|produk apa)\b|\bapa (ini|itu)\b|jelaskan|ceritakan|\btentang (ini|produk ini)\b/)) return { teks: jelaskan(p), wajah: "happy", tautan: buka };
  // Hanya menyebut produknya: tandai bila terlihat di halaman ini, selain itu tawarkan untuk membukanya
  if (cocok && cocok !== dibuka) { const j = antar("tunjuk-saja"); if (j) return j; }
  if (cocok) return { teks: p.ringkas, wajah: "happy", tautan: buka, produk: p };
  if (ada(/gratis|\bcoba\b|\bdemo\b|\bcontoh/)) return { teks: "Hampir semua produk punya contoh yang bisa dicoba dulu. Studio Undangan gratis dicoba, Sekolah-Ku gratis 14 hari, dan aplikasi kecil di sini gratis dipakai.", wajah: "happy", tautan: { href: "/kategori.html?k=aplikasi", nama: "Lihat aplikasi gratis" } };
  if (ada(/(produk|jual|jualan|layanan|jasa|tersedia|sediakan)|\bada apa\b/) && !k) return { teks: "Di sini ada " + KATEGORI.map(x => x.nama.toLowerCase()).join(", ").replace(/, ([^,]*)$/, ", dan $1") + ".", wajah: "happy", tautan: { href: "/#kategori", nama: "Lihat semua produk" }, pilihan: KATEGORI.map(x => [x.nama, "tunjukkan " + x.nama]) };
  if (ada(/siapa.*(olpi|pemilik|pembuat|owner|yang (buat|bikin))|\btentang olpi|olpivandrey (itu )?siapa/)) return { teks: "Olpivandrey membuat dan merawat sendiri semua produk di sini, dan melayani setiap pesanan langsung lewat WhatsApp.", tautan: { href: "/#tentang", nama: "Tentang Olpivandrey" } };
  if (ada(/siapa (kamu|anda|namamu|nama)|\bnama(mu| kamu)\b|kamu (siapa|robot|ai)|\brobot\b/)) return { teks: "Saya asisten otomatis di toko Olpivandrey. Saya bisa menjawab soal produk, harga, dan cara pesan, serta menjelaskan yang sedang tampil di layar. Selebihnya saya sambungkan ke WhatsApp.", wajah: "proud" };
  if (ada(/terima ?kasih|makasih|thanks|thank you/)) return { teks: "Sama-sama, Kak. Senang bisa membantu.", wajah: "happy" };
  if (ada(MAU)) { const j = antar("tunjuk"); if (j && (!j.arah?.bagian || j.arah.bagian === "semua")) return j; }
  if (k) { const j = antar("tunjuk-saja"); if (j) return j; }
  if (k) return { teks: k.nama + ": " + k.ket, wajah: "happy", tautan: { href: "/kategori.html?k=" + k.id, nama: "Lihat " + k.nama.toLowerCase() } };
  if (ada(/^ (hai|halo|hallo|helo|hello|hi|hei|pagi|siang|sore|malam|permisi|assalamualaikum|selamat (pagi|siang|sore|malam)) /)) return { teks: "Hai juga, Kak. Ada yang bisa saya bantu?", wajah: "happy" };
  // Minta ditunjukkan sesuatu, tetapi produknya tidak dikenali: tawarkan jenisnya, jangan langsung ke WhatsApp
  if ((ada(BUKA) || ada(TUNJUK)) && !ada(/alamat|lokasi/)) return { teks: `Saya menangkap "${dengar}", tetapi belum tahu produk yang mana, Kak. Di sini ada ${sambung(KATEGORI.map(x => x.nama.toLowerCase()))}. Mau lihat yang mana?`, wajah: "curious", pilihan: KATEGORI.map(x => [x.nama, "tunjukkan " + x.nama]) };
  return tanyaOlpi();

  function tanyaOlpi() { return { teks: `Saya menangkap "${dengar}". Itu belum bisa saya jawab, Kak. Olpivandrey bisa menjawabnya langsung lewat WhatsApp.`, wajah: "curious", tautan: wa("saya ingin bertanya: " + tanya.trim().slice(0, 300), "Kirim pertanyaan ini") }; }
}

const simpanan = k => { try { return localStorage.getItem(k); } catch { return null; } };
// Pengunjung tadi menyuruh robot pergi; yang tampil hanya tombol "Panggil robot".
const sedangPergi = () => { try { return !!sessionStorage.getItem("nexora.robot.pergi"); } catch { return false; } };
/** Robot 3D perlu waktu untuk diunduh, jadi gambarnya dipasang dulu di tempat yang sama. Mengembalikan fungsi penghapusnya. */
function pasangGambar() {
  if (simpanan("nexora.robot.mati") === "true" || sedangPergi()) return () => {};
  let letak = null; try { letak = JSON.parse(simpanan("nexora.robot.letak")); } catch {}
  const w = +simpanan("toko.robot.ukuran") || 140, h = w * 1.35, W = innerWidth - w, H = innerHeight - h, batas = (v, m) => Math.max(0, Math.min(m, v));
  const g = new Image(); g.alt = ""; g.dataset.robotGambar = ""; g.src = "/gambar/robot.webp";
  g.style.cssText = `position:fixed;z-index:59;width:${w}px;height:${h}px;max-width:none;pointer-events:none;left:${batas(letak ? letak[0] * W : 8, W)}px;bottom:${batas(letak ? letak[1] * H : 8, H)}px`;
  document.body.append(g); return () => g.remove();
}
function unduhDulu() {
  for (const f of ["tampil.js", "robot.js", "dunia.js", "three.module.min.js", "pkg/nexora.js", "pkg/nexora_bg.wasm"]) {
    const l = document.createElement("link"), wasm = f.endsWith(".wasm"); l.rel = wasm ? "preload" : "modulepreload"; if (wasm) l.as = "fetch"; l.crossOrigin = "anonymous"; l.fetchPriority = "low"; l.href = ASAL + f; document.head.append(l);
  }
}

/** Tandai satu bagian halaman dan gulirkan ke sana. Bagian atasnya diletakkan dekat tepi atas supaya tidak tertutup robot dan kotak teksnya. */
function sorot(el, gulir = true) {
  if (!document.getElementById("gaya-sorot")) { const g = document.createElement("style"); g.id = "gaya-sorot"; g.textContent = "@keyframes robot-sorot{50%{outline-color:#59cfff44}}.robot-sorot{outline:4px solid #1aa7ff!important;outline-offset:4px;animation:robot-sorot 1.2s 5}.strip .robot-sorot{outline-offset:-4px}@media (prefers-reduced-motion:reduce){.robot-sorot{animation:none}}"; document.head.append(g); }
  const halus = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", rak = el.closest(".strip");
  if (rak && gulir) rak.scrollTo({ left: el.offsetLeft - rak.offsetLeft - 8, behavior: halus });
  if (gulir) scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - Math.min(100, innerHeight * .12)), behavior: halus });
  for (const x of document.querySelectorAll(".robot-sorot")) x.classList.remove("robot-sorot");
  el.classList.add("robot-sorot"); setTimeout(() => el.classList.remove("robot-sorot"), 7000);
}
const terlihat = el => !!el && el.getClientRects().length > 0;
/** Bagian halaman ini yang memuat tujuan, atau undefined. */
function cariDiHalaman({ url, slug, kategori, bagian, desain }) {
  const saring = k => document.querySelector(`#filters [data-k="${k}"]`)?.click();
  if (desain) return [...document.querySelectorAll(".tema")].find(x => x.querySelector("h3")?.textContent === desain);
  if (bagian) { const el = document.getElementById(bagian); if (bagian === "semua" && el) saring("semua"); return /^\/(index\.html)?$/.test(location.pathname) && terlihat(el) ? el : undefined; }
  if (kategori) { if (document.getElementById("filters")) { saring(kategori); return document.getElementById("semua"); } return new URLSearchParams(location.search).get("k") === kategori ? document.getElementById("daftar-produk") || undefined : undefined; }
  const cari = () => [...document.querySelectorAll(".mini,.produk")].find(x => terlihat(x) && [...x.querySelectorAll("a[href]")].some(a => a.origin === location.origin && a.pathname + a.search === url));
  const el = slug && cari(); if (el || !slug || !document.getElementById("filters")) return el || undefined; saring("semua"); return cari();
}
/** Yang sedang terlihat di layar pengunjung: kartu produk atau desain (paling menonjol lebih dulu), judul bagian, dan teksnya.
 *  Hanya isi halaman toko ini. Isi kolom yang diketik pengunjung tidak dibaca. */
function lihatLayar({ PRODUK }, dibuka) {
  const induk = document.querySelector("dialog[open]") || document.body, kepala = document.querySelector("header"), batas = kepala && /sticky|fixed/.test(getComputedStyle(kepala).position) ? Math.max(0, kepala.getBoundingClientRect().bottom) : 0;
  const bersih = e => (e.innerText || "").replace(/\s+/g, " ").trim(), alat = location.pathname.startsWith("/alat/");
  const terbuka = e => !e.closest("header,nav,footer,[data-robot-nexora],[data-robot-gambar],.bg,.dok,[aria-hidden=true]") && (!e.checkVisibility || e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }));
  const bagian = e => { const r = e.getBoundingClientRect(), w = Math.min(r.right, innerWidth) - Math.max(r.left, 0), h = Math.min(r.bottom, innerHeight) - Math.max(r.top, batas); return w > 0 && h > 0 ? { r, luas: w * h / (r.width * r.height) } : { r, luas: 0 }; };
  const X = innerWidth / 2, Y = batas + (innerHeight - batas) * .42;
  const kartu = [...induk.querySelectorAll(".mini,.produk,.tema,.product-card")].filter(terbuka).map(el => {
    const { r, luas } = bagian(el), nama = (el.querySelector("h3,h4,strong,b")?.textContent || "").replace(/^[^\p{L}\d]+/u, "").trim();
    const url = [...el.querySelectorAll("a[href]")].filter(a => a.origin === location.origin).map(a => a.pathname + a.search), desain = el.matches(".tema") && dibuka?.pilihan?.find(d => d.nama === nama);
    return { el, nama, ket: bersih(el.querySelector("p") || el), desain: desain || undefined, produk: desain ? dibuka : PRODUK.find(p => url.includes(halamanProduk(p))), luas, jarak: Math.hypot(((r.left + r.right) / 2 - X) * .5, (r.top + r.bottom) / 2 - Y) };
  }).filter(k => k.luas > .45 && k.nama).sort((a, b) => a.jarak - b.jarak);
  const unsur = [...induk.querySelectorAll(alat ? "h1,h2,h3,p" : "h1,h2,h3,h4,p,li,dt,dd,summary,figcaption")].filter(e => terbuka(e) && !(e.matches("li,dd") && e.querySelector("p,h3,h4")) && bersih(e));
  const judulan = unsur.filter(e => e.matches("h1,h2,h3") && e.getBoundingClientRect().top < batas + (innerHeight - batas) * .6), el = judulan.at(-1), tampak = unsur.filter(e => bagian(e).luas > .6);
  // Hanya teks sesudah judul bagian yang sedang dilihat
  const sesudah = tampak.filter(e => !el || (el !== e && el.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING)), akhir = sesudah.findIndex(e => e.matches("h1,h2,h3"));
  const rapikan = a => [...new Set(a.map(bersih).filter(x => x.length > 2))];
  const tombol = [...induk.querySelectorAll("button,label,a[href]")].filter(e => terbuka(e) && bagian(e).luas > .6).map(bersih).filter(x => x.length > 2 && x.length < 40);
  const utama = el && el.closest("section,article") || el;
  return { kartu, judul: el ? bersih(el) : "", atas: scrollY < 80 || tampak.some(e => e.matches("h1")), el: utama && utama.getBoundingClientRect().height < innerHeight * 1.2 ? utama : el, teks: rapikan(sesudah), bagian: rapikan(akhir < 0 ? sesudah : sesudah.slice(0, akhir)), tombol: [...new Set(tombol)] };
}

/** Ubah jawab() menjadi jawaban robot yang menunjuk bagian halaman atau membuka halaman lain. */
function antar(j) {
  if (j.tandai) return { ...j, gerak: "point", aksi: () => sorot(j.tandai, false) };
  const a = j.arah; if (!a) return j;
  const el = a.cara !== "buka" && cariDiHalaman(a); if (el) return { ...j, gerak: "point", aksi: () => sorot(el) };
  if (a.cara === "tunjuk-saja") return { ...j, tautan: j.tautan || { href: a.url, nama: "Lihat daftarnya" } };
  return { ...j, teks: a.cara === "buka" ? j.teks : j.teksBuka, buka: a.url, titip: { desain: a.desain, bagian: a.bagian } };
}

async function mulai() {
  const beranda = /^\/(index\.html)?$/.test(location.pathname);
  // Pilihan pengunjung: asisten hanya di beranda. Dikembalikan lewat menu ⋯ robot di beranda.
  const diBeranda = () => simpanan("toko.robot.beranda") === "1";
  const pindah = v => { try { localStorage.setItem("toko.robot.beranda", v ? "1" : "0"); } catch {} };
  if (!beranda && diBeranda()) return;
  const hapusGambar = pasangGambar();
  // Unduhan besar menunggu isi halaman selesai supaya toko tidak melambat, paling lama 2,5 detik.
  if (document.readyState !== "complete") await new Promise(ok => { addEventListener("load", ok, { once: true }); setTimeout(ok, 2500); });
  unduhDulu();
  try { await hidupkan(beranda, diBeranda, pindah); } finally { requestAnimationFrame(() => requestAnimationFrame(hapusGambar)); } // sesudah robot 3D tergambar
  const k = document.querySelector("[data-robot-nexora]")?.shadowRoot?.querySelector(".k"); try { if (k) localStorage.setItem("toko.robot.ukuran", k.offsetWidth); } catch {}
}
async function hidupkan(beranda, diBeranda, pindah) {
  if (!window.PRODUK) await new Promise((ok, gagal) => { const s = document.createElement("script"); s.src = "/produk.js"; s.onload = ok; s.onerror = gagal; document.head.append(s); });
  const dibuka = produkDibuka(location, window.PRODUK);
  const { tampilkan } = await import(NEXORA);
  // Halaman ini dibuka oleh robot atas permintaan pengunjung: sapaannya menjelaskan yang diminta.
  let titip = null; try { const a = JSON.parse(sessionStorage.getItem("nexora.robot.antar")); if (a && Date.now() - a.waktu < 30000) titip = a.data || {}; } catch {}
  const desain = titip?.desain && dibuka?.pilihan?.find(d => d.nama === titip.desain), kat = titip && location.pathname.startsWith("/kategori") && window.KATEGORI.find(k => k.id === new URLSearchParams(location.search).get("k"));
  const sapaan = desain ? `Ini ${desain.nama}, Kak. ${desain.ket}` : kat ? `Ini daftar ${kat.nama.toLowerCase()}, Kak. ${kat.ket} Mau saya jelaskan yang mana?` : titip && !dibuka ? "Ini dia, Kak. Ada lagi yang bisa saya bantu?" : dibuka ? jelaskan(dibuka) : SAPAAN;
  if (desain || titip?.bagian) { const el = cariDiHalaman(titip); if (el) setTimeout(() => sorot(el), 300); }
  let ingat = { daftar: kat ? window.PRODUK.filter(p => p.kategori === kat.id) : undefined };
  let lepas = () => {};
  // "Tunggu di beranda": dari halaman lain robot berjalan keluar, lalu hanya tampil di beranda.
  const keBeranda = async () => {
    if (beranda) { pindah(true); return lepas.robot?.()?.ucap("Siap, Kak. Saya tunggu di beranda."); }
    pindah(true); await lepas.robot?.()?.pergi("pergi", { pamit: "Siap, Kak. Saya tunggu di beranda.", ingat: false }); lepas();
  };
  const keSemua = () => { pindah(false); lepas.robot?.()?.ucap("Siap, Kak. Saya ikut ke semua halaman."); };
  const tampil = async () => {
    lepas = await tampilkan("beranda", {
      sapaan, halaman: dibuka ? "." + dibuka.slug : kat ? ".k-" + kat.id : "",
      tanya: async t => { const j = jawab(t, window, dibuka, ingat, lihatLayar(window, dibuka)); ingat = { produk: j.produk, daftar: j.daftar }; return antar(j); },
      pilihan: dibuka ? [dibuka.isi ? "Isinya apa?" : "Jelaskan yang di layar", "Harganya?", "Cara pesan?", ["Pindahkan ke beranda", keBeranda]] : ingat.daftar?.length < 5 ? ingat.daftar.map(p => p.nama) : PILIHAN,
      menuTambahan: () => beranda && diBeranda() ? [["Tampilkan di semua halaman", keSemua]] : [[beranda ? "Tunggu di beranda saja" : "Pindahkan ke beranda", keBeranda]],
      perintah: { beranda: keBeranda, ikut: keSemua },
      atur: { posisi: "kiri" }, // kanan bawah dipakai tombol WhatsApp
    });
  };
  await tampil();
}
if (typeof document !== "undefined") mulai().catch(e => console.warn("Robot tidak bisa tampil.", e));
