/**
 * Riconoscitore delle carte dello scanner (S2, 10/10/2026; guida in docs/tracker.md "Scanner dello schermo").
 * Funzioni pure su pixel RGB/RGBA, senza Electron né Node: le usa l'app sulla ripresa del gioco e lo script di taratura
 * sui fotogrammi salvati.
 *
 * Come funziona: la zona dell'illustrazione di una carta (sul tabellone o nella schermata VS) si riduce a una griglia
 * `VEC × VEC` di colori medi, si toglie la media e si normalizza; la carta è quella dell'immagine del sito con la
 * correlazione più alta (`bestMatch`), purché stacchi di `ACCEPT.margin` la seconda. Uno spazio vuoto o il dorso di una
 * carta somigliano un po' a tutto e a niente in particolare: il distacco basso li scarta. Taratura del 10/10 su
 * 3 partite a 2560 × 1440: carte vere 0,62–0,96 con la seconda sotto 0,57, spazi vuoti 0,71 con distacco sotto 0,05.
 *
 * Le posizioni sono frazioni dell'area di gioco 16:9 (`gameArea`), misurate sui fotogrammi del 10/10/2026 (Demo 0.7,
 * interfaccia in italiano, tabellone a tre luoghi con tre spazi per lato).
 */

export type Rect = { x: number; y: number; w: number; h: number };
export type Side = "me" | "opp";
export type Slot = { side: Side; lane: 1 | 2 | 3; slot: 1 | 2 | 3; rect: Rect };

/** Un'immagine: pixel uno dopo l'altro, riga per riga, con 3 (RGB) o 4 (RGBA) canali. */
export type Img = { data: ArrayLike<number>; width: number; height: number; channels: 3 | 4 };

/** Lato della griglia dei colori medi: 20 × 20 × 3 = 1200 numeri per carta. */
export const VEC = 20;
export const VEC_LEN = VEC * VEC * 3;

/** Soglie del riconoscimento: correlazione minima e distacco minimo dalla seconda carta. */
export const ACCEPT = { min: 0.5, margin: 0.2 } as const;

/** Zona dell'illustrazione dentro l'immagine intera di una carta (480 × 690 sul sito; vale anche per la schermata VS). */
export const ART_IN_CARD: Rect = { x: 40 / 480, y: 62 / 690, w: 395 / 480, h: 303 / 690 };
/** Zona dell'illustrazione dentro uno spazio del tabellone, dove la parte bassa della carta mostra le statistiche. */
export const ART_IN_SLOT: Rect = { x: 0.08, y: 0.06, w: 0.84, h: 0.46 };

// Misure prese su 2000 × 1125 (fotogrammi 2560 × 1440 ridotti), qui in frazioni
const SW = 2000;
const SH = 1125;
const LANE_X = {
  opp: [[335, 465], [475, 605], [615, 745], [793, 922], [935, 1065], [1077, 1207], [1258, 1385], [1397, 1525], [1537, 1665]],
  me: [[297, 440], [447, 588], [595, 735], [785, 925], [935, 1065], [1080, 1215], [1265, 1405], [1412, 1552], [1557, 1697]],
} as const;
const ROW_Y = { opp: [275, 430], me: [543, 712] } as const;

/** I 18 spazi del tabellone: l'avversario in alto, il giocatore in basso; luoghi e spazi da sinistra. */
export const BOARD_SLOTS: readonly Slot[] = (["opp", "me"] as const).flatMap((side) =>
  LANE_X[side].map(([x0, x1], i) => ({
    side,
    lane: (Math.floor(i / 3) + 1) as 1 | 2 | 3,
    slot: ((i % 3) + 1) as 1 | 2 | 3,
    rect: { x: x0 / SW, y: ROW_Y[side][0] / SH, w: (x1 - x0) / SW, h: (ROW_Y[side][1] - ROW_Y[side][0]) / SH },
  })),
);

/**
 * Le due Leggendarie della schermata VS prima della partita: il giocatore a sinistra, l'avversario a destra. Due
 * posizioni per lato: la carta normale e la carta in teca (versione gradata, più grande e più in alto: la Leggendaria
 * dell'avversario nella partita del 10/10 delle 02:17). Vale quella riconosciuta con la correlazione più alta.
 */
export const VS_CARDS: Record<Side, readonly Rect[]> = {
  me: [
    { x: 717 / SW, y: 828 / SH, w: 178 / SW, h: 260 / SH },
    { x: 706 / SW, y: 806 / SH, w: 204 / SW, h: 293 / SH },
  ],
  opp: [
    { x: 1105 / SW, y: 828 / SH, w: 178 / SW, h: 260 / SH },
    { x: 1094 / SW, y: 806 / SH, w: 204 / SW, h: 293 / SH },
  ],
};

/**
 * Il nome dell'avversario nella schermata VS, in basso a destra sotto il ritratto (14/10/2026, per riconoscere i bot:
 * shared/botNames.ts). Il nome è in corsivo: prima dell'OCR il ritaglio si raddrizza (`VS_NAME_SHEAR`) e si ingrandisce
 * (`VS_NAME_SCALE`). Misurato sui fotogrammi del 10–12/10 (2560 × 1440, playtest in italiano): con questi valori l'OCR
 * di Windows ha letto "BIG BOB", "ANDRA" e "(BOT)" dei boss; senza raddrizzare leggeva "ANDU".
 */
export const VS_OPP_NAME: Rect = { x: 0.77, y: 0.885, w: 0.23, h: 0.055 };
export const VS_NAME_SHEAR = 0.25;
export const VS_NAME_SCALE = 2;

/**
 * La lega sopra il **mio** ritratto nella schermata VS (22/10/2026, per la coda: src/lib/tracker/queue.ts). C'è solo
 * nelle classificate ("IRON II", lettere rosa chiaro con il bordo scuro sullo sfondo verde acqua); nelle altre partite lì
 * c'è lo sfondo o un pezzo del personaggio. Misurata sulle schermate VS del 10–12/10 (2560 × 1440): la scritta sta fra
 * il 70,5% e il 74% dell'altezza, centrata sul ritratto; la zona è larga per le leghe dal nome lungo. Sui pixel veri
 * l'OCR di Windows legge la scritta solo **nera su bianco** (`leagueInk`) e **piccola** (ritaglio alto `LEAGUE_TEXT_H`
 * pixel, testo di circa 25): al doppio della misura o con i colori del gioco non legge niente.
 */
export const VS_MY_LEAGUE: Rect = { x: 0.02, y: 0.695, w: 0.2, h: 0.057 };
export const LEAGUE_TEXT_H = 52;

/** Un pixel della scritta della lega (chiaro e caldo: le lettere sono rosa chiaro, lo sfondo verde acqua ha poco rosso). */
export const leagueInk = (r: number, g: number, b: number): boolean => r > 150 && g > 110 && b > 100;

