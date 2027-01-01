// Robot asisten di halaman toko. Gambar dan gerak robot dimuat dari aplikasi NEXORA; sapaan dan jawabannya diatur di sini.
// Jawaban diambil dari produk.js dan aturan di bawah, tanpa AI dan tanpa biaya. Yang tidak dikenali diarahkan ke WhatsApp.
// Karakter, suara, ukuran, dan on/off mengikuti NEXORA > Robot (pengaturan halaman depan).
const ASAL = "https://nexora-olpivandrey.vercel.app/robot/", NEXORA = ASAL + "tampil.js";
export const SAPAAN = "Hai Kak, selamat datang, perkenalkan, saya asisten Olpivandrey. Jangan ragu untuk bertanya, jika kakak butuh bantuan.";
const PILIHAN = ["Ada produk apa saja?", "Bagaimana cara pesan?", "Berapa harganya?"]; // tombol siap ketuk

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

/** Jawaban untuk satu pertanyaan: { teks, wajah, tautan }. dibuka: produk yang halamannya sedang dilihat. */
export function jawab(tanya, { PRODUK, KATEGORI, WA_MESEANG }, dibuka) {
  const t = rapi(tanya), ada = r => r.test(t);
  const wa = (pesan, nama = "Chat WhatsApp") => ({ href: "https://wa.me/" + WA_MESEANG + "?text=" + encodeURIComponent("Halo Olpivandrey, " + pesan), nama });
  const slug = (KENALI.find(([, r]) => ada(r)) || [])[0];
  const cocok = PRODUK.find(x => x.slug === slug) || PRODUK.find(x => t.includes(rapi(x.nama)));
  const p = cocok || (ada(/\b(website|web|situs|aplikasi|template)\b/) ? undefined : dibuka);
  const buka = p && { href: p.halaman || "/produk.html?p=" + encodeURIComponent(p.slug), nama: "Lihat " + p.nama };
  const kat = ada(/\bwebsite\b|\bweb\b|\bsitus\b/) ? "website" : ada(/\baplikasi\b/) ? "aplikasi" : "", k = KATEGORI.find(x => x.id === kat);
  const sekolah = p && p.slug === "sekolah-ku";

  // Sekolah-Ku, sama dengan tanya jawab di halamannya
  if (ada(/\bdana bos\b|\bbos\b.*sekolah|sekolah.*\bbos\b|(pakai|dengan) bos\b/)) return { teks: "Untuk pembelian dengan dana BOS, cara yang sesuai aturan pengadaan sekolah dibicarakan dulu lewat WhatsApp ya, Kak.", tautan: wa("saya ingin bertanya tentang Sekolah-Ku dengan dana BOS.") };
  if (ada(/14 hari|masa uji|uji coba.*(habis|selesai)|(setelah|sesudah|habis).*uji coba/)) return { teks: "Sekolah-Ku bisa dicoba 14 hari tanpa bayar. Setelah itu, bila belum memilih paket, aplikasinya menjadi baca-saja dan datanya tetap aman.", tautan: { href: "/sekolah-ku/", nama: "Lihat Sekolah-Ku" } };
  if (sekolah && ada(/\bpaket\b|standar|\bpro\b|\bbeda/)) return { teks: "Sekolah-Ku punya paket Standar dan Pro. Semua fitur sekolah ada di keduanya; Pro menambah asisten AI dan kelas daring untuk satu kelas penuh.", tautan: buka };
  if (sekolah && ada(/harga|biaya|berapa|tarif|bayar/)) return { teks: "Harga Sekolah-Ku dihitung dari jumlah siswa aktif dan paketnya, dibayar bulanan atau tahunan. Uji coba 14 hari gratis. Penawarannya lewat WhatsApp ya, Kak.", tautan: wa("saya ingin tahu harga Sekolah-Ku untuk sekolah saya.") };

  // Hal yang hanya bisa dipastikan Olpivandrey sendiri
  if (ada(/berapa (lama|hari)|\bkapan\b|\bdiskon\b|\bpromo\b|\bnego\b|\bgaransi\b|\brefund\b|\bkomplain\b|\bkeluhan\b|\berror\b|\brusak\b/)) return tanyaOlpi();
  if (ada(/\bwhatsapp\b|\bwa\b|\bnomor\b|\bkontak\b|\bhubungi\b|\btelepon\b|\badmin\b|\bcustomer service\b|\bcs\b|\bmanusia\b|orangnya/)) return { teks: "Kakak bisa chat langsung dengan Olpivandrey lewat WhatsApp di 0812-4647-3002.", wajah: "happy", tautan: wa("saya ingin bertanya tentang produk Anda.") };
  if (ada(/\b(cara|gimana|bagaimana|langkah)\b.*\b(pesan|order|beli|memesan|membeli|pesannya|belinya)\b|\b(mau|ingin|bisa) (pesan|order|beli)\b/)) return { teks: "Caranya mudah, Kak. Pilih produknya, lalu tekan tombol pesan untuk chat lewat WhatsApp. Setelah itu pesanan Kakak diproses.", wajah: "happy", tautan: p ? wa("saya ingin memesan " + p.nama + ".", "Pesan " + p.nama) : wa("saya ingin memesan produk.") };
  if (ada(/harga|biaya|berapa|tarif|\bongkos\b|\bmahal\b|\bmurah\b/)) {
    if (p) return { teks: p.nama + ": " + p.harga + ".", tautan: /whatsapp/i.test(p.harga) ? wa("saya ingin tahu harga " + p.nama + ".", "Tanya harga") : buka };
    return { teks: "Harganya sesuai paket dan kebutuhan Kakak, jadi ditanyakan dulu lewat WhatsApp. Aplikasi kecil seperti kwitansi dan patungan gratis dipakai.", tautan: wa("saya ingin tahu harga produk Anda.", "Tanya harga") };
  }
  if (ada(/\bbayar|pembayaran|transfer|rekening|\bqris\b|\bcicil/)) return { teks: "Pembayaran dibicarakan langsung lewat WhatsApp setelah Kakak memilih produk.", tautan: wa("saya ingin bertanya cara pembayaran.") };
  if (p && ada(/\bisinya\b|\bisi\b|\bfitur|dapat apa|\bkelebihan|\bkeunggulan|apa saja yang/) && p.isi && p.isi.length) return { teks: "Yang Kakak dapat: " + p.isi.slice(0, 3).join(". ") + "." + (p.isi.length > 3 ? " Selengkapnya ada di halaman produknya." : ""), wajah: "happy", tautan: buka };
  if (p && ada(/\b(ini|itu) (apa|untuk apa|produk apa)\b|\bapa (ini|itu)\b|jelaskan|ceritakan|\btentang (ini|produk ini)\b/)) return { teks: jelaskan(p), wajah: "happy", tautan: buka };
  if (cocok) return { teks: p.ringkas, wajah: "happy", tautan: buka };
  if (ada(/gratis|\bcoba\b|\bdemo\b|\bcontoh/)) return { teks: "Hampir semua produk punya contoh yang bisa dicoba dulu. Studio Undangan gratis dicoba, Sekolah-Ku gratis 14 hari, dan aplikasi kecil di sini gratis dipakai.", wajah: "happy", tautan: { href: "/kategori.html?k=aplikasi", nama: "Lihat aplikasi gratis" } };
  if (ada(/(produk|jual|jualan|layanan|jasa|tersedia|sediakan)/) && !k) return { teks: "Di sini ada " + KATEGORI.map(x => x.nama.toLowerCase()).join(", ").replace(/, ([^,]*)$/, ", dan $1") + ".", wajah: "happy", tautan: { href: "/#kategori", nama: "Lihat semua produk" } };
  if (ada(/siapa.*(olpi|pemilik|pembuat|owner|yang (buat|bikin))|\btentang olpi|olpivandrey (itu )?siapa/)) return { teks: "Olpivandrey membuat dan merawat sendiri semua produk di sini, dan melayani setiap pesanan langsung lewat WhatsApp.", tautan: { href: "/#tentang", nama: "Tentang Olpivandrey" } };
  if (ada(/siapa (kamu|anda|namamu|nama)|\bnama(mu| kamu)\b|kamu (siapa|robot|ai)|\brobot\b/)) return { teks: "Saya asisten otomatis di toko Olpivandrey. Saya bisa menjawab soal produk, harga, dan cara pesan. Selebihnya saya sambungkan ke WhatsApp.", wajah: "proud" };
  if (ada(/terima ?kasih|makasih|thanks|thank you/)) return { teks: "Sama-sama, Kak. Senang bisa membantu.", wajah: "happy" };
  if (k) return { teks: k.nama + ": " + k.ket, wajah: "happy", tautan: { href: "/kategori.html?k=" + k.id, nama: "Lihat " + k.nama.toLowerCase() } };
  if (ada(/^ (hai|halo|hallo|helo|hello|hi|hei|pagi|siang|sore|malam|permisi|assalamualaikum|selamat (pagi|siang|sore|malam)) /)) return { teks: "Hai juga, Kak. Ada yang bisa saya bantu?", wajah: "happy" };
  return tanyaOlpi();

  function tanyaOlpi() { return { teks: "Itu belum bisa saya jawab, Kak. Olpivandrey bisa menjawabnya langsung lewat WhatsApp.", wajah: "curious", tautan: wa("saya ingin bertanya: " + tanya.trim().slice(0, 300), "Kirim pertanyaan ini") }; }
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
  let lepas = () => {};
  // "Tunggu di beranda": dari halaman lain robot berjalan keluar, lalu hanya tampil di beranda.
  const keBeranda = async () => {
    if (beranda) { pindah(true); return lepas.robot?.()?.ucap("Siap, Kak. Saya tunggu di beranda."); }
    pindah(true); await lepas.robot?.()?.pergi("pergi", { pamit: "Siap, Kak. Saya tunggu di beranda.", ingat: false }); lepas();
  };
  const keSemua = () => { pindah(false); lepas.robot?.()?.ucap("Siap, Kak. Saya ikut ke semua halaman."); };
  const tampil = async () => {
    lepas = await tampilkan("beranda", {
      sapaan: dibuka ? jelaskan(dibuka) : SAPAAN, halaman: dibuka ? "." + dibuka.slug : "",
      tanya: async t => jawab(t, window, dibuka),
      pilihan: dibuka ? [...(dibuka.isi ? ["Isinya apa?"] : []), "Harganya?", "Cara pesan?", ["Pindahkan ke beranda", keBeranda]] : PILIHAN,
      menuTambahan: () => beranda && diBeranda() ? [["Tampilkan di semua halaman", keSemua]] : [[beranda ? "Tunggu di beranda saja" : "Pindahkan ke beranda", keBeranda]],
      perintah: { beranda: keBeranda, ikut: keSemua },
      atur: { posisi: "kiri" }, // kanan bawah dipakai tombol WhatsApp
    });
  };
  await tampil();
}
if (typeof document !== "undefined") mulai().catch(e => console.warn("Robot tidak bisa tampil.", e));
