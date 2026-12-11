import { createPublicKey, verify, type JsonWebKey } from "node:crypto";

/**
 * Riconosce l'hub (omnimeta.me) quando legge i numeri da /api/staff/kpi, senza segreti da copiare fra i progetti.
 * Vercel firma per ogni progetto un token OIDC di breve durata (RS256): qui si controlla la firma con le chiavi
 * pubbliche del team e si accetta un solo mittente, il progetto `omnimeta` in produzione. Un token di un altro
 * progetto, di un altro team o di un'anteprima non passa. https://vercel.com/docs/oidc
 */
export const HUB_ISSUER = "https://oidc.vercel.com/ultima-cenere-s-projects";
export const HUB_AUDIENCE = "https://vercel.com/ultima-cenere-s-projects";
export const HUB_SUBJECT = "owner:ultima-cenere-s-projects:project:omnimeta:environment:production";

/** Scarto ammesso fra gli orologi, in secondi. */
const LEEWAY = 30;
const MAX_TOKEN = 8_192;

export type HubKey = JsonWebKey & { kid?: string };
/** Le chiavi pubbliche del team; `kid` è la chiave cercata, così chi le tiene in memoria sa se rileggerle. */
export type HubKeys = (kid: string) => Promise<HubKey[]>;

function part(text: string): Record<string, unknown> | null {
  try {
    const v: unknown = JSON.parse(Buffer.from(text, "base64url").toString("utf8"));
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Vero solo se `Authorization: Bearer <token>` porta un token valido dell'hub in produzione. Non solleva mai errori. */
export async function hubAuthorized(header: string | null | undefined, keys: HubKeys = hubKeys, now: number = Date.now()): Promise<boolean> {
  if (!header?.startsWith("Bearer ") || header.length > MAX_TOKEN) return false;
  const pieces = header.slice(7).trim().split(".");
  if (pieces.length !== 3 || pieces.some((p) => !/^[\w-]+$/.test(p))) return false;
  const head = part(pieces[0]);
  const claims = part(pieces[1]);
  if (!head || !claims || head.alg !== "RS256" || typeof head.kid !== "string") return false;

  const seconds = now / 1000;
  if (claims.iss !== HUB_ISSUER || claims.sub !== HUB_SUBJECT) return false;
  if (!(Array.isArray(claims.aud) ? claims.aud : [claims.aud]).includes(HUB_AUDIENCE)) return false;
  if (typeof claims.exp !== "number" || claims.exp + LEEWAY <= seconds) return false;
  if (claims.nbf !== undefined && (typeof claims.nbf !== "number" || claims.nbf - LEEWAY > seconds)) return false;

  try {
    const jwk = (await keys(head.kid)).find((k) => k.kid === head.kid && k.kty === "RSA");
    if (!jwk) return false;
    return verify("RSA-SHA256", Buffer.from(`${pieces[0]}.${pieces[1]}`), createPublicKey({ key: jwk, format: "jwk" }), Buffer.from(pieces[2], "base64url"));
  } catch (e) {
    console.error("[hub] controllo del token:", e instanceof Error ? e.message : "errore");
    return false;
  }
}

const KEYS_TTL = 60 * 60_000;
/** Un token con una chiave sconosciuta fa rileggere le chiavi al massimo una volta al minuto. */
const KEYS_RETRY = 60_000;
let cached: { keys: HubKey[]; at: number } = { keys: [], at: 0 };

async function hubKeys(kid: string): Promise<HubKey[]> {
  const age = Date.now() - cached.at;
  if (age < KEYS_RETRY || (age < KEYS_TTL && cached.keys.some((k) => k.kid === kid))) return cached.keys;
  cached = { ...cached, at: Date.now() };
  const res = await fetch(`${HUB_ISSUER}/.well-known/jwks`, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(5_000) });
  if (!res.ok) throw new Error(`chiavi di Vercel: risposta ${res.status}`);
  const body = (await res.json()) as { keys?: HubKey[] };
  if (Array.isArray(body.keys)) cached = { keys: body.keys, at: Date.now() };
  return cached.keys;
}
