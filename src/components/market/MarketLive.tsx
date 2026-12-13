"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { liveDelay } from "@/lib/market/live";

/**
 * I prezzi che si aggiornano da soli (13/12/2026, Pierluigi: "fai aggiornare i prezzi da soli senza ricaricare"): a scheda
 * visibile chiede ogni minuto a /api/market/status l'ora dell'ultima lettura di Steam (pochi byte, dalla CDN) e, solo
 * quando è più nuova di quella della pagina, rilegge i dati della pagina senza ricaricarla: filtri, ricerca e posizione
 * restano dove sono. La pagina è ISR e la prima risposta può essere ancora quella vecchia: allora riprova presto, poche
 * volte (`liveDelay`). Tornando sulla scheda controlla subito.
 */
export function MarketLive({ readAt, demo }: { readAt: string | null; demo: string }) {
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const off = !readAt || pathname === demo || pathname.startsWith(`${demo}/`);
  /** tentativi già fatti con la stessa lettura sulla pagina */
  const tries = useRef(0);
  useEffect(() => {
    if (off) return;
    const shown = Date.parse(readAt);
    tries.current = 0;
    let timer = 0;
    let alive = true;
    const plan = () => {
      window.clearTimeout(timer);
      if (alive) timer = window.setTimeout(check, liveDelay(tries.current));
    };
    async function check() {
      if (document.visibilityState === "hidden") return; // riparte da visibilitychange
      try {
        const res = await fetch("/api/market/status");
        const latest = res.ok ? Date.parse(((await res.json()) as { updatedAt?: string }).updatedAt ?? "") : NaN;
        if (!alive) return;
        if (latest > shown) {
          tries.current += 1;
          router.refresh();
        }
      } catch {
        /* senza rete si riprova al prossimo giro */
      }
      plan();
    }
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        window.clearTimeout(timer);
        void check();
      }
    };
    plan();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [off, readAt, router]);
  return null;
}
