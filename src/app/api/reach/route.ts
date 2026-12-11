/**
 * Nitro risponde? (11/12/2026) La chiede il browser prima di mostrare la finestra dell'ad blocker (src/lib/ads/adblock.ts):
 * se Nitro è giù, o la rete del visitatore non arriva nemmeno qui, la finestra non compare. Il percorso non nomina gli
 * annunci, altrimenti gli ad blocker bloccherebbero anche questa. Una lettura al minuto per tutti.
 */
export async function GET() {
  let ok = false;
  try {
    const r = await fetch("https://s.nitropay.com/1.gif?x=1&adslot=", { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    ok = r.ok;
  } catch {
    ok = false;
  }
  return Response.json({ ok }, { headers: { "Cache-Control": "no-store" } });
}
