/* Tampilan undangan untuk tamu: sampul, animasi buka, musik, gulir, dan buku tamu.
   Dipakai oleh pratinjau di Studio Undangan dan oleh halaman undangan asli (/undangan/<alamat>). */
var DASAR = "/buat-undangan/";
// Berkas bawaan diawali alamat folder ini; selain itu hanya https:// dan blob: milik peramban sendiri
function alamatBerkas(s) {
  s = String(s || "");
  if (/^(foto|musik)\/[a-z0-9-]+\.(svg|mp3)$/.test(s)) return DASAR + s;
  return /^https:\/\/[^\s"'<>]+$/.test(s) ? s : "";
}
var Tampil = (function () {
  var esc = Undangan.esc, suara = null, io = null, jam = 0;
  function ikon(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>'; }
  var NADA = "M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z", BISU = "M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6";
  function henti() { if (suara) { suara.pause(); suara = null; } if (io) io.disconnect(); clearInterval(jam); }
  function kartuUcapan(l) { return l.filter(function (x) { return x.ucapan; }).slice(0, 100).map(function (x) { return "<div><b>" + esc(x.nama) + "</b> <small>" + (x.hadir === true || x.hadir === "ya" ? "Hadir" : "Berhalangan") + "</small><p>" + esc(x.ucapan) + "</p></div>"; }).join(""); }

  // o: url(src), tamu, cap (tanda air), ucapan (Promise daftar), kirim(isian) -> Promise daftar, kabar(teks)
  function buka(p, d, o) {
    henti();
    var buat = Undangan.buat(d, { url: o.url, tamu: o.tamu }), kls = Undangan.kelas(d), st = Undangan.gayaAkar(d, p.clientHeight), l = d.bagian.filter(function (b) { return !b.sembunyi; });
    p.innerHTML = '<div class="gulir kunci' + (d.animasi !== "tanpa" ? " anim " + d.animasi : "") + '" tabindex="-1"><div class="' + kls + '" style="' + st + '">' + l.filter(function (b) { return b.jenis !== "sampul"; }).map(buat).join("") + (o.kaki || "") + '</div></div><div class="tirai ' + kls + '" style="' + st + ';background:none">' + l.filter(function (b) { return b.jenis === "sampul"; }).slice(0, 1).map(buat).join("") + "</div>" + (o.cap ? '<div class="cap" aria-hidden="true"><svg><defs><pattern id="cp" width="210" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><text x="6" y="60" font-size="25" font-weight="800" font-family="sans-serif" fill="#fff">PRATINJAU</text></pattern></defs><rect width="100%" height="100%" fill="url(#cp)"/></svg></div>' : "");
    if (!o.tamu) p.querySelectorAll(".yth").forEach(function (x) { x.hidden = true; });
    var g = p.querySelector(".gulir"), t = p.querySelector(".tirai"), daftar = function (x) { p.querySelectorAll(".uc").forEach(function (u) { u.innerHTML = kartuUcapan(x || []); }); };
    Undangan.hitung(p); jam = setInterval(function () { Undangan.hitung(p); }, 1000);
    if (o.ucapan) o.ucapan.then(daftar, function () {});
    p.onclick = function (e) {
      var s = e.target.closest("[data-salin]"), n = e.target.closest(".nada");
      if (s) { try { navigator.clipboard.writeText(s.dataset.salin).then(function () { o.kabar("Nomor disalin"); }, function () { o.kabar("Tekan lama nomornya untuk menyalin"); }); } catch (x) { o.kabar("Tekan lama nomornya untuk menyalin"); } }
      if (n && suara) { suara.paused ? suara.play().catch(function () {}) : suara.pause(); n.innerHTML = ikon(suara.paused ? BISU : NADA); }
      if (!e.target.closest("[data-buka]") || t.dataset.sudah) return;
      t.dataset.sudah = 1; t.classList.add(d.buka); g.classList.remove("kunci"); setTimeout(function () { t.remove(); }, 950);
      io = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("lihat"); io.unobserve(x.target); } }); }, { root: g, threshold: .08 });
      p.querySelectorAll(".gulir .bg").forEach(function (x) { io.observe(x); }); g.focus({ preventScroll: true });
      var src = d.musik.src && o.url(d.musik.src), m = +d.musik.mulai || 0;
      if (src) {
        suara = new Audio(src); suara.volume = .6;
        suara.onloadedmetadata = function () { if (m && m < this.duration) this.currentTime = m; };
        suara.onended = function () { this.currentTime = m && m < this.duration ? m : 0; this.play().catch(function () {}); };
        p.insertAdjacentHTML("beforeend", '<button class="nada" type="button" aria-label="Nyalakan atau matikan musik">' + ikon(NADA) + "</button>");
        suara.play().catch(function () { var b = p.querySelector(".nada"); if (b) b.innerHTML = ikon(BISU); });
      }
    };
    p.onchange = function (e) { if (e.target.name === "hadir") e.target.form.querySelector(".jm").hidden = e.target.value !== "ya"; };
    p.onsubmit = function (e) {
      e.preventDefault(); var f = e.target, b = f.querySelector("button.tombol"), nm = f.nama.value.trim();
      if (!nm) { o.kabar("Isi nama dulu"); f.nama.focus(); return; }
      if (b) b.disabled = true;
      o.kirim({ nama: nm, hadir: f.hadir.value === "ya", jumlah: +f.jumlah.value, ucapan: f.ucapan.value.trim() }).then(function (x) { daftar(x); f.ucapan.value = ""; o.kabar("Terima kasih, konfirmasi Anda sudah terkirim."); }, function (x) { o.kabar(x.message); }).then(function () { if (b) b.disabled = false; });
    };
  }
  return { buka: buka, henti: henti };
})();

