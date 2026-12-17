-- Editor undangan: pelanggan mengisi sendiri undangannya memakai kode edit.
-- Supabase proyek "Meseang" (wqulchqfsdgltdvrowlh). Disimpan di sini sebagai catatan.
--
-- Alur:
--   1. Setelah pelanggan membayar, Olpivandrey menjalankan di SQL Editor Supabase:
--        select public.buat_undangan('andi-sari');
--      Hasilnya kode edit (mis. 7KQM-2XPA-H9TD) dan tautan editor untuk dikirim ke pelanggan.
--   2. Pelanggan membuka /edit-undangan/, memasukkan kode, mengisi undangan, lalu menyimpan.
--   3. Undangan tampil di /undangan/<slug>.
--
-- Kode edit hanya disimpan sebagai hash SHA-256. Kode 12 huruf/angka (60 bit) tidak bisa ditebak.

alter table public.undangan
  add column if not exists desain text,
  add column if not exists data jsonb,
  add column if not exists kode_hash text unique,
  add column if not exists diubah timestamptz;

alter table public.undangan
  add constraint undangan_desain_sah check (desain is null or desain in (
    'lengkung','penuh','editorial','krem-lembut','elegan-klasik','modern-minimalis',
    'bunga-romantis','islami-mewah','tradisional-nusantara','mewah-gelap')),
  add constraint undangan_data_objek check (data is null or jsonb_typeof(data) = 'object'),
  add constraint undangan_data_ukuran check (data is null or octet_length(data::text) <= 60000);

-- Hash kode: abaikan spasi/tanda hubung dan huruf kecil
create or replace function public._hash_kode_undangan(p_kode text)
returns text language sql immutable set search_path = '' as $$
  select encode(extensions.digest(upper(regexp_replace(coalesce(p_kode, ''), '[^A-Za-z0-9]', '', 'g')), 'sha256'), 'hex')
$$;

-- Publik: isi undangan untuk ditampilkan ke tamu
create or replace function public.ambil_undangan(p_slug text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('desain', u.desain, 'data', u.data)
  from public.undangan u
  where u.slug = p_slug and u.aktif and u.data is not null
$$;

-- Editor: masuk dengan kode
create or replace function public.editor_masuk(p_kode text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare r public.undangan;
begin
  if char_length(coalesce(p_kode, '')) > 40 then raise exception 'Kode tidak dikenali' using errcode = 'P0001'; end if;
  select * into r from public.undangan where kode_hash = public._hash_kode_undangan(p_kode);
  if not found then raise exception 'Kode tidak dikenali' using errcode = 'P0001'; end if;
  return jsonb_build_object('slug', r.slug, 'desain', r.desain, 'data', r.data, 'aktif', r.aktif, 'diubah', r.diubah);
end $$;

-- Editor: simpan
create or replace function public.editor_simpan(p_kode text, p_desain text, p_data jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_slug text;
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' then raise exception 'Data tidak sah' using errcode = 'P0001'; end if;
  if octet_length(p_data::text) > 60000 then raise exception 'Isi undangan terlalu panjang' using errcode = 'P0001'; end if;
  update public.undangan set desain = p_desain, data = p_data, diubah = now()
  where kode_hash = public._hash_kode_undangan(p_kode)
  returning slug into v_slug;
  if v_slug is null then raise exception 'Kode tidak dikenali' using errcode = 'P0001'; end if;
  return jsonb_build_object('slug', v_slug, 'diubah', now());
end $$;

-- Admin (hanya dari SQL Editor / service role): buat undangan baru atau ganti kodenya
create or replace function public.buat_undangan(p_slug text)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare
  abjad constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  b bytea := extensions.gen_random_bytes(12);
  k text := '';
begin
  if p_slug !~ '^[a-z0-9-]{3,80}$' then raise exception 'Slug hanya huruf kecil, angka, dan tanda hubung (3-80 karakter)'; end if;
  for i in 0..11 loop k := k || substr(abjad, (get_byte(b, i) % 32) + 1, 1); end loop;
  insert into public.undangan (slug, kode_hash) values (p_slug, public._hash_kode_undangan(k))
  on conflict (slug) do update set kode_hash = excluded.kode_hash;
  return 'Kode edit: ' || substr(k, 1, 4) || '-' || substr(k, 5, 4) || '-' || substr(k, 9, 4)
    || '  |  Editor: https://olpivandrey.vercel.app/edit-undangan/'
    || '  |  Undangan: https://olpivandrey.vercel.app/undangan/' || p_slug;
end $$;

revoke all on function public._hash_kode_undangan(text), public.ambil_undangan(text), public.editor_masuk(text),
  public.editor_simpan(text, text, jsonb), public.buat_undangan(text) from public, anon, authenticated;
grant execute on function public.ambil_undangan(text), public.editor_masuk(text),
  public.editor_simpan(text, text, jsonb) to anon, authenticated;

-- Foto undangan: bucket publik untuk dibaca; unggah/hapus hanya lewat edge function "unggah-foto-undangan"
-- (memeriksa kode edit, membatasi jenis, ukuran, dan jumlah foto). Tidak ada kebijakan tulis untuk anon.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('undangan-foto', 'undangan-foto', true, 3145728, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;
