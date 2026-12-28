const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

// Subtle pointer tilt on desktop; disabled for touch and reduced-motion users.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

// Soft hero parallax on desktop.
const heroArt = document.querySelector('.hero2-visual');
if (heroArt && !reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelector('.hero2')?.addEventListener('pointermove', event => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    heroArt.style.transform = `translate(${x * 7}px, ${y * 5}px)`;
  });
  document.querySelector('.hero2')?.addEventListener('pointerleave', () => heroArt.style.transform = '');
}

// Katalog produk: dibaca dari produk.js (window.PRODUK & window.KATEGORI),
// jadi produk baru otomatis muncul di sini tanpa mengubah file ini.
{
  const WA = window.WA_MESEANG || '6281246473002';
  const wa = teks => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(teks);
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kategori = (window.KATEGORI || []).filter(k => k.siap);
  const namaKat = Object.fromEntries(kategori.map(k => [k.id, k.nama]));
  const produk = (window.PRODUK || []).filter(p => namaKat[p.kategori]);
  const LABEL = { langganan: 'Langganan', undangan: 'Undangan', website: 'Website', aplikasi: 'Aplikasi' };
  const labelDemo = p => p.tombol ? p.tombol : p.kategori === 'aplikasi' ? 'Coba gratis' : p.kategori === 'undangan' ? 'Lihat contoh' : 'Coba demo';
  const strip = document.getElementById('strip');
  const filters = document.getElementById('filters');
  if (strip && filters) {
    filters.innerHTML = '<button type="button" aria-pressed="true" data-k="semua">Semua</button>' +
      kategori.map(k => `<button type="button" aria-pressed="false" data-k="${esc(k.id)}">${esc(LABEL[k.id] || k.nama)}</button>`).join('');
    const kartu = p => {
      const detail = p.halaman || '/produk.html?p=' + encodeURIComponent(p.slug);
      const gambar = Array.isArray(p.gambar) ? p.gambar[0] : p.gambar;
      const aksi = p.demo
        ? `<a class="act-demo" href="${esc(p.demo)}">${labelDemo(p)} <b>↗</b></a>`
        : `<a class="act-demo" href="${esc(detail)}">Lihat detail <b>→</b></a>`;
      return `<article class="mini"><a href="${esc(detail)}" tabindex="-1" aria-hidden="true"><img src="${esc(gambar)}" alt="" loading="lazy"></a><div><small>${esc(namaKat[p.kategori])}</small><b><a href="${esc(detail)}">${esc(p.nama)}</a></b><p>${esc(p.ringkas)}</p><div class="card-actions">${aksi}<a class="act-wa" href="${esc(wa('Halo Olpivandrey, saya tertarik dengan ' + p.nama + '. Boleh minta informasinya?'))}" target="_blank" rel="noopener" aria-label="Pesan ${esc(p.nama)} lewat WhatsApp"><svg class="wa-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg><span class="lbl">Pesan</span></a></div></div></article>`;
    };
    const tampil = k => {
      const daftar = produk.filter(p => k === 'semua' || p.kategori === k);
      strip.innerHTML = daftar.length ? daftar.map(kartu).join('') : '<p class="kosong">Belum ada produk di kategori ini. Tanyakan lewat WhatsApp, saya bantu buatkan.</p>';
      strip.scrollLeft = 0;
    };
    tampil('semua');
    filters.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      tampil(b.dataset.k);
    });
    const geser = arah => { const m = strip.querySelector('.mini'); if (m) strip.scrollBy({ left: arah * (m.offsetWidth + 16), behavior: 'smooth' }); };
    document.getElementById('prev')?.addEventListener('click', () => geser(-1));
    document.getElementById('next')?.addEventListener('click', () => geser(1));
    strip.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); geser(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); geser(-1); }
    });
  }
}

// Menu ikut menyala sesuai bagian yang sedang dilihat.
{
  const links = [...document.querySelectorAll('.main-nav a')];
  const tandai = id => links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  tandai('beranda');
  const pengamat = new IntersectionObserver(entri => entri.forEach(e => { if (e.isIntersecting) tandai(e.target.id); }), { rootMargin: '-40% 0px -55% 0px' });
  ['beranda', 'kategori', 'tentang', 'kontak'].forEach(id => { const el = document.getElementById(id); if (el) pengamat.observe(el); });
}

// Testimoni: panah dan titik.
{
  const list = document.getElementById('t-list');
  const dots = [...document.querySelectorAll('#t-dots i')];
  if (list) {
    const lebar = () => (list.querySelector('.testi-kartu')?.offsetWidth || 300) + 16;
    document.getElementById('t-prev')?.addEventListener('click', () => list.scrollBy({ left: -lebar(), behavior: 'smooth' }));
    document.getElementById('t-next')?.addEventListener('click', () => list.scrollBy({ left: lebar(), behavior: 'smooth' }));
    list.addEventListener('scroll', () => {
      const i = Math.round(list.scrollLeft / lebar());
      dots.forEach((d, n) => d.classList.toggle('on', n === Math.min(i, dots.length - 1)));
    }, { passive: true });
  }
}

// Aksesibilitas: Esc menutup menu HP.
{
  const btn = document.querySelector('.menu-toggle'), menu = document.querySelector('.main-nav');
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu?.classList.contains('open')) { menu.classList.remove('open'); btn?.setAttribute('aria-expanded', 'false'); btn?.focus(); }
  });
}
