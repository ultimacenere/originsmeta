# API pubblica del Mercato

Fase 1 del Mercato come app a sé (09/12/2026). Due rotte JSON in sola lettura, pubbliche e senza accesso, pensate per la
futura app Android (Kotlin) e per chiunque voglia leggere i prezzi delle carte di Origins TCG raccolti da OriginsMeta.
Le forme stanno in `src/lib/market/api.ts` (tipi `MarketApiBoard`, `MarketApiItem`, `MarketApiEntry`); i filtri sono
quelli del tabellone su `/<lingua>/market` (`src/lib/market/filters.ts`), con gli stessi nomi dei parametri, quindi un
link del tabellone filtrato si trasforma in una chiamata all'API cambiando solo il percorso.

- Nessuna chiave, nessun cookie. CORS aperto (`Access-Control-Allow-Origin: *`), metodi `GET` e `OPTIONS`.
- Cache: `public, max-age=60, s-maxage=300, stale-while-revalidate=600`. Il raccoglitore legge Steam ogni 10 minuti,
  quindi un dato può avere fino a circa 15 minuti; `updatedAt` dice l'ora dell'ultima lettura di Steam.
- `version`: oggi `1`. Un cambio che rompe la forma porta la versione a `2`; campi nuovi si aggiungono senza cambiarla,
  quindi l'app deve ignorare i campi che non conosce.
