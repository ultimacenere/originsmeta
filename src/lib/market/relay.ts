/**
 * Più indirizzi verso Steam (17/12/2026, Pierluigi: "Sì, regioni Supabase"). Steam conta le richieste per indirizzo e dal PC di
 * casa ne regge circa 4 al minuto (motore del 17/12, primo 429 alle 09:05 UTC). Come i siti di CS2, si esce da più indirizzi:
 * la funzione `steam-relay` di Supabase gira in molte regioni, ognuna con il suo indirizzo, e chiede a Steam per conto del
 * motore. Ogni regione è un'uscita della porta (gateway.ts) con il suo ritmo e la sua pausa: un 429 ferma solo quella.
 *
 * La valuta: la ricerca del mercato risponde sempre in dollari (parseSearchPage rifiuta il resto), ma order book, vendite e
 * copie arrivano nella valuta del paese dell'indirizzo, e il codice conosce solo euro e dollari. Le regioni fuori da quelle
 * due zone fanno solo ricerche (`look`, `prices`).
 *
 * La funzione (supabase/functions/steam-relay/index.ts) è un file solo senza import, da incollare nel cruscotto: le regole
 * dell'indirizzo ammesso sono copiate lì e un test le confronta con queste.
 */
import type { SteamLane } from "./gateway.ts";

/** L'intestazione che la funzione mette sulle risposte di Steam: senza, la risposta è della funzione (errore, chiave). */
export const RELAY_HEADER = "x-steam-relay";
/** Le corsie che vanno bene da ogni indirizzo: la ricerca risponde in dollari dappertutto, le copie nella valuta di chi vende. */
export const SEARCH_LANES: readonly SteamLane[] = ["look", "copies", "prices"];

/** Le regioni di Supabase con la zona della loro valuta su Steam. eu-central-1 resta a market-collect (cron di Vercel). */
export const RELAY_REGIONS: readonly { region: string; money: "EUR" | "USD" | "other" }[] = [
  { region: "eu-west-1", money: "EUR" }, // Irlanda
  { region: "eu-west-3", money: "EUR" }, // Parigi
  { region: "us-east-1", money: "USD" },
  { region: "us-east-2", money: "USD" },
  { region: "us-west-1", money: "USD" },
  { region: "us-west-2", money: "USD" },
  { region: "eu-west-2", money: "other" }, // Londra, sterline
  { region: "eu-central-2", money: "other" }, // Zurigo, franchi
  { region: "eu-north-1", money: "other" }, // Stoccolma, corone
  { region: "ca-central-1", money: "other" },
  { region: "sa-east-1", money: "other" },
  { region: "ap-south-1", money: "other" },
  { region: "ap-southeast-1", money: "other" },
  { region: "ap-southeast-2", money: "other" },
  { region: "ap-northeast-1", money: "other" },
  { region: "ap-northeast-2", money: "other" },
];

/** Le corsie di una regione: tutte in zona euro o dollaro, solo le ricerche altrove. */
export function relayLanes(region: string): readonly SteamLane[] | undefined {
  const r = RELAY_REGIONS.find((x) => x.region === region);
  return r && r.money !== "other" ? undefined : SEARCH_LANES;
}

/** L'indirizzo che la funzione accetta: solo pagine e azioni del mercato di Steam, in https. Uguale nella funzione. */
export function relayUrlOk(raw: unknown): boolean {
  if (typeof raw !== "string" || raw.length > 4000) return false;
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  return u.protocol === "https:" && u.hostname === "steamcommunity.com" && !u.port && !u.username && /^\/market\/[A-Za-z0-9/._%-]*$/.test(u.pathname);
}

/** Le intestazioni che la funzione inoltra a Steam (le altre le butta). Uguale nella funzione. */
export const RELAY_PASS_HEADERS: readonly string[] = ["accept", "accept-language", "user-agent", "x-valve-request-type", "if-none-match", "referer"];

type Fetch = (url: string, init?: RequestInit) => Promise<Response>;
export type RelayConfig = { supabaseUrl: string; publishableKey: string; secret: string; fetch: Fetch };

function relayInit(cfg: RelayConfig, region: string, body: unknown, signal?: AbortSignal | null): RequestInit {
  return {
    method: "POST",
    headers: { apikey: cfg.publishableKey, authorization: `Bearer ${cfg.publishableKey}`, "x-cron-key": cfg.secret, "x-region": region, "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: signal ?? undefined,
  };
}

/** Errore della funzione, non di Steam: la porta lo conta come guasto dell'uscita, non come 429. */
export class RelayError extends Error {}

const NO_BODY = new Set([101, 204, 205, 304]);

/** Un fetch che chiede a Steam attraverso la funzione nella regione data: la risposta è quella di Steam (stato, testo). */
export function relayFetch(cfg: RelayConfig, region: string): Fetch {
  return async (url, init) => {
    const pass: Record<string, string> = {};
    new Headers(init?.headers).forEach((v, k) => {
      if (RELAY_PASS_HEADERS.includes(k.toLowerCase())) pass[k.toLowerCase()] = v;
    });
    const res = await cfg.fetch(`${cfg.supabaseUrl}/functions/v1/steam-relay`, relayInit(cfg, region, { url, headers: pass }, init?.signal));
    if (!res.headers.get(RELAY_HEADER)) {
      const text = await res.text().catch(() => "");
      throw new RelayError(`relay ${region}: ${res.status} ${text.slice(0, 120)}`);
    }
    const text = NO_BODY.has(res.status) ? null : await res.text();
    const headers: Record<string, string> = { "content-type": res.headers.get("content-type") ?? "text/plain" };
    const etag = res.headers.get("etag");
    if (etag) headers.etag = etag;
    return new Response(text, { status: res.status, statusText: res.statusText, headers });
  };
}

/** Da quale indirizzo esce una regione (senza toccare Steam); null se la funzione non risponde lì. */
export async function relayProbe(cfg: RelayConfig, region: string): Promise<{ region: string; ip: string; at: string } | null> {
  try {
    const res = await cfg.fetch(`${cfg.supabaseUrl}/functions/v1/steam-relay`, relayInit(cfg, region, { probe: true }, AbortSignal.timeout(20_000)));
    if (!res.ok) return null;
    const j = (await res.json()) as { ip?: unknown; region?: unknown };
    if (typeof j.ip !== "string" || !j.ip) return null;
    return { region, ip: j.ip, at: typeof j.region === "string" ? j.region : region };
  } catch {
    return null;
  }
}

/**
 * Le regioni da usare: una per indirizzo e una per regione che risponde davvero (17/12: eu-north-1 rispondeva da eu-central-2),
 * e mai l'indirizzo del PC (sarebbe lo stesso conto per Steam).
 */
export function distinctExits(probes: readonly ({ region: string; ip: string; at?: string } | null)[], pcIp: string | null): { region: string; ip: string }[] {
  const seen = new Set<string>(pcIp ? [pcIp] : []);
  const served = new Set<string>();
  const out: { region: string; ip: string }[] = [];
  for (const p of probes) {
    if (!p || seen.has(p.ip) || served.has(p.at ?? p.region)) continue;
    seen.add(p.ip);
    served.add(p.at ?? p.region);
    out.push({ region: p.region, ip: p.ip });
  }
  return out;
}
