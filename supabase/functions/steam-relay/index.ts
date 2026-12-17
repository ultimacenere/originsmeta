// Ponte verso Steam (17/12/2026, Pierluigi: "Sì, regioni Supabase"). Steam conta le richieste per indirizzo: questa funzione
// gira in molte regioni di Supabase, ognuna con il suo indirizzo, e il motore del Mercato (scripts/market-engine.mjs) la usa
// come uscita in più verso Steam, ognuna con il suo ritmo (src/lib/market/gateway.ts, relay.ts). La regione la sceglie chi
// chiama con l'intestazione x-region.
//
// Non è un passaggio aperto: chiede il segreto del cron (x-cron-key, controllato dal database come in market-collect) e
// accetta solo GET a pagine e azioni del mercato di steamcommunity.com, con poche intestazioni. Nessun segreto qui.
// File unico senza import, da incollare nel cruscotto di Supabase con "Verify JWT" spento: le regole dell'indirizzo sono le
// stesse di relayUrlOk e RELAY_PASS_HEADERS in src/lib/market/relay.ts (un test le confronta).

const SUPABASE_URL = "https://obpnprlzxrlbvncpqlpq.supabase.co";
const SUPABASE_KEY = "sb_publishable_PyOOtrhxoQ05U6F5KQa1Lg_1vTnfjxK";
const RELAY_HEADER = "x-steam-relay";
const PASS_HEADERS = ["accept", "accept-language", "user-agent", "x-valve-request-type", "if-none-match", "referer"];
const NO_BODY = new Set([101, 204, 205, 304]);

function urlOk(raw: unknown): boolean {
  if (typeof raw !== "string" || raw.length > 4000) return false;
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  return u.protocol === "https:" && u.hostname === "steamcommunity.com" && !u.port && !u.username && /^\/market\/[A-Za-z0-9/._%-]*$/.test(u.pathname);
}

// le chiavi già controllate restano buone per la vita dell'istanza: una lettura del database in meno a ogni richiesta
const goodKeys = new Set<string>();

async function digest(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Il segreto è quello giusto? Il database lo controlla prima della fonte, e "X" non è una fonte: non scrive niente. */
async function keyOk(secret: string): Promise<boolean> {
  if (secret.length < 32) return false;
  const h = await digest(secret);
  if (goodKeys.has(h)) return true;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/market_ingest`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ p_key: secret, p_source: "X", p_appid: 1, p_items: [], p_next: 0, p_total: 0, p_done: false, p_usd_per_eur: null }),
    signal: AbortSignal.timeout(15_000),
  });
  const ok = (await res.json().catch(() => null))?.message === "bad_source";
  if (ok) goodKeys.add(h);
  return ok;
}

Deno.serve(async (req: Request) => {
  const region = Deno.env.get("SB_REGION") ?? req.headers.get("x-region") ?? "";
  if (req.method !== "POST") return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  if (!(await keyOk(req.headers.get("x-cron-key") ?? ""))) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { url?: unknown; headers?: unknown; probe?: unknown } | null;

  // da quale indirizzo esce questa regione, senza toccare Steam: IPv4, perché Steam non ha indirizzi IPv6 (17/12)
  if (body?.probe === true) {
    const trace = await fetch("https://1.1.1.1/cdn-cgi/trace", { signal: AbortSignal.timeout(10_000) }).then((r) => r.text()).catch(() => "");
    return Response.json({ ok: true, region, ip: /^ip=(.+)$/m.exec(trace)?.[1] ?? null });
  }

  if (!body || !urlOk(body.url)) return Response.json({ ok: false, error: "bad_url" }, { status: 400 });
  const headers: Record<string, string> = {};
  if (body.headers && typeof body.headers === "object") {
    for (const [k, v] of Object.entries(body.headers as Record<string, unknown>)) {
      if (PASS_HEADERS.includes(k.toLowerCase()) && typeof v === "string" && v.length < 500) headers[k.toLowerCase()] = v;
    }
  }
  let res: Response;
  try {
    res = await fetch(body.url as string, { headers, redirect: "manual", signal: AbortSignal.timeout(15_000) });
  } catch (error) {
    return Response.json({ ok: false, error: "steam_unreachable", detail: String(error).slice(0, 200) }, { status: 502 });
  }
  const out: Record<string, string> = { [RELAY_HEADER]: region || "?", "content-type": res.headers.get("content-type") ?? "text/plain" };
  const etag = res.headers.get("etag");
  if (etag) out.etag = etag;
  return new Response(NO_BODY.has(res.status) ? null : await res.text(), { status: res.status, headers: out });
});
