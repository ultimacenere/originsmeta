/**
 * Lo stato dello schermo per l'overlay della v0.9 (Tracker V2.0, 17/11/2026): `StreamOverlay\state.json`, che il gioco
 * riscrive al massimo una volta al secondo quando CompanionFiles.ini lo accende (guida di Koin "Stream Overlay Feed",
 * schema 1). Dice quali carte sono a schermo e dove, in frazioni della finestra del gioco: l'estensione Twitch ci mette
 * sopra le zone di passaggio al posto degli spazi fissi dello scanner, anche per la mano, le magie e gli eroi.
 *
 * Funzioni pure, test in streamState.test.ts. Regole della guida: `match` null = fra due partite, niente; `hidden` true
 * = il tabellone non è a schermo, niente; documento fermo (stesso `seq` e `utc`) da circa 30 secondi = gioco chiuso o
 * bloccato, niente (lo controlla chi legge il file, `STALE_MS`). Chiavi e valori sconosciuti si ignorano.
 */

/** Dopo quanto un documento che non cambia vale fermo (la guida: il gioco lo riscrive almeno ogni 10 s in partita). */
export const STALE_MS = 30_000;
/** Carte al massimo nello stato dal vivo (tabellone 18, mano 12, magie, eroi): resta sotto i 5 KB di Twitch. */
export const STREAM_MAX_CARDS = 40;

/** Zona compatta per lo stato dal vivo: chiave della variante, lato (0 io, 1 avversario), zona, rettangolo (‰). */
export type StreamZone = [key: string, side: 0 | 1, zone: "b" | "h" | "s" | "c", x: number, y: number, w: number, h: number];

/**
 * Un luogo a schermo per lo stato dal vivo: chiave, corsia (0–2), rettangolo della targa del nome (millesimi), nome e
 * testo dal registro della partita (matchlog.ts, unityRichText), vuoti se il registro non li ha.
 */
export type StreamLoc = [key: string, lane: number, x: number, y: number, w: number, h: number, name: string, text: string];
export const LOC_NAME_MAX = 60;
export const LOC_TEXT_MAX = 300;

export type StreamDoc = {
  seq: number | null;
  utc: string | null;
  /** null fra due partite. */
  match: { id: string | null; round: number | null; phase: string | null } | null;
  aspect: number | null;
  hidden: boolean;
  zones: StreamZone[];
  /** I luoghi rivelati: chiave, corsia e rettangolo (nome e testo li aggiunge `withLocationText`). */
  locs: [key: string, lane: number, x: number, y: number, w: number, h: number][];
};

const ZONES: Record<string, StreamZone[2]> = { board: "b", hand: "h", spell: "s", commander: "c" };
const VARIANT_RE = /^C\d{5}_[A-Z]{2}(?:_V\d{5})?$/;
const frac = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(Math.min(1, Math.max(0, v)) * 1000) : null);

/** Il documento di state.json, o null se non ha la forma della guida. Solo carte vere (C00239_MB…), non eroi né torri. */
export function readStreamDoc(raw: unknown): StreamDoc | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const d = raw as Record<string, unknown>;
  if (d.game !== undefined && d.game !== "OriginsTCG") return null;
  const seq = typeof d.seq === "number" ? d.seq : null;
  const utc = typeof d.utc === "string" ? d.utc : null;
  const m = d.match && typeof d.match === "object" ? (d.match as Record<string, unknown>) : null;
  if (!m) return { seq, utc, match: null, aspect: null, hidden: false, zones: [], locs: [] };
  const zones: StreamZone[] = [];
  for (const c of Array.isArray(d.cards) ? (d.cards as Record<string, unknown>[]) : []) {
    if (!c || typeof c !== "object" || c.faceDown === true) continue;
    const key = typeof c.key === "string" && VARIANT_RE.test(c.key) ? c.key : null;
    const side = c.side === "player" ? 0 : c.side === "opponent" ? 1 : null;
    const zone = typeof c.zone === "string" ? ZONES[c.zone] : undefined;
    const r = Array.isArray(c.rect) && c.rect.length === 4 ? c.rect.map(frac) : null;
    if (!key || side === null || !zone || !r || r.some((v) => v === null)) continue;
    const [x, y, w, h] = r as number[];
    if (w <= 0 || h <= 0) continue;
    zones.push([key, side, zone, x, y, w, h]);
    if (zones.length >= STREAM_MAX_CARDS) break;
  }
  const locs: StreamDoc["locs"] = [];
  for (const l of Array.isArray(d.locations) ? (d.locations as Record<string, unknown>[]).slice(0, 3) : []) {
    const key = l && typeof l.key === "string" && /^LN\d{4}$/.test(l.key) ? l.key : null;
    const lane = l && Number.isInteger(l.lane) && (l.lane as number) >= 0 && (l.lane as number) <= 2 ? (l.lane as number) : null;
    const r = l && Array.isArray(l.rect) && l.rect.length === 4 ? l.rect.map(frac) : null;
    if (!key || lane === null || !r || r.some((v) => v === null)) continue;
    const [x, y, w, h] = r as number[];
    if (w > 0 && h > 0) locs.push([key, lane, x, y, w, h]);
  }
  return {
    seq,
    utc,
    match: { id: typeof m.id === "string" ? m.id : null, round: typeof m.round === "number" ? m.round : null, phase: typeof m.phase === "string" ? m.phase : null },
    aspect: typeof d.aspect === "number" && d.aspect > 0.5 && d.aspect < 5 ? d.aspect : null,
    hidden: d.hidden === true,
    zones,
    locs,
  };
}

