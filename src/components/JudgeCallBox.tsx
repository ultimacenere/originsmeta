"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { callJudge, closeJudgeCall } from "@/lib/tournament/actions";
import { JUDGE_NOTE_MAX, judgeCallWait, type JudgeCall, type JudgeCallLabels } from "@/lib/tournament/judgeCall";
import { fill } from "@/lib/tournament/types";
import { useMounted } from "@/lib/useMounted";
import { useNow } from "@/lib/useNow";

type Props = {
  matchId: string;
  /** "player" per i due giocatori (chiamano), "staff" per organizzatore, arbitri e admin (chiudono) */
  mode: "player" | "staff";
  initial: JudgeCall | null;
  /** si chiama adesso: torneo in corso e due giocatori */
  open: boolean;
  callerName: string | null;
  labels: JudgeCallLabels;
  errors: Record<string, string>;
};

/**
 * Tasto «Chiama un arbitro» della stanza della partita (28/11/2026, Harvest Bowl). Una chiamata aperta per partita, che
 * si ripete dopo JUDGE_CALL_REPEAT_MINUTES; lo staff la vede in cima a «Da sistemare» e qui la segna come gestita.
 */
export function JudgeCallBox({ matchId, mode, initial, open, callerName, labels: l, errors }: Props) {
  const router = useRouter();
  const mounted = useMounted();
  const [call, setCall] = useState<JudgeCall | null>(initial);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const openCall = call && !call.handledAt ? call : null;
  const now = useNow(1000, Boolean(openCall));
  const wait = now === null ? 0 : judgeCallWait(call, now);
  const time = (iso: string) => (mounted ? new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(new Date(iso)) : "");

  if (mode === "staff" && !call) return null;
  if (mode === "player" && !open && !call) return null;

  const doCall = () =>
    start(async () => {
      setError(null);
      const r = await callJudge(matchId, note);
      if (r.error) {
        setError(r.error === "judge_call_recent" ? l.recent : (errors[r.error] ?? errors.db ?? r.error));
        return;
      }
      setCall({ calledAt: r.at ?? new Date().toISOString(), note: note.trim() || null, handledAt: null, caller: null });
      setNote("");
    });

  const doClose = () =>
    start(async () => {
      setError(null);
      const r = await closeJudgeCall(matchId);
      if (r.error) {
        setError(errors[r.error] ?? errors.db ?? r.error);
        return;
      }
      setCall((c) => (c ? { ...c, handledAt: new Date().toISOString() } : c));
      router.refresh();
    });

  const tone = openCall ? "border-bad" : "";
  return (
    <section className={`card-night p-4 ${tone}`} aria-live="polite">
      {mode === "staff" ? (
        openCall ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-semibold text-bad">
              {fill(l.staffOpen, { time: time(openCall.calledAt) })}
              {callerName ? <span className="font-normal text-pale-muted"> · {fill(l.by, { name: callerName })}</span> : null}
            </p>
            {openCall.note ? <p className="w-full text-sm text-pale [overflow-wrap:anywhere]">{openCall.note}</p> : null}
            <button type="button" disabled={pending} onClick={doClose} className="btn btn-primary text-xs">
              {l.close}
            </button>
          </div>
        ) : (
          <p className="text-sm text-pale-muted">{l.staffNone}</p>
        )
      ) : (
        <div className="grid gap-2">
          <p className="font-semibold text-pale">{l.title}</p>
          {call ? (
            <p className={`text-sm ${openCall ? "font-semibold text-bad" : "text-good"}`}>
              {openCall ? fill(l.called, { time: time(openCall.calledAt) }) : fill(l.handled, { time: time(call.calledAt) })}
              {openCall?.note ? <span className="block font-normal text-pale-muted [overflow-wrap:anywhere]">{openCall.note}</span> : null}
            </p>
          ) : (
            <p className="text-xs text-pale-muted">{l.hint}</p>
          )}
          {open ? (
            <div className="flex flex-wrap items-end gap-2">
              <label className="min-w-0 flex-1 text-sm">
                <span className="text-xs text-pale-muted">{l.noteLabel}</span>
                <input
                  type="text"
                  value={note}
                  maxLength={JUDGE_NOTE_MAX}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={l.notePlaceholder}
                  className="mt-1 w-full rounded-lg border border-sky bg-night px-3 py-2 text-pale"
                />
              </label>
              <button type="button" disabled={pending || wait > 0} onClick={doCall} className="btn btn-gold text-sm">
                {openCall ? l.again : l.button}
              </button>
            </div>
          ) : null}
          {open && wait > 0 ? <p className="text-xs text-pale-muted">{fill(l.waitAgain, { n: Math.ceil(wait / 60_000) })}</p> : null}
        </div>
      )}
      {error ? <p className="mt-2 text-sm text-bad">{error}</p> : null}
    </section>
  );
}
