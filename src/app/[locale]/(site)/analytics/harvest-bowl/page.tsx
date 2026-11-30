import type { Metadata } from "next";
import Link from "@/components/IntentLink";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { formatDate, href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { getCard, type Card } from "@/lib/data/cards";
import { harvestStats as S } from "@/lib/data/harvestBowlStats";
import { fillHarvestStats as fmt, harvestStatsLabels } from "@/lib/harvestStatsLabels";
import { encodeOmCode } from "@/lib/deckcode";
import { fmtDec, fmtInt, pct, pctNum, pctUnit } from "@/lib/tracker/snapshot";
import { CardName, DeckCardGrid } from "@/components/CardChip";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PageNotes } from "@/components/PageNotes";
import { CardArt, SectionHead } from "@/components/analytics/parts";
import { AnalyticsReveal } from "@/components/analytics/AnalyticsReveal";

/*
  Harvest Bowl 2026 in numeri (30/11/2026). Pierluigi: "di queste statistiche crea una pagina sul sito «Statistiche
  harvest bowl» con lo stile del nostro analytics". Stesso linguaggio grafico di /analytics e /analytics/crimson-cup
  (fasce `.an-*`, barre e celle `.cc-*`), dati statici da src/lib/data/harvestBowlStats.ts (i quattro tornei sono chiusi,
  i numeri non cambiano più), testi in src/lib/harvestStatsLabels.ts.

  Regole: vittorie senza mirror di Leggendaria, carte una volta per mazzo, soglie minime scritte sulla pagina, nessun
  nome tranne il vincitore (già nella news), mai iscritti né assenti. Indicizzabile in tutte le lingue, in sitemap.
*/

const PAGE = "/analytics/harvest-bowl";
const NEWS = "/news/harvest-bowl-baine1-wins";
const MIN_LEG_MATCHES = 40;
const MIN_CARD_MATCHES = 150;
const MIN_LIFT = 60;
const FEW_MATCHUP = 30;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = harvestStatsLabels[locale];
  return pageMeta(locale, PAGE, L.meta.title, L.meta.description, "/media/news-harvest-bowl-final-day.webp", { imageAlt: L.h1 });
}

/** Come `fmt`, ma i segnaposto possono essere nodi (nomi delle Leggendarie con la stella). */
const fmtNode = (s: string, v: Record<string, ReactNode>): ReactNode[] =>
  s.split(/(\{\w+\})/).map((part, i) => {
    const k = /^\{(\w+)\}$/.exec(part)?.[1];
    return <Fragment key={i}>{k && k in v ? v[k] : part}</Fragment>;
  });

/** Una scala da 0 a un tetto tondo sopra il valore più alto: le barre restano leggibili e mai esagerate. */
const ceilTo = (max: number, step = 0.1) => Math.max(step, Math.min(1, Math.ceil(max / step - 1e-9) * step));

const rate = (w: number, n: number) => (n > 0 ? w / n : 0);
const ci95 = (w: number, n: number) => (n > 0 ? 1.96 * Math.sqrt((rate(w, n) * (1 - rate(w, n))) / n) : 0);

type EventId = keyof typeof S.eventDecks;
const EVENTS: EventId[] = ["warmup", "q1", "q2", "finals"];

