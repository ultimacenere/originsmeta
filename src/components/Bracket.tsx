import Link from "@/components/IntentLink";
import type { Dictionary } from "@/lib/i18n";
import { roundLabel, roundsOf } from "@/lib/tournament/bracket";
import { fill, type TournamentMatch } from "@/lib/tournament/types";

type Names = Map<string, string>;
type Open = { linkBase: string; viewer?: string | null; all?: boolean };

/**
 * Tabellone a eliminazione diretta: una colonna per turno, partite distribuite in altezza, vincitore in oro.
 * Server component senza librerie; la griglia scorre in orizzontale dentro il proprio contenitore.
 * `highlight` evidenzia le partite di un giocatore (per esempio chi guarda); con `open` le partite diventano
 * link alla stanza della partita: le proprie per il giocatore (`viewer`), tutte per organizzatore e admin (`all`).
 *
 * Accessibilità (21/09/2026): la propria partita non è segnalata solo dal colore (tinta menta al 10%, 1,24:1)
 * ma anche dall'etichetta "Tu"; sul telefono, dove il tabellone scorre di lato, una sfumatura sul bordo destro
 * e la scritta "scorri" dicono che c'è altro da vedere.
 *
 * 08/11/2026 (torneo a bracket con la Top N): lo stesso componente disegna un bracket della qualificazione o la fase
 * finale, con le partite rinumerate da stages.ts; `roundNames` sostituisce i nomi dei turni (un bracket non ha "Quarti di
 * finale", ha "Turno 3") e `championLabel` la colonna del vincitore ("Alla Top 16").
 */
