"use client";

import { useState, type ReactNode } from "react";

/**
 * Elenco delle guide con i filtri per categoria (27/12/2026, feedback di King_Timotheus: "The filter tabs do not work,
 * they only show the quantities"). Prima le categorie erano solo etichette col conteggio, ma sembravano pulsanti.
 * Le schede arrivano già pronte dal server e restano tutte nell'HTML (Google e gli assistenti leggono quello): il filtro
 * nasconde solo quelle delle altre categorie. Una scelta per volta; di nuovo sulla stessa per tornare a tutte.
 */
export function GuideFilter({
  label,
  allLabel,
  categories,
  items,
}: {
  label: string;
  allLabel: string;
  categories: { id: string; label: string; count: number }[];
  items: { key: string; category: string; card: ReactNode }[];
}) {
  const [active, setActive] = useState<string>("all");
  const options = [{ id: "all", label: allLabel, count: items.length }, ...categories];

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((c) => {
          const on = active === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              disabled={c.count === 0}
              onClick={() => setActive(on ? "all" : c.id)}
              className={`min-h-9 rounded-full border-2 px-3 text-sm font-bold ${
                on
                  ? "border-mint bg-mint text-ink"
                  : c.count
                    ? "border-felt-line bg-felt-deep text-chalk hover:border-mint"
                    : "cursor-not-allowed border-felt-line text-chalk-muted"
              }`}
            >
              {c.label} <span className="font-mono text-xs font-normal">({c.count})</span>
            </button>
          );
        })}
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((g) => (
          <li key={g.key} className="min-w-0" hidden={active !== "all" && g.category !== active}>
            {g.card}
          </li>
        ))}
      </ul>
    </>
  );
}
