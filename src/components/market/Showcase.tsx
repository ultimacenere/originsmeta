"use client";

import Image from "next/image";
import Link from "@/components/IntentLink";
import { useMemo, useState } from "react";
import { iconUrl, searchText, type MarketKind } from "@/lib/market/market";
import {
  BOARD_SORTS,
  CHANGE_PERIODS,
  activeFilterCount,
  applyFilters,
  bestSource,
  defaultOrder,
  effectiveSort,
  entryListings,
  entryPrice,
  type BoardFacets,
  type BoardFilters,
  type CardRarity,
  type CardTypeFilter,
  type FacetOption,
  type MarketEntry,
  type PriceSourceId,
} from "@/lib/market/filters";
import { resolveSources } from "@/lib/market/sources/types";
import { fillMarket, type MarketLabels } from "@/lib/marketLabels";
import type { MarketAppLabels } from "@/lib/marketAppLabels";
import { useMounted } from "@/lib/useMounted";
import { CurrencySwitch, MarketMoney, ShopMoney, useMarketCurrency } from "./currency";
import { gradeName, ticketGrades } from "@/lib/market/grades";
import { Change } from "./Change";
import { AlertButton } from "./AlertButton";
import { setBoardFilters, useBoardFilters } from "./boardQuery";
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
 * server con la pagina): con "Entrambi" il cartellino mostra Steam e Shop, il più basso evidenziato, e sotto il pezzo
 * c'è il link alla pagina della carta sullo Shop; "OmniMeta Shop" lascia solo i pezzi in vendita sullo Shop. In vendita,
 * limiti di prezzo e ordinamento per prezzo usano il più basso delle fonti scelte (`entryPrice` in filters.ts).
 */

export type ShowcaseItem = MarketEntry;

export type ShowcaseNames = { rarities: Record<CardRarity, string>; types: Record<CardTypeFilter, string>; kinds: Record<MarketKind, string> };

