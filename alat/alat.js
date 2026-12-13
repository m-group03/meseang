// Fungsi bersama untuk alat-alat kecil Olpivandrey
window.Alat = (function () {
  var rp = new Intl.NumberFormat("id-ID");
  function rupiah(n) { return "Rp" + rp.format(Math.round(n || 0)); }
  function angka(teks) { return Number(String(teks || "").replace(/[^\d]/g, "")) || 0; }
  function simpan(kunci, nilai) { try { localStorage.setItem(kunci, JSON.stringify(nilai)); return true; } catch (e) { return false; } }
  function ambil(kunci, bawaan) { try { var v = localStorage.getItem(kunci); return v ? JSON.parse(v) : bawaan; } catch (e) { return bawaan; } }
  var waktuToast;
  function toast(teks) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = teks; t.classList.add("tampil");
    clearTimeout(waktuToast); waktuToast = setTimeout(function () { t.classList.remove("tampil"); }, 2200);
  }
  function salin(teks, pesan) {
    var jadi = function () { toast(pesan || "Tersalin"); };
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(teks).then(jadi, cadangan);
    cadangan();
    function cadangan() {
      var ta = document.createElement("textarea"); ta.value = teks; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); jadi(); } catch (e) { toast("Gagal menyalin"); } ta.remove();
    }
  }
  function unduh(namaFile, isi, jenis) {
    var blob = isi instanceof Blob ? isi : new Blob([isi], { type: jenis || "text/plain" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = namaFile;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  // Acak adil memakai crypto.getRandomValues (lebih acak daripada Math.random)
  function acakIndeks(n) { var b = new Uint32Array(1), batas = Math.floor(4294967296 / n) * n, x; do { crypto.getRandomValues(b); x = b[0]; } while (x >= batas); return x % n; }
  function kocok(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = acakIndeks(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function tanggalKunci(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  // Kolom isian rupiah: tampil "25.000" saat diketik
  function isianRupiah(el) {
    el.addEventListener("input", function () {
      var n = angka(el.value); el.value = n ? rp.format(n) : "";
    });
  }
  return { rupiah: rupiah, angka: angka, simpan: simpan, ambil: ambil, toast: toast, salin: salin, unduh: unduh, acakIndeks: acakIndeks, kocok: kocok, tanggalKunci: tanggalKunci, isianRupiah: isianRupiah, format: function (n) { return rp.format(Math.round(n || 0)); } };
})();
