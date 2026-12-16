import { NextResponse, type NextRequest } from "next/server";
import { ALERTS_API_VERSION, ALERT_COLUMNS, alertFromRow, apiAlert, currentAlertPrice, parseAlertPatch, patchClearsBaseline, patchNeedsRebase, type AlertPrice } from "@/lib/market/alerts";
import { alertsAuth, jsonBody, jsonError, loadPriceIndex, missingSchema, privateHeaders, unavailable } from "@/lib/market/alertsServer";
import type { MarketAlertUpdate } from "@/lib/supabase/database";

/**
 * Un avviso di prezzo di chi chiama (09/12/2026, fase 3): PATCH cambia fonte, tipo e soglia, verso, valuta, pausa fra
 * due scatti, lingua o lo mette in pausa (`active`); con `rebase: true`, o cambiando fonte o valuta, il riferimento
 * riparte dal prezzo di adesso. DELETE lo cancella. Stessa autenticazione di /api/market/alerts; le policy RLS fanno
 * trovare solo i propri avvisi (quello di un altro è un 404).
 */
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

function alertId(raw: string): number | null {
  return /^\d{1,15}$/.test(raw) ? Number(raw) : null;
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const id = alertId((await params).id);
  if (id === null) return jsonError(404, "not_found", "No alert with this id.");
  const auth = await alertsAuth(request);
  if (!auth.ok) return auth.response;
  const body = await jsonBody(request);
  if (body === null) return jsonError(400, "invalid_body", "Send a JSON body (Content-Type: application/json).");

  const found = await auth.db.from("market_alerts").select(ALERT_COLUMNS).eq("id", id).maybeSingle();
  if (found.error) {
    if (missingSchema(found.error)) return unavailable();
    return jsonError(502, "db", "The alert could not be read, try again shortly.");
  }
  const alert = alertFromRow(found.data);
  if (!alert) return jsonError(404, "not_found", "No alert with this id.");
  const parsed = parseAlertPatch(body, alert);
  if (!parsed.ok) return jsonError(400, parsed.error, `Invalid field: ${parsed.error}.`);
  const patch = parsed.value;

  const update: MarketAlertUpdate = {};
  if (patch.source !== undefined) update.source = patch.source;
  if (patch.kind !== undefined) update.kind = patch.kind;
  if (patch.threshold !== undefined) update.threshold = patch.threshold;
  if (patch.direction !== undefined) update.direction = patch.direction;
  if (patch.currency !== undefined) update.currency = patch.currency;
  if (patch.cooldownMinutes !== undefined) update.cooldown_minutes = patch.cooldownMinutes;
  if (patch.active !== undefined) update.active = patch.active;
  if (patch.lang !== undefined) update.lang = patch.lang;

  let now: AlertPrice | null = null;
  let priced = false;
  if (patchNeedsRebase(patch, alert)) {
    try {
      const prices = await loadPriceIndex(alert.game);
      if (prices) {
        now = currentAlertPrice({ ...alert, source: patch.source ?? alert.source, currency: patch.currency ?? alert.currency }, prices.index);
        priced = true;
      }
    } catch (error) {
      console.error("[api/market/alerts/id] prezzi", error instanceof Error ? error.message : error);
    }
    if (!priced) return jsonError(502, "upstream", "Market data could not be read, try again shortly.");
    update.baseline = now?.price ?? null;
    update.baseline_at = now ? new Date().toISOString() : null;
  }
  if (patchClearsBaseline(patch, alert)) Object.assign(update, { baseline: null, baseline_at: null });
  if (!Object.keys(update).length) return NextResponse.json({ version: ALERTS_API_VERSION, alert: apiAlert(alert, null) }, { headers: privateHeaders });

  const res = await auth.db.from("market_alerts").update(update).eq("id", id).select(ALERT_COLUMNS).maybeSingle();
  if (res.error) {
    if (missingSchema(res.error) || (update.kind === "avg" && res.error.code === "23514")) return unavailable();
    console.error("[api/market/alerts/id] modifica", res.error.code ?? "", res.error.message);
    return jsonError(502, "db", "The alert could not be saved, try again shortly.");
  }
  const saved = alertFromRow(res.data);
  if (!saved) return jsonError(404, "not_found", "No alert with this id.");
  return NextResponse.json({ version: ALERTS_API_VERSION, alert: apiAlert(saved, now) }, { headers: privateHeaders });
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const id = alertId((await params).id);
  if (id === null) return jsonError(404, "not_found", "No alert with this id.");
  const auth = await alertsAuth(request);
  if (!auth.ok) return auth.response;
  const res = await auth.db.from("market_alerts").delete().eq("id", id).select("id");
  if (res.error) {
    if (missingSchema(res.error)) return unavailable();
    console.error("[api/market/alerts/id] elimina", res.error.code ?? "", res.error.message);
    return jsonError(502, "db", "The alert could not be deleted, try again shortly.");
  }
  if (!res.data?.length) return jsonError(404, "not_found", "No alert with this id.");
  return NextResponse.json({ version: ALERTS_API_VERSION, deleted: id }, { headers: privateHeaders });
}