/** Il ritaglio della lega reso nero su bianco per l'OCR (RGBA, sul posto). */
export function inkOnWhite(data: Uint8ClampedArray | Uint8Array): void {
  for (let i = 0; i + 3 < data.length; i += 4) {
    const v = leagueInk(data[i], data[i + 1], data[i + 2]) ? 0 : 255;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
}

/** L'area 16:9 del gioco dentro l'immagine (centrata: bande nere ai lati o sopra e sotto). */
export function gameArea(width: number, height: number): Rect {
  const target = 16 / 9;
  if (width / height > target) {
    const w = height * target;
    return { x: (width - w) / 2, y: 0, w, h: height };
  }
  const h = width / target;
  return { x: 0, y: (height - h) / 2, w: width, h };
}

/* ---------- finestre di qualunque forma (11/10/2026) ---------- */

/**
 * Il gioco non mette bande nere: in finestra (che il giocatore stira come vuole) e su schermi non 16:9 riempie tutta
 * l'area. Misure dell'11/10 sul playtest con tre forme (2560 × 1440 a schermo intero, finestre 2042 × 853 e 1160 × 869):
 * - **il tabellone è 3D** (spazi, carte e pannello del mana): cambia solo scala, sempre centrato sull'area interna della
 *   finestra. La scala è la larghezza `S` dell'area 16:9 "virtuale" dove valgono le posizioni misurate a 2560 × 1440:
 *   S/H = 1,405 a 4:3 (1,335), 16/9 a 16:9, 2,062 a 2,39:1; in mezzo e oltre si interpola sui logaritmi (`BOARD_SCALE`);
 * - **l'interfaccia 2D** (scritte, stendardo di fine partita) cresce con l'altezza: area 16:9 alta come la finestra e
 *   centrata, che su una finestra stretta esce dai lati;
 * - **la schermata VS** sta tutta dentro la finestra e appoggiata in basso: area 16:9 più grande che ci entra, allineata
 *   al fondo (partita online in una finestra 4:3 dell'11/10: Leggendarie al pixel).
 * Con lo schermo 16:9 tutte e due coincidono con l'immagine intera, come prima.
 */
export const BOARD_SCALE: readonly (readonly [number, number])[] = [
  // [rapporto larghezza/altezza dell'area interna, S/H]
  [1160 / 869, 1221 / 869],
  [16 / 9, 16 / 9],
  [2042 / 853, 1759 / 853],
];

/** S/H del tabellone per un'area interna di rapporto `r` (interpolazione lineare sui logaritmi, fuori dai punti la pendenza degli estremi). */
export function boardScale(r: number): number {
  const pts = BOARD_SCALE.map(([a, k]) => [Math.log(a), Math.log(k)] as const);
  const x = Math.log(r);
  let i = 0;
  while (i < pts.length - 2 && x > pts[i + 1][0]) i++;
  const [x0, y0] = pts[i];
  const [x1, y1] = pts[i + 1];
  return Math.exp(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0));
}

export type Layout = { content: Rect; board: Rect; ui: Rect; vs: Rect };

/** Le due aree 16:9 "virtuali" per un'area interna della finestra (in pixel dell'immagine). */
export function layoutFor(content: Rect): Layout {
  const cx = content.x + content.w / 2;
  const cy = content.y + content.h / 2;
  const centered = (w: number): Rect => ({ x: cx - w / 2, y: cy - (w * 9) / 32, w, h: (w * 9) / 16 });
  const vsW = Math.min(content.w, (content.h * 16) / 9);
  const vs = { x: cx - vsW / 2, y: content.y + content.h - (vsW * 9) / 16, w: vsW, h: (vsW * 9) / 16 };
  return { content, board: centered(content.h * boardScale(content.w / content.h)), ui: centered((content.h * 16) / 9), vs };
}

/**
 * L'area interna di una finestra ripresa: la ripresa di una finestra di Windows comprende la barra del titolo (45 px al
 * 150%) e un bordo di 1–2 px. La barra è una fascia uniforme e **grigia** in alto (tema chiaro 244,244,244, scuro, o con
 * la tinta Mica: 230,251,246); a schermo intero (`fullscreen`: l'immagine è grande come uno schermo) non c'è e l'area è
 * l'immagine intera. Il grigio serve perché anche il gioco ha fasce uniformi in alto (dissolvenze, caricamenti: il
 * 11/10 un fotogramma a schermo intero su cinque, viola, menta o rosso, sembrava una barra); chi ha il colore d'accento
 * sulle barre del titolo resta con l'immagine intera.
 */
export function windowContent(img: Img, fullscreen: boolean): Rect {
  const W = img.width;
  const H = img.height;
  const full = { x: 0, y: 0, w: W, h: H };
  if (fullscreen || W < 200 || H < 200) return full;
  const ch = img.channels;
  const row = (y: number) => {
    const lo = [255, 255, 255];
    const hi = [0, 0, 0];
    const sum = [0, 0, 0];
    let n = 0;
    // il centro della barra: il titolo sta a sinistra, i tasti a destra
    for (let x = Math.round(W * 0.3); x < W * 0.7; x += 3, n++)
      for (let c = 0; c < 3; c++) {
        const v = img.data[(y * W + x) * ch + c];
        lo[c] = Math.min(lo[c], v);
        hi[c] = Math.max(hi[c], v);
        sum[c] += v;
      }
    return { mean: sum.map((s) => s / (n || 1)), spread: Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) };
  };
  const ref = row(3);
  const [r0, g0, b0] = ref.mean;
  if (ref.spread > 24 || Math.max(r0, g0, b0) - Math.min(r0, g0, b0) > 28) return full;
  const maxBar = Math.min(90, Math.round(H * 0.15));
  let y = 4;
  for (; y < maxBar; y++) {
    const r = row(y);
    // il gioco comincia dove cambia tutto: le ultime righe della barra variano un poco (tinta Mica, e nei fotogrammi
    // salvati in JPEG la compressione sbava il confine), il gioco sotto è un'altra cosa
    if (r.spread > 48 || r.mean.some((m, c) => Math.abs(m - ref.mean[c]) > 40)) break;
  }
  if (y < 18 || y >= maxBar) return full;
  const border = Math.max(1, Math.round(y / 22));
  return { x: border, y, w: W - 2 * border, h: H - y - border };
}

/** Un rettangolo dentro un altro (frazioni → pixel). */
export function inside(outer: Rect, inner: Rect): Rect {
  return { x: outer.x + inner.x * outer.w, y: outer.y + inner.y * outer.h, w: inner.w * outer.w, h: inner.h * outer.h };
}

/** Griglia `VEC × VEC` dei colori medi di un rettangolo in pixel, senza media e di lunghezza 1. */
export function artVector(img: Img, r: Rect): Float32Array {
  const out = new Float32Array(VEC_LEN);
  const x0 = Math.max(0, Math.round(r.x));
  const y0 = Math.max(0, Math.round(r.y));
  const x1 = Math.min(img.width, Math.round(r.x + r.w));
  const y1 = Math.min(img.height, Math.round(r.y + r.h));
  if (x1 - x0 < VEC || y1 - y0 < VEC) return out;
  const ch = img.channels;
  const d = img.data;
  for (let gy = 0; gy < VEC; gy++) {
    const ya = y0 + Math.floor(((y1 - y0) * gy) / VEC);
    const yb = y0 + Math.floor(((y1 - y0) * (gy + 1)) / VEC);
    for (let gx = 0; gx < VEC; gx++) {
      const xa = x0 + Math.floor(((x1 - x0) * gx) / VEC);
      const xb = x0 + Math.floor(((x1 - x0) * (gx + 1)) / VEC);
      let r0 = 0;
      let g0 = 0;
      let b0 = 0;
      for (let y = ya; y < yb; y++) {
        let p = (y * img.width + xa) * ch;
        for (let x = xa; x < xb; x++, p += ch) {
          r0 += d[p];
          g0 += d[p + 1];
          b0 += d[p + 2];
        }
      }
      const n = (yb - ya) * (xb - xa) || 1;
      const o = (gy * VEC + gx) * 3;
      out[o] = r0 / n;
      out[o + 1] = g0 / n;
      out[o + 2] = b0 / n;
    }
  }
  return normalize(out);
}

/** Toglie la media e porta a lunghezza 1 (un vettore piatto, tutto dello stesso colore, resta a zero). */
export function normalize(v: Float32Array): Float32Array {
  let mean = 0;
  for (let i = 0; i < v.length; i++) mean += v[i];
  mean /= v.length || 1;
  let norm = 0;
  for (let i = 0; i < v.length; i++) {
    v[i] -= mean;
    norm += v[i] * v[i];
  }
  norm = Math.sqrt(norm);
  if (norm < 1e-6) return v.fill(0);
  for (let i = 0; i < v.length; i++) v[i] /= norm;
  return v;
}

