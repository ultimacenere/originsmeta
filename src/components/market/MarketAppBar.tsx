"use client";

import Link from "@/components/IntentLink";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PRICE_SOURCE_CHOICES, type PriceSourceChoice } from "@/lib/market/filters";
import type { MarketAppLabels } from "@/lib/marketAppLabels";
import { setBoardFilters, useBoardFilters } from "./boardQuery";
import "./market.css";

/**
 * La barra del Mercato (09/12/2026, fase 1, Pierluigi: il tracker resta su /<lingua>/market ma deve sembrare un'app a
 * sé): marchio, sezioni (Tabellone; I miei avvisi "in arrivo", che arriveranno con l'accesso a OriginsMeta in fase 3) e,
 * sul tabellone, il selettore delle fonti dei prezzi "Steam / OmniMeta Shop / Entrambi", scritto nell'indirizzo
 * (`source`). Sotto l'header del sito, che resta con il footer e le pagine legali.
 */
export function MarketAppBar({ labels, board, demo }: { labels: Pick<MarketAppLabels, "app" | "source">; board: string; demo: string }) {
  const pathname = usePathname() ?? "";
  const filters = useBoardFilters();
  const [alertsOpen, setAlertsOpen] = useState(false);
  const inDemo = pathname === demo || pathname.startsWith(`${demo}/`);
  const home = inDemo ? demo : board;
  const onBoard = pathname === board || pathname === demo;
  const a = labels.app;
  const s = labels.source;
  const boardHref = filters.source !== "all" ? `${home}?source=${filters.source}` : home;
  const pick = (source: PriceSourceChoice) => setBoardFilters({ ...filters, source });
  return (
    <div className="mkt-appbar">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
        <Link href={home} className="mkt-brand" aria-label={`${a.brand} · ${a.tagline}`}>
          <span className="mkt-brand-mark" aria-hidden="true">
            ◆
          </span>
          <span>{a.brand}</span>
          {inDemo ? <span className="mkt-pill">{a.demo}</span> : null}
        </Link>
        <nav aria-label={a.nav} className="flex items-center gap-1">
          <Link href={boardHref} className={`mkt-tab ${onBoard ? "is-on" : ""}`} aria-current={onBoard ? "page" : undefined}>
            {a.board}
          </Link>
          <button type="button" className="mkt-tab" aria-expanded={alertsOpen} aria-controls="mkt-alerts-note" onClick={() => setAlertsOpen((o) => !o)}>
            {a.alerts} <span className="mkt-pill">{a.soon}</span>
          </button>
        </nav>
        {onBoard ? (
          <div role="group" aria-label={s.label} className="flex items-center gap-1.5 sm:ml-auto">
            <span className="kicker text-chalk-muted">{s.label}</span>
            {PRICE_SOURCE_CHOICES.map((c) => (
              <button key={c} type="button" onClick={() => pick(c)} aria-pressed={filters.source === c} className={`btn btn-choice px-3 py-1 text-xs ${filters.source === c ? "is-on" : ""}`}>
                {s[c]}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      {alertsOpen ? (
        <p id="mkt-alerts-note" className="mx-auto max-w-7xl px-4 pb-3 text-sm text-pale sm:px-6">
          {a.alertsText}
        </p>
      ) : null}
    </div>
  );
}
