import type { ReactNode } from "react";

/**
 * Passi numerati dell'area account (29/11/2026): "Per cominciare" di /account e i passi di /account/tracker e
 * /account/twitch. Numero, frase e, quando c'è, il tasto del passo accanto (sotto, sul telefono): l'istruzione e la cosa
 * da premere stanno nello stesso punto. `wide` = un contenuto a tutta riga sotto il passo (il riquadro del codice).
 */
export type AccountStep = { text: ReactNode; action?: ReactNode; wide?: ReactNode };

export function AccountSteps({ steps, start = 1, className = "" }: { steps: AccountStep[]; start?: number; className?: string }) {
  return (
    <ol className={`acc-steps ${className}`} start={start}>
      {steps.map((s, i) => (
        <li key={i} className={`acc-step${s.action ? " has-action" : ""}`}>
          <span className="acc-step-num" aria-hidden="true">
            {start + i}
          </span>
          <div className="acc-step-text">{s.text}</div>
          {s.action ? <div className="acc-step-action">{s.action}</div> : null}
          {s.wide ? <div className="acc-step-wide">{s.wide}</div> : null}
        </li>
      ))}
    </ol>
  );
}
