import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { getCard } from "@/lib/data/cards";
import { requireAnalyticsAccess } from "@/lib/community/analyticsAccess";
import { dropHreflang } from "@/lib/community/deckQuality";
import { analyticsSectionsLabels } from "@/lib/analyticsSectionsLabels";
import { analyticsMatchLabels } from "@/lib/analyticsMatchLabels";
import { loadMatchStats, loadSections, sectionHref, type SearchParams } from "@/lib/community/analyticsSections";
import type { Num } from "@/lib/tracker/sections";
import { fmtDec, fmtInt, pct } from "@/lib/tracker/snapshot";
import { Band, Head, Portrait, SecHead, fill, rich } from "@/components/analytics/sections/parts";
import "@/components/analytics/sections/match/match.css";

/*
  Sezione «La partita» di Analytics (posti vuoti dal 27/11/2026, riempita l'11/12/2026: Pierluigi, "Riempile di dati"):
  quanto durano le partite, quanto vale un vantaggio, mana, primo o secondo, mulligan e carte sul tabellone. Numeri di
  `loadMatchStats` (tracker_stats_match): durata e mana da tutte le partite della patch, il resto da quelle con il
  registro della 0.9 (Tracker 2.1). Una parte senza numeri non si mostra. Mai il numero di giocatori.
*/

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  await requireAnalyticsAccess();
  const L = analyticsMatchLabels[locale].match;
  return dropHreflang(pageMeta(locale, "/analytics/match", `${L.title} · Analytics`, L.description, undefined, { noindex: true }));
}

/** Quante carte nelle liste. */
const TOP_HAND = 16;
const TOP_BOARD = 6;
/** Dal round 14 in poi una colonna sola. */
const CAP = 14;

