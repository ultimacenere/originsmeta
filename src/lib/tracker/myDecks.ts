import { apart, num, type Num, type SecMatchup, type SecPatch } from "./sections";
import type { OwnMatch } from "./personal";

/**
 * «I miei numeri» (/account/stats, 29/11/2026): l'Analytics personale nato dal prototipo «Il tuo mazzo» del rework di
 * Analytics (27/11/2026, branch claude/analytics-rework-743da2, src/lib/proto/mazzo.ts). Funzioni pure, senza server:
 *
 * - `myDeckRows`: i mazzi dell'utente, una riga per lista esatta (Leggendaria + 12 carte), dai mazzi salvati sul sito
 *   (pubblicati, nascosti, privati) e dalle liste giocate con il Tracker nella patch, con il suo risultato;
 * - `deckReport`: la pagella di un mazzo sui numeri di tutti della patch (aggregati di `tracker_stats_bundle`, lato di
 *   chi registra, Leggendarie e scontri a due lati): la lista esatta, carta per carta con e senza, le liste vicine che
 *   vanno meglio («Togli X, metti Y»), contro chi vince e contro chi soffre la Leggendaria;
 * - `mySummary`, `myOpponents`: i totali personali di una patch;
 * - `publicRowsOf`, `publicSummary`: quello che compare su /u per chi sceglie di mostrare i numeri, uguale alla funzione
 *   `profile_tracker_public` di schema.sql (partite e vittorie per patch e Leggendaria, mai una partita).
 *
 * Mai il numero di giocatori: qui entrano solo partite e vittorie. Prove in myDecks.test.ts.
 */

export type Rec = { games: number; wins: number; losses: number };
export const emptyRec = (): Rec => ({ games: 0, wins: 0, losses: 0 });
const add = (r: Rec, m: Pick<OwnMatch, "result">) => {
  if (m.result === "W") {
    r.games++;
    r.wins++;
  } else if (m.result === "L") {
    r.games++;
    r.losses++;
  }
};
const recOf = (list: readonly Pick<OwnMatch, "result">[]): Rec => {
  const r = emptyRec();
  for (const m of list) add(r, m);
  return r;
};
const when = (m: Pick<OwnMatch, "ended_at" | "created_at">) => m.ended_at ?? m.created_at;

/** Una lista esatta: la Leggendaria e le sue 12 carte, per slug. */
export type DeckShape = { legendary: string; cards: string[] };

export type DeckSource = "published" | "hidden" | "private" | "played" | "pasted";

/** Un mazzo dell'utente salvato sul sito, nella forma che serve qui (CommunityDeck ne ha di più). */
export type SiteDeckLike = { id: string; slug: string; name: string; status: "published" | "hidden" | "draft"; legendary: string | null; cards: readonly string[]; updated_at: string };

export type MyDeck = DeckShape & {
  /** la lista nelle chiavi del gioco, 13 in ordine: la stessa di tracked_matches.deck_list */
  key: string;
  /** il nome del mazzo sul sito, altrimenti quello dato nel gioco; null = nessun nome (la pagina usa la Leggendaria) */
  name: string | null;
  sources: DeckSource[];
  /** lo slug del mazzo pubblicato con questa lista, per il link alla scheda */
  slug: string | null;
  /** il risultato dell'utente con questa lista nella patch */
  mine: Rec;
  lastAt: string | null;
  updatedAt: string | null;
};

const STATUS_SOURCE = { published: "published", hidden: "hidden", draft: "private" } as const;

/** Chiave di una lista: le 13 chiavi del gioco in ordine (come `listKey` di stats.ts, che vuole già 13 chiavi valide). */
export const keyOfList = (keys: readonly string[]) => [...keys].sort().join(",");

/**
 * Le righe di «I tuoi mazzi»: i mazzi del sito che si possono confrontare (Leggendaria e 12 carte con la chiave del
 * gioco) e le liste giocate nella patch con il Tracker, unite quando sono la stessa lista. Prima le più giocate, poi le
 * più recenti. `skipped` conta i mazzi del sito che non si possono guardare (carte senza chiave: scritte a mano, o
 * liste incomplete); quelli del theory craft li toglie la pagina prima di chiamare.
 */
