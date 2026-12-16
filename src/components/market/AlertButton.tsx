import Link from "@/components/IntentLink";
import { fillAlert } from "@/lib/market/alerts";

/**
 * Tasto "Crea avviso" (09/12/2026, avvisi di prezzo) sulla scheda di un pezzo, sotto i pezzi del tabellone e, dal 16/12/2026,
 * come campanella in ogni riga di «In vendita» e del tabellone: porta a
 * "I miei avvisi" con il modulo già aperto sul pezzo (`?new=<slug>`, `&game=standin` per la controfigura). L'accesso lo
 * chiede quella pagina (chi non l'ha fatto vede l'invito ad accedere e poi torna al modulo): le pagine del Mercato
 * restano ISR, senza leggere la sessione. Va bene nei componenti server e client.
 */
export function AlertButton({ alertsHref, slug, demo = false, name, label, aria, variant = "button" }: { alertsHref: string; slug: string; demo?: boolean; name: string; label: string; aria: string; variant?: "button" | "link" | "icon" }) {
  const target = `${alertsHref}?new=${encodeURIComponent(slug)}${demo ? "&game=standin" : ""}`;
  return (
    <Link href={target} prefetch={false} className={variant === "icon" ? "mkt-bell" : variant === "link" ? "mkt-shop-link mkt-alert-link" : "btn btn-ghost text-xs"} aria-label={fillAlert(aria, { name })} title={variant === "icon" ? label : undefined}>
      <svg aria-hidden="true" viewBox="0 0 16 16" className={variant === "icon" ? "h-4 w-4" : "mr-1 inline h-3.5 w-3.5 align-[-2px]"} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3L4 11Z" />
        <path d="M6.5 14a1.6 1.6 0 0 0 3 0" />
      </svg>
      {variant === "icon" ? null : label}
    </Link>
  );
}
