"use client";

import Image from "next/image";
import Link from "@/components/IntentLink";
import { Fragment, useMemo, useState } from "react";
import { CARD_GROUPS, iconUrl, searchText, tickOf, type MarketKind, type PieceGroup } from "@/lib/market/market";
import {
  BASE_SET,
  BOARD_SORTS,
  CHANGE_PERIODS,
  activeFilterCount,
  applyFilters,
  comparable,
  defaultOrder,
  effectiveSort,
  entryListings,
  entryPrice,
  flatGroups,
  groupEntries,
  priceSource,
  shopOffer,
  steamGrade,
  type BoardFacets,
  type BoardFilters,
  type CardRarity,
  type CardTypeFilter,
  type FacetOption,
  type MarketEntry,
  PRICE_SOURCE_CHOICES,
  type PriceSourceId,
} from "@/lib/market/filters";
import { resolveSources } from "@/lib/market/sources/types";
import { fillMarket, type MarketLabels } from "@/lib/marketLabels";
import type { MarketAppLabels } from "@/lib/marketAppLabels";
import type { MarketGroupLabels } from "@/lib/marketGroupLabels";
import { useMounted } from "@/lib/useMounted";
import { CurrencySwitch, MarketMoney, ShopMoney, useMarketCurrency } from "./currency";
import { gradeName, ticketGrades, type GradeLabels } from "@/lib/market/grades";
import { Change } from "./Change";
import { AlertButton } from "./AlertButton";
import { setBoardFilters, useBoardFilters } from "./boardQuery";
import { GradeBadge } from "./GradeBadge";
import { PriceTick, type TickLabels } from "./PriceTick";
import { ShowcaseRows } from "./ShowcaseRows";
import { ViewSwitch, useMarketView } from "./view";
import "./market.css";

/**
 * La vetrina del Mercato (28/11/2026, Pierluigi: "vetrina principale, con anche una ricerca carta magari, poi cliccando
 * sulla carta si finisce in la scheda che racconta dedicata alla carta"). Ogni pezzo è la sua immagine di Steam intera
 * (per Origins la carta nella custodia gradata), accesa se oggi è in vendita e spenta se no, con il cartellino del
 * prezzo più basso richiesto. Senza filtri i pezzi della stessa carta stanno in una pila che si apre al tocco; con un
 * filtro si vedono uno per uno. Ogni pezzo porta alla sua scheda.
 *
 * Dal 09/12/2026 (fase 1 del Mercato come app a sé) i filtri sono combinabili e stanno nell'indirizzo (boardQuery.ts,
 * regole in src/lib/market/filters.ts, le stesse dell'API): ricerca, carta, Leggendarie, rarità, tipo, saga, collezione,
 * versione, oggetto, in vendita, prezzo, salgono/scendono in 24 ore, 7 o 30 giorni, ordinamento e verso. Dati già
 * nell'HTML (pagina ISR): tutto si fa nel browser, il browser non chiama né Steam né il database.
 *
 * Dal 09/12/2026 (fase 2) i pezzi in vendita sull'OmniMeta Shop portano anche il prezzo dello Shop (`shop`, letto dal
 * server con la pagina): con "Entrambi" il cartellino mostra Steam e Shop, ognuno con il grado della sua copia (17/12/2026) e
 * il più basso evidenziato solo a parità di grado, e sotto il pezzo
 * c'è il link alla pagina della carta sullo Shop; "OmniMeta Shop" lascia solo i pezzi in vendita sullo Shop. In vendita,
 * limiti di prezzo e ordinamento per prezzo usano `entryPrice` (filters.ts).
 *
 * Dal 13/12/2026 i pezzi di Origins stanno in gruppi con il titoletto (carte premio, Prestige IV–I, capsule, dorsi, emote…:
 * `groupEntries`), finché l'ordinamento è quello di partenza; senza filtri ogni gruppo mostra le prime due o tre file e il
 * tasto per vederlo tutto (i pezzi nascosti restano nell'HTML, il taglio è solo in market.css).
 *
 * Dal 13/12/2026 parte in righe fitte, nello stile di «In vendita» (ShowcaseRows.tsx): ricerca, tipi, riepilogo su una riga,
 * elenco a tutta larghezza. Le schede descritte qui sopra restano con l'interruttore (view.tsx).
 *
 * Dal 16/12/2026 (Pierluigi) il segno «Shop» sta su ogni pezzo in vendita anche sull'OmniMeta Shop, il selettore delle fonti
 * è fra questi strumenti e, con la sola fonte Shop, riepilogo e nota parlano dello Shop: i numeri di Steam non si vedono.
 */

