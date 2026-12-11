"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { matchesSearch, searchHaystack, searchTerms } from "@/lib/cardSearch";
import { trackSearch } from "@/lib/analytics";
import { FlipCard, type FlipCardData } from "./FlipCard";
import type { CardFilterLabels } from "@/lib/cardFilterLabels";
import { CARD_RANKED_MIN_VOTES, tierFromScore, votesWord } from "@/lib/cardVotes";
import type { CardVoteWidgetLabels } from "./CardVote";
import { CardQuickVote, useMyCardVotes } from "./card/CardQuickVote";
import { withListAds } from "./ads/listAds";

/**
 * Carta del database: i dati della carta che si gira (`FlipCard`, la stessa della scheda di un mazzo, costruiti
 * da `flipOf` in CardChip.tsx) più i campi che servono ai filtri e alla ricerca.
 */
export type ExplorerCard = FlipCardData & {
  type: "unit" | "spell" | "token";
  legendary: boolean;
  sagaId: string;
  sagaLabel: string;
  rarity?: string;
  keywords: string[];
  /** i tag della carta in inglese, per il filtro "Parola chiave" (30/09/2026); `keywords` ha in più le traduzioni per la ricerca */
  tags: string[];
  /** testo inglese del gioco, solo sulle pagine non inglesi: la ricerca trova "draw" anche dove c'è "Pesca" */
  abilityEn?: string;
  removed: boolean;
  /** si vota (attiva nel gioco e non creata, come `voteCard`): solo queste hanno il voto rapido al passaggio del mouse */
  votable: boolean;
};

/** Voto rapido nella griglia (04/11/2026): testi del widget della scheda carta. */
export type ExplorerVote = { labels: CardVoteWidgetLabels; locale: string };

type Labels = {
  search: string;
  /** segnaposto: esempi di nome e di testo della carta */
  searchHint: string;
  all: string;
  type: string;
  saga: string;
  alignment: string;
  rarity: string;
  sort: string;
  sortName: string;
  sortMana: string;
  sortPower: string;
  sortHealth: string;
  results: string;
  noResults: string;
  legendary: string;
  unknownStats: string;
  /** per il nome del link di ogni carta letto dai lettori di schermo */
  mana: string;
  power: string;
  health: string;
};

type Option = { id: string; label: string };
/** voce del filtro "Parola chiave": `game` per le parole chiave del gioco, le altre sono categorie di effetto */
export type KeywordOption = Option & { game: boolean };

/** Costi della fila di pastiglie: l'ultimo vale "7 o più". */
const COSTS = ["0", "1", "2", "3", "4", "5", "6", "7"] as const;
/** Carte nel gioco (di partenza), tutte o solo quelle non nel gioco, le rimosse (30/10/2026: prima una casella "Mostra anche") */
type StatusFilter = "game" | "all" | "removed";
const inRange = (v: number | undefined, min: string, max: string) => {
  if (!min && !max) return true;
  if (v === undefined) return false;
  return (!min || v >= Number(min)) && (!max || v <= Number(max));
};

/* La ricerca dell'header arriva come ?q=…: letta dal browser dopo l'idratazione (sul server vale ""),
   così la pagina resta statica e le schede stanno nell'HTML iniziale, senza useSearchParams. */
const noSubscribe = () => () => {};
const readQueryQ = () => (new URLSearchParams(window.location.search).get("q") ?? "").slice(0, 60);
const emptyQ = () => "";

