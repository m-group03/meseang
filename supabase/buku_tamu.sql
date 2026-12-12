-- Skema buku tamu undangan (Supabase proyek "Meseang", wqulchqfsdgltdvrowlh).
-- Sudah diterapkan; disimpan di sini sebagai catatan.

create table public.undangan (
  slug text primary key check (slug ~ '^[a-z0-9-]{3,80}$'),
  aktif boolean not null default true,
  dibuat timestamptz not null default now()
);

create table public.ucapan_undangan (
  id bigint generated always as identity primary key,
  slug text not null references public.undangan(slug) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 60),
  hadir boolean,
  jumlah smallint not null default 1 check (jumlah between 0 and 10),
  ucapan text not null default '' check (char_length(ucapan) <= 500),
  dibuat timestamptz not null default now()
);
create index ucapan_undangan_slug_dibuat on public.ucapan_undangan (slug, dibuat desc);
create index ucapan_undangan_dibuat on public.ucapan_undangan (dibuat);

alter table public.undangan enable row level security;
alter table public.ucapan_undangan enable row level security;
revoke all on public.undangan, public.ucapan_undangan from anon, authenticated;

-- ambil_buku_tamu(p_slug, p_batas): {hadir, tidak_hadir, jumlah_ucapan, ucapan[]}
-- kirim_ucapan(p_slug, p_nama, p_hadir, p_jumlah, p_ucapan): simpan lalu kembalikan ambil_buku_tamu.
--   Slug baru terdaftar otomatis; batas: nama sama 3/10 menit, per undangan 300/jam, total 3000/jam.
-- Keduanya SECURITY DEFINER dengan search_path '' dan hanya fungsi ini yang di-grant ke anon.
-- (Isi lengkap fungsi: lihat pg_get_functiondef di database.)