export function myDeckRows(input: {
  matches: readonly OwnMatch[];
  patch: string;
  siteDecks: readonly SiteDeckLike[];
  keyOf: (slug: string) => string | undefined;
  slugOf: (key: string) => string | null;
}): { rows: MyDeck[]; skipped: number } {
  const { matches, patch, siteDecks, keyOf, slugOf } = input;
  const rows = new Map<string, MyDeck>();
  let skipped = 0;

  // dal più recente: il nome e lo slug che restano sono quelli dell'ultimo aggiornamento
  const site = [...siteDecks].sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  for (const d of site) {
    const keys = d.legendary && d.cards.length === 12 ? [d.legendary, ...d.cards].map(keyOf) : [];
    if (keys.length !== 13 || keys.some((k) => !k) || new Set(keys).size !== 13) {
      skipped++;
      continue;
    }
    const key = keyOfList(keys as string[]);
    const source = STATUS_SOURCE[d.status];
    const row = rows.get(key);
    if (row) {
      if (!row.sources.includes(source)) row.sources.push(source);
      if (!row.slug && d.status === "published") row.slug = d.slug;
      continue;
    }
    rows.set(key, {
      key,
      legendary: d.legendary as string,
      cards: [...d.cards],
      name: d.name,
      sources: [source],
      slug: d.status === "published" ? d.slug : null,
      mine: emptyRec(),
      lastAt: null,
      updatedAt: d.updated_at,
    });
  }

  // le liste giocate nella patch (dalla più recente, per il nome dato nel gioco)
  const played = matches.filter((m) => m.patch === patch && m.deck_list).sort((a, b) => when(b).localeCompare(when(a)));
  for (const m of played) {
    const key = keyOfList((m.deck_list as string).split(","));
    let row = rows.get(key);
    if (!row) {
      const legendary = m.deck_legendary ? slugOf(m.deck_legendary) : null;
      const cards = (m.deck_list as string)
        .split(",")
        .filter((k) => k !== m.deck_legendary)
        .map(slugOf);
      if (!legendary || cards.length !== 12 || cards.some((s) => !s)) continue;
      row = { key, legendary, cards: cards as string[], name: m.deck_name, sources: [], slug: null, mine: emptyRec(), lastAt: when(m), updatedAt: null };
      rows.set(key, row);
    }
    if (!row.sources.includes("played")) row.sources.push("played");
    if (!row.lastAt) row.lastAt = when(m);
    if (!row.name && m.deck_name) row.name = m.deck_name;
    add(row.mine, m);
  }

  const sorted = [...rows.values()].sort(
    (a, b) => b.mine.games - a.mine.games || (b.lastAt ?? "").localeCompare(a.lastAt ?? "") || (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""),
  );
  return { rows: sorted, skipped };
}

/* ---------- la pagella ---------- */

export type CardRead = {
  slug: string;
  /** quota delle partite della Leggendaria in cui la carta è nella lista */
  share: number;
  with: Num | null;
  without: Num | null;
  /** solo quando gli intervalli di "con" e "senza" non si toccano */
  verdict: "up" | "down" | null;
  avgTurn: number | null;
};

export type Swap = { cards: string[]; out: string[]; in: string[]; shared: number; n: Num; clear: boolean };

export type DeckReport = {
  /** la lista esatta, partite di tutti (lato di chi registra) */
  exact: Num | null;
  /** la Leggendaria a due lati (vittorie e sconfitte di chi la gioca, anche dal lato dell'avversario) */
  legendary: Num | null;
  /** tutte le liste registrate della Leggendaria (lato di chi registra): la base della carta per carta */
  legendaryLists: Num | null;
  cards: CardRead[];
  swaps: Swap[];
  /** liste vicine (almeno `minShared` carte uguali) con abbastanza partite, anche quelle che non vanno meglio */
  nearCount: number;
  best: SecMatchup[];
  worst: SecMatchup[];
};

const sameCards = (a: readonly string[], b: readonly string[]) => a.length === b.length && [...a].sort().join(",") === [...b].sort().join(",");

export const SWAP_MIN_GAMES = 10;
export const NEAR_SHARED = 9;
/** sotto questa quota una carta è una "scelta rara" fra le liste della sua Leggendaria */
export const RARE_SHARE = 0.15;

/**
 * La pagella di un mazzo sui numeri di tutti di una patch. Le liste vicine (stessa Leggendaria, almeno 9 carte su 12
 * uguali, almeno 10 partite) vanno meglio quando il loro win rate supera quello della lista esatta (o, con meno di 20
 * partite sulla lista esatta, quello di tutte le liste della Leggendaria) e il loro caso peggiore non è sotto; `clear`
 * quando gli intervalli al 95% non si toccano. Scontri: i migliori per il bordo basso, i più duri per il bordo alto.
 */
