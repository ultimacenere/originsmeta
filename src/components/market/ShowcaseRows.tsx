"use client";

import Link from "@/components/IntentLink";
import { BASE_SET, bestSource, entryListings, type ChangePeriod, type MarketEntry, type PriceSourceId } from "@/lib/market/filters";
import type { GradeLabels } from "@/lib/market/grades";
import { iconUrl, tickOf } from "@/lib/market/market";
import type { MarketAppLabels } from "@/lib/marketAppLabels";
import { fillMarket, type MarketLabels } from "@/lib/marketLabels";
import { columnBlocks } from "@/lib/market/view";
import { AlertButton } from "./AlertButton";
import { Change } from "./Change";
import { MarketMoney, ShopMoney } from "./currency";
import { GradeBadge } from "./GradeBadge";
import { PriceTick, type TickLabels } from "./PriceTick";
import { RowThumb } from "./view";

/**
 * Il tabellone in righe fitte (13/12/2026, Pierluigi: "nello stesso stile del listing"): le stesse righe di «In vendita»,
 * una per pezzo, con quante offerte ha, la variazione del periodo scelto e il segno rispetto al controllo di prima. Le
 * carte grandi restano con l'interruttore Schede.
 *
 * Dal 16/12/2026 una carta in vendita anche sull'OmniMeta Shop ha il segno «Shop» con il prezzo di là e il link, pure quando
 * Steam costa meno (Pierluigi: prima non si vedeva niente); con la fonte Shop il prezzo è quello dello Shop e accanto c'è Steam.
 */
export function ShowcaseRows({
  items,
  period,
  used,
  usdPerEur,
  locale,
  base,
  labels,
  soldLabel,
  gradeLabels,
  tick,
  alerts,
}: {
  items: MarketEntry[];
  period: ChangePeriod;
  used: PriceSourceId[];
  usdPerEur: number | null;
  locale: string;
  base: string;
  labels: Pick<MarketLabels, "board" | "showcase"> & { app: MarketAppLabels };
  soldLabel: string;
  gradeLabels: GradeLabels;
  tick: TickLabels;
  alerts?: { href: string; label: string; aria: string; demo: boolean };
}) {
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const steam = used.includes("steam");
  const both = steam && used.includes("shop");
  return columnBlocks(items).map((block, b) => (
    <ul key={b} className="mkt-offers mkt-view is-table">
      {block.map((it) => {
        const best = bestSource(it, used);
        const listings = entryListings(it, used);
        const before = period === "24h" ? it.price24h : period === "7d" ? it.price7d : it.price30d;
        const shop = best === "shop" ? it.shop : null;
        // la rarità di Steam ("Unique") è la stessa per ogni carta di Origins: serve solo alla controfigura
        const under = [...it.tags.map((t) => t.replace(BASE_SET, "")), it.group ? null : it.rarity, steam && it.sold7d ? fillMarket(soldLabel, { n: int(it.sold7d) }) : null].filter(Boolean).join(" · ");
        return (
          <li key={it.slug} className={best ? "" : "is-off"}>
            <RowThumb src={it.art ?? (it.icon ? iconUrl(it.icon, 200) : it.fallback)} />
            <span className="mkt-row">
              <span className="min-w-0 flex-1">
                <span className="mkt-name-line">
                  <Link href={`${base}/${it.slug}`} prefetch={false} className="mkt-name hover:underline">
                    {it.title}
                  </Link>
                  {both && it.shop ? (
                    <a href={it.shop.url} target="_blank" rel="noopener" className="mkt-shop-mark" title={labels.app.source.shopLink} aria-label={`${labels.app.source.shopLink}: ${it.title}`}>
                      {labels.app.source.shopShort} <ShopMoney cents={it.shop.price} currency={it.shop.currency} usdPerEur={usdPerEur} locale={locale} />
                    </a>
                  ) : null}
                </span>
                <span className="block truncate text-xs text-pale-muted" title={under}>
                  {/* il grado della copia che costa quel prezzo */}
                  {best === "steam" ? <GradeBadge grade={it.lowGrade} labels={gradeLabels} /> : null}
                  {under}
                </span>
              </span>
              {best ? (
                <span className="mkt-offer-end">
                  <span className="text-right text-xs text-pale-muted">
                    {steam && before !== null && it.price !== null ? (
                      <span className="block whitespace-nowrap">
                        <Change now={it.price} before={before} locale={locale} /> {labels.app.filters.periods[period]}
                      </span>
                    ) : null}
                    {!steam && it.price !== null ? (
                      <span className="block whitespace-nowrap">
                        {labels.app.source.steam} <MarketMoney cents={it.price} usdPerEur={usdPerEur} locale={locale} />
                      </span>
                    ) : null}
                    <span className="block whitespace-nowrap">{(listings === 1 ? labels.showcase.offersOne : fillMarket(labels.showcase.offers, { n: int(listings) })).split(" · ").pop()}</span>
                  </span>
                  {shop ? (
                    <a href={shop.url} target="_blank" rel="noopener" className="mkt-offer-price" aria-label={`${labels.app.source.shopLink}: ${it.title}`}>
                      <ShopMoney cents={shop.price} currency={shop.currency} usdPerEur={usdPerEur} locale={locale} />
                      <PriceTick tick={null} labels={tick} />
                    </a>
                  ) : (
                    <span className="mkt-offer-price">
                      <MarketMoney cents={it.price} usdPerEur={usdPerEur} locale={locale} />
                      <PriceTick tick={tickOf(it.price, it.pricePrev)} labels={tick} />
                    </span>
                  )}
                </span>
              ) : (
                <span className="flex-none text-right text-xs text-pale-muted">
                  <span className="block">{labels.board.noOffers}</span>
                  {it.lastPrice !== null ? (
                    <span className="block">
                      {labels.board.lastSeen} <MarketMoney cents={it.lastPrice} usdPerEur={usdPerEur} locale={locale} />
                    </span>
                  ) : null}
                </span>
              )}
              {alerts ? <AlertButton variant="icon" alertsHref={alerts.href} slug={it.slug} demo={alerts.demo} name={[it.title, ...it.tags].join(" · ")} label={alerts.label} aria={alerts.aria} /> : null}
            </span>
          </li>
        );
      })}
    </ul>
  ));
}
