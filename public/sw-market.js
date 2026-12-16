/*
 * Service worker delle notifiche push del Mercato di OriginsMeta (09/12/2026, avvisi di prezzo).
 * Registrato dalla pagina "I miei avvisi" (src/components/market/AlertsApp.tsx) con lo scope /sw-market/, un percorso
 * che non esiste: non controlla nessuna pagina del sito (niente cache, niente fetch), serve solo a ricevere le push.
 * Il contenuto arriva cifrato dal cron /api/cron/market-alerts (src/lib/market/webPush.ts): JSON con title, body, url
 * (la scheda del pezzo) e tag (una notifica per avviso: la nuova sostituisce la vecchia).
 */
const SITES = [self.location.origin, "https://originsmeta.com"];

function safeUrl(raw) {
  if (typeof raw !== "string") return self.location.origin + "/";
  return SITES.some((s) => raw.startsWith(s + "/")) ? raw : self.location.origin + "/";
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : "" };
  }
  const title = typeof data.title === "string" && data.title ? data.title : "OriginsMeta";
  const options = {
    body: typeof data.body === "string" ? data.body : "",
    data: { url: safeUrl(data.url) },
    icon: "/media/originsmeta-icon.png",
    lang: typeof data.lang === "string" ? data.lang : undefined,
  };
  if (typeof data.tag === "string" && data.tag) {
    options.tag = data.tag;
    options.renotify = true;
  }
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = safeUrl(event.notification.data && event.notification.data.url);
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) if (client.url === url && "focus" in client) return client.focus();
      return self.clients.openWindow(url);
    }),
  );
});
