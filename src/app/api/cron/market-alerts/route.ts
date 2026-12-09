import { NextResponse } from "next/server";
import { supabaseEnabled } from "@/lib/supabase/env";
import { supabaseAnon } from "@/lib/supabase/public";
import { CRON_SECRET_MIN, cronAuthorized } from "@/lib/community/notifications";
import { alertFromRow, currentAlertPrice, evaluateAlert, pushMessage, type MarketAlert } from "@/lib/market/alerts";
import { loadPriceIndex, missingSchema } from "@/lib/market/alertsServer";
import { sendWebPush, vapidFromEnv } from "@/lib/market/webPush";
import { marketAlertLabels } from "@/lib/marketAlertLabels";
import { isLocale, siteUrl } from "@/lib/i18n";
import type { MarketSourceId } from "@/lib/market/market";

/**
 * Controllo degli avvisi di prezzo del Mercato (09/12/2026, fase 3). La chiama il cron di Vercel ogni 10 minuti
 * (vercel.json, `Authorization: Bearer <CRON_SECRET>`), dopo i giri del raccoglitore che scrivono i prezzi di Steam (lo
 * Shop si legge qui, cache di 5 minuti). Per ogni avviso attivo fuori dalla pausa (`market_alerts_due`): prezzo di adesso
 * sulla sua fonte, `evaluateAlert` (src/lib/market/alerts.ts) e, se scatta, `market_alert_fire` (avviso nella busta del
 * sito, nuovo riferimento); poi le notifiche push ai browser dell'utente (src/lib/market/webPush.ts) e la pulizia degli
 * indirizzi scaduti (`market_push_result`). Tutte le funzioni del database girano per anon e partono solo con il segreto
 * giusto (notify_key_ok, la stessa impronta di /api/cron/live).
 *
 * Senza CRON_SECRET risponde `skipped`, con il segreto sbagliato 401, prima della migrazione `skipped: "no_schema"`. Senza
 * le chiavi VAPID (VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT) gli avvisi arrivano solo nella busta (`push: "off"`).
 * Email (Resend) e push Android (FCM) arriveranno qui come altri canali, quando ci saranno gli account. Mai in cache.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const headers = { "cache-control": "private, no-store" };
type Fired = { alert: MarketAlert; price: number; baseline: number; user: string };

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  if (secret.length < CRON_SECRET_MIN) return NextResponse.json({ ok: false, skipped: "no_secret" }, { headers });
  if (!cronAuthorized(request.headers.get("authorization"), secret)) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  const db = supabaseEnabled ? supabaseAnon() : null;
  if (!db) return NextResponse.json({ ok: false, skipped: "no_community" }, { headers });

  const due = await db.rpc("market_alerts_due", { p_key: secret });
  if (due.error) {
    if (missingSchema(due.error)) return NextResponse.json({ ok: false, skipped: "no_schema" }, { headers });
    console.error("[cron/market-alerts] avvisi", due.error.code ?? "", due.error.message);
    return NextResponse.json({ ok: false, error: "db" }, { status: 502, headers });
  }
  const alerts = ((due.data ?? []) as unknown[]).map((r) => alertFromRow({ active: true, ...(r as object) })).filter((a): a is MarketAlert => a !== null);

  const games = [...new Set(alerts.map((a) => a.game))] as MarketSourceId[];
  const indexes = new Map<MarketSourceId, NonNullable<Awaited<ReturnType<typeof loadPriceIndex>>>>();
  for (const g of games) {
    try {
      const idx = await loadPriceIndex(g);
      if (idx) indexes.set(g, idx);
    } catch (error) {
      console.error("[cron/market-alerts] prezzi", g, error instanceof Error ? error.message : error);
    }
  }

  const now = Date.now();
  const fired: Fired[] = [];
  let rebased = 0;
  let failed = 0;
  for (const alert of alerts) {
    const idx = indexes.get(alert.game);
    if (!idx) continue;
    const decision = evaluateAlert(alert, currentAlertPrice(alert, idx.index), now);
    if (decision.action === "rebase") {
      const r = await db.rpc("market_alert_rebase", { p_key: secret, p_alert: alert.id, p_price: decision.price });
      if (r.error) failed += 1;
      else if (r.data) rebased += 1;
    } else if (decision.action === "fire") {
      const r = await db.rpc("market_alert_fire", { p_key: secret, p_alert: alert.id, p_price: decision.price, p_source: decision.source });
      if (r.error) {
        failed += 1;
        console.error("[cron/market-alerts] scatto", alert.id, r.error.message);
      } else if (r.data) fired.push({ alert, price: decision.price, baseline: Number(r.data.baseline), user: String(r.data.user) });
    }
  }

  const push = await sendPushes(db, secret, fired);
  return NextResponse.json({ ok: failed === 0, checked: alerts.length, fired: fired.length, rebased, failed, ...push }, { headers });
}

async function sendPushes(db: NonNullable<ReturnType<typeof supabaseAnon>>, secret: string, fired: Fired[]) {
  const vapid = vapidFromEnv();
  if (!vapid) return { push: "off" as const, pushed: 0, gone: 0 };
  if (!fired.length) return { push: "on" as const, pushed: 0, gone: 0 };
  const users = [...new Set(fired.map((f) => f.user))];
  const targets = await db.rpc("market_push_targets", { p_key: secret, p_users: users });
  if (targets.error) {
    console.error("[cron/market-alerts] indirizzi push", targets.error.message);
    return { push: "error" as const, pushed: 0, gone: 0 };
  }
  const byUser = new Map<string, { id: number; endpoint: string; p256dh: string; auth: string }[]>();
  for (const t of targets.data ?? []) {
    // solo Web Push per ora: i token FCM (kind 'fcm') arriveranno con l'account di Firebase
    if (t.kind !== "web" || !t.p256dh || !t.auth) continue;
    byUser.set(t.user_id, [...(byUser.get(t.user_id) ?? []), { id: t.id, endpoint: t.endpoint, p256dh: t.p256dh, auth: t.auth }]);
  }
  const jobs = fired.flatMap((f) => {
    const lang = isLocale(f.alert.lang) ? f.alert.lang : "en";
    const message = pushMessage(marketAlertLabels[lang].pushMsg, f.alert, { price: f.price, baseline: f.baseline }, siteUrl);
    return (byUser.get(f.user) ?? []).map((t) => ({ t, message, topic: `om-price-${f.alert.id}` }));
  });
  const ok = new Set<number>();
  const gone = new Set<number>();
  // a gruppi di 10, per non aprire troppe connessioni insieme
  for (let i = 0; i < jobs.length; i += 10) {
    const results = await Promise.all(jobs.slice(i, i + 10).map(async (j) => ({ id: j.t.id, r: await sendWebPush(j.t, j.message, vapid, { topic: j.topic, ttl: 86_400 }) })));
    for (const { id, r } of results) {
      if (r.ok) ok.add(id);
      else if (r.gone) gone.add(id);
    }
  }
  if (ok.size || gone.size) {
    const r = await db.rpc("market_push_result", { p_key: secret, p_ok: [...ok], p_gone: [...gone] });
    if (r.error) console.error("[cron/market-alerts] esito push", r.error.message);
  }
  return { push: "on" as const, pushed: ok.size, gone: gone.size };
}
