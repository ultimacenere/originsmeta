#!/usr/bin/env node
/**
 * Prova di un proxy residenziale verso il Mercato di Steam, da fare PRIMA di pagare un fornitore (17/12/2026: DataImpulse
 * passava l'order book ma prendeva 429 su ricerche, copie e pagine, cioè proprio sullo sguardo che ci serve).
 *
 * Uso, dal repository:
 *   node scripts/proxy-check.mjs                       legge STEAM_PROXY_TEST_URL, altrimenti STEAM_PROXY_URL, da secret.env
 *   node scripts/proxy-check.mjs --key NOME_RIGA       un'altra riga di secret.env
 *   node scripts/proxy-check.mjs --env C:\percorso\secret.env
 *
 * La riga è `NOME=http://utente:password@host:porta` (proxy a rotazione, protocollo HTTP). La chiave non si stampa mai:
 * nel resoconto ci sono solo host e porta. Circa 25 richieste in 90 secondi, meno di 1 MB di traffico.
 * Verdetto: va bene se passano almeno 9 ricerche su 10 e le copie; l'order book da solo non basta.
 */
import { readFileSync } from "node:fs";
import { parseProxyUrl, proxyFetch, proxyLabel } from "../src/lib/market/proxyFetch.ts";
import { MARKET_SOURCES, STEAM_SEARCH_HEADERS, bookUrl, itemPageUrl, searchUrl } from "../src/lib/market/market.ts";
import { copiesUrl } from "../src/lib/market/copies.ts";
import { watchUrl } from "../src/lib/market/watch.ts";

const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const envPath = arg("--env") ?? "C:/Users/User/originsmeta-market/secret.env";
const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
const pick = (key) => lines.find((l) => l.startsWith(`${key}=`))?.slice(key.length + 1).trim().replace(/^["']|["']$/g, "");
const key = arg("--key") ?? (pick("STEAM_PROXY_TEST_URL") ? "STEAM_PROXY_TEST_URL" : "STEAM_PROXY_URL");
const proxy = parseProxyUrl(pick(key));
if (!proxy) {
  console.log(`Riga ${key} mancante o scritta male in ${envPath}: serve ${key}=http://utente:password@host:porta`);
  process.exit(1);
}
if (!proxy.auth) console.log("Attenzione: la riga non ha utente e password (forma giusta: http://utente:password@host:porta).");

const f = proxyFetch(proxy);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const src = MARKET_SOURCES.origins;
const hash = "Queen of Hearts | Myths & Legends | #211 | Prestige II_unique";

console.log(`Prova di ${proxyLabel(proxy)} (riga ${key})`);
const ips = new Set();
for (let i = 0; i < 3; i++) {
  try {
    const t = await (await f("https://www.cloudflare.com/cdn-cgi/trace")).text();
    const ip = /^ip=(.+)$/m.exec(t)?.[1] ?? "?";
    ips.add(ip);
    console.log(`  uscita ${i + 1}: ${/^loc=(.+)$/m.exec(t)?.[1] ?? "?"} ${ip.replace(/[\d\w]+$/, "x")}`);
  } catch (e) {
    console.log(`  uscita ${i + 1}: errore (${e.message})`);
  }
}
console.log(ips.size > 1 ? "  l'indirizzo cambia a ogni richiesta: bene" : "  l'indirizzo NON cambia: serve la rotazione a ogni richiesta");

const kinds = [
  ...Array.from({ length: 10 }, () => ["ricerca", watchUrl(src), STEAM_SEARCH_HEADERS]),
  ["prezzi", searchUrl(src, 0), STEAM_SEARCH_HEADERS],
  ["prezzi", searchUrl(src, 0), STEAM_SEARCH_HEADERS],
  ["copie", copiesUrl(src, hash), { accept: "application/json" }],
  ["copie", copiesUrl(src, hash), { accept: "application/json" }],
  ["copie", copiesUrl(src, hash), { accept: "application/json" }],
  ["order book", bookUrl(src, hash), { accept: "application/json" }],
  ["order book", bookUrl(src, hash), { accept: "application/json" }],
  ["pagina", itemPageUrl(src, hash), { accept: "text/html" }],
  ["pagina", itemPageUrl(src, hash), { accept: "text/html" }],
];
// mescolate, come le chiede il motore
kinds.sort(() => Math.random() - 0.5);

const tally = {};
let bytes = 0;
for (const [name, url, headers] of kinds) {
  const t0 = Date.now();
  let status = "errore";
  try {
    const r = await f(url, { headers });
    const body = await r.text();
    bytes += body.length;
    status = r.status === 200 && name !== "pagina" && !body.trim().startsWith("{") ? "200 non JSON" : String(r.status);
  } catch (e) {
    status = `errore (${String(e.message).slice(0, 40)})`;
  }
  const row = (tally[name] ??= { ok: 0, all: 0, ms: 0, other: {} });
  row.all++;
  row.ms += Date.now() - t0;
  if (status === "200") row.ok++;
  else row.other[status] = (row.other[status] ?? 0) + 1;
  await sleep(2500);
}

console.log("\nRisultato");
for (const [name, r] of Object.entries(tally)) {
  const other = Object.entries(r.other).map(([s, n]) => `${n}× ${s}`).join(", ");
  console.log(`  ${name.padEnd(10)} ${r.ok}/${r.all} passate, ${Math.round(r.ms / r.all)} ms in media${other ? ` (${other})` : ""}`);
}
const search = (tally.ricerca?.ok ?? 0) + (tally.prezzi?.ok ?? 0);
const searchAll = (tally.ricerca?.all ?? 0) + (tally.prezzi?.all ?? 0);
const copies = tally.copie?.ok ?? 0;
console.log(`  traffico: circa ${Math.round(bytes / 1024)} KB di risposte`);
console.log(
  search >= searchAll - 1 && copies >= 2
    ? "\nVERDETTO: va bene, si può pagare."
    : search >= searchAll - 1
      ? "\nVERDETTO: ricerche sì, copie no. Basta per lo sguardo veloce, non per i gradi."
      : "\nVERDETTO: non va. Steam rifiuta le ricerche da questi indirizzi: non pagare.",
);
