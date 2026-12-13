"use client";

import Link from "@/components/IntentLink";
import { usePathname } from "next/navigation";
import { PRICE_SOURCE_CHOICES, type PriceSourceChoice } from "@/lib/market/filters";
import type { MarketAppLabels } from "@/lib/marketAppLabels";
import { setBoardFilters, useBoardFilters } from "./boardQuery";
import { ViewSwitch } from "./view";
import "./market.css";

/**
 * La barra del Mercato (09/12/2026, fase 1, Pierluigi: il tracker resta su /<lingua>/market ma deve sembrare un'app a
 * sé): marchio, sezioni (Tabellone; In vendita e Vendite, dal 13/12/2026; I miei avvisi, dal 09/12/2026 con l'accesso a OriginsMeta, fase 3) e,
 * sul tabellone, il selettore delle fonti dei prezzi "Steam / OmniMeta Shop / Entrambi", scritto nell'indirizzo
 * (`source`). In alto a destra, dove c'è un elenco, Schede / Tabella (13/12/2026, view.tsx). Sotto l'header del sito, che resta con il footer e le pagine legali.
 */
export function MarketAppBar({ labels, board, demo, alerts, sales, listings }: { labels: Pick<MarketAppLabels, "app" | "source" | "view">; board: string; demo: string; alerts: string; sales: { href: string; label: string }; listings: { href: string; label: string } }) {
  const pathname = usePathname() ?? "";
  const filters = useBoardFilters();
  const inDemo = pathname === demo || pathname.startsWith(`${demo}/`);
  const home = inDemo ? demo : board;
  const onBoard = pathname === board || pathname === demo;
  const onAlerts = pathname === alerts;
  // la vetrina parte in schede, annunci e vendite in righe
  const start = onBoard ? "cards" : pathname === listings.href || pathname === sales.href ? "table" : null;
  // «In vendita» è a tutta larghezza (Offers.tsx): la barra segue gli stessi margini
  const wide = pathname === listings.href;
  const a = labels.app;
  const s = labels.source;
  const boardHref = filters.source !== "all" ? `${home}?source=${filters.source}` : home;
  const pick = (source: PriceSourceChoice) => setBoardFilters({ ...filters, source });
  return (
    <div className="mkt-appbar">
      <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 ${wide ? "2xl:px-10" : "mx-auto max-w-7xl"}`}>
        <Link href={home} className="mkt-brand" aria-label={`${a.brand} · ${a.tagline}`}>
          <span className="mkt-brand-mark" aria-hidden="true">
            ◆
          </span>
          <span>{a.brand}</span>
          {inDemo ? <span className="mkt-pill">{a.demo}</span> : null}
        </Link>
        {start ? <ViewSwitch start={start} page={pathname} labels={labels.view} className="ml-auto lg:order-last lg:ml-0" /> : null}
        <nav aria-label={a.nav} className={`flex flex-wrap items-center gap-1 max-lg:w-full ${onBoard ? "" : "lg:mr-auto"}`}>
          <Link href={boardHref} className={`mkt-tab ${onBoard ? "is-on" : ""}`} aria-current={onBoard ? "page" : undefined}>
            {a.board}
          </Link>
          {[listings, sales].map((x) => (
            <Link key={x.href} href={x.href} className={`mkt-tab ${pathname === x.href ? "is-on" : ""}`} aria-current={pathname === x.href ? "page" : undefined}>
              {x.label}
            </Link>
          ))}
          <Link href={alerts} prefetch={false} className={`mkt-tab ${onAlerts ? "is-on" : ""}`} aria-current={onAlerts ? "page" : undefined}>
            {a.alerts}
          </Link>
        </nav>
        {onBoard ? (
          <div role="group" aria-label={s.label} className="flex items-center gap-1.5 lg:ml-auto">
            <span className="kicker text-chalk-muted">{s.label}</span>
            {PRICE_SOURCE_CHOICES.map((c) => (
              <button key={c} type="button" onClick={() => pick(c)} aria-pressed={filters.source === c} className={`btn btn-choice px-3 py-1 text-xs ${filters.source === c ? "is-on" : ""}`}>
                {s[c]}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
