// Immagini dei pezzi del Mercato, ritagliate (13/12/2026, Pierluigi sulle immagini di World of Origins: "sono perfette, le
// nostre fanno schifo, rendiamole uguali"). La ricerca di Steam dà solo l'icona piccola (171 px veri), che la vetrina stirava
// a 230 × 384; la descrizione pubblica dell'oggetto (/market/actions?q=QueryDescription) porta anche `icon_url_large`, la
// stessa immagine a 2048 × 2048 su un fondo grigio uniforme. Lo script la scarica, toglie il fondo e salva un WebP
// trasparente in public/media/market/<slug>.webp; l'elenco con le misure è src/lib/data/market-art.json. I crediti
// impressi sulle carte (ILLUS //, KOIN GAMES INC) restano: si toglie solo il fondo. Nessuna immagine viene da altri siti.
// Uso: node scripts/market-art.mjs [--force] [--only <slug>] [--from <cartella con <slug>.webp già scaricati>]
// Legge gli oggetti dal database con la chiave pubblica, salta quelli già fatti con la stessa icona, una richiesta a Steam
// ogni 10 secondi (dal PC: i server di GitHub e Vercel ricevono 429). Da rilanciare quando arrivano oggetti nuovi; finché
// non c'è il ritaglio la pagina usa l'icona piccola di Steam.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { MARKET_SOURCES, STEAM_SEARCH_HEADERS } from "../src/lib/market/market.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const arg = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const force = args.includes("--force");
const only = arg("--only");
const from = arg("--from");
const outDir = path.join(root, "public/media/market");
const listFile = path.join(root, "src/lib/data/market-art.json");
mkdirSync(outDir, { recursive: true });
const art = existsSync(listFile) ? JSON.parse(readFileSync(listFile, "utf8")) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Pausa fra due richieste: il 13/12/2026, a 2,5 secondi, dopo qualche centinaio di richieste Steam ha risposto 429. */
const GAP_MS = 10_000;
/** Altezza massima del ritaglio: la scheda lo mostra fino a 340 px, il doppio sugli schermi fitti. */
const OUT_H = 680;
const OUT_W = 680;
/** Le carte hanno tutte la stessa posa: stesso ritaglio per tutte, così stanno allineate nella griglia (su 2048). */
const CARD_BOX = { left: 162, top: 24, width: 1724, height: 2000 };

