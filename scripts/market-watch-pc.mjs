// Il lettore veloce degli annunci dal PC di Pierluigi (17/12/2026, Pierluigi: "Sì, dal PC"). Da stanotte Steam risponde 429 a
// ogni richiesta che parte da Supabase, mentre dal PC di casa legge: l'attività pianificata "OriginsMeta Annunci" lancia questo
// file ogni minuto, con CRON_SECRET nell'ambiente (secret.env accanto a run.mjs, mai nel repository). Fa un minuto di guardia,
// la stessa di supabase/functions/market-watch (logica in src/lib/market/watch.ts), e quando trova un annuncio nuovo chiama
// /api/cron/market-feed che lo manda su Discord e Telegram. Il cron di Vercel che avviava la funzione su Supabase è tolto:
// due lettori sullo stesso conto dei blocchi si fermerebbero a vicenda. Nessuna dipendenza: solo Node (24, che legge il .ts).
import { MARKET_SOURCES } from "../src/lib/market/market.ts";
import { watchMarket } from "../src/lib/market/watch.ts";

const SUPABASE_URL = "https://obpnprlzxrlbvncpqlpq.supabase.co";
const SUPABASE_KEY = "sb_publishable_PyOOtrhxoQ05U6F5KQa1Lg_1vTnfjxK";
const FEED_URL = "https://originsmeta.com/api/cron/market-feed";

const secret = process.env.CRON_SECRET?.trim() ?? "";
if (secret.length < 32) throw new Error("manca CRON_SECRET");
const dry = process.argv.includes("--dry-run");

const rpc = async (name, args) => {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ p_key: secret, ...args }),
    signal: AbortSignal.timeout(15_000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${name}: ${res.status} ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
};
const known = async (hash) => {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/market_grades?select=offers&source=eq.origins&hash_name=eq.${encodeURIComponent(hash)}`, {
    headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}` },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`market_grades: ${res.status}`);
  return (await res.json())[0]?.offers ?? null;
};
const deliver = async () => {
  if (dry) return console.log("(prova: invio saltato)");
  try {
    const res = await fetch(FEED_URL, { headers: { authorization: `Bearer ${secret}` }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) console.error(`invio: ${res.status}`);
    await res.body?.cancel();
  } catch (error) {
    console.error(`invio: ${error instanceof Error ? error.message : error}`);
  }
};

const go = await rpc("market_watch_start", { p_source: "origins" });
if (go !== true) console.log("in pausa o già in corso");
else await watchMarket({
  source: MARKET_SOURCES.origins,
  fetch,
  rpc,
  known,
  deliver,
  sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
  now: Date.now,
  log: (line) => console.log(line),
  // piano: alle 09:19 del 17/12, con 700 ms fra una lettura e l'altra, Steam ha fermato anche il PC
  gapMs: 4_000,
  maxReads: 6,
});
