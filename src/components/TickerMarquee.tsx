"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/components/IntentLink";
import { useLiveUsers } from "@/lib/liveClient";
import { liveOrder } from "@/lib/twitchLive";
import { fillCreator, type LiveStripLabels } from "@/lib/creatorLabels";
import { calendarCube } from "@/lib/calendarDay";
import { Marquee } from "./Marquee";

/** La voce "Ora live" (28/09/2026): indirizzo della pagina /live nella lingua e le sue etichette. */
export type TickerLive = LiveStripLabels & { href: string };

export type TickerItem = {
  key: string;
  href: string;
  /** data ISO (aaaa-mm-gg) per ordinare eventi ufficiali e tornei della community */
  date: string;
  day: string | number;
  month: string;
  title: string;
  where: string;
  isNext: boolean;
  /**
   * Solo i tornei della community (/api/calendar, 24/11/2026): l'orario vero, con il fuso. La rotta è uguale per tutti e
   * scrive il giorno in UTC; il browser lo rifà nel fuso di chi guarda (`inLocalDay`).
   */
  startsAt?: string;
};

/** Data, numero e mese del cubetto di un torneo nel fuso di chi guarda; se l'orario non si legge resta quello della rotta. */
function inLocalDay(it: TickerItem, locale: string): TickerItem {
  const cube = it.startsAt ? calendarCube(it.startsAt, locale) : null;
  return cube ? { ...it, ...cube } : it;
}

type Props = {
  items: TickerItem[];
  /** la voce da mostrare quando non c'è niente in calendario, né eventi ufficiali né tornei (01/11/2026) */
  empty?: TickerItem;
  ariaLabel: string;
  nextLabel: string;
  prevLabel: string;
  nextBtnLabel: string;
  /** velocità in pixel al secondo */
  speed?: number;
  /** JSON con i tornei della community per lingua (/api/calendar): caricato nel browser, così il layout resta statico */
  extraUrl?: string;
  locale?: string;
  /** "Ora live" accanto al logo del gioco (28/09/2026): compare solo quando almeno un creator è in diretta */
  live?: TickerLive;
};

/**
 * "Ora live" (28/09/2026, idea di Davdas ripresa da Pierluigi: "nel calendario, di fianco al logo di Origins, prima che
 * parta il giro di date"): subito dopo il blocco col logo, un cubetto magenta con quanti creator sono in diretta su
 * Origins TCG e il link alla pagina /live. Lo stato arriva nel browser da /api/live (`useLiveUsers`, stessa promessa
 * del badge LIVE, riletta ogni cinque minuti a scheda visibile dal 14/11/2026): il layout resta statico. Nessuno in diretta, nessuna voce.
 * Le due copie del nastro la mostrano insieme (stessa promessa), la seconda nascosta ai lettori di schermo come le date.
 */
function LiveChip({ live, hidden }: { live: TickerLive; hidden: boolean }) {
  // ogni 5 minuti a scheda visibile (dal 14/11/2026, piano costi: prima 2; la striscia è su ogni pagina)
  const state = useLiveUsers(300_000);
  const names = state ? liveOrder(state.users) : [];
  if (!names.length) return null;
  const line = names.length === 1 ? fillCreator(live.one, { name: names[0] }) : fillCreator(live.many, { n: names.length });
  return (
    <Link
      href={live.href}
      prefetch={false}
      aria-hidden={hidden ? true : undefined}
      tabIndex={hidden ? -1 : undefined}
      data-om-event="live_now_open"
      data-om-placement="calendar"
      className="flex shrink-0 items-center gap-3 rounded-xl px-2 py-1 hover:bg-felt-soft"
    >
      <span className="date-cube is-live">
        <span className="text-lg">{names.length}</span>
        <small>live</small>
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-2 font-display text-sm font-bold text-crimson-soft">
          <span className="live-dot" aria-hidden="true" />
          {live.title}
        </span>
        <span className="block text-xs text-chalk-muted">{line}</span>
      </span>
    </Link>
  );
}

/** Unisce eventi ufficiali e tornei, in ordine di data; il primo è "il prossimo" (evidenziato in giallo). */
function merge(base: TickerItem[], extra: TickerItem[]): TickerItem[] {
  const seen = new Set(base.map((i) => i.key));
  const all = [...base, ...extra.filter((i) => !seen.has(i.key))].sort((a, b) => a.date.localeCompare(b.date));
  return all.map((it, i) => ({ ...it, isNext: i === 0 }));
}

/**
 * Striscia del calendario: eventi ufficiali e tornei della community sul nastro di Marquee.tsx. Tra la fine e l'inizio
 * del ciclo c'è un blocco con il logo del gioco.
 */
export function TickerMarquee({ items: base, empty, ariaLabel, nextLabel, prevLabel, nextBtnLabel, speed, extraUrl, locale, live }: Props) {
  const [extra, setExtra] = useState<TickerItem[]>([]);
  const items = useMemo(() => {
    const merged = extra.length ? merge(base, extra) : base;
    return merged.length || !empty ? merged : [empty];
  }, [base, extra, empty]);

  /* tornei della community: arrivano dopo il primo render, dal JSON in cache (nessuna lettura di Supabase nel layout) */
  useEffect(() => {
    if (!extraUrl || !locale) return;
    let alive = true;
    fetch(extraUrl)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Record<string, TickerItem[]> | null) => {
        const list = data?.[locale];
        if (alive && Array.isArray(list) && list.length) setExtra(list.map((it) => inLocalDay(it, locale)));
      })
      .catch(() => {
        /* la striscia resta con i soli eventi ufficiali */
      });
    return () => {
      alive = false;
    };
  }, [extraUrl, locale]);

  return (
    <Marquee
      ariaLabel={ariaLabel}
      prevLabel={prevLabel}
      nextLabel={nextBtnLabel}
      speed={speed}
      watch={items}
      list={(key, hidden) =>
        items.map((it) => (
          <Link
            key={`${it.key}-${key}`}
            href={it.href}
            aria-hidden={hidden ? true : undefined}
            tabIndex={hidden ? -1 : undefined}
            className="flex shrink-0 items-center gap-3 rounded-xl px-2 py-1 hover:bg-felt-soft"
          >
            <span className={`date-cube ${it.isNext ? "is-next" : ""}`}>
              <span className="text-lg">{it.day}</span>
              {it.month ? <small>{it.month}</small> : null}
            </span>
            <span className="min-w-0">
              <span className={`block font-display text-sm font-bold ${it.isNext ? "text-gold" : "text-sky"}`}>{it.title}</span>
              <span className="block text-xs text-chalk-muted">
                {it.isNext ? `${nextLabel} · ` : ""}
                {it.where}
              </span>
            </span>
          </Link>
        ))
      }
      tail={(hidden) => (
        <>
          <span className="ticker-spacer" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/origins-tcg-logo.webp" alt="" loading="lazy" />
            Origins TCG
          </span>
          {live ? <LiveChip live={live} hidden={hidden} /> : null}
        </>
      )}
    />
  );
}