/**
 * Le zone da mandare adesso, o null (fra due partite, tabellone non a schermo, documento fermo). `hideHand`: le carte
 * della mano dello streamer restano fuori (la guida consiglia di dargli la scelta).
 */
export function liveZones(doc: StreamDoc | null, changedAtMs: number, nowMs: number, opts: { hideHand?: boolean } = {}): { aspect: number | null; zones: StreamZone[]; locs: StreamDoc["locs"] } | null {
  if (!doc || !doc.match || doc.hidden || nowMs - changedAtMs > STALE_MS) return null;
  return { aspect: doc.aspect, zones: opts.hideHand ? doc.zones.filter((z) => z[2] !== "h") : doc.zones, locs: doc.locs };
}

/**
 * I luoghi a schermo con nome e testo del registro della stessa corsia (stessa chiave; se il registro non li ha, vuoti:
 * l'estensione mostra allora solo quello che sa). "log" sono i luoghi di MatchLogState, per corsia.
 */
export function withLocationText(locs: StreamDoc["locs"], log: readonly ({ key: string; name: string | null; text: string } | null)[]): StreamLoc[] {
  return locs.map(([key, lane, x, y, w, h]) => {
    const l = log[lane];
    const same = l && l.key === key;
    return [key, lane, x, y, w, h, same ? (l.name ?? "").slice(0, LOC_NAME_MAX) : "", same ? l.text.slice(0, LOC_TEXT_MAX) : ""];
  });
}

/** I luoghi letti dall'estensione: forma e limiti. Null se non validi. */
export function readLiveLocs(raw: unknown): StreamLoc[] | null {
  if (!Array.isArray(raw) || raw.length > 3) return null;
  const out: StreamLoc[] = [];
  for (const z of raw) {
    if (!Array.isArray(z) || z.length !== 8) return null;
    const [key, lane, x, y, w, h, name, text] = z as unknown[];
    const n = (v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 1000;
    if (typeof key !== "string" || !/^LN\d{4}$/.test(key) || !Number.isInteger(lane) || (lane as number) < 0 || (lane as number) > 2 || ![x, y, w, h].every(n)) return null;
    if (typeof name !== "string" || typeof text !== "string" || name.length > LOC_NAME_MAX || text.length > LOC_TEXT_MAX || /[<>]/.test(name + text)) return null;
    out.push([key, lane as number, x as number, y as number, w as number, h as number, name, text]);
  }
  return out;
}

/** Le stesse zone lette dall'estensione: forma e limiti, mai di più di `STREAM_MAX_CARDS`. Null se non valide. */
export function readLiveZones(raw: unknown): StreamZone[] | null {
  if (!Array.isArray(raw) || raw.length > STREAM_MAX_CARDS) return null;
  const out: StreamZone[] = [];
  for (const z of raw) {
    if (!Array.isArray(z) || z.length !== 7) return null;
    const [key, side, zone, x, y, w, h] = z as unknown[];
    const n = (v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 1000;
    if (typeof key !== "string" || !VARIANT_RE.test(key) || (side !== 0 && side !== 1) || !["b", "h", "s", "c"].includes(zone as string) || ![x, y, w, h].every(n)) return null;
    out.push([key, side, zone as StreamZone[2], x as number, y as number, w as number, h as number]);
  }
  return out;
}
