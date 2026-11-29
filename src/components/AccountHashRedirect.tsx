"use client";

import { useEffect } from "react";

/**
 * I vecchi link alle sezioni che hanno cambiato pagina portano alla pagina nuova: l'ancora non arriva al server, quindi il
 * rimando lo fa il browser. `moves` = ancora di prima → indirizzo nuovo, con la sua ancora. Le mappe stanno in
 * src/lib/accountPages.ts (le controlla accountPages.test.ts): /account#avatar, #showcase… dal 01/10/2026 in
 * /account/profile; dal 29/11/2026 /account#stats e #comic-stats in /account/stats, #stream-tools in /account/twitch,
 * #tracker in /account/tracker, e /account/tracker#twitch e #stats nelle pagine nuove.
 */
export function AccountHashRedirect({ moves }: { moves: Record<string, string> }) {
  useEffect(() => {
    const to = moves[window.location.hash];
    if (to) window.location.replace(to);
  }, [moves]);
  return null;
}