- Prezzi: interi in **centesimi** della valuta della risposta (`currency`). Gli euro si calcolano con il cambio BCE
  (`usdPerEur`, l'ultimo per i prezzi di adesso, quello del giorno per lo storico): Steam dà solo dollari. `null` =
  nessun prezzo (nessuna offerta, o euro senza cambio).
- Variazioni (`change`): percento con un decimale (`2.8` = +2,8%), `null` senza un prezzo di allora.
- Date: ISO 8601 in UTC.
- Il prezzo di Steam è il **prezzo più basso richiesto** in vendita, non il prezzo di una vendita conclusa.

## Parametri comuni

| Parametro  | Valori                     | Partenza  | Note |
|------------|----------------------------|-----------|------|
| `game`     | `origins`, `standin`       | `origins` | `standin` = la controfigura CS2 di /market/demo |
| `currency` | `USD`, `EUR`               | `USD`     | valuta dei prezzi della risposta |
| `lang`     | `en`, `it`, `es`, `fr`, `pt`, `de`, `ru`, `zh-cn` | `en` | lingua delle etichette (`tags`) e degli indirizzi `url` |
| `source`   | `all`, `steam`, `shop`     | `all`     | fonti dei prezzi: Steam, OmniMeta Shop o entrambe |

Fonti (fase 2, 09/12/2026): oltre a Steam, i prezzi dell'**OmniMeta Shop**, letti dall'endpoint pubblico dello Shop
`GET https://omnimeta.shop/api/public/prices?app=4429430` (variabile `SHOP_PRICES_URL`, `off` lo spegne; adattatore
`src/lib/market/sources/shop.ts`, in cache 5 minuti). Un prezzo dello Shop si collega al pezzo con lo **stesso nome di
Steam** (`hashName` = market_hash_name): lo Shop vende oggetti dell'inventario Steam. Un prezzo dello Shop di una carta
che il tracker non ha mai visto su Steam resta fuori (il tabellone è quello di Steam).

- `source=steam`: solo Steam; `shop` è sempre `null`.
- `source=shop`: solo i pezzi in vendita sullo Shop; prezzi, `sale`, `min`/`max` e `sort=price` sul prezzo dello Shop.
- **Steam e Shop si confrontano solo a parità di grado** (17/12/2026): ogni copia di una carta ha il suo, e una 8.5 a 0,30 €
  non è «più conveniente» di una 10 Enhanced a 40 €.
- `source=all` (partenza): tutti i pezzi; prezzo di un pezzo = quello di Steam, o quello dello Shop se **costa meno a parità
  di grado** con la copia più economica di Steam, o se su Steam non ci sono offerte; è quello di
  `sale`, `min`/`max` e `sort=price` (a pari valore il titolo). `sort=listings` somma le offerte delle due fonti;
  `sort=change` e `move` restano su Steam (lo Shop non ha storico).
- Lo Shop vende in euro: il confronto con Steam usa l'ultimo cambio BCE (`usdPerEur`); in `currency=EUR` il prezzo
  dello Shop è quello esatto, in `USD` è convertito.
- Se lo Shop non risponde, risponde male o nessun pezzo del tabellone è in vendita sullo Shop, con `source=shop` o
  `source=all` la risposta usa Steam e lo dice: `source.fallback = true`, `source.used = ["steam"]`.
  `source.shopEnabled` = lo Shop ha risposto. Sulla scheda (`/item`) basta che lo Shop dia almeno un prezzo.

## GET /api/market/board

Il tabellone, filtrato, ordinato e a pagine.

Filtri (tutti facoltativi, combinabili):

| Parametro   | Valori | Significato |
|-------------|--------|-------------|
| `q`         | testo  | cerca nel nome, nella carta, nella collezione, nel livello (senza accenti né maiuscole) |
| `card`      | slug   | una carta del database (es. `dracula`) |
| `legendary` | `1`    | solo le Leggendarie |
| `rarity`    | `common`, `rare`, `epic`, `legendary` | rarità della carta |
| `type`      | `unit`, `spell` | tipo della carta |
| `saga`      | id     | saga della carta (es. `gothic`, `ballad-of-mulan`) |
| `set`       | testo  | collezione dal nome di Steam (es. `Crimson Cup`, `Alpha Prestige`) |
| `tier`      | testo  | versione o livello (es. `Top 32`, `Prestige III`; per la controfigura l'usura) |
| `group`     | `prize`, `prestige-4` … `prestige-1`, `alt`, `card`, `capsule`, `pack`, `commander`, `card-back`, `avatar`, `sticker`, `text`, `title`, `other` | gruppo della vetrina (dal 13/12/2026, solo Origins) |
| `kind`      | `card`, `pack`, `other` | tipo di oggetto; dal 13/12/2026 dorsi, emote, avatar e commander sono sempre `other`, anche con una carta nel nome |
| `sale`      | `1`    | solo i pezzi con almeno un'offerta adesso |
| `min`, `max`| numero | limiti di prezzo in unità della valuta (`12.5`), solo pezzi in vendita |
| `cur`       | `USD`, `EUR` | valuta di `min` e `max` (partenza: `currency`) |
| `period`    | `24h`, `7d`, `30d` | periodo della variazione (partenza `24h`) |
| `move`      | `up`, `down` | solo chi sale o solo chi scende nel periodo |
| `sort`      | `sale`, `price`, `change`, `name`, `listings`, `recent`, `sold` | partenza `sale`: prima in vendita, poi i visti più di recente; `sold` = più venduti su Steam in 7 giorni |
| `order`     | `asc`, `desc` | verso; partenza: `name` dalla A alla Z, i numeri dal più alto, `move=down` dal calo più forte |
| `offset`    | intero | partenza 0 |
| `limit`     | intero | partenza 200, massimo 500 |

Valori sconosciuti valgono come il valore di partenza (nessun errore). Con `move` e `sort` di partenza si ordina per
variazione. Senza valore (prezzo, variazione) un pezzo va sempre in fondo.

Risposta (`MarketApiBoard`):

```json
{
  "version": 1,
  "game": "origins",
  "currency": "EUR",
  "usdPerEur": 1.0523,
  "updatedAt": "2026-12-09T10:05:12Z",
  "source": { "requested": "all", "used": ["steam", "shop"], "fallback": false, "shopEnabled": true },
  "query": "legendary=1&sort=price",
  "total": 12,
  "count": 12,
  "offset": 0,
  "limit": 200,
  "items": [
    {
      "slug": "dracula-crimson-cup-tournament-card-top-32-unique",
      "hashName": "Dracula Crimson Cup Tournament Card | Top 32_unique",
      "name": "Unique Dracula Crimson Cup Tournament Card | Top 32",
      "title": "Dracula",
      "tags": ["Crimson Cup · Top 32"],
      "kind": "card",
      "group": "prize",
      "variant": null,
      "card": { "slug": "dracula", "name": "Dracula", "type": "unit", "legendary": true, "saga": "gothic", "rarity": "legendary" },
      "set": "Crimson Cup",
      "tier": "Top 32",
      "rarity": "Unique",
      "image": "https://community.fastly.steamstatic.com/economy/image/…/256fx256f",
      "url": "https://originsmeta.com/it/market/dracula-crimson-cup-tournament-card-top-32-unique",
      "steam": {
        "price": 78184,
        "listings": 2,
        "lastPrice": 78184,
        "lastPriceAt": "2026-12-09T10:00:00Z",
        "firstSeen": "2026-11-01T08:10:00Z",
        "lastSeen": "2026-12-09T10:00:00Z",
        "change": { "24h": 2.8, "7d": null, "30d": -8.6 },
        "listingUrl": "https://steamcommunity.com/market/listings/4429430/…",
        "grade": "9.5",
        "grades": [{ "grade": "10E", "price": 120000, "listings": 1 }, { "grade": "9.5", "price": 78184, "listings": 1 }]
      },
      "shop": {
        "price": 71270, "grade": "9.5", "sameGrade": true, "listings": 2, "inStock": true,
        "url": "https://omnimeta.shop/card/Dracula%20…", "at": "2026-12-09T09:30:00.000Z",
        "offers": [
          { "grade": "9.5", "price": 71270, "listings": 1, "url": "https://omnimeta.shop/card/Dracula%20…?grade=9.5", "steamPrice": 78184 },
          { "grade": "10E", "price": 130000, "listings": 1, "url": "https://omnimeta.shop/card/Dracula%20…?grade=10+Enhanced", "steamPrice": 120000 }
        ]
      },
      "best": "shop"
    }
  ]
}
```

`shop` (fase 2): prezzo più basso sullo Shop nella valuta della risposta, annunci attivi sullo Shop, pagina della carta
sullo Shop, ultimo cambio tra quegli annunci; `null` se il pezzo non è in vendita sullo Shop o la fonte non è in uso.
`steam.grades` (13/12/2026): prezzo più basso e offerte di ogni grado in vendita, dal più alto (`S`, `10E` = Enhanced 10,
`10`, `9.5` … `1`, `-` = copie senza grado); `null` se il pezzo non ha gradi o non li abbiamo ancora letti.
`steam.grade` (17/12/2026): grado della copia che costa `steam.price`, `?` se non l'abbiamo ancora letto, `null` per gli
oggetti senza grado (dorsi, emote, avatar) o senza offerte. `shop.grade`: grado della copia che costa `shop.price`, stessa
notazione. `shop.offers`: gli annunci dello Shop per grado, dal più conveniente, ognuno con la sua pagina e `steamPrice`, il
prezzo più basso di Steam **dello stesso grado** (`null` se non ne abbiamo viste): è il confronto da mostrare.
`shop.sameGrade`: lo Shop ha una copia dello stesso grado della più economica di Steam. Se è `false`, mai mettere
`shop.price` accanto a `steam.price` senza scrivere i due gradi.
`best`: la fonte più conveniente (`steam`, `shop`; a pari prezzo `steam`), `null` senza offerte e, dal 17/12/2026, quando le
copie hanno un grado diverso o sconosciuto. Con `source=shop` il confronto comprende anche Steam (dal 16/12/2026).

`query` è la query string dei filtri applicati (solo quelli diversi dalla partenza): aggiunta a `/<lingua>/market?`
apre lo stesso tabellone sul sito.

## GET /api/market/item/{slug}

Un pezzo con lo storico. Parametri: quelli comuni più `range`:

| Parametro | Valori | Partenza | Punti |
|-----------|--------|----------|-------|
| `range`   | `24h`, `7d`, `30d`, `all` | `30d` | `24h`/`7d`/`30d` dallo storico orario (31 giorni); `30d` passa al giornaliero se l'orario non basta; `all` dal giornaliero |

Risposta (`MarketApiItem`): `version`, `game`, `currency`, `usdPerEur`, `updatedAt`, `source`, `item` (stessa forma
di un elemento di `items` del tabellone), `range`, `byDay` (`true` = un punto per giorno), `history` e `siblings`:

```json
{
  "range": "7d",
  "byDay": false,
  "history": [{ "t": "2026-12-02T11:00:00Z", "low": 75000, "high": 80000, "close": 76100, "listings": 3 }],
  "siblings": [{ "slug": "dracula-gdc-2026-tournament-card-top-8-unique", "title": "Dracula", "tags": ["GDC 2026 · Top 8"], "price": null, "url": "https://originsmeta.com/en/market/…" }]
}
```

Un punto dello storico: `low` e `high` sono il prezzo più basso richiesto più basso e più alto letto nell'ora (o nel
giorno), `close` l'ultimo, `listings` le offerte all'ultima lettura. Ore senza offerte non hanno punto.

## Errori

JSON `{ "error": "<codice>", "message": "<testo>" }`, tenuto in cache un minuto:

- `404 not_found`: nessun pezzo con quello slug (solo `/item`).
- `503 unavailable`: il tracker non è attivo (database senza il blocco MERCATO).
- `502 upstream`: lettura del database fallita; riprovare dopo poco.

## Prossime fasi

- Fase 2, prezzi dello Shop di OmniMeta (09/12/2026, fatta): `shop` di ogni pezzo è
  `{ price, listings, inStock, url, at }`, nuovo campo `best`, `source.used` comprende `"shop"`. Nessun cambio di
  versione (campi nuovi). I prezzi veri arrivano quando l'endpoint dello Shop (`/api/public/prices`, repo
  omnimeta-shop, branch `claude/public-prices`) è in produzione: prima lo Shop risponde 404 e si vede Steam.
