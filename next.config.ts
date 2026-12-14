import type { NextConfig } from "next";

/**
 * Gli URL di spam di aprile 2026 (/?r=…&channel=…&from=…, dal dominio parcheggiato prima di noi, TECH-10): la radice
 * con tutti e due i parametri non va più alla home (307 e poi 200, che li teneva in vita), ma risponde 410 da
 * `src/proxy.ts`. I redirect di questo file vengono prima del proxy, quindi quelli della radice vanno saltati in quel
 * caso e solo in quello. `missing` salta una regola appena c'è anche UNA delle chiavi elencate: per questo ogni regola
 * della radice esiste in due copie, una per chiave (`rootRedirect`). Con uno solo dei due parametri (/?r=discord,
 * /?channel=yt) una delle due copie scatta ancora e porta alla home nella lingua giusta, query compresa.
 */
const spamKeys = ["r", "channel"] as const;

/**
 * Pubblicità con Nitro (14/11/2026): l'id del sito nel pannello di Nitro, lo stesso di `NITRO_SITE_ID` in
 * src/lib/ads/nitro.ts (il test li confronta; `null` = annunci spenti). Con l'id, /ads.txt porta con un 301 al file che
 * Nitro tiene aggiornato (guida "Setting up your ads.txt file": un 301, per la regola "one hop" dell'IAB; `permanent:
 * true` darebbe un 308, quindi qui `statusCode`).
 */
const NITRO_SITE_ID: string | null = "2882";

/**
 * Lingua del visitatore per i redirect senza lingua (la radice e le sezioni): italiano; spagnolo anche per catalano,
 * galiziano e basco, che leggono lo spagnolo; francese (dal 07/10/2026); portoghese, anche europeo, tedesco e russo (dal 20/10/2026); cinese, semplificato e tradizionale (dal 04/11/2026); altrimenti inglese (la regola senza `has`, sempre per ultima). Si guarda
 * solo la prima lingua dell'header (è un'espressione regolare); i link brevi dei tornei pesano tutto l'elenco
 * (`preferredLocale` in src/app/t/locale.ts).
 */
const browserLocales = [
  { locale: "it", acceptLanguage: "^it.*" },
  { locale: "es", acceptLanguage: "^(?:es|ca|gl|eu).*" },
  // francese dal 07/10/2026 (quarta lingua): anche per chi legge il francese del Canada, del Belgio o della Svizzera (fr-CA, fr-BE…)
  { locale: "fr", acceptLanguage: "^fr.*" },
  // portoghese dal 20/10/2026 (quinta lingua, quello del Brasile): anche per chi legge il portoghese europeo (pt-PT)
  { locale: "pt", acceptLanguage: "^pt.*" },
  // tedesco dal 20/10/2026 (sesta lingua): Germania, Austria e Svizzera (de-DE, de-AT, de-CH…)
  { locale: "de", acceptLanguage: "^de.*" },
  // russo dal 20/10/2026 (settima lingua)
  { locale: "ru", acceptLanguage: "^ru.*" },
  // cinese semplificato dal 04/11/2026 (ottava lingua, /zh-cn): anche chi legge il tradizionale (zh-TW, zh-HK) lo legge meglio dell'inglese
  { locale: "zh-cn", acceptLanguage: "^zh.*" },
] as const;

const acceptLanguage = (value: string) => [{ type: "header" as const, key: "accept-language", value }];

/** Un redirect temporaneo della radice, in due copie: scatta se manca `r` oppure se manca `channel`. */
function rootRedirect(destination: string, language?: string) {
  return spamKeys.map((key) => ({
    source: "/",
    ...(language ? { has: acceptLanguage(language) } : {}),
    missing: [{ type: "query" as const, key }],
    destination,
    permanent: false,
  }));
}

/**
 * Le sezioni del sito, cioè le cartelle di src/app/[locale]/(site) tranne `[...rest]` (il test in
 * `[...rest]/notFoundHtml.test.ts` controlla che l'elenco sia uguale alle cartelle: una sezione nuova va aggiunta qui).
 * Un indirizzo senza lingua con una sezione vera (/cards/merlin, /news/<slug>, /guides/<slug>, /cards, /faq), per
 * esempio un link incollato a mano, prima rispondeva 404 con i soli tasti verso le tre home, o con il guscio
 * `__next_error__` senza titolo (/cards, /decks, /faq): ora porta alla stessa pagina nella lingua del visitatore
 * (Ondata 1, correzione del 25/09/2026). Il resto del percorso e la query passano come sono; se la pagina non esiste
 * nemmeno con la lingua, risponde la 404 di quella lingua. Un primo segmento che non è né una lingua né una sezione
 * (/xx/pagina) resta alla 404 di `[...rest]/route.ts`.
 */