/** `variant`: riferimento preso dall'immagine di una variante del sito (`VARIANT_ART`), vale solo in seconda battuta. */
export type CardRef = { key: string; v: Float32Array; variant?: true };
export type Match = { key: string | null; score: number; margin: number; best: string | null };

/**
 * Soglie per i riferimenti delle varianti (10/11/2026): stesso minimo, distacco più alto. Rilettura dei 24.283 fotogrammi
 * del 10–12/10: le Aladdin ALPHA vere stavano a 0,45–0,67 di distacco (una a 0,28), le carte ingrandite durante le
 * animazioni lette come la promo di Sandman a 0,20–0,27.
 */
export const VARIANT_ACCEPT = { min: 0.5, margin: 0.3 } as const;

/** I riferimenti di `card-art-variants.json`, segnati come varianti. */
export const variantRefs = (refs: readonly CardRef[]): CardRef[] => refs.map((r) => ({ ...r, variant: true as const }));

/**
 * La carta più somigliante; `key` è null se non supera le soglie (spazio vuoto, dorso, carta coperta a metà). Una carta
 * può avere più riferimenti (l'immagine del sito e le versioni ALPHA di `card-art-extra.json`): il distacco si misura
 * dalla migliore carta **diversa**, altrimenti due versioni della stessa carta si annullerebbero a vicenda.
 * I riferimenti delle varianti (`variant`) entrano solo se senza di loro non si riconosce niente, e con `VARIANT_ACCEPT`:
 * così non tolgono il distacco alle letture che c'erano già (rilettura del 10/11: Mary, Scarecrow e altre 190 letture
 * sparivano mettendole tutte insieme).
 */
export function bestMatch(v: Float32Array, refs: readonly CardRef[]): Match {
  let baseRefs = withoutVariants.get(refs);
  if (!baseRefs) withoutVariants.set(refs, (baseRefs = refs.filter((r) => !r.variant)));
  if (baseRefs.length === refs.length) return bestOf(v, refs);
  const base = bestOf(v, baseRefs);
  if (base.key) return base;
  // se la migliore è l'immagine base di una carta, il distacco con le varianti non è più alto di quello appena scartato:
  // passa solo una lettura vinta da una variante
  const all = bestOf(v, refs);
  return all.best && all.score >= VARIANT_ACCEPT.min && all.margin >= VARIANT_ACCEPT.margin ? { ...all, key: all.best } : base;
}
const withoutVariants = new WeakMap<readonly CardRef[], readonly CardRef[]>();

function bestOf(v: Float32Array, refs: readonly CardRef[]): Match {
  let best: CardRef | null = null;
  let s1 = -Infinity;
  let s2 = -Infinity;
  for (const ref of refs) {
    let s = 0;
    for (let i = 0; i < VEC_LEN; i++) s += v[i] * ref.v[i];
    if (s > s1) {
      if (best && best.key !== ref.key) s2 = s1;
      s1 = s;
      best = ref;
    } else if (s > s2 && ref.key !== best?.key) s2 = s;
  }
  if (!best) return { key: null, score: 0, margin: 0, best: null };
  const margin = s1 - (Number.isFinite(s2) ? s2 : 0);
  return { key: s1 >= ACCEPT.min && margin >= ACCEPT.margin ? best.key : null, score: s1, margin, best: best.key };
}

/** Le carte nei 18 spazi del tabellone, nell'ordine di `BOARD_SLOTS`. */
export function readBoard(img: Img, refs: readonly CardRef[], area: Rect = gameArea(img.width, img.height)): Match[] {
  return BOARD_SLOTS.map((s) => bestMatch(artVector(img, inside(inside(area, s.rect), ART_IN_SLOT)), refs));
}

/** Chiave di gioco di una Leggendaria (C00176_MC, C00042_SC): come `isLegendaryKey` di src/lib/tracker/replay.ts. */
const LEGENDARY_KEY = /_[A-Z]C(?:_V\d+)?$/;

/**
 * Le due Leggendarie della schermata VS (key null: non è la schermata VS o non si riconosce). Il confronto resta con
 * tutte le carte, ma vale solo se la più somigliante è una Leggendaria: il 19/10/2026 la magia Defense Matrix è entrata
 * nelle statistiche della patch 0.7 come Leggendaria avversaria.
 */
export function readVersus(img: Img, refs: readonly CardRef[], area: Rect = gameArea(img.width, img.height)): Record<Side, Match> {
  const at = (side: Side): Match => {
    const all = VS_CARDS[side]
      .map((r) => bestMatch(artVector(img, inside(inside(area, r), ART_IN_CARD)), refs))
      .map((m) => (m.key && !LEGENDARY_KEY.test(m.key) ? { ...m, key: null } : m));
    return all.filter((m) => m.key).sort((a, b) => b.score - a.score)[0] ?? all[0];
  };
  return { me: at("me"), opp: at("opp") };
}

/**
 * La Leggendaria dell'avversario nella schermata "STARTING HAND – Keep or Replace Cards" (10/11/2026). Il gioco non ha
 * più la schermata VS: dopo il caricamento mostra la mano iniziale da tenere o cambiare e, in alto a destra, la carta
 * dell'avversario con la scritta "Opponent's Legendary"; la mia non c'è (si sa dal mazzo). Misurata sulla diretta di
 * OrdinaryHarry del 10/11 (1920 × 1080, Dr. Frank: 0,81 con distacco 0,49 nei 3 fotogrammi in cui la carta è ferma);
 * prima dell'aggiornamento la Leggendaria avversaria non si leggeva mai.
 */
export const START_OPP_LEGENDARY: Rect = { x: 1680 / 1920, y: 88 / 1080, w: 188 / 1920, h: 274 / 1080 };
/** Soglie più alte del solito: una lettura falsa farebbe cominciare una partita nuova (`splitMatches`). */
export const START_ACCEPT = { min: 0.7, margin: 0.3 } as const;

/** La Leggendaria dell'avversario nella schermata della mano iniziale (key null se non c'è). Da chiamare fuori dal tabellone. */
export function readStartLegendary(img: Img, refs: readonly CardRef[], area: Rect = gameArea(img.width, img.height)): Match {
  const m = bestMatch(artVector(img, inside(inside(area, START_OPP_LEGENDARY), ART_IN_CARD)), refs);
  return m.key && LEGENDARY_KEY.test(m.key) && m.score >= START_ACCEPT.min && m.margin >= START_ACCEPT.margin ? m : { ...m, key: null };
}

/* ---------- riferimenti: vettori delle carte del sito, in un JSON compatto (scripts/card-art.mjs) ---------- */

/** Un vettore in 1200 byte (int8, scala su 127) e base64: le correlazioni cambiano di meno di 0,001. */
export function packVector(v: Float32Array): string {
  let max = 0;
  for (let i = 0; i < v.length; i++) max = Math.max(max, Math.abs(v[i]));
  const bytes = new Uint8Array(v.length);
  for (let i = 0; i < v.length; i++) bytes[i] = (Math.round((v[i] / (max || 1)) * 127) + 256) % 256;
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}

export function unpackVector(b64: string): Float32Array {
  const s = atob(b64);
  const v = new Float32Array(s.length);
  for (let i = 0; i < s.length; i++) {
    const b = s.charCodeAt(i);
    v[i] = b > 127 ? b - 256 : b;
  }
  return normalize(v);
}

/**
 * I riferimenti da un JSON: una stringa per carta (`card-art.json`, dalle immagini del sito) o più stringhe
 * (`card-art-extra.json`, dal 12/10/2026: le versioni ALPHA viste in partita, vedi `EXTRA_ART`).
 */
