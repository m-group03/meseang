// Unggah lagu untuk Studio Undangan (/buat-undangan/).
// verify_jwt dimatikan karena fungsi ini memeriksa sendiri kode edit undangan (hash SHA-256 di tabel undangan).
import { createClient } from "npm:@supabase/supabase-js@2";

const BUCKET = "undangan-musik";
const MAKS_BYTE = 8 * 1024 * 1024;
const ASAL = [/^https:\/\/olpivandrey\.vercel\.app$/];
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
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(kode.replace(/[^A-Za-z0-9]/g, "").toUpperCase()));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
// Jenis dilihat dari isi berkas, bukan dari namanya
function jenisLagu(b: Uint8Array): [string, string] | null {
  const t = (i: number, n: number) => String.fromCharCode(...b.slice(i, i + n));
  if (t(0, 3) === "ID3" || (b[0] === 0xff && (b[1] & 0xe6) === 0xe2)) return ["mp3", "audio/mpeg"];
  if (t(4, 4) === "ftyp") return ["m4a", "audio/mp4"];
  if (t(0, 4) === "OggS") return ["ogg", "audio/ogg"];
  if (t(0, 4) === "RIFF" && t(8, 4) === "WAVE") return ["wav", "audio/wav"];
  return null;
}

Deno.serve(async (req) => {
  const h = { ...cors(req.headers.get("origin")), "Content-Type": "application/json" };
  const balas = (status: number, isi: unknown) => new Response(JSON.stringify(isi), { status, headers: h });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  if (req.method !== "POST") return balas(405, { error: "Metode tidak didukung" });
  try {
    const form = await req.formData();
    const kode = String(form.get("kode") ?? "");
    if (!kode || kode.length > 40) return balas(401, { error: "Kode tidak dikenali" });
    const { data: u, error: e1 } = await sb.from("undangan").select("slug, data").eq("kode_hash", await hashKode(kode)).maybeSingle();
    if (e1) return balas(500, { error: "Server sedang bermasalah" });
    if (!u) return balas(401, { error: "Kode tidak dikenali" });

    const file = form.get("lagu");
    if (!(file instanceof File)) return balas(400, { error: "Tidak ada lagu" });
    if (file.size > MAKS_BYTE) return balas(413, { error: "Lagu terlalu besar (maks. 8 MB)" });
    const isi = new Uint8Array(await file.arrayBuffer());
    const jenis = jenisLagu(isi);
    if (!jenis) return balas(415, { error: "Hanya lagu MP3, M4A, OGG, atau WAV" });

    // Lagu lama yang tidak lagi dipakai undangan tersimpan dibuang, jadi paling banyak dua lagu per undangan
    const dipakai = String(u.data?.musik?.src ?? "");
    const { data: ada } = await sb.storage.from(BUCKET).list(u.slug, { limit: 20 });
    const buang = (ada ?? []).filter((f) => !dipakai.endsWith("/" + f.name)).map((f) => `${u.slug}/${f.name}`);
    if (buang.length) await sb.storage.from(BUCKET).remove(buang);

    const path = `${u.slug}/${crypto.randomUUID()}.${jenis[0]}`;
    const { error: e2 } = await sb.storage.from(BUCKET).upload(path, isi, { contentType: jenis[1], cacheControl: "31536000", upsert: false });
    if (e2) return balas(500, { error: "Lagu gagal disimpan" });
    return balas(200, { url: sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl });
  } catch (_e) {
    return balas(400, { error: "Permintaan tidak sah" });
  }
});
