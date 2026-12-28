/* Mesin undangan: mengubah data proyek menjadi tampilan undangan. Dipakai di kanvas, pratinjau, dan gambar kecil. */
var Undangan = (function () {
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function hex(c, x) { return /^#[0-9a-f]{6}$/i.test(c) ? c : x; }
  function rgb(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function terang(c) { var v = rgb(c).map(function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }
  function kontras(a, b) { a = terang(a); b = terang(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function campur(a, b, k) { a = rgb(a); b = rgb(b); return "#" + a.map(function (x, i) { return ("0" + Math.round(x * k + b[i] * (1 - k)).toString(16)).slice(-2); }).join(""); }
  function diatas(c) { return kontras(c, "#ffffff") >= 3.6 ? "#ffffff" : "#1d1a18"; }
  function keluarga(n) { return FONT.some(function (f) { return f[0] === n; }) ? '"' + n + '"' : '"Figtree"'; }
  function faktor(n) { var f = FONT.filter(function (x) { return x[0] === n; })[0]; return f ? f[2] : 1; }

  // Huruf kaligrafi dan huruf kapital sulit dibaca untuk ayat panjang, jadi ayat memakai huruf isi
  function sulit(n) { return n === "Cinzel" || FONT.some(function (f) { return f[0] === n && f[1] === "Kaligrafi"; }); }

  function vars(d) {
    var w = d.warna, L = hex(w.latar, "#ffffff"), T = hex(w.tinta, "#222222"), U = hex(w.utama, "#444444"), A = hex(w.aksen, "#999999"), gelap = terang(L) < .2;
    return {
      "--latar": L, "--tinta": T, "--utama": U, "--aksen": A, "--di-utama": diatas(U), "--di-aksen": diatas(A),
      "--kartu": gelap ? campur(L, "#ffffff", .92) : campur(L, "#ffffff", .25), "--lembut": campur(L, A, gelap ? .88 : .84), "--redup": campur(T, L, .72), "--tepi": campur(L, A, .55),
      "--gelap-foto": campur(gelap ? L : U, "#000000", gelap ? .6 : .45),
      "--fj": keluarga(d.font.judul), "--fi": keluarga(d.font.isi), "--fk": keluarga(sulit(d.font.judul) ? d.font.isi : d.font.judul), "--kj": (faktor(d.font.judul) * (d.font.sj || 1)).toFixed(3), "--ki": (d.font.si || 1).toFixed(3), "--mj": d.font.miring ? "italic" : "normal"
    };
  }
  function gayaAkar(d, tinggi) { var v = vars(d); return Object.keys(v).map(function (k) { return k + ":" + v[k].replace(/"/g, "'"); }).join(";") + ";--tinggi:" + (tinggi || 640) + "px"; }

  /* ---------- Hiasan (SVG buatan sendiri, mengikuti warna aksen) ---------- */
  function daunSulur(n, len, s) {
    var o = '<path d="M0 0C' + len * .3 + " " + -len * .08 + " " + len * .7 + " " + -len * .1 + " " + len + " " + -len * .32 + '" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>';
    for (var i = 1; i <= n; i++) {
      var t = i / (n + .4), x = 3 * (1 - t) * (1 - t) * t * len * .3 + 3 * (1 - t) * t * t * len * .7 + t * t * t * len, y = -(3 * (1 - t) * (1 - t) * t * len * .08 + 3 * (1 - t) * t * t * len * .1 + t * t * t * len * .32), k = s * (1.1 - t * .5);
      [-58, 34].forEach(function (a, j) { o += '<path transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a - t * 18) + ") scale(" + k.toFixed(2) + ')" d="M0 0C7 -9 20 -9 29 0C20 9 7 9 0 0Z" fill="currentColor" fill-opacity="' + (j ? .34 : .6) + '"/>'; });
    }
    return o;
  }
  function bungaSatu(x, y, r, a) {
    var o = '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')">';
    for (var i = 0; i < 5; i++) o += '<path transform="rotate(' + i * 72 + ")\" d=\"M0 0C" + -r * .75 + " " + -r * .5 + " " + -r * .5 + " " + -r * 1.15 + " 0 " + -r + "C" + r * .5 + " " + -r * 1.15 + " " + r * .75 + " " + -r * .5 + ' 0 0Z" fill="currentColor" fill-opacity="' + (i % 2 ? .5 : .68) + '"/>';
    return o + '<circle r="' + r * .2 + '" fill="var(--kartu)"/><circle r="' + r * .1 + '" fill="currentColor"/></g>';
  }
  function bintang8(r) { return '<path d="M' + -r + " " + -r + "h" + 2 * r + "v" + 2 * r + "h" + -2 * r + 'z"/><path transform="rotate(45)" d="M' + -r + " " + -r + "h" + 2 * r + "v" + 2 * r + "h" + -2 * r + 'z"/>'; }
  function kawung(x, y, s) { var o = ""; [45, 135, 225, 315].forEach(function (a) { o += '<g transform="translate(' + x + " " + y + ") rotate(" + a + ") scale(" + s + ')"><path d="M2 0C8 -9 20 -9 27 0C20 9 8 9 2 0Z" fill="currentColor" fill-opacity=".5"/><path d="M9 0H20" stroke="var(--latar)" stroke-width="1.6" stroke-linecap="round"/></g>'; }); return o; }
  function sudut(j) {
    var i = "", k, n;
    if (j === "daun") i = '<g transform="translate(4 8) rotate(24)">' + daunSulur(6, 150, .95) + '</g><g transform="translate(8 4) rotate(76)">' + daunSulur(5, 118, .85) + '</g><g transform="translate(0 0) rotate(52)">' + daunSulur(4, 84, .8) + "</g>";
    else if (j === "bunga") i = '<g transform="translate(34 26) rotate(22)">' + daunSulur(4, 118, .85) + '</g><g transform="translate(26 34) rotate(80)">' + daunSulur(4, 106, .85) + "</g>" + bungaSatu(34, 34, 34, 10) + bungaSatu(86, 22, 21, 40) + bungaSatu(22, 86, 24, -14) + bungaSatu(68, 66, 13, 20);
    else if (j === "islami") { i = '<g fill="none" stroke="currentColor" stroke-width="1.2">'; for (k = 0; k < 5; k++) for (n = 0; n < 5 - k; n++) i += '<g transform="translate(' + (k * 38 + 8) + " " + (n * 38 + 8) + ')" opacity="' + (1 - (k + n) * .17).toFixed(2) + '">' + bintang8(13) + '<circle r="5"/></g>'; i += "</g>"; }
    else if (j === "batik") { for (k = 0; k < 4; k++) for (n = 0; n < 4 - k; n++) i += '<g opacity="' + (1 - (k + n) * .2).toFixed(2) + '">' + kawung(k * 44 + 14, n * 44 + 14, .78) + "</g>"; }
    else if (j === "garis") i = '<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M18 180V46Q46 46 46 18H180"/><path d="M26 180V54Q54 54 54 26H180" opacity=".6"/><circle cx="28" cy="28" r="6"/><circle cx="28" cy="28" r="1.6" fill="currentColor"/></g>';
    else if (j === "bintang") { i = '<g transform="translate(46 46)" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity=".3">'; for (k = 0; k < 8; k++) i += '<path transform="rotate(' + k * 45 + ')" d="M14 0H72"/>'; i += "</g>"; }
    return i ? '<svg viewBox="0 0 180 180" aria-hidden="true">' + i + "</svg>" : "";
  }
  function pemisah(j) {
    var i = "";
    if (j === "daun") i = '<g transform="translate(58 13) scale(.42) rotate(17)">' + daunSulur(5, 110, 1) + '</g><g transform="translate(62 13) scale(-.42 .42) rotate(17)">' + daunSulur(5, 110, 1) + "</g>";
    else if (j === "bunga") i = '<g transform="translate(66 14) scale(.36) rotate(16)">' + daunSulur(4, 100, 1) + '</g><g transform="translate(54 14) scale(-.36 .36) rotate(16)">' + daunSulur(4, 100, 1) + "</g>" + bungaSatu(60, 13, 11, 0);
    else if (j === "islami") i = '<g fill="none" stroke="currentColor" stroke-width="1.3"><g transform="translate(60 13)">' + bintang8(6.5) + '</g><path d="M4 13H44M76 13H116"/></g>';
    else if (j === "batik") i = kawung(60, 13, .42) + '<path d="M6 13H42M78 13H114" stroke="currentColor" stroke-width="1.3"/>';
    else if (j === "garis") i = '<g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 13H50M70 13H116"/><path d="M60 5L68 13L60 21L52 13Z"/></g>';
    else if (j === "bintang") { i = '<g transform="translate(60 13)" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">'; for (var k = 0; k < 8; k++) i += '<path transform="rotate(' + k * 45 + ')" d="M2.5 0H10"/>'; i += "</g>"; }
    return i ? '<svg class="pemisah" viewBox="0 0 120 26" aria-hidden="true">' + i + "</svg>" : "";
  }

  var BLN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"], HR = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  function pecah(t) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(t || ""); return m ? { h: HR[new Date(+m[1], m[2] - 1, +m[3]).getDay()], d: +m[3], b: BLN[m[2] - 1], t: m[1] } : null; }
  function tgl(t) { var p = pecah(t); return p ? p.h + ", " + p.d + " " + p.b + " " + p.t : ""; }
  var ZONA = { WIB: "+07:00", WITA: "+08:00", WIT: "+09:00" };
  function waktu(a, z, k) { return a && a.tgl ? new Date(a.tgl + "T" + (a[k || "mulai"] || "00:00") + ":00" + (ZONA[z] || "+08:00")) : null; }
  function tautan(u) { u = String(u || "").trim(); return /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : ""; }

  /* ---------- Bagian ---------- */
  function buat(d, o) {
    o = o || {};
    var url = o.url || function (s) { return s; }, edit = !!o.edit;
    // Teks yang bisa diketuk. p = alamat data, g = alamat gaya
    function T(p, isi, kelas, tag, g, ph) {
      if (!isi && !edit) return "";
      g = g || p; tag = tag || "div";
      var s = d.gt[g] || {}, c = "";
      if (s.font) c += "font-family:" + keluarga(s.font).replace(/"/g, "'") + ";--kj:" + faktor(s.font) * (d.font.sj || 1) + ";";
      if (s.ukuran) c += "--s:" + (+s.ukuran) + ";";
      if (s.warna) c += "color:" + hex(s.warna, "inherit") + ";";
      if (s.tebal != null) c += "font-weight:" + (s.tebal ? 700 : 400) + ";";
      if (s.miring != null) c += "font-style:" + (s.miring ? "italic" : "normal") + ";";
      if (s.rata) c += "text-align:" + ({ kiri: "left", tengah: "center", kanan: "right" }[s.rata] || "inherit") + ";";
      if (s.renggang) c += "letter-spacing:" + (+s.renggang) + "em;";
      return "<" + tag + ' class="' + kelas + '"' + (c ? ' style="' + c + '"' : "") + (edit ? ' data-t="' + esc(p) + '" data-g="' + esc(g) + '"' + (isi ? "" : ' data-ph="' + esc(ph || "Tulis di sini") + '"') : "") + ">" + esc(isi) + "</" + tag + ">";
    }
    function F(p, f, alt) {
      f = f || {};
      var a = edit ? ' data-f="' + esc(p) + '"' : "";
      if (!f.src) return '<div class="foto kosong"' + a + ">" + (edit ? "<span>Ketuk untuk pilih foto</span>" : "") + "</div>";
      return '<div class="foto"' + a + '><img src="' + esc(url(f.src)) + '" alt="' + esc(alt || "") + '" draggable="false" style="object-position:' + (+f.x || 0) + "% " + (+f.y || 0) + "%;transform:scale(" + (+f.z || 1) + ");transform-origin:" + (+f.x || 0) + "% " + (+f.y || 0) + '%"></div>';
    }
    var P = pemisah(d.hiasan), S = sudut(d.hiasan), A = d.acara[0], M = d.mempelai;
    var namaM = function (k, i) { return T("mempelai." + i + ".panggilan", M[i].panggilan, "jud nama", "span", k + ".nama" + i, "Nama"); };
    var isi = {
      sampul: function (b) {
        var q = "b." + b.id + ".", y = b.gaya, label = T(q + "label", b.label, "label"), nm = '<div class="pasang">' + namaM("sampul", 0) + '<span class="jud dan">&amp;</span>' + namaM("sampul", 1) + "</div>";
        var tg = A && A.tgl ? '<div class="tgl">' + esc(tgl(A.tgl)) + "</div>" : "";
        var tamu = '<div class="yth">' + T(q + "kepada", b.kepada, "kecil") + '<div class="jud tamu">' + esc(o.tamu || "Nama Tamu") + "</div></div>";
        var tb = edit ? T(q + "tombol", b.tombol, "tombol") : '<button type="button" class="tombol" data-buka>' + esc(b.tombol || "Buka") + "</button>";
        var f = F(q + "foto", b.foto, "Foto pasangan"), h = S ? '<div class="sd a">' + S + '</div><div class="sd b">' + S + "</div>" : "", h4 = S ? '<div class="sd a">' + S + '</div><div class="sd c">' + S + '</div><div class="sd d">' + S + '</div><div class="sd b">' + S + "</div>" : "";
        if (y === "penuh") return '<div class="fp">' + f + '</div><div class="atas">' + label + '</div><div class="kaki">' + nm + tg + tamu + tb + "</div>";
        if (y === "editorial") return '<div class="fe">' + f + '</div><div class="ed">' + label + nm + tg + tamu + tb + "</div>";
        if (y === "bulat") return h + '<div class="fb">' + f + "</div>" + label + nm + tg + tamu + tb;
        if (y === "bingkai") return '<div class="bk"></div>' + h4 + P + label + nm + tg + tamu + tb;
        if (y === "tulisan") return h + P + label + nm + tg + '<hr class="grs">' + tamu + tb;
        return h + '<div class="bf">' + f + "</div>" + label + nm + tg + tamu + tb;
      },
      salam: function (b) { var q = "b." + b.id + "."; return P + (b.arab ? T(q + "arab", b.arab, "arab") : "") + T(q + "judul", b.judul, "jud sub") + T(q + "teks", b.teks, "par"); },
      mempelai: function (b) {
        return (b.judul ? P : "") + (b.judul ? T("b." + b.id + ".judul", b.judul, "jud h2") : "") + '<div class="mp">' + M.map(function (m, i) {
          var q = "mempelai." + i + ".";
          return (i ? '<div class="jud antara">&amp;</div>' : "") + '<div class="org"><div class="bf">' + F(q + "foto", m.foto, m.nama) + '</div><div class="ot">' + T(q + "panggilan", m.panggilan, "jud pg", "div", "mempelai.panggilan", "Panggilan") + T(q + "nama", m.nama, "nl", "div", "mempelai.nama", "Nama lengkap") + T(q + "ortu", m.ortu, "kecil", "div", "mempelai.ortu", "Putra/putri dari …") + "</div></div>";
        }).join("") + "</div>";
      },
      kutipan: function (b) { var q = "b." + b.id + "."; return (b.gaya === "foto" ? F(q + "foto", b.foto) : b.gaya === "tanda" ? '<div class="tq" aria-hidden="true">“</div>' : P) + '<div class="ki">' + T(q + "teks", b.teks, "jud kt") + T(q + "sumber", b.sumber, "sb", "div", 0, "Sumber") + "</div>"; },
      hitung: function (b) { return P + T("b." + b.id + ".judul", b.judul, "jud h2") + '<div class="ht" data-hitung="' + (A && waktu(A, d.zona) ? waktu(A, d.zona).getTime() : "") + '">' + ["Hari", "Jam", "Menit", "Detik"].map(function (x) { return "<div><b>–</b><small>" + x + "</small></div>"; }).join("") + "</div>"; },
      acara: function (b) {
        return P + T("b." + b.id + ".judul", b.judul, "jud h2") + '<div class="ac">' + d.acara.map(function (a, i) {
          var q = "acara." + i + ".", p = pecah(a.tgl), jam = (a.mulai || "") + (a.selesai ? " – " + a.selesai : "") + (a.mulai ? " " + d.zona : ""), peta = tautan(a.peta);
          return '<div class="kt1">' + (b.gaya === "tiket" && p ? '<div class="tk"><span>' + p.h + '</span><b class="jud">' + p.d + "</b><span>" + p.b + "<br>" + p.t + "</span></div>" : "") + '<div class="ai">' + T(q + "nama", a.nama, "jud h3", "div", "acara.nama", "Nama acara") + (b.gaya !== "tiket" && p ? '<div class="tb">' + esc(tgl(a.tgl)) + "</div>" : "") + "<div>" + esc(jam) + "</div>" + T(q + "tempat", a.tempat, "tb", "div", "acara.tempat", "Tempat") + T(q + "alamat", a.alamat, "kecil", "div", "acara.alamat", "Alamat") + (peta ? '<a class="tombol kc" ' + (edit ? "" : 'href="' + esc(peta) + '" target="_blank" rel="noopener"') + ">Buka peta</a>" : "") + "</div></div>";
        }).join("") + "</div>";
      },
      kisah: function (b) { var q = "b." + b.id + "."; return P + T(q + "judul", b.judul, "jud h2") + '<div class="ks">' + b.daftar.map(function (k, i) { var r = q + "daftar." + i + ".", g = q + "daftar."; return '<div class="k1">' + T(r + "waktu", k.waktu, "wk", "div", g + "waktu", "Waktu") + T(r + "judul", k.judul, "jud h3", "div", g + "judul", "Judul") + T(r + "teks", k.teks, "par", "div", g + "teks") + "</div>"; }).join("") + "</div>"; },
      galeri: function (b) { var q = "b." + b.id + "."; return P + T(q + "judul", b.judul, "jud h2") + (b.foto.length ? '<div class="gl n' + b.foto.length % 5 + '">' + b.foto.map(function (f, i) { return F(q + "foto." + i, f, "Foto " + (i + 1)); }).join("") + "</div>" : edit ? '<div class="gl">' + F(q + "foto.0") + "</div>" : ""); },
      ucapan: function (b) {
        var q = "b." + b.id + ".", u = o.ucapan || [];
        return P + T(q + "judul", b.judul, "jud h2") + T(q + "teks", b.teks, "par") + '<form class="fu" data-ucapan><input name="nama" aria-label="Nama" placeholder="Nama" maxlength="60" value="' + esc(o.tamu || "") + '"' + (edit ? " disabled" : "") + '><div class="ph"><label><input type="radio" name="hadir" value="ya" checked' + (edit ? " disabled" : "") + '><span>Hadir</span></label><label><input type="radio" name="hadir" value="tidak"' + (edit ? " disabled" : "") + '><span>Berhalangan</span></label></div><label class="jm">Jumlah orang<select name="jumlah"' + (edit ? " disabled" : "") + "><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>" + '<textarea name="ucapan" aria-label="Ucapan" placeholder="Tulis ucapan dan doa" maxlength="500"' + (edit ? " disabled" : "") + "></textarea>" + (edit ? T(q + "tombol", b.tombol, "tombol") : '<button class="tombol">' + esc(b.tombol || "Kirim") + "</button>") + '</form><div class="uc">' + u.map(function (x) { return "<div><b>" + esc(x.nama) + "</b> <small>" + (x.hadir === "ya" ? "Hadir" : "Berhalangan") + "</small>" + (x.ucapan ? "<p>" + esc(x.ucapan) + "</p>" : "") + "</div>"; }).join("") + "</div>";
      },
      kasih: function (b) { var q = "b." + b.id + "."; return P + T(q + "judul", b.judul, "jud h2") + T(q + "teks", b.teks, "par") + '<div class="rk">' + b.daftar.map(function (r, i) { var x = q + "daftar." + i + ".", g = q + "daftar."; return "<div><div>" + T(x + "bank", r.bank, "kecil", "div", g + "bank", "Bank") + T(x + "nomor", r.nomor, "no", "div", g + "nomor", "Nomor") + T(x + "an", r.an, "kecil", "div", g + "an", "Atas nama") + '</div><button type="button" class="tombol kc" data-salin="' + esc(String(r.nomor).replace(/\s/g, "")) + '"' + (edit ? ' tabindex="-1"' : "") + ">Salin</button></div>"; }).join("") + "</div>"; },
      penutup: function (b) { var q = "b." + b.id + "."; return (b.gaya === "foto" ? F(q + "foto", b.foto) : P) + '<div class="ki">' + T(q + "teks", b.teks, "par") + T(q + "salam", b.salam, "sb", "div", 0, "Salam penutup") + '<div class="pasang kcl">' + namaM("penutup", 0) + '<span class="jud dan">&amp;</span>' + namaM("penutup", 1) + "</div></div>"; },
      teks: function (b) { var q = "b." + b.id + "."; return '<div class="tx">' + T(q + "judul", b.judul, "jud h2", "div", 0, "Judul") + T(q + "teks", b.teks, "par") + "</div>"; },
      foto: function (b) { var q = "b." + b.id + "."; return '<div class="bf">' + F(q + "foto", b.foto) + "</div>" + T(q + "teks", b.teks, "kecil", "div", 0, "Keterangan foto"); },
      busana: function (b) { var q = "b." + b.id + "."; return P + T(q + "judul", b.judul, "jud h2") + T(q + "teks", b.teks, "par") + '<div class="wb">' + b.warna.map(function (w) { return '<i style="background:' + hex(w, "#cccccc") + '"></i>'; }).join("") + "</div>"; },
      siaran: function (b) { var q = "b." + b.id + ".", u = tautan(b.tautan); return P + T(q + "judul", b.judul, "jud h2") + T(q + "teks", b.teks, "par") + (edit ? T(q + "tombol", b.tombol, "tombol") : u ? '<a class="tombol" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(b.tombol || "Tonton") + "</a>" : ""); }
    };
    return function (b) {
      return '<section class="bg bg-' + b.jenis + " g-" + b.gaya + " l-" + b.latar + " r-" + b.rata + (b.sembunyi ? " mati" : "") + '" style="--jr:' + (+b.jarak || 1) + '" data-b="' + b.id + '">' + isi[b.jenis](b) + "</section>";
    };
  }

  function jalanHitung(akar) {
    akar.querySelectorAll("[data-hitung]").forEach(function (e) {
      var s = Math.max(0, Math.floor((+e.dataset.hitung - Date.now()) / 1000)), v = e.dataset.hitung ? [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60] : ["–", "–", "–", "–"];
      e.querySelectorAll("b").forEach(function (b, i) { if (b.textContent !== String(v[i])) b.textContent = v[i]; });
    });
  }
  return { esc: esc, buat: buat, vars: vars, gayaAkar: gayaAkar, kelas: function (d) { return "und bt-" + d.bentuk + " hs-" + d.hiasan; }, kontras: kontras, tgl: tgl, sudut: sudut, pemisah: pemisah, hitung: jalanHitung, keluarga: keluarga };
})();