export function loadRefs(...tables: Record<string, string | readonly string[]>[]): CardRef[] {
  return tables
    .flatMap((table) => Object.entries(table).flatMap(([key, b64]) => (Array.isArray(b64) ? b64 : [b64]).map((b) => [key, b] as const)))
    .filter(([, b64]) => typeof b64 === "string" && b64.length > 0)
    .map(([key, b64]) => ({ key, v: unpackVector(b64) }))
    .filter((r) => r.v.length === VEC_LEN);
}

/**
 * Le carte in versione ALPHA (12/10/2026): nel gioco hanno un'illustrazione diversa, che esce dalla cornice, e la
 * scritta "ALPHA" fra le statistiche; con i soli riferimenti del sito lo scanner non le riconosceva (Piglet ALPHA
 * dell'avversario in 2 fotogrammi su 701, partita dell'11/10). `card-art-extra.json` ha per ogni carta i vettori presi
 * dai fotogrammi delle partite di Pierluigi (solo i 20 × 20 colori medi: nessuna immagine del gioco nel repo), un
 * gruppo di letture simili per ogni posa, con il nome dato guardando un esemplare. Ci sono anche due carte normali che
 * in qualche posa non passavano le soglie (Merry Man, Shield Maiden). Da allungare quando compaiono altre ALPHA:
 * docs/tracker.md, "Carte ALPHA".
 */
export const EXTRA_ART = "card-art-extra.json";

/**
 * Le varianti delle carte (10/11/2026; Pierluigi: "sul tracker dobbiamo aggiungere le varianti carta, ho visto uno
 * streamer giocare la Dracula variante e non è stata riconosciuta"). `card-art-variants.json` ha, per la chiave della
 * carta base, i vettori presi dalle immagini delle varianti che il sito ha già (`scripts/card-art.mjs`):
 * - le varianti ALPHA del pacco creator (`public/cards/alt/`, manifest `src/lib/data/card-variants.json`): carte a tutta
 *   illustrazione, senza la cornice bianca del sito;
 * - le promo Alpha del Kickstarter (`public/media/kickstarter/promos/`, `src/lib/kickstarterPromos.ts`), tranne i
 *   "Character Profile", che non sono carte: la carta sta dentro una teca da collezione (`SLAB_CARD`).
 * Prova del 10/11 sulla Big Bad Wolf ALPHA, l'unica che c'è sia fra le varianti del sito sia fra le pose viste in partita
 * (`card-art-extra.json`): correlazione 0,05 con l'immagine base del sito, 0,90–0,91 con la variante, distacco 0,66–0,70.
 */
export const VARIANT_ART = "card-art-variants.json";
/**
 * Le stesse varianti con l'inquadratura delle carte della mano (`ART_IN_HAND`): gli spettatori di OrdinaryHarry il 10/11
 * ("Dracula card with the skin doesn't work") passavano il mouse sulla sua mano nell'estensione Twitch.
 */
export const VARIANT_HAND_ART = "card-art-variants-hand.json";
/**
 * Skin che il sito non ha, imparate dai fotogrammi (solo i 20 × 20 colori medi, nessuna immagine del gioco nel repo),
 * nella mano; si leggono come le varianti (`variantRefs`). Dal 10/11/2026: la Dracula dorata "TOP 8" (premio dei
 * tornei) di OrdinaryHarry, 4 pose dalla sua diretta (fotogrammi 1–59, mano da 3 a 6 carte, 1920 × 1080). Prova sui 49
 * fotogrammi dopo: Dracula in tutti. Sul tabellone e nella schermata VS non c'è ancora: Harry non l'ha giocata.
 */
export const SKIN_HAND_ART = "card-art-skins-hand.json";
/** La carta dentro l'immagine di una variante ALPHA (bordi arrotondati compresi); l'illustrazione poi è `ART_IN_CARD`. */
export const VARIANT_CARD: Rect = { x: 0.04, y: 0.03, w: 0.92, h: 0.97 };
/** La carta dentro la teca di una promo del Kickstarter (misurata su Dracula, 480 × 770; vale per tutte le 28 teche). */
export const SLAB_CARD: Rect = { x: 47 / 480, y: 147 / 770, w: 390 / 480, h: 566 / 770 };

/* ---------- mana del giocatore: "attuale/massimo", da cui il round ---------- */

/**
 * Il testo del mana del giocatore (pannello "MANA DATA" a destra, in basso). Il massimo è il round + 1 in tutte le
 * partite del 10/10/2026 (3 al round 2, 6 al 5, 8 al 7, 10 al 9): carte che danno mana in più potrebbero spostarlo, e
 * `roundOf` lo dice solo come stima. Cifre bianche su fondo scuro, uguali in tutte le lingue del gioco.
 */
export const MANA_TEXT: Rect = { x: 1800 / SW, y: 578 / SH, w: 100 / SW, h: 36 / SH };
const GLYPH_W = 8;
const GLYPH_H = 12;
/** Modelli dei caratteri (8 × 12, "#" acceso) con il rapporto larghezza/altezza, presi dai fotogrammi del 10/10. */
const GLYPHS: readonly (readonly [string, number, string])[] = [
  ["/", 0.52, "....####|...#####|...####.|...####.|..####..|..####..|..####..|.####...|.####...|####....|####....|####...."],
  ["0", 1.0, "..####..|.#####..|#######.|###.###.|###..###|###..###|###..###|###..###|###..###|.#######|.######.|..#####."],
  ["1", 0.68, "#######.|#######.|#######.|..#####.|..#####.|...####.|...#####|...#####|...#####|...#####|...#####|...#####"],
  ["2", 1.04, ".####...|.######.|#######.|.##.###.|....###.|....###.|...####.|..####..|..###...|.#######|.#######|.#######"],
  ["3", 0.96, "#######.|#######.|#######.|...###..|..####..|..#####.|..######|.....###|.....###|.#######|########|.######."],
  ["4", 1.16, "..###...|..###...|..###...|.###....|.###....|.######.|###.###.|########|########|########|....###.|....###."],
  ["5", 0.96, "#######.|#######.|#######.|###.....|######..|#######.|########|....####|.....###|########|#######.|#######."],
  ["6", 1.0, "..#####.|.######.|.######.|####....|###.....|#######.|########|###..###|###..###|.###.###|.#######|..#####."],
  ["7", 1.0, "########|########|########|###.####|###.###.|....###.|....###.|....###.|...####.|...###..|...###..|...###.."],
  ["8", 1.04, ".####...|.######.|#######.|###.###.|###.###.|.######.|.######.|###..###|###..###|####.###|.######.|.######."],
  ["9", 1.0, ".####...|######..|#######.|###.###.|###..###|########|.#######|..##.###|.....###|.######.|.######.|.#####.."],
];
const GLYPH_BITS = GLYPHS.map(([ch, aspect, rows]) => ({ ch, aspect, bits: rows.replace(/\|/g, "").split("").map((c) => (c === "#" ? 1 : 0)) }));
/** Distanza massima (pixel diversi + differenza di proporzioni) per accettare un carattere. */
const GLYPH_MAX_DIST = 20;
const WHITE = 200;

