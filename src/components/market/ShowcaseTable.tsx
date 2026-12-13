"use client";

import Image from "next/image";
import Link from "@/components/IntentLink";
import { bestSource, defaultOrder, effectiveSort, entryListings, type BoardFilters, type BoardSort, type MarketEntry, type PriceSourceId } from "@/lib/market/filters";
import { gradeName, ticketGrades } from "@/lib/market/grades";
import { iconUrl } from "@/lib/market/market";
import type { MarketAppLabels } from "@/lib/marketAppLabels";
import type { MarketLabels } from "@/lib/marketLabels";
import { Change } from "./Change";
import { MarketMoney, ShopMoney } from "./currency";

/**
 * La vetrina in tabella (13/12/2026): gli stessi pezzi delle schede, uno per riga, senza pile né gruppi. Le intestazioni
 * ordinano come il menu. Sotto i 640 px restano pezzo e prezzo, così la riga sta nello schermo.
 */
export function ShowcaseTable({ items, f, set, used, usdPerEur, locale, base, labels, gradeLabels, soldHead }: { items: MarketEntry[]; f: BoardFilters; set: (patch: Partial<BoardFilters>) => void; used: PriceSourceId[]; usdPerEur: number | null; locale: string; base: string; labels: { board: MarketLabels["board"]; app: MarketAppLabels }; gradeLabels: { title: string; grade: string; none: string }; soldHead: string }) {
  const c = labels.board.columns;
  const sort = effectiveSort(f);
  const order = f.order ?? defaultOrder({ sort, move: f.move });
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const steam = used.includes("steam");
  const graded = steam && items.some((it) => ticketGrades(it).length);
  const sold = steam && items.some((it) => it.sold7d);
  const head = (key: BoardSort, label: string, className = "") => (
    <th scope="col" className={className} aria-sort={sort === key ? (order === "asc" ? "ascending" : "descending") : undefined}>
      <button type="button" onClick={() => set(sort === key ? { order: order === "asc" ? "desc" : "asc" } : { sort: key, order: null })}>
        {label}
        {sort === key ? <span aria-hidden="true"> {order === "asc" ? "↑" : "↓"}</span> : null}
      </button>
    </th>
  );
  return (
    <table className="mkt-table mt-6">
      <thead>
        <tr>
          {head("name", c.item)}
          {graded ? (
            <th scope="col" className="max-lg:hidden">
              {gradeLabels.title}
            </th>
          ) : null}
          {head("listings", c.listings, "is-num max-sm:hidden")}
          {steam ? head("change", labels.app.filters.periods[f.period], "is-num max-sm:hidden") : null}
          {sold ? head("sold", soldHead, "is-num max-md:hidden") : null}
          {head("price", c.price, "is-num")}
        </tr>
      </thead>
      <tbody>
        {items.map((it) => {
          const best = bestSource(it, used);
          const image = it.art ?? (it.icon ? iconUrl(it.icon, 200) : it.fallback);
          const before = f.period === "24h" ? it.price24h : f.period === "7d" ? it.price7d : it.price30d;
          return (
            <tr key={it.slug} className={best ? "" : "is-off"}>
              <th scope="row">
                <span className="flex items-center gap-3">
                  <span className="mkt-thumb">{image ? <Image src={image} alt="" fill sizes="44px" /> : null}</span>
                  <span className="min-w-0">
                    <Link href={`${base}/${it.slug}`} prefetch={false} className="mkt-name hover:underline">
                      {it.title}
                    </Link>
                    <span className="block text-xs font-normal text-pale-muted">{[...it.tags, it.rarity].filter(Boolean).join(" · ")}</span>
                  </span>
                </span>
              </th>
              {graded ? (
                <td className="max-lg:hidden">
                  <span className="flex flex-wrap gap-x-4 text-xs text-pale-muted">
                    {ticketGrades(it).map((g) => (
                      <span key={g.grade} className="whitespace-nowrap">
                        {gradeName(g.grade, gradeLabels)}{" "}
                        <b className="text-chalk">
                          <MarketMoney cents={g.price} usdPerEur={usdPerEur} locale={locale} />
                        </b>
                      </span>
                    ))}
                  </span>
                </td>
              ) : null}
              <td className="is-num max-sm:hidden">{best ? int(entryListings(it, used)) : "—"}</td>
              {steam ? <td className="is-num max-sm:hidden">{before !== null && it.price !== null ? <Change now={it.price} before={before} locale={locale} /> : "—"}</td> : null}
              {sold ? <td className="is-num max-md:hidden">{it.sold7d ? int(it.sold7d) : "—"}</td> : null}
              <td className="is-num mkt-table-price">
                {best === "shop" && it.shop ? (
                  <a href={it.shop.url} target="_blank" rel="noopener" className="hover:underline" aria-label={`${labels.app.source.shopLink}: ${it.title}`}>
                    <ShopMoney cents={it.shop.price} currency={it.shop.currency} usdPerEur={usdPerEur} locale={locale} />
                    <span className="block text-xs text-gold">{labels.app.source.shopShort} ↗</span>
                  </a>
                ) : best ? (
                  <MarketMoney cents={it.price} usdPerEur={usdPerEur} locale={locale} />
                ) : (
                  <>
                    <span className="block text-sm">{labels.board.noOffers}</span>
                    {it.lastPrice !== null ? (
                      <span className="block text-xs">
                        {labels.board.lastSeen} <MarketMoney cents={it.lastPrice} usdPerEur={usdPerEur} locale={locale} />
                      </span>
                    ) : null}
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