/* Halaman undangan asli. Dipanggil dari /undangan/index.html */
function tampilStudio(data, slug, tamu, rpc) {
  var d = rapikanProyek(data), w = document.createElement("div"), k = document.createElement("div"), kT;
  document.title = "Undangan " + d.mempelai[0].panggilan + " & " + d.mempelai[1].panggilan;
  document.querySelector('meta[name="theme-color"]').content = d.warna.latar;
  var f = {}; ["Figtree", "Amiri", d.font.judul, d.font.isi].concat(Object.keys(d.gt).map(function (g) { return d.gt[g].font; })).forEach(function (n) { FONT.forEach(function (x) { if (x[0] === n) f[x[3]] = 1; }); });
  var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + Object.keys(f).join("&family=") + "&display=swap"; document.head.appendChild(l);
  w.className = "ponsel asli"; k.className = "kabar"; k.setAttribute("role", "status"); k.hidden = true;
  document.body.className = "studio-asli"; document.body.style.background = d.warna.utama; document.body.innerHTML = ""; document.body.appendChild(w); document.body.appendChild(k);
  Tampil.buka(w, d, {
    url: alamatBerkas, tamu: tamu, ucapan: rpc("ambil_buku_tamu", { p_slug: slug, p_batas: 100 }).then(function (r) { return r.ucapan; }),
    kaki: '<p class="buatan">Undangan digital oleh <a href="/">Olpivandrey</a></p>',
    kabar: function (t) { k.textContent = t; k.hidden = false; clearTimeout(kT); kT = setTimeout(function () { k.hidden = true; }, 3200); },
    kirim: function (x) {
      return rpc("kirim_ucapan", { p_slug: slug, p_nama: x.nama, p_hadir: x.hadir, p_jumlah: x.jumlah, p_ucapan: x.ucapan }).then(function (r) { return r.ucapan; }, function (e) { throw new Error(/Terlalu banyak/.test(e.message) ? "Terlalu banyak kiriman. Coba lagi beberapa menit lagi." : "Belum terkirim. Periksa koneksi lalu coba lagi."); });
    }
  });
}