const BASE_SET = /^Myths & Legends · /;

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
  gradeLabels: { grade: string; none: string };
}) {
  const l = labels.showcase;
  const fl = labels.app.filters;
  const mounted = useMounted();
  const f = useBoardFilters();
  const currency = useMarketCurrency(locale);
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [panel, setPanel] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState<{ min?: string; max?: string }>({});

  const set = (patch: Partial<BoardFilters>) => setBoardFilters({ ...f, ...patch });
  const active = activeFilterCount(f);
  // nel pannello non contano la ricerca e i tasti rapidi, che si vedono già
  const inPanel = active - [searchText(f.q) !== "", f.sale, f.legendary, f.move !== null].filter(Boolean).length;

  const used: PriceSourceId[] = useMemo(() => resolveSources(f.source, shopCount).used, [f.source, shopCount]);
  const withShop = used.includes("shop");
  const onSale = (it: MarketEntry) => entryPrice(it, used) !== null;
  const shown = useMemo(() => applyFilters(items, f, { usdPerEur, currency, locale, sources: used }), [items, f, usdPerEur, currency, locale, used]);

  // con un filtro i pezzi si vedono uno per uno; senza, i pezzi della stessa famiglia stanno in una pila
  const units = useMemo((): { key: string; items: MarketEntry[]; stack?: boolean }[] => {
    if (active > 0) return shown.map((it) => ({ key: it.slug, items: [it] }));
    const fam = new Map<string, MarketEntry[]>();
    for (const it of shown) {
      if (!fam.has(it.family)) fam.set(it.family, []);
      fam.get(it.family)!.push(it);
    }
    const out: { key: string; items: MarketEntry[]; stack?: boolean }[] = [];
    const seen = new Set<string>();
    for (const it of shown) {
      if (seen.has(it.family)) continue;
      seen.add(it.family);
      const members = fam.get(it.family)!;
      if (members.length > 1 && !open.has(it.family)) out.push({ key: `stack:${it.family}`, items: members, stack: true });
      else for (const m of members) out.push({ key: m.slug, items: [m] });
    }
    return out;
  }, [shown, active, open]);

  const day = (iso: string) =>
    new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...(mounted ? {} : { timeZone: "UTC" }) }).format(new Date(iso));
  const fmt = (n: number) => new Intl.NumberFormat(locale).format(n);
  const q = searchText(f.q);
  const cardHint = q && !shown.length ? cards.find((c) => searchText(c.name).includes(q)) : undefined;
  const sort = effectiveSort(f);
  const order = f.order ?? defaultOrder({ sort, move: f.move });
  const shopNote = f.source !== "steam" && shopCount === 0;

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
    const best = cheapest ? bestSource(cheapest, used) : null;
    // con "Entrambi" e un pezzo in vendita su tutti e due: due righe, la più bassa evidenziata
    const both = !stack && cheapest && withShop && used.includes("steam") && cheapest.price !== null && cheapest.shop ? cheapest : null;
    const listings = cheapest ? entryListings(cheapest, used) : 0;
    // in una pila le etichette dei pezzi solo se sono poche (i due Dracula sì, le 11 versioni di una skin no: c'è il numero)
    const stackTags = stack ? [...new Set(stack.flatMap((s) => s.tags))] : [];
    // la collezione base ce l'hanno quasi tutte: sul cartellino resta solo il livello ("Prestige I"), nella scheda c'è tutto
    const tags = (stack ? (stackTags.length <= 3 ? stackTags : []) : it.tags).map((x) => x.replace(BASE_SET, ""));
    const before = f.period === "24h" ? it.price24h : f.period === "7d" ? it.price7d : it.price30d;
    return (
      <div className="mkt-ticket">
        <div className="mkt-name">{it.title}</div>
        {tags.length || it.rarity ? (
          <div className="mkt-tags">
            {tags.map((t) => (
              <span key={t} className="mkt-tag">
                {t}
              </span>
            ))}
            {it.rarity ? <span className="mkt-tag is-rarity">{it.rarity}</span> : null}
          </div>
        ) : null}
        {cheapest ? (
          <>
            {both && both.shop ? (
              <div className="mkt-quotes">
                {(["steam", "shop"] as const).map((src) => (
                  <div key={src} className={`mkt-quote ${best === src ? "is-best" : ""}`}>
                    <span className="mkt-src">{src === "steam" ? labels.app.source.steam : labels.app.source.shopShort}</span>
                    <span className="mkt-quote-price">
                      {src === "steam" ? <MarketMoney cents={both.price} usdPerEur={usdPerEur} locale={locale} /> : <ShopMoney cents={both.shop!.price} currency={both.shop!.currency} usdPerEur={usdPerEur} locale={locale} />}
                    </span>
                    {best === src ? <span className="sr-only"> ({labels.app.source.lowest})</span> : null}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mkt-price">
                {best === "shop" && cheapest.shop ? (
                  <ShopMoney cents={cheapest.shop.price} currency={cheapest.shop.currency} usdPerEur={usdPerEur} locale={locale} />
                ) : (
                  <MarketMoney cents={cheapest.price} usdPerEur={usdPerEur} locale={locale} />
                )}
              </div>
            )}
            <div className="mkt-sub">
              <span className="mkt-live">
                <span className="mkt-dot" aria-hidden="true" />
                {withShop && !both && best === "shop" ? `${labels.app.source.shopShort} · ` : null}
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
            {!stack && it.sold7d ? <div className="mkt-sub">{fillMarket(soldLabel, { n: fmt(it.sold7d) })}</div> : null}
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
        <label className="mkt-search">
          <span className="sr-only">{l.search}</span>
          <input type="search" value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder={l.searchPlaceholder} aria-label={l.search} />
        </label>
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

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={l.chipsLabel}>
        {chip(f.sale, fl.sale, () => set({ sale: !f.sale }))}
        {facets.legendary > 0 && facets.legendary < items.length ? chip(f.legendary, fl.legendary, () => set({ legendary: !f.legendary })) : null}
        {chip(f.move === "up", `▲ ${fl.up}`, () => set({ move: f.move === "up" ? null : "up" }))}
        {chip(f.move === "down", `▼ ${fl.down}`, () => set({ move: f.move === "down" ? null : "down" }))}
      </div>

      {panel ? (
        <div id="mkt-filters" className="mkt-panel mt-3">
          <FacetSelect label={fl.card} any={fl.anyCard} value={f.card} options={facets.cards} onChange={(v) => set({ card: v })} />
          <FacetSelect label={fl.rarity} any={fl.anyRarity} value={f.rarity} options={opt(names.rarities, facets.rarities)} onChange={(v) => set({ rarity: v as CardRarity | null })} />
          <FacetSelect label={fl.type} any={fl.anyType} value={f.type} options={opt(names.types, facets.types)} onChange={(v) => set({ type: v as CardTypeFilter | null })} />
          <FacetSelect label={fl.saga} any={fl.anySaga} value={f.saga} options={facets.sagas} onChange={(v) => set({ saga: v })} />
          <FacetSelect label={fl.set} any={fl.anySet} value={f.set} options={facets.sets} onChange={(v) => set({ set: v })} />
          <FacetSelect label={fl.tier} any={fl.anyTier} value={f.tier} options={facets.tiers} onChange={(v) => set({ tier: v })} />
          <FacetSelect label={fl.kind} any={fl.anyKind} value={f.kind} options={opt(names.kinds, facets.kinds)} onChange={(v) => set({ kind: v as MarketKind | null })} />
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

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-pale">
        <span className="font-display font-extrabold">{shown.length === 1 ? fl.resultsOne : fillMarket(fl.results, { n: fmt(shown.length) })}</span>
        {active > 0 ? (
          <button
            type="button"
            className="link-mint"
            onClick={() => setBoardFilters({ ...f, q: "", card: null, legendary: false, rarity: null, type: null, saga: null, set: null, tier: null, kind: null, sale: false, min: null, max: null, cur: null, move: null })}
          >
            {fl.reset}
          </button>
        ) : null}
        {mounted ? (
          <button type="button" className="link-mint" onClick={copyLink} aria-live="polite">
            {copied ? fl.copied : fl.share}
          </button>
        ) : null}
      </div>

      {units.length === 0 ? (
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
      ) : (
        <div className={`mkt-grid mt-6 ${wide ? "is-wide" : ""}`}>
          {units.map((u) => {
            const lead = u.items[0];
            const lit = u.items.some(onSale);
            if (u.stack) {
              const family = lead.family;
              return (
                <div key={u.key} className="mkt-cell">
                  <button
                    type="button"
                    className={`mkt-case ${lit ? "is-on" : "is-off"}`}
                    aria-label={fillMarket(l.openStack, { name: lead.title, n: fmt(u.items.length) })}
                    onClick={() => setOpen((s) => new Set(s).add(family))}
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
                {withShop && lead.shop ? (
                  <a href={lead.shop.url} target="_blank" rel="noopener" className="mkt-shop-link">
                    {labels.app.source.shopLink} <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
                {alerts ? <AlertButton variant="link" alertsHref={alerts.href} slug={lead.slug} demo={alerts.demo} name={[lead.title, ...lead.tags].join(" · ")} label={alerts.label} aria={alerts.aria} /> : null}
              </div>
            );
          })}
        </div>
      )}

      {open.size > 0 && active === 0 ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {[...open].map((fam) => {
            const name = items.find((it) => it.family === fam)?.title ?? fam;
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
        <span className="pen-note is-quiet">{l.penNote}</span>
        <span className="text-sm text-pale-muted">{l.footText}</span>
      </div>
    </div>
  );
}