const sections = [
  "about",
  "account",
  "analytics",
  "authors",
  "cards",
  "creators",
  "deck-builder",
  "decks",
  "draft",
  // eventi della community (10/11/2026, src/lib/event): la pagina è solo in italiano e le altre lingue ci rimandano
  "events",
  "faq",
  // la pagina per i creator: strumenti con le guide passo passo e media kit (30/10/2026)
  "for-creators",
  "guides",
  // la landing del Kickstarter della Alpha Edition (26/10/2026): originsmeta.com/kickstarter da condividere
  "kickstarter",
  "live",
  "locations",
  // tracker dei prezzi del mercato di Steam (17/10/2026)
  "market",
  "login",
  // la pagina sfocata delle sezioni riservate agli iscritti (03/11/2026): il proxy la mostra al posto di /market e /analytics
  "members-only",
  "metashifting",
  "news",
  "privacy",
  "style",
  // termini d'uso (14/10/2026, per la scheda dell'estensione Twitch)
  "terms",
  // il Theory craft (29/10/2026): deck builder con le carte non ancora nel gioco ed elenco dei suoi mazzi
  "theory-craft",
  "tier-list",
  "tournaments",
  // la pagina dell'app OriginsMeta Tracker (12/10/2026; prima stava in /analytics, che ora sono le statistiche)
  "tracker",
  // la pagina di OriginsMeta Tracker 2.0, che esce con la 0.9 del gioco (03/12/2026)
  "tracker-2",
  // il layout di Twitch in una schermata: Tracker più estensione, sette passi (12/11/2026): originsmeta.com/twitch
  "twitch",
  "u",
] as const;

/**
 * Redirect temporanei (307) delle sezioni senza lingua, con le stesse regole della radice, in due forme per lingua: la
 * sola sezione (/cards) e la sezione con il resto del percorso (/cards/merlin, /tournaments/<slug>/deck).
 * Il resto del percorso non ha punti (`[^.]+`): i redirect di questo file vengono PRIMA dei file di `public` (docs di
 * Next, next-config-js/redirects.md: "Redirects are checked before the filesystem which includes pages and `/public`
 * files"), e public/cards ha le illustrazioni, le miniature e le copertine (/cards/aladdin.webp, /cards/sm/…,
 * /cards/cover/…). Con un `:path*` qualunque finivano su /en/cards/aladdin.webp, la 404 della scheda carta, e sparivano
 * tutte le immagini delle carte. Nessuno slug del sito ha punti (carte, news, guide, mazzi e nomi utente sono fatti di
 * lettere, cifre e trattini); un percorso con un punto che non è un file (/news/a.b) resta alla 404, come prima.
 * Nessun giro: le destinazioni cominciano con una lingua, che non è mai una sezione. Test in notFoundHtml.test.ts con
 * il matcher vero di Next, su tutti i file di `public`.
 */