export function CardExplorer({
  cards,
  labels,
  sagas,
  alignments,
  rarities,
  keywordOptions,
  filterLabels,
  vote,
  adLabel,
}: {
  cards: ExplorerCard[];
  labels: Labels;
  sagas: Option[];
  alignments: Option[];
  rarities: Option[];
  /** tag delle carte per il filtro "Parola chiave" (30/09/2026), già nella lingua della pagina */
  keywordOptions: KeywordOption[];
  filterLabels: CardFilterLabels;
  /** assente: niente voto rapido (community spenta) */
  vote?: ExplorerVote;
  /** la scritta "Pubblicità" sopra gli annunci fra le carte */
  adLabel: string;
}) {
  const initialQ = useSyncExternalStore(noSubscribe, readQueryQ, emptyQ);
  const [qEdit, setQEdit] = useState<string | null>(null);
  const q = qEdit ?? initialQ;
  const [type, setType] = useState("all");
  const [saga, setSaga] = useState("all");
  const [alignment, setAlignment] = useState("all");
  const [rarity, setRarity] = useState("all");
  const [status, setStatus] = useState<StatusFilter>("game");
  const [sort, setSort] = useState<"name" | "mana" | "power" | "health">("mana");
  /* filtri del 30/09/2026: costo (pastiglie), parola chiave e intervalli di potenza e salute ("Altri filtri") */
  const [cost, setCost] = useState("all");
  const [keyword, setKeyword] = useState("all");
  const [powerMin, setPowerMin] = useState("");
  const [powerMax, setPowerMax] = useState("");
  const [healthMin, setHealthMin] = useState("");
  const [healthMax, setHealthMax] = useState("");
  const moreActive = [keyword !== "all", Boolean(powerMin || powerMax), Boolean(healthMin || healthMax)].filter(Boolean).length;
  const anyFilter = moreActive > 0 || cost !== "all" || type !== "all" || saga !== "all" || alignment !== "all" || rarity !== "all" || status !== "game";
  const clearFilters = () => {
    setStatus("game");
    setCost("all");
    setKeyword("all");
    setPowerMin("");
    setPowerMax("");
    setHealthMin("");
    setHealthMax("");
    setType("all");
    setSaga("all");
    setAlignment("all");
    setRarity("all");
  };

  /* Si cerca in nome, saga, parole chiave e testo della carta (anche inglese sulle pagine non inglesi): la stessa
     ricerca del deck builder (`cardSearch.ts`, 24/09/2026), più le parole chiave, che qui c'erano già e portano
     anche categorie che nel testo non ci sono ("Buff", "Vanilla"). */
  const haystacks = useMemo(() => new Map(cards.map((c) => [c.slug, searchHaystack([c.name, c.sagaLabel, ...c.keywords, c.ability, c.abilityEn])])), [cards]);
  const list = useMemo(() => {
    const terms = searchTerms(q);
    const out = cards.filter((c) => {
      if (status !== "all" && c.removed !== (status === "removed")) return false;
      if (type !== "all" && (type === "legendary" ? !c.legendary : c.type !== type)) return false;
      if (saga !== "all" && c.sagaId !== saga) return false;
      if (alignment !== "all" && c.alignment !== alignment) return false;
      if (rarity !== "all" && c.rarity !== rarity) return false;
      if (cost !== "all" && (c.mana === undefined || (cost === "7" ? c.mana < 7 : c.mana !== Number(cost)))) return false;
      if (keyword !== "all" && !c.tags.includes(keyword)) return false;
      if (!inRange(c.power, powerMin, powerMax) || !inRange(c.health, healthMin, healthMax)) return false;
      if (!matchesSearch(haystacks.get(c.slug) ?? "", terms)) return false;
      return true;
    });
    const num = (v?: number) => (v === undefined ? 99 : v);
    out.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "mana") return num(a.mana) - num(b.mana) || a.name.localeCompare(b.name);
      if (sort === "power") return num(b.power === undefined ? -99 : -b.power) - num(a.power === undefined ? -99 : -a.power) || a.name.localeCompare(b.name);
      return num(b.health === undefined ? -99 : -b.health) - num(a.health === undefined ? -99 : -a.health) || a.name.localeCompare(b.name);
    });
    return out;
  }, [cards, haystacks, q, type, saga, alignment, rarity, status, sort, cost, keyword, powerMin, powerMax, healthMin, healthMax]);
  /* misura della ricerca interna (MIS-13, src/lib/analytics.ts): un evento quando si smette di scrivere; il termine
     arrivato dall'header con ?q= lo conta già GA4, quindi quello va solo a Vercel */
  useEffect(() => trackSearch("cards", q, list.length), [q, list.length]);

  const selectCls = "rounded-lg border border-felt-line bg-felt-deep px-3 py-2 text-sm text-chalk focus:border-mint";
  const removedCount = cards.filter((c) => c.removed).length;
  /* Voto rapido: i voti di chi guarda letti una volta per la griglia; media e voti di una carta appena votata
     sostituiscono quelli della pagina (in ISR, cinque minuti), con la fascia ricalcolata come fa il server */
  const my = useMyCardVotes(Boolean(vote));
  const [live, setLive] = useState<Record<string, { avg: number; votes: number }>>({});
  const oneDecimal = useMemo(() => new Intl.NumberFormat(vote?.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), [vote?.locale]);
  const withLive = (c: ExplorerCard): ExplorerCard => {
    const r = live[c.slug];
    if (!r || !vote) return c;
    const text = `${oneDecimal.format(r.avg)}/10 · ${votesWord({ one: vote.labels.votesOne, many: vote.labels.votesMany }, r.votes)}`;
    return { ...c, rating: { text, tier: r.votes >= CARD_RANKED_MIN_VOTES ? tierFromScore(r.avg) : undefined } };
  };
  const onVoted = (slug: string, r: { avg: number; votes: number }) => setLive((m) => ({ ...m, [slug]: r }));
  const flipLabels ={ legendary: labels.legendary, mana: labels.mana, power: labels.power, health: labels.health };

  return (
    <div>
      <div className="felt-panel mb-6 p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
          <label className="flex flex-col gap-1 xl:col-span-2">
            <span className="kicker text-chalk-muted">{labels.search}</span>
            <input
              id="card-search"
              type="search"
              value={q}
              onChange={(e) => setQEdit(e.target.value)}
              placeholder={labels.searchHint}
              className={selectCls}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="kicker text-chalk-muted">{labels.type}</span>
            <select id="card-type" value={type} onChange={(e) => setType(e.target.value)} className={selectCls}>
              <option value="all">{labels.all}</option>
              <option value="legendary">{labels.legendary}</option>
              {["unit", "spell", "token"].map((t) => {
                const sample = cards.find((c) => c.type === t);
                return sample ? (
                  <option key={t} value={t}>
                    {sample.typeLabel}
                  </option>
                ) : null;
              })}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="kicker text-chalk-muted">{labels.saga}</span>
            <select id="card-saga" value={saga} onChange={(e) => setSaga(e.target.value)} className={selectCls}>
              <option value="all">{labels.all}</option>
              {sagas.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="kicker text-chalk-muted">{labels.alignment}</span>
            <select id="card-alignment" value={alignment} onChange={(e) => setAlignment(e.target.value)} className={selectCls}>
              <option value="all">{labels.all}</option>
              {alignments.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="kicker text-chalk-muted">{labels.rarity}</span>
            <select id="card-rarity" value={rarity} onChange={(e) => setRarity(e.target.value)} className={selectCls}>
              <option value="all">{labels.all}</option>
              {rarities.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="kicker text-chalk-muted">{labels.sort}</span>
            <select id="card-sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className={selectCls}>
              <option value="mana">{labels.sortMana}</option>
              <option value="name">{labels.sortName}</option>
              <option value="power">{labels.sortPower}</option>
              <option value="health">{labels.sortHealth}</option>
            </select>
          </label>
        </div>
        {/* Costo: pastiglie sempre in vista, una scelta per volta (di nuovo sulla stessa per toglierla) */}
        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label={filterLabels.cost}>
          <span className="kicker text-chalk-muted">{filterLabels.cost}</span>
          {COSTS.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={cost === m}
              onClick={() => setCost((x) => (x === m ? "all" : m))}
              className={`min-h-9 min-w-9 rounded-full border-2 px-2 font-mono text-sm font-bold ${cost === m ? "border-mint bg-mint text-ink" : "border-felt-line bg-felt-deep text-chalk hover:border-mint"}`}
            >
              {m === "7" ? "7+" : m}
            </button>
          ))}
        </div>
        {/* Carte nel gioco, tutte o solo quelle non nel gioco (30/10/2026, Pierluigi: "un filtro per vedere solo quelle"):
            prima era una casella "Mostra le carte rimosse dal gioco", che le aggiungeva alle altre. Stesse parole del
            filtro del Theory craft. */}
        {removedCount > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label={filterLabels.status}>
            <span className="kicker text-chalk-muted">{filterLabels.status}</span>
            {(
              [
                ["game", filterLabels.statusGame],
                ["all", filterLabels.statusAll],
                ["removed", filterLabels.statusRemoved],
              ] as const
            ).map(([s, label]) => (
              <button
                key={s}
                type="button"
                aria-pressed={status === s}
                onClick={() => setStatus(s)}
                className={`min-h-9 rounded-full border-2 px-3 text-sm font-bold ${status === s ? "border-mint bg-mint text-ink" : "border-felt-line bg-felt-deep text-chalk hover:border-mint"}`}
              >
                {label}
                {s === "removed" ? <> <span className="font-mono text-xs font-normal">({removedCount})</span></> : null}
              </button>
            ))}
          </div>
        ) : null}
        {/* Altri filtri: chiusi di partenza, così sul telefono le carte restano nella prima schermata */}
        <details className="mt-3" open={moreActive > 0 ? true : undefined}>
          <summary className="cursor-pointer text-sm font-semibold text-chalk">
            {filterLabels.more}
            {moreActive ? <span className="ml-2 font-mono text-xs text-mint">{filterLabels.active.replace("{n}", String(moreActive))}</span> : null}
          </summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <label className="flex flex-col gap-1">
              <span className="kicker text-chalk-muted">{filterLabels.keyword}</span>
              <select id="card-keyword" value={keyword} onChange={(e) => setKeyword(e.target.value)} className={selectCls}>
                <option value="all">{labels.all}</option>
                <optgroup label={filterLabels.gameKeywords}>
                  {keywordOptions
                    .filter((k) => k.game)
                    .map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.label}
                      </option>
                    ))}
                </optgroup>
                <optgroup label={filterLabels.effects}>
                  {keywordOptions
                    .filter((k) => !k.game)
                    .map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.label}
                      </option>
                    ))}
                </optgroup>
              </select>
            </label>
            {(
              [
                [filterLabels.power, powerMin, setPowerMin, powerMax, setPowerMax, "power"],
                [filterLabels.health, healthMin, setHealthMin, healthMax, setHealthMax, "health"],
              ] as const
            ).map(([label, min, setMin, max, setMax, id]) => (
              <fieldset key={id} className="flex flex-col gap-1">
                <legend className="kicker mb-1 text-chalk-muted">{label}</legend>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    value={min}
                    onChange={(e) => setMin(e.target.value.replace(/\D/g, "").slice(0, 2))}
                    placeholder={filterLabels.min}
                    aria-label={`${label} ${filterLabels.min}`}
                    className={`${selectCls} w-20`}
                  />
                  <span className="text-chalk-muted">–</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    value={max}
                    onChange={(e) => setMax(e.target.value.replace(/\D/g, "").slice(0, 2))}
                    placeholder={filterLabels.max}
                    aria-label={`${label} ${filterLabels.max}`}
                    className={`${selectCls} w-20`}
                  />
                </div>
              </fieldset>
            ))}
          </div>
        </details>
        {anyFilter ? (
          <button type="button" onClick={clearFilters} className="btn btn-ghost mt-3 text-xs">
            {filterLabels.clear}
          </button>
        ) : null}
      </div>

      <p className="kicker mb-4 text-chalk-muted">
        {list.length} {labels.results}
      </p>

      {list.length === 0 ? (
        <p className="card-night p-6 text-pale-muted">{labels.noResults}</p>
      ) : (
        /* Griglia di illustrazioni: l'immagine è il contenuto, i dettagli si scoprono al passaggio del mouse
           (su touch restano nome e statistiche sotto la carta, e la scheda è a un tocco). Stessa carta della
           scheda di un mazzo (`FlipCard`); qui il piede con nome e statistiche c'è sempre. */
        <ul className="grid grid-flow-dense grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {withListAds(
list.map((c) => (
            <li key={c.slug} className={`min-w-0${vote && c.votable ? " card-qv-host" : ""}`}>
              <FlipCard card={withLive(c)} labels={flipLabels} sizes="(min-width: 1280px) 190px, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 44vw" />
              {vote && c.votable ? <CardQuickVote slug={c.slug} name={c.name} my={my} labels={vote.labels} onVoted={onVoted} /> : null}
            </li>
          )),
  { label: adLabel, first: 12, every: 24, max: 5 },
)}
        </ul>
      )}
    </div>
  );
}
