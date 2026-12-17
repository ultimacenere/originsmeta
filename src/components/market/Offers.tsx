import type { Metadata } from "next";
import { href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/page";
import { dropHreflang } from "@/lib/community/deckQuality";
import { marketEntries } from "@/lib/market/entries";
import { BASE_SET } from "@/lib/market/filters";
import { CARD_GROUPS, MARKET_SOURCES, PIECE_GROUPS, iconUrl, listingUrl, tickOf } from "@/lib/market/market";
import { dealsOf } from "@/lib/market/deals";
import { liveOffers, seenGap, shownGrade, type Offer } from "@/lib/market/offers";
import { loadMarketBoard } from "@/lib/market/queries";
import { loadAverages, loadOfferReads } from "@/lib/market/salesQueries";
import { loadShopListings } from "@/lib/market/sources/shop";
import { shopListingUsd } from "@/lib/market/sources/shopListings";
import { marketGradeLabels } from "@/lib/marketGradeLabels";
import { marketGroupLabels } from "@/lib/marketGroupLabels";
import { marketAlertLabels } from "@/lib/marketAlertLabels";
import { marketAppLabels } from "@/lib/marketAppLabels";
import { marketLabels } from "@/lib/marketLabels";
import { marketOfferLabels } from "@/lib/marketOfferLabels";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PageNotes } from "@/components/PageNotes";
import { OfferList, type OfferPiece, type OfferRow } from "./OfferList";

/**
 * /market/listings: tutti gli annunci di Steam insieme (13/12/2026, richiesta di MagicOfHands), per chi compra e cerca
 * l'offerta più bassa. Solo Origins. Dal 17/12/2026 anche quelli di OmniMeta Shop, letti dal suo endpoint pubblico (uno per uno,
 * con l'ora vera in cui sono stati messi), con la scritta del negozio e il prezzo che porta all'offerta sullo Shop. Le regole stanno in src/lib/market/offers.ts, l'elenco con i filtri in OfferList.tsx.
 */

export async function marketOffersMeta(locale: Locale): Promise<Metadata> {
  const m = marketOfferLabels[locale].meta;
  const indexable = Boolean((await loadMarketBoard("origins"))?.items.some((i) => i.price !== null));
  const meta = pageMeta(locale, "/market/listings", m.title, m.description, undefined, { noindex: !indexable });
  return indexable ? meta : dropHreflang(meta);
}

export async function MarketOffersPage({ locale }: { locale: Locale }) {
  const L = marketOfferLabels[locale];
  const l = marketLabels[locale];
  const groups = marketGroupLabels[locale].names;
  const [board, reads, shopListings] = await Promise.all([
    loadMarketBoard("origins"),
    loadOfferReads(),
    // lo Shop che non risponde non toglie la pagina: restano gli annunci di Steam
    loadShopListings("page").catch((e) => {
      console.error("[market/listings] Shop", e instanceof Error ? e.message : e);
      return [];
    }),
  ]);
  const readAt = board?.status?.lastPageAt ?? null;
  const usdPerEur = board?.fx.length ? board.fx[board.fx.length - 1].usdPerEur : null;
  const known = new Set((board?.items ?? []).map((i) => i.hash_name));
  // un annuncio dello Shop entra se il pezzo è sul Tabellone (lo stesso nome di Steam) e se c'è un cambio per gli euro
  const fromShop = shopListings.flatMap((x): Offer[] => {
    const cents = shopListingUsd(x, usdPerEur);
    return cents === null || !known.has(x.hash) ? [] : [{ hash: x.hash, grade: x.grade, cents, n: 1, seen: x.listedAt, since: x.listedAt, shop: x.url }];
  });
  const offers = [...liveOffers(board?.items ?? [], reads.graded, reads.book, readAt ? Date.parse(readAt) : null), ...fromShop];
  const deals = dealsOf(offers, await loadAverages(readAt));
  // i pezzi una volta sola, gli annunci come righe corte che li indicano: sono migliaia
  const pieces: OfferPiece[] = [];
  const index = new Map<string, number>();
  const low = new Map<string, number>();
  // il più basso di Steam (la freccia del prezzo segue lui); lo Shop solo per i pezzi che su Steam adesso non hanno offerte
  for (const o of offers) if (!o.shop) low.set(o.hash, Math.min(low.get(o.hash) ?? Infinity, o.cents));
  for (const o of fromShop) if (!offers.some((x) => !x.shop && x.hash === o.hash)) low.set(o.hash, Math.min(low.get(o.hash) ?? Infinity, o.cents));
  for (const e of marketEntries(board?.items ?? [], "origins", locale)) {
    if (!low.has(e.hash)) continue;
    index.set(e.hash, pieces.length);
    const group = e.group ?? "other";
    pieces.push({
      slug: e.slug,
      title: e.title,
      tags: e.tags.map((t) => t.replace(BASE_SET, "")),
      type: CARD_GROUPS.includes(group) ? "cards" : group,
      image: e.art ?? (e.icon ? iconUrl(e.icon, 200) : e.fallback),
      steam: listingUrl(MARKET_SOURCES.origins, e.hash),
      haystack: e.haystack,
      low: low.get(e.hash)!,
      tick: tickOf(e.price, e.pricePrev),
    });
  }
  const rows: OfferRow[] = offers.map((o) => [index.get(o.hash)!, shownGrade(o), o.cents, o.n, o.seen === null ? null : Math.round(o.seen / 1000), Math.round((deals.get(o)?.average ?? 0) * 10) / 10, seenGap(o), o.shop ?? null]);
  const present = new Set(pieces.map((p) => p.type));
  const types = [{ id: "cards", label: l.board.kinds.card }, ...PIECE_GROUPS.filter((g) => !CARD_GROUPS.includes(g)).map((g) => ({ id: g as string, label: groups[g] }))].filter((t) => present.has(t.id));
  return (
    // a tutta larghezza dal 13/12/2026 (Pierluigi): più annunci in una schermata, la griglia aggiunge colonne da sola
    <div className="px-4 py-5 sm:px-6 2xl:px-10">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: l.h1, path: href(locale, "/market") },
            { name: L.h1, path: href(locale, "/market/listings") },
          ]),
        ]}
      />
      {/* al suo posto si vede il listino */}
      <h1 className="sr-only">{L.h1}</h1>
      {rows.length ? (
        <OfferList
          pieces={pieces}
          rows={rows}
          types={types}
          usdPerEur={usdPerEur}
          locale={locale}
          base={href(locale, "/market")}
          labels={L}
          grades={{ grade: marketGradeLabels[locale].grade, none: marketGradeLabels[locale].none, unread: marketGradeLabels[locale].unread }}
          currencyLabel={l.currency.label}
          utcLabel={l.status.utc}
          viewLabels={marketAppLabels[locale].view}
          alert={{ href: href(locale, "/market/alerts"), ...marketAlertLabels[locale].button }}
          read={readAt ? { at: readAt, label: l.showcase.lastRead } : null}
        />
      ) : (
        <p className="mt-4 max-w-3xl text-pale">{L.soon}</p>
      )}
      <PageNotes>
        <section aria-labelledby="offers-notes" className="max-w-3xl">
          <h2 id="offers-notes" className="t-section">
            {l.notes.title}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-pale">
            {[L.deal.note, L.time.note, ...L.notes, L.tick.note, L.shopNote, l.notes.points[1]].map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </PageNotes>
    </div>
  );
}