export function deckReport(sec: SecPatch, deck: DeckShape, opts: { max?: number } = {}): DeckReport {
  const max = opts.max ?? 3;
  const mine = sec.lists.filter((l) => l.legendary === deck.legendary);
  const games = mine.reduce((s, l) => s + l.games, 0);
  const wins = mine.reduce((s, l) => s + l.wins, 0);
  const legendaryLists = games > 0 ? num(wins, games) : null;
  const exactList = mine.find((l) => sameCards(l.cards, deck.cards)) ?? null;
  const exact = exactList ? num(exactList.wins, exactList.games) : null;
  const leg = sec.legendaries.find((l) => l.slug === deck.legendary);
  const turns = new Map(sec.cards.map((c) => [c.slug, c.avgTurn]));

  const cards = deck.cards.map((slug): CardRead => {
    let g = 0;
    let w = 0;
    for (const l of mine)
      if (l.cards.includes(slug)) {
        g += l.games;
        w += l.wins;
      }
    const withN = g > 0 ? num(w, g) : null;
    const withoutN = games - g > 0 ? num(wins - w, games - g) : null;
    const verdict = withN && withoutN && apart(withN, withoutN) ? (withN.r > withoutN.r ? "up" : "down") : null;
    return { slug, share: games > 0 ? g / games : 0, with: withN, without: withoutN, verdict, avgTurn: turns.get(slug) ?? null };
  });

  const base = exact && exact.games >= 20 ? exact : legendaryLists;
  const own = new Set(deck.cards);
  const near = mine
    .filter((l) => !sameCards(l.cards, deck.cards) && l.games >= SWAP_MIN_GAMES)
    .map((l) => ({ l, shared: l.cards.filter((c) => own.has(c)).length }))
    .filter((x) => x.shared >= NEAR_SHARED);
  const swaps = near
    .filter((x) => !base || (x.l.r > base.r && x.l.lo >= base.lo))
    .sort((a, b) => b.l.lo - a.l.lo || b.l.games - a.l.games)
    .slice(0, max)
    .map(
      (x): Swap => ({
        cards: [...x.l.cards],
        out: deck.cards.filter((c) => !x.l.cards.includes(c)),
        in: x.l.cards.filter((c) => !own.has(c)),
        shared: x.shared,
        n: num(x.l.wins, x.l.games),
        clear: base ? apart(x.l, base) : false,
      }),
    );

  const mus = sec.matchups.filter((m) => m.a === deck.legendary && m.b !== deck.legendary && m.games > 0);
  const best = [...mus]
    .filter((m) => m.r > 0.5)
    .sort((a, b) => b.lo - a.lo || b.games - a.games)
    .slice(0, max);
  const worst = [...mus]
    .filter((m) => !best.includes(m) && m.r < 0.5)
    .sort((a, b) => a.hi - b.hi || b.games - a.games)
    .slice(0, max);

  return { exact, legendary: leg ? num(leg.wins, leg.games) : null, legendaryLists, cards, swaps, nearCount: near.length, best, worst };
}

/* ---------- i totali personali ---------- */

export type LegRec = Rec & { legendary: string };

/** Le partite di una patch (con esito certo) per Leggendaria propria e avversaria, e l'ultima partita. */
export function mySummary(matches: readonly OwnMatch[], patch: string | null) {
  const list = patch ? matches.filter((m) => m.patch === patch) : [...matches];
  const total = recOf(list);
  const byLeg = new Map<string, OwnMatch[]>();
  const byOpp = new Map<string, OwnMatch[]>();
  for (const m of list) {
    if (m.deck_legendary) byLeg.set(m.deck_legendary, [...(byLeg.get(m.deck_legendary) ?? []), m]);
    if (m.opponent_legendary) byOpp.set(m.opponent_legendary, [...(byOpp.get(m.opponent_legendary) ?? []), m]);
  }
  const lines = (map: Map<string, OwnMatch[]>): LegRec[] =>
    [...map]
      .map(([legendary, ms]) => ({ legendary, ...recOf(ms) }))
      .filter((r) => r.games > 0)
      .sort((a, b) => b.games - a.games || b.wins - a.wins);
  const lastAt = list.reduce<string | null>((acc, m) => (!acc || when(m) > acc ? when(m) : acc), null);
  return { ...total, unknown: list.length - total.games, lastAt, legendaries: lines(byLeg), opponents: lines(byOpp) };
}

