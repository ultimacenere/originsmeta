import { NITRO_CMP_LANG, NITRO_SITE_ID, PRODUCTION_HOSTS, adsEnabled, nitroScriptUrl } from "./nitro";

/** L'id dell'elemento <script> di Nitro (lo stesso di nitroClient.ts). */
export const NITRO_SCRIPT_ID = "nitro-ads-script";

/**
 * Lo script di Nitro direttamente nell'HTML (11/12/2026): prima partiva dopo l'avvio di React, cioè un secondo o due più
 * tardi, e ogni secondo prima dell'asta sono annunci non visti. Fa quello che chiede la guida di Nitro (coda `nitroAds`,
 * script asincrono, `data-spa`, annunci finti fuori dalla produzione), con prima il cookie della lingua della finestra
 * del consenso. `window.__omAds` dice se lo script è arrivato: lo legge la prova dell'ad blocker (adblockClient.ts).
 * Niente `addUserToken`: i dati degli iscritti non vanno mai a Nitro.
 */
export function nitroBootScript(locale: string): string | null {
  if (!adsEnabled() || NITRO_SITE_ID === null) return null;
  const v = JSON.stringify({ id: NITRO_SCRIPT_ID, src: nitroScriptUrl(NITRO_SITE_ID), lang: NITRO_CMP_LANG[locale] ?? "en", hosts: PRODUCTION_HOSTS });
  return `(function(v){try{var w=window,d=document;if(d.getElementById(v.id))return;d.cookie="ncmp-lang="+v.lang+"; path=/; max-age=31536000; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");if(!w.nitroAds){var q=[];w.nitroAds={queue:q,createAd:function(){var a=arguments;return new Promise(function(r){q.push(["createAd",a,r])})}}}var s=d.createElement("script");s.id=v.id;s.async=true;s.src=v.src;s.setAttribute("data-cfasync","false");s.setAttribute("data-spa","auto");if(v.hosts.indexOf(location.hostname.toLowerCase())<0)s.setAttribute("data-demo","true");s.onload=function(){w.__omAds="loaded"};s.onerror=function(){w.__omAds="error"};d.head.appendChild(s)}catch(e){}})(${v})`;
}
