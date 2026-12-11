import { num, type Num } from "./sections";

/**
 * I numeri delle sezioni «La partita» e «Luoghi» di /analytics (11/12/2026, Pierluigi: "Riempile di dati"): la risposta
 * di `tracker_stats_match` (blocco LA PARTITA E I LUOGHI di supabase/schema.sql) in una forma semplice per le pagine,
 * con gli slug al posto delle chiavi del gioco. Durata e mana ci sono per ogni patch, il resto solo dalle partite con i
 * dettagli del registro (dalla 0.9, con il Tracker 2.1): finché mancano, `totals` è null e le liste sono vuote.
 *
 * Funzioni pure (test in matchStats.test.ts). Mai il numero di giocatori: il database qui non lo manda.
 */

export type LegendaryLength = { slug: string; games: number; rounds: number; short: Num | null; long: Num | null };
export type LegendaryDetail = { slug: string; all: Num; minutes: number | null; conceded: number | null; first: Num | null; second: Num | null };
export type ManaRound = { round: number; spent: number; max: number };
export type LeadCell = { round: number; lead: 1 | 2 | 3 | 4 } & Num;
export type HandCard = { slug: string; kept: Num | null; back: Num | null; seen: number; keepRate: number };
export type BoardCard = { slug: string; copies: number; win: Num; deaths: number; damage: number };
export type LocationStat = {
  key: string;
  games: number;
  share: number;
  /** quota delle partite in cui sulla sua corsia è caduta una barriera, e in cui è stata la prima */
  broken: number;
  firstBroken: number | null;
  legendaries: { slug: string; here: Num; usual: Num }[];
  cards: ({ slug: string } & Num)[];
};

export type MatchStats = {
  /** quota delle partite che finiscono a ogni round */
  histogram: { round: number; share: number; games: number }[];
  avgRounds: number | null;
  /** il round mediano: sotto è una partita corta, sopra una lunga */
  median: number | null;
  lengths: LegendaryLength[];
  mana: ManaRound[];
  manaUse: Map<string, number>;
  totals: { games: number; minutes: number | null; concededShare: number; opener: Num | null; firstBreak: Num | null } | null;
  legendaries: Map<string, LegendaryDetail>;
  curve: LeadCell[];
  hand: HandCard[];
  board: BoardCard[];
  made: { slug: string; n: number; games: number }[];
  locations: LocationStat[];
};

type Row = Record<string, unknown>;
const rowsOf = (raw: unknown, key: string): Row[] => {
  const v = raw && typeof raw === "object" ? (raw as Row)[key] : null;
  return Array.isArray(v) ? v.filter((r): r is Row => !!r && typeof r === "object" && !Array.isArray(r)) : [];
};
const n = (v: unknown): number => {
  const x = typeof v === "string" ? Number(v) : v;
  return typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : 0;
};
const s = (v: unknown): string => (typeof v === "string" ? v : "");
const numOrNull = (wins: unknown, games: unknown): Num | null => (n(games) > 0 ? num(n(wins), n(games)) : null);

/** Il mana di un round: 2 al primo, uno in più a ogni round, fino a 10. */
export const manaAt = (round: number) => Math.min(round + 1, 10);