/** Toglie il fondo: riempimento dai bordi dei punti vicini al colore degli angoli, un punto di bordo in meno. */
async function cutout(input, card) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const at = (x, y) => (y * w + x) * 3;
  const corners = [at(4, 4), at(w - 5, 4), at(4, h - 5), at(w - 5, h - 5)];
  const bg = [0, 1, 2].map((c) => corners.map((i) => data[i + c]).sort((a, b) => a - b)[1]);
  const uniform = corners.every((i) => [0, 1, 2].every((c) => Math.abs(data[i + c] - bg[c]) <= 8));
  if (!uniform) return null;
  const near = (p) => Math.max(Math.abs(data[p * 3] - bg[0]), Math.abs(data[p * 3 + 1] - bg[1]), Math.abs(data[p * 3 + 2] - bg[2])) <= 10;
  const out = new Uint8Array(w * h); // 1 = fondo
  const stack = new Int32Array(w * h);
  let n = 0;
  const push = (p) => {
    if (!out[p] && near(p)) {
      out[p] = 1;
      stack[n++] = p;
    }
  };
  for (let x = 0; x < w; x++) for (const p of [x, (h - 1) * w + x]) push(p);
  for (let y = 0; y < h; y++) for (const p of [y * w, y * w + w - 1]) push(p);
  while (n) {
    const p = stack[--n];
    const x = p % w;
    if (x > 0) push(p - 1);
    if (x < w - 1) push(p + 1);
    if (p >= w) push(p - w);
    if (p < w * (h - 1)) push(p + w);
  }
  const rgba = Buffer.alloc(w * h * 4);
  let [x0, y0, x1, y1] = [w, h, -1, -1];
  for (let p = 0; p < w * h; p++) {
    const x = p % w;
    const edge = !out[p] && ((x > 0 && out[p - 1]) || (x < w - 1 && out[p + 1]) || (p >= w && out[p - w]) || (p < w * (h - 1) && out[p + w]));
    const a = out[p] || edge ? 0 : 255;
    rgba[p * 4] = data[p * 3];
    rgba[p * 4 + 1] = data[p * 3 + 1];
    rgba[p * 4 + 2] = data[p * 3 + 2];
    rgba[p * 4 + 3] = a;
    if (a) {
      const y = (p - x) / w;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) return null;
  const own = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
  const fits = card && w === 2048 && h === 2048 && x0 >= CARD_BOX.left && y0 >= CARD_BOX.top && x1 < CARD_BOX.left + CARD_BOX.width && y1 < CARD_BOX.top + CARD_BOX.height;
  const { data: buf, info: size } = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .extract(fits ? CARD_BOX : own)
    .resize(OUT_W, OUT_H, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toBuffer({ resolveWithObject: true });
  return { buf, w: size.width, h: size.height, box: own };
}

const envTs = readFileSync(path.join(root, "src/lib/supabase/env.ts"), "utf8");
const url = envTs.match(/https:\/\/[a-z0-9]+\.supabase\.co/)[0];
const key = envTs.match(/sb_publishable_[A-Za-z0-9_-]+/)[0];
const res = await fetch(`${url}/rest/v1/market_items?select=slug,hash_name,kind,icon&source=eq.origins&order=slug&limit=1000`, { headers: { apikey: key } });
if (!res.ok) throw new Error(`Supabase ${res.status}`);
const items = (await res.json()).filter((i) => !only || i.slug === only);

let done = 0;
let busy = false;
for (const it of items) {
  const file = path.join(outDir, `${it.slug}.webp`);
  if (!force && !only && art[it.slug]?.icon === it.icon && existsSync(file)) continue;
  let input = from && existsSync(path.join(from, `${it.slug}.webp`)) ? readFileSync(path.join(from, `${it.slug}.webp`)) : null;
  if (!input && busy) continue;
  if (!input) {
    const q = encodeURIComponent(JSON.stringify([MARKET_SOURCES.origins.appid, it.hash_name]));
    const r = await fetch(`https://steamcommunity.com/market/actions?q=QueryDescription&qp=${q}`, { headers: STEAM_SEARCH_HEADERS, signal: AbortSignal.timeout(20_000) });
    if (r.status === 429) {
      console.warn("Steam 429: non chiedo altro, rilanciare fra un'ora");
      busy = true;
      continue;
    }
    const large = r.ok ? (await r.json())?.data?.icon_url_large : null;
    await sleep(GAP_MS);
    if (typeof large !== "string" || !/^[A-Za-z0-9_-]{10,1000}$/.test(large)) {
      console.warn(`${it.slug}: nessuna immagine grande`);
      continue;
    }
    const img = await fetch(`https://community.fastly.steamstatic.com/economy/image/${large}/2048fx2048f`, { signal: AbortSignal.timeout(30_000) });
    if (!img.ok) {
      console.warn(`${it.slug}: immagine ${img.status}`);
      continue;
    }
    input = Buffer.from(await img.arrayBuffer());
  }
  const cut = await cutout(input, it.kind === "card");
  if (!cut) {
    console.warn(`${it.slug}: fondo non uniforme, resta l'icona di Steam`);
    continue;
  }
  writeFileSync(file, cut.buf);
  art[it.slug] = { icon: it.icon, w: cut.w, h: cut.h };
  done += 1;
  if (args.includes("--verbose")) console.log(it.slug, JSON.stringify(cut.box), `${cut.w}×${cut.h}`, `${Math.round(cut.buf.length / 1024)} KB`);
}
writeFileSync(listFile, `${JSON.stringify(Object.fromEntries(Object.entries(art).sort(([a], [b]) => a.localeCompare(b, "en"))), null, 1)}\n`);
console.log(`${done} immagini nuove, ${Object.keys(art).length} su ${items.length} oggetti.`);
