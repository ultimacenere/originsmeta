/**
 * Quota d'iscrizione con il PayPal dell'organizzatore (02/12/2026, richiesta di Dogma; decisione di Pierluigi: "chi
 * organizza aggiunge il suo paypal e gestisce lui le iscrizioni, noi non abbiamo responsabilità né siamo coinvolti").
 * Il sito mostra solo il testo della quota e il link: nessun pagamento passa da OriginsMeta, nessuna integrazione con
 * PayPal. Le regole sono uguali ai vincoli `tournaments_entry_fee_check` e `tournaments_paypal_url_check` del blocco
 * "02/12/2026: PAREGGIO, DOPPIA SCONFITTA E QUOTA D'ISCRIZIONE" di supabase/schema.sql (test in results.test.ts).
 * Funzioni pure, senza import.
 */

export const ENTRY_FEE_MAX = 60;
export const PAYPAL_URL_MAX = 300;
/** Domini ammessi per il link: solo PayPal (paypal.me, paypal.com e i link brevi py.pl), sempre in https. */
export const PAYPAL_HOSTS = ["paypal.me", "www.paypal.me", "paypal.com", "www.paypal.com", "py.pl"] as const;
/** Uguale alla regex di `tournaments_paypal_url_check`. */
export const PAYPAL_URL_RE = /^https:\/\/(www\.)?(paypal\.me|paypal\.com|py\.pl)\/[A-Za-z0-9._~%/?&=+-]+$/;

type Clean = { ok: true; value: string | null } | { ok: false };

/** La quota scritta dall'organizzatore ("5 €", "5 USD", "Free for members"): spazi uniti, fino a 60 caratteri, niente < > né caratteri di controllo. Vuoto = nessuna quota. */
export function cleanEntryFee(raw: string): Clean {
  const v = String(raw ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (!v) return { ok: true, value: null };
  if (v.length > ENTRY_FEE_MAX || /[<>\p{Cc}]/u.test(v)) return { ok: false };
  return { ok: true, value: v };
}

/** Il link PayPal dell'organizzatore: https verso un dominio di PayPal, con un percorso. "paypal.me/nome" diventa "https://paypal.me/nome". Vuoto = nessun link. */
export function cleanPayPal(raw: string): Clean {
  const v = String(raw ?? "").trim();
  if (!v) return { ok: true, value: null };
  if (v.length > PAYPAL_URL_MAX || /\s/.test(v)) return { ok: false };
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`);
    if (u.protocol !== "https:" || u.username || u.password || u.port) return { ok: false };
    if (!(PAYPAL_HOSTS as readonly string[]).includes(u.hostname)) return { ok: false };
    if (u.pathname === "/" || !u.pathname) return { ok: false };
    const out = `https://${u.hostname}${u.pathname}${u.search}`;
    return out.length <= PAYPAL_URL_MAX && PAYPAL_URL_RE.test(out) ? { ok: true, value: out } : { ok: false };
  } catch {
    return { ok: false };
  }
}

export type EntryFee = { entry_fee: string | null; paypal_url: string | null };
export const NO_ENTRY_FEE: EntryFee = { entry_fee: null, paypal_url: null };

/** La quota da mostrare, o null se il torneo non ne ha (link senza quota: non capita, il database lo rifiuta). */
export function entryFeeOf(r: Partial<EntryFee> | null | undefined): EntryFee | null {
  const fee = r?.entry_fee?.trim() || null;
  if (!fee) return null;
  return { entry_fee: fee, paypal_url: r?.paypal_url || null };
}
