// Il lettore veloce degli annunci su Supabase (17/12/2026): la avvia ogni minuto il cron di Vercel (/api/cron/market-watch), guarda
// le carte ogni 30 secondi e, appena trova un annuncio nuovo, chiama /api/cron/market-feed che lo manda su Discord. Logica in
// src/lib/market/watch.ts. Nessun segreto qui: chi chiama manda CRON_SECRET in x-cron-key, lo controlla il database e lo stesso
// valore apre la rotta del sito. Si pubblica come market-collect (README, "Raccoglitore su Supabase").
import { MARKET_SOURCES } from "../../../src/lib/market/market.ts";
import { watchMarket } from "../../../src/lib/market/watch.ts";

const SUPABASE_URL = "https://obpnprlzxrlbvncpqlpq.supabase.co";
const SUPABASE_KEY = "sb_publishable_PyOOtrhxoQ05U6F5KQa1Lg_1vTnfjxK";
const FEED_URL = "https://originsmeta.com/api/cron/market-feed";

Deno.serve(async (req: Request) => {
  const secret = req.headers.get("x-cron-key") ?? "";
  if (req.method !== "POST") return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  if (secret.length < 32) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const rpc = async (name: string, args: Record<string, unknown>) => {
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
  const known = async (hash: string) => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/market_grades?select=offers&source=eq.origins&hash_name=eq.${encodeURIComponent(hash)}`, { headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}` }, signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`market_grades: ${res.status}`);
    return (await res.json())[0]?.offers ?? null;
  };
  let go: unknown;
  try {
    go = await rpc("market_watch_start", { p_source: "origins" });
  } catch (error) {
    const forbidden = String(error).includes("forbidden");
    if (!forbidden) console.error(String(error));
    return Response.json({ ok: false, error: forbidden ? "unauthorized" : "db" }, { status: forbidden ? 401 : 502 });
  }
  if (go !== true) return Response.json({ ok: true, skipped: "busy" });
  const deliver = async () => {
    try {
      const res = await fetch(FEED_URL, { headers: { authorization: `Bearer ${secret}` }, signal: AbortSignal.timeout(20_000) });
      if (!res.ok) console.error(`invio: ${res.status}`);
      await res.body?.cancel();
    } catch (error) {
      console.error(`invio: ${error instanceof Error ? error.message : error}`);
    }
  };
  // la risposta parte subito, la guardia continua dopo
  EdgeRuntime.waitUntil(
    watchMarket({ source: MARKET_SOURCES.origins, fetch, rpc, known, deliver, sleep: (ms) => new Promise((r) => setTimeout(r, ms)), now: Date.now, log: (l) => console.log(l) }).catch((error) => console.error(String(error))),
  );
  return Response.json({ ok: true }, { status: 202 });
});
