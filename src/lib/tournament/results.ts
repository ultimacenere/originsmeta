/**
 * Pareggio e doppia sconfitta (02/12/2026, richiesta di Dogma, organizzatore con il tag RIFT: "draw options let us
 * enforce a time limit", "so we TOs can double drop no shows without the system giving someone a win"). Il giudice vero è
 * il blocco "02/12/2026: PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE" di supabase/schema.sql (set_match_draw,
 * set_match_double_loss); qui le stesse regole per pagine, pannello di gestione e test.
 *
 * - Pareggio: lo mette solo lo staff del torneo, solo in svizzera e nei gironi, con le stesse vittorie per parte (meno di
 *   quelle che servono a vincere: 0-0 in una partita secca, 0-0 o 1-1 al meglio delle 3). 1 punto a testa.
 * - Nell'eliminazione diretta (tabellone, Top, doppia eliminazione) il pareggio non esiste: qualcuno deve passare, quindi
 *   lo staff mette il vincitore (per esempio chi era avanti allo scadere del tempo) oppure la doppia sconfitta.
 * - Doppia sconfitta: lo staff chiude una partita aperta con la sconfitta di tutti e due, 0-0. I due escono dal torneo
 *   (ritirati), come per chi non si presenta nel regolamento di Magic; nell'eliminazione diretta chi li aspettava passa
 *   con un bye. Si corregge con "Imposta il risultato" finché la partita dopo non è partita, tranne nei gironi.
 *
 * Le due righe sono partite chiuse (`confirmed`) senza vincitore; le distingue `note`. Funzioni pure, senza import.
 */

export const DRAW_NOTE = "draw";
export const DOUBLE_LOSS_NOTE = "double_loss";

type ResultMatch = { status: string; winner: string | null; note?: string | null };

/** Partita finita in pareggio. */
export function isDraw(m: ResultMatch): boolean {
  return m.status === "confirmed" && !m.winner && m.note === DRAW_NOTE;
}

/** Partita chiusa con la doppia sconfitta. */
export function isDoubleLoss(m: ResultMatch): boolean {
  return m.status === "confirmed" && !m.winner && m.note === DOUBLE_LOSS_NOTE;
}

/** Il pareggio si può mettere solo nelle partite svizzere e dei gironi (stage 'swiss' o 'group'). */
export function drawAllowed(stage: string | null | undefined): boolean {
  return stage === "swiss" || stage === "group";
}

/** Vittorie per parte possibili in un pareggio: da 0 a `need` - 1 (`need` = vittorie che servono a vincere). */
export function drawGameOptions(need: number): number[] {
  return Array.from({ length: Math.max(1, need) }, (_, i) => i);
}

export function validDrawGames(need: number, games: number): boolean {
  return Number.isInteger(games) && games >= 0 && games < need;
}

/** Errori delle RPC del blocco, nell'ordine in cui li cerca `rpcError` (actions.ts). */
export const RESULT_RPC_ERRORS = ["draw_not_allowed", "double_loss_final"] as const;
