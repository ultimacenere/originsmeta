/**
 * Le prove nel browser per la finestra dell'ad blocker (11/12/2026): regola e motivi in adblock.ts. Solo per i componenti
 * client. Nessun dato viene letto o salvato: si guarda soltanto se i file di Nitro arrivano.
 */
import { AUCTION_FILES, neverWalled, adblockDetected, adblockSuspected, type AdblockSignals, type Fetched } from "./adblock";
import { NITRO_SITE_ID, nitroScriptUrl } from "./nitro";

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

function loadImage(src: string, timeoutMs: number): Promise<Fetched> {
  return new Promise((resolve) => {
    const img = new Image();
    const timer = window.setTimeout(() => resolve("pending"), timeoutMs);
    const end = (r: Fetched) => {
      window.clearTimeout(timer);
      resolve(r);
    };
    img.onload = () => end("ok");
    img.onerror = () => end("fail");
    img.src = src;
  });
}

/** L'immagine di prova di Nitro, come nella loro guida: bloccata solo se fallisce tre volte di fila. */
async function testPixel(): Promise<Fetched> {
  let last: Fetched = "pending";
  for (let i = 0; i < 3; i++) {
    last = await loadImage(`https://s.nitropay.com/1.gif?${Math.random()}&adslot=`, 8000);
    if (last !== "fail") return last;
    await wait(400);
  }
  return last;
}

/** Lo script degli annunci: lo stato lo scrive chi lo carica (nitroBoot.ts). */
async function testScript(): Promise<AdblockSignals["script"]> {
  for (let i = 0; i < 40 && !window.__omAds; i++) await wait(250);
  if (window.__omAds === "error") return "fail";
  if (window.__omAds !== "loaded") return "pending";
  for (let i = 0; i < 24 && !window.nitroAds?.loaded; i++) await wait(250);
  return window.nitroAds?.loaded ? "ok" : "stub";
}

/**
 * Un file di pubblicità si raggiunge? Solo l'intestazione, senza cookie e senza eseguirlo; qualunque risposta del server
 * va bene. "fail" è il rifiuto subito, "pending" la rete lenta.
 */
async function reachable(url: string): Promise<Fetched> {
  try {
    await fetch(url, { method: "HEAD", mode: "no-cors", credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(8000) });
    return "ok";
  } catch (e) {
    return e instanceof DOMException && (e.name === "TimeoutError" || e.name === "AbortError") ? "pending" : "fail";
  }
}

/** Quante aziende della pubblicità sono bloccate: basta un loro file fermato. */
async function testAuctions(): Promise<number> {
  const blocked = await Promise.all(Object.values(AUCTION_FILES).map(async (urls) => (await Promise.all(urls.map(reachable))).includes("fail")));
  return blocked.filter(Boolean).length;
}

/** Un riquadro vuoto fuori dallo schermo con i nomi che gli ad blocker nascondono. */
async function testBait(): Promise<boolean> {
  const el = document.createElement("div");
  el.className = "adsbox ad-banner ad-placement pub_300x250";
  el.setAttribute("aria-hidden", "true");
  el.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;pointer-events:none;";
  el.innerHTML = "&nbsp;";
  document.body.appendChild(el);
  await wait(200);
  const style = window.getComputedStyle(el);
  const hidden = !el.isConnected || el.offsetHeight === 0 || style.display === "none" || style.visibility === "hidden";
  el.remove();
  return hidden;
}

/** Il nostro server risponde e dice che Nitro funziona. */
async function testReach(): Promise<boolean> {
  try {
    const r = await fetch("/api/reach", { cache: "no-store" });
    return r.ok && ((await r.json()) as { ok?: boolean }).ok === true;
  } catch {
    return false;
  }
}

/** Secondo tentativo dello script, prima di decidere: un errore di rete passeggero non chiude il sito a nessuno. */
async function retryScript(): Promise<boolean> {
  if (!NITRO_SITE_ID) return true;
  try {
    await fetch(nitroScriptUrl(NITRO_SITE_ID), { mode: "no-cors" });
    return true;
  } catch {
    return false;
  }
}

let verdict: Promise<boolean> | null = null;

/** Una prova sola per pagina caricata: il risultato vale finché la pagina non si ricarica. */
export function detectAdblock(): Promise<boolean> {
  verdict ??= (async () => {
    if (neverWalled(navigator.userAgent, navigator.webdriver)) return false;
    const [pixel, script, baitHidden, auctionsBlocked] = await Promise.all([testPixel(), testScript(), testBait(), testAuctions()]);
    const signals: AdblockSignals = { pixel, script, baitHidden, auctionsBlocked };
    if (!adblockSuspected(signals)) return false;
    await wait(1500);
    if (signals.script === "fail" && (await retryScript())) signals.script = "pending";
    if (signals.pixel === "fail") signals.pixel = await testPixel();
    if (signals.auctionsBlocked) signals.auctionsBlocked = await testAuctions();
    if (!adblockSuspected(signals)) return false;
    return adblockDetected(signals, await testReach());
  })().catch(() => false);
  return verdict;
}