function sectionRedirects() {
  const section = `:section(${sections.join("|")})`;
  const forms = [
    { source: `/${section}`, rest: ":section" },
    { source: `/${section}/:path([^.]+)`, rest: ":section/:path" },
  ];
  const to = (locale: string, has?: ReturnType<typeof acceptLanguage>) =>
    forms.map(({ source, rest }) => ({ source, ...(has ? { has } : {}), destination: `/${locale}/${rest}`, permanent: false }));
  return [...browserLocales.flatMap(({ locale, acceptLanguage: language }) => to(locale, acceptLanguage(language))), ...to("en")];
}

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  // Miniature dei video YouTube dei mazzi e delle guide (pacchetto VIDEO, 26/09/2026): le scarica l'ottimizzatore del
  // sito, così il browser chiede solo /_next/image a originsmeta.com e non contatta Google prima del clic sul video
  // (`youtubeThumb` in src/lib/videos.ts, lettore `VideoEmbed`). Solo il file che il sito usa, i.ytimg.com/vi/<id>/
  // hqdefault.jpg, senza query: con "/vi/**" /_next/image faceva da proxy per ogni file di ogni video di YouTube, a
  // qualsiasi larghezza (ogni combinazione una trasformazione nuova, pagata sul piano di Vercel).
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/*/hqdefault.jpg", search: "" },
      // icone degli oggetti del Mercato di Steam (tracker dei prezzi, 17/10/2026): passano da /_next/image, il browser non chiama Steam
      { protocol: "https", hostname: "community.fastly.steamstatic.com", pathname: "/economy/image/**", search: "" },
    ],
  },
  async headers() {
    return [
      // Immagini di public/ (illustrazioni delle carte, icone degli archetipi, key art, loghi), 14/11/2026, piano costi
      // intervento 2: Vercel le serve con "max-age=0, must-revalidate", quindi a ogni pagina il browser le richiedeva tutte
      // (risposta 304) e ognuna era una richiesta CDN pagata: /decks e /cards ne caricano 140–160. Un giorno nel browser,
      // poi una settimana in cui può usarle mentre le ricontrolla. Il prezzo, accettato: un file sostituito con lo stesso
      // nome (è successo con le icone degli archetipi il 12/10) arriva a chi l'ha già visto entro un giorno. Per un cambio
      // che deve vedersi subito, un nome di file nuovo. Di /cards solo i file .webp: /cards/<carta> senza lingua è anche un
      // redirect verso la lingua del browser (`sectionRedirects`), che non deve restare in cache.
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/cards/:file([a-z0-9-]+\\.webp)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      // Le sottocartelle delle carte (miniature, finestre d'arte, copertine, varianti), 14/12/2026: la regola qui sopra
      // prende solo i file in /cards, quindi queste erano rimaste con "max-age=0" e ogni pagina le ricontrollava tutte.
      // Sono le immagini più richieste del sito. Una settimana nel browser: i file non cambiano mai senza cambiare nome.
      {
        source: "/cards/:dir(sm|art|cover|alt)/:file([A-Za-z0-9_-]+\\.webp)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
      // Le pagine del sito non si mostrano dentro un iframe di un altro sito (clickjacking): /account ha azioni vere
      // (profilo pubblico, "Scrivi allo staff", nascondi ed elimina mazzo), l'area staff pure. Nessuna pagina del sito
      // viene incorniciata altrove; il sito incornicia altri (YouTube, Twitch, Turnstile), e questo non cambia.
      // X-Frame-Options per i browser che non leggono frame-ancestors. L'overlay (/overlay/…) non rientra nel percorso.
      {
        source: "/:locale(en|it|es|fr|pt|de|ru|zh-cn)/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      // Overlay per OBS (pacchetto STREAM, 26/09/2026, src/app/overlay): mai indicizzato, e usabile anche dentro un
      // iframe (frame-ancestors aperto: la pagina mostra un mazzo pubblico e non ha azioni). La sorgente browser di OBS
      // non è un iframe e funzionerebbe comunque.
      {
        source: "/overlay/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
      // Broadcasting OM (prototipo del 16/10/2026, src/app/broadcast): regia e overlay per le dirette dei tornei, mai
      // indicizzati. L'overlay (/broadcast/live) si può incorniciare come quello di /overlay; la regia no, come il sito.
      {
        source: "/broadcast",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/broadcast/:path+",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // La copia di Vercel (originsmeta.vercel.app) porta al dominio vero con lo stesso percorso, in modo permanente
      // (COMP-12, TRJ-05). Solo quell'host: le anteprime dei branch (altri *.vercel.app) e localhost restano come sono.
      {
        // Tranne le rotte del cron di Vercel (pacchetto SEGUI, /api/cron/live): il cron chiama l'indirizzo *.vercel.app
        // della produzione e non segue i redirect, quindi con il 308 gli avvisi di diretta non partirebbero mai.
        // L'eccezione è sul percorso (mai sull'user agent, che chiunque può falsificare): le rotte /api/cron/ sono
        // protette da CRON_SECRET, tutto il resto riceve il 308.
        source: "/:path((?!api/cron/).*)",
        has: [{ type: "host", value: "originsmeta.vercel.app" }],
        destination: "https://originsmeta.com/:path",
        permanent: true,
      },
      // ads.txt della pubblicità con Nitro (14/11/2026): solo con l'id del sito (NITRO_SITE_ID qui sopra)
      ...(NITRO_SITE_ID
        ? [{ source: "/ads.txt", destination: `https://api.nitropay.com/v1/ads-${NITRO_SITE_ID}.txt`, statusCode: 301 as const }]
        : []),
      // Radice del sito: manda alla lingua del browser (`browserLocales`). Redirect temporanei (307), mai permanenti:
      // la radice deve poter cambiare lingua a ogni visita, e x-default resta /en.
      ...browserLocales.flatMap(({ locale, acceptLanguage: language }) => rootRedirect(`/${locale}`, language)),
      ...rootRedirect("/en"),
      // Sezioni senza lingua (/cards/merlin, /news/<slug>…): la stessa pagina nella lingua del browser.
      ...sectionRedirects(),
      // Link breve dell'Attrix Showmatch dei creator italiani (16/11/2026), da dire in diretta e da mettere nei comandi dei bot:
      // la pagina esiste solo in italiano. Tabella uguale a EVENT_SHORT_PATHS di src/lib/event/links.ts. Temporaneo (307).
      { source: "/showmatch", destination: "/it/events/attrix-showmatch", permanent: false },
      // Le tre prove di grafica della pagina di un evento (11–14/11/2026) non ci sono più: la pagina vera ha la grafica
      // scelta, e chi ha ancora un indirizzo /prova/<taglio> arriva lì.
      { source: "/:locale/events/:slug/prova/:look", destination: "/it/events/:slug", permanent: false },
      // /tier-list/win-rate: dal 02 al 10/10/2026 era un 308 verso /analytics (tool in pausa dalla patch 0.7); tolto il
      // 10/10/2026, quando la pagina dei win rate è tornata (Pierluigi: "vanno riaperte"). Dal 12/10/2026 di nuovo un 308
      // verso /analytics, che ora è la pagina delle statistiche (Pierluigi: "non si chiama più win rate ma si chiama
      // analytics"); la pagina dell'app è /tracker. Una sola regola per le quattro lingue, con l'ancora che resta.
      {
        source: "/:locale(en|it|es|fr|pt|de|ru|zh-cn)/tier-list/win-rate",
        destination: "/:locale/analytics",
        permanent: true,
      },
      // Il francese, ritirato il 15/09/2026 (allora /fr mandava a /en con un 308), è tornato il 07/10/2026 come quarta lingua:
      // /fr è di nuovo una lingua vera, nessun redirect.
    ];
  },
};

export default nextConfig;