export function Bracket({ matches, names, dict, highlight, open, roundNames, championLabel }: { matches: TournamentMatch[]; names: Names; dict: Dictionary; highlight?: string | null; open?: Open; roundNames?: string[]; championLabel?: string }) {
  const x = dict.tournaments;
  if (!matches.length) return null;
  const size = matches.filter((m) => m.round === 1).length * 2;
  const total = roundsOf(size);
  const rounds: TournamentMatch[][] = [];
  for (let r = 1; r <= total; r++) rounds.push(matches.filter((m) => m.round === r).sort((a, b) => a.position - b.position));
  const label = (r: number) => {
    if (roundNames?.[r - 1]) return roundNames[r - 1];
    const l = roundLabel(r, size);
    return typeof l === "string" ? x.rounds[l] : fill(x.rounds.of, { n: l.of });
  };
  const final = rounds[total - 1]?.[0];
  const champion = final && final.winner && (final.status === "confirmed" || final.status === "bye") ? final.winner : null;
  // colonne da 240 px più 24 di spazio: fino a 3 colonne il tabellone entra nella scheda da desktop,
  // oltre scorre anche lì; sotto i 1024 px scorre sempre
  const columns = total + (champion ? 1 : 0);
  const overflowCls = columns > 3 ? "" : "lg:hidden";

  return (
    <div>
      <p className={`mb-2 font-mono text-[11px] uppercase tracking-wider text-pale-muted ${overflowCls}`} aria-hidden="true">
        {x.scrollHint}
      </p>
      <div className="relative">
        <div className="overflow-x-auto pb-2">
          <div className="flex min-w-max gap-6">
            {rounds.map((list, i) => (
              <section key={i} className="flex w-60 flex-col">
                <h3 className="kicker mb-3 text-pale-muted">{label(i + 1)}</h3>
                <ol className="flex flex-1 flex-col justify-around gap-3">
                  {list.map((m) => (
                    <MatchBox key={m.id} m={m} names={names} dict={dict} highlight={highlight ?? open?.viewer} open={open} />
                  ))}
                </ol>
              </section>
            ))}
            {champion ? (
              <section className="flex w-60 flex-col">
                <h3 className="kicker mb-3 text-gold">{championLabel ?? x.winner}</h3>
                <div className="flex flex-1 items-center">
                  <p className="w-full rounded-lg border-2 border-gold bg-gold/15 p-3 text-center font-display text-lg font-extrabold text-gold">★ {names.get(champion) ?? "?"}</p>
                </div>
              </section>
            ) : null}
            {/* spazio in coda: a fine scorrimento la sfumatura copre questo margine, non l'ultima colonna */}
            <div className={`w-6 shrink-0 ${overflowCls}`} aria-hidden="true" />
          </div>
        </div>
        <div className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-night-2 to-transparent ${overflowCls}`} aria-hidden="true" />
      </div>
    </div>
  );
}

function Row({ id, score, winner, bye, names, dict, me }: { id: string | null; score: number | null; winner: boolean; bye: boolean; names: Names; dict: Dictionary; me: boolean }) {
  const x = dict.tournaments;
  const name = bye ? "bye" : id ? names.get(id) ?? "?" : x.tbd;
  return (
    <p className={`flex items-center justify-between gap-2 px-3 py-1.5 text-sm ${winner ? "font-bold text-good" : bye || !id ? "text-pale-muted" : "text-pale"} ${me ? "bg-mint/10" : ""}`}>
      <span className="flex min-w-0 items-center gap-1.5">
        {/* segno non cromatico: l'etichetta "Tu" accanto al proprio nome */}
        {me ? <span className="shrink-0 rounded bg-mint px-1.5 py-px font-mono text-[10px] font-bold uppercase text-ink">{x.match.you}</span> : null}
        <span className="truncate">{name}</span>
      </span>
      {score !== null ? <span className="font-mono text-xs">{score}</span> : null}
    </p>
  );
}

export function MatchBox({ m, names, dict, highlight, open }: { m: TournamentMatch; names: Names; dict: Dictionary; highlight?: string | null; open?: Open }) {
  const x = dict.tournaments;
  const mine = Boolean(highlight && (m.player_a === highlight || m.player_b === highlight));
  const border = m.status === "disputed" ? "border-bad" : m.status === "reported" ? "border-gold" : mine ? "border-mint" : "border-sky";
  const playable = m.status !== "bye" && Boolean(m.player_a || m.player_b);
  const canOpen = Boolean(open) && playable && (Boolean(open?.all) || (Boolean(open?.viewer) && (m.player_a === open?.viewer || m.player_b === open?.viewer)));
  const body = (
    <>
      <Row id={m.player_a} score={m.score_a} winner={Boolean(m.winner) && m.winner === m.player_a} bye={m.status === "bye" && !m.player_a} names={names} dict={dict} me={highlight === m.player_a && Boolean(highlight)} />
      <div className="mx-3 border-t border-sky/40" />
      <Row id={m.player_b} score={m.score_b} winner={Boolean(m.winner) && m.winner === m.player_b} bye={m.status === "bye" && !m.player_b} names={names} dict={dict} me={highlight === m.player_b && Boolean(highlight)} />
      {m.status === "reported" || m.status === "disputed" ? <p className={`px-3 pb-1.5 font-mono text-[10px] uppercase ${m.status === "disputed" ? "text-bad" : "text-gold"}`}>{x.manage.statuses[m.status]}</p> : null}
      {m.forfeit ? <p className="px-3 pb-1.5 font-mono text-[10px] uppercase text-pale-muted">{x.manage.forfeit}</p> : null}
      {canOpen ? <p className="px-3 pb-1.5 font-mono text-[10px] uppercase text-mint">{x.openMatch} →</p> : null}
    </>
  );
  return (
    <li className={`overflow-hidden rounded-lg border-2 bg-night-2/70 ${border} ${canOpen ? "transition hover:border-mint hover:shadow-mint" : ""}`}>
      {canOpen && open ? (
        <Link href={`${open.linkBase}${m.id}`} className="block" title={x.openMatch}>
          {body}
        </Link>
      ) : (
        body
      )}
    </li>
  );
}