/** Le macchie bianche del rettangolo (componenti connesse), alte almeno il 70% della più alta, da sinistra. */
function whiteGlyphs(img: Img, r: Rect): { bits: number[]; aspect: number }[] {
  const x0 = Math.max(0, Math.round(r.x));
  const y0 = Math.max(0, Math.round(r.y));
  const w = Math.min(img.width, Math.round(r.x + r.w)) - x0;
  const h = Math.min(img.height, Math.round(r.y + r.h)) - y0;
  if (w <= 0 || h <= 0) return [];
  const on = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const p = ((y0 + y) * img.width + x0 + x) * img.channels;
      on[y * w + x] = img.data[p] > WHITE && img.data[p + 1] > WHITE && img.data[p + 2] > WHITE ? 1 : 0;
    }
  const label = new Int32Array(w * h);
  const parts: { id: number; x0: number; x1: number; y0: number; y1: number }[] = [];
  for (let i = 0; i < w * h; i++) {
    if (!on[i] || label[i]) continue;
    const id = parts.length + 1;
    const part = { id, x0: w, x1: -1, y0: h, y1: -1 };
    const stack = [i];
    label[i] = id;
    while (stack.length) {
      const p = stack.pop()!;
      const x = p % w;
      const y = (p - x) / w;
      part.x0 = Math.min(part.x0, x);
      part.x1 = Math.max(part.x1, x);
      part.y0 = Math.min(part.y0, y);
      part.y1 = Math.max(part.y1, y);
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const q = yy * w + xx;
          if (on[q] && !label[q]) {
            label[q] = id;
            stack.push(q);
          }
        }
    }
    parts.push(part);
  }
  const tallest = Math.max(0, ...parts.map((p) => p.y1 - p.y0 + 1));
  if (tallest < 6) return [];
  return parts
    .filter((p) => p.y1 - p.y0 + 1 >= tallest * 0.7)
    .sort((a, b) => a.x0 - b.x0)
    .map((p) => {
      const pw = p.x1 - p.x0 + 1;
      const ph = p.y1 - p.y0 + 1;
      const bits: number[] = [];
      for (let gy = 0; gy < GLYPH_H; gy++)
        for (let gx = 0; gx < GLYPH_W; gx++) {
          const x = p.x0 + Math.floor((pw * (gx + 0.5)) / GLYPH_W);
          const y = p.y0 + Math.floor((ph * (gy + 0.5)) / GLYPH_H);
          bits.push(label[y * w + x] === p.id ? 1 : 0);
        }
      return { bits, aspect: pw / ph };
    });
}

/** Il carattere più vicino fra i modelli, o null. */
function readGlyph(g: { bits: number[]; aspect: number }): string | null {
  let best: string | null = null;
  let bd = Infinity;
  for (const t of GLYPH_BITS) {
    let d = Math.abs(t.aspect - g.aspect) * 40;
    for (let i = 0; i < t.bits.length; i++) if (t.bits[i] !== g.bits[i]) d++;
    if (d < bd) {
      bd = d;
      best = t.ch;
    }
  }
  return bd <= GLYPH_MAX_DIST ? best : null;
}

/** Il mana del giocatore ("3/6" → { current: 3, max: 6 }), null se il pannello non si legge. `at`: il testo da leggere. */
export function readMana(img: Img, area: Rect = gameArea(img.width, img.height), at: Rect = MANA_TEXT): { current: number; max: number } | null {
  const text = whiteGlyphs(img, inside(area, at)).map(readGlyph);
  if (text.some((c) => c === null)) return null;
  const m = /^(\d{1,2})\/(\d{1,2})$/.exec(text.join(""));
  if (!m) return null;
  const current = Number(m[1]);
  const max = Number(m[2]);
  return max >= 1 && max <= 20 && current <= max ? { current, max } : null;
}

/**
 * Il mana dell'avversario: lo stesso pannello "MANA DATA", in alto (tacca rossa; il mio è in basso, tacca azzurra), 182
 * punti più su del mio e un po' più largo, perché "10/10" non ci stava (11/10/2026 sera: il pannello a L degli
 * overlay copre quello del gioco e lo rimostra). Tarato sulla partita in classificata delle 17:26: "5/5", "0/8", "9/9",
 * "10/10" come nel gioco. I numeri sono "rimasto/massimo": a fine partita l'avversario a 0/10, io a 10/10.
 */
export const OPP_MANA_TEXT: Rect = { x: 1775 / SW, y: 396 / SH, w: 130 / SW, h: 36 / SH };

/**
 * La freccia "COMBAT DIRECTION" fra i due numeri del mana: trattini e punta azzurri. Il verso è il lato della punta,
 * dove si ammucchiano i pixel azzurri: sulle 16 sessioni salvate (2.220 fotogrammi con il pannello) la freccia era
 * sempre verso destra, picco all'85% della sua larghezza. Verso sinistra è la stessa misura specchiata, non ancora vista
 * in una partita (11/10/2026 sera).
 */
export const COMBAT_ARROW: Rect = { x: 1770 / SW, y: 470 / SH, w: 130 / SW, h: 32 / SH };

export function readDirection(img: Img, area: Rect = gameArea(img.width, img.height)): "left" | "right" | null {
  const r = inside(area, COMBAT_ARROW);
  const x0 = Math.max(0, Math.round(r.x));
  const x1 = Math.min(img.width, Math.round(r.x + r.w));
  const y0 = Math.max(0, Math.round(r.y));
  const y1 = Math.min(img.height, Math.round(r.y + r.h));
  if (x1 - x0 < 10 || y1 <= y0) return null;
  const cols = new Array<number>(x1 - x0).fill(0);
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const p = (y * img.width + x) * img.channels;
      if (img.data[p + 1] > 170 && img.data[p + 2] > 170 && img.data[p] < 140) cols[x - x0]++;
    }
  const first = cols.findIndex((c) => c > 0);
  const last = cols.length - 1 - [...cols].reverse().findIndex((c) => c > 0);
  // freccia intera: almeno metà del riquadro coperta e abbastanza pixel (scritte di danno o lampi la coprono)
  if (first < 0 || last - first < cols.length * 0.5 || cols.reduce((a, b) => a + b, 0) < (y1 - y0) * cols.length * 0.12) return null;
  const peak = cols.indexOf(Math.max(...cols));
  const at = (peak - first) / (last - first);
  return at >= 0.65 ? "right" : at <= 0.35 ? "left" : null;
}

/**
 * La mano dell'avversario: le sue carte coperte in alto al centro (12/10/2026, per le "carte rimanenti" del pannello a
 * L; Pierluigi: "va sostituito nel tracker avversario il counter viste con il counter carte rimanenti"). Il dorso cambia
 * con i cosmetici, quindi non si riconosce il disegno ma la fila: colonne con pixel chiari e saturi in `OPP_HAND`. Fino
 * a 4 carte la fila è larga 123 punti più 148 per ogni carta in più (misurato su tre partite dell'11–12/10: 123, 271,
 * 419, 567); da 5 si ferma a ~610 punti e le carte si stringono, e allora il numero è il passo con cui il profilo di
 * luminosità si ripete (autocorrelazione, la più alta fra 5 e 12 carte, con distacco). Null quando la fila non ha una
 * di queste forme (carte in movimento, inquadratura spostata).
 */
export const OPP_HAND: Rect = { x: 300 / SW, y: 15 / SH, w: 1400 / SW, h: 60 / SH };
const OPP_HAND_FIRST = 123;
const OPP_HAND_STEP = 148;
const OPP_HAND_FULL = { min: 595, max: 630 };

