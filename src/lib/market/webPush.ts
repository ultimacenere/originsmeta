import { createCipheriv, createECDH, createPrivateKey, hkdfSync, randomBytes, sign, type ECDH } from "node:crypto";

/**
 * Web Push (09/12/2026, avvisi di prezzo del Mercato) con il solo `node:crypto`, senza dipendenze: la cifratura del
 * contenuto `aes128gcm` (RFC 8291 su RFC 8188) e l'identificazione del server con VAPID (RFC 8292, JWT ES256). Lo usa il
 * cron /api/cron/market-alerts; i test (webPush.test.ts) decifrano il messaggio come farebbe il browser e verificano la
 * firma con la chiave pubblica.
 *
 * Chiavi VAPID nelle variabili del server (Vercel, mai NEXT_PUBLIC_): VAPID_PUBLIC_KEY (punto P-256 non compresso, 65
 * byte in base64url: è anche la `applicationServerKey` del browser, che la riceve da GET /api/market/push-subscriptions),
 * VAPID_PRIVATE_KEY (32 byte in base64url) e VAPID_SUBJECT (mailto: o https:, il contatto per i servizi push).
 *
 * Dal 16/12/2026 non servono: se nessuna delle tre è scritta, le chiavi si ricavano da CRON_SECRET (HKDF, sempre le stesse
 * finché il segreto non cambia), che su Vercel c'è già. Cambiando CRON_SECRET le iscrizioni dei browser non valgono più e
 * vanno rifatte (la pagina degli avvisi se ne accorge e ripropone il tasto). Senza segreto le push sono spente.
 */

export type VapidConfig = { publicKey: string; privateKey: string; subject: string };
export type WebPushTarget = { endpoint: string; p256dh: string; auth: string };
export type WebPushResult = { ok: boolean; status: number; gone: boolean };

const b64u = (buf: Uint8Array) => Buffer.from(buf).toString("base64url");
const fromB64u = (s: string) => Buffer.from(s, "base64url");
const B64URL = /^[A-Za-z0-9_-]+$/;

/** La coppia P-256 ricavata da un segreto del server: stesso segreto, stessa coppia. null se il segreto è corto. */
export function vapidFromSecret(secret: string): VapidConfig | null {
  if (secret.length < 32) return null;
  for (let i = 0; i < 8; i++) {
    const d = Buffer.from(hkdfSync("sha256", Buffer.from(secret, "utf8"), Buffer.alloc(0), Buffer.from(`originsmeta vapid v1 ${i}`, "utf8"), 32));
    try {
      const ecdh = createECDH("prime256v1");
      ecdh.setPrivateKey(d);
      return { publicKey: b64u(ecdh.getPublicKey()), privateKey: b64u(d), subject: "mailto:staff@originsmeta.com" };
    } catch {
      // numero fuori dalla curva (uno su quattro miliardi): si prova il prossimo
    }
  }
  return null;
}

/** Le chiavi VAPID: dalle variabili d'ambiente (null se scritte male) o, se non ce n'è nessuna, dal segreto del cron. */
export function vapidFromEnv(env: Record<string, string | undefined> = process.env): VapidConfig | null {
  if (![env.VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY, env.VAPID_SUBJECT].some((v) => v?.trim())) return vapidFromSecret(env.CRON_SECRET?.trim() ?? "");
  const publicKey = env.VAPID_PUBLIC_KEY?.trim() ?? "";
  const privateKey = env.VAPID_PRIVATE_KEY?.trim() ?? "";
  const subject = env.VAPID_SUBJECT?.trim() ?? "";
  if (!B64URL.test(publicKey) || !B64URL.test(privateKey)) return null;
  const pub = fromB64u(publicKey);
  if (pub.length !== 65 || pub[0] !== 4 || fromB64u(privateKey).length !== 32) return null;
  if (!/^(mailto:[^\s@]+@[^\s@]+|https:\/\/[^\s]+)$/.test(subject)) return null;
  return { publicKey, privateKey, subject };
}

