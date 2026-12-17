-- Halaman admin undangan (/admin-undangan/): buat kode edit, lihat daftar, ganti kode, aktif/nonaktif.
-- Supabase proyek "Meseang" (wqulchqfsdgltdvrowlh). Disimpan di sini sebagai catatan.
--
-- Atur (atau ganti) sandi admin SEKALI di SQL Editor Supabase, jangan di tempat lain:
--   select public.atur_sandi_admin_undangan('sandi-panjang-pilihan-anda');
-- Sandi disimpan sebagai hash bcrypt. Salah sandi 10x dalam 15 menit = dikunci 15 menit.

create table if not exists public.admin_undangan (
  id smallint primary key default 1 check (id = 1),
  sandi_hash text not null,
  diubah timestamptz not null default now()
);
create table if not exists public.admin_undangan_gagal (
  id bigint generated always as identity primary key,
  waktu timestamptz not null default now()
);
create index if not exists admin_undangan_gagal_waktu on public.admin_undangan_gagal (waktu);
alter table public.admin_undangan enable row level security;
alter table public.admin_undangan_gagal enable row level security;
revoke all on public.admin_undangan, public.admin_undangan_gagal from anon, authenticated;

create or replace function public.atur_sandi_admin_undangan(p_sandi text)
returns text language plpgsql volatile security definer set search_path = '' as $$
begin
  if char_length(coalesce(p_sandi, '')) < 10 then raise exception 'Sandi minimal 10 karakter'; end if;
  insert into public.admin_undangan (id, sandi_hash) values (1, extensions.crypt(p_sandi, extensions.gen_salt('bf', 10)))
  on conflict (id) do update set sandi_hash = excluded.sandi_hash, diubah = now();
  delete from public.admin_undangan_gagal;
  return 'Sandi admin undangan sudah diatur.';
end $$;

-- Hasil: null bila sandi benar, atau pesan galat. Tidak memakai raise agar catatan gagal tetap tersimpan.
create or replace function public._cek_admin_undangan(p_sandi text)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare h text;
begin
  delete from public.admin_undangan_gagal where waktu < now() - interval '1 day';
  if (select count(*) from public.admin_undangan_gagal where waktu > now() - interval '15 minutes') >= 10 then
    return 'Terlalu banyak percobaan. Tunggu 15 menit.';
  end if;
  select sandi_hash into h from public.admin_undangan where id = 1;
  if h is null then return 'Sandi admin belum diatur.'; end if;
  if char_length(coalesce(p_sandi, '')) between 1 and 200 and extensions.crypt(p_sandi, h) = h then return null; end if;
  insert into public.admin_undangan_gagal default values;
  return 'Sandi salah.';
end $$;

create or replace function public._kode_undangan_baru()
returns text language plpgsql volatile set search_path = '' as $$
declare
  abjad constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  b bytea := extensions.gen_random_bytes(12);
  k text := '';
begin
  for i in 0..11 loop k := k || substr(abjad, (get_byte(b, i) % 32) + 1, 1); end loop;
  return substr(k, 1, 4) || '-' || substr(k, 5, 4) || '-' || substr(k, 9, 4);
end $$;

create or replace function public.admin_undangan_masuk(p_sandi text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare g text := public._cek_admin_undangan(p_sandi);
begin
  if g is not null then return jsonb_build_object('error', g); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.admin_undangan_daftar(p_sandi text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare g text := public._cek_admin_undangan(p_sandi);
begin
  if g is not null then return jsonb_build_object('error', g); end if;
  return jsonb_build_object('undangan', coalesce((
    select jsonb_agg(jsonb_build_object(
      'slug', u.slug, 'aktif', u.aktif, 'desain', u.desain, 'judul', u.data ->> 'judul',
      'terisi', u.data is not null, 'punya_kode', u.kode_hash is not null,
      'dibuat', u.dibuat, 'diubah', u.diubah,
      'ucapan', (select count(*) from public.ucapan_undangan c where c.slug = u.slug),
      'hadir', (select coalesce(sum(c.jumlah), 0) from public.ucapan_undangan c where c.slug = u.slug and c.hadir)
    ) order by coalesce(u.diubah, u.dibuat) desc)
    from public.undangan u), '[]'::jsonb));
end $$;

-- p_ganti = false: buat baru (gagal bila slug sudah punya kode). p_ganti = true: ganti kode undangan yang ada.
create or replace function public.admin_undangan_kode(p_sandi text, p_slug text, p_ganti boolean)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare g text := public._cek_admin_undangan(p_sandi); k text; ada public.undangan;
begin
  if g is not null then return jsonb_build_object('error', g); end if;
  if coalesce(p_slug, '') !~ '^[a-z0-9-]{3,80}$' then return jsonb_build_object('error', 'Alamat hanya boleh huruf kecil, angka, dan tanda hubung (3-80 karakter).'); end if;
  select * into ada from public.undangan where slug = p_slug;
  if not p_ganti and found and ada.kode_hash is not null then
    return jsonb_build_object('error', 'Alamat ini sudah dipakai. Pilih alamat lain, atau ganti kode undangan tersebut dari daftar.');
  end if;
  if p_ganti and not found then return jsonb_build_object('error', 'Undangan tidak ditemukan.'); end if;
  k := public._kode_undangan_baru();
  insert into public.undangan (slug, kode_hash) values (p_slug, public._hash_kode_undangan(k))
  on conflict (slug) do update set kode_hash = excluded.kode_hash;
  return jsonb_build_object('slug', p_slug, 'kode', k);
end $$;

create or replace function public.admin_undangan_aktif(p_sandi text, p_slug text, p_aktif boolean)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare g text := public._cek_admin_undangan(p_sandi);
begin
  if g is not null then return jsonb_build_object('error', g); end if;
  update public.undangan set aktif = coalesce(p_aktif, true) where slug = p_slug;
  if not found then return jsonb_build_object('error', 'Undangan tidak ditemukan.'); end if;
  return jsonb_build_object('slug', p_slug, 'aktif', coalesce(p_aktif, true));
end $$;

-- buat_undangan (SQL Editor) memakai pembuat kode yang sama
create or replace function public.buat_undangan(p_slug text)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare k text;
begin
  if p_slug !~ '^[a-z0-9-]{3,80}$' then raise exception 'Slug hanya huruf kecil, angka, dan tanda hubung (3-80 karakter)'; end if;
  k := public._kode_undangan_baru();
  insert into public.undangan (slug, kode_hash) values (p_slug, public._hash_kode_undangan(k))
  on conflict (slug) do update set kode_hash = excluded.kode_hash;
  return 'Kode edit: ' || k || '  |  Editor: https://olpivandrey.vercel.app/edit-undangan/'
    || '  |  Undangan: https://olpivandrey.vercel.app/undangan/' || p_slug;
end $$;

revoke all on function public.atur_sandi_admin_undangan(text), public._cek_admin_undangan(text), public._kode_undangan_baru(),
  public.admin_undangan_masuk(text), public.admin_undangan_daftar(text), public.admin_undangan_kode(text, text, boolean),
  public.admin_undangan_aktif(text, text, boolean), public.buat_undangan(text) from public, anon, authenticated;
grant execute on function public.admin_undangan_masuk(text), public.admin_undangan_daftar(text),
  public.admin_undangan_kode(text, text, boolean), public.admin_undangan_aktif(text, text, boolean) to anon, authenticated;
