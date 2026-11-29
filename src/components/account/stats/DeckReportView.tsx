import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { getCard, getCardByKey } from "@/lib/data/cards";
import { analyticsSectionsLabels } from "@/lib/analyticsSectionsLabels";
import { myStatsLabels } from "@/lib/myStatsLabels";
import type { DeckReport, DeckShape, LegRec, Rec } from "@/lib/tracker/myDecks";
import { RARE_SHARE } from "@/lib/tracker/myDecks";
import { num, type Num, type SecMatchup } from "@/lib/tracker/sections";
import { fmtDec, fmtInt, pct } from "@/lib/tracker/snapshot";
import { GameCardFace, toGameCardInput } from "@/components/GameCard";
import { CardArt } from "@/components/analytics/parts";
import { WrBar, fill, rich } from "@/components/analytics/sections/parts";
import { CopyCode } from "@/components/analytics/sections/CopyCode";

/*
  La pagella di un mazzo in «I miei numeri» (29/11/2026): dal prototipo «Il tuo mazzo» del rework di Analytics (27/11),
  sui numeri di tutti della patch scelta. Tre fatti in cima (tu, la lista esatta, la Leggendaria), poi carta per carta,
  «Cosa cambierei» e contro chi giocarla. Componente server senza stato: riceve la pagella già calcolata (myDecks.ts).
*/

export type ReportProps = {
  locale: Locale;
  patchName: string;
  name: string;
  deck: DeckShape;
  report: DeckReport | null;
  /** il risultato dell'utente con questa lista nella patch (null: mazzo incollato) */
  mine: Rec | null;
  /** i suoi risultati con questa lista contro ogni Leggendaria avversaria */
  mineVs: LegRec[];
  code: string | null;
  builder: string;
  deckPage: string | null;
  /** il link del deck builder per una variante («Togli X, metti Y») */
  variantHref: (cards: string[]) => string;
  /** una variante che è un mazzo dell'utente o un mazzo pubblicato sul sito: il nome (e la scheda, se è pubblicato) */
  knownList: (cards: string[]) => { name: string; href: string | null; mine: boolean } | null;
};

const byMana = (a: string, b: string) => (getCard(a)?.mana ?? 99) - (getCard(b)?.mana ?? 99) || (getCard(a)?.name ?? a).localeCompare(getCard(b)?.name ?? b);