export function readOppHand(img: Img, ui: Rect = gameArea(img.width, img.height)): number | null {
  const r = inside(ui, OPP_HAND);
  const xa = Math.max(0, Math.round(r.x));
  const xb = Math.min(img.width, Math.round(r.x + r.w));
  const ya = Math.max(0, Math.round(r.y));
  const yb = Math.min(img.height, Math.round(r.y + r.h));
  if (xb - xa < 50 || yb - ya < 4) return null;
  const rows = Math.ceil((yb - ya) / 2);
  const on: boolean[] = [];
  for (let x = xa; x < xb; x++) {
    let n = 0;
    for (let y = ya; y < yb; y += 2) {
      const p = (y * img.width + x) * img.channels;
      const mx = Math.max(img.data[p], img.data[p + 1], img.data[p + 2]);
      const mn = Math.min(img.data[p], img.data[p + 1], img.data[p + 2]);
      if (mx > 150 && mx - mn > 70) n++;
    }
    on.push(n / rows > 0.25);
  }
  const first = on.indexOf(true);
  if (first < 0) return 0;
  const last = on.lastIndexOf(true);
  // larghezza nei punti di riferimento (2000 di larghezza per l'area dell'interfaccia)
  const w = ((last - first) / (xb - xa)) * OPP_HAND.w * SW;
  if (w < OPP_HAND_FULL.min) {
    const k = 1 + Math.round((w - OPP_HAND_FIRST) / OPP_HAND_STEP);
    return k >= 1 && Math.abs(w - (OPP_HAND_FIRST + (k - 1) * OPP_HAND_STEP)) < 22 ? k : null;
  }
  if (w > OPP_HAND_FULL.max) return null;
  const lum: number[] = [];
  for (let x = xa + first; x <= xa + last; x++) {
    let s = 0;
    let k = 0;
    for (let y = ya; y < yb; y += 2) {
      const p = (y * img.width + x) * img.channels;
      s += img.data[p] + img.data[p + 1] + img.data[p + 2];
      k++;
    }
    lum.push(s / k);
  }
  const mean = lum.reduce((a, b) => a + b, 0) / lum.length;
  const z = lum.map((v) => v - mean);
  const corr = (lag: number) => {
    let s = 0;
    let a = 0;
    let b = 0;
    for (let i = 0; i + lag < z.length; i++) {
      s += z[i] * z[i + lag];
      a += z[i] * z[i];
      b += z[i + lag] * z[i + lag];
    }
    return s / Math.sqrt(a * b || 1);
  };
  const scores: [number, number][] = [];
  for (let n = 5; n <= 12; n++) scores.push([n, corr(Math.round(lum.length / n))]);
  scores.sort((p, q) => q[1] - p[1]);
  return scores[0][1] >= 0.6 && scores[0][1] - scores[1][1] >= 0.1 ? scores[0][0] : null;
}

/** Il round stimato dal mana massimo (vedi `MANA_TEXT`). */
export const roundOf = (maxMana: number): number => maxMana - 1;

/* ---------- la mano e la vita (11/10/2026, overlay di Davdas: carte che si scuriscono quando si pescano) ---------- */

/**
 * La mano del giocatore in basso: carte intere affiancate, ognuna coperta a destra dalla seguente, quindi si confronta
 * solo la parte sinistra dell'illustrazione (`ART_IN_HAND`, riferimenti in `card-art-hand.json`) scorrendo una finestra
 * lungo la fascia. La mano è appoggiata in basso: la distanza dal fondo cresce con l'altezza della finestra, la larghezza
 * delle carte segue più o meno il tabellone; misurate nelle tre forme dell'11/10 (`HAND_SHAPE`, interpolate come
 * `BOARD_SCALE`). A 2560 × 1440 le sei carte di una mano del round 3 riconosciute tutte (0,62–0,88), 90 ms.
 */
export const ART_IN_HAND: Rect = { x: ART_IN_CARD.x, y: ART_IN_CARD.y, w: ART_IN_CARD.w * 0.6, h: ART_IN_CARD.h };
export const HAND_SHAPE: readonly (readonly [number, number, number])[] = [
  // [rapporto dell'area interna, larghezza della carta / H, distanza del bordo alto della carta dal fondo / H]
  [1160 / 869, 98 / 869, 201 / 869],
  [16 / 9, 213.8 / 1440, 343 / 1440],
  [2042 / 853, 137 / 853, 196 / 853],
];

function interpLog(table: readonly (readonly number[])[], col: number, r: number): number {
  const x = Math.log(r);
  let i = 0;
  while (i < table.length - 2 && x > Math.log(table[i + 1][0])) i++;
  const [x0, y0] = [Math.log(table[i][0]), Math.log(table[i][col])];
  const [x1, y1] = [Math.log(table[i + 1][0]), Math.log(table[i + 1][col])];
  return Math.exp(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0));
}

/** Larghezza, altezza e bordo alto (pixel) di una carta della mano per un'area interna. */
export function handGeometry(content: Rect): { w: number; h: number; top: number } {
  const r = content.w / content.h;
  const w = content.h * interpLog(HAND_SHAPE, 1, r);
  return { w, h: (w * 690) / 480, top: content.y + content.h - content.h * interpLog(HAND_SHAPE, 2, r) };
}

/** Le carte riconosciute nella mano, da sinistra (una carta coperta dal mouse o sollevata può mancare). */
export function readHand(img: Img, refs: readonly CardRef[], content: Rect): string[] {
  return readHandAt(img, refs, content).map((c) => c.key);
}

/**
 * La mano con la posizione di ogni carta (14/10/2026, per le zone dell'estensione Twitch; domanda di Davdas: "perché non
 * anche le carte in mano?"): `x` è il bordo sinistro della carta in frazione della larghezza dell'area interna.
 */
export function readHandAt(img: Img, refs: readonly CardRef[], content: Rect): { key: string; x: number }[] {
  if (!refs.length) return [];
  const g = handGeometry(content);
  const step = g.w * 0.04;
  const hits: { x: number; key: string | null; score: number }[] = [];
  for (let x = content.x + content.w * 0.12; x + g.w <= content.x + content.w * 0.88; x += step) {
    const m = bestMatch(artVector(img, inside({ x, y: g.top, w: g.w, h: g.h }, ART_IN_HAND)), refs);
    hits.push({ x, key: m.key, score: m.score });
  }
  const peaks = hits.filter((h, i) => h.key && h.score >= (hits[i - 1]?.score ?? 0) && h.score >= (hits[i + 1]?.score ?? 0));
  const kept: typeof hits = [];
  for (const p of peaks.sort((a, b) => b.score - a.score)) if (!kept.some((k) => Math.abs(k.x - p.x) < g.w * 0.45)) kept.push(p);
  return kept.sort((a, b) => a.x - b.x).map((k) => ({ key: k.key as string, x: Math.round(((k.x - content.x) / content.w) * 1000) / 1000 }));
}

/**
 * La vita degli eroi: i due segmenti frontali dell'anello sotto la miniatura (Pierluigi, 11/10: "sono 2 i segmenti della
 * vita e sono quelli frontali, si scuriscono quando vengono colpiti"). Fanno parte del tabellone 3D: centri e raggi in
 * frazioni dell'area del tabellone (x e raggio sulla larghezza, y sull'altezza), angoli in gradi (0 a destra, 90 in
 * basso). Acceso: più di metà dei punti luminosi (celeste o rosso) e media alta; spento: quasi nessuno e media bassa;
 * il resto (lampi bianchi, animazioni, carte trascinate sopra) non si legge. Misure su 3 partite del 10–11/10: acceso
 * 64–83% e media 196–228, spento 0–10% e media 40–65; la miniatura dell'eroe può coprire un pezzo di arco (Big Bob in
 * finestra 4:3: 47%), da cui la soglia del 35%.
 */
export const LIFE_RINGS: Record<Side, { x: number; y: number; r: number }> = {
  // l'anello è un'ellisse vista di sbieco: per i due archi frontali va meglio un cerchio più piccolo e più in basso
  // (ricerca dell'11/10 nelle tre forme: centro +1% dell'altezza, raggio × 0,9)
  me: { x: 219.6 / 2560, y: 992.9 / 1440, r: 91.8 / 2560 },
  opp: { x: 2274 / 2560, y: 314.4 / 1440, r: 94.5 / 2560 },
};
export const LIFE_SEGMENTS: readonly (readonly [number, number])[] = [
  [30, 75],
  [105, 145],
];

