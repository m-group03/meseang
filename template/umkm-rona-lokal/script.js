const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Demo di olpivandrey.vercel.app: pesan WhatsApp diarahkan ke Olpivandrey.
// Saat dipakai pelanggan, GANTI dengan nomor WhatsApp bisnis mereka (format internasional tanpa +).
const WHATSAPP_NUMBER = '6281246473002';
const contactLink = document.getElementById('whatsapp-link');
contactLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo Olpivandrey, saya melihat contoh template Website UMKM Rona Lokal. Saya ingin bertanya.')}`;
document.querySelectorAll('[data-product]').forEach(link => {
  link.addEventListener('click', () => {
    contactLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo Olpivandrey, saya melihat contoh template Website UMKM Rona Lokal (bagian ' + link.dataset.product + ') dan ingin bertanya.')}`;
  });
});
