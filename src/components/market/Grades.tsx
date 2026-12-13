import type { Locale } from "@/lib/i18n";
import { gradeName, type ItemGrades } from "@/lib/market/grades";
import { fillMarket, marketLabels } from "@/lib/marketLabels";
import { marketGradeLabels } from "@/lib/marketGradeLabels";
import { MarketMoney } from "./currency";
import { ReadAgo } from "./ReadAgo";

/** Prezzi per grado nella scheda di una carta da collezione (13/12/2026): di ogni grado in vendita il prezzo più basso su Steam. */
export function ItemGradesSection({ locale, data, usdPerEur }: { locale: Locale; data: ItemGrades; usdPerEur: number | null }) {
  const L = marketGradeLabels[locale];
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  const [before, after = ""] = L.readAt.split("{when}");
  return (
    <section aria-labelledby="item-grades">
      <h2 id="item-grades" className="t-panel">
        {L.title}
      </h2>
      <dl className="mkt-grades mt-2">
        {data.grades.map((g) => (
          <div key={g.grade} className={g.grade === "S" || g.grade === "10E" ? "is-top" : undefined}>
            <dt>{gradeName(g.grade, L)}</dt>
            <dd>
              <span>{g.listings === 1 ? L.offersOne : fillMarket(L.offers, { n: int(g.listings) })}</span>
              <MarketMoney cents={g.price} usdPerEur={usdPerEur} locale={locale} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-pale-muted">
        {L.lead} {before}
        <ReadAgo iso={data.readAt} locale={locale} utcLabel={marketLabels[locale].status.utc} plain />
        {after}
        {data.read < data.total ? ` ${fillMarket(L.partial, { read: int(data.read), total: int(data.total) })}` : null}
      </p>
    </section>
  );
}
