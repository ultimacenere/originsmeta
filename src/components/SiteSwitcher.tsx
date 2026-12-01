import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { LOGO_HEIGHT, otherSites, siteHref, siteSwitcherLabels } from "@/lib/siteSwitcher";
import { AutoCloseDetails } from "./AutoCloseDetails";
import { Wordmark } from "./Wordmark";

/**
 * Il logo in alto a sinistra è la tendina dei siti del gruppo (01/12/2026, Pierluigi: "vorrei che il logo stesso
 * diventasse un menu a tendina che selezionando si salta da un sito all'altro"). Il logo resta com'è, con accanto una
 * piccola freccia; al clic si apre l'elenco di `SITES` (src/lib/siteSwitcher.ts), fatto dei soli loghi degli altri siti
 * (il sito attuale no: alla sua home porta la casetta accanto al logo). Si chiude al clic fuori, con Esc (il fuoco torna sul logo) e al cambio pagina
 * (AutoCloseDetails); da tastiera: Tab sul logo, Invio o Spazio per aprire, Tab fra le voci. Il tasto è un <summary>,
 * che i lettori di schermo annunciano come pulsante con lo stato aperto/chiuso; il nome del sito lo dice il suo
 * aria-label ("OriginsMeta, cambia sito"), quindi l'immagine del logo resta muta.
 *
 * Fino al 30/11/2026 il logo era un link alla home: ora alla home si torna dalla casetta accanto al logo (01/12/2026,
 * Pierluigi: "di fianco ad ogni logo un iconcina casetta che cliccando riporta alla home").
 * Server component: l'header resta statico, la sola parte nel browser è AutoCloseDetails. Il clic verso un altro sito
 * conta l'evento `site_switch` con gli attributi (src/lib/analytics.ts).
 */
export function SiteSwitcher({ locale, siteName }: { locale: Locale; siteName: string }) {
  const t = siteSwitcherLabels[locale];
  return (
    // il logo con la tendina e, accanto, la casetta che porta alla home senza aprire la tendina (01/12/2026)
    <div className="flex shrink-0 items-center gap-1 max-[359px]:gap-0.5">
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
        {/* solo i loghi (Pierluigi: "voglio solo i loghi senza spiegazioni nella tendina"): il nome sta nell'alt dell'immagine.
            Solo gli ALTRI siti (Pierluigi: "aggiungendo il tasto della casina, non serve avere nel menu a tendina il sito su
            cui si è in quel momento cosi risparmiamo un po di spazio"): alla home di questo sito si torna dalla casetta */}
        <nav aria-label={t.menu} className="drop-fit absolute left-0 z-50 mt-2 w-max max-w-[calc(100vw-2rem)] rounded-xl border border-felt-line bg-felt-deep p-1.5 shadow-lift">
          <ul className="flex flex-col gap-1">
            {otherSites().map((site) => {
              const width = Math.round((site.logo.width / site.logo.height) * LOGO_HEIGHT);
              return (
                <li key={site.id}>
                  <a href={siteHref(site, locale)} className="flex items-center rounded-lg px-4 py-2.5 transition hover:bg-night-2" data-om-event="site_switch" data-om-site={site.id}>
                    {/* misure fisse e niente lazy: dentro il <details> chiuso un'immagine lazy non parte e all'apertura la
                        tendina si disegnerebbe larga zero; i loghi sono file piccoli */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={site.logo.src} alt={site.name} width={width} height={LOGO_HEIGHT} className="block max-w-full" style={{ width, height: LOGO_HEIGHT }} decoding="async" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </AutoCloseDetails>
      {/* casetta: 32 px di bersaglio, icona da 16; il nome "Home" tradotto sta in aria-label e title */}
      <Link
        href={href(locale)}
        aria-label={t.home}
        title={t.home}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-chalk-muted transition hover:bg-night-2 hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint max-[359px]:h-7 max-[359px]:w-7"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.2 7.4 8 2.4l5.8 5" />
          <path d="M3.8 6.2v7.3h3V10h2.4v3.5h3V6.2" />
        </svg>
      </Link>
    </div>
  );
}