/** Il JWT VAPID per il servizio push di `endpoint` (aud = la sua origine), valido `ttlSeconds` (al massimo 24 ore). */
export function vapidJwt(endpoint: string, cfg: VapidConfig, nowSeconds: number = Math.floor(Date.now() / 1000), ttlSeconds = 12 * 3600): string {
  const pub = fromB64u(cfg.publicKey);
  const key = createPrivateKey({ key: { kty: "EC", crv: "P-256", d: cfg.privateKey, x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33, 65)) }, format: "jwk" });
  const header = b64u(Buffer.from(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const payload = b64u(Buffer.from(JSON.stringify({ aud: new URL(endpoint).origin, exp: nowSeconds + Math.min(ttlSeconds, 24 * 3600), sub: cfg.subject })));
  const signature = sign("sha256", Buffer.from(`${header}.${payload}`), { key, dsaEncoding: "ieee-p1363" });
  return `${header}.${payload}.${b64u(signature)}`;
}

/** Dimensione del record di aes128gcm: un messaggio solo, il contenuto di un avviso sta molto sotto. */
export const RECORD_SIZE = 4096;

/**
 * Il contenuto cifrato per un browser (RFC 8291): intestazione (sale, dimensione del record, chiave pubblica del server
 * per questo messaggio) e un record solo. `salt` e `serverKeys` si passano solo nei test.
 */
export function encryptPayload(payload: Uint8Array, target: Pick<WebPushTarget, "p256dh" | "auth">, opts: { salt?: Buffer; serverKeys?: ECDH } = {}): Buffer {
  const uaPublic = fromB64u(target.p256dh);
  const authSecret = fromB64u(target.auth);
  if (uaPublic.length !== 65 || uaPublic[0] !== 4) throw new Error("web push: bad p256dh");
  if (authSecret.length < 16) throw new Error("web push: bad auth");
  if (payload.length > RECORD_SIZE - 17 - 86) throw new Error("web push: payload too large");
  const ecdh = opts.serverKeys ?? createECDH("prime256v1");
  if (!opts.serverKeys) ecdh.generateKeys();
  const asPublic = ecdh.getPublicKey();
  const shared = ecdh.computeSecret(uaPublic);
  const keyInfo = Buffer.concat([Buffer.from("WebPush: info\0", "utf8"), uaPublic, asPublic]);
  const ikm = Buffer.from(hkdfSync("sha256", shared, authSecret, keyInfo, 32));
  const salt = opts.salt ?? randomBytes(16);
  const cek = Buffer.from(hkdfSync("sha256", ikm, salt, Buffer.from("Content-Encoding: aes128gcm\0", "utf8"), 16));
  const nonce = Buffer.from(hkdfSync("sha256", ikm, salt, Buffer.from("Content-Encoding: nonce\0", "utf8"), 12));
  const cipher = createCipheriv("aes-128-gcm", cek, nonce);
  // 0x02: delimitatore dell'ultimo (e unico) record, nessun riempimento
  const body = Buffer.concat([cipher.update(Buffer.concat([Buffer.from(payload), Buffer.from([2])])), cipher.final(), cipher.getAuthTag()]);
  const header = Buffer.alloc(21);
  salt.copy(header, 0);
  header.writeUInt32BE(RECORD_SIZE, 16);
  header.writeUInt8(asPublic.length, 20);
  return Buffer.concat([header, asPublic, body]);
}

/** Le intestazioni della richiesta al servizio push. */
export function pushHeaders(endpoint: string, cfg: VapidConfig, opts: { ttl?: number; urgency?: "very-low" | "low" | "normal" | "high"; topic?: string } = {}): Record<string, string> {
  const headers: Record<string, string> = {
    TTL: String(Math.max(0, Math.floor(opts.ttl ?? 86_400))),
    "Content-Encoding": "aes128gcm",
    "Content-Type": "application/octet-stream",
    Urgency: opts.urgency ?? "normal",
    Authorization: `vapid t=${vapidJwt(endpoint, cfg)}, k=${cfg.publicKey}`,
  };
  // Topic: al massimo 32 caratteri base64url; un messaggio con lo stesso topic ancora in coda viene sostituito
  if (opts.topic && /^[A-Za-z0-9_-]{1,32}$/.test(opts.topic)) headers.Topic = opts.topic;
  return headers;
}

/**
 * Manda una notifica push (JSON) a un browser. `gone` = il servizio push dice che l'indirizzo non esiste più (404, 410):
 * va tolto. Non lancia: un errore di rete è `{ ok: false, status: 0 }`.
 */
export async function sendWebPush(target: WebPushTarget, message: unknown, cfg: VapidConfig, opts: { ttl?: number; topic?: string; timeoutMs?: number } = {}): Promise<WebPushResult> {
  try {
    const body = encryptPayload(Buffer.from(JSON.stringify(message), "utf8"), target);
    const res = await fetch(target.endpoint, {
      method: "POST",
      headers: pushHeaders(target.endpoint, cfg, { ttl: opts.ttl, topic: opts.topic }),
      body: new Uint8Array(body),
      signal: AbortSignal.timeout(opts.timeoutMs ?? 8_000),
      cache: "no-store",
    });
    return { ok: res.status >= 200 && res.status < 300, status: res.status, gone: res.status === 404 || res.status === 410 };
  } catch (error) {
    console.error("[web push]", error instanceof Error ? error.message : error);
    return { ok: false, status: 0, gone: false };
  }
}
