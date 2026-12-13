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
    <section aria-labelledby="item-grades" className="mt-8">
      <h2 id="item-grades" className="t-section">
        {L.title}
      </h2>
      <p className="mt-1 text-sm text-pale">{L.lead}</p>
      <dl className="mkt-grades mt-4">
        {data.grades.map((g) => (
          <div key={g.grade} className={g.grade === "S" || g.grade === "10E" ? "is-top" : undefined}>
            <dt>{gradeName(g.grade, L)}</dt>
            <dd>
              <MarketMoney cents={g.price} usdPerEur={usdPerEur} locale={locale} />
              <span>{g.listings === 1 ? L.offersOne : fillMarket(L.offers, { n: int(g.listings) })}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-pale-muted">
        {before}
        <ReadAgo iso={data.readAt} locale={locale} utcLabel={marketLabels[locale].status.utc} plain />
        {after}
        {data.read < data.total ? ` ${fillMarket(L.partial, { read: int(data.read), total: int(data.total) })}` : null}
      </p>
    </section>
  );
}