export default async function HarvestStatsPage({ params }: { params: LocaleParams }) {
  const { locale, dict: d } = await resolveLocale(params);
  const L = harvestStatsLabels[locale];
  const unit = pctUnit(locale);
  const P = (r: number, digits = 1) => pct(r, locale, digits);
  const N = (n: number) => fmtInt(n, locale);
  const legendaryLabel = d.common.legendary;
  const cardHref = (card: Card) => href(locale, `/cards/${card.slug}`);
  const legName = (card: Card) => <CardName name={card.name} legendary legendaryLabel={legendaryLabel} />;
  const nameOf = (slug: string) => getCard(slug)?.name ?? slug;
  const builderHref = (legendary: string, cards: readonly string[]) =>
    `${href(locale, "/deck-builder")}#${encodeOmCode({ name: nameOf(legendary), legendary, cards: [...cards], customCards: [] })}`;

  /* ---------- Leggendarie ---------- */
  const totalDecks = S.totals.decks;
  const legs = S.legendaries.flatMap((l) => {
    const card = getCard(l.slug);
    if (!card) return [];
    return [
      {
        ...l,
        card,
        share: rate(l.decks, totalDecks),
        wr: rate(l.wins, l.matches),
        ci: ci95(l.wins, l.matches),
        gameWr: rate(l.gamesWon, l.gamesWon + l.gamesLost),
        sweepRate: rate(l.sweeps, l.wins),
        finalsShare: rate(l.byEvent.finals, S.eventDecks.finals),
      },
    ];
  });
  const byWr = legs.filter((l) => l.matches >= MIN_LEG_MATCHES).sort((a, b) => b.wr - a.wr);
  const shareAxis = ceilTo(Math.max(...legs.map((l) => l.share)));
  const legBy = (slug: string) => legs.find((l) => l.slug === slug);
  const top = legs[0];
  const pigs = legBy("three-not-so-little-pigs") ?? top;
  const legion = legBy("legion-of-the-dead");
  const vh = legBy("van-helsing");
  const mu = (a: string, b: string) => S.matchups.find((m) => m.a === a && m.b === b);
  const vhVsLegion = vh && legion ? mu(vh.slug, legion.slug) : undefined;
  const top5 = legs.slice(0, 5);
  const finalsFive = legs.filter((l) => l.finalsSwiss > 0).sort((a, b) => rate(b.finalsFivePlus, b.finalsSwiss) - rate(a.finalsFivePlus, a.finalsSwiss) || b.finalsSwiss - a.finalsSwiss);
  const eventLegs = legs.slice(0, 6);
  const eventAxis = Math.max(...eventLegs.flatMap((l) => EVENTS.map((e) => rate(l.byEvent[e], S.eventDecks[e]))));
  const heat = (r: number, axis: number, max: number): CSSProperties => ({ "--heat": `${Math.round((r / Math.max(axis, 1e-9)) * max)}%` }) as CSSProperties;

  /* ---------- carte ---------- */
  const cards = S.cards.flatMap((c, i) => {
    const card = getCard(c.slug);
    return card ? [{ ...c, card, rank: i + 1, share: rate(c.decks, totalDecks), wr: rate(c.wins, c.matches) }] : [];
  });
  const topCards = cards.slice(0, 20);
  const cardAxis = ceilTo(Math.max(...topCards.map((c) => c.share)));
  const solid = cards.filter((c) => c.matches >= MIN_CARD_MATCHES);
  const best = [...solid].sort((a, b) => b.wr - a.wr).slice(0, 8);
  const worst = [...solid].sort((a, b) => a.wr - b.wr).slice(0, 8);

  const liftRow = (x: (typeof S.liftUp)[number]) => {
    const card = getCard(x.card);
    const leg = getCard(x.legendary);
    if (!card || !leg) return null;
    const a = rate(x.withWins, x.withMatches);
    const b = rate(x.withoutWins, x.withoutMatches);
    const diff = a - b;
    return (
      <li key={`${x.legendary}-${x.card}`} className="cc-bar-row">
        <Link href={cardHref(card)} prefetch={false} className="cc-thumb" tabIndex={-1} aria-hidden="true">
          <CardArt src={card.image} thumb={card.thumb} name={card.name} width={40} />
        </Link>
        <span className="cc-name">
          <Link href={cardHref(card)} prefetch={false}>
            {card.name}
          </Link>
          <small>
            {legName(leg)} · {fmt(L.lift.with, { wr: P(a), n: N(x.withMatches) })} · {fmt(L.lift.without, { wr: P(b), n: N(x.withoutMatches) })}
          </small>
        </span>
        <span className="cc-val">
          <b className={`an-delta ${diff > 0 ? "is-up" : "is-down"}`}>
            {diff > 0 ? "+" : "−"}
            {fmtDec(Math.abs(diff) * 100, locale, 1)} pt
          </b>
        </span>
      </li>
    );
  };

  /* ---------- costruzione ---------- */
  const manaAxis = ceilTo(Math.max(...S.manaCurve.map((b) => rate(b.wins, b.matches))));
  const spellAxis = ceilTo(Math.max(...S.spellCount.map((b) => rate(b.wins, b.matches))));
  const lastSpell = Math.max(...S.spellCount.map((b) => b.value));

  /* ---------- vincitore e Top 8 ---------- */
  const W = S.winner;
  const wLeg = getCard(W.legendary);
  const wTotal = W.sameLegendaryDecks;
  const sortedWinnerCards = [...W.cardCounts].sort((a, b) => a.inSameLegendary - b.inSameLegendary || nameOf(a.slug).localeCompare(nameOf(b.slug)));

  const index = [
    { href: "#legendaries", label: L.index.legendaries, count: legs.length },
    { href: "#matchups", label: L.index.matchups, count: undefined },
    { href: "#cards", label: L.index.cards, count: cards.length },
    { href: "#lists", label: L.index.lists, count: S.lists.length },
    { href: "#build", label: L.index.build, count: undefined },
    { href: "#winner", label: L.index.winner, count: undefined },
  ];

  const readDate = formatDate(locale, S.read);

  return (
    <div className="an-page">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "OriginsMeta", path: href(locale) },
            { name: d.nav.analytics, path: href(locale, "/analytics") },
            { name: L.h1, path: href(locale, PAGE) },
          ]),
        ]}
      />
      <header className="an-wrap an-head">
        <p className="kicker text-mint">
          <Link href={href(locale, "/analytics")} className="hover:underline">
            {L.kicker}
          </Link>
        </p>
        <h1 className="t-page mt-2">{L.h1}</h1>
        <p className="an-lead mt-3">{fmt(L.lead, { decks: N(totalDecks), matches: N(S.totals.matches), games: N(S.totals.games) })}</p>
        <div className="an-head-actions">
          <Link href={href(locale, "/analytics")} prefetch={false} className="btn btn-ghost text-xs">
            ← {L.back}
          </Link>
          <Link href={href(locale, NEWS)} prefetch={false} className="btn btn-primary text-xs">
            {L.newsLink} →
          </Link>
          <Link href={href(locale, "/events/harvest-bowl")} prefetch={false} className="link-mint text-sm font-bold">
            {L.eventLink}
          </Link>
          <a href="#how-to-read" className="link-mint text-sm font-bold">
            {L.howTo}
          </a>
        </div>
      </header>

      <nav aria-label={d.tier.onThisPage} className="an-index">
        <ol className="an-wrap">
          {index.map((it, i) => (
            <li key={it.href}>
              <a href={it.href}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                {it.label}
                {it.count !== undefined ? <span className="an-index-count">{N(it.count)}</span> : null}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Il palco: i numeri del torneo e tre fatti */}
      <section className="an-band an-band--stage is-top" aria-labelledby="hb-snap">
        <div className="an-wrap">
          <div className="an-panel an-snapshot an-reveal">
            <h2 id="hb-snap" className="sr-only">
              {L.snapshot.title}
            </h2>
            <div className="an-snap-top">
              <span className="an-plate">
                <span>{L.snapshot.plate}</span>
              </span>
              <span className="an-snap-patch">27–30/11/2026</span>
              <span className="an-live">{L.snapshot.source}</span>
            </div>
            <div className="an-snap-grid">
              <div className="an-cell-slot">
                <a className="an-cell" href="#lists">
                  <span className="kicker an-cell-label">{L.snapshot.decks}</span>
                  <span className="an-cell-value">{N(totalDecks)}</span>
                  <span className="an-cell-sub">{fmt(L.snapshot.decksSub, { lists: N(S.totals.distinctLists), cards: N(S.totals.distinctCards) })}</span>
                </a>
              </div>
              <div className="an-cell-slot">
                <a className="an-cell" href="#legendaries">
                  <span className="kicker an-cell-label">{L.snapshot.matches}</span>
                  <span className="an-cell-value">{N(S.totals.matches)}</span>
                  <span className="an-cell-sub">{fmt(L.snapshot.matchesSub, { games: N(S.totals.games), sweep: P(rate(S.totals.sweeps, S.totals.matches), 0) })}</span>
                </a>
              </div>
              <div className="an-cell-slot">
                <a className="an-cell" href="#legendaries">
                  <span className="kicker an-cell-label">{L.snapshot.minutes}</span>
                  <span className="an-cell-value">{N(S.totals.medianMinutes)}</span>
                  <span className="an-cell-sub">{L.snapshot.minutesSub}</span>
                </a>
              </div>
              {top ? (
                <div className="an-cell-slot is-full is-wide">
                  <a className="an-cell is-wide" href="#legendaries">
                    <span className="an-cell-thumb">
                      <CardArt src={top.card.image} thumb={top.card.thumb} name={top.card.name} width={76} eager />
                    </span>
                    <span className="min-w-0">
                      <span className="kicker an-cell-label">{L.snapshot.top}</span>
                      <span className="an-cell-name">{legName(top.card)}</span>
                      <span className="an-cell-value">
                        {pctNum(top.share, locale)}
                        <small>{unit}</small>
                      </span>
                      <span className="an-cell-sub">{fmt(L.snapshot.topSub, { p: P(top.share), f: P(top.finalsShare) })}</span>
                    </span>
                  </a>
                </div>
              ) : null}
              {wLeg ? (
                <div className="an-cell-slot is-full is-wide">
                  <a className="an-cell is-wide" href="#winner">
                    <span className="an-cell-thumb">
                      <CardArt src={wLeg.image} thumb={wLeg.thumb} name={wLeg.name} width={76} eager />
                    </span>
                    <span className="min-w-0">
                      <span className="kicker an-cell-label">{L.snapshot.winner}</span>
                      <span className="an-cell-name">{legName(wLeg)}</span>
                      <span className="an-cell-sub">{L.snapshot.winnerSub}</span>
                    </span>
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          <div className="an-stories">
            {pigs ? (
              <article className="an-story">
                <span className="kicker">{L.stories.pigs.kicker}</span>
                <p>{fmtNode(L.stories.pigs.text, { name: <strong>{legName(pigs.card)}</strong>, p: P(pigs.finalsShare), wr: P(pigs.wr), m: N(pigs.mirror) })}</p>
              </article>
            ) : null}
            {legion ? (
              <article className="an-story">
                <span className="kicker">{L.stories.legion.kicker}</span>
                <p>{fmtNode(L.stories.legion.text, { name: <strong>{legName(legion.card)}</strong>, wr: P(legion.wr), good: N(legion.finalsFivePlus), n: N(legion.finalsSwiss) })}</p>
              </article>
            ) : null}
            {vh && legion && vhVsLegion ? (
              <article className="an-story is-watch">
                <span className="kicker">{L.stories.trap.kicker}</span>
                <p>
                  {fmtNode(L.stories.trap.text, {
                    name: <strong>{legName(vh.card)}</strong>,
                    wr: P(vh.wr),
                    vs: P(1 - rate(vhVsLegion.wins, vhVsLegion.matches), 0),
                    other: <strong>{legName(legion.card)}</strong>,
                  })}
                </p>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      {/* 01 Leggendarie */}
      <section id="legendaries" className="an-band an-band--felt" aria-labelledby="hb-h-legendaries">
        <div className="an-wrap">
          <SectionHead num={1} kicker={L.legendaries.kicker} title={L.legendaries.title} id="hb-h-legendaries" meta={fmt(L.legendaries.meta, { n: N(legs.length) })} />
          <p className="an-lead">{L.legendaries.lead}</p>

          <div className="an-block">
            <h3 className="an-sub-h">{fmt(L.legendaries.wrTitle, { min: MIN_LEG_MATCHES })}</h3>
            <ol className="cc-bars an-reveal">
              {byWr.map((l, i) => (
                <li key={l.slug} className="cc-bar-row">
                  <span className="cc-rank" aria-hidden="true">
                    {i + 1}
                  </span>
                  <Link href={cardHref(l.card)} prefetch={false} className="cc-thumb" tabIndex={-1} aria-hidden="true">
                    <CardArt src={l.card.image} thumb={l.card.thumb} name={l.card.name} width={40} />
                  </Link>
                  <span className="cc-name">
                    <Link href={cardHref(l.card)} prefetch={false}>
                      {legName(l.card)}
                    </Link>
                    <small>
                      {fmt(L.legendaries.rowMatches, { w: N(l.wins), n: N(l.matches) })} · {fmt(L.legendaries.rowCi, { ci: P(l.ci) })}
                    </small>
                  </span>
                  <span className="cc-track" aria-hidden="true">
                    <span className={`cc-fill${l.wr < 0.5 ? " is-ban" : ""}`} style={{ width: `${l.wr * 100}%` }} />
                  </span>
                  <span className="cc-val">
                    <b>{P(l.wr)}</b>
                    <small>{fmt(L.legendaries.rowDecks, { n: N(l.decks) })}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="an-block">
            <h3 className="an-sub-h">{L.legendaries.shareTitle}</h3>
            <ol className="cc-bars an-reveal">
              {legs.map((l, i) => (
                <li key={l.slug} className="cc-bar-row">
                  <span className="cc-rank" aria-hidden="true">
                    {i + 1}
                  </span>
                  <Link href={cardHref(l.card)} prefetch={false} className="cc-thumb" tabIndex={-1} aria-hidden="true">
                    <CardArt src={l.card.image} thumb={l.card.thumb} name={l.card.name} width={40} />
                  </Link>
                  <span className="cc-name">
                    <Link href={cardHref(l.card)} prefetch={false}>
                      {legName(l.card)}
                    </Link>
                    <small>{fmt(L.legendaries.rowDecks, { n: N(l.decks) })}</small>
                  </span>
                  <span className="cc-track" aria-hidden="true">
                    <span className="cc-fill" style={{ width: `${(l.share / shareAxis) * 100}%` }} />
                  </span>
                  <span className="cc-val">
                    <b>{P(l.share)}</b>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="an-block">
            <h3 className="an-sub-h">{L.legendaries.eventsTitle}</h3>
            <p className="an-lead">{L.legendaries.eventsLead}</p>
            <div className="an-panel an-table-box">
              <table className="an-table an-sticky-col cc-heat-table">
                <thead>
                  <tr>
                    <th scope="col">{L.legendaries.cols.legendary}</th>
                    {EVENTS.map((e) => (
                      <th key={e} scope="col" className="is-num">
                        {L.legendaries.events[e]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {eventLegs.map((l) => (
                    <tr key={l.slug}>
                      <td>
                        <Link href={cardHref(l.card)} prefetch={false} className="an-table-link">
                          {legName(l.card)}
                        </Link>
                      </td>
                      {EVENTS.map((e) => {
                        const r = rate(l.byEvent[e], S.eventDecks[e]);
                        return (
                          <td key={e} className="is-num cc-heat" style={heat(r, eventAxis, 35)}>
                            {P(r)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="an-block">
            <h3 className="an-sub-h">{L.legendaries.fiveTitle}</h3>
            <ol className="cc-bars an-reveal">
              {finalsFive.map((l) => (
                <li key={l.slug} className="cc-bar-row">
                  <Link href={cardHref(l.card)} prefetch={false} className="cc-thumb" tabIndex={-1} aria-hidden="true">
                    <CardArt src={l.card.image} thumb={l.card.thumb} name={l.card.name} width={40} />
                  </Link>
                  <span className="cc-name">
                    <Link href={cardHref(l.card)} prefetch={false}>
                      {legName(l.card)}
                    </Link>
                    <small>{fmt(L.legendaries.fiveRow, { good: N(l.finalsFivePlus), n: N(l.finalsSwiss) })}</small>
                  </span>
                  <span className="cc-track" aria-hidden="true">
                    <span className="cc-fill" style={{ width: `${rate(l.finalsFivePlus, l.finalsSwiss) * 100}%` }} />
                  </span>
                  <span className="cc-val">
                    <b>{P(rate(l.finalsFivePlus, l.finalsSwiss), 0)}</b>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <details className="an-data">
            <summary>{L.legendaries.tableSummary}</summary>
            <div className="an-panel an-table-box">
              <table className="an-table an-sticky-col">
                <caption>{L.legendaries.tableCaption}</caption>
                <thead>
                  <tr>
                    {Object.values(L.legendaries.cols).map((label) => (
                      <th key={label} scope="col">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {legs.map((l) => (
                    <tr key={l.slug}>
                      <td>
                        <Link href={cardHref(l.card)} prefetch={false} className="an-table-link">
                          {legName(l.card)}
                        </Link>
                      </td>
                      <td className="is-num">{N(l.decks)}</td>
                      <td className="is-num">{P(l.share)}</td>
                      <td className="is-num">
                        <b>{l.matches ? P(l.wr) : "—"}</b> {l.matches ? <small>({N(l.matches)})</small> : null}
                      </td>
                      <td className="is-num">{l.gamesWon + l.gamesLost ? P(l.gameWr) : "—"}</td>
                      <td className="is-num">{l.wins ? P(l.sweepRate) : "—"}</td>
                      <td className="is-num">{N(l.mirror)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      {/* 02 Matchup */}
      <section id="matchups" className="an-band an-band--deep" aria-labelledby="hb-h-matchups">
        <div className="an-wrap">
          <SectionHead num={2} kicker={L.matchups.kicker} title={L.matchups.title} id="hb-h-matchups" />
          <p className="an-lead">{L.matchups.lead}</p>
          <div className="an-panel an-table-box">
            <table className="an-table an-sticky-col cc-heat-table">
              <caption>{L.matchups.caption}</caption>
              <thead>
                <tr>
                  <th scope="col">{L.matchups.row}</th>
                  {top5.map((c) => (
                    <th key={c.slug} scope="col" className="is-num">
                      {c.card.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {top5.map((r) => (
                  <tr key={r.slug}>
                    <th scope="row">
                      <Link href={cardHref(r.card)} prefetch={false} className="an-table-link">
                        {legName(r.card)}
                      </Link>
                    </th>
                    {top5.map((c) => {
                      if (c.slug === r.slug)
                        return (
                          <td key={c.slug} className="is-num cc-heat is-none">
                            —
                          </td>
                        );
                      const m = mu(r.slug, c.slug);
                      if (!m || !m.matches)
                        return (
                          <td key={c.slug} className="is-num cc-heat is-none">
                            —
                          </td>
                        );
                      const wr = rate(m.wins, m.matches);
                      const up = wr >= 0.5;
                      return (
                        <td
                          key={c.slug}
                          className={`is-num cc-heat${up ? "" : " is-ban"}${m.matches < FEW_MATCHUP ? " is-few" : ""}`}
                          style={heat(Math.abs(wr - 0.5), 0.25, up ? 35 : 50)}
                        >
                          <b>{P(wr, 0)}</b> <small>({N(m.matches)})</small>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cc-heat-note">{L.matchups.few}</p>
        </div>
      </section>

      {/* 03 Carte */}
      <section id="cards" className="an-band an-band--felt" aria-labelledby="hb-h-cards">
        <div className="an-wrap">
          <SectionHead num={3} kicker={L.cards.kicker} title={L.cards.title} id="hb-h-cards" meta={fmt(L.cards.meta, { n: N(cards.length) })} />
          <p className="an-lead">{fmt(L.cards.lead, { decks: N(totalDecks) })}</p>
          <div className="an-feats">
            {topCards.slice(0, 3).map((c) => (
              <article key={c.slug} className="an-feat an-reveal">
                <Link href={cardHref(c.card)} prefetch={false}>
                  <CardArt src={c.card.image} thumb={c.card.thumb} name={c.card.name} width={84} alt={c.card.name} />
                </Link>
                <div className="min-w-0">
                  <span className="kicker">{fmt(L.cards.position, { n: c.rank })}</span>
                  <h3>
                    <Link href={cardHref(c.card)} prefetch={false}>
                      {c.card.name}
                    </Link>
                  </h3>
                  <div className="an-big-wr">
                    {pctNum(c.share, locale)}
                    <small>{unit}</small>
                  </div>
                  <p>
                    {fmt(L.cards.rowDecks, { n: N(c.decks) })} · {fmt(L.cards.rowWr, { wr: P(c.wr) })}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <ol className="cc-bars an-reveal">
            {topCards.map((c) => (
              <li key={c.slug} className="cc-bar-row">
                <span className="cc-rank" aria-hidden="true">
                  {c.rank}
                </span>
                <Link href={cardHref(c.card)} prefetch={false} className="cc-thumb" tabIndex={-1} aria-hidden="true">
                  <CardArt src={c.card.image} thumb={c.card.thumb} name={c.card.name} width={40} />
                </Link>
                <span className="cc-name">
                  <Link href={cardHref(c.card)} prefetch={false}>
                    {c.card.name}
                  </Link>
                  <small>
                    {c.card.mana !== undefined ? `${c.card.mana} · ` : ""}
                    {c.card.type === "spell" ? d.common.spell : d.common.unit} · {fmt(L.cards.rowWr, { wr: P(c.wr) })}
                  </small>
                </span>
                <span className="cc-track" aria-hidden="true">
                  <span className="cc-fill" style={{ width: `${(c.share / cardAxis) * 100}%` }} />
                </span>
                <span className="cc-val">
                  <b>{P(c.share)}</b>
                  <small>{fmt(L.cards.rowDecks, { n: N(c.decks) })}</small>
                </span>
              </li>
            ))}
          </ol>

          <div className="cc-final-stats">
            {[
              { title: L.cards.bestTitle, list: best },
              { title: L.cards.worstTitle, list: worst },
            ].map((box) => (
              <div key={box.title} className="an-panel cc-final-stat">
                <h3 className="an-h2">{box.title}</h3>
                <p className="an-muted text-sm">{fmt(L.cards.bestLead, { min: MIN_CARD_MATCHES })}</p>
                <ul>
                  {box.list.map((c) => {
                    const main = getCard(c.mainLegendary);
                    return (
                      <li key={c.slug}>
                        <CardArt src={c.card.image} thumb={c.card.thumb} name={c.card.name} width={34} />
                        <span className="min-w-0">
                          <Link href={cardHref(c.card)} prefetch={false}>
                            {c.card.name}
                          </Link>
                          {main ? <small className="block an-muted">{fmt(L.cards.mainIn, { name: main.name })}</small> : null}
                        </span>
                        <span className="cc-final-count">
                          {P(c.wr)} <small>({N(c.matches)})</small>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="an-block">
            <h3 className="an-sub-h">{L.lift.title}</h3>
            <p className="an-lead">{fmt(L.lift.lead, { min: MIN_LIFT })}</p>
            <div className="cc-final-stats">
              <div className="an-panel cc-final-stat">
                <h4 className="an-sub-h">{L.lift.upTitle}</h4>
                <ol className="cc-bars">{S.liftUp.map(liftRow)}</ol>
              </div>
              <div className="an-panel cc-final-stat">
                <h4 className="an-sub-h">{L.lift.downTitle}</h4>
                <ol className="cc-bars">{S.liftDown.map(liftRow)}</ol>
              </div>
            </div>
            <p className="cc-heat-note">{L.lift.caution}</p>
          </div>
        </div>
      </section>

      {/* 04 Liste */}
      <section id="lists" className="an-band an-band--deep" aria-labelledby="hb-h-lists">
        <div className="an-wrap">
          <SectionHead num={4} kicker={L.lists.kicker} title={L.lists.title} id="hb-h-lists" />
          <p className="an-lead">{fmt(L.lists.lead, { distinct: N(S.totals.distinctLists), decks: N(totalDecks) })}</p>
          <div className="cc-final-decks">
            {S.lists.map((x, i) => {
              const leg = getCard(x.legendary);
              return (
                <article key={i} className="an-panel cc-final-deck">
                  <div className="cc-final-deck-head">
                    <h3 className="cc-final-deck-name">{leg ? legName(leg) : x.legendary}</h3>
                    <p className="cc-final-deck-stats">
                      {fmt(L.lists.copies, { n: N(x.copies) })} · {fmt(L.lists.record, { wr: P(rate(x.wins, x.matches)), n: N(x.matches) })}
                    </p>
                  </div>
                  <div className="mt-3">
                    <DeckCardGrid slugs={[x.legendary, ...x.cards]} locale={locale} />
                  </div>
                  <div className="cc-final-actions">
                    <span className="an-muted text-xs">{fmt(L.lists.events, { list: x.events.map((e) => L.legendaries.events[e as EventId]).join(", ") })}</span>
                    <Link href={builderHref(x.legendary, x.cards)} prefetch={false} className="link-mint text-xs font-bold">
                      {L.lists.open} →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 Costruzione */}
      <section id="build" className="an-band an-band--felt" aria-labelledby="hb-h-build">
        <div className="an-wrap">
          <SectionHead num={5} kicker={L.build.kicker} title={L.build.title} id="hb-h-build" />
          <p className="an-lead">{L.build.lead}</p>
          <div className="cc-final-stats">
            <div className="an-panel cc-final-stat">
              <h3 className="an-sub-h">{L.build.manaTitle}</h3>
              <ol className="cc-bars">
                {S.manaCurve.map((b) => {
                  const wr = rate(b.wins, b.matches);
                  return (
                    <li key={b.value} className="cc-bar-row">
                      <span className="cc-name">
                        {fmt(L.build.manaRow, { v: fmtDec(b.value, locale, 1) })}
                        <small>{fmt(L.legendaries.rowMatches, { w: N(b.wins), n: N(b.matches) })}</small>
                      </span>
                      <span className="cc-track" aria-hidden="true">
                        <span className={`cc-fill${wr < 0.5 ? " is-ban" : ""}`} style={{ width: `${(wr / manaAxis) * 100}%` }} />
                      </span>
                      <span className="cc-val">
                        <b>{P(wr)}</b>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="an-panel cc-final-stat">
              <h3 className="an-sub-h">{L.build.spellsTitle}</h3>
              <ol className="cc-bars">
                {S.spellCount.map((b) => {
                  const wr = rate(b.wins, b.matches);
                  return (
                    <li key={b.value} className="cc-bar-row">
                      <span className="cc-name">
                        {fmt(b.value === lastSpell && b.value >= 8 ? L.build.spellsMore : L.build.spellsRow, { v: N(b.value) })}
                        <small>{fmt(L.legendaries.rowMatches, { w: N(b.wins), n: N(b.matches) })}</small>
                      </span>
                      <span className="cc-track" aria-hidden="true">
                        <span className={`cc-fill${wr < 0.5 ? " is-ban" : ""}`} style={{ width: `${(wr / spellAxis) * 100}%` }} />
                      </span>
                      <span className="cc-val">
                        <b>{P(wr)}</b>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <div className="cc-final-stats">
            <div className="an-panel cc-final-stat">
              <h3 className="an-sub-h">{L.build.shapeTitle}</h3>
              <ul>
                {S.legendaryShape.map((x) => {
                  const card = getCard(x.slug);
                  return card ? (
                    <li key={x.slug}>
                      <CardArt src={card.image} thumb={card.thumb} name={card.name} width={34} />
                      <span className="min-w-0">{legName(card)}</span>
                      <span className="cc-final-count">{fmt(L.build.shapeRow, { m: fmtDec(x.mana, locale, 2), s: fmtDec(x.spells, locale, 1) })}</span>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
            <div className="an-panel cc-final-stat">
              <h3 className="an-sub-h">{L.build.sideTitle}</h3>
              <p className="an-muted text-sm">{L.build.sideLead}</p>
              <ul>
                {S.sideboard.map((x) => {
                  const card = getCard(x.slug);
                  return card ? (
                    <li key={x.slug}>
                      <CardArt src={card.image} thumb={card.thumb} name={card.name} width={34} />
                      <Link href={cardHref(card)} prefetch={false} className="min-w-0">
                        {card.name}
                      </Link>
                      <span className="cc-final-count">{fmt(L.build.sideRow, { n: N(x.decks) })}</span>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Il campione e la Top 8 */}
      <section id="winner" className="an-band an-band--stage" aria-labelledby="hb-h-winner">
        <div className="an-wrap">
          <SectionHead num={6} kicker={L.winner.kicker} title={fmt(L.winner.title, { legendary: wLeg?.name ?? W.legendary })} id="hb-h-winner" />
          <p className="an-lead">{fmt(L.winner.lead, { total: N(wTotal), legendary: wLeg?.name ?? W.legendary })}</p>
          <div className="cc-final-decks">
            <article className="an-panel cc-final-deck is-champion">
              <div className="cc-final-deck-head">
                <h3 className="cc-final-deck-name">{wLeg ? legName(wLeg) : W.legendary}</h3>
                <p className="cc-final-deck-stats">{W.name}</p>
              </div>
              <div className="mt-3">
                <DeckCardGrid slugs={[W.legendary, ...W.cards]} locale={locale} />
              </div>
              <p className="an-muted mt-3 text-sm">{fmt(L.winner.side, { cards: W.sideboard.map(nameOf).join(", ") })}</p>
              <div className="cc-final-actions">
                <Link href={builderHref(W.legendary, W.cards)} prefetch={false} className="link-mint text-xs font-bold">
                  {L.winner.open} →
                </Link>
              </div>
            </article>
            <div className="an-panel cc-final-stat">
              <ul>
                {sortedWinnerCards.map((x) => {
                  const card = getCard(x.slug);
                  return card ? (
                    <li key={x.slug}>
                      <CardArt src={card.image} thumb={card.thumb} name={card.name} width={34} />
                      <Link href={cardHref(card)} prefetch={false} className="min-w-0">
                        {card.name}
                      </Link>
                      <span className="cc-final-count">{fmt(L.winner.count, { n: N(x.inSameLegendary), total: N(wTotal) })}</span>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>

          <div className="cc-final-stats">
            <div className="an-panel cc-final-stat">
              <h3 className="an-h2">{L.winner.top8Title}</h3>
              <p className="an-muted text-sm">{L.winner.top8Lead}</p>
              <ul>
                {S.top8Legendaries.map((x) => {
                  const card = getCard(x.slug);
                  return card ? (
                    <li key={x.slug}>
                      <CardArt src={card.image} thumb={card.thumb} name={card.name} width={34} />
                      <span className="min-w-0">{legName(card)}</span>
                      <span className="cc-final-count">{N(x.n)}/8</span>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
            <div className="an-panel cc-final-stat">
              <h3 className="an-h2">{L.winner.top8CardsTitle}</h3>
              <ul>
                {S.top8Cards.map((x) => {
                  const card = getCard(x.slug);
                  return card ? (
                    <li key={x.slug}>
                      <CardArt src={card.image} thumb={card.thumb} name={card.name} width={34} />
                      <Link href={cardHref(card)} prefetch={false} className="min-w-0">
                        {card.name}
                      </Link>
                      <span className="cc-final-count">{fmt(L.winner.top8CardsRow, { n: N(x.top8), p: P(rate(x.finals, S.totals.finalsDecks), 0) })}</span>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="an-wrap an-closing">
        <PageNotes>
          <section id="how-to-read" className="an-notes scroll-mt-36" aria-labelledby="hb-h-notes">
            <h2 id="hb-h-notes">{L.notes.title}</h2>
            <p>{fmt(L.notes.intro, { date: readDate })}</p>
            <ul>
              {L.notes.list.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <p className="an-notes-links">
              <span>
                {L.notes.analyticsText}{" "}
                <Link href={href(locale, "/analytics")} className="link-mint font-bold">
                  {L.notes.analyticsAnchor} →
                </Link>
              </span>
              <span>
                <Link href={href(locale, NEWS)} className="link-mint font-bold">
                  {L.newsLink} →
                </Link>
              </span>
            </p>
          </section>
        </PageNotes>
      </div>
      <AnalyticsReveal />
    </div>
  );
}

