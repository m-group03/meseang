// Unggah & hapus foto undangan untuk editor /edit-undangan/.
// verify_jwt dimatikan karena fungsi ini memeriksa sendiri kode edit undangan (hash SHA-256 di tabel undangan).
import { createClient } from "npm:@supabase/supabase-js@2";

const BUCKET = "undangan-foto";
const MAKS_BYTE = 3 * 1024 * 1024;
const MAKS_FOTO = 40;
const ASAL = [/^https:\/\/olpivandrey\.vercel\.app$/, /^https:\/\/produk-digital\.vercel\.app$/, /^https:\/\/[a-z0-9-]+-m-group03s?-projects\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/, /^http:\/\/127\.0\.0\.1(:\d+)?$/];

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

function cors(origin: string | null) {
  const ok = origin && ASAL.some((r) => r.test(origin));
  return {
    "Access-Control-Allow-Origin": ok ? origin! : "https://olpivandrey.vercel.app",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Vary": "Origin",
  };
}

async function hashKode(kode: string) {
  const bersih = kode.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(bersih));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function jenisGambar(b: Uint8Array): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "png";
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "webp";
  return null;
}
const MIME: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

Deno.serve(async (req) => {
  const h = { ...cors(req.headers.get("origin")), "Content-Type": "application/json" };
  const balas = (status: number, isi: unknown) => new Response(JSON.stringify(isi), { status, headers: h });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  if (req.method !== "POST") return balas(405, { error: "Metode tidak didukung" });

  try {
    const form = await req.formData();
    const kode = String(form.get("kode") ?? "");
    if (!kode || kode.length > 40) return balas(401, { error: "Kode tidak dikenali" });
    const { data: u, error: e1 } = await sb.from("undangan").select("slug").eq("kode_hash", await hashKode(kode)).maybeSingle();
    if (e1) return balas(500, { error: "Server sedang bermasalah" });
    if (!u) return balas(401, { error: "Kode tidak dikenali" });
    const slug = u.slug as string;

    // Hapus foto: hanya di folder undangan ini
    const hapus = form.get("hapus");
    if (hapus) {
      const path = String(hapus);
      if (!new RegExp(`^${slug}/[a-f0-9-]{36}\\.(jpg|png|webp)$`).test(path)) return balas(400, { error: "Foto tidak sah" });
      await sb.storage.from(BUCKET).remove([path]);
      return balas(200, { ok: true });
    }

    const file = form.get("foto");
    if (!(file instanceof File)) return balas(400, { error: "Tidak ada foto" });
    if (file.size > MAKS_BYTE) return balas(413, { error: "Foto terlalu besar (maks. 3 MB)" });
    const isi = new Uint8Array(await file.arrayBuffer());
    const ext = jenisGambar(isi);
    if (!ext) return balas(415, { error: "Hanya foto JPG, PNG, atau WebP" });

    const { data: ada } = await sb.storage.from(BUCKET).list(slug, { limit: MAKS_FOTO + 1 });
    if ((ada?.length ?? 0) >= MAKS_FOTO) return balas(429, { error: `Batas ${MAKS_FOTO} foto per undangan tercapai. Hapus foto yang tidak dipakai.` });

    const path = `${slug}/${crypto.randomUUID()}.${ext}`;
    const { error: e2 } = await sb.storage.from(BUCKET).upload(path, isi, { contentType: MIME[ext], cacheControl: "31536000", upsert: false });
    if (e2) return balas(500, { error: "Foto gagal disimpan" });
    const { data: pub } = sb.storage.from(BUCKET).getPublicUrl(path);
    return balas(200, { url: pub.publicUrl, path });
  } catch (_e) {
    return balas(400, { error: "Permintaan tidak sah" });
  }
});

