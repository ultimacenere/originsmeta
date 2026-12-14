import { href } from "@/lib/i18n";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { marketAppLabels } from "@/lib/marketAppLabels";
import { marketOfferLabels } from "@/lib/marketOfferLabels";
import { marketOverviewLabels } from "@/lib/marketOverviewLabels";
import { marketSalesLabels } from "@/lib/marketSalesLabels";
import { MarketAppBar } from "@/components/market/MarketAppBar";
import { MarketLive } from "@/components/market/MarketLive";
import { MarketTicker } from "@/components/market/MarketTicker";
import { loadMarketBoard } from "@/lib/market/queries";

/**
 * Il Mercato come app a sé (09/12/2026, fase 1, decisione di Pierluigi): tutte le pagine /market (tabellone, schede,
 * controfigura /market/demo) hanno la barra del Mercato sopra il contenuto; header, footer e pagine legali del sito
 * restano. Sotto la barra, al posto dei titoli delle sezioni (che restano per Google e per i lettori di schermo), scorre il
 * listino; `MarketLive` aggiorna i prezzi da solo (13/12/2026, Pierluigi). La lettura è quella del tabellone, in cache:
 * le pagine restano ISR.
 */
export default async function MarketLayout({ children, params }: { children: React.ReactNode; params: LocaleParams }) {
  const { locale, dict } = await resolveLocale(params);
  const l = marketAppLabels[locale];
  const board = await loadMarketBoard("origins").catch(() => null);
  return (
    <>
      <MarketAppBar labels={{ app: l.app, source: l.source }} board={href(locale, "/market")} demo={href(locale, "/market/demo")} alerts={href(locale, "/market/alerts")} sales={{ href: href(locale, "/market/sales"), label: marketSalesLabels[locale].nav }} overview={{ href: href(locale, "/market/overview"), label: marketOverviewLabels[locale].nav }} listings={{ href: href(locale, "/market/listings"), label: marketOfferLabels[locale].nav }} />
      <MarketTicker locale={locale} dict={dict} board={board} />
      <MarketLive readAt={board?.status?.lastPageAt ?? null} demo={href(locale, "/market/demo")} />
      {children}
    </>
  );
}