export default async function MatchPage({ params, searchParams }: { params: LocaleParams; searchParams: SearchParams }) {
  const { locale } = await resolveLocale(params);
  await requireAnalyticsAccess();
  const C = analyticsSectionsLabels[locale].common;
  const L = analyticsMatchLabels[locale].match;
  const sez = await loadSections(searchParams);
  const stats = sez ? await loadMatchStats(sez.cur.patch) : null;
  if (!sez || !stats)
    return (
      <Band top tone="stage">
        <SecHead as="h1" title={L.title} brief={[C.unavailable]} />
      </Band>
    );

  const P = (r: number) => pct(r, locale, 0);
  const N = (v: number, d = 1) => fmtDec(v, locale, d);
  const games = (v: number) => (v === 1 ? C.gamesOne : fill(C.games, { n: fmtInt(v, locale) }));
  const name = (slug: string) => getCard(slug)?.name ?? slug;
  const card = (slug: string) => (
    <Link href={href(locale, `/cards/${slug}`)} prefetch={false} className="hover:text-mint">
      {name(slug)}
    </Link>
  );
  const dash = <span className="sez-flat">–</span>;
  const wr = (v: Num | null | undefined) =>
    v ? (
      <>
        <span className={`sez-num ${v.games < 20 ? "sez-thin" : ""}`}>{P(v.r)}</span>
        <span className="sez-note block">{games(v.games)}</span>
      </>
    ) : (
      dash
    );

  /* le cose da sapere */
  const brief: ReactNode[] = [];
  const t = stats.totals;
  if (stats.avgRounds !== null)
    brief.push(t?.minutes ? rich(L.lengthMinutes, { r: N(stats.avgRounds), m: fmtInt(Math.round(t.minutes), locale) }) : rich(L.length, { r: N(stats.avgRounds) }));
  for (const r of [5, 6, 4, 7]) {
    const cells = stats.curve.filter((c) => c.round === r && c.lead >= 3);
    const n = cells.reduce((a, c) => a + c.games, 0);
    if (n < 20) continue;
    brief.push(rich(L.lead, { t: r, p: P(cells.reduce((a, c) => a + c.wins, 0) / n) }));
    break;
  }
  if (t?.opener && t.opener.games >= 20) brief.push(rich(L.opener, { p: P(t.opener.r) }));
  const paced = stats.lengths.filter((l) => l.games >= 20);
  if (paced.length >= 2) {
    const a = paced[0];
    const b = paced[paced.length - 1];
    brief.push(rich(L.pace, { fast: name(a.slug), a: N(a.rounds), slow: name(b.slug), b: N(b.rounds) }));
  }

  // i primi round, dove non finisce quasi nessuna partita, restano fuori
  const start = stats.histogram.find((h) => h.share >= 0.005)?.round ?? 1;
  const bars = stats.histogram.filter((h) => h.round >= start && h.round < CAP).map((h) => ({ label: String(h.round), share: h.share }));
  const tail = stats.histogram.filter((h) => h.round >= CAP).reduce((a, h) => a + h.share, 0);
  if (tail > 0) bars.push({ label: `${CAP}+`, share: tail });
  const topBar = Math.max(0.01, ...bars.map((b) => b.share));

  const withDetails = stats.legendaries.size > 0;
  // colonne che hanno numeri solo con i dettagli: minuti, da primo, da secondo
  const cols = L.cols.split("|").filter((_, i) => withDetails || ![2, 5, 6].includes(i));
  const legRows = [...stats.lengths].sort((a, b) => b.games - a.games);
  const curveRounds = [...new Set(stats.curve.map((c) => c.round))].sort((a, b) => a - b);
  const hand = [...stats.hand].sort((a, b) => b.seen - a.seen).slice(0, TOP_HAND).sort((a, b) => b.keepRate - a.keepRate);

  // le carte giocate abbastanza da non farsi trarre in inganno dal caso
  const plays = stats.board.reduce((a, b) => a + b.copies, 0);
  const common = stats.board.filter((b) => b.copies >= Math.max(5, plays * 0.004));
  const top = (rows: { slug: string; v: number; w: number }[]) => rows.filter((r) => r.v > 0).sort((a, b) => b.w - a.w).slice(0, TOP_BOARD);
  const lists = [
    { title: L.dies, unit: L.diesUnit, rows: top(common.map((b) => ({ slug: b.slug, v: (b.deaths * 10) / b.copies, w: b.deaths / b.copies }))) },
    { title: L.made, unit: L.madeUnit, rows: top(stats.made.map((m) => ({ slug: m.slug, v: m.n / m.games, w: m.n }))) },
    { title: L.hits, unit: L.hitsUnit, rows: top(common.map((b) => ({ slug: b.slug, v: b.damage / b.copies, w: b.damage / b.copies }))) },
  ].filter((l) => l.rows.length);

  return (
    <>
      <Band top tone="stage">
        <SecHead as="h1" title={L.title} brief={brief} />
        {!withDetails ? <p className="pen-note mb-4 text-gold">{L.waiting}</p> : null}
        {bars.length ? (
          <>
            <h2 className="font-display text-lg font-semibold text-chalk">{L.roundsTitle}</h2>
            <p className="sez-note">{L.roundsLead}</p>
            <ol className="mt-bars" style={{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }}>
              {bars.map((b) => (
                <li key={b.label} title={fill(L.roundsAxis, { t: b.label, p: P(b.share) })}>
                  <span className="sez-num mt-bar-v">{P(b.share)}</span>
                  <span className="mt-bar" style={{ height: `${Math.max(2, (b.share / topBar) * 130)}px` }} />
                  <span className="mt-bar-x">{b.label}</span>
                </li>
              ))}
            </ol>
            {t && t.concededShare > 0 ? <p className="mt-3 text-pale">{rich(L.concede, { p: P(t.concededShare) })}</p> : null}
          </>
        ) : null}
      </Band>

      {curveRounds.length ? (
        <Band tone="deep">
          <Head title={L.curveTitle} lead={L.curveLead} />
          <div className="mt-scroll">
            <table className="mt-heat">
              <thead>
                <tr>
                  <th scope="col">{L.curveHead}</th>
                  {curveRounds.map((r) => (
                    <th key={r} scope="col">
                      {fill(L.curveRound, { t: r })}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {L.curveRows.split("|").map((row, i) => (
                  <tr key={row}>
                    <th scope="row">{row}</th>
                    {curveRounds.map((r) => {
                      const c = stats.curve.find((x) => x.round === r && x.lead === i + 1);
                      return (
                        <td key={r} style={c ? { background: `rgba(53, 224, 180, ${Math.max(0, Math.min(0.5, (c.r - 0.45) * 1.1)).toFixed(2)})` } : undefined}>
                          {c ? (
                            <>
                              <span className={`sez-num ${c.games < 20 ? "sez-thin" : ""}`}>{P(c.r)}</span>
                              <span className="mt-sub">{games(c.games)}</span>
                            </>
                          ) : (
                            dash
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Band>
      ) : null}

      {legRows.length ? (
        <Band tone="felt">
          <Head title={L.legTitle} lead={stats.median ? fill(L.legLead, { t: stats.median }) : undefined} />
          <div className="mt-scroll">
            <table className="mt-table">
              <thead>
                <tr>
                  {cols.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {legRows.map((l) => {
                  const d = stats.legendaries.get(l.slug);
                  const use = stats.manaUse.get(l.slug);
                  return (
                    <tr key={l.slug}>
                      <th scope="row">
                        <Link href={sectionHref(locale, `/legendaries/${l.slug}`, sez)} prefetch={false} className="mt-leg hover:text-mint">
                          <Portrait art={getCard(l.slug)?.art} size={36} />
                          <span>
                            {name(l.slug)}
                            <span className="sez-note block">{games(l.games)}</span>
                          </span>
                        </Link>
                      </th>
                      <td>
                        <span className="sez-num">{N(l.rounds)}</span>
                      </td>
                      {withDetails ? <td>{d?.minutes ? <span className="sez-num">{N(d.minutes)}</span> : dash}</td> : null}
                      <td>{wr(l.short)}</td>
                      <td>{wr(l.long)}</td>
                      {withDetails ? <td>{wr(d?.first)}</td> : null}
                      {withDetails ? <td>{wr(d?.second)}</td> : null}
                      <td>{use ? <span className="sez-num">{P(use)}</span> : dash}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Band>
      ) : null}

      {stats.mana.length ? (
        <Band tone="deep">
          <Head title={L.manaTitle} lead={L.manaLead} />
          <ol className="mt-mana">
            {stats.mana.slice(0, 10).map((m) => (
              <li key={m.round}>
                <span className="font-display font-semibold text-chalk">{fill(L.curveRound, { t: m.round })}</span>
                <span className="mt-mana-bar" aria-hidden="true">
                  <i style={{ width: `${Math.min(100, (m.spent / m.max) * 100)}%` }} />
                </span>
                <span className="sez-num whitespace-nowrap">{fill(L.manaCell, { spent: N(m.spent), max: m.max })}</span>
              </li>
            ))}
          </ol>
        </Band>
      ) : null}

      {hand.length ? (
        <Band tone="felt">
          <Head title={L.handTitle} lead={L.handLead} />
          <div className="mt-scroll">
            <table className="mt-table">
              <thead>
                <tr>
                  {L.handCols.split("|").map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hand.map((h) => (
                  <tr key={h.slug}>
                    <th scope="row">
                      <span className="mt-leg">
                        <Portrait art={getCard(h.slug)?.art} size={36} />
                        {card(h.slug)}
                      </span>
                    </th>
                    <td>
                      <span className="sez-num">{P(h.keepRate)}</span>
                    </td>
                    <td>{wr(h.kept)}</td>
                    <td>{wr(h.back)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Band>
      ) : null}

      {lists.length ? (
        <Band tone="deep">
          <Head title={L.boardTitle} />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {lists.map((l) => (
              <div key={l.title} className="sez-panel">
                <h3 className="font-display text-lg font-semibold text-chalk">{l.title}</h3>
                <ul className="mt-3 grid gap-2">
                  {l.rows.map((r) => (
                    <li key={r.slug} className="flex items-center gap-3">
                      <Portrait art={getCard(r.slug)?.art} size={40} />
                      <span className="min-w-0">
                        <span className="block truncate font-display font-semibold text-chalk">{card(r.slug)}</span>
                        <span className="sez-note">{rich(l.unit, { n: N(r.v) })}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Band>
      ) : null}
    </>
  );
}
