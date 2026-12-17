/**
 * Uscita verso Steam attraverso un proxy residenziale (17/12/2026, Pierluigi: "Sì, lo apro"). Le regioni di Supabase non
 * bastano: Steam frena in blocco gli indirizzi dei datacenter (429 anche alla prima richiesta). I proxy residenziali escono da
 * indirizzi di case, che Steam tratta come un utente qualsiasi; un proxy "a rotazione" cambia indirizzo a ogni richiesta.
 *
 * Solo moduli di Node (http, tls, zlib): il motore gira sul PC da un clone leggero, senza node_modules. Il tunnel è un
 * CONNECT al proxy, poi TLS verso steamcommunity.com dentro il tunnel: il proxy vede solo dove si va, non che cosa si chiede.
 * La risposta si chiede compressa (gzip): i proxy si pagano a traffico, e una ricerca da 100 oggetti passa da 101 KB a 7 KB.
 *
 * L'indirizzo del proxy, con utente e password, sta solo in secret.env sul PC (STEAM_PROXY_URL): mai nel repository, mai nei log.
 */
import http from "node:http";
import tls from "node:tls";
import zlib from "node:zlib";

export type ProxyTarget = { host: string; port: number; auth: string | null };

/** `http://utente:password@host:porta` → dove collegarsi e l'intestazione di accesso; null se scritto male. */
export function parseProxyUrl(raw: string | undefined): ProxyTarget | null {
  if (!raw?.trim()) return null;
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "http:" || !u.hostname) return null;
  const user = decodeURIComponent(u.username);
  const pass = decodeURIComponent(u.password);
  return { host: u.hostname, port: Number(u.port) || 80, auth: user ? `Basic ${Buffer.from(`${user}:${pass}`).toString("base64")}` : null };
}

/** Il proxy senza utente e password, per i log. */
export function proxyLabel(p: ProxyTarget): string {
  return `${p.host}:${p.port}`;
}

const NO_BODY = new Set([101, 204, 205, 304]);

/** Apre il tunnel verso host:443 attraverso il proxy. */
function tunnel(p: ProxyTarget, host: string, signal?: AbortSignal | null): Promise<import("node:net").Socket> {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: p.host, port: p.port, method: "CONNECT", path: `${host}:443`, headers: { host: `${host}:443`, ...(p.auth ? { "proxy-authorization": p.auth } : {}) }, signal: signal ?? undefined });
    req.on("connect", (res, socket) => {
      if (res.statusCode === 200) resolve(socket);
      else {
        socket.destroy();
        // 407: utente o password sbagliati, o credito finito
        reject(new Error(`proxy CONNECT ${res.statusCode}`));
      }
    });
    req.on("error", reject);
    req.end();
  });
}

/** Un fetch che passa dal proxy, solo GET in https. Stesse risposte di fetch: stato, testo, content-type ed etag. */
export function proxyFetch(p: ProxyTarget, timeoutMs = 25_000): (url: string, init?: RequestInit) => Promise<Response> {
  return async (url, init) => {
    const u = new URL(url);
    if (u.protocol !== "https:") throw new Error("proxyFetch: solo https");
    const signal = init?.signal ?? AbortSignal.timeout(timeoutMs);
    const raw = await tunnel(p, u.hostname, signal);
    const headers: Record<string, string> = {};
    new Headers(init?.headers).forEach((v, k) => (headers[k] = v));
    headers["accept-encoding"] = "gzip";
    // senza user-agent Steam rifiuta circa una richiesta su due (prove del 17/12/2026)
    headers["user-agent"] ??= "Mozilla/5.0 (compatible; OriginsMeta/1.0)";
    headers.accept ??= "*/*";
    headers.host = u.host;
    headers.connection = "close";
    const res = await new Promise<http.IncomingMessage>((resolve, reject) => {
      const secure = tls.connect({ socket: raw, servername: u.hostname });
      const req = http.request({ method: "GET", path: u.pathname + u.search, headers, createConnection: () => secure, signal });
      req.on("response", resolve);
      req.on("error", reject);
      secure.on("error", reject);
      req.end();
    });
    const chunks: Buffer[] = [];
    for await (const c of res) chunks.push(c as Buffer);
    let body = Buffer.concat(chunks);
    if (/gzip/i.test(String(res.headers["content-encoding"] ?? ""))) body = zlib.gunzipSync(body);
    const status = res.statusCode ?? 502;
    const out: Record<string, string> = { "content-type": String(res.headers["content-type"] ?? "text/plain") };
    if (res.headers.etag) out.etag = String(res.headers.etag);
    return new Response(NO_BODY.has(status) ? null : body, { status, statusText: res.statusMessage ?? "", headers: out });
  };
}