export type ShowcaseItem = MarketEntry;

export type ShowcaseNames = { rarities: Record<CardRarity, string>; types: Record<CardTypeFilter, string>; kinds: Record<MarketKind, string> };

type Unit = { key: string; items: MarketEntry[]; stack?: boolean };
/** Una pila per famiglia e per gruppo: la Dorothy del torneo e la Dorothy Prestige III stanno sotto due titoletti diversi. */
const stackKey = (it: MarketEntry) => `${it.group ?? ""}:${it.family}`;
/** Quanti pezzi si vedono in un gruppo chiuso, per numero di colonne (gli stessi numeri di .mkt-group.is-cut in market.css). */
const CUT = { base: 6, sm: 8, lg: 12, xl: 14, xxl: 16, max: 20 };

/**
 * L'immagine del pezzo (o della pila: il primo davanti, il secondo dietro, storto), intera dentro lo scaffale. Per
 * Origins è il ritaglio nitido di public/media/market (dal 13/12/2026, scripts/market-art.mjs: l'immagine grande di Steam
 * senza il fondo grigio); un oggetto nuovo che non ce l'ha ancora mostra l'icona piccola di Steam, intera.
 */
function Shelf({ items, open, wide }: { items: MarketEntry[]; open: boolean; wide: boolean }) {
  const front = items[0];
  const back = !open && items.length > 1 ? items[1] : null;
  const img = (it: MarketEntry) => it.art ?? (it.icon ? iconUrl(it.icon, wide ? 360 : 200) : it.fallback);
  const sizes = wide ? "(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw" : "(min-width: 1024px) 180px, (min-width: 640px) 23vw, 45vw";
  return (
    <div className="mkt-shelf">
      {back && img(back) ? <Image src={img(back)!} alt="" fill sizes={sizes} className="mkt-back" /> : null}
      {img(front) ? <Image src={img(front)!} alt="" fill sizes={sizes} className="mkt-front" /> : null}
    </div>
  );
}

/** Un menu dei filtri: si vede solo con almeno due scelte (o con un valore già scelto, per poterlo togliere). */
function FacetSelect({ label, any, value, options, onChange }: { label: string; any: string; value: string | null; options: FacetOption[]; onChange: (v: string | null) => void }) {
  if (options.length < 2 && value === null) return null;
  return (
    <label className="mkt-field">
      <span className="kicker text-chalk-muted">{label}</span>
      <select className="mkt-select" value={value ?? ""} onChange={(e) => onChange(e.target.value || null)}>
        <option value="">{any}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label} ({o.n})
          </option>
        ))}
        {value !== null && !options.some((o) => o.value === value) ? <option value={value}>{value}</option> : null}
      </select>
    </label>
  );
}

