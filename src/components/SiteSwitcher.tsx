import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { CURRENT_SITE, SITES, siteSwitcherLabels } from "@/lib/siteSwitcher";
import { AutoCloseDetails } from "./AutoCloseDetails";
import { Wordmark } from "./Wordmark";

/**
 * Il logo in alto a sinistra è la tendina dei siti del gruppo (01/12/2026, Pierluigi: "vorrei che il logo stesso
 * diventasse un menu a tendina che selezionando si salta da un sito all'altro"). Il logo resta com'è, con accanto una
 * piccola freccia; al clic si apre l'elenco di `SITES` (src/lib/siteSwitcher.ts): il sito attuale segnato come attivo,
 * che porta alla home, e gli altri siti. Si chiude al clic fuori, con Esc (il fuoco torna sul logo) e al cambio pagina
 * (AutoCloseDetails); da tastiera: Tab sul logo, Invio o Spazio per aprire, Tab fra le voci. Il tasto è un <summary>,
 * che i lettori di schermo annunciano come pulsante con lo stato aperto/chiuso; il nome del sito lo dice il suo
 * aria-label ("OriginsMeta, cambia sito"), quindi l'immagine del logo resta muta.
 *
 * Fino al 30/11/2026 il logo era un link alla home: ora alla home si torna dalla prima voce della tendina.
 * Server component: l'header resta statico, la sola parte nel browser è AutoCloseDetails. Il clic verso un altro sito
 * conta l'evento `site_switch` con gli attributi (src/lib/analytics.ts).
 */
export function SiteSwitcher({ locale, siteName }: { locale: Locale; siteName: string }) {
  const t = siteSwitcherLabels[locale];
  return (
    <AutoCloseDetails
      className="group relative shrink-0"
      summaryClassName="flex cursor-pointer list-none items-center gap-1.5 rounded-lg py-0.5 pr-1 text-chalk-muted transition hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint max-[359px]:gap-1 [&::-webkit-details-marker]:hidden"
      summaryLabel={`${siteName}, ${t.switch}`}
      summary={
        <>
          <Wordmark height={30} className="max-[359px]:!h-6" />
          <svg aria-hidden="true" viewBox="0 0 10 10" className="h-2.5 w-2.5 transition-transform group-open:rotate-180" fill="currentColor">
            <path d="M1 3h8L5 8z" />
          </svg>
        </>
      }
    >
      {/* drop-fit: mai più alta dello schermo, scorre dentro (vedi AutoCloseDetails). left-0: si apre sotto il logo */}
      <nav aria-label={t.menu} className="drop-fit absolute left-0 z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-felt-line bg-felt-deep p-1.5 shadow-lift">
        <ul className="flex flex-col gap-0.5">
          {SITES.map((site) => {
            const current = site.id === CURRENT_SITE;
            const body = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={site.icon} alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-md" loading="lazy" decoding="async" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-display text-sm font-bold">{site.name}</span>
                    {current ? <span className="rounded-full bg-mint/15 px-1.5 py-px text-[10px] font-bold text-mint">{t.current}</span> : null}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-chalk-muted">{site.description[locale]}</span>
                </span>
              </>
            );
            const rowClass = `flex items-start gap-3 rounded-lg px-2.5 py-2 transition ${current ? "bg-night-3 text-mint" : "text-chalk hover:bg-night-2 hover:text-mint"}`;
            return (
              <li key={site.id}>
                {current ? (
                  <Link href={href(locale)} aria-current="true" className={rowClass}>
                    {body}
                  </Link>
                ) : (
                  <a href={site.url} className={rowClass} data-om-event="site_switch" data-om-site={site.id}>
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </AutoCloseDetails>
  );
}