export function DeckReportView(p: ReportProps) {
  const { locale, report, deck } = p;
  const M = myStatsLabels[locale];
  const R = M.report;
  const C = analyticsSectionsLabels[locale].common;
  const P = (r: number) => pct(r, locale, 0);
  const games = (n: number) => (n === 1 ? C.gamesOne : fill(C.games, { n: fmtInt(n, locale) }));
  const legendary = getCard(deck.legendary);
  const legName = legendary?.name ?? deck.legendary;
  const cardName = (s: string) => getCard(s)?.name ?? s;

  const brief: ReactNode[] = [];
  if (p.mine) {
    brief.push(p.mine.games ? rich(R.briefYou, { wins: fmtInt(p.mine.wins, locale), games: games(p.mine.games), wr: P(p.mine.wins / p.mine.games) }) : R.briefYouNone);
  }
  if (report?.exact) brief.push(rich(R.briefExact, { wr: P(report.exact.r), games: games(report.exact.games) }));
  else if (report?.legendaryLists) brief.push(rich(R.briefExactNone, { patch: p.patchName, legendary: legName }));
  if (report?.legendary) brief.push(rich(R.briefLegendary, { legendary: legName, wr: P(report.legendary.r), games: games(report.legendary.games) }));
  else brief.push(rich(R.briefNoLegendary, { legendary: legName, patch: p.patchName }));

  const mineNum = p.mine && p.mine.games ? num(p.mine.wins, p.mine.games) : null;
  const cards = report ? [...report.cards].sort((a, b) => byMana(a.slug, b.slug)) : deck.cards.slice().sort(byMana).map((slug) => ({ slug, share: 0, with: null, without: null, verdict: null, avgTurn: null }));

  return (
    <article className="card-night mt-4 p-4 sm:p-6" aria-labelledby="report-title">
      <div className="grid gap-5 sm:grid-cols-[minmax(120px,170px)_1fr] sm:items-start">
        {legendary ? (
          <Link href={href(locale, `/cards/${legendary.slug}`)} prefetch={false} className="mx-auto block w-[150px] sm:mx-0 sm:w-full" aria-label={legName}>
            <GameCardFace input={toGameCardInput(legendary, locale)} lang={locale} />
          </Link>
        ) : null}
        <div className="min-w-0">
          <h3 id="report-title" className="t-section">
            {fill(R.title, { name: p.name })}
          </h3>
          <ul className="sez-brief mt-3">
            {brief.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {p.code ? <CopyCode code={p.code} label={C.copyCode} done={C.copied} /> : null}
            <Link href={p.builder} prefetch={false} className="btn btn-ghost text-xs">
              {R.builder}
            </Link>
            {p.deckPage ? (
              <Link href={p.deckPage} prefetch={false} className="btn btn-ghost text-xs">
                {R.deckPage}
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <div className="acc-facts mt-6">
        {p.mine ? <Fact label={R.you} n={mineNum} sub={p.mine.games ? `${p.mine.wins}–${p.mine.losses}` : R.noGames} locale={locale} games={games} /> : null}
        <Fact label={R.exact} n={report?.exact ?? null} locale={locale} games={games} empty={R.noGames} />
        <Fact label={fill(R.legendary, { legendary: legName })} n={report?.legendary ?? null} locale={locale} games={games} empty={R.noGames} />
      </div>

      {/* ---------- carta per carta ---------- */}
      <section className="mt-8" aria-labelledby="report-cards">
        <h4 id="report-cards" className="t-item text-sky">
          {R.cards.title}
        </h4>
        <p className="sez-note mt-1 max-w-3xl">{fill(R.cards.lead, { legendary: legName })}</p>
        <ul className="acc-cards mt-3">
          {cards.map((c) => {
            const card = getCard(c.slug);
            const rare = report?.legendaryLists && c.share < RARE_SHARE;
            const shareText = !report?.legendaryLists ? null : !c.without ? R.cards.always : fill(R.cards.share, { pct: P(c.share) });
            return (
              <li key={c.slug} className="acc-card">
                <Link href={href(locale, `/cards/${c.slug}`)} prefetch={false} aria-hidden="true" tabIndex={-1}>
                  <CardArt src={card?.image} thumb={card?.thumb} name={cardName(c.slug)} width={40} />
                </Link>
                <span className="min-w-0">
                  <Link href={href(locale, `/cards/${c.slug}`)} prefetch={false} className="acc-card-name hover:text-mint">
                    {cardName(c.slug)}
                  </Link>
                  <span className="acc-card-sub">
                    {shareText}
                    {rare ? <span className="ml-2 text-gold">· {R.cards.rare}</span> : null}
                    {c.avgTurn !== null ? <span className="block">{fill(R.cards.turn, { n: fmtDec(c.avgTurn, locale, 1) })}</span> : null}
                  </span>
                </span>
                <span className="acc-card-right">
                  {c.with && c.without ? <span>{fill(R.cards.with, { wr: P(c.with.r) })}</span> : null}
                  {c.without ? <span>{fill(R.cards.without, { wr: P(c.without.r) })}</span> : null}
                  {c.verdict ? (
                    <span className={`acc-card-verdict ${c.verdict === "up" ? "sez-up" : "sez-down"}`}>{c.verdict === "up" ? `▲ ${R.cards.up}` : `▼ ${R.cards.down}`}</span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
        {report?.legendaryLists ? <p className="sez-note mt-2 max-w-3xl">{R.cards.note}</p> : null}
      </section>

      {/* ---------- cosa cambierei ---------- */}
      <section className="mt-8" aria-labelledby="report-swaps">
        <h4 id="report-swaps" className="t-item text-sky">
          {R.swaps.title}
        </h4>
        <p className="sez-note mt-1 max-w-3xl">{fill(R.swaps.lead, { legendary: legName, patch: p.patchName })}</p>
        {report && report.swaps.length ? (
          <ul className="mt-3 grid gap-2">
            {report.swaps.map((s) => (
              <li key={s.cards.join(",")} className="acc-swap">
                <p className="acc-swap-line">
                  <b className="sez-down">{R.swaps.out}</b>
                  <span>{s.out.map(cardName).join(", ")}</span>
                </p>
                <p className="acc-swap-line">
                  <b className="sez-up">{R.swaps.in}</b>
                  <span>{s.in.map(cardName).join(", ")}</span>
                </p>
                {(() => {
                  const known = p.knownList(s.cards);
                  if (!known) return null;
                  const text = fill(known.mine ? R.swaps.yours : R.swaps.published, { name: known.name });
                  return known.href ? (
                    <Link href={known.href} prefetch={false} className="text-sm font-bold text-mint hover:underline">
                      {text}
                    </Link>
                  ) : (
                    <p className="text-sm font-bold text-pale">{text}</p>
                  );
                })()}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-sm text-pale">
                    <span className="sez-num">{P(s.n.r)}</span> · {games(s.n.games)} · {fill(C.range, { lo: P(s.n.lo), hi: P(s.n.hi) })}
                    {s.clear ? <span className="ml-2 font-bold text-good">· {R.swaps.clear}</span> : null}
                  </span>
                  <Link href={p.variantHref(s.cards)} prefetch={false} className="btn btn-ghost text-xs">
                    {R.swaps.try}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="acc-empty">{report && report.nearCount ? R.swaps.none : R.swaps.noneNear}</p>
        )}
      </section>

      {/* ---------- contro chi giocarla ---------- */}
      <section className="mt-8" aria-labelledby="report-vs">
        <h4 id="report-vs" className="t-item text-sky">
          {R.matchups.title}
        </h4>
        <div className="lg-vs mt-3">
          {p.mine ? (
            <div>
              <h5 className="font-display text-sm font-bold text-pale">{R.matchups.mine}</h5>
              {!p.mine.games ? (
                <p className="sez-note mt-2">{R.briefYouNone}</p>
              ) : p.mineVs.length ? (
                <ul>
                  {p.mineVs.slice(0, 6).map((o) => (
                    <VsRow key={o.legendary} slugOrKey={o.legendary} isKey n={num(o.wins, o.games)} sub={`${o.wins}–${o.losses}`} locale={locale} games={games} />
                  ))}
                </ul>
              ) : (
                <p className="sez-note mt-2">{R.matchups.none}</p>
              )}
            </div>
          ) : null}
          <div>
            <h5 className="font-display text-sm font-bold text-pale">{fill(R.matchups.general, { legendary: legName })}</h5>
            {report && (report.best.length || report.worst.length) ? (
              <>
                {report.best.length ? <VsGroup title={R.matchups.best} tone="sez-up" rows={report.best} locale={locale} games={games} /> : null}
                {report.worst.length ? <VsGroup title={R.matchups.worst} tone="sez-down" rows={report.worst} locale={locale} games={games} /> : null}
              </>
            ) : (
              <p className="sez-note mt-2">{R.matchups.none}</p>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}

function Fact({ label, n, sub, empty, locale, games }: { label: string; n: Num | null; sub?: string; empty?: string; locale: Locale; games: (n: number) => string }) {
  const C = analyticsSectionsLabels[locale].common;
  return (
    <div className="acc-fact">
      <span>{label}</span>
      {n ? (
        <>
          <b className="sez-num">{pct(n.r, locale, 0)}</b>
          <small>
            {sub ? `${sub} · ` : ""}
            {games(n.games)} · {fill(C.range, { lo: pct(n.lo, locale, 0), hi: pct(n.hi, locale, 0) })}
          </small>
          <WrBar n={n} locale={locale} className="mt-1" />
        </>
      ) : (
        <b className="sez-num text-pale-muted">{sub ?? empty ?? "—"}</b>
      )}
    </div>
  );
}

function VsGroup({ title, tone, rows, locale, games }: { title: string; tone: string; rows: SecMatchup[]; locale: Locale; games: (n: number) => string }) {
  return (
    <>
      <p className={`mt-3 text-sm font-bold ${tone}`}>{title}</p>
      <ul>
        {rows.map((m) => (
          <VsRow key={m.b} slugOrKey={m.b} n={m} locale={locale} games={games} />
        ))}
      </ul>
    </>
  );
}

function VsRow({ slugOrKey, isKey = false, n, sub, locale, games }: { slugOrKey: string; isKey?: boolean; n: Num; sub?: string; locale: Locale; games: (n: number) => string }) {
  const card = isKey ? getCardByKey(slugOrKey) : getCard(slugOrKey);
  const cls = `lg-vs-row${n.games < 20 ? " sez-thin" : ""}`;
  const inner = (
    <>
      <span className="lg-face" aria-hidden="true">
        {card?.art ? (
          // eslint-disable-next-line @next/next/no-img-element -- ritaglio tondo dell'arte, WebP piccolo
          <img src={card.art} alt="" loading="lazy" decoding="async" />
        ) : null}
      </span>
      <span className="truncate font-display font-semibold text-chalk">{card?.name ?? slugOrKey}</span>
      <WrBar n={n} locale={locale} />
      <span className="lg-vs-num">
        <span className="sez-num">{pct(n.r, locale, 0)}</span>
        <small>{sub ? `${sub} · ${games(n.games)}` : games(n.games)}</small>
      </span>
    </>
  );
  return (
    <li>
      {card ? (
        <Link href={href(locale, `/cards/${card.slug}`)} prefetch={false} className={cls}>
          {inner}
        </Link>
      ) : (
        <span className={cls}>{inner}</span>
      )}
    </li>
  );
}