/** Segmenti di vita accesi per eroe (0–2), null se l'anello non si legge in questo fotogramma. */
export function readLife(img: Img, board: Rect): Record<Side, number | null> {
  const at = (side: Side): number | null => {
    const ring = LIFE_RINGS[side];
    const cx = board.x + ring.x * board.w;
    const cy = board.y + ring.y * board.h;
    const R = ring.r * board.w;
    let lit = 0;
    for (const [a0, a1] of LIFE_SEGMENTS) {
      let on = 0;
      let n = 0;
      let sum = 0;
      for (let a = a0; a <= a1; a += 3)
        for (const dr of [-0.08, -0.04, 0, 0.04, 0.08]) {
          const x = Math.round(cx + R * (1 + dr) * Math.cos((a * Math.PI) / 180));
          const y = Math.round(cy + R * (1 + dr) * Math.sin((a * Math.PI) / 180));
          if (x < 0 || y < 0 || x >= img.width || y >= img.height) return null;
          const p = (y * img.width + x) * img.channels;
          const mx = Math.max(img.data[p], img.data[p + 1], img.data[p + 2]);
          sum += mx;
          n++;
          if (mx > 190) on++;
        }
      const share = on / n;
      const mean = sum / n;
      if (mean > 245) return null;
      if (share >= 0.35 && mean >= 140) lit++;
      else if (!(share <= 0.12 && mean <= 120)) return null;
    }
    return lit;
  };
  return { me: at("me"), opp: at("opp") };
}

/* ---------- esito dallo stendardo di fine partita ---------- */

/**
 * Lo stendardo di fine partita (11/10/2026): testo bianco enorme su una fascia scura, con la parte alta dello schermo
 * scurita, e una pennellata **menta** per la vittoria ("VITTORIA!", "VICTORY!") o **magenta** per la sconfitta
 * ("SCONFITTA!"). Uguale nella demo e nel playtest, e il colore non dipende dalla lingua. Serve dove il gioco non
 * scrive l'esito sul PC: nel playtest le partite online e classificate non lasciano traccia nei file (solo le
 * "offline"). Soglie tarate l'11/10 su 3.700 fotogrammi (3 vittorie e 1 sconfitta della demo, 1 vittoria del
 * playtest): 53 stendardi su 55 riconosciuti, nessun esito sbagliato, l'unico falso stendardo (una dissolvenza) senza
 * colore e quindi senza esito. I conti si fanno su una griglia di 320 × 180 medie, come nella taratura. Parte alta
 * scura dal 60% (era 80%) dall'11/10, finestre: la sconfitta del playtest in una finestra larga ha la parte alta viola
 * (69–76%); riprovato su 5 sessioni, 4.900 fotogrammi: entrano solo stendardi veri, tutti con l'esito giusto.
 * Dall'11/10 sera anche senza la parte alta scura, se la scritta è piena (bianco ≥ 45%, fascia scura ≥ 25%): la
 * sconfitta di Pierluigi in classificata arrivava dopo l'animazione della Leggendaria dell'avversario, con lo sfondo
 * viola dietro (parte alta scura al 16–20%), e non si è registrata. Sui 8.194 fotogrammi di 16 sessioni (uno su due)
 * la regola nuova prende solo quei 29; il tabellone con molto bianco arriva al 29% di bianco o al 10% di scuro.
 */
export const BANNER = {
  text: { x: 0.04, y: 0.42, w: 0.92, h: 0.2 } as Rect,
  top: { x: 0.04, y: 0.05, w: 0.92, h: 0.2 } as Rect,
  swoosh: { x: 0, y: 0.25, w: 1, h: 0.53 } as Rect,
  minWhite: 20,
  minDark: 10,
  minTopDark: 60,
  /** senza la parte alta scura (sfondo di un'animazione): la scritta deve essere piena */
  fullWhite: 45,
  fullDark: 25,
  minColor: 0.3,
  colorRatio: 1.5,
} as const;
const GRID_W = 320;
const GRID_H = 180;

/**
 * Le medie di colore dell'area di gioco su una griglia 320 × 180 (RGB e, quarto valore, 1 se la cella cade dentro
 * l'immagine: su una finestra stretta l'area dell'interfaccia esce dai lati e quelle celle non si contano).
 */
function colorGrid(img: Img, area: Rect): Uint8Array {
  const out = new Uint8Array(GRID_W * GRID_H * 4);
  const ch = img.channels;
  const d = img.data;
  for (let gy = 0; gy < GRID_H; gy++) {
    const ya = Math.floor(area.y + (area.h * gy) / GRID_H);
    const yb = Math.max(ya + 1, Math.floor(area.y + (area.h * (gy + 1)) / GRID_H));
    for (let gx = 0; gx < GRID_W; gx++) {
      const xa = Math.floor(area.x + (area.w * gx) / GRID_W);
      const xb = Math.max(xa + 1, Math.floor(area.x + (area.w * (gx + 1)) / GRID_W));
      let r = 0;
      let g = 0;
      let b = 0;
      let n = 0;
      // ogni secondo pixel: la media cambia di poco e il conto si dimezza due volte
      for (let y = Math.max(0, ya); y < yb && y < img.height; y += 2)
        for (let x = Math.max(0, xa); x < xb && x < img.width; x += 2) {
          const p = (y * img.width + x) * ch;
          r += d[p];
          g += d[p + 1];
          b += d[p + 2];
          n++;
        }
      const o = (gy * GRID_W + gx) * 4;
      out[o] = n ? r / n : 0;
      out[o + 1] = n ? g / n : 0;
      out[o + 2] = n ? b / n : 0;
      out[o + 3] = n ? 1 : 0;
    }
  }
  return out;
}

/** Percentuale delle celle di un rettangolo (frazioni dell'area di gioco) che passano il controllo. */
function share(grid: Uint8Array, r: Rect, test: (r: number, g: number, b: number) => boolean): number {
  let c = 0;
  let n = 0;
  for (let y = Math.round(GRID_H * r.y); y < Math.round(GRID_H * (r.y + r.h)); y++)
    for (let x = Math.round(GRID_W * r.x); x < Math.round(GRID_W * (r.x + r.w)); x++) {
      const p = (y * GRID_W + x) * 4;
      if (!grid[p + 3]) continue;
      n++;
      if (test(grid[p], grid[p + 1], grid[p + 2])) c++;
    }
  return n ? (100 * c) / n : 0;
}

export type BannerFeatures = { white: number; dark: number; topDark: number; mint: number; magenta: number; yellow?: number };

export function bannerFeatures(img: Img, area: Rect = gameArea(img.width, img.height)): BannerFeatures {
  const g = colorGrid(img, area);
  return {
    white: share(g, BANNER.text, (r, gg, b) => r > 200 && gg > 200 && b > 200),
    dark: share(g, BANNER.text, (r, gg, b) => r + gg + b < 150),
    topDark: share(g, BANNER.top, (r, gg, b) => r + gg + b < 150),
    mint: share(g, BANNER.swoosh, (r, gg, b) => gg > 170 && b > 120 && r < 120 && gg - r > 90),
    magenta: share(g, BANNER.swoosh, (r, gg, b) => r > 170 && b > 100 && gg < 90 && r - gg > 110),
    yellow: share(g, BANNER.swoosh, (r, gg, b) => r > 190 && gg > 170 && b < 90),
  };
}

/** L'esito dalle misure dello stendardo: "W", "L" o null (niente stendardo, o colore incerto). */
export function resultFromBanner(f: BannerFeatures): "W" | "L" | null {
  if (f.white < BANNER.minWhite || f.dark < BANNER.minDark) return null;
  if (f.topDark < BANNER.minTopDark && (f.white < BANNER.fullWhite || f.dark < BANNER.fullDark)) return null;
  // la vittoria contro un boss ha la pennellata gialla ("BOSS SCONFITTO!", 12/10/2026): vale come la menta, e la sconfitta
  // deve battere tutte e due (nel passaggio la scritta del boss ha un alone rosso e blu letto come un po' di magenta)
  const yellow = f.yellow ?? 0;
  const win = Math.max(f.mint, yellow);
  if (win >= BANNER.minColor && win > f.magenta * BANNER.colorRatio) return "W";
  if (f.magenta >= BANNER.minColor && f.magenta > win * BANNER.colorRatio) return "L";
  return null;
}

