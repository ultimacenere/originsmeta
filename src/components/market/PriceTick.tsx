import type { Tick } from "@/lib/market/market";
import "./market.css";

export type TickLabels = { up: string; down: string; same: string };

/**
 * Il segno accanto a un prezzo (13/12/2026, Pierluigi): ▲ verde se sale, ▼ rosso se scende, = grigio se è uguale al controllo
 * di prima. Il posto resta anche senza segno, così i prezzi stanno in colonna.
 */
export function PriceTick({ tick, labels }: { tick: Tick | null; labels: TickLabels }) {
  if (!tick) return <span className="mkt-tick" aria-hidden="true" />;
  return (
    <span className={`mkt-tick is-${tick}`} title={labels[tick]}>
      <span className="sr-only">{labels[tick]}</span>
      <span aria-hidden="true">{tick === "up" ? "▲" : tick === "down" ? "▼" : "="}</span>
    </span>
  );
}
