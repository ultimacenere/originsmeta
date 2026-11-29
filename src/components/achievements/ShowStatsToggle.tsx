"use client";

import { useState, useTransition } from "react";
import { saveShowStats, type ShowStatsState } from "@/lib/community/achievementActions";
import type { AchievementLabels } from "@/lib/achievementLabels";

/**
 * La casella "Mostra i numeri sulla vetrina del profilo" di /account/profile (pacchetto TRAGUARDI, 27/09/2026). Il messaggio
 * dopo il salvataggio sta in una regione `role="status"`. Dal 29/11/2026 l'azione parte da onSubmit e non da
 * `<form action>`: con `action` React 19 riportava il modulo ai valori iniziali dopo un salvataggio riuscito, e la
 * casella appena spuntata tornava vuota accanto a "Salvato: i numeri si vedono" (la casella controllata non bastava:
 * lo stato era già quello giusto e React non ridisegnava).
 */
export function ShowStatsToggle({ initial, labels }: { initial: boolean; labels: AchievementLabels["account"] }) {
  const [checked, setChecked] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [state, setState] = useState<ShowStatsState>({});
  const [pending, startTransition] = useTransition();
  const message = pending ? labels.saving : dirty ? "" : state.error ? labels.errors[state.error] : state.ok ? (state.value ? labels.savedOn : labels.savedOff) : "";

  return (
    <form
      className="card-night mt-4 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(async () => {
          const res = await saveShowStats({}, fd);
          if (typeof res.value === "boolean") setChecked(res.value);
          setDirty(false);
          setState(res);
        });
      }}
    >
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name="show_stats"
          checked={checked}
          onChange={(e) => {
            setChecked(e.target.checked);
            setDirty(true);
          }}
          className="mt-0.5 h-5 w-5 shrink-0 accent-mint"
        />
        <span className="font-semibold text-pale">{labels.checkbox}</span>
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="btn btn-ink text-xs disabled:opacity-60">
          {labels.save}
        </button>
        <p role="status" className={`text-sm ${state.error && !dirty && !pending ? "text-bad" : "text-pale-muted"}`}>
          {message}
        </p>
      </div>
    </form>
  );
}
