"use client";

import { useState, useTransition } from "react";
import { saveTrackerPublic, type TrackerPublicState } from "@/lib/community/trackerPublicActions";
import type { MyStatsLabels } from "@/lib/myStatsLabels";

/**
 * La casella "Mostra i miei numeri del Tracker sulla mia pagina pubblica" di /account/stats (29/11/2026). L'azione parte
 * da onSubmit e non da `<form action>`: con `action` React 19 riporta il modulo ai valori iniziali dopo un salvataggio
 * riuscito e la casella appena spuntata tornava vuota (visto nella prova del 29/11, con la frase "si vedono" sopra).
 * Messaggio in `role="status"`; la frase in cima ("li vedi solo tu" / "si vedono") segue il valore salvato.
 */
export function TrackerPublicToggle({ initial, labels }: { initial: boolean; labels: MyStatsLabels["flex"] }) {
  const [checked, setChecked] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [state, setState] = useState<TrackerPublicState>({});
  const [pending, startTransition] = useTransition();
  const message = pending ? labels.saving : dirty ? "" : state.error ? labels.errors[state.error] : state.ok ? (state.value ? labels.savedOn : labels.savedOff) : "";

  return (
    <form
      className="mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(async () => {
          const res = await saveTrackerPublic({}, fd);
          if (typeof res.value === "boolean") {
            setChecked(res.value);
            setSaved(res.value);
          }
          setDirty(false);
          setState(res);
        });
      }}
    >
      <p className={`acc-status${saved ? " is-on" : ""}`}>{saved ? labels.on : labels.off}</p>
      <label className="mt-4 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name="show_tracker"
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
        <button type="submit" disabled={pending} className="btn btn-primary text-xs disabled:opacity-60">
          {labels.save}
        </button>
        <p role="status" className={`text-sm ${state.error && !dirty && !pending ? "text-bad" : "text-pale-muted"}`}>
          {message}
        </p>
      </div>
    </form>
  );
}