export function toMatchStats(raw: unknown, slugOf: (key: string) => string | null, isLegendary: (slug: string) => boolean): MatchStats {
  // durata in round
  const bySlug = new Map<string, { turns: number; games: number; wins: number }[]>();
  const perRound = new Map<number, number>();
  for (const r of rowsOf(raw, "rounds")) {
    const slug = slugOf(s(r.legendary));
    const turns = n(r.turns);
    if (!turns) continue;
    if (slug && isLegendary(slug)) bySlug.set(slug, [...(bySlug.get(slug) ?? []), { turns, games: n(r.games), wins: n(r.wins) }]);
  }
  // quanto durano: ogni partita una volta sola
  for (const r of rowsOf(raw, "durations")) if (n(r.turns)) perRound.set(n(r.turns), n(r.games));
  const total = [...perRound.values()].reduce((a, b) => a + b, 0);
  const histogram = [...perRound].sort((a, b) => a[0] - b[0]).map(([round, games]) => ({ round, games, share: total ? games / total : 0 }));
  let median: number | null = null;
  for (let i = 0, seen = 0; i < histogram.length; i++) {
    seen += histogram[i].games;
    if (seen * 2 >= total) {
      median = histogram[i].round;
      break;
    }
  }
  const sum = (list: { turns: number; games: number; wins: number }[]) => list.reduce((a, x) => ({ games: a.games + x.games, wins: a.wins + x.wins }), { games: 0, wins: 0 });
  const lengths = [...bySlug]
    .map(([slug, list]): LegendaryLength => {
      const games = sum(list).games;
      const part = (ok: (t: number) => boolean) => {
        const p = sum(list.filter((x) => ok(x.turns)));
        return p.games ? num(p.wins, p.games) : null;
      };
      return { slug, games, rounds: list.reduce((a, x) => a + x.turns * x.games, 0) / Math.max(1, games), short: median === null ? null : part((t) => t < median!), long: median === null ? null : part((t) => t > median!) };
    })
    .sort((a, b) => a.rounds - b.rounds);

  // mana speso, dal costo delle carte giocate
  const manaRounds = new Map<number, { games: number; mana: number }>();
  const manaLeg = new Map<string, { spent: number; max: number }>();
  for (const r of rowsOf(raw, "mana")) {
    const round = n(r.turn);
    if (!round || !n(r.games)) continue;
    const a = manaRounds.get(round) ?? { games: 0, mana: 0 };
    manaRounds.set(round, { games: a.games + n(r.games), mana: a.mana + n(r.mana) });
    const slug = slugOf(s(r.legendary));
    if (slug) {
      const l = manaLeg.get(slug) ?? { spent: 0, max: 0 };
      manaLeg.set(slug, { spent: l.spent + n(r.mana), max: l.max + n(r.games) * manaAt(round) });
    }
  }

  // le partite con i dettagli
  const t = rowsOf(raw, "totals")[0];
  const games = n(t?.games);
  const totals =
    t && games > 0
      ? {
          games,
          minutes: n(t.timed) ? n(t.seconds) / n(t.timed) / 60 : null,
          concededShare: n(t.conceded) / games,
          opener: numOrNull(t.opener_wins, t.opener_games),
          firstBreak: numOrNull(t.break_wins, t.break_games),
        }
      : null;

  const legendaries = new Map<string, LegendaryDetail>();
  for (const r of rowsOf(raw, "legs")) {
    const slug = slugOf(s(r.legendary));
    const all = numOrNull(r.wins, r.games);
    if (!slug || !all || !isLegendary(slug)) continue;
    const losses = all.games - all.wins;
    legendaries.set(slug, {
      slug,
      all,
      minutes: n(r.timed) ? n(r.seconds) / n(r.timed) / 60 : null,
      conceded: losses > 0 ? n(r.conceded) / losses : null,
      first: numOrNull(r.first_wins, r.first_games),
      second: numOrNull(r.second_wins, r.second_games),
    });
  }

  const curve = rowsOf(raw, "curve").flatMap((r): LeadCell[] => {
    const lead = n(r.lead);
    return n(r.games) && lead >= 1 && lead <= 4 ? [{ round: n(r.round), lead: lead as LeadCell["lead"], ...num(n(r.wins), n(r.games)) }] : [];
  });

  const hand = rowsOf(raw, "hand").flatMap((r): HandCard[] => {
    const slug = slugOf(s(r.card));
    const seen = n(r.kept_games) + n(r.back_games);
    return slug && seen ? [{ slug, kept: numOrNull(r.kept_wins, r.kept_games), back: numOrNull(r.back_wins, r.back_games), seen, keepRate: n(r.kept_games) / seen }] : [];
  });

  const board = rowsOf(raw, "cards").flatMap((r): BoardCard[] => {
    const slug = slugOf(s(r.card));
    return slug && n(r.copies) ? [{ slug, copies: n(r.copies), win: num(n(r.wins), n(r.games)), deaths: n(r.deaths), damage: n(r.damage) }] : [];
  });

  const made = rowsOf(raw, "made").flatMap((r) => {
    const slug = slugOf(s(r.card));
    return slug && n(r.games) ? [{ slug, n: n(r.n), games: n(r.games) }] : [];
  });

  const locLegs = new Map<string, LocationStat["legendaries"]>();
  for (const r of rowsOf(raw, "loc_legs")) {
    const slug = slugOf(s(r.legendary));
    const usual = slug ? legendaries.get(slug)?.all : undefined;
    const here = numOrNull(r.wins, r.games);
    if (!slug || !usual || !here) continue;
    locLegs.set(s(r.key), [...(locLegs.get(s(r.key)) ?? []), { slug, here, usual }]);
  }
  const locCards = new Map<string, LocationStat["cards"]>();
  for (const r of rowsOf(raw, "loc_cards")) {
    const slug = slugOf(s(r.card));
    const here = numOrNull(r.wins, r.games);
    if (!slug || !here || isLegendary(slug)) continue;
    locCards.set(s(r.key), [...(locCards.get(s(r.key)) ?? []), { slug, ...here }]);
  }
  const breakGames = n(t?.break_games);
  const locations = rowsOf(raw, "locations").flatMap((r): LocationStat[] => {
    const key = s(r.key);
    const here = n(r.games);
    if (!key || !here || !games) return [];
    return [
      {
        key,
        games: here,
        share: here / games,
        broken: n(r.broken) / here,
        firstBroken: breakGames && n(r.first_games) ? n(r.first_broken) / n(r.first_games) : null,
        legendaries: locLegs.get(key) ?? [],
        cards: locCards.get(key) ?? [],
      },
    ];
  });

  return {
    histogram,
    avgRounds: total ? histogram.reduce((a, h) => a + h.round * h.games, 0) / total : null,
    median,
    lengths,
    mana: [...manaRounds].sort((a, b) => a[0] - b[0]).map(([round, m]) => ({ round, spent: m.mana / m.games, max: manaAt(round) })),
    manaUse: new Map([...manaLeg].map(([slug, m]) => [slug, m.max ? m.spent / m.max : 0])),
    totals,
    legendaries,
    curve,
    hand,
    board,
    made,
    locations: locations.sort((a, b) => b.games - a.games),
  };
}
