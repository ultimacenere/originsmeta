import { bestSource, type EntryShop } from "@/lib/market/filters";
import { fillMarket } from "@/lib/marketLabels";
import { MarketMoney, ShopMoney } from "./currency";

/**
 * I prezzi di adesso nella scheda del pezzo, fonte per fonte (09/12/2026, fase 2): Steam e OmniMeta Shop uno sotto
 * l'altro, il più basso evidenziato, con il link alla pagina della carta sullo Shop. Si vede solo quando lo Shop dà
 * prezzi (`shopLive`); se no la scheda resta quella di Steam. Componente del server: i prezzi nella valuta scelta li
 * disegnano MarketMoney e ShopMoney nel browser.
 */
export type ItemPricesLabels = {
  pricesNow: string;
  steam: string;
  shop: string;
  lowest: string;
  shopLink: string;
  shopNone: string;
  noOffers: string;
  offers: string;
  offersOne: string;
};

export function ItemPrices({
  steam,
  shop,
  usdPerEur,
  locale,
  labels: l,
}: {
  steam: { price: number | null; listings: number };
  shop: EntryShop | null;
  usdPerEur: number | null;
  locale: string;
  labels: ItemPricesLabels;
}) {
  const best = bestSource({ price: steam.price, shop }, ["steam", "shop"]);
  const fmt = (n: number) => new Intl.NumberFormat(locale).format(n);
  const offers = (n: number) => (n === 1 ? l.offersOne : fillMarket(l.offers, { n: fmt(n) }));
  return (
    <section aria-label={l.pricesNow} className="mt-4">
      <p className="kicker text-chalk-muted">{l.pricesNow}</p>
      <div className="mkt-prices mt-2">
        <div className={`mkt-quote ${best === "steam" ? "is-best" : ""}`}>
          <span className="mkt-src">{l.steam}</span>
          <span className="flex items-baseline gap-2">
            {steam.price !== null ? <span className="text-xs text-pale-muted">{offers(steam.listings)}</span> : null}
            <span className="mkt-quote-price">{steam.price !== null ? <MarketMoney cents={steam.price} usdPerEur={usdPerEur} locale={locale} /> : l.noOffers}</span>
          </span>
        </div>
        <div className={`mkt-quote ${best === "shop" ? "is-best" : ""}`}>
          <span className="mkt-src">{l.shop}</span>
          {shop ? (
            <span className="flex items-baseline gap-2">
              <span className="text-xs text-pale-muted">{offers(shop.listings)}</span>
              <span className="mkt-quote-price">
                <ShopMoney cents={shop.price} currency={shop.currency} usdPerEur={usdPerEur} locale={locale} />
              </span>
            </span>
          ) : (
            <span className="text-xs">{l.shopNone}</span>
          )}
        </div>
        {best ? <p className="sr-only">{`${l.lowest}: ${best === "shop" ? l.shop : l.steam}`}</p> : null}
        {shop ? (
          <a href={shop.url} target="_blank" rel="noopener" className="mkt-shop-link">
            {l.shopLink} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