/** La Leggendaria migliore (almeno `min` partite) e l'avversaria più dura (almeno `min` partite), per le frasi in cima. */
export function bestAndHardest(s: { legendaries: readonly LegRec[]; opponents: readonly LegRec[] }, min = 5): { best: LegRec | null; hardest: LegRec | null } {
  const rate = (r: Rec) => (r.games ? r.wins / r.games : 0);
  const best = [...s.legendaries].filter((r) => r.games >= min).sort((a, b) => rate(b) - rate(a) || b.games - a.games)[0] ?? null;
  const hardest = [...s.opponents].filter((r) => r.games >= min && r.wins < r.losses).sort((a, b) => rate(a) - rate(b) || b.games - a.games)[0] ?? null;
  return { best, hardest };
}

/** I risultati dell'utente con una lista esatta contro ogni Leggendaria avversaria, nella patch. */
export function listOpponents(matches: readonly OwnMatch[], patch: string, key: string): LegRec[] {
  const list = matches.filter((m) => m.patch === patch && m.deck_list && keyOfList(m.deck_list.split(",")) === key);
  return mySummary(list, null).opponents;
}

/** Le patch in cui l'utente ha partite, nell'ordine di `order` (dalla più vecchia). */
export function patchesWithGames(matches: readonly OwnMatch[], order: readonly string[]): string[] {
  const seen = new Set(matches.filter((m) => m.result === "W" || m.result === "L").map((m) => m.patch));
  return order.filter((p) => seen.has(p));
}

/* ---------- i numeri pubblici (su /u, per chi li mostra) ---------- */

/** Una riga di `profile_tracker_public`: partite e vittorie per patch e Leggendaria (null: mazzo senza Leggendaria letta). */
export type PublicRow = { patch: string | null; legendary: string | null; games: number; wins: number };

/** Le stesse righe calcolate dalle partite dell'utente: l'anteprima di «I miei numeri» è quello che vedranno gli altri. */
export function publicRowsOf(matches: readonly OwnMatch[]): PublicRow[] {
  const acc = new Map<string, PublicRow>();
  for (const m of matches) {
    if (m.result !== "W" && m.result !== "L") continue;
    const k = `${m.patch ?? ""}|${m.deck_legendary ?? ""}`;
    const row = acc.get(k) ?? { patch: m.patch, legendary: m.deck_legendary, games: 0, wins: 0 };
    row.games++;
    if (m.result === "W") row.wins++;
    acc.set(k, row);
  }
  return [...acc.values()];
}

export type PublicPatch = { patch: string; games: number; wins: number; legendaries: { legendary: string | null; games: number; wins: number }[] };

/**
 * Le righe pubbliche messe in ordine: le patch con partite (dalla più recente, secondo `order`; quelle che il sito non
 * conosce restano solo nel totale), per ognuna le Leggendarie dalla più giocata, e il totale di tutte le patch.
 */
export function publicSummary(rows: readonly PublicRow[], order: readonly string[]): { patches: PublicPatch[]; total: { games: number; wins: number } } {
  const clean = rows.filter((r) => Number.isFinite(r.games) && Number.isFinite(r.wins) && r.games > 0 && r.wins >= 0 && r.wins <= r.games);
  const total = clean.reduce((t, r) => ({ games: t.games + r.games, wins: t.wins + r.wins }), { games: 0, wins: 0 });
  const patches = [...order]
    .reverse()
    .map((patch): PublicPatch => {
      const mine = clean.filter((r) => r.patch === patch);
      const legs = new Map<string, { legendary: string | null; games: number; wins: number }>();
      for (const r of mine) {
        const k = r.legendary ?? "";
        const l = legs.get(k) ?? { legendary: r.legendary, games: 0, wins: 0 };
        l.games += r.games;
        l.wins += r.wins;
        legs.set(k, l);
      }
      return {
        patch,
        games: mine.reduce((s, r) => s + r.games, 0),
        wins: mine.reduce((s, r) => s + r.wins, 0),
        legendaries: [...legs.values()].sort((a, b) => b.games - a.games || b.wins - a.wins),
      };
    })
    .filter((p) => p.games > 0);
  return { patches, total };
}
