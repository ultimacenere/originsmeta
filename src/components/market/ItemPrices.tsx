import { comparable, priceSource, steamAtGrade, steamGrade, type MarketEntry } from "@/lib/market/filters";
import type { GradeLabels } from "@/lib/market/grades";
import { fillMarket } from "@/lib/marketLabels";
import { MarketMoney, ShopMoney } from "./currency";
import { GradeBadge } from "./GradeBadge";

/**
 * I prezzi di adesso nella scheda del pezzo, fonte per fonte (09/12/2026, fase 2): Steam e OmniMeta Shop uno sotto l'altro,
 * con il link alla pagina della carta sullo Shop. Si vede solo quando lo Shop dà prezzi (`shopLive`); se no la scheda resta
 * quella di Steam. Componente del server: i prezzi nella valuta scelta li disegnano MarketMoney e ShopMoney nel browser.
 *
 * Dal 17/12/2026 (Pierluigi: la Frog Prince 8.5 di Steam confrontata con la nostra 10 Enhanced) ogni prezzo ha il suo grado e lo
 * Shop ha una riga per grado, con sotto il prezzo di Steam dello stesso grado: il più basso si evidenzia solo in quel confronto.
 */
export type ItemPricesLabels = {
  pricesNow: string;
  steam: string;
  shop: string;
  lowest: string;
  shopLink: string;
  shopNone: string;
  steamSame: string;
  steamNoSame: string;
  noOffers: string;
  offers: string;
  offersOne: string;
};

const SOURCES = ["steam", "shop"] as const;

export function ItemPrices({ entry, usdPerEur, locale, labels: l, gradeLabels }: { entry: MarketEntry; usdPerEur: number | null; locale: string; labels: ItemPricesLabels; gradeLabels: GradeLabels }) {
  const { shop } = entry;
  const low = steamGrade(entry);
  const steamBest = comparable(entry, SOURCES) && priceSource(entry, SOURCES) === "steam";
  const fmt = (n: number) => new Intl.NumberFormat(locale).format(n);
  const offers = (n: number) => (n === 1 ? l.offersOne : fillMarket(l.offers, { n: fmt(n) }));
  const lowest = <span className="sr-only"> ({l.lowest})</span>;
  return (
    <section aria-label={l.pricesNow} className="mt-4">
      <p className="kicker text-chalk-muted">{l.pricesNow}</p>
      <div className="mkt-prices mt-2">
        <div className={`mkt-quote ${steamBest ? "is-best" : "is-apart"}`}>
          <span className="mkt-src">
            {l.steam} {entry.price !== null ? <GradeBadge grade={low} labels={gradeLabels} /> : null}
          </span>
          <span className="flex items-baseline gap-2">
            {entry.price !== null ? <span className="text-xs text-pale-muted">{offers(entry.listings)}</span> : null}
            <span className="mkt-quote-price">{entry.price !== null ? <MarketMoney cents={entry.price} usdPerEur={usdPerEur} locale={locale} /> : l.noOffers}</span>
            {steamBest ? lowest : null}
          </span>
        </div>
        {shop ? (
          shop.offers.map((o) => {
            const twin = steamAtGrade(entry, o.grade);
            const best = twin !== null && o.usd !== null && o.usd < twin;
            return (
              <div key={o.grade ?? ""} className={`mkt-quote ${best ? "is-best" : "is-apart"}`}>
                <span className="mkt-src">
                  {l.shop} <GradeBadge grade={o.grade} labels={gradeLabels} />
                </span>
                <span className="flex items-baseline gap-2">
                  <span className="text-xs text-pale-muted">{offers(o.listings)}</span>
                  <a href={o.url} target="_blank" rel="noopener" className="mkt-quote-price" title={l.shopLink}>
                    <ShopMoney cents={o.price} currency={shop.currency} usdPerEur={usdPerEur} locale={locale} />
                  </a>
                  {best ? lowest : null}
                </span>
                {/* la copia di Steam di quel grado, se non è già quella della riga qui sopra */}
                {o.grade && o.grade !== "?" && o.grade !== low ? (
                  <span className="mkt-quote-twin">
                    {twin === null ? (
                      l.steamNoSame
                    ) : (
                      <>
                        {l.steamSame} <MarketMoney cents={twin} usdPerEur={usdPerEur} locale={locale} />
                      </>
                    )}
                  </span>
                ) : null}
              </div>
            );
          })
        ) : (
          <div className="mkt-quote">
            <span className="mkt-src">{l.shop}</span>
            <span className="text-xs">{l.shopNone}</span>
          </div>
        )}
        {shop ? (
          <a href={shop.url} target="_blank" rel="noopener" className="mkt-shop-link">
            {l.shopLink} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
