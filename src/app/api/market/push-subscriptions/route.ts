import { NextResponse, type NextRequest } from "next/server";
import { ALERTS_API_VERSION, isPushEndpoint, parsePushSubscription } from "@/lib/market/alerts";
import { alertsAuth, jsonBody, jsonError, missingSchema, privateHeaders, unavailable } from "@/lib/market/alertsServer";
import { vapidFromEnv } from "@/lib/market/webPush";

/**
 * Notifiche push degli avvisi di prezzo (09/12/2026, fase 3).
 * - GET: se le push del browser sono attive e la chiave pubblica VAPID (`applicationServerKey` di
 *   `PushManager.subscribe`); pubblica, senza accesso. FCM (app Android) è `enabled: false` finché non c'è l'account di
 *   Firebase.
 * - POST: registra l'iscrizione del browser di chi ha fatto l'accesso (`PushSubscription.toJSON()`), RPC
 *   market_push_subscribe.
 * - DELETE: la toglie (`{ endpoint }`).
 * Stessa autenticazione di /api/market/alerts (sessione del sito o Bearer); documentazione in docs/market-api.md.
 */
export const dynamic = "force-dynamic";

export function GET() {
  const vapid = vapidFromEnv();
  return NextResponse.json(
    { version: ALERTS_API_VERSION, webPush: { enabled: vapid !== null, publicKey: vapid?.publicKey ?? null }, fcm: { enabled: false } },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}

export async function POST(request: NextRequest) {
  const auth = await alertsAuth(request);
  if (!auth.ok) return auth.response;
  if (!vapidFromEnv()) return jsonError(503, "push_off", "Browser notifications are not active on the site yet.");
  const parsed = parsePushSubscription(await jsonBody(request));
  if (!parsed.ok) return jsonError(400, parsed.error, `Invalid field: ${parsed.error}.`);
  const s = parsed.value;
  const res = await auth.db.rpc("market_push_subscribe", { p_kind: s.kind, p_endpoint: s.endpoint, p_p256dh: s.p256dh, p_auth: s.auth, p_user_agent: s.userAgent });
  if (res.error) {
    if (missingSchema(res.error)) return unavailable();
    if ((res.error.message ?? "").includes("invalid")) return jsonError(400, "invalid", "Invalid push subscription.");
    console.error("[api/market/push-subscriptions]", res.error.code ?? "", res.error.message);
    return jsonError(502, "db", "The subscription could not be saved, try again shortly.");
  }
  return NextResponse.json({ version: ALERTS_API_VERSION, id: res.data }, { status: 201, headers: privateHeaders });
}

export async function DELETE(request: NextRequest) {
  const auth = await alertsAuth(request);
  if (!auth.ok) return auth.response;
  const body = await jsonBody(request);
  const endpoint = body && typeof body === "object" ? (body as { endpoint?: unknown }).endpoint : null;
  if (!isPushEndpoint(endpoint)) return jsonError(400, "endpoint", "Invalid field: endpoint.");
  const res = await auth.db.from("push_subscriptions").delete().eq("endpoint", endpoint).select("id");
  if (res.error) {
    if (missingSchema(res.error)) return unavailable();
    console.error("[api/market/push-subscriptions] elimina", res.error.code ?? "", res.error.message);
    return jsonError(502, "db", "The subscription could not be deleted, try again shortly.");
  }
  return NextResponse.json({ version: ALERTS_API_VERSION, deleted: res.data?.length ?? 0 }, { headers: privateHeaders });
}
