import { NextResponse, type NextRequest } from "next/server";
import { ALERTS_API_VERSION, ALERT_COLUMNS, MARKET_ALERT_MAX, alertFromRow, apiAlert, currentAlertPrice, parseAlertInput, type AlertLang, type MarketAlert } from "@/lib/market/alerts";
import { alertsAuth, jsonBody, jsonError, loadPriceIndex, missingSchema, privateHeaders, unavailable } from "@/lib/market/alertsServer";
import { defaultCurrency, type MarketSourceId } from "@/lib/market/market";
import { isLocale } from "@/lib/i18n";

/**
 * Avvisi di prezzo del Mercato (09/12/2026, fase 3): l'elenco (GET) e la creazione (POST) degli avvisi di chi chiama,
 * con la sessione del sito o con `Authorization: Bearer <access token di Supabase>` (futura app Android). Modifica e
 * cancellazione: /api/market/alerts/<id>. Forme in src/lib/market/alerts.ts (`ApiAlert`), documentazione in
 * docs/market-api.md. Mai in cache.
 */
export const dynamic = "force-dynamic";

const ORDER = { ascending: false } as const;

export async function GET(request: NextRequest) {
  const auth = await alertsAuth(request);
  if (!auth.ok) return auth.response;
  const res = await auth.db.from("market_alerts").select(ALERT_COLUMNS).eq("user_id", auth.userId).order("created_at", ORDER).limit(MARKET_ALERT_MAX * 2);
  if (res.error) {
    if (missingSchema(res.error)) return unavailable();
    console.error("[api/market/alerts]", res.error.code ?? "", res.error.message);
    return jsonError(502, "db", "Alerts could not be read, try again shortly.");
  }
  const alerts = (res.data ?? []).map(alertFromRow).filter((a): a is MarketAlert => a !== null);
  // i prezzi di adesso, una lettura per gioco (un errore lascia `current` vuoto, non l'elenco)
  const games = [...new Set(alerts.map((a) => a.game))];
  const indexes = new Map<MarketSourceId, Awaited<ReturnType<typeof loadPriceIndex>>>();
  await Promise.all(
    games.map(async (g) => {
      try {
        indexes.set(g, await loadPriceIndex(g));
      } catch (error) {
        console.error("[api/market/alerts] prezzi", error instanceof Error ? error.message : error);
      }
    }),
  );
  const items = alerts.map((a) => {
    const idx = indexes.get(a.game);
    // il nome corto anche per gli avvisi salvati con quello lungo di Steam (prima del 16/12/2026)
    const name = idx?.items.get(a.slug)?.name(a.lang) ?? a.name;
    return apiAlert({ ...a, name }, idx ? currentAlertPrice(a, idx.index) : null);
  });
  return NextResponse.json({ version: ALERTS_API_VERSION, max: MARKET_ALERT_MAX, count: items.length, alerts: items }, { headers: privateHeaders });
}

export async function POST(request: NextRequest) {
  const auth = await alertsAuth(request);
  if (!auth.ok) return auth.response;
  const body = await jsonBody(request);
  if (body === null) return jsonError(400, "invalid_body", "Send a JSON body (Content-Type: application/json).");
  const rawLang = (body as { lang?: unknown }).lang;
  const lang: AlertLang = typeof rawLang === "string" && isLocale(rawLang) ? (rawLang as AlertLang) : "en";
  const parsed = parseAlertInput(body, { currency: defaultCurrency(lang), lang });
  if (!parsed.ok) return jsonError(400, parsed.error, `Invalid field: ${parsed.error}.`);
  const input = parsed.value;

  let prices;
  try {
    prices = await loadPriceIndex(input.game);
  } catch (error) {
    console.error("[api/market/alerts] prezzi", error instanceof Error ? error.message : error);
    return jsonError(502, "upstream", "Market data could not be read, try again shortly.");
  }
  if (!prices) return jsonError(503, "unavailable", "The market tracker is not active.");
  const item = prices.items.get(input.slug);
  if (!item) return jsonError(404, "not_found", "No market item with this slug.");
  if (input.scope === "card" && !item.card) return jsonError(400, "scope", "This item is not a card piece: use scope \"item\".");

  const now = currentAlertPrice({ scope: input.scope, hashName: item.hash, card: item.card, source: input.source, currency: input.currency }, prices.index);
  const res = await auth.db
    .from("market_alerts")
    .insert({
      game: input.game,
      scope: input.scope,
      hash_name: item.hash,
      slug: item.slug,
      card: item.card,
      name: item.name(input.lang).slice(0, 300),
      source: input.source,
      kind: input.kind,
      threshold: input.threshold,
      direction: input.direction,
      currency: input.currency,
      baseline: input.kind === "avg" ? null : (now?.price ?? null),
      baseline_at: now && input.kind !== "avg" ? new Date().toISOString() : null,
      cooldown_minutes: input.cooldownMinutes,
      lang: input.lang,
    })
    .select(ALERT_COLUMNS)
    .single();
  if (res.error) {
    // 23514: il database non conosce ancora gli avvisi «sotto la media» (migrazione del 16/12/2026)
    if (missingSchema(res.error) || (input.kind === "avg" && res.error.code === "23514")) return unavailable();
    if ((res.error.message ?? "").includes("too_many")) return jsonError(409, "too_many", `At most ${MARKET_ALERT_MAX} alerts per account.`);
    console.error("[api/market/alerts] crea", res.error.code ?? "", res.error.message);
    return jsonError(502, "db", "The alert could not be saved, try again shortly.");
  }
  const alert = alertFromRow(res.data);
  if (!alert) return jsonError(502, "db", "The alert could not be read back.");
  return NextResponse.json({ version: ALERTS_API_VERSION, alert: apiAlert(alert, now) }, { status: 201, headers: privateHeaders });
}