- Fase 3, avvisi di prezzo (09/12/2026, fatta): rotte con l'accesso a OriginsMeta, qui sotto.

# Avvisi di prezzo (fase 3, 09/12/2026)

Rotte personali: ognuno vede e cambia solo i suoi avvisi (policy RLS del blocco `09/12/2026: AVVISI DI PREZZO` di
`supabase/schema.sql`). Logica e forme in `src/lib/market/alerts.ts` (`ApiAlert`, `parseAlertInput`,
`parseAlertPatch`, `evaluateAlert`); parti comuni delle rotte in `src/lib/market/alertsServer.ts`.

- **Accesso dall'app** (Android o altro client): `Authorization: Bearer <access token di Supabase>`, il token della
  sessione di Supabase Auth dello stesso progetto del sito (accesso con Discord o email, come su originsmeta.com). Il
  server lo verifica con `getClaims` e lo passa al database. Token scaduto o sbagliato: `401 unauthorized`; l'app
  rinnova il token con il refresh token e riprova.
- **Accesso dal sito**: la sessione nei cookie. Le richieste che cambiano qualcosa (`POST`, `PATCH`, `DELETE`) devono
  arrivare dallo stesso sito (header `Origin`) e con `Content-Type: application/json`, altrimenti `403 forbidden`.
