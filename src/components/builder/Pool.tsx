"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, type DragEvent, type MouseEvent, type ReactNode } from "react";
import type { BuilderLabels, TheoryBuilderLabels } from "@/components/DeckBuilder";
import { trackSearch } from "@/lib/analytics";
import { isChanged, isPlayable, type ViewCard } from "@/lib/builderTools";
import type { BuilderUiLabels } from "@/lib/builderUiLabels";
import { POOL_COST_MAX, matchesPoolFilters, matchesSearch, poolCost, searchHaystack, searchTerms, type PoolAlignment, type PoolType } from "@/lib/cardSearch";
import { byPoolOrder } from "@/lib/deckrules";
import { CardFace, cardSpeech, changeText, fill } from "./parts";
import s from "./builder.module.css";

type TheoryFilter = "all" | "game" | "theory";
type CardState = "in" | "other" | "full" | undefined;

const PER_MIN = 2;
const PER_MAX = 9;

const PoolCard = memo(function PoolCard({ card, state, badge, ui, sizes, pill }: { card: ViewCard; state: CardState; badge?: string; ui: BuilderUiLabels; sizes: string; pill?: string }) {
  const change = changeText(card, ui);
  return (
    <li>
      <button
        type="button"
        draggable
        data-card={card.slug}
        data-peek={card.slug}
        aria-pressed={state === "in"}
        aria-disabled={state === "full" || undefined}
        aria-label={[cardSpeech(card, ui), state === "other" ? badge : ""].filter(Boolean).join(" ")}
        className={`${s.card} ${s.choice} ${state === "in" ? s.in : state === "other" ? s.other : state === "full" ? s.blocked : ""}`}
      >
        <CardFace card={card} ui={ui} sizes={sizes} />
        {change && !badge ? <span className={s.change}>{change}</span> : null}
        {badge ? <span className={s.badge}>{badge}</span> : null}
        {card.theory && pill ? <span className={`theory-pill ${s.theory}`}>{pill}</span> : null}
      </button>
    </li>
  );
});

/**
 * Le carte da scegliere, a destra del mazzo (sotto, sul telefono): ricerca, filtri e griglia di carte intere. I filtri
 * vivono qui, il mazzo nel componente sopra; un clic o un trascinamento passano la carta con `onPick`.
 */
