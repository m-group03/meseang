/* Studio Undangan: beranda, editor, pratinjau, dan daftar tamu.
   Draf disimpan di peramban pengguna (IndexedDB). Setelah diaktifkan dengan kode edit,
   undangan, foto, lagu, dan daftar tamu juga disimpan di Supabase proyek "Meseang". */
(function () {
  "use strict";
  var SUPABASE_URL = "https://wqulchqfsdgltdvrowlh.supabase.co";
  var SUPABASE_KEY = "sb_publishable_n5XdjCjQPNv4ucVdct3V_g_N5TQk1-3"; // kunci publik, aman di peramban
  var ALAMAT = location.origin + "/undangan/", WA_PEMILIK = "6281246473002";
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); };
  var esc = Undangan.esc, salin = function (o) { return JSON.parse(JSON.stringify(o)); };

  /* ---------- Ikon ---------- */
  var IK = { kiri: "M15 5l-7 7 7 7", undo: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3", redo: "M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3", mata: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z", tutup: "M3 3l18 18M10 5.300A9 9 0 0112 5c6 0 10 7 10 7a18 18 0 01-3 3.600M6 7a17 17 0 00-4 5s4 7 10 7a9 9 0 004-1", kirim: "M22 2L11 13M22 2l-7 20-4-9-9-4z", ulang: "M3 12a9 9 0 109-9 9 9 0 00-7 3L3 8M3 3v5h5", x: "M6 6l12 12M18 6L6 18", naik: "M12 19V5M6 11l6-6 6 6", turun: "M12 5v14M6 13l6 6 6-6", hapus: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13", pegang: "M9 6h.010M15 6h.010M9 12h.010M15 12h.010M9 18h.010M15 18h.010", ganda: "M9 9h11v11H9zM5 15H4V4h11v1", nada: "M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z", bisu: "M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6", main: "M7 4l13 8-13 8z", jeda: "M8 5v14M16 5v14",
    model: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z", susun: "M4 6h16M4 12h16M4 18h16", huruf: "M4 19L10 5l6 14M6 14h8M18 12v7M15.500 12h5", warna: "M12 3a9 9 0 100 18c2 0 2-2 1-3s0-3 2-3h3a3 3 0 003-3c0-5-4-9-9-9zM8 10h.010M12 7h.010M16 10h.010", hias: "M12 21V11M12 11C7 11 5 8 5 4c5 0 7 3 7 7zM12 15c0-4 2-7 7-7 0 4-2 7-7 7z", foto: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9h.010", data: "M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z" };
  $("#ikon").innerHTML = "<svg>" + Object.keys(IK).map(function (k) { return '<symbol id="i-' + k + '" viewBox="0 0 24 24"><path d="' + IK[k] + '"/></symbol>'; }).join("") + "</svg>";
  function ik(n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function tik(a, n, label, x) { return '<button class="ik" type="button" data-a="' + a + '" aria-label="' + esc(label) + '" ' + (x || "") + ">" + ik(n) + "</button>"; }

  /* ---------- Penyimpanan ---------- */
  var db = null, memori = { proyek: {}, berkas: {} }, URLB = {};
  function buka() {
    return new Promise(function (ok) {
      try {
        var r = indexedDB.open("studio-undangan", 1);
        r.onupgradeneeded = function () { r.result.createObjectStore("proyek"); r.result.createObjectStore("berkas"); };
        r.onsuccess = function () { db = r.result; ok(); }; r.onerror = r.onblocked = function () { ok(); };
      } catch (e) { ok(); }
    });
  }
  function toko(n, mode, f) { return new Promise(function (ok, no) { if (!db) return ok(null); try { var t = db.transaction(n, mode), r = f(t.objectStore(n)); t.oncomplete = function () { ok(r && r.result); }; t.onerror = t.onabort = function () { no(t.error); }; } catch (e) { no(e); } }); }
  function taruh(n, k, v) { memori[n][k] = v; return toko(n, "readwrite", function (s) { return s.put(v, k); }); }
  function buang(n, k) { delete memori[n][k]; return toko(n, "readwrite", function (s) { return s.delete(k); }); }
  function muatSemua() {
    return toko("proyek", "readonly", function (s) { return s.getAll(); }).then(function (r) { (r || []).forEach(function (p) { memori.proyek[p.id] = p; }); return toko("berkas", "readonly", function (s) { return s.getAllKeys(); }); }).then(function (k) {
      return Promise.all((k || []).map(function (id) { return toko("berkas", "readonly", function (s) { return s.get(id); }).then(function (b) { if (b) URLB[id] = URL.createObjectURL(b); }); }));
    }).catch(function () {});
  }
  function url(s) { s = String(s || ""); return s.slice(0, 2) === "u:" ? URLB[s] || (d && d.awan && d.awan[s]) || "" : alamatBerkas(s); }

  /* ---------- Umum ---------- */
  var d = null, panel = null, pilih = {}, sejarah = [], maju = [], tT, sT, kT;
  function toast(t) { var e = $("#toast"); e.textContent = t; e.hidden = false; clearTimeout(tT); tT = setTimeout(function () { e.hidden = true; }, 2600); }
  function dialog(h, siap) { var g = $("#dialog"); g.innerHTML = h; if (!g.open) g.showModal(); if (siap) siap(g); }
  function tutup() { var g = $("#dialog"); if (g.open) g.close(); }
  function tanya(judul, isi, ya, f) { dialog("<h3>" + esc(judul) + '</h3><p class="ket">' + esc(isi) + '</p><div class="kaki-d"><button class="btn garis" type="button" data-a="tutup-dialog">Batal</button><button class="btn merah" type="button" id="ya">' + esc(ya) + "</button></div>", function (g) { $("#ya", g).onclick = function () { tutup(); f(); }; }); }
  function nama(p) { return (p.mempelai[0].panggilan || "…") + " & " + (p.mempelai[1].panggilan || "…"); }
  function bg(id) { return d.bagian.filter(function (b) { return b.id === id; })[0]; }
  // Alamat data: "b.<id>.judul", "mempelai.0.nama", "acara.1.tempat"
  function letak(p) { var k = p.split("."), o = d; if (k[0] === "b") { o = bg(k[1]); k = k.slice(2); } while (k.length > 1) { o = o && o[k[0]]; k = k.slice(1); } return [o, k[0]]; }
  function ambil(p) { var l = letak(p); return l[0] ? l[0][l[1]] : undefined; }
  function isi(p, v) { var l = letak(p); if (l[0]) l[0][l[1]] = v; }

  /* ---------- Huruf: hanya memuat yang dipakai; semuanya saat panel huruf dibuka ---------- */
  var dimuat = {};
  function muatHuruf(daftar) {
    daftar.forEach(function (n) {
      if (dimuat[n]) return; var f = FONT.filter(function (x) { return x[0] === n; })[0]; if (!f) return; dimuat[n] = 1;
      var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + f[3] + "&display=swap"; document.head.appendChild(l);
    });
  }
  function hurufProyek(p) { muatHuruf(["Figtree", "Amiri", p.font.judul, p.font.isi].concat(Object.keys(p.gt).map(function (k) { return p.gt[k].font; }).filter(Boolean))); }

  /* ---------- Gambar kecil sampul ---------- */
  function mini(p, x) { hurufProyek(p); return '<div class="mini" ' + (x || "") + '><div class="' + Undangan.kelas(p) + '" style="' + Undangan.gayaAkar(p, 640) + '">' + Undangan.buat(p, { url: url, tamu: "Nama Tamu" })(p.bagian.filter(function (b) { return b.jenis === "sampul"; })[0]).replace(/<button type="button"/g, '<span').replace(/data-buka>([^<]*)<\/button>/g, ">$1</span>") + "</div></div>"; }
  var ro = new ResizeObserver(function (l) { l.forEach(function (e) { e.target.firstChild.style.transform = "scale(" + e.contentRect.width / 360 + ")"; }); });
  function ukurMini(e) { $$(".mini", e).forEach(function (m) { ro.observe(m); m.firstChild.style.transform = "scale(" + m.clientWidth / 360 + ")"; }); }

  /* ---------- Beranda ---------- */
  function beranda() {
    simpanKini(); berhenti(); d = null; panel = null;
    $("#editor").hidden = $("#tamu").hidden = $("#pratinjau").hidden = true; $("#beranda").hidden = false;
    if (!$("#model").firstChild) {
      $("#kipas").innerHTML = ["bunga-romantis", "islami-mewah", "penuh"].map(function (m) { return mini(proyekBaru(m), 'style="width:200px"'); }).join("");
      $("#model").innerHTML = MODEL.map(function (m) { return '<button class="kartu-m" type="button" data-a="mulai" data-v="' + m.id + '">' + mini(proyekBaru(m.id)) + esc(m.nama) + "</button>"; }).join("");
    }
    var l = Object.keys(memori.proyek).map(function (k) { return memori.proyek[k]; }).sort(function (a, b) { return b.diubah - a.diubah; });
    $("#bag-draf").hidden = !l.length;
    $("#draf").innerHTML = l.map(function (p) { return '<div class="kd">' + mini(p) + "<div><b>" + esc(nama(p)) + "</b><small>" + esc(p.acara[0] ? Undangan.tgl(p.acara[0].tgl) : "") + '<br>' + p.tamu.length + ' tamu' + (p.terbit ? ", sudah aktif" : "") + '</small><br><button class="btn garis" type="button" data-a="buka-draf" data-v="' + p.id + '">Lanjut edit</button></div>' + tik("hapus-draf", "hapus", "Hapus undangan " + nama(p), 'data-v="' + p.id + '"') + "</div>"; }).join("");
    ukurMini($("#beranda")); window.scrollTo(0, 0);
  }
  function mulai(m) {
    dialog('<h3>Siapa yang menikah?</h3><p class="ket">Cukup nama panggilan dulu. Sisanya bisa diisi nanti.</p><form id="f-mulai"><div class="dua"><label class="f">Mempelai pria<input id="n1" maxlength="30" required placeholder="Andi"></label><label class="f">Mempelai wanita<input id="n2" maxlength="30" required placeholder="Sari"></label></div><label class="f">Tanggal acara<input id="n3" type="date"></label><div class="f">Salam dan ayat</div><div class="chip" id="n4" style="margin-top:6px">' + Object.keys(TEMA).map(function (t, i) { return '<button type="button" data-v="' + t + '" aria-pressed="' + !i + '">' + TEMA[t].nama + "</button>"; }).join("") + '</div><div class="kaki-d"><button class="btn garis" type="button" data-a="tutup-dialog">Batal</button><button class="btn">Buat undangan</button></div></form>', function (g) {
      var tema = "islam";
      $("#n4", g).onclick = function (e) { var b = e.target.closest("button"); if (!b) return; tema = b.dataset.v; $$("button", this).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); };
      $("#f-mulai", g).onsubmit = function (e) { e.preventDefault(); berhenti(); var p = proyekBaru(m, { p1: $("#n1").value.trim(), p2: $("#n2").value.trim(), tgl: $("#n3").value, tema: tema }); if (kodeTunggu) { p.kode = kodeTunggu.kode; p.slug = kodeTunggu.slug; kodeTunggu = null; } tutup(); taruh("proyek", p.id, p).catch(function () {}); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); bukaEditor(p); };
    });
  }

  /* ---------- Editor ---------- */
  var ALAT = [["model", "Model"], ["susun", "Susunan"], ["data", "Data"], ["huruf", "Huruf"], ["warna", "Warna"], ["foto", "Foto"], ["nada", "Musik"], ["hias", "Hiasan"]];
  var kebar = function () { return matchMedia("(min-width:900px)").matches; };
  function bukaEditor(p) {
    d = p; sejarah = [JSON.stringify(d)]; maju = []; pilih = {}; panel = null; cache = {}; coba = [];
    $("#beranda").hidden = true; $("#editor").hidden = false; $("#kanvas").innerHTML = ""; $("#meja").scrollTop = 0;
    $("#alat").innerHTML = ALAT.map(function (a) { return '<button type="button" data-a="alat" data-v="' + a[0] + '" aria-pressed="false">' + ik(a[0]) + a[1] + "</button>"; }).join("");
    gambar(); if (kebar()) bukaPanel("model"); else gambarPanel(); tombolSejarah();
  }
  var cache = {};
  function gambar() {
    var k = $("#kanvas"), akar = k.firstChild;
    if (!akar) { akar = document.createElement("div"); k.appendChild(akar); }
    hurufProyek(d);
    akar.className = Undangan.kelas(d) + " edit"; akar.setAttribute("style", Undangan.gayaAkar(d, 660));
    var buat = Undangan.buat(d, { url: url, edit: true, tamu: "Nama Tamu" });
    d.bagian.forEach(function (b, i) {
      var h = buat(b), e = akar.children[i];
      if (!e || e.dataset.b !== b.id) { var ada = $('.bg[data-b="' + b.id + '"]', akar); if (ada) { akar.insertBefore(ada, e || null); e = ada; } }
      if (!e || e.dataset.b !== b.id || cache[b.id] !== h) {
        var t = document.createElement("div"); t.innerHTML = h; var n = t.firstChild;
        if (e && e.dataset.b === b.id) akar.replaceChild(n, e); else akar.insertBefore(n, e || null);
        cache[b.id] = h;
      }
    });
    while (akar.children.length > d.bagian.length) akar.removeChild(akar.lastChild);
    Undangan.hitung(akar); tandai(); $("#nama-draf").textContent = nama(d);
  }
  function tandai() {
    $$(".pilih-t,.pilih-b", $("#kanvas")).forEach(function (e) { e.classList.remove("pilih-t", "pilih-b"); });
    var e = null;
    if (panel === "teks") e = $$("[data-t]", $("#kanvas")).filter(function (x) { return x.dataset.t === pilih.t && x.dataset.g === pilih.g; })[0];
    else if (panel === "gambar") e = $$("[data-f]", $("#kanvas")).filter(function (x) { return x.dataset.f === pilih.f; })[0];
    if (e) { e.classList.add("pilih-t"); return e; }
    if (panel === "bagian") { e = $('.bg[data-b="' + pilih.b + '"]', $("#kanvas")); if (e) e.classList.add("pilih-b"); }
    return e;
  }
  function perlihatkan() { var e = tandai(), m = $("#meja"); if (!e) return; var r = e.getBoundingClientRect(), q = m.getBoundingClientRect(); if (r.top < q.top + 10 || r.bottom > q.bottom - 10) m.scrollBy({ top: r.top - q.top - Math.max(20, (q.height - r.height) / 2), behavior: "smooth" }); }

  // Setiap perubahan: gambar ulang, catat untuk Urungkan, simpan
  function ubah(langsung) {
    gambar(); $("#simpan").textContent = "Menyimpan…"; clearTimeout(kT);
    if (langsung) catat(); else kT = setTimeout(catat, 450);
  }
  function catat() {
    clearTimeout(kT); kT = 0; if (!d) return; var s = JSON.stringify(d);
    if (inti(s) !== inti(sejarah[sejarah.length - 1])) { sejarah.push(s); if (sejarah.length > 80) sejarah.shift(); maju = []; }
    tombolSejarah(); clearTimeout(sT); sT = setTimeout(simpanKini, 300);
  }
  function simpanKini() {
    if (!d) return; clearTimeout(sT); d.diubah = Date.now();
    taruh("proyek", d.id, salin(d)).then(function () { $("#simpan").textContent = !db ? "Tersimpan sementara" : belumTerbit() ? "Belum diperbarui untuk tamu" : "Tersimpan"; }, function () { $("#simpan").textContent = "Gagal menyimpan, ruang penuh"; });
  }
  function tombolSejarah() { $("#undo").disabled = sejarah.length < 2; $("#redo").disabled = !maju.length; }
  function mundur(arah) {
    if (kT) catat();
    if (arah < 0) { if (sejarah.length < 2) return; maju.push(sejarah.pop()); } else { if (!maju.length) return; sejarah.push(maju.pop()); }
    var kini = d; d = JSON.parse(sejarah[sejarah.length - 1]); PRIBADI.forEach(function (k) { if (kini[k] === undefined) delete d[k]; else d[k] = kini[k]; });
    if (panel === "bagian" && !bg(pilih.b) || panel === "teks" && ambil(pilih.t) === undefined || panel === "gambar" && !ambil(pilih.f)) panel = null;
    gambar(); gambarPanel(); tombolSejarah(); simpanKini();
  }

  /* ---------- Panel ---------- */
  function bukaPanel(p, x) { berhenti(); panel = p; pilih = Object.assign({}, x); gambarPanel(); $("#panel").scrollTop = 0; requestAnimationFrame(perlihatkan); }
  function gambarPanel() {
    var e = $("#panel"), y = e.scrollTop; e.hidden = !panel;
    $$("#alat button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === panel); });
    if (!panel) { tandai(); return; }
    e.innerHTML = PANEL[panel](); e.scrollTop = y; if (panel === "model") ukurMini(e); tandai();
  }
  function kepala(j, x) { return '<div class="pk"><h3>' + esc(j) + "</h3>" + (x || "") + tik("tutup-panel", "x", "Tutup panel") + "</div>"; }
  function chip(a, l, v, x) { return '<div class="chip">' + l.map(function (o) { return '<button type="button" data-a="' + a + '" data-v="' + esc(o[0]) + '" ' + (x || "") + ' aria-pressed="' + (o[0] === v) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>"; }
  function geser(label, id, v, min, max, st, sat) { return '<label class="geser">' + label + '<input type="range" data-r="' + id + '" min="' + min + '" max="' + max + '" step="' + st + '" value="' + v + '"><output>' + Math.round(v * (sat || 100)) + "%</output></label>"; }
  function bidang(label, p, v, tipe, maks) {
    var a = ' data-p="' + esc(p) + '" maxlength="' + (maks || 200) + '"';
    return '<label class="f">' + esc(label) + (tipe === "paragraf" ? "<textarea" + a + ">" + esc(v) + "</textarea>" : "<input" + a + ' type="' + ({ date: "date", time: "time" }[tipe] || "text") + '" value="' + esc(v) + '">') + "</label>";
  }
  function slot(p, f) { return '<button class="sl" type="button" data-a="ke-gambar" data-v="' + esc(p) + '" aria-label="Ubah foto">' + (f && f.src ? '<img src="' + esc(url(f.src)) + '" alt="" style="object-position:' + f.x + "% " + f.y + '%">' : "Pilih") + "</button>"; }
  function formAcara() { return d.acara.map(function (a, i) { var q = "acara." + i + "."; return '<div class="blok"><div class="bk1">Acara ' + (i + 1) + (d.acara.length > 1 ? '<button type="button" data-a="hapus-item" data-v="acara" data-i="' + i + '">Hapus</button>' : "") + "</div>" + bidang("Nama acara", q + "nama", a.nama, "", 40) + bidang("Tanggal", q + "tgl", a.tgl, "date") + '<div class="dua">' + bidang("Mulai", q + "mulai", a.mulai, "time") + bidang("Selesai", q + "selesai", a.selesai, "time") + "</div>" + bidang("Tempat", q + "tempat", a.tempat, "", 80) + bidang("Alamat", q + "alamat", a.alamat, "", 160) + bidang("Tautan Google Maps (boleh kosong)", q + "peta", a.peta, "", 400) + "</div>"; }).join("") + (d.acara.length < 5 ? '<div class="baris"><button class="btn garis" type="button" data-a="tambah-acara">Tambah acara</button></div>' : "") + '<h4>Zona waktu</h4>' + chip("zona", [["WIB", "WIB"], ["WITA", "WITA"], ["WIT", "WIT"]], d.zona); }
  function formMempelai() { return d.mempelai.map(function (m, i) { var q = "mempelai." + i + "."; return '<div class="blok"><div class="bk1">Mempelai ' + (i ? "wanita" : "pria") + "</div>" + bidang("Nama panggilan", q + "panggilan", m.panggilan, "", 30) + bidang("Nama lengkap", q + "nama", m.nama, "", 80) + bidang("Keterangan keluarga", q + "ortu", m.ortu, "", 160) + '<div class="slots">' + slot(q + "foto", m.foto) + "</div></div>"; }).join("") + '<div class="baris"><button class="btn garis" type="button" data-a="tukar">Tukar urutan mempelai</button></div>'; }

  var PANEL = {
    model: function () { return kepala("Model") + '<p class="ket" style="margin-top:12px">Ganti tampilan kapan saja. Tulisan dan fotomu tetap ada.</p><div class="pm">' + MODEL.map(function (m) { var p = salin(d); pakaiModel(p, m.id); return '<button class="kartu-m' + (m.id === d.model ? " on" : "") + '" type="button" data-a="ganti-model" data-v="' + m.id + '">' + mini(p) + esc(m.nama) + "</button>"; }).join("") + "</div>"; },
    susun: function () {
      return kepala("Susunan bagian") + '<p class="ket" style="margin-top:12px">Geser untuk memindahkan. Ketuk namanya untuk mengubah isi dan tata letaknya.</p><ul class="susun">' + d.bagian.map(function (b) {
        var s = b.jenis === "sampul", n = BAGIAN[b.jenis].nama + (b.jenis === "teks" && b.judul ? ": " + b.judul : "");
        return '<li data-b="' + b.id + '" class="' + (b.sembunyi ? "off" : "") + '">' + (s ? '<span class="ik" style="width:36px"></span>' : '<button class="ik pg0" type="button" aria-label="Geser ' + esc(n) + '. Pakai panah atas dan bawah.">' + ik("pegang") + "</button>") + '<button class="nm" type="button" data-a="ke-bagian" data-v="' + b.id + '">' + esc(n) + "</button>" + (s ? "" : tik("sembunyi", b.sembunyi ? "tutup" : "mata", (b.sembunyi ? "Tampilkan " : "Sembunyikan ") + n, 'data-v="' + b.id + '"')) + "</li>";
      }).join("") + "</ul><h4>Tambah bagian</h4>" + chip("tambah-bagian", Object.keys(BAGIAN).filter(function (j) { return BAGIAN[j].tambah || !d.bagian.some(function (b) { return b.jenis === j; }); }).map(function (j) { return [j, "+ " + BAGIAN[j].nama]; }));
    },
    data: function () { return kepala("Data pasangan & acara") + '<p class="ket" style="margin-top:12px">Diisi sekali, langsung berubah di semua bagian.</p>' + formMempelai() + formAcara(); },
    huruf: function () {
      muatHuruf(FONT.map(function (f) { return f[0]; }));
      var t = pilih.h || "judul", contoh = d.mempelai[0].panggilan || "Nama";
      return kepala("Huruf") + '<h4>Pasangan siap pakai</h4><div class="pf">' + PASANGAN_FONT.map(function (p) { return '<button type="button" data-a="pasangan" data-v="' + p.join("|") + '"><b style="font-family:\'' + p[0] + "'\">" + esc(contoh) + "</b><small style=\"font-family:'" + p[1] + "'\">" + esc(p[1]) + "</small></button>"; }).join("") + "</div><h4>Pilih sendiri</h4>" + chip("huruf-untuk", [["judul", "Judul & nama"], ["isi", "Tulisan isi"]], t) + geser("Ukuran", "f-" + t, d.font[t === "judul" ? "sj" : "si"], .7, 1.5, .05) + (t === "judul" ? '<div class="baris">' + chip("miring", [["1", "Judul miring"]], d.font.miring ? "1" : "") + "</div>" : "") + daftarHuruf("huruf", d.font[t], contoh);
    },
    warna: function () {
      var w = d.warna, k = Undangan.kontras(w.tinta, w.latar), k2 = Undangan.kontras(w.utama, w.latar);
      return kepala("Warna") + '<h4>Palet</h4><div class="pw">' + WARNA.map(function (x, i) { return '<button type="button" data-a="palet" data-v="' + i + '" aria-pressed="' + (JSON.stringify(warnaDari(i)) === JSON.stringify(w)) + '"><i><u style="background:' + x[1] + '"></u><u style="background:' + x[3] + '"></u><u style="background:' + x[4] + '"></u><u style="background:' + x[2] + '"></u></i>' + esc(x[0]) + "</button>"; }).join("") + '</div><h4>Atur sendiri</h4><div class="w4">' + [["latar", "Latar"], ["tinta", "Tulisan"], ["utama", "Judul"], ["aksen", "Hiasan"]].map(function (x) { return '<label><input type="color" data-w="' + x[0] + '" value="' + w[x[0]] + '">' + x[1] + "</label>"; }).join("") + '</div><div id="awas">' + awas(k, k2) + "</div>";
    },
    hias: function () {
      return kepala("Hiasan & gerakan") + '<h4>Hiasan</h4><div class="hs1">' + HIASAN.map(function (h) { return '<button type="button" data-a="hiasan" data-v="' + h[0] + '" aria-pressed="' + (d.hiasan === h[0]) + '"><span style="color:' + d.warna.aksen + ";--kartu:#fff;--latar:#fff\">" + (Undangan.sudut(h[0]) || '<svg viewBox="0 0 24 24" fill="none" stroke="#b9afc9" stroke-width="1"><path d="M5 19L19 5"/></svg>') + "</span>" + h[1] + "</button>"; }).join("") + "</div><h4>Bentuk bingkai foto</h4>" + chip("bentuk", BENTUK, d.bentuk) + "<h4>Saat undangan dibuka</h4>" + chip("buka", [["geser", "Geser ke atas"], ["pudar", "Memudar"], ["besar", "Membesar"]], d.buka) + "<h4>Saat digulir</h4>" + chip("animasi", [["naik", "Muncul dari bawah"], ["zoom", "Membesar halus"], ["tanpa", "Tanpa gerakan"]], d.animasi) + '<p class="ket" style="margin-top:12px">Gerakannya terlihat di Pratinjau.</p>';
    },
    foto: function () {
      var h = kepala("Foto") + '<p class="ket" style="margin-top:12px">Ketuk foto untuk mengganti atau menggeser posisinya.</p><h4>Mempelai</h4><div class="slots">' + d.mempelai.map(function (m, i) { return slot("mempelai." + i + ".foto", m.foto); }).join("") + "</div>";
      d.bagian.forEach(function (b) {
        if (b.foto === undefined || (b.jenis === "kutipan" || b.jenis === "penutup") && b.gaya !== "foto" || b.jenis === "sampul" && b.gaya !== "lengkung" && b.gaya !== "penuh" && b.gaya !== "editorial" && b.gaya !== "bulat") return;
        h += "<h4>" + BAGIAN[b.jenis].nama + '</h4><div class="slots">' + (Array.isArray(b.foto) ? isiGaleri(b) : slot("b." + b.id + ".foto", b.foto)) + "</div>";
      });
      return h;
    },
    nada: function () {
      var l = MUSIK.slice(), s = d.musik; if (s.src && s.src.slice(0, 2) === "u:") l.push([s.src, s.nama, "Lagu dari perangkatmu"]);
      return kepala("Musik latar") + '<div class="lagu">' + l.map(function (m) { return '<div class="' + (m[0] === s.src ? "on" : "") + '">' + tik("dengar", "main", "Dengarkan " + m[1], 'data-v="' + esc(m[0]) + '"') + '<button class="nm" type="button" data-a="lagu" data-v="' + esc(m[0]) + '" data-n="' + esc(m[1]) + '"><b>' + esc(m[1]) + "</b><small>" + esc(m[2]) + (m[0] === s.src ? ", dipakai" : "") + "</small></button></div>"; }).join("") + '</div><div class="baris"><button class="btn garis" type="button" data-a="unggah-lagu">Pakai lagu sendiri</button>' + (s.src ? '<button class="btn merah" type="button" data-a="lagu" data-v="" data-n="">Tanpa musik</button>' : "") + "</div>" + (s.src && s.src.slice(0, 2) === "u:" ? '<label class="f">Mulai dari detik ke-<input type="number" id="mulai-lagu" min="0" max="600" value="' + s.mulai + '"></label>' : "") + '<p class="ket" style="margin-top:14px">Lagu sendiri maksimal 8 MB (MP3, M4A, OGG, atau WAV). Pastikan kamu boleh memakai lagunya.</p>';
    },
    bagian: function () {
      var b = bg(pilih.b), B = BAGIAN[b.jenis], q = "b." + b.id + ".", i = d.bagian.indexOf(b), s = b.jenis === "sampul";
      var h = kepala(B.nama, s ? "" : tik("pindah", "naik", "Naikkan", 'data-v="-1"' + (i < 2 ? " disabled" : "")) + tik("pindah", "turun", "Turunkan", 'data-v="1"' + (i === d.bagian.length - 1 ? " disabled" : "")) + tik("sembunyi", b.sembunyi ? "tutup" : "mata", b.sembunyi ? "Tampilkan" : "Sembunyikan", 'data-v="' + b.id + '"'));
      if (B.gaya.length > 1) h += "<h4>Tata letak</h4>" + chip("gaya", B.gaya, b.gaya);
      h += "<h4>Rata tulisan</h4>" + chip("rata", [["kiri", "Kiri"], ["tengah", "Tengah"], ["kanan", "Kanan"]], b.rata) + "<h4>Latar bagian</h4>" + chip("latar", LATAR, b.latar);
      if (!s) h += geser("Jarak", "jarak", b.jarak, .4, 2, .1);
      h += "<h4>Isi</h4>" + (B.catatan ? '<p class="ket">' + B.catatan + "</p>" : "");
      B.bidang.forEach(function (x) {
        if (x[2] === "mempelai") h += formMempelai(); else if (x[2] === "acara") h += formAcara();
        else if (x[2] === "foto") h += '<div class="f">' + x[1] + '<div class="slots">' + slot(q + x[0], b[x[0]]) + "</div></div>";
        else if (x[2] === "banyakfoto") h += '<div class="f">Foto, maksimal ' + x[3] + '<div class="slots">' + isiGaleri(b) + "</div></div>";
        else if (x[2] === "warna4") h += '<div class="f">Warna<div class="slots">' + b.warna.map(function (w, n) { return '<input type="color" data-p="' + q + "warna." + n + '" value="' + w + '" aria-label="Warna ' + (n + 1) + '">'; }).join("") + "</div></div>";
        else if (x[2] === "daftar") h += b[x[0]].map(function (it, n) { return '<div class="blok"><div class="bk1">' + x[3].nama + " " + (n + 1) + '<button type="button" data-a="hapus-item" data-v="' + q + x[0] + '" data-i="' + n + '">Hapus</button></div>' + x[3].isi.map(function (y) { return bidang(y[1], q + x[0] + "." + n + "." + y[0], it[y[0]], y[2], y[3]); }).join("") + "</div>"; }).join("") + (b[x[0]].length < x[3].maks ? '<div class="baris"><button class="btn garis" type="button" data-a="tambah-item" data-v="' + q + x[0] + '">Tambah ' + x[3].nama.toLowerCase() + "</button></div>" : "");
        else h += bidang(x[1], q + x[0], b[x[0]], x[2], x[3]);
      });
      if (!s) h += '<div class="baris" style="margin-top:24px">' + (B.tambah ? '<button class="btn garis" type="button" data-a="gandakan">Gandakan</button>' : "") + '<button class="btn merah" type="button" data-a="hapus-bagian">Hapus bagian</button></div>';
      return h;
    },
    teks: function () {
      muatHuruf(FONT.map(function (f) { return f[0]; }));
      var s = d.gt[pilih.g] || {}, v = ambil(pilih.t), panjang = String(v).length > 45, id = pilih.b;
      return kepala("Ubah tulisan", '<button class="btn garis" type="button" data-a="ke-bagian" data-v="' + id + '" style="min-height:40px;padding:0 12px">Atur bagian</button>') + bidang("Tulisan", pilih.t, v, panjang ? "paragraf" : "", 900) + geser("Ukuran", "t-ukuran", s.ukuran || 1, .5, 2, .05) + geser("Renggang", "t-renggang", s.renggang || 0, -.05, .4, .01) +
        '<div class="baris">' + chip("t-tebal", [["1", "Tebal"]], s.tebal ? "1" : "") + chip("t-miring", [["1", "Miring"]], s.miring ? "1" : "") + '<label style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600"><input type="color" data-tw value="' + (s.warna || d.warna.tinta) + '">Warna</label></div>' +
        "<h4>Rata</h4>" + chip("t-rata", [["kiri", "Kiri"], ["tengah", "Tengah"], ["kanan", "Kanan"]], s.rata) + (d.gt[pilih.g] ? '<div class="baris"><button class="btn garis" type="button" data-a="t-asal">Kembalikan gaya semula</button></div>' : "") + "<h4>Huruf khusus tulisan ini</h4>" + daftarHuruf("t-huruf", s.font, String(v || "Contoh").slice(0, 22));
    },
    gambar: function () {
      var f = ambil(pilih.f), gal = /^b\.[^.]+\.foto\.\d+$/.test(pilih.f);
      return kepala("Foto", '<button class="btn garis" type="button" data-a="ke-bagian" data-v="' + pilih.b + '" style="min-height:40px;padding:0 12px">Atur bagian</button>') + '<div class="baris"><button class="btn penuh" type="button" data-a="unggah-foto">' + ik("foto") + (f && f.src ? "Ganti foto" : "Pilih foto") + "</button></div>" + (f && f.src ? '<p class="ket" style="margin-top:14px">Geser foto untuk mengatur posisinya.</p><div class="crop" id="crop"><img src="' + esc(url(f.src)) + '" alt="Foto yang sedang diatur" draggable="false"></div>' + geser("Perbesar", "zoom", f.z, 1, 3, .05) + '<div class="baris">' + (gal ? '<button class="btn garis" type="button" data-a="foto-geser" data-v="-1">Lebih awal</button><button class="btn garis" type="button" data-a="foto-geser" data-v="1">Lebih akhir</button>' : "") + '<button class="btn merah" type="button" data-a="hapus-foto">Hapus</button></div>' : "");
    }
  };
  function isiGaleri(b) { var q = "b." + b.id + ".foto."; return b.foto.map(function (f, i) { return slot(q + i, f); }).join("") + (b.foto.length < 20 ? '<button class="sl tambah" type="button" data-a="tambah-foto" data-v="' + b.id + '">+ Tambah</button>' : ""); }
  function awas(k, k2) { return k < 4.5 || k2 < 3 ? '<p class="awas">Warna ' + (k < 4.5 ? "tulisan" : "judul") + " terlalu mirip dengan latar, jadi sulit dibaca tamu. Coba lebih gelap atau lebih terang.</p>" : ""; }
  function daftarHuruf(a, v, contoh) { var g = "", h = ""; FONT.forEach(function (f) { if (f[1] !== g) { h += (g ? "</div>" : "") + "<h4>" + f[1] + '</h4><div class="lf">'; g = f[1]; } h += '<button type="button" data-a="' + a + '" data-v="' + f[0] + '" aria-pressed="' + (f[0] === v) + '"><span style="font-family:\'' + f[0] + "'\">" + esc(contoh) + "</span><small>" + f[0] + "</small></button>"; }); return h + "</div>"; }
  function gt() { return d.gt[pilih.g] = d.gt[pilih.g] || {}; }
  function segar(l) { ubah(l !== false); gambarPanel(); }

  /* ---------- Aksi ---------- */
  var AKSI = {
    "ke-model": function () { $("#bag-model").scrollIntoView({ behavior: "smooth" }); }, "tutup-dialog": tutup,
    mulai: function (e) { mulai(e.dataset.v); }, pulang: beranda,
    "buka-draf": function (e) { bukaEditor(salin(memori.proyek[e.dataset.v])); },
    "hapus-draf": function (e) { var p = memori.proyek[e.dataset.v]; tanya("Hapus undangan " + nama(p) + "?", p.slug ? "Hanya dihapus dari perangkat ini. Undangan yang sudah aktif tetap bisa dibuka tamu, dan bisa diedit lagi dengan kodemu." : "Isi, foto, dan daftar tamunya ikut terhapus dan tidak bisa dikembalikan.", "Hapus", function () { buang("proyek", p.id).catch(function () {}); beranda(); }); },
    undo: function () { mundur(-1); }, redo: function () { mundur(1); },
    alat: function (e) { if (panel === e.dataset.v && !kebar()) { panel = null; berhenti(); gambarPanel(); } else bukaPanel(e.dataset.v); },
    "tutup-panel": function () { berhenti(); panel = null; gambarPanel(); },
    "ganti-model": function (e) { pakaiModel(d, e.dataset.v); segar(); toast("Model diganti. Isi undangan tetap sama."); },
    "ke-bagian": function (e) { bukaPanel("bagian", { b: e.dataset.v }); },
    sembunyi: function (e) { var b = bg(e.dataset.v); b.sembunyi = !b.sembunyi; segar(); },
    "tambah-bagian": function (e) { var j = e.dataset.v, m = MODEL.filter(function (x) { return x.id === d.model; })[0], b = bagianBaru(j, d.tema, m), i = d.bagian.length; if (d.bagian[i - 1].jenis === "penutup") i--; d.bagian.splice(i, 0, b); ubah(true); bukaPanel("bagian", { b: b.id }); },
    pindah: function (e) { var i = d.bagian.indexOf(bg(pilih.b)), j = i + +e.dataset.v; if (j < 1 || j >= d.bagian.length) return; d.bagian.splice(j, 0, d.bagian.splice(i, 1)[0]); segar(); perlihatkan(); },
    gandakan: function () { var b = bg(pilih.b), n = salin(b); n.id = idBaru(); d.bagian.splice(d.bagian.indexOf(b) + 1, 0, n); ubah(true); bukaPanel("bagian", { b: n.id }); },
    "hapus-bagian": function () { d.bagian.splice(d.bagian.indexOf(bg(pilih.b)), 1); ubah(true); bukaPanel("susun"); toast("Bagian dihapus. Tekan Urungkan untuk mengembalikan."); },
    gaya: function (e) { bg(pilih.b).gaya = e.dataset.v; segar(); }, rata: function (e) { bg(pilih.b).rata = e.dataset.v; segar(); }, latar: function (e) { bg(pilih.b).latar = e.dataset.v; segar(); },
    zona: function (e) { d.zona = e.dataset.v; segar(); },
    tukar: function () { d.mempelai.reverse(); segar(); },
    "tambah-acara": function () { var a = d.acara[d.acara.length - 1]; d.acara.push({ nama: "Acara baru", tgl: a.tgl, mulai: "", selesai: "", tempat: "", alamat: "", peta: "" }); segar(); },
    "tambah-item": function (e) { var l = ambil(e.dataset.v), o = {}, b = bg(e.dataset.v.split(".")[1]); BAGIAN[b.jenis].bidang.forEach(function (x) { if (x[2] === "daftar") x[3].isi.forEach(function (y) { o[y[0]] = ""; }); }); l.push(o); segar(); },
    "hapus-item": function (e) { ambil(e.dataset.v).splice(+e.dataset.i, 1); segar(); },
    pasangan: function (e) { var p = e.dataset.v.split("|"); d.font.judul = p[0]; d.font.isi = p[1]; segar(); },
    "huruf-untuk": function (e) { pilih.h = e.dataset.v; gambarPanel(); }, huruf: function (e) { d.font[pilih.h || "judul"] = e.dataset.v; segar(); }, miring: function () { d.font.miring = !d.font.miring; segar(); },
    palet: function (e) { d.warna = warnaDari(+e.dataset.v); segar(); },
    hiasan: function (e) { d.hiasan = e.dataset.v; segar(); }, bentuk: function (e) { d.bentuk = e.dataset.v; segar(); }, buka: function (e) { d.buka = e.dataset.v; segar(); }, animasi: function (e) { d.animasi = e.dataset.v; segar(); },
    "t-tebal": function () { gt().tebal = !gt().tebal; segar(); }, "t-miring": function () { gt().miring = !gt().miring; segar(); }, "t-rata": function (e) { gt().rata = e.dataset.v; segar(); }, "t-huruf": function (e) { gt().font = e.dataset.v; segar(); }, "t-asal": function () { delete d.gt[pilih.g]; segar(); },
    "ke-gambar": function (e) { var v = e.dataset.v, k = v.split("."), b = k[0] === "b" ? k[1] : d.bagian.filter(function (x) { return x.jenis === "mempelai"; }).map(function (x) { return x.id; })[0]; bukaPanel("gambar", { f: v, b: b }); },
    "unggah-foto": function () { mintaFoto(false, function (l) { isi(pilih.f, l[0]); segar(); }); },
    "tambah-foto": function (e) { var b = bg(e.dataset.v); mintaFoto(true, function (l) { b.foto = b.foto.concat(l).slice(0, 20); segar(); }); },
    "hapus-foto": function () { var l = letak(pilih.f); if (Array.isArray(l[0])) { l[0].splice(+l[1], 1); ubah(true); bukaPanel("bagian", { b: pilih.b }); } else { l[0][l[1]] = fotoObj(""); segar(); } },
    "foto-geser": function (e) { var l = letak(pilih.f), i = +l[1], j = i + +e.dataset.v; if (j < 0 || j >= l[0].length) return; l[0].splice(j, 0, l[0].splice(i, 1)[0]); pilih.f = pilih.f.replace(/\d+$/, j); segar(); perlihatkan(); },
    lagu: function (e) { berhenti(); d.musik = { src: e.dataset.v, nama: e.dataset.n, mulai: e.dataset.v === d.musik.src ? d.musik.mulai : 0 }; segar(); },
    dengar: function (e) { var ini = suara && !suara.paused && suaraDari === e.dataset.v; berhenti(); if (!ini) { putar(e.dataset.v, d.musik.src === e.dataset.v ? d.musik.mulai : 0); $("use", e).setAttribute("href", "#i-jeda"); e.setAttribute("data-on", ""); } },
    "unggah-lagu": function () { var f = $("#pilih-lagu"); f.value = ""; f.onchange = function () { var b = f.files[0]; if (!b) return; if (b.size > 8e6) return toast("Lagunya lebih dari 8 MB. Pilih yang lebih kecil."); var id = "u:" + idBaru(); URLB[id] = URL.createObjectURL(b); taruh("berkas", id, b).catch(function () { toast("Ruang penyimpanan penuh"); }); d.musik = { src: id, nama: b.name.replace(/\.[^.]+$/, "").slice(0, 60), mulai: 0 }; segar(); }; f.click(); },
    pratinjau: function () { bukaPratinjau(); }, "tutup-pratinjau": function () { Tampil.henti(); $("#pratinjau").hidden = true; $("#ponsel").innerHTML = ""; if (!$("#tamu").hidden) gambarTamu(); }, "ulang-pratinjau": function () { bukaPratinjau(pTamu); },
    tamu: function () { if (kT) catat(); berhenti(); $("#tamu").hidden = false; gambarTamu(); segarkanTamu(); }, "tutup-tamu": function () { $("#tamu").hidden = true; }
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-a]"); if (a) { if (AKSI[a.dataset.a]) AKSI[a.dataset.a](a); return; }
    if (!d || !e.target.closest("#kanvas")) return;
    e.preventDefault();
    var s = e.target.closest(".bg"), t = e.target.closest("[data-t]"), f = e.target.closest("[data-f]"); if (!s) return;
    if (t) bukaPanel("teks", { t: t.dataset.t, g: t.dataset.g, b: s.dataset.b });
    else if (f) { if (!ambil(f.dataset.f)) return AKSI["tambah-foto"]({ dataset: { v: s.dataset.b } }); bukaPanel("gambar", { f: f.dataset.f, b: s.dataset.b }); }
    else bukaPanel("bagian", { b: s.dataset.b });
  });

  $("#panel").addEventListener("input", function (e) {
    var t = e.target, o = t.parentNode.querySelector("output"); if (o && t.dataset.r) o.textContent = Math.round(t.value * 100) + "%";
    if (t.dataset.p) isi(t.dataset.p, t.value);
    else if (t.dataset.w) { d.warna[t.dataset.w] = t.value; $("#awas").innerHTML = awas(Undangan.kontras(d.warna.tinta, d.warna.latar), Undangan.kontras(d.warna.utama, d.warna.latar)); }
    else if (t.hasAttribute("data-tw")) gt().warna = t.value;
    else if (t.id === "mulai-lagu") d.musik.mulai = Math.max(0, Math.min(600, +t.value || 0));
    else if (t.dataset.r) { var v = +t.value; ({ "f-judul": function () { d.font.sj = v; }, "f-isi": function () { d.font.si = v; }, jarak: function () { bg(pilih.b).jarak = v; }, zoom: function () { ambil(pilih.f).z = v; }, "t-ukuran": function () { gt().ukuran = v; }, "t-renggang": function () { gt().renggang = v; } })[t.dataset.r](); }
    else return;
    ubah();
  });

  // Geser posisi foto
  var tarik = null;
  document.addEventListener("pointerdown", function (e) {
    var c = e.target.closest("#crop"); if (c) { var f = ambil(pilih.f); tarik = { f: f, x: e.clientX, y: e.clientY, fx: f.x, fy: f.y, w: c.clientWidth, h: c.clientHeight, el: c.firstChild }; c.setPointerCapture(e.pointerId); return; }
    var g = e.target.closest(".pg0"); if (g) { var li = g.closest("li"); tarik = { li: li, id: li.dataset.b }; li.classList.add("angkat"); g.setPointerCapture(e.pointerId); e.preventDefault(); }
  });
  document.addEventListener("pointermove", function (e) {
    if (!tarik) return;
    if (tarik.f) { var j = function (v) { return Math.round(Math.max(0, Math.min(100, v))); }; tarik.f.x = j(tarik.fx - (e.clientX - tarik.x) / tarik.w * 100); tarik.f.y = j(tarik.fy - (e.clientY - tarik.y) / tarik.h * 100); gayaCrop(); ubah(); return; }
    var ul = tarik.li.parentNode, p = $("#panel"), r = p.getBoundingClientRect(); if (e.clientY > r.bottom - 50) p.scrollTop += 8; else if (e.clientY < r.top + 90) p.scrollTop -= 8;
    var l = $$("li", ul).filter(function (x) { return x !== tarik.li; }), sebelum = l.filter(function (x, i) { var b = x.getBoundingClientRect(); return i > 0 && e.clientY < b.top + b.height / 2; })[0]; // sampul selalu pertama
    if (sebelum !== tarik.li.nextElementSibling) ul.insertBefore(tarik.li, sebelum || null);
  });
  function lepas() {
    if (!tarik) return; var t = tarik; tarik = null; if (t.f) return catat();
    var u = $$(".susun li").map(function (x) { return x.dataset.b; }); d.bagian.sort(function (a, b) { return u.indexOf(a.id) - u.indexOf(b.id); }); segar();
  }
  document.addEventListener("pointerup", lepas); document.addEventListener("pointercancel", lepas);
  function gayaCrop() { var c = $("#crop"); if (!c) return; var f = ambil(pilih.f), i = c.firstChild; i.style.objectPosition = f.x + "% " + f.y + "%"; i.style.transformOrigin = f.x + "% " + f.y + "%"; i.style.transform = "scale(" + f.z + ")"; }
  new MutationObserver(gayaCrop).observe($("#panel"), { childList: true }); $("#panel").addEventListener("input", gayaCrop);
  document.addEventListener("keydown", function (e) {
    var g = e.target.closest && e.target.closest(".pg0");
    if (g && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); var id = g.closest("li").dataset.b, i = d.bagian.indexOf(bg(id)), j = i + (e.key === "ArrowUp" ? -1 : 1); if (j < 1 || j >= d.bagian.length) return; d.bagian.splice(j, 0, d.bagian.splice(i, 1)[0]); segar(); $('.susun li[data-b="' + id + '"] .pg0').focus(); return; }
    if (d && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); mundur(e.shiftKey ? 1 : -1); }
    if (e.key === "Escape" && !$("#dialog").open) { if (!$("#pratinjau").hidden) AKSI["tutup-pratinjau"](); else if (!$("#tamu").hidden) $("#tamu").hidden = true; else if (panel) AKSI["tutup-panel"](); }
  });

  function mintaFoto(banyak, f) {
    var i = $("#pilih-foto"); i.multiple = banyak; i.value = "";
    i.onchange = function () {
      var l = [].slice.call(i.files, 0, 20); if (!l.length) return; toast("Menyiapkan foto…");
      Promise.all(l.map(function (b) { return kecilkan(b).catch(function () { return null; }); })).then(function (r) {
        var ok = r.filter(Boolean); if (ok.length < l.length) toast("Ada foto yang tidak bisa dibaca. Coba format JPG atau PNG."); else $("#toast").hidden = true;
        if (ok.length && d) f(ok);
      });
    }; i.click();
  }
  function kecilkan(file) {
    var potret = false;
    return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (b) {
      potret = b.height > b.width; var k = Math.min(1, 1500 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
      return new Promise(function (ok, no) { c.toBlob(function (o) { o ? ok(o) : no(); }, "image/jpeg", .84); });
    }).then(function (o) { var id = "u:" + idBaru(); URLB[id] = URL.createObjectURL(o); return taruh("berkas", id, o).catch(function () { toast("Ruang penyimpanan penuh, foto hanya tersimpan sementara"); }).then(function () { var f = fotoObj(id); if (potret) f.y = 12; return f; }); });
  }

  /* ---------- Musik ---------- */
  var suara = null, suaraDari = "";
  function putar(s, m) { berhenti(); if (!url(s)) return; suara = new Audio(url(s)); suaraDari = s; suara.volume = .6; suara.onloadedmetadata = function () { if (m && m < this.duration) this.currentTime = m; }; suara.onended = function () { this.currentTime = m && m < this.duration ? m : 0; this.play().catch(function () {}); }; suara.play().catch(function () { toast("Musik tidak bisa diputar di sini"); }); }
  function berhenti() { if (suara) { suara.pause(); suara = null; } $$("[data-on]").forEach(function (b) { b.removeAttribute("data-on"); $("use", b).setAttribute("href", "#i-main"); }); }

  /* ---------- Pratinjau sebagai tamu ---------- */
  var pTamu = "";
  function bukaPratinjau(id) {
    if (kT) catat(); berhenti(); pTamu = id || (d.tamu[0] && d.tamu[0].id) || "";
    var g = d.tamu.filter(function (x) { return x.id === pTamu; })[0], p = $("#ponsel"), nm = g ? g.nama : "Nama Tamu";
    $("#pratinjau").hidden = false;
    $("#p-tamu").innerHTML = d.tamu.length ? d.tamu.map(function (x) { return '<option value="' + x.id + '"' + (x.id === pTamu ? " selected" : "") + ">" + esc(x.nama) + "</option>"; }).join("") : '<option value="">Nama Tamu</option>';
    Tampil.buka(p, d, { url: url, tamu: nm, cap: !d.terbit, kabar: function (t) { toast(/terkirim/.test(t) ? "Ini pratinjau, jadi konfirmasi tidak masuk ke daftar tamu" : t); }, ucapan: Promise.resolve(balasan().concat(coba)), kirim: function (x) { coba = [x]; return Promise.resolve(balasan().concat(coba)); } });
  }
  var coba = [];
  $("#p-tamu").onchange = function () { bukaPratinjau(this.value); };
  setInterval(function () { if (!d) return; if ($("#pratinjau").hidden) Undangan.hitung($("#kanvas")); }, 1000);

  /* ---------- Tamu ---------- */
  var saring = "semua", cari = "";
  function alamatTamu(g) { return ALAMAT + (d.slug || "alamat-undanganmu") + "?untuk=" + encodeURIComponent(g.nama).replace(/%20/g, "+"); }
  function pesanTamu(g) { return d.pesan.replace(/\{nama\}/g, function () { return g.nama; }).replace(/\{tautan\}/g, function () { return alamatTamu(g); }).replace(/\{pasangan\}/g, function () { return nama(d); }); }
  function salinTeks(t, ok) { var g = function () { toast("Tidak bisa menyalin otomatis. Tekan lama teksnya untuk menyalin."); }; try { navigator.clipboard.writeText(t).then(function () { toast(ok); }, g); } catch (e) { g(); } }
  function gambarTamu() {
    var l = d.tamu, n = function (f) { return l.filter(f).length; };
    $("#tamu").innerHTML = '<header class="bar">' + tik("tutup-tamu", "kiri", "Kembali ke editor") + '<div class="nama-draf"><b>Daftar tamu</b><small>' + esc(nama(d)) + '</small></div><button class="btn garis" type="button" data-a="pratinjau" aria-label="Pratinjau">' + ik("mata") + '<span>Pratinjau</span></button></header><div class="isi-t"><div id="k-aktif"></div><div class="angka" style="margin-top:14px"><div><b>' + l.length + "</b><small>Tamu</small></div><div><b>" + n(function (x) { return x.kirim; }) + "</b><small>Terkirim</small></div><div><b>" + jumlahBalasan(true) + "</b><small>Orang hadir</small></div><div><b>" + jumlahBalasan(false) + '</b><small>Berhalangan</small></div></div><form id="f-tamu" class="tbh"><label class="f" style="font-size:14px;font-weight:600;color:var(--ink2)">Nama tamu<input id="t-nama" maxlength="60" placeholder="mis. Bapak Ridwan & Keluarga" autocomplete="off"></label><button class="btn" style="min-height:46px">Tambah</button></form><div class="baris"><button class="btn garis" type="button" data-a="t-banyak">Tambah banyak sekaligus</button><button class="btn garis" type="button" data-a="t-pesan">Isi pesan</button></div>' +
      (l.length ? '<div class="baris" style="margin-top:20px">' + chip("t-saring", [["semua", "Semua"], ["belum", "Belum dikirim"], ["ya", "Hadir"], ["tidak", "Berhalangan"]], saring) + '</div><input class="cari" id="t-cari" placeholder="Cari nama" aria-label="Cari nama tamu" value="' + esc(cari) + '"><div class="lt" id="lt"></div>' : '<div class="kos">Belum ada tamu. Tulis nama di atas, atau coba dulu dengan nama contoh.<br><button class="btn garis" type="button" data-a="t-contoh">Isi dengan contoh</button></div>') + "</div>";
    kartuAktif(); isiTamu();
  }
  function isiTamu() {
    var e = $("#lt"); if (!e) return;
    cocokkan(); var l = d.tamu.concat(tamuLain).filter(function (x) { return (saring === "semua" || saring === "belum" && !x.kirim || x.hadir === saring) && x.nama.toLowerCase().indexOf(cari.toLowerCase()) >= 0; });
    e.innerHTML = l.map(function (x) { return '<div class="tm"><div><b>' + esc(x.nama) + "</b>" + (x.hadir ? '<span class="st ' + x.hadir + '">' + (x.hadir === "ya" ? "Hadir, " + (x.jumlah || 1) + " orang" : "Berhalangan") + "</span>" : x.kirim ? '<span class="st">Terkirim</span>' : '<span class="st nol">Belum dikirim</span>') + (x.ucapan ? "<p>" + esc(x.ucapan) + "</p>" : "") + '</div>' + (x.lain ? "" : '<button class="btn garis" type="button" data-a="t-kirim" data-v="' + x.id + '">' + (x.kirim ? "Kirim lagi" : "Kirim") + "</button>" + tik("t-hapus", "hapus", "Hapus " + x.nama, 'data-v="' + x.id + '"')) + "</div>"; }).join("") || '<div class="kos" style="margin:0">Tidak ada tamu yang cocok.</div>';
  }
  function tambahTamu(l) { var ada = {}; d.tamu.forEach(function (x) { ada[x.nama.toLowerCase()] = 1; }); var n = 0; l.forEach(function (s) { s = s.replace(/\s+/g, " ").trim().slice(0, 60); if (!s || ada[s.toLowerCase()]) return; ada[s.toLowerCase()] = 1; d.tamu.push({ id: idBaru(), nama: s, kirim: false, hadir: "", jumlah: 0, ucapan: "" }); n++; }); simpanKini(); kirimTamu(); gambarTamu(); return n; }
  $("#tamu").addEventListener("submit", function (e) { e.preventDefault(); var v = $("#t-nama").value; if (!v.trim()) return; if (!tambahTamu([v])) toast("Nama itu sudah ada"); $("#t-nama").focus(); });
  $("#tamu").addEventListener("input", function (e) { if (e.target.id === "t-cari") { cari = e.target.value; isiTamu(); } });
  Object.assign(AKSI, {
    "t-saring": function (e) { saring = e.dataset.v; gambarTamu(); },
    "t-contoh": function () { tambahTamu(["Bapak Ridwan & Keluarga", "Ibu Mariam", "Fikri dan Partner", "Keluarga Besar Lamato"]); },
    "t-hapus": function (e) { var i = d.tamu.findIndex(function (x) { return x.id === e.dataset.v; }), n = d.tamu[i].nama; tanya("Hapus " + n + "?", "Status dan ucapannya ikut terhapus.", "Hapus", function () { d.tamu.splice(i, 1); simpanKini(); kirimTamu(); gambarTamu(); }); },
    "t-banyak": function () { dialog('<h3>Tambah banyak tamu</h3><p class="ket">Satu nama per baris. Bisa ditempel dari catatan atau Excel.</p><label class="f">Nama tamu<textarea id="tb" rows="8" placeholder="Bapak Ridwan & Keluarga&#10;Ibu Mariam"></textarea></label><div class="kaki-d"><button class="btn garis" type="button" data-a="tutup-dialog">Batal</button><button class="btn" type="button" id="ya">Tambahkan</button></div>', function (g) { $("#ya", g).onclick = function () { var n = tambahTamu($("#tb").value.split(/\n/)); tutup(); toast(n + " tamu ditambahkan"); }; }); },
    "t-pesan": function () { dialog('<h3>Pesan undangan</h3><p class="ket">{nama}, {tautan}, dan {pasangan} terisi otomatis untuk tiap tamu.</p><label class="f">Pesan<textarea id="tp" rows="12">' + esc(d.pesan) + '</textarea></label><div class="kaki-d"><button class="btn garis" type="button" data-a="tutup-dialog">Batal</button><button class="btn" type="button" id="ya">Simpan</button></div>', function (g) { $("#ya", g).onclick = function () { var v = $("#tp").value; if (v.indexOf("{tautan}") < 0) return toast("Tulisan {tautan} wajib ada"), $("#tp").focus(); d.pesan = v; simpanKini(); kirimTamu(); tutup(); toast("Pesan disimpan"); }; }); },
    "t-kirim": function (e) {
      if (!d.terbit) return AKSI["cara-aktif"]();
      var x = d.tamu.filter(function (y) { return y.id === e.dataset.v; })[0], p = pesanTamu(x);
      dialog("<h3>Kirim ke " + esc(x.nama) + '</h3><div class="pesan-t">' + esc(p) + '</div><div class="kaki-d"><button class="btn garis" type="button" id="sp">Salin pesan</button><a class="btn" id="wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(p) + '">Buka WhatsApp</a></div><div class="kaki-d" style="margin-top:8px"><button class="btn garis" type="button" data-a="tutup-dialog">Tutup</button></div>', function (g) {
        var tandai = function () { x.kirim = true; simpanKini(); kirimTamu(); isiTamu(); };
        $("#sp", g).onclick = function () { salinTeks(p, "Pesan disalin"); tandai(); tutup(); };
        $("#wa", g).onclick = function () { tandai(); setTimeout(tutup, 300); };
      });
    },
    "cara-aktif": function () {
      if (d.kode) return AKSI.terbitkan();
      var a = d.acara[0], pesan = "Halo Olpivandrey, saya sudah membuat undangan di Studio Undangan dan ingin mengaktifkannya.\n\nPasangan: " + nama(d) + "\nTanggal: " + (a && Undangan.tgl(a.tgl) || "-") + "\nAlamat yang diinginkan: /undangan/" + usulAlamat();
      dialog('<h3>Aktifkan undangan</h3><p class="ket">Undangan perlu diaktifkan sebelum tautannya bisa dibuka tamu.</p><ol class="langkah"><li>Pesan lewat WhatsApp dan selesaikan pembayaran.</li><li>Kamu menerima kode undangan.</li><li>Masukkan kodenya di sini, undangan langsung aktif.</li></ol><div class="kaki-d"><a class="btn garis" target="_blank" rel="noopener" href="https://wa.me/' + WA_PEMILIK + "?text=" + encodeURIComponent(pesan) + '">Pesan lewat WhatsApp</a></div><form id="f-kode"><label class="f">Kode undangan<input class="kode-i" id="i-kode" placeholder="XXXX-XXXX-XXXX" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false" required></label><p class="galat" id="g-kode" role="alert" hidden></p><div class="kaki-d"><button class="btn garis" type="button" data-a="tutup-dialog">Nanti saja</button><button class="btn" id="ya">Aktifkan</button></div></form>', function (g) {
        pasangKode(g, function (kode, u) {
          var lanjut = function () { d.kode = kode; d.slug = u.slug; simpanKini(); tutup(); return AKSI.terbitkan(); };
          if (u.data) return tanya("Kode ini sudah berisi undangan", "Undangan di /undangan/" + u.slug + " akan diganti dengan yang sedang kamu buat.", "Ganti", lanjut);
          lanjut();
        });
      });
    },
    terbitkan: function () { terbitkan(); },
    "salin-alamat": function () { salinTeks(ALAMAT + d.slug, "Alamat disalin"); },
    "segar-tamu": function () { segarkanTamu(true); },
    "pakai-kode": function () { dialogKode(); }
  });

  /* ---------- Server ---------- */
  var PRIBADI = ["tamu", "pesan", "kode", "slug", "awan", "terbit", "terbitIsi", "diubah"], kodeTunggu = null, balas = {}, tamuLain = [], sibuk = false;
  function rpc(n, isi) {
    return fetch(SUPABASE_URL + "/rest/v1/rpc/" + n, { method: "POST", headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY }, body: JSON.stringify(isi) }).then(function (r) {
      return r.text().then(function (t) { var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {} if (!r.ok) throw new Error(j && /dikenali/.test(j.message) ? "Kode tidak dikenali. Periksa lagi kode dari WhatsApp." : j && j.code === "P0001" ? j.message : "Server sedang bermasalah. Coba lagi sebentar."); return j; });
    }, function () { throw new Error("Tidak ada koneksi internet. Coba lagi."); });
  }
  function unggah(fungsi, isian) {
    var f = new FormData(); Object.keys(isian).forEach(function (k) { f.append(k, isian[k]); });
    return fetch(SUPABASE_URL + "/functions/v1/" + fungsi, { method: "POST", headers: { apikey: SUPABASE_KEY }, body: f }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || "Berkas gagal diunggah. Coba lagi."); return j; }); }, function () { throw new Error("Koneksi terputus saat mengunggah. Coba lagi."); });
  }
  // Isi undangan tanpa hal pribadi (kode, daftar tamu, pesan)
  function inti(s) { var o = typeof s === "string" ? JSON.parse(s) : salin(s); PRIBADI.forEach(function (k) { delete o[k]; }); return JSON.stringify(o); }
  function belumTerbit() { return !!(d && d.terbit && inti(d) !== d.terbitIsi); }
  function usulAlamat() { return nama(d).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "undangan"; }
  function semuaBerkas(o) { var l = []; (function j(x) { if (x && typeof x === "object") Object.keys(x).forEach(function (k) { if (k === "src" && typeof x[k] === "string") l.push([x, x[k]]); else j(x[k]); }); })(o); return l; }

  // Isian contoh yang masih tersisa di bagian yang tampil, supaya tidak terkirim ke tamu tanpa sengaja
  function sisaContoh() {
    var ada = {}, asal = proyekBaru(d.model, { tema: d.tema }), tampil = d.bagian.filter(function (b) { return !b.sembunyi; }), punya = function (j) { return tampil.some(function (b) { return b.jenis === j; }); }, C = function (f) { return f && /^foto\//.test(f.src); };
    if (punya("mempelai")) { if (d.mempelai.some(function (m) { return /Hasan & Ibu Rahma|Yusuf & Ibu Nur/.test(m.ortu); })) ada["Nama orang tua"] = 1; if (d.mempelai.some(function (m) { return C(m.foto); })) ada["Foto mempelai"] = 1; }
    if (punya("acara") && d.acara.some(function (a) { return /Contoh/.test(a.tempat + a.alamat); })) ada["Tempat acara"] = 1;
    tampil.forEach(function (b) {
      if (b.jenis === "kasih" && b.daftar.some(function (r) { return /Contoh/.test(r.bank) || /0000 1111/.test(r.nomor); })) ada["Nomor rekening"] = 1;
      if (b.jenis === "kisah" && b.daftar.some(function (k) { return asal.bagian.some(function (x) { return x.jenis === "kisah" && x.daftar.some(function (y) { return y.teks === k.teks; }); }); })) ada["Kisah cinta"] = 1;
      if (b.jenis === "sampul" && !/bingkai|tulisan/.test(b.gaya) && C(b.foto)) ada["Foto sampul"] = 1;
      if (b.jenis === "galeri" && b.foto.some(C)) ada["Foto galeri"] = 1;
    });
    return Object.keys(ada);
  }
  function terbitkan(yakin) {
    if (sibuk || !d || !d.kode) return; if (kT) catat();
    var sisa = yakin ? [] : sisaContoh();
    if (sisa.length) { kartuAktif(); return dialog('<h3>Masih ada isian contoh</h3><p class="ket">Bagian ini belum diganti dan akan terlihat oleh tamu:</p><ul class="langkah">' + sisa.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><p class="ket" style="margin-top:12px">Ganti isinya, atau sembunyikan bagiannya lewat Susunan.</p><div class="kaki-d"><button class="btn garis" type="button" id="ya">Terbitkan saja</button><button class="btn" type="button" id="ed">Kembali mengedit</button></div>', function (g) { $("#ya", g).onclick = function () { tutup(); terbitkan(true); }; $("#ed", g).onclick = function () { tutup(); $("#tamu").hidden = true; bukaPanel("data"); }; }); }
    var p = d, o = JSON.parse(inti(p)), isiKini = JSON.stringify(o), l = semuaBerkas(o), perlu = l.map(function (x) { return x[1]; }).filter(function (s, i, a) { return s.slice(0, 2) === "u:" && a.indexOf(s) === i && !(p.awan && p.awan[s]); }), n = 0, urut = Promise.resolve();
    sibuk = true; p.awan = p.awan || {}; kartuAktif("Menyiapkan…");
    perlu.forEach(function (s) {
      urut = urut.then(function () { kartuAktif("Mengunggah berkas " + ++n + " dari " + perlu.length + "…"); return toko("berkas", "readonly", function (t) { return t.get(s); }); }).then(function (b) {
        b = b || memori.berkas[s]; if (!b) throw new Error("Ada foto atau lagu yang hilang dari perangkat ini. Pilih ulang lalu coba lagi.");
        return s === o.musik.src ? unggah("unggah-musik-undangan", { kode: p.kode, lagu: b }) : unggah("unggah-foto-undangan", { kode: p.kode, foto: b });
      }).then(function (r) { p.awan[s] = r.url; });
    });
    return urut.then(function () {
      l.forEach(function (x) { if (p.awan[x[1]]) x[0].src = p.awan[x[1]]; }); o.judul = nama(p); kartuAktif("Menyimpan undangan…");
      return rpc("editor_simpan", { p_kode: p.kode, p_desain: "studio", p_data: o });
    }).then(function (r) {
      var baru = !p.terbit, lama = p.terbitIsi ? semuaBerkas(JSON.parse(p.terbitIsi)) : []; p.slug = r.slug; p.terbit = Date.now(); p.terbitIsi = isiKini;
      // Foto yang sudah diganti dibuang dari server, kecuali yang masih bisa dikembalikan lewat Urungkan
      var dipakai = JSON.stringify(o), riwayat = d === p ? sejarah.join("") : "";
      lama.forEach(function (x) { var u = p.awan[x[1]] || x[1], m = /\/undangan-foto\/(.+)$/.exec(u); if (m && dipakai.indexOf(u) < 0 && riwayat.indexOf(u) < 0) unggah("unggah-foto-undangan", { kode: p.kode, hapus: m[1] }).catch(function () {}); });
      Object.keys(p.awan).forEach(function (k) { if (dipakai.indexOf(p.awan[k]) < 0) delete p.awan[k]; });
      sibuk = false; if (d === p) { simpanKini(); kirimTamu(); if (!$("#tamu").hidden) gambarTamu(); } else taruh("proyek", p.id, salin(p)).catch(function () {});
      toast(baru ? "Undangan sudah aktif. Sekarang bisa dikirim ke tamu." : "Undangan sudah diperbarui");
    }).catch(function (e) { sibuk = false; if (d === p) { simpanKini(); kartuAktif(null, e.message); } toast(e.message); });
  }
  function kartuAktif(proses, galat) {
    var e = $("#k-aktif"); if (!e || !d) return;
    var g = galat ? '<p class="galat" role="alert">' + esc(galat) + "</p>" : "";
    e.innerHTML = '<div class="aktif-k">' + (proses ? "<h3>" + esc(proses) + "</h3><p>Jangan tutup halaman ini dulu.</p>" : !d.terbit ? "<h3>Undangan belum aktif</h3><p>" + (d.kode ? "Kodemu sudah tersimpan. Tinggal terbitkan undangannya." : "Kamu bisa menyusun daftar tamu dulu. Tautannya bisa dibuka tamu setelah undangan diaktifkan.") + "</p>" + g + '<div class="chip"><button class="btn" type="button" data-a="cara-aktif" style="color:#fff;background:var(--ungu)">' + (d.kode ? "Terbitkan undangan" : "Aktifkan undangan") + "</button></div>" : "<h3>" + (belumTerbit() ? "Ada perubahan yang belum dilihat tamu" : "Undangan aktif") + '</h3><p class="alamat">' + esc(ALAMAT.replace(/^https?:\/\//, "") + d.slug) + "</p>" + g + '<div class="chip">' + (belumTerbit() ? '<button class="btn" type="button" data-a="terbitkan" style="color:#fff;background:var(--ungu)">Perbarui undangan</button>' : "") + '<a class="btn garis" target="_blank" rel="noopener" href="' + esc(ALAMAT + d.slug) + '">Buka</a><button class="btn garis" type="button" data-a="salin-alamat">Salin alamat</button><button class="btn garis" type="button" data-a="segar-tamu">Muat ulang balasan</button></div>') + "</div>";
  }

  // Balasan tamu dari server dicocokkan dengan daftar lewat nama
  function kunci(s) { return String(s).toLowerCase().replace(/\s+/g, " ").trim(); }
  function balasan() { return d && balas[d.slug] || []; }
  function terakhir() { var o = {}; balasan().forEach(function (b) { var k = kunci(b.nama); if (!o[k]) o[k] = Object.assign({}, b); else if (!o[k].ucapan) o[k].ucapan = b.ucapan; }); return o; }
  function cocokkan() {
    var o = terakhir(); d.tamu.forEach(function (x) { var b = o[kunci(x.nama)]; x.hadir = b ? (b.hadir ? "ya" : "tidak") : ""; x.jumlah = b ? b.jumlah : 0; x.ucapan = b ? b.ucapan : ""; if (b) delete o[kunci(x.nama)]; });
    tamuLain = Object.keys(o).map(function (k) { var b = o[k]; return { id: "", nama: b.nama, lain: true, kirim: true, hadir: b.hadir ? "ya" : "tidak", jumlah: b.jumlah, ucapan: b.ucapan }; });
  }
  function jumlahBalasan(ya) { var o = terakhir(); return Object.keys(o).reduce(function (a, k) { return a + (ya ? (o[k].hadir ? o[k].jumlah : 0) : o[k].hadir ? 0 : 1); }, 0); }
  function segarkanTamu(manual) {
    var p = d; if (!p || !p.kode || !p.terbit) return;
    rpc("editor_tamu", { p_kode: p.kode }).then(function (r) { balas[r.slug] = r.balasan || []; if (d === p && !$("#tamu").hidden) { var a = document.activeElement; if (!a || !/^t-/.test(a.id)) gambarTamu(); else isiTamu(); if (manual) toast("Balasan tamu sudah terbaru"); } }, function (e) { if (manual) toast(e.message); });
  }
  var tkT; // daftar tamu disimpan privat di server, hanya bisa dibaca dengan kode
  function kirimTamu() {
    clearTimeout(tkT); var p = d; if (!p || !p.kode || !p.terbit) return;
    tkT = setTimeout(function () { rpc("editor_simpan_tamu", { p_kode: p.kode, p_tamu: { pesan: p.pesan, daftar: p.tamu.map(function (x) { return { id: x.id, nama: x.nama, kirim: x.kirim }; }) } }).catch(function () {}); }, 900);
  }

  function pasangKode(g, jadi) {
    var i = $("#i-kode", g), x = $("#g-kode", g), b = $("#ya", g);
    i.oninput = function () { var v = i.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12); i.value = v.replace(/(.{4})(?=.)/g, "$1-"); };
    $("#f-kode", g).onsubmit = function (e) {
      e.preventDefault(); x.hidden = true; b.disabled = true; var k = i.value.trim();
      rpc("editor_masuk", { p_kode: k }).then(function (u) { if (u.aktif === false) throw new Error("Undangan ini sedang dinonaktifkan. Hubungi Olpivandrey lewat WhatsApp."); jadi(k, u); }).catch(function (e) { x.textContent = e.message; x.hidden = false; }).then(function () { b.disabled = false; });
    };
  }
  function dialogKode(awal) {
    dialog('<h3>Masukkan kode undangan</h3><p class="ket">Untuk mulai membuat dengan kodemu, atau membuka lagi undangan yang sudah aktif di perangkat ini.</p><form id="f-kode"><label class="f">Kode undangan<input class="kode-i" id="i-kode" placeholder="XXXX-XXXX-XXXX" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false" required></label><p class="galat" id="g-kode" role="alert" hidden></p><div class="kaki-d"><button class="btn garis" type="button" data-a="tutup-dialog">Batal</button><button class="btn" id="ya">Lanjut</button></div></form>', function (g) {
      pasangKode(g, function (kode, u) {
        if (!u.data) { kodeTunggu = { kode: kode, slug: u.slug }; tutup(); toast("Kode diterima. Pilih model untuk mulai."); return AKSI["ke-model"](); }
        if (u.desain !== "studio") { tutup(); try { sessionStorage.setItem("kode-undangan", kode); } catch (e) {} location.href = "/edit-undangan/"; return; }
        var buka1 = function () {
          return rpc("editor_tamu", { p_kode: kode }).then(function (r) {
            var p = rapikanProyek(u.data), t = r.tamu || {}; p.kode = kode; p.slug = u.slug; p.awan = {}; p.terbit = Date.parse(u.diubah) || Date.now(); if (typeof t.pesan === "string") p.pesan = t.pesan.slice(0, 3000);
            p.tamu = (Array.isArray(t.daftar) ? t.daftar : []).filter(function (x) { return x && x.nama; }).map(function (x) { return { id: /^[a-z0-9]{4,20}$/.test(x.id) ? x.id : idBaru(), nama: String(x.nama).slice(0, 60), kirim: !!x.kirim, hadir: "", jumlah: 0, ucapan: "" }; });
            p.terbitIsi = inti(p); balas[p.slug] = r.balasan || []; tutup();
            Object.keys(memori.proyek).forEach(function (k) { if (memori.proyek[k].slug === p.slug && k !== p.id) buang("proyek", k).catch(function () {}); });
            taruh("proyek", p.id, p).catch(function () {}); bukaEditor(p);
          });
        };
        var ada = Object.keys(memori.proyek).some(function (k) { return memori.proyek[k].slug === u.slug; });
        if (ada) tanya("Undangan ini sudah ada di perangkat ini", "Buka versi yang aktif di server? Perubahan di perangkat ini yang belum diperbarui akan hilang.", "Buka versi server", function () { buka1().catch(function (e) { toast(e.message); }); });
        else return buka1();
      });
      if (awal) { $("#i-kode", g).value = awal; $("#f-kode", g).requestSubmit(); }
    });
  }
  $("#dialog").addEventListener("click", function (e) { if (e.target === this) tutup(); });
  addEventListener("pagehide", simpanKini);

  buka().then(muatSemua).then(beranda).then(function () {
    // Datang dari /edit-undangan/ dengan kode undangan Studio
    var k = null; try { if (location.hash === "#kode") { k = sessionStorage.getItem("kode-undangan"); sessionStorage.removeItem("kode-undangan"); history.replaceState(null, "", location.pathname); } } catch (e) {}
    if (k) dialogKode(k);
  });
})();
