import { href } from "@/lib/i18n";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { marketAppLabels } from "@/lib/marketAppLabels";
import { marketOfferLabels } from "@/lib/marketOfferLabels";
import { marketSalesLabels } from "@/lib/marketSalesLabels";
import { MarketAppBar } from "@/components/market/MarketAppBar";

/**
 * Il Mercato come app a sé (09/12/2026, fase 1, decisione di Pierluigi): tutte le pagine /market (tabellone, schede,
 * controfigura /market/demo) hanno la barra del Mercato sopra il contenuto; header, footer e pagine legali del sito
 * restano. Nessun dato qui: la barra è un componente client leggero, le pagine restano ISR.
 */
export default async function MarketLayout({ children, params }: { children: React.ReactNode; params: LocaleParams }) {
  const { locale } = await resolveLocale(params);
  const l = marketAppLabels[locale];
  return (
    <>
      <MarketAppBar labels={{ app: l.app, source: l.source, view: l.view }} board={href(locale, "/market")} demo={href(locale, "/market/demo")} alerts={href(locale, "/market/alerts")} sales={{ href: href(locale, "/market/sales"), label: marketSalesLabels[locale].nav }} listings={{ href: href(locale, "/market/listings"), label: marketOfferLabels[locale].nav }} />
      {children}
    </>
  );
}
