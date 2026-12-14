import Link from "@/components/IntentLink";
import { Fragment, type ReactNode } from "react";
import { formatDate, href, type Locale } from "@/lib/i18n";
import { convertCents, defaultCurrency, formatMoney } from "@/lib/market/market";
import type { MarketEntry } from "@/lib/market/filters";
import type { MarketSummary } from "@/lib/market/sales";
import { pieceName } from "@/lib/market/seo";
import { marketHighlights, marketSourceLabels, marketUrl } from "@/lib/marketSource";

/** Una frase con i segnaposto sostituiti anche da elementi (il nome del pezzo è un link alla sua scheda). */
function Sentence({ text, values }: { text: string; values: Record<string, ReactNode> }) {
  return (
    <>
      {text.split(/(\{\w+\})/).map((part, i) => {
        const key = /^\{(\w+)\}$/.exec(part)?.[1];
        return <Fragment key={i}>{key && key in values ? values[key] : part}</Fragment>;
      })}
    </>
  );
}

/**
 * Il mercato in frasi (14/12/2026, piano SEO/GEO): in fondo a /market, i numeri dell'ultima lettura scritti per esteso
 * con la data, perché Google e gli assistenti AI abbiano qualcosa da citare oltre alla griglia. Componente del server:
 * la valuta è quella di partenza della lingua, non quella scelta nel browser. Vendite solo a giro completo (`summary`).
 */
export function MarketFacts({ locale, entries, offers, summary, usdPerEur, readAt }: { locale: Locale; entries: readonly MarketEntry[]; offers: number; summary: MarketSummary | null; usdPerEur: number | null; readAt: string }) {
  const l = marketSourceLabels[locale];
  const { top, min, best } = marketHighlights(entries);
  if (!top || min === null) return null;
  const int = (n: number) => new Intl.NumberFormat(locale).format(n);
  // senza il cambio del giorno gli euro non si possono dire: si resta sui dollari di Steam
  const currency = defaultCurrency(locale) === "EUR" && usdPerEur ? "EUR" : "USD";
  const money = (cents: number) => formatMoney(convertCents(cents, currency, usdPerEur), currency, locale);
  const piece = (e: MarketEntry) => (
    <Link href={href(locale, `/market/${e.slug}`)} className="link-mint">
      {pieceName(e, entries.filter((o) => o.family === e.family))}
    </Link>
  );
  return (
    <section aria-labelledby="market-now" className="mt-12 max-w-3xl text-pale">
      <h2 id="market-now" className="t-section">
        {l.title}
      </h2>
      <p className="mt-3">
        <Sentence text={l.onSale} values={{ pieces: int(entries.filter((e) => e.price !== null).length), offers: int(offers), min: money(min) }} />{" "}
        <Sentence text={l.top} values={{ name: piece(top), money: money(top.price!) }} />
      </p>
      {summary ? (
        <p className="mt-3">
          <Sentence text={l.sold} values={{ n: int(summary.sold24), money: money(summary.value24) }} /> {best ? <Sentence text={l.best} values={{ name: piece(best), n: int(best.sold7d!) }} /> : null}
        </p>
      ) : null}
      <p className="mt-3 text-sm text-pale-muted">
        <Sentence text={l.read} values={{ date: <time dateTime={readAt}>{formatDate(locale, readAt.slice(0, 10))}</time>, time: new Date(readAt).toISOString().slice(11, 16) }} />{" "}
        <Sentence text={l.cite} values={{ url: marketUrl(locale).replace("https://", "") }} />
      </p>
    </section>
  );
}