- Mai in cache (`Cache-Control: private, no-store`), nessun CORS: l'app chiama direttamente, i browser solo dal sito.
- Errori come l'API pubblica: `{ "error": "<codice>", "message": "<testo>" }`. Codici: `400` con il nome del campo
  sbagliato (`slug`, `threshold`, `source`…) o `invalid_body`, `401 unauthorized`, `403 forbidden`,
  `404 not_found`, `409 too_many` (al massimo 50 avvisi per account), `502 db`/`upstream`, `503 unavailable`
  (database senza il blocco AVVISI DI PREZZO, o account non attivi).

## Come scatta un avviso

Un avviso guarda un pezzo (`scope: "item"`) o il pezzo più economico della stessa carta (`scope: "card"`) su una fonte
(`steam`, `shop` o `any` = la più bassa delle due **a parità di grado**, dal 17/12/2026: una carta finita su Steam non prende il prezzo
dello Shop). Alla creazione il prezzo di adesso diventa il **riferimento**
(`baseline`; senza offerte resta `null` e il primo prezzo letto lo diventa, senza scatto). Il cron
`/api/cron/market-alerts` (ogni 10 minuti) confronta il prezzo di adesso con il riferimento: se la differenza arriva
alla soglia (`kind: "pct"` in percento, `kind: "abs"` in centesimi della valuta dell'avviso) nel verso scelto
(`down`, `up`, `both`) e la pausa dall'ultimo scatto (`cooldownMinutes`) è passata, l'avviso scatta: notifica
`price_alert` nella busta del sito, notifica push ai browser iscritti, e il prezzo di adesso diventa il nuovo
riferimento.

## GET /api/market/alerts

```json
{ "version": 1, "max": 50, "count": 1, "alerts": [ApiAlert] }
```

`ApiAlert`:

| campo | tipo | note |
| --- | --- | --- |
| `id` | number | |
| `game` | `"origins"` \| `"standin"` | `standin` = controfigura (/market/demo) |
| `scope` | `"item"` \| `"card"` | |
| `slug`, `hashName`, `name` | string | il pezzo (per `card`, quello da cui è stato creato) |
| `card` | string \| null | slug della carta |
| `source` | `"steam"` \| `"shop"` \| `"any"` | |
| `kind` | `"pct"` \| `"abs"` \| `"avg"` | `avg` = in vendita sotto la media (vedi sotto) |
| `threshold` | number | percento (0,5–1000, due decimali), centesimi interi (1–100000000) o, per `avg`, percento intero (5–90) |
| `direction` | `"down"` \| `"up"` \| `"both"` | |
| `currency` | `"EUR"` \| `"USD"` | valuta di soglia, riferimento e prezzi |
| `cooldownMinutes` | number | 60–10080 (il sito offre 60, 360, 1440, 10080) |
| `lang` | string | lingua dei testi delle notifiche (`en`, `it`, `es`, `fr`, `pt`, `de`, `ru`, `zh-cn`) |
| `active` | boolean | `false` = in pausa |
| `baseline`, `baselineAt` | number \| null, string \| null | riferimento in centesimi e quando |
| `lastFiredAt`, `createdAt` | string \| null, string | |
| `current`, `currentSource` | number \| null, `"steam"` \| `"shop"` \| null | prezzo di adesso sulla fonte dell'avviso |
| `change` | number \| null | variazione di adesso dal riferimento, percento con un decimale |
| `path` | string | scheda del pezzo senza lingua (`/market/<slug>`) |

## POST /api/market/alerts

Corpo JSON; solo `slug` e `threshold` sono obbligatori:

```json
{ "slug": "dracula-alpha-unique", "game": "origins", "scope": "item", "source": "any", "kind": "pct",
  "threshold": 10, "direction": "both", "currency": "EUR", "cooldownMinutes": 360, "lang": "it" }
```

Valori di partenza: `game: "origins"`, `scope: "item"`, `source: "any"`, `kind: "pct"`, `direction: "both"`,
`cooldownMinutes: 360`, `lang: "en"`, `currency` quella della lingua (USD per en, pt, ru, zh-cn; EUR per le altre).
Risposta `201` `{ "version": 1, "alert": ApiAlert }`.

**Sotto la media** (`kind: "avg"`, dal 16/12/2026): l'avviso scatta quando compare su Steam un annuncio sotto la media degli
ultimi 7 giorni di almeno `threshold` percento (parte da 5). Solo `game: "origins"`; `source` è sempre `steam` e `direction`
sempre `down`, qualunque cosa si mandi; `cooldownMinutes` parte da 60. Con `scope: "card"` contano tutte le versioni della
carta. Non c'è un riferimento: `baseline` è il prezzo dell'ultimo annuncio segnalato e `change` è sempre null. Regola della
media in `src/lib/market/deals.ts`. `503 unavailable` finché il database non è migrato.

## PATCH /api/market/alerts/{id}

Solo i campi da cambiare: `source`, `kind` (con `threshold`), `threshold`, `direction`, `currency`,
`cooldownMinutes`, `lang`, `active`, `rebase` (`true` = il riferimento riparte dal prezzo di adesso; succede da solo
cambiando `source` o `currency`). Pezzo, carta e scope non si cambiano: si cancella e si crea un avviso nuovo.
Risposta `{ "version": 1, "alert": ApiAlert }` (`current` è letto solo quando il riferimento riparte).

## DELETE /api/market/alerts/{id}

Risposta `{ "version": 1, "deleted": <id> }`; `404` se l'avviso non c'è o è di un altro.

## Notifiche push: /api/market/push-subscriptions

- `GET` (pubblica, cache 5 minuti): `{ "version": 1, "webPush": { "enabled": true, "publicKey": "<VAPID>" }, "fcm": { "enabled": false } }`.
  `publicKey` è l'`applicationServerKey` di `PushManager.subscribe`.
- `POST` (con accesso): il risultato di `PushSubscription.toJSON()`, più `userAgent` facoltativo:
  `{ "endpoint": "https://fcm.googleapis.com/fcm/send/…", "keys": { "p256dh": "…", "auth": "…" } }`. Risposta `201`
  `{ "version": 1, "id": <id> }`. Solo i servizi push dei browser (Firebase, Mozilla, Windows, Apple) in https; al
  massimo 10 indirizzi per account (i più vecchi si tolgono); un indirizzo già usato da un altro account passa a chi lo
  registra adesso. `503 push_off` se le push sono spente (né chiavi VAPID né `CRON_SECRET`).
- `DELETE` (con accesso): `{ "endpoint": "…" }`, risposta `{ "version": 1, "deleted": <quanti> }`.

Il contenuto delle push (cifrato, RFC 8291) è JSON `{ "title", "body", "url", "tag" }` nella lingua dell'avviso; sul
sito lo mostra `public/sw-market.js`. Un indirizzo che il servizio push dà per scaduto (404/410) si toglie da solo.

**App Android (FCM), più avanti**: la tabella `push_subscriptions` ha già `kind = 'fcm'` (token di Firebase al posto
dell'endpoint, senza chiavi), ma l'API oggi accetta solo `kind: "web"` e `fcm.enabled` è `false`: servono il progetto
Firebase e le sue credenziali di servizio. Allora `POST` accetterà `{ "kind": "fcm", "token": "…" }` e il cron
manderà le notifiche anche a FCM (canale da aggiungere in `src/app/api/cron/market-alerts/route.ts`, accanto a Web
Push). Lo stesso per l'email (Resend), quando ci sarà l'account.

## Cron e variabili d'ambiente

- `/api/cron/market-alerts` (vercel.json, `*/10 * * * *`): `Authorization: Bearer <CRON_SECRET>`, come
  `/api/cron/live`; le funzioni del database partono solo con il segreto giusto (`notify_key_ok`). Risponde
  `{ ok, checked, deals, fired, rebased, failed, push, pushed, gone }` (`deals` = scatti «sotto la media»); `skipped: "no_schema"` prima della migrazione.
- **Chiavi delle push**: dal 16/12/2026 non c'è niente da impostare, si ricavano da `CRON_SECRET` (`vapidFromSecret` in
  `webPush.ts`). Cambiare `CRON_SECRET` invalida le iscrizioni dei browser: ognuno le riattiva dalla pagina "I miei avvisi".
- `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (facoltative, solo server, su Vercel; se ce n'è anche una sola
  valgono loro): chiavi P-256 in base64url (65
  byte la pubblica, 32 la privata) e un contatto `mailto:` o `https:`. Scritte male, le push
  sono spente (`push: "off"`): gli avvisi arrivano solo nella busta del sito e la pagina lo dice. Si generano una volta con:

  ```sh
  node -e "const c=require('crypto');const k=c.generateKeyPairSync('ec',{namedCurve:'prime256v1'});const j=k.privateKey.export({format:'jwk'});console.log('VAPID_PUBLIC_KEY='+Buffer.from(k.publicKey.export({format:'der',type:'spki'})).subarray(-65).toString('base64url'));console.log('VAPID_PRIVATE_KEY='+j.d)"
  ```

  Cambiare le chiavi invalida tutte le iscrizioni dei browser (si riattivano dalla pagina "I miei avvisi").
