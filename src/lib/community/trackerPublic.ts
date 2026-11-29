import { supabasePublic, type Db } from "@/lib/supabase/public";
import type { PublicRow } from "@/lib/tracker/myDecks";
import { isMissing } from "./achievements";

/**
 * Numeri del Tracker sulla pagina pubblica (29/11/2026, blocco "NUMERI DEL TRACKER IN PUBBLICO" di schema.sql; Pierluigi,
 * 27/11: "l'utente può flexare i suoi dati se vuole e renderli pubblici"). Letture: se l'iscritto li ha accesi
 * (/account/stats, con la sua sessione) e le somme pubbliche di un profilo (/u, ISR, client anonimo).
 * Prima della migrazione (funzione che manca) `missing`: /account/stats non mostra la scelta e /u non mostra la fascia.
 */

export type TrackerPublicMine = { status: "ok"; on: boolean } | { status: "missing" } | { status: "error" };

export async function readTrackerPublicMine(supabase: Db): Promise<TrackerPublicMine> {
  const res = await supabase.rpc("tracker_public_mine");
  if (res.error) {
    if (isMissing(res)) return { status: "missing" };
    console.error("[tracker-public] lettura della scelta:", res.error.message);
    return { status: "error" };
  }
  return { status: "ok", on: res.data === true };
}

/** Per quanto tempo, dopo un "la funzione non esiste", /u non la richiede (poi riprova da sola, senza deploy). */
const MISSING_RETRY_MS = 5 * 60_000;
let missingUntil = 0;

/**
 * Le somme pubbliche di un profilo, o null (funzione che manca, community spenta, errore: la fascia non compare). Mai
 * un errore che fa cadere il profilo: è una fascia facoltativa, come i numeri del Tracker dei suoi mazzi.
 */
export async function readProfileTrackerPublic(profileId: string): Promise<PublicRow[] | null> {
  const client = supabasePublic();
  if (!client || Date.now() < missingUntil) return null;
  const res = await client.rpc("profile_tracker_public", { pid: profileId }, { get: true });
  if (res.error) {
    if (isMissing(res)) missingUntil = Date.now() + MISSING_RETRY_MS;
    else console.error("[tracker-public] numeri pubblici:", res.error.message);
    return null;
  }
  return (Array.isArray(res.data) ? res.data : []).flatMap((r) => {
    const games = Number(r?.games);
    const wins = Number(r?.wins);
    if (!Number.isInteger(games) || !Number.isInteger(wins)) return [];
    return [{ patch: typeof r.patch === "string" ? r.patch : null, legendary: typeof r.legendary === "string" ? r.legendary : null, games, wins }];
  });
}
