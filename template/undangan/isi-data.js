// Mengisi 7 desain undangan (Krem Lembut, Elegan Klasik, dst.) dengan data pelanggan.
// Dipanggil oleh /undangan/index.html setelah HTML desain dimuat; data ada di window.__UNDANGAN.
// Hiasan khas tiap desain (tulisan kecil sampul, judul besar pembuka, CSS) tetap dari desain aslinya;
// yang diganti hanya isi: nama, keluarga, acara, foto, rekening, konfirmasi, musik.
(function () {
  var U = window.__UNDANGAN || {}, d = U.data || {}, tamu = U.tamu || "";
  var $ = function (s) { return document.querySelector(s); };
  var varianA = !!$(".cover-flower"); // Krem Lembut; selain itu susunan 6 desain lainnya

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // Tautan & foto hanya boleh https:// atau alamat di situs ini
  function aman(u) { u = String(u || "").trim(); return /^https:\/\/[^\s"'<>]+$/i.test(u) || /^\/[^\s"'<>\/][^\s"'<>]*$/.test(u) ? u : ""; }
  var ZONA = { WIB: "Asia/Jakarta", WITA: "Asia/Makassar", WIT: "Asia/Jayapura" };
  var zona = ZONA[d.zona] ? d.zona : "WITA";
  function tgl(iso, opsi) { try { return new Date(iso).toLocaleDateString("id-ID", Object.assign({ timeZone: ZONA[zona] }, opsi || { weekday: "long", day: "numeric", month: "long", year: "numeric" })); } catch (e) { return ""; } }
  function jam(iso) { try { return new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: ZONA[zona] }).replace(":", "."); } catch (e) { return ""; } }
  function gcal(a, judul) {
    var f = function (iso) { return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
    try { return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(a.nama + " " + judul) +
      "&dates=" + f(a.mulai) + "/" + f(a.selesai || a.mulai) + "&location=" + encodeURIComponent((a.tempat || "") + ", " + (a.alamat || "")); } catch (e) { return ""; }
  }

  var TEMA = {
    islam: { salam: "Assalamualaikum Warahmatullahi Wabarakatuh", pembuka: "Dengan memohon rahmat dan ridha Allah SWT" },
    kristen: { salam: "Salam sejahtera dalam kasih Kristus", pembuka: "Dengan sukacita dan atas kasih karunia Tuhan" },
    umum: { salam: "Dengan hormat", pembuka: "Dengan penuh sukacita" }
  };
  var tema = TEMA[d.tema] || TEMA.islam;
  var m = (d.mempelai || []).slice(0, 2);
  while (m.length < 2) m.push({});
  var pgl = m.map(function (x) { return (x.panggilan || (x.nama || "").split(" ")[0] || "").trim(); });
  var judul = d.judul || (pgl[0] && pgl[1] ? pgl[0] + " & " + pgl[1] : "Undangan Pernikahan");
  var inisial = pgl.map(function (p) { return (p || "?").charAt(0).toUpperCase(); });
  var acara = (d.acara || []).filter(function (a) { return a && a.mulai; }).slice(0, 4);
  var pertama = acara[0];
  var galeri = (d.galeri || []).map(aman).filter(Boolean).slice(0, 12);
  var amplop = (d.amplop || []).filter(function (a) { return a && a.nomor; }).slice(0, 3);
  var wa = String(d.wa || "").replace(/\D/g, "").replace(/^0/, "62");
  var kutipan = d.kutipan && d.kutipan.teks ? d.kutipan : null;
  var tahun = pertama ? tgl(pertama.mulai, { year: "numeric" }) : "";

  // Hiasan dari desain asli
  var eyebrowSampul = ($("#cover .eyebrow") || {}).textContent || "THE WEDDING OF";
  var adaArab = /[\u0600-\u06FF]/;
  if (adaArab.test(eyebrowSampul) && d.tema && d.tema !== "islam") eyebrowSampul = "THE WEDDING OF";
  var hiasanSampul = varianA ? '<div class="cover-flower">' + esc(($(".cover-flower") || {}).textContent || "✳") + "</div>"
    : '<div class="ornament">' + esc(($(".ornament") || {}).textContent || "✳") + "</div>";
  var judulBesar = varianA ? ($(".hero h1") || {}).innerHTML : ($(".hero h2") || {}).innerHTML;
  var eyebrowPembuka = (($(".hero .eyebrow") || {}).textContent) || "";
  if (adaArab.test(eyebrowPembuka) && d.tema && d.tema !== "islam") eyebrowPembuka = "THE WEDDING OF";
  var tanggalPertama = pertama ? tgl(pertama.mulai) : "";
  var nb = function (a, b) { return esc(a) + " <span>&amp;</span> " + esc(b); };

  document.title = judul + " · Undangan Pernikahan";

  // ---------- Sampul ----------
  var s = "";
  var tamuHtml = tamu ? esc(tamu) : "Tamu Undangan";
  if (varianA) {
    s += '<p class="eyebrow">' + esc(eyebrowSampul) + "</p>" + hiasanSampul;
    s += "<h1>" + nb(pgl[0], pgl[1]) + "</h1>";
    s += '<p class="cover-date">' + esc(tanggalPertama.toUpperCase()) + "</p>";
    s += '<p class="cover-to">Kepada Yth. Bapak/Ibu/Saudara/i</p><p class="guest-name" id="guestName">' + tamuHtml + "</p>";
    s += '<button class="button button-light" id="openInvitation">Buka Undangan <span>↗</span></button>';
    s += '<p class="cover-note">Mohon maaf apabila ada kesalahan penulisan nama/gelar.</p>';
  } else {
    s += hiasanSampul + '<p class="eyebrow">' + esc(eyebrowSampul) + "</p>";
    s += "<h1>" + esc(pgl[0]) + " <i>&amp;</i><br>" + esc(pgl[1]) + "</h1>";
    s += '<p class="date">' + esc(tanggalPertama.toUpperCase().replace(",", " ·")) + '</p><div class="line"></div>';
    s += '<p class="to">Kepada Yth.</p><p class="guest" id="guestName">' + tamuHtml + "</p>";
    s += '<button id="openInvitation">BUKA UNDANGAN <span>↗</span></button><p class="note">Mohon maaf apabila ada kesalahan penulisan nama/gelar.</p>';
  }
  $("#cover .cover-inner").innerHTML = s;

  // ---------- Isi ----------
  var h = "";
  var navTujuan = wa ? "#rsvp" : "#event";
  var navTeks = wa ? "Konfirmasi Kehadiran" : "Waktu & Tempat";
  h += varianA ? '<nav class="topbar"><a href="#home" class="brand">' + esc(inisial[0]) + "<span>&amp;</span>" + esc(inisial[1]) + '</a><a href="' + navTujuan + '" class="nav-cta">' + navTeks + "</a></nav>"
    : '<nav><a class="monogram" href="#home">' + esc(inisial[0]) + "<span>&amp;</span>" + esc(inisial[1]) + '</a><a href="' + navTujuan + '">' + navTeks.toUpperCase() + "</a></nav>";

  // Pembuka
  var tempatKota = pertama && pertama.alamat ? pertama.alamat.split(",").pop().trim() : "";
  if (varianA) {
    h += '<section class="hero section" id="home"><p class="eyebrow">' + esc(eyebrowPembuka) + '</p><p class="muted">' + esc(tema.pembuka) + "</p>";
    h += "<h1>" + judulBesar + '</h1><div class="hero-names">' + nb(pgl[0], pgl[1]) + '</div><p class="muted">' + esc(tanggalPertama) + '</p><div class="hero-rule"></div>';
    if (kutipan) h += '<p class="intro">“' + esc(kutipan.teks) + '”</p><p class="muted small">' + esc(kutipan.sumber || "") + "</p>";
    h += '<a class="scroll-link" href="#couple">JELAJAHI UNDANGAN ↓</a></section>';
  } else {
    h += '<section class="hero section" id="home"><p class="eyebrow">' + esc(eyebrowPembuka) + "</p><h2>" + judulBesar + "</h2>";
    h += '<p class="names">' + nb(pgl[0], pgl[1]) + '</p><p class="muted">' + esc(tanggalPertama + (tempatKota ? " · " + tempatKota : "")) + '</p><div class="line"></div>';
    if (kutipan) h += '<p class="quote">“' + esc(kutipan.teks) + '”</p><small>' + esc(kutipan.sumber || "") + "</small>";
    h += "</section>";
  }

  // Mempelai
  function potret(x, i) {
    var f = aman(x.foto), kelas = varianA ? "portrait portrait-" + (i ? "two" : "one") : "portrait" + (i ? " second" : "");
    return '<div class="' + kelas + '"' + (f ? ' style="overflow:hidden;padding:0"' : "") + ">" +
      (f ? '<img src="' + esc(f) + '" alt="Foto ' + esc(x.nama || "") + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">' : esc(inisial[i])) + "</div>";
  }
  var ket = function (x) { return esc(x.keterangan || "").replace(/ dari /i, " dari<br>"); };
  h += '<section class="section couple" id="couple"><p class="eyebrow">' + esc(tema.salam.toUpperCase()) + "</p><h2>Dengan penuh rasa syukur,<br>kami mengundang Anda</h2>";
  h += '<p class="muted' + (varianA ? " section-copy" : "") + '">' + esc(d.pembuka || "Untuk hadir dan memberikan doa restu pada acara pernikahan kami.") + "</p>";
  h += varianA ? '<div class="couple-grid">' : '<div class="people">';
  m.forEach(function (x, i) {
    if (i) h += varianA ? '<div class="ampersand">&amp;</div>' : '<b class="amp">&amp;</b>';
    h += (varianA ? '<article class="person">' : "<article>") + potret(x, i) + "<h3>" + esc(x.nama || pgl[i]) + "</h3><p>" + ket(x) + "</p></article>";
  });
  h += "</div></section>";

  // Acara
  h += '<section class="section events" id="event"><p class="eyebrow">SAVE THE DATE</p><h2>Rangkaian Acara</h2>';
  h += '<div class="countdown" id="countdown">' + ["days:Hari", "hours:Jam", "minutes:Menit", "seconds:Detik"].map(function (p) {
    var a = p.split(":"); return varianA ? '<div><strong id="' + a[0] + '">00</strong><span>' + a[1] + "</span></div>" : '<div><b id="' + a[0] + '">00</b><small>' + a[1] + "</small></div>";
  }).join("") + "</div>";
  h += '<div class="event-grid"' + (acara.length === 1 ? ' style="grid-template-columns:1fr;max-width:420px"' : "") + ">";
  acara.forEach(function (a, i) {
    var ikon = i % 2 ? "✳" : "◇", peta = aman(a.peta);
    var waktu = jam(a.mulai) + (a.selesai ? " – " + jam(a.selesai) : " – selesai") + " " + zona;
    h += varianA ? '<article class="event-card"><span class="event-icon">' + ikon + "</span>" : "<article><span>" + ikon + "</span>";
    h += '<p class="eyebrow">' + esc((a.nama || "").toUpperCase()) + "</p><h3>" + esc(tgl(a.mulai)) + "</h3><p>" + esc(waktu) + '</p><p class="muted">' + esc(a.tempat || "") + "<br>" + esc(a.alamat || "") + "</p>";
    if (peta) h += "<a" + (varianA ? ' class="text-link"' : "") + ' href="' + esc(peta) + '" target="_blank" rel="noopener noreferrer">' + (varianA ? "Lihat Lokasi ↗" : "LIHAT LOKASI ↗") + "</a>";
    h += "</article>";
  });
  h += "</div>";
  var kal = pertama ? gcal(pertama, judul) : "";
  if (kal) h += "<a" + (varianA ? ' class="button button-dark"' : ' class="calendar"') + ' href="' + esc(kal) + '" target="_blank" rel="noopener noreferrer">' + (varianA ? "＋ Simpan ke Kalender" : "＋ SIMPAN KE KALENDER") + "</a>";
  h += "</section>";

  // Galeri
  if (galeri.length) {
    h += '<section class="section gallery" id="gallery"><p class="eyebrow">OUR MOMENTS</p><h2>Galeri Bahagia</h2>';
    h += varianA ? '<div class="gallery-grid">' : '<div class="photos">';
    galeri.forEach(function (g, i) {
      var url = "url(&quot;" + esc(g).replace(/\(/g, "%28").replace(/\)/g, "%29") + "&quot;)";
      h += varianA ? '<div class="gallery-photo" style="background-image:linear-gradient(0deg,#0005,transparent),' + url + '"><span>' + String(i + 1).padStart(2, "0") + "</span></div>"
        : '<div class="photo" style="background-image:' + url + '"></div>';
    });
    h += "</div></section>";
  }

  // Konfirmasi lewat WhatsApp
  if (wa) {
    h += '<section class="section rsvp" id="rsvp"><p class="eyebrow">KINDLY RESPOND</p><h2>Konfirmasi Kehadiran</h2><p class="muted' + (varianA ? " section-copy" : "") + '">Bantu kami mempersiapkan acara dengan mengisi formulir berikut.</p>';
    h += '<form id="rsvpForm"' + (varianA ? ' class="rsvp-form"' : "") + '><label>Nama lengkap<input name="name" required maxlength="60" placeholder="Nama Anda" value="' + esc(tamu) + '"></label>';
    h += '<label>Jumlah tamu<select name="guests"><option value="1">1 orang</option><option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option></select></label>';
    h += '<label>Konfirmasi kehadiran<select name="attendance"><option value="Hadir">Ya, saya akan hadir</option><option value="Tidak hadir">Maaf, belum bisa hadir</option></select></label>';
    h += '<label>Ucapan &amp; doa<textarea name="message" rows="3" maxlength="500" placeholder="Tuliskan doa terbaik Anda..."></textarea></label>';
    h += '<button' + (varianA ? ' class="button button-dark"' : "") + ' type="submit">' + (varianA ? "Kirim Konfirmasi ↗" : "KIRIM KONFIRMASI ↗") + "</button>";
    h += (varianA ? '<p class="form-note">' : '<small class="muted">') + "Konfirmasi dikirim melalui WhatsApp." + (varianA ? "</p>" : "</small>") + "</form></section>";
  }

  // Tanda kasih
  if (amplop.length) {
    h += '<section class="section gift" id="gift"><p class="eyebrow">WEDDING GIFT</p><h2>Tanda Kasih</h2><p class="muted' + (varianA ? " section-copy" : "") + '">Doa restu Anda merupakan hadiah terindah bagi kami. Namun jika ingin berbagi tanda kasih, dapat melalui:</p>';
    amplop.forEach(function (a, i) {
      var nomor = esc(a.nomor);
      h += varianA ? '<div class="bank-card"><div class="bank-top"><strong>' + esc((a.bank || "").toUpperCase()) + '</strong><span>✳</span></div><p class="account-name">' + esc((a.atas_nama || "").toUpperCase()) +
          '</p><div class="account-number">' + nomor + '</div><button class="copy-button salin" type="button" data-nomor="' + nomor + '">Salin Nomor Rekening</button></div>'
        : '<div class="bank"' + (i ? ' style="margin-top:14px"' : "") + "><b>" + esc((a.bank || "").toUpperCase()) + "</b><p>" + esc((a.atas_nama || "").toUpperCase()) + "</p><strong>" + nomor +
          '</strong><button class="salin" type="button" data-nomor="' + nomor + '">SALIN NOMOR REKENING</button></div>';
    });
    if (d.alamat_kado) h += '<p class="small muted" style="margin-top:18px">Alamat pengiriman kado: ' + esc(d.alamat_kado) + "</p>";
    h += "</section>";
  }

  // Penutup
  var penutup = d.penutup || "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.";
  if (varianA) {
    h += '<section class="closing section"><div class="closing-mark">' + esc(inisial[0]) + " <span>&amp;</span> " + esc(inisial[1]) + "</div><h2>Terima kasih atas doa<br>dan restu yang diberikan.</h2>";
    h += '<p class="muted">' + esc(penutup) + '</p><p class="closing-names">' + esc(pgl[0]) + " &amp; " + esc(pgl[1]) + "</p></section>";
    h += "<footer>Made with love · " + esc(pgl[0]) + " &amp; " + esc(pgl[1]) + (tahun ? " · " + esc(tahun) : "") + "</footer>";
  } else {
    h += '<section class="section closing"><div class="monogram big">' + esc(inisial[0]) + "<span>&amp;</span>" + esc(inisial[1]) + "</div><h2>Terima kasih atas doa<br>dan restu yang diberikan.</h2>";
    h += '<p class="muted" style="max-width:460px;margin:0 auto 20px">' + esc(penutup) + '</p><p class="names">' + esc(pgl[0]) + " &amp; " + esc(pgl[1]) + "</p></section>";
    h += "<footer>MADE WITH LOVE · " + esc((pgl[0] + " & " + pgl[1]).toUpperCase()) + (tahun ? " · " + esc(tahun) : "") + "</footer>";
  }
  $("#invitation").innerHTML = h;

  // ---------- Perilaku ----------
  var musik = aman(d.musik), audio = null, tombolMusik = null;
  if (musik) {
    audio = new Audio(musik); audio.loop = true;
    tombolMusik = document.createElement("button");
    tombolMusik.type = "button"; tombolMusik.setAttribute("aria-label", "Putar atau jeda musik");
    tombolMusik.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:50;width:46px;height:46px;border-radius:50%;border:1px solid #fff6;background:rgba(20,16,12,.75);color:#fff;font-size:18px;cursor:pointer;display:none;padding:0;letter-spacing:0";
    tombolMusik.textContent = "♪";
    tombolMusik.addEventListener("click", function () { if (audio.paused) { audio.play(); tombolMusik.style.opacity = "1"; } else { audio.pause(); tombolMusik.style.opacity = ".55"; } });
    document.body.appendChild(tombolMusik);
  }
  $("#openInvitation").addEventListener("click", function () {
    $("#cover").classList.add("hidden");
    $("#invitation").classList.remove("hidden");
    document.body.style.overflow = "auto";
    window.scrollTo(0, 0);
    if (audio) { tombolMusik.style.display = "block"; audio.play().catch(function () { tombolMusik.style.opacity = ".55"; }); }
  });
  if (U.buka) $("#openInvitation").click();

  var target = pertama ? new Date(pertama.mulai).getTime() : 0;
  function hitung() {
    var n = Math.max(0, target - Date.now());
    var v = { days: Math.floor(n / 864e5), hours: Math.floor(n / 36e5) % 24, minutes: Math.floor(n / 6e4) % 60, seconds: Math.floor(n / 1e3) % 60 };
    Object.keys(v).forEach(function (k) { var el = document.getElementById(k); if (el) el.textContent = String(v[k]).padStart(2, "0"); });
  }
  if (target) { hitung(); setInterval(hitung, 1000); } else { var cd = $("#countdown"); if (cd) cd.style.display = "none"; }

  var form = $("#rsvpForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(form);
    var pesan = ["Konfirmasi Undangan " + judul, "Nama: " + f.get("name"), "Jumlah tamu: " + f.get("guests"), "Kehadiran: " + f.get("attendance"), "Ucapan: " + (f.get("message") || "-")].join("\n");
    window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(pesan), "_blank", "noopener");
  });
  document.querySelectorAll(".salin").forEach(function (b) {
    b.addEventListener("click", function () {
      var nomor = b.getAttribute("data-nomor").replace(/\s/g, ""), asli = b.textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(nomor) : Promise.reject()).then(function () { b.textContent = varianA ? "Berhasil disalin ✓" : "BERHASIL DISALIN ✓"; },
        function () { b.textContent = nomor; });
      setTimeout(function () { b.textContent = asli; }, 2500);
    });
  });
})();
