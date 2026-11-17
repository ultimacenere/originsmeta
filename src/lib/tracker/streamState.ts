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

export type StreamDoc = {
  seq: number | null;
  utc: string | null;
  /** null fra due partite. */
  match: { id: string | null; round: number | null; phase: string | null } | null;
  aspect: number | null;
  hidden: boolean;
  zones: StreamZone[];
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
  if (!m) return { seq, utc, match: null, aspect: null, hidden: false, zones: [] };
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
  return {
    seq,
    utc,
    match: { id: typeof m.id === "string" ? m.id : null, round: typeof m.round === "number" ? m.round : null, phase: typeof m.phase === "string" ? m.phase : null },
    aspect: typeof d.aspect === "number" && d.aspect > 0.5 && d.aspect < 5 ? d.aspect : null,
    hidden: d.hidden === true,
    zones,
  };
}

/**
 * Le zone da mandare adesso, o null (fra due partite, tabellone non a schermo, documento fermo). `hideHand`: le carte
 * della mano dello streamer restano fuori (la guida consiglia di dargli la scelta).
 */
export function liveZones(doc: StreamDoc | null, changedAtMs: number, nowMs: number, opts: { hideHand?: boolean } = {}): { aspect: number | null; zones: StreamZone[] } | null {
  if (!doc || !doc.match || doc.hidden || nowMs - changedAtMs > STALE_MS) return null;
  return { aspect: doc.aspect, zones: opts.hideHand ? doc.zones.filter((z) => z[2] !== "h") : doc.zones };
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