export function Showcase({
  items,
  facets,
  names,
  cards,
  shopCount,
  usdPerEur,
  locale,
  labels,
  base,
  cardBase,
  wide = false,
  alerts,
  soldLabel,
  gradeLabels,
  groupLabels,
  tick,
  onSaleLabel,
  allLabel,
  summary,
  seen,
}: {
  items: MarketEntry[];
  /** le scelte dei menu dei filtri, con i nomi già nella lingua della pagina */
  facets: BoardFacets;
  names: ShowcaseNames;
  /** carte del database, per dire "questa carta non ha ancora pezzi" quando la ricerca non trova niente (solo Origins) */
  cards: { slug: string; name: string }[];
  /** quanti pezzi hanno un prezzo dello Shop di OmniMeta (0: con "OmniMeta Shop" o "Entrambi" si vede Steam, con una nota) */
  shopCount: number;
  usdPerEur: number | null;
  locale: string;
  labels: Pick<MarketLabels, "showcase" | "board" | "currency"> & { app: MarketAppLabels };
  /** indirizzo della vetrina: i pezzi stanno in `${base}/<slug>` */
  base: string;
  /** indirizzo delle schede carta (`${cardBase}/<slug>`) */
  cardBase: string;
  /** immagini larghe (le skin della controfigura CS2) invece che in formato carta */
  wide?: boolean;
  /** "Crea avviso" sotto i pezzi (09/12/2026): pagina "I miei avvisi", testi, controfigura o no */
  alerts?: { href: string; label: string; aria: string; demo: boolean };
  /** "{n} venduti in 7 giorni" sul cartellino (13/12/2026) */
  soldLabel: string;
  /** "Grado {g}" sul cartellino delle carte da collezione (13/12/2026) */
  gradeLabels: GradeLabels & { title: string };
  /** titoletti dei gruppi (13/12/2026) */
  groupLabels: MarketGroupLabels;
  /** salito, sceso, invariato rispetto al controllo di prima */
  tick: TickLabels;
  /** "in vendita" e "Tutti", le parole di «In vendita» */
  onSaleLabel: string;
  allLabel: string;
  /** le altre voci del riepilogo (vendite, ordini, ultima lettura), già disegnate dal server */
  summary: React.ReactNode;
  /** "140 pezzi visti dal…", in fondo */
  seen: string | null;
}) {
  const l = labels.showcase;
  const fl = labels.app.filters;
  const mounted = useMounted();
  const f = useBoardFilters();
  const currency = useMarketCurrency(locale);
  const view = useMarketView("table");
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [full, setFull] = useState<Set<PieceGroup>>(() => new Set());
  const [panel, setPanel] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState<{ min?: string; max?: string }>({});

  const set = (patch: Partial<BoardFilters>) => setBoardFilters({ ...f, ...patch });
  const active = activeFilterCount(f);
  // nel pannello non contano la ricerca e i tasti rapidi, che si vedono già
  const inPanel = active - [searchText(f.q) !== "", f.sale, f.legendary, f.move !== null].filter(Boolean).length;

  const used: PriceSourceId[] = useMemo(() => resolveSources(f.source, shopCount).used, [f.source, shopCount]);
  const withShop = used.includes("shop");
  const withSteam = used.includes("steam");
  const onSale = (it: MarketEntry) => entryPrice(it, used) !== null;
  const shown = useMemo(() => applyFilters(items, f, { usdPerEur, currency, locale, sources: used }), [items, f, usdPerEur, currency, locale, used]);

  const groups = useMemo(() => groupEntries(shown, f), [shown, f]);
  // con un filtro i pezzi si vedono uno per uno; senza, i pezzi della stessa famiglia (e dello stesso gruppo) stanno in una pila
  const sections = useMemo((): { id: PieceGroup | null; n: number; opened: boolean; units: Unit[] }[] => {
    const unitsOf = (list: MarketEntry[]): Unit[] => {
      if (active > 0) return list.map((it) => ({ key: it.slug, items: [it] }));
      const fam = new Map<string, MarketEntry[]>();
      for (const it of list) fam.set(stackKey(it), [...(fam.get(stackKey(it)) ?? []), it]);
      return [...fam].flatMap(([key, members]): Unit[] => (members.length > 1 && !open.has(key) ? [{ key, items: members, stack: true }] : members.map((m) => ({ key: m.slug, items: [m] }))));
    };
    return (groups ?? [{ id: null, items: shown }]).map((g) => ({ id: g.id, n: g.items.length, opened: g.items.some((it) => open.has(stackKey(it))), units: unitsOf(g.items) }));
  }, [groups, shown, active, open]);

  const day = (iso: string) =>
    new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...(mounted ? {} : { timeZone: "UTC" }) }).format(new Date(iso));
  const fmt = (n: number) => new Intl.NumberFormat(locale).format(n);
  const q = searchText(f.q);
  const cardHint = q && !shown.length ? cards.find((c) => searchText(c.name).includes(q)) : undefined;
  const sort = effectiveSort(f);
  const order = f.order ?? defaultOrder({ sort, move: f.move });
  const shopNote = f.source !== "steam" && shopCount === 0;

  const shopLowest = withSteam ? null : (shown.flatMap((it) => (it.shop ? [it.shop] : [])).sort((a, b) => (a.usd ?? Infinity) - (b.usd ?? Infinity))[0] ?? null);

  const commitPrice = (key: "min" | "max", raw: string) => {
    const v = raw.trim() === "" ? null : Number(raw.replace(",", "."));
    setDraft((d) => ({ ...d, [key]: undefined }));
    if (v !== null && !(Number.isFinite(v) && v >= 0)) return;
    set({ [key]: v === null ? null : Math.round(v * 100) / 100, cur: currency });
  };
  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      },
      () => {},
    );
  };

  const ticket = (it: MarketEntry, stack?: MarketEntry[]) => {
    const on = stack ? stack.filter(onSale) : onSale(it) ? [it] : [];
    const cheapest = on.length ? on.reduce((a, b) => ((entryPrice(a, used) ?? Infinity) <= (entryPrice(b, used) ?? Infinity) ? a : b)) : null;
    const from = cheapest ? priceSource(cheapest, used) : null;
    const offer = cheapest ? shopOffer(cheapest, used) : null;
    // con "Entrambi" e un pezzo in vendita su tutti e due: due righe con il loro grado, la più bassa evidenziata a parità di grado
    const both = !stack && cheapest && withSteam && cheapest.price !== null && cheapest.shop && offer ? { steam: cheapest.price, shop: offer, currency: cheapest.shop.currency } : null;
    const best = cheapest && both && comparable(cheapest, used) ? from : null;
    const listings = cheapest ? entryListings(cheapest, used) : 0;
    // in una pila le etichette dei pezzi solo se sono poche (i due Dracula sì, le 11 versioni di una skin no: c'è il numero)
    const stackTags = stack ? [...new Set(stack.flatMap((s) => s.tags))] : [];
    // la collezione base ce l'hanno quasi tutte: sul cartellino resta solo il livello ("Prestige I"), nella scheda c'è tutto;
    // sotto il titoletto del gruppo non si ripete nemmeno quello
    const tags = (stack ? (stackTags.length <= 3 ? stackTags : []) : it.tags).map((x) => x.replace(BASE_SET, "")).filter((x) => !(groups && it.group && x === it.tier && (it.group.startsWith("prestige") || !CARD_GROUPS.includes(it.group))));
    const before = f.period === "24h" ? it.price24h : f.period === "7d" ? it.price7d : it.price30d;
    // il grado della copia che costa quel prezzo (14/12/2026)
    const grade = !cheapest || both ? null : from === "steam" ? steamGrade(cheapest) : offer?.grade;
    // una pila nasconde i pezzi che contiene: se uno è anche sullo Shop lo dice il cartellino, con il prezzo solo se è il pezzo
    // di cui si vede il prezzo (la Top 8 dello Shop accanto alla Top 32 di Steam sembrerebbe la stessa carta)
    const stackShop = stack && withShop && withSteam && stack.some((s) => s.shop);
    return (
      <div className="mkt-ticket">
        <div className="mkt-name">{it.title}</div>
        {tags.length || it.rarity || grade ? (
          <div className="mkt-tags">
            <GradeBadge grade={grade} labels={gradeLabels} />
            {tags.map((t) => (
              <span key={t} className="mkt-tag">
                {t}
              </span>
            ))}
            {it.rarity ? <span className="mkt-tag is-rarity">{it.rarity}</span> : null}
          </div>
        ) : null}
        {stackShop ? (
          <div className="mkt-tags">
            <span className="mkt-shop-mark">
              {labels.app.source.shopShort}
              {cheapest?.shop && offer ? (
                <>
                  {" "}
                  <GradeBadge grade={offer.grade} labels={gradeLabels} /> <ShopMoney cents={offer.price} currency={cheapest.shop.currency} usdPerEur={usdPerEur} locale={locale} />
                </>
              ) : null}
            </span>
          </div>
        ) : null}
        {cheapest ? (
          <>
            {both ? (
              <div className="mkt-quotes">
                {(["steam", "shop"] as const).map((src) => (
                  <div key={src} className={`mkt-quote ${best === src ? "is-best" : best === null ? "is-apart" : ""}`}>
                    <span className="mkt-src">
                      {src === "steam" ? labels.app.source.steam : labels.app.source.shopShort} <GradeBadge grade={src === "steam" ? steamGrade(cheapest) : both.shop.grade} labels={gradeLabels} />
                    </span>
                    <span className="mkt-quote-price">
                      {src === "steam" ? <MarketMoney cents={both.steam} usdPerEur={usdPerEur} locale={locale} /> : <ShopMoney cents={both.shop.price} currency={both.currency} usdPerEur={usdPerEur} locale={locale} />}
                    </span>
                    {best === src ? <span className="sr-only"> ({labels.app.source.lowest})</span> : null}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mkt-price">
                {from === "shop" && cheapest.shop && offer ? (
                  <ShopMoney cents={offer.price} currency={cheapest.shop.currency} usdPerEur={usdPerEur} locale={locale} />
                ) : (
                  <>
                    <MarketMoney cents={cheapest.price} usdPerEur={usdPerEur} locale={locale} />
                    <PriceTick tick={tickOf(cheapest.price, cheapest.pricePrev)} labels={tick} />
                  </>
                )}
              </div>
            )}
            <div className="mkt-sub">
              <span className="mkt-live">
                <span className="mkt-dot" aria-hidden="true" />
                {withShop && !both && from === "shop" ? `${labels.app.source.shopShort} · ` : null}
                {stack
                  ? fillMarket(l.stackOnSale, { on: fmt(on.length), n: fmt(stack.length) })
                  : // "In vendita · 33 offerte" va su due righe nelle carte piccole: il pallino verde dice già "in vendita"
                    (listings === 1 ? l.offersOne : fillMarket(l.offers, { n: fmt(listings) })).split(" · ").pop()}
              </span>
            </div>
            {!stack && used.includes("steam") && ticketGrades(it).length ? (
              <dl className="mkt-ticket-grades">
                {ticketGrades(it).map((g) => (
                  <div key={g.grade}>
                    <dt>{gradeName(g.grade, gradeLabels)}</dt>
                    <dd>
                      <MarketMoney cents={g.price} usdPerEur={usdPerEur} locale={locale} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {!stack && withSteam && it.sold7d ? <div className="mkt-sub">{fillMarket(soldLabel, { n: fmt(it.sold7d) })}</div> : null}
            {!stack && before !== null && used.includes("steam") ? (
              <div className="mkt-sub">
                <Change now={it.price} before={before} locale={locale} /> <span className="text-pale-muted">{fl.periods[f.period]}</span>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <div className="mkt-price">{labels.board.noOffers}</div>
            <div className="mkt-sub">
              {it.lastPrice !== null && it.lastPriceAt ? (
                <>
                  {fillMarket(l.lastSeenAt, { day: day(it.lastPriceAt) })}
                  {" · "}
                  <span className="font-mono tabular-nums">
                    <MarketMoney cents={it.lastPrice} usdPerEur={usdPerEur} locale={locale} />
                  </span>
                </>
              ) : null}
            </div>
          </>
        )}
      </div>
    );
  };

  const cell = (u: Unit) => {
    const lead = u.items[0];
    const lit = u.items.some(onSale);
    const leadShop = shopOffer(lead, used);
    if (u.stack) {
      return (
        <div key={u.key} className="mkt-cell">
          <button
            type="button"
            className={`mkt-case ${lit ? "is-on" : "is-off"}`}
            aria-label={fillMarket(l.openStack, { name: lead.title, n: fmt(u.items.length) })}
            onClick={() => setOpen((s) => new Set(s).add(u.key))}
          >
            <div className="relative">
              <span className="mkt-count">{fillMarket(l.pieces, { n: fmt(u.items.length) })}</span>
              <Shelf items={u.items} open={false} wide={wide} />
            </div>
            {ticket(lead, u.items)}
          </button>
        </div>
      );
    }
    return (
      <div key={u.key} className="mkt-cell">
        <Link href={`${base}/${lead.slug}`} className={`mkt-case ${onSale(lead) ? "is-on" : "is-off"}`} aria-label={fillMarket(l.openItem, { name: [lead.title, ...lead.tags].join(" · ") })}>
          <Shelf items={[lead]} open wide={wide} />
          {ticket(lead)}
        </Link>
        {leadShop ? (
          <a href={leadShop.url} target="_blank" rel="noopener" className="mkt-shop-link">
            {labels.app.source.shopLink} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        {alerts ? <AlertButton variant="link" alertsHref={alerts.href} slug={lead.slug} demo={alerts.demo} name={[lead.title, ...lead.tags].join(" · ")} label={alerts.label} aria={alerts.aria} /> : null}
      </div>
    );
  };

  const toggleGroup = (id: PieceGroup, show: boolean) => {
    setFull((s) => {
      const next = new Set(s);
      if (show) next.add(id);
      else next.delete(id);
      return next;
    });
    // richiuso un gruppo lungo, si torna al suo titoletto invece di ritrovarsi in fondo alla pagina
    if (!show) document.getElementById(`mkt-${id}`)?.scrollIntoView({ block: "start" });
  };

  const chip = (on: boolean, label: string, onClick: () => void) => (
    <button type="button" onClick={onClick} aria-pressed={on} className={`btn btn-choice px-3 py-1 text-xs ${on ? "is-on" : ""}`}>
      {label}
    </button>
  );
  const opt = (rec: Record<string, string>, list: FacetOption[]) => list.map((o) => ({ ...o, label: rec[o.value] ?? o.label }));
  const symbol = currency === "EUR" ? "€" : "$";

  return (
    <div>
      {shopNote ? <p className="mkt-note mb-4">{labels.app.source.shopEmpty}</p> : null}

      <div className="mkt-tools">
        <label className="mkt-search lg:max-w-md">
          <span className="sr-only">{l.search}</span>
          <input type="search" value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder={l.searchPlaceholder} aria-label={l.search} />
        </label>
        <ViewSwitch labels={labels.app.view} />
        {wide ? null : (
          <div role="group" aria-label={labels.app.source.label} className="mkt-sources">
            <span className="kicker text-chalk-muted">{labels.app.source.label}</span>
            {PRICE_SOURCE_CHOICES.map((c) => (
              <button key={c} type="button" onClick={() => set({ source: c })} aria-pressed={f.source === c} className={`btn btn-choice px-3 py-1 text-xs ${f.source === c ? "is-on" : ""}`}>
                {labels.app.source[c]}
                {c === "shop" && shopCount > 0 ? ` (${fmt(shopCount)})` : null}
              </button>
            ))}
          </div>
        )}
        <button type="button" className={`btn btn-choice px-3 py-1 text-xs ${panel ? "is-on" : ""}`} aria-expanded={panel} aria-controls="mkt-filters" onClick={() => setPanel((p) => !p)}>
          {fl.toggle}
          {inPanel > 0 ? <span className="mkt-pill ml-1.5">{fillMarket(fl.active, { n: fmt(inPanel) })}</span> : null}
        </button>
        <select className="mkt-select" value={f.sort} onChange={(e) => set({ sort: e.target.value as BoardFilters["sort"], order: null })} aria-label={fl.sort}>
          {BOARD_SORTS.filter((k) => k !== "sold" || f.sort === "sold" || items.some((it) => it.sold7d)).map((k) => (
            <option key={k} value={k}>
              {fl.sorts[k]}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn-choice px-3 py-1 text-xs"
          onClick={() => set({ order: order === "asc" ? "desc" : "asc" })}
          aria-label={`${fl.order}: ${order === "asc" ? fl.asc : fl.desc}`}
          title={`${fl.order}: ${order === "asc" ? fl.asc : fl.desc}`}
        >
          <span aria-hidden="true">{order === "asc" ? "↑" : "↓"}</span>
        </button>
        <CurrencySwitch locale={locale} label={labels.currency.label} />
      </div>

      <div className="mkt-jump mt-3">
        <div role="group" aria-label={l.chipsLabel}>
        {chip(f.sale, fl.sale, () => set({ sale: !f.sale }))}
        {facets.legendary > 0 && facets.legendary < items.length ? chip(f.legendary, fl.legendary, () => set({ legendary: !f.legendary })) : null}
        {chip(f.move === "up", `▲ ${fl.up}`, () => set({ move: f.move === "up" ? null : "up" }))}
        {chip(f.move === "down", `▼ ${fl.down}`, () => set({ move: f.move === "down" ? null : "down" }))}
        </div>
        {facets.groups.length > 1 ? (
        <div role="group" aria-label={groupLabels.jump}>
          {chip(f.group === null, allLabel, () => set({ group: null }))}
          {facets.groups.map((o) => {
            const g = o.value as PieceGroup;
            return <Fragment key={g}>{chip(f.group === g, groupLabels.names[g], () => set({ group: f.group === g ? null : g }))}</Fragment>;
          })}
        </div>
        ) : null}
      </div>

      {panel ? (
        <div id="mkt-filters" className="mkt-panel mt-3">
          <FacetSelect label={fl.card} any={fl.anyCard} value={f.card} options={facets.cards} onChange={(v) => set({ card: v })} />
          <FacetSelect label={fl.rarity} any={fl.anyRarity} value={f.rarity} options={opt(names.rarities, facets.rarities)} onChange={(v) => set({ rarity: v as CardRarity | null })} />
          <FacetSelect label={fl.type} any={fl.anyType} value={f.type} options={opt(names.types, facets.types)} onChange={(v) => set({ type: v as CardTypeFilter | null })} />
          <FacetSelect label={fl.saga} any={fl.anySaga} value={f.saga} options={facets.sagas} onChange={(v) => set({ saga: v })} />
          <FacetSelect label={fl.set} any={fl.anySet} value={f.set} options={facets.sets} onChange={(v) => set({ set: v })} />
          <FacetSelect label={fl.tier} any={fl.anyTier} value={f.tier} options={facets.tiers} onChange={(v) => set({ tier: v })} />
          <FacetSelect label={fl.kind} any={fl.anyKind} value={f.group} options={opt(groupLabels.names, facets.groups)} onChange={(v) => set({ group: v as PieceGroup | null })} />
          {/* i tre tipi larghi restano per la controfigura, che non ha gruppi, e per i link già condivisi */}
          {facets.groups.length < 2 || f.kind ? <FacetSelect label={fl.kind} any={fl.anyKind} value={f.kind} options={opt(names.kinds, facets.kinds)} onChange={(v) => set({ kind: v as MarketKind | null })} /> : null}
          <fieldset className="mkt-field">
            <legend className="kicker text-chalk-muted">
              {fl.price} ({symbol})
            </legend>
            <div className="flex items-center gap-1.5">
              {(["min", "max"] as const).map((k) => (
                <input
                  key={k}
                  className="mkt-input"
                  inputMode="decimal"
                  aria-label={`${fl.price} ${fl[k]}`}
                  placeholder={fl[k]}
                  value={draft[k] ?? (f[k] === null ? "" : String(f[k]))}
                  onChange={(e) => setDraft((d) => ({ ...d, [k]: e.target.value }))}
                  onBlur={(e) => commitPrice(k, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitPrice(k, (e.target as HTMLInputElement).value);
                  }}
                />
              ))}
            </div>
          </fieldset>
          <label className="mkt-field">
            <span className="kicker text-chalk-muted">{fl.period}</span>
            <select className="mkt-select" value={f.period} onChange={(e) => set({ period: e.target.value as BoardFilters["period"] })}>
              {CHANGE_PERIODS.map((p) => (
                <option key={p} value={p}>
                  {fl.periods[p]}
                </option>
              ))}
            </select>
          </label>
          <label className="mkt-field">
            <span className="kicker text-chalk-muted">{fl.move}</span>
            <select className="mkt-select" value={f.move ?? ""} onChange={(e) => set({ move: (e.target.value || null) as BoardFilters["move"] })}>
              <option value="">{fl.anyMove}</option>
              <option value="up">{fl.up}</option>
              <option value="down">{fl.down}</option>
            </select>
          </label>
        </div>
      ) : null}

      {/* una riga sola, come in «In vendita»: l'elenco comincia subito */}
      <dl className="mkt-sum is-wide mt-4">
        <div>
          {/* "{n} pezzi" senza il numero, che sta nella sua casella; in russo è "Предметов: {n}" */}
          <dt>{(shown.length === 1 ? fl.resultsOne : fl.results).replace(/\{n\}|1|:/g, "").trim()}</dt>
          <dd>{fmt(shown.length)}</dd>
        </div>
        <div>
          <dt>{onSaleLabel}</dt>
          <dd>{fmt(shown.filter(onSale).length)}</dd>
        </div>
        {withSteam ? (
          summary
        ) : (
          <>
            <div>
              <dt>{labels.app.source.shopOffers}</dt>
              <dd>{fmt(shown.reduce((n, it) => n + (it.shop?.listings ?? 0), 0))}</dd>
            </div>
            {shopLowest ? (
              <div>
                <dt>{labels.app.source.shopLowest}</dt>
                <dd>
                  <ShopMoney cents={shopLowest.price} currency={shopLowest.currency} usdPerEur={usdPerEur} locale={locale} />
                </dd>
              </div>
            ) : null}
          </>
        )}
      </dl>
      {active > 0 ? (
        <button
          type="button"
          className="btn btn-ghost mt-3 px-3 py-1 text-xs"
          onClick={() => setBoardFilters({ ...f, q: "", card: null, legendary: false, rarity: null, type: null, saga: null, set: null, tier: null, group: null, kind: null, sale: false, min: null, max: null, cur: null, move: null })}
        >
          {fl.reset}
        </button>
      ) : null}

      {shown.length === 0 ? (
        <div className="card-night mt-6 p-5 text-pale">
          {cardHint ? (
            <p>
              {fillMarket(l.cardNoItems, { name: cardHint.name })}{" "}
              <Link href={`${cardBase}/${cardHint.slug}`} className="link-mint">
                {l.cardPage}
              </Link>
            </p>
          ) : (
            <p>{q && active === 1 ? fillMarket(l.noMatch, { q: f.q.trim() }) : fl.none}</p>
          )}
        </div>
      ) : view === "table" ? (
        <ShowcaseRows items={groups ? flatGroups(groups, used) : shown} period={f.period} used={used} usdPerEur={usdPerEur} locale={locale} base={base} labels={labels} soldLabel={soldLabel} gradeLabels={gradeLabels} tick={tick} alerts={alerts} />
      ) : (
        <>
          {sections.map(({ id, n, opened, units }) => {
            if (id === null) {
              return (
                <div key="all" className={`mkt-grid mt-6 ${wide ? "is-wide" : ""}`}>
                  {units.map(cell)}
                </div>
              );
            }
            const canCut = active === 0 && !opened && units.length > CUT.base;
            const cut = canCut && !full.has(id);
            const fits = units.length <= CUT.sm ? "fits-sm" : units.length <= CUT.lg ? "fits-lg" : units.length <= CUT.xl ? "fits-xl" : units.length <= CUT.xxl ? "fits-2xl" : units.length <= CUT.max ? "fits-max" : "";
            return (
              <section key={id} id={`mkt-${id}`} aria-labelledby={`mkt-${id}-title`} className={`mkt-group ${cut ? "is-cut" : ""}`}>
                <div className="mkt-group-head">
                  <h2 id={`mkt-${id}-title`} className="t-section">
                    {groupLabels.names[id]}
                  </h2>
                  <span className="text-sm text-pale-muted">{n === 1 ? fl.resultsOne : fillMarket(fl.results, { n: fmt(n) })}</span>
                </div>
                <div className="mkt-grid mt-4">{units.map(cell)}</div>
                {canCut ? (
                  <button type="button" className={`mkt-more btn btn-ghost mt-5 px-4 py-1.5 text-sm ${fits}`} aria-expanded={!cut} onClick={() => toggleGroup(id, cut)}>
                    {cut ? fillMarket(groupLabels.all, { n: fmt(units.length) }) : groupLabels.less}
                  </button>
                ) : null}
              </section>
            );
          })}
        </>
      )}

      {open.size > 0 && active === 0 && view === "cards" ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {[...open].map((fam) => {
            const name = items.find((it) => stackKey(it) === fam)?.title ?? fam;
            return (
              <button
                key={fam}
                type="button"
                className="btn btn-ghost px-3 py-1 text-xs"
                onClick={() =>
                  setOpen((s) => {
                    const n = new Set(s);
                    n.delete(fam);
                    return n;
                  })
                }
              >
                {fillMarket(l.closeStack, { name })}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <span className="pen-note is-quiet">{withSteam ? l.penNote : labels.app.source.shopPen}</span>
        {withSteam ? <span className="text-sm text-pale-muted">{l.footText}</span> : null}
        {withShop ? <span className="text-sm text-pale-muted">{[withSteam ? labels.app.source.shopMark : null, labels.app.source.shopGrade].filter(Boolean).join(" ")}</span> : null}
        {withSteam && seen ? <span className="text-sm text-pale-muted">{seen}</span> : null}
        {mounted ? (
          <button type="button" className="link-mint text-sm" onClick={copyLink} aria-live="polite">
            {copied ? fl.copied : fl.share}
          </button>
        ) : null}
      </div>
    </div>
  );
}