export const readResult = (img: Img, area: Rect = gameArea(img.width, img.height)): "W" | "L" | null => resultFromBanner(bannerFeatures(img, area));

/* ---------- le magie: il riquadro in alto a sinistra (13/10/2026) ---------- */

/**
 * Le magie non restano sul tabellone: il gioco le mostra nel riquadro grande in alto a sinistra, con la cornice ad angoli
 * tagliati, mentre si rivelano (le mie e quelle dell'avversario) e mentre scelgo il bersaglio di una mia (Pierluigi,
 * 13/10/2026: "dobbiamo leggere le spell e sappiamo che vengono visualizzate in alto a sinistra"). L'illustrazione del
 * riquadro è un'inquadratura più stretta di quella del sito (`ART_IN_PREVIEW`, cercata sulle partite del 10–12/10:
 * Searing Light 0,91 e Legion of the Dead 0,84 con distacco 0,44–0,51 da ogni altra carta). Il riquadro entra
 * scorrendo e sta più a sinistra nella demo che nel playtest (−40/−50 punti contro 0), quindi la lettura prova
 * qualche posizione (`SPELL_SHIFTS`) solo con le magie (chiavi `_S…`) e poi misura il distacco da tutte le carte.
 * Sui fotogrammi del 10–12/10: 22 magie diverse, 0,61–0,90 con distacco 0,15–0,47; sotto `SPELL_ACCEPT` niente.
 */
export const ART_IN_PREVIEW: Rect = { x: 40 / 480, y: 30 / 690, w: 395 / 480, h: 245 / 690 };
export const SPELL_PANEL: Rect = { x: 82 / SW, y: 168 / SH, w: 253 / SW, h: 150 / SH };
export const SPELL_SHIFTS: readonly (readonly [number, number])[] = [-50, -40, -30, -20, -10, 0].flatMap((dx) => [-5, 5].map((dy) => [dx, dy] as const));
export const SPELL_ACCEPT = { min: 0.6, margin: 0.15 } as const;
export const PREVIEW_ART = "card-art-preview.json";
/** Le magie fra le chiavi del gioco: "_SB" e "_SC" (le Leggendarie magia come Legion of the Dead e Mirror Mirror). */
export const isSpellKey = (key: string): boolean => /_S[BC]$/.test(key);

/** L'area interna non è 16:9 (finestra o schermo di altre proporzioni) oltre questa tolleranza sul rapporto. */
export const ASPECT_TOLERANCE = 0.02;
const off169 = (content: Rect | undefined): content is Rect => Boolean(content && content.h > 0 && Math.abs(content.w / content.h - 16 / 9) > ASPECT_TOLERANCE);

/**
 * Dove cercare l'illustrazione del riquadro delle magie. Con l'area 16:9 le posizioni di sempre (`SPELL_SHIFTS`).
 * Fuori dal 16:9 (19/11/2026) il riquadro **sta attaccato al bordo sinistro della finestra**, non all'area 16:9
 * centrata: fotogrammi dell'11/10 in finestra 1164 × 916 (Bullseye trovata a x 52, y 180, larga 148: lo scanner cercava
 * fra x −128 e 67) e 2046 × 900 (Underworld Flare a x 96, y 176, larga 208: lo scanner cercava fra x 288 e 518). La
 * scala sta fra quella della larghezza e quella dell'altezza: si provano tutte e due e la media, con qualche spostamento.
 */
export function spellRects(ui: Rect, content?: Rect): Rect[] {
  const out = SPELL_SHIFTS.map(([dx, dy]) => inside(ui, { ...SPELL_PANEL, x: SPELL_PANEL.x + dx / SW, y: SPELL_PANEL.y + dy / SH }));
  if (!off169(content)) return out;
  const sw = content.w / SW;
  const sh = content.h / SH;
  for (const s of [sw, sh, Math.sqrt(sw * sh)])
    for (let dx = -40; dx <= 60; dx += 20)
      for (let dy = -20; dy <= 100; dy += 20)
        out.push({ x: content.x + (SPELL_PANEL.x * SW + dx) * s, y: content.y + (SPELL_PANEL.y * SH + dy) * s, w: SPELL_PANEL.w * SW * s, h: SPELL_PANEL.h * SH * s });
  return out;
}

export function readSpell(img: Img, refs: readonly CardRef[], ui: Rect = gameArea(img.width, img.height), content?: Rect): string | null {
  let best: { m: Match; v: Float32Array } | null = null;
  const spells = refs.filter((r) => isSpellKey(r.key));
  const tried: { r: Rect; score: number }[] = [];
  for (const r of spellRects(ui, content)) {
    const v = artVector(img, r);
    const m = bestMatch(v, spells);
    tried.push({ r, score: m.score });
    if (!best || m.score > best.m.score) best = { m, v };
  }
  // fuori dal 16:9 la griglia è larga (passi di 20 punti) e un'illustrazione a cerchi come Bullseye perde metà della
  // correlazione per 4 pixel (0,48 contro 0,89 nella finestra 1164 × 916): le 3 posizioni migliori si rifiniscono
  if (off169(content)) {
    const s = content.h / SH;
    for (const { r } of tried.sort((a, b) => b.score - a.score).slice(0, 3))
      for (const k of [0.95, 1, 1.05])
        for (let dx = -10; dx <= 10; dx += 2.5)
          for (let dy = -10; dy <= 10; dy += 2.5) {
            const v = artVector(img, { x: r.x + dx * s, y: r.y + dy * s, w: r.w * k, h: r.h * k });
            const m = bestMatch(v, spells);
            if (m.score > best!.m.score) best = { m, v };
          }
  }
  if (!best || best.m.score < SPELL_ACCEPT.min) return null;
  const all = bestMatch(best.v, refs);
  return all.best && isSpellKey(all.best) && all.score >= SPELL_ACCEPT.min && all.margin >= SPELL_ACCEPT.margin ? all.best : null;
}

/**
 * La fase del round dal tasto in basso a destra: "PRONTO" (pianificazione) ha l'anello verde, "RIVELAZIONE" no. Sui
 * fotogrammi con una magia nel riquadro: 0 di verde in 712, 0,04–0,16 negli altri 155 (tutti col bersaglio di una mia
 * magia). Serve a non contare come giocate dell'avversario le mie magie mostrate mentre scelgo il bersaglio.
 */
export const ROUND_BUTTON: Rect = { x: 1730 / SW, y: 870 / SH, w: 245 / SW, h: 215 / SH };
export const PLAN_GREEN = 0.03;

/**
 * `content` (19/11/2026): fuori dal 16:9 il tasto sta attaccato al bordo destro della finestra (come il riquadro delle
 * magie a quello sinistro): nella finestra 1164 × 916 dell'11/10 l'area centrata lo cercava quasi tutto fuori
 * dall'immagine e la fase era "rivelazione" in tutti i 465 fotogrammi col tabellone, "PRONTO" verde compreso.
 */
export function readPhase(img: Img, ui: Rect = gameArea(img.width, img.height), content?: Rect): "plan" | "reveal" {
  const r = inside(off169(content) ? { ...ui, x: content.x + content.w - ui.w } : ui, ROUND_BUTTON);
  let n = 0;
  let t = 0;
  for (let y = Math.max(0, Math.round(r.y)); y < Math.min(img.height, r.y + r.h); y += 2)
    for (let x = Math.max(0, Math.round(r.x)); x < Math.min(img.width, r.x + r.w); x += 2) {
      const p = (y * img.width + x) * img.channels;
      const red = img.data[p];
      const g = img.data[p + 1];
      const b = img.data[p + 2];
      t++;
      if (g > 150 && g > red + 30 && g > b + 30) n++;
    }
  return t && n / t >= PLAN_GREEN ? "plan" : "reveal";
}