export function Pool({
  cards,
  next,
  grouped,
  labels,
  ui,
  theory,
  type,
  onType,
  legendary,
  inDeck,
  inOther,
  full,
  rank,
  per,
  onPer,
  date,
  onPick,
  onDragCard,
  onDropOut,
  footer,
}: {
  cards: ViewCard[];
  /** valori della patch annunciata */
  next: boolean;
  /** senza filtri, le carte della patch stanno in gruppi a sé */
  grouped: boolean;
  labels: BuilderLabels;
  ui: BuilderUiLabels;
  theory?: TheoryBuilderLabels;
  type: PoolType;
  onType: (t: PoolType) => void;
  legendary: string | null;
  inDeck: ReadonlySet<string>;
  /** carte che il formato non lascia ripetere: slug → lettera del mazzo che le ha già */
  inOther: ReadonlyMap<string, string>;
  full: boolean;
  /** le carte più giocate con la Leggendaria scelta, in ordine */
  rank?: readonly string[];
  per: number | null;
  onPer: (n: number) => void;
  date: string;
  onPick: (slug: string) => void;
  onDragCard: (slug: string | null) => void;
  onDropOut: () => void;
  footer: ReactNode;
}) {
  const [q, setQ] = useState("");
  const [costs, setCosts] = useState<number[]>([]);
  const [align, setAlign] = useState<PoolAlignment>("all");
  const [origin, setOrigin] = useState<TheoryFilter>("all");
  const [patchOnly, setPatchOnly] = useState(false);
  const [order, setOrder] = useState<"cost" | "played">("cost");
  const list = useRef<HTMLDivElement>(null);

  const playable = useMemo(() => cards.filter((c) => c.type !== "token" && isPlayable(c, next)), [cards, next]);
  const haystacks = useMemo(() => new Map(cards.map((c) => [c.slug, searchHaystack([c.name, c.sagaLabel, c.ability, c.abilityEn])])), [cards]);
  const poolCosts = useMemo(() => [...new Set(playable.map((c) => poolCost(c.mana)).filter((c): c is number => c !== null))].sort((a, b) => a - b), [playable]);
  /** nuova o cambiata con la patch che si sta guardando: quella annunciata o l'ultima uscita */
  const touched = useCallback((c: ViewCard) => Boolean((next ? c.arriving : c.fresh) || isChanged(c)), [next]);
  const hasTouched = useMemo(() => playable.some(touched), [playable, touched]);
  const onlyTouched = patchOnly && hasTouched;
  const byPlayed = order === "played" && Boolean(rank?.length);

  const shown = useMemo(() => {
    const terms = searchTerms(q);
    const place = new Map((byPlayed ? (rank ?? []) : []).map((x, i) => [x, i]));
    return (
      playable
        // scelta la Leggendaria, le altre spariscono dalla lista, tranne con il filtro "Leggendarie" acceso: lì si
        // confrontano e un clic cambia quella del mazzo (suggerimento di Trunk, 10/10/2026)
        .filter((c) => !c.legendary || !legendary || c.slug === legendary || type === "legendary")
        .filter((c) => matchesPoolFilters(c, type, costs, align))
        .filter((c) => origin === "all" || (origin === "theory") === Boolean(c.theory))
        .filter((c) => !onlyTouched || touched(c))
        .filter((c) => matchesSearch(haystacks.get(c.slug) ?? "", terms))
        .sort((a, b) => (place.get(a.slug) ?? 999) - (place.get(b.slug) ?? 999) || byPoolOrder(a, b))
    );
  }, [playable, haystacks, q, type, costs, align, origin, onlyTouched, touched, legendary, byPlayed, rank]);

  const filtering = q.trim() !== "" || type !== "all" || costs.length > 0 || align !== "all" || origin !== "all" || onlyTouched;
  /* misura della ricerca nel pool (view_search_results): parte quando si smette di scrivere, vedi trackSearch */
  useEffect(() => trackSearch("deck_builder", q, shown.length), [q, shown.length]);
  const clear = () => {
    setQ("");
    onType("all");
    setCosts([]);
    setAlign("all");
    setOrigin("all");
    setPatchOnly(false);
  };

  const groups: { title: string; note?: string; list: ViewCard[] }[] = [];
  if (grouped && !filtering && !byPlayed) {
    for (const title of new Set(shown.flatMap((c) => (c.arriving ? [c.arriving] : [])))) groups.push({ title, note: fill(ui.arrivingGroup, { date }), list: shown.filter((c) => c.arriving === title) });
    groups.push({ title: ui.changedGroup, note: ui.changedGroupNote, list: shown.filter((c) => !c.arriving && isChanged(c)) });
    groups.push({ title: ui.otherCards, list: shown.filter((c) => !c.arriving && !isChanged(c)) });
  } else groups.push({ title: filtering ? ui.found : ui.allCards, list: shown });

  const step = (by: number) => {
    const grid = list.current?.querySelector("ul");
    const now = per ?? (grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 5);
    onPer(Math.max(PER_MIN, Math.min(PER_MAX, now + by)));
  };
  const sizes = `(max-width: 1023px) ${Math.round(94 / (per ?? 3))}vw, ${Math.round(55 / (per ?? 5))}vw`;
  const stateOf = (c: ViewCard): CardState => (inDeck.has(c.slug) ? "in" : inOther.has(c.slug) ? "other" : full && !c.legendary ? "full" : undefined);
  const badgeOf = (st: CardState, c: ViewCard) => (st === "in" ? ui.inDeck : st === "other" ? fill(ui.inOther, { x: inOther.get(c.slug) ?? "" }) : undefined);

  const pick = (e: MouseEvent) => {
    const t = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-card]") : null;
    if (t?.dataset.card) onPick(t.dataset.card);
  };
  const drag = (e: DragEvent) => {
    const t = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-card]") : null;
    if (!t?.dataset.card) return;
    e.dataTransfer.effectAllowed = "copy";
    e.dataTransfer.setData("text/plain", t.dataset.card);
    onDragCard(t.dataset.card);
  };
  const chip = (key: string, on: boolean, label: ReactNode, click: () => void) => (
    <button key={key} type="button" aria-pressed={on} onClick={click} className={`${s.chip} ${on ? s.on : ""}`}>
      {label}
    </button>
  );

  return (
    <section
      id="builder-pool"
      aria-labelledby="builder-pool-title"
      className={s.pool}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onDropOut();
      }}
    >
      <h2 id="builder-pool-title" className="sr-only">
        {labels.pool}
      </h2>
      <div className={s.filters}>
        {/* si cerca nel nome, nella saga e nel testo della carta, anche in quello inglese del gioco (feedback del 24/09/2026) */}
        <input id="pool-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={labels.searchPoolHint} aria-label={labels.searchPool} className={s.search} />
        <div className={s.chips} role="group" aria-label={labels.filterType} title={labels.typeHint}>
          {(
            [
              ["all", labels.all],
              ["legendary", labels.typeLegendary],
              ["unit", labels.typeUnit],
              ["spell", labels.typeSpell],
            ] as const
          ).map(([t, label]) => chip(t, type === t, label, () => onType(t)))}
          {hasTouched ? chip("patch", patchOnly, ui.patchChip, () => setPatchOnly((x) => !x)) : null}
        </div>
        <div className={`${s.chips} ${s.costs}`} role="group" aria-label={labels.filterCost}>
          {poolCosts.map((c) => chip(String(c), costs.includes(c), c === POOL_COST_MAX ? `${c}+` : c, () => setCosts((x) => (x.includes(c) ? x.filter((v) => v !== c) : [...x, c]))))}
        </div>
        <div className={s.tools}>
          <label>
            {labels.filterAlignment}
            <select value={align} onChange={(e) => setAlign(e.target.value as PoolAlignment)}>
              <option value="all">{labels.all}</option>
              <option value="good">{labels.alignGood}</option>
              <option value="neutral">{labels.alignNeutral}</option>
              <option value="evil">{labels.alignEvil}</option>
            </select>
          </label>
          {theory ? (
            <label>
              {theory.filter}
              <select value={origin} onChange={(e) => setOrigin(e.target.value as TheoryFilter)}>
                <option value="all">{theory.filterAll}</option>
                <option value="game">{theory.filterGame}</option>
                <option value="theory">{theory.filterTheory}</option>
              </select>
            </label>
          ) : null}
          <label>
            {ui.order}
            <select value={byPlayed ? "played" : "cost"} onChange={(e) => setOrder(e.target.value as "cost" | "played")}>
              <option value="cost">{ui.orderCost}</option>
              <option value="played" disabled={!rank?.length}>
                {ui.orderPlayed}
              </option>
            </select>
          </label>
          <span className={s.per} role="group" aria-label={ui.perRow}>
            {ui.perRow}
            <button type="button" aria-label={ui.fewer} title={ui.fewer} onClick={() => step(-1)}>
              −
            </button>
            <button type="button" aria-label={ui.moreCards} title={ui.moreCards} onClick={() => step(1)}>
              +
            </button>
          </span>
        </div>
      </div>

      {/* il conteggio sta in una regione che resta montata, così il lettore di schermo annuncia anche il primo cambio */}
      <span aria-live="polite" className="sr-only">
        {filtering ? (shown.length === 1 ? labels.poolCountOne : fill(labels.poolCount, { n: shown.length })) : null}
      </span>
      <div ref={list} onClick={pick} onDragStart={drag} onDragEnd={() => onDragCard(null)} style={per ? ({ "--per": per } as React.CSSProperties) : undefined}>
        {shown.length === 0 ? (
          <p className={s.none}>
            {labels.poolEmpty}{" "}
            <button type="button" onClick={clear} className="link-mint font-semibold">
              {labels.clearFilters}
            </button>
          </p>
        ) : (
          groups
            .filter((g) => g.list.length)
            .map((g) => (
              <div key={g.title} className={s.group}>
                <h3>
                  {g.title} <small>{[g.list.length === 1 ? labels.poolCountOne : fill(labels.poolCount, { n: g.list.length }), g.note].filter(Boolean).join(", ")}</small>
                  {filtering ? (
                    <button type="button" onClick={clear} className="link-mint font-semibold">
                      {labels.clearFilters}
                    </button>
                  ) : null}
                </h3>
                <ul className={s.grid}>
                  {g.list.map((c) => {
                    const st = stateOf(c);
                    return <PoolCard key={c.slug} card={c} state={st} badge={badgeOf(st, c)} ui={ui} sizes={sizes} pill={theory?.pill} />;
                  })}
                </ul>
              </div>
            ))
        )}
      </div>
      {footer}
    </section>
  );
}
