// Raccoglitore dei prezzi del Mercato di Steam su Supabase (13/12/2026, Pierluigi: "Letture senza PC"). Steam risponde 429 ai
// server di Vercel e di GitHub, a questi no. La avvia il cron di Vercel (/api/cron/market-run) ogni 10 minuti in due metà, a
// cinque minuti l'una dall'altra: ?part=prices (prezzi, vendite e ordini, circa quattro minuti) e ?part=grades (offerte
// una per una con il grado, circa tre e mezzo). Il limite di Supabase è di 400 secondi a chiamata, quindi tutto insieme ci starebbe a fatica.
// La logica è quella di scripts/market-collect.mjs. Nessun segreto qui: chi chiama manda CRON_SECRET in x-cron-key e lo
// controlla il database. L'elenco delle carte si legge da main: una carta nuova non chiede di ripubblicare la funzione, un
// cambio di market.ts o market-collect.mjs sì (README, "Raccoglitore su Supabase").
import { cardRefsOf, collectMarket } from "../../../scripts/market-collect.mjs";
import { GRADE_REQUESTS_SUPABASE } from "../../../src/lib/market/market.ts";

const SUPABASE_URL = "https://obpnprlzxrlbvncpqlpq.supabase.co";
const SUPABASE_KEY = "sb_publishable_PyOOtrhxoQ05U6F5KQa1Lg_1vTnfjxK";
const CARDS_URL = "https://raw.githubusercontent.com/ultimacenere/originsmeta/main/src/lib/data/woo-cards.json";
const PARTS: Record<string, string[]> = { prices: ["prices", "depth"], grades: ["grades"] };

/** Il segreto è quello giusto? Il database lo controlla prima della fonte, e "X" non è una fonte: non scrive niente. */
async function keyOk(secret: string): Promise<boolean> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/market_ingest`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ p_key: secret, p_source: "X", p_appid: 1, p_items: [], p_next: 0, p_total: 0, p_done: false, p_usd_per_eur: null }),
    signal: AbortSignal.timeout(20_000),
  });
  return (await res.json().catch(() => null))?.message === "bad_source";
}

async function run(secret: string, part: string) {
  try {
    const res = await fetch(CARDS_URL, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`elenco delle carte: ${res.status}`);
    const cardRefs = cardRefsOf(await res.json());
    // senza carte i pezzi perderebbero il collegamento alla loro carta: meglio saltare il giro
    if (cardRefs.length < 100) throw new Error(`elenco delle carte troppo corto (${cardRefs.length})`);
    const out = await collectMarket({ secret, supabaseUrl: SUPABASE_URL, supabaseKey: SUPABASE_KEY, cardRefs, budgetMs: 300_000, parts: PARTS[part], gradeRequests: GRADE_REQUESTS_SUPABASE });
    console.log(`[${part}] ${out.rateLimited ? "fermato da Steam (429)" : out.failed ? "finito con errori" : "fatto"}`);
  } catch (error) {
    console.error(`[${part}] ${error instanceof Error ? error.message : error}`);
  }
}

Deno.serve(async (req: Request) => {
  const part = new URL(req.url).searchParams.get("part") ?? "";
  const secret = req.headers.get("x-cron-key") ?? "";
  if (req.method !== "POST" || !PARTS[part]) return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  if (secret.length < 32 || !(await keyOk(secret))) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  // la risposta parte subito, il giro continua dopo
  EdgeRuntime.waitUntil(run(secret, part));
  return Response.json({ ok: true, part }, { status: 202 });
});
