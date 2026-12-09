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

Fonti: in fase 1 lo Shop di OmniMeta non dà ancora prezzi (`src/lib/market/sources/shop.ts`). Con `source=shop` o
`source=all` la risposta usa Steam e lo dice: `source.fallback = true`, `source.used = ["steam"]`. Ogni pezzo ha
`shop: null` finché lo Shop non è collegato (fase 2).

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
| `kind`      | `card`, `pack`, `other` | tipo di oggetto |
| `sale`      | `1`    | solo i pezzi con almeno un'offerta adesso |
| `min`, `max`| numero | limiti di prezzo in unità della valuta (`12.5`), solo pezzi in vendita |
| `cur`       | `USD`, `EUR` | valuta di `min` e `max` (partenza: `currency`) |
| `period`    | `24h`, `7d`, `30d` | periodo della variazione (partenza `24h`) |
| `move`      | `up`, `down` | solo chi sale o solo chi scende nel periodo |
| `sort`      | `sale`, `price`, `change`, `name`, `listings`, `recent` | partenza `sale`: prima in vendita, poi i visti più di recente |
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
  "source": { "requested": "all", "used": ["steam"], "fallback": true, "shopEnabled": false },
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
        "listingUrl": "https://steamcommunity.com/market/listings/4429430/…"
      },
      "shop": null
    }
  ]
}
```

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

- Fase 2, prezzi dello Shop di OmniMeta: l'adattatore `omnimetaShopSource` (`src/lib/market/sources/shop.ts`) restituisce
  `ShopQuote` collegati ai pezzi per `hashName` o per carta e variante; `shop` di ogni pezzo diventa
  `{ price, inStock, url, at }` e `source.used` comprende `"shop"`. Nessun cambio di versione.
- Fase 3, avvisi di prezzo: rotte con l'accesso a OriginsMeta (Supabase), fuori da questa API pubblica.
