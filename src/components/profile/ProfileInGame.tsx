import Link from "@/components/IntentLink";
import { href, type Locale } from "@/lib/i18n";
import { getCardByKey } from "@/lib/data/cards";
import { baseKey } from "@/lib/deckcode";
import { myStatsLabels } from "@/lib/myStatsLabels";
import { fillOnda, ondaLabels, pluralOnda } from "@/lib/profileOndaLabels";
import type { PublicPatch } from "@/lib/tracker/myDecks";
import { axisFor, fmtInt, pct, rated } from "@/lib/tracker/snapshot";
import { CardArt, Interval, Star } from "@/components/analytics/parts";

/*
  La fascia «<nome> in partita» della pagina /u (29/11/2026): i totali delle sue partite registrate con OriginsMeta
  Tracker, solo se l'ha scelto da «I miei numeri» (/account/stats). La patch più recente in cui ha giocato, con le
  Leggendarie che usa, e il totale di tutte le patch. Solo somme (profile_tracker_public di schema.sql): mai una partita,
  un avversario, un orario. Componente server, grafica «In onda» (tabellone .an-snapshot e forbice dell'intervallo).
*/

export function ProfileInGame({ summary, name, locale }: { summary: { patches: PublicPatch[]; total: { games: number; wins: number } }; name: string; locale: Locale }) {
  const M = myStatsLabels[locale].public;
  const O = ondaLabels[locale];
  const cur = summary.patches[0];
  if (!cur) return null;
  const r = rated({ games: cur.games, wins: cur.wins });
  const gamesText = (n: number) => pluralOnda(locale, n, O.games, fmtInt(n, locale));
  const legs = cur.legendaries.filter((l) => l.legendary && l.games > 0).map((l) => ({ ...l, card: getCardByKey(baseKey(l.legendary as string)), n: rated({ games: l.games, wins: l.wins }) }));
  const axis = axisFor(legs.flatMap((l) => [l.n.lo, l.n.hi]));
  const cells = [
    { key: "games", label: M.games, value: fmtInt(cur.games, locale) },
    { key: "record", label: M.record, value: `${fmtInt(cur.wins, locale)}–${fmtInt(cur.games - cur.wins, locale)}` },
    { key: "wr", label: M.winRate, value: pct(r.r, locale), sub: fillOnda(O.score.prudent, { pct: pct(r.lo, locale) }) },
  ];

  return (
    <>
      <div className="an-panel an-snapshot onda-score mt-6">
        <div className="an-snap-grid">
          {cells.map((cell, i) => (
            <div key={cell.key} className={`an-cell-slot${cells.length % 2 === 1 && i === cells.length - 1 ? " is-full" : ""}`}>
              <div className="an-cell">
                <span className="an-cell-label onda-cell-label">{cell.label}</span>
                <span className="an-cell-value">{cell.value}</span>
                {cell.sub ? <span className="an-cell-sub">{cell.sub}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
      {summary.total.games > cur.games ? (
        <p className="an-quiet onda-note">{fillOnda(M.allTime, { games: gamesText(summary.total.games), wr: pct(summary.total.wins / summary.total.games, locale) })}</p>
      ) : null}

      {legs.length ? (
        <>
          <h3 className="an-h3 mt-8">{fillOnda(M.legendaries, { name })}</h3>
          <ul className="onda-vs mt-3">
            {legs.slice(0, 8).map((l) => (
              <li key={l.legendary} className="onda-vs-row">
                {l.card ? (
                  <Link href={href(locale, `/cards/${l.card.slug}`)} prefetch={false} className="onda-vs-card" aria-hidden="true" tabIndex={-1}>
                    <CardArt src={l.card.image} thumb={l.card.thumb} name={l.card.name} width={64} />
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
                <div className="onda-vs-body">
                  <p className="an-h3">
                    {l.card ? (
                      <Link href={href(locale, `/cards/${l.card.slug}`)} prefetch={false} className="hover:text-mint">
                        <Star label={O.legendary} />
                        {l.card.name}
                      </Link>
                    ) : (
                      M.other
                    )}
                  </p>
                  <div className="onda-vs-bars">
                    <span className="onda-vs-lbl">{pct(l.n.r, locale)}</span>
                    <Interval lo={l.n.lo} hi={l.n.hi} r={l.n.r} axis={axis} label={`${l.card?.name ?? M.other}: ${pct(l.n.r, locale)}, ${gamesText(l.games)}`} />
                    <span className="onda-vs-num">
                      <b>
                        {fmtInt(l.wins, locale)}–{fmtInt(l.games - l.wins, locale)}
                      </b>{" "}
                      {gamesText(l.games)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <p className="an-hint">{fillOnda(M.note, { name })}</p>
    </>
  );
}
