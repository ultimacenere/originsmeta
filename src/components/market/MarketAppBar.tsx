"use client";

import Link from "@/components/IntentLink";
import { usePathname } from "next/navigation";
import type { MarketAppLabels } from "@/lib/marketAppLabels";
import { useBoardFilters } from "./boardQuery";
import "./market.css";

/**
 * La barra del Mercato (09/12/2026, fase 1, Pierluigi: il tracker resta su /<lingua>/market ma deve sembrare un'app a
 * sé): marchio, sezioni (Panoramica per prima, dal 14/12/2026, Pierluigi; Tabellone; In vendita e Vendite, dal 13/12/2026; I miei avvisi, dal 09/12/2026 con l'accesso a OriginsMeta, fase 3).
 * Il selettore delle fonti dei prezzi sta dal 16/12/2026 accanto alla ricerca del tabellone (Showcase.tsx): qui, piccolo a destra, non si notava. Schede / Tabella sta accanto alla ricerca di ogni elenco (view.tsx). Sotto l'header del sito, che resta con il footer e le pagine legali.
 */
export function MarketAppBar({ labels, board, demo, alerts, sales, listings, overview }: { labels: Pick<MarketAppLabels, "app">; board: string; demo: string; alerts: string; sales: { href: string; label: string }; listings: { href: string; label: string }; overview: { href: string; label: string } }) {
  const pathname = usePathname() ?? "";
  const filters = useBoardFilters();
  const inDemo = pathname === demo || pathname.startsWith(`${demo}/`);
  const home = inDemo ? demo : board;
  const onBoard = pathname === board || pathname === demo;
  const onAlerts = pathname === alerts;
  const a = labels.app;
  const boardHref = filters.source !== "all" ? `${home}?source=${filters.source}` : home;
  const tab = (x: { href: string; label: string }) => (
    <Link key={x.href} href={x.href} className={`mkt-tab ${pathname === x.href ? "is-on" : ""}`} aria-current={pathname === x.href ? "page" : undefined}>
      {x.label}
    </Link>
  );
  return (
    <div className="mkt-appbar">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 2xl:px-10">
        <Link href={home} className="mkt-brand" aria-label={`${a.brand} · ${a.tagline}`}>
          <span className="mkt-brand-mark" aria-hidden="true">
            ◆
          </span>
          <span>{a.brand}</span>
          {inDemo ? <span className="mkt-pill">{a.demo}</span> : null}
        </Link>
        <nav aria-label={a.nav} className="flex flex-wrap items-center gap-1 max-lg:w-full lg:mr-auto">
          {tab(overview)}
          <Link href={boardHref} className={`mkt-tab ${onBoard ? "is-on" : ""}`} aria-current={onBoard ? "page" : undefined}>
            {a.board}
          </Link>
          {[listings, sales].map(tab)}
          <Link href={alerts} prefetch={false} className={`mkt-tab ${onAlerts ? "is-on" : ""}`} aria-current={onAlerts ? "page" : undefined}>
            {a.alerts}
          </Link>
        </nav>
      </div>
    </div>
  );
}
