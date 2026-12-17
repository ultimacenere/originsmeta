"use client";

import Link from "@/components/IntentLink";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { formatMoney, defaultCurrency, type MarketCurrency } from "@/lib/market/market";
import {
  ALERT_COOLDOWNS,
  ALERT_COOLDOWN_DEFAULT,
  ALERT_DIRECTIONS,
  ALERT_SOURCES,
  AVG_COOLDOWN_DEFAULT,
  AVG_MIN,
  MARKET_ALERT_MAX,
  fillAlert,
  piecePrice,
  thresholdText,
  type PiecePrices,
  type AlertDirection,
  type AlertKind,
  type AlertScope,
  type AlertSource,
  type ApiAlert,
} from "@/lib/market/alerts";
import { steamGrade } from "@/lib/market/filters";
import type { MarketAlertLabels } from "@/lib/marketAlertLabels";
import "./market.css";

/**
 * "I miei avvisi" del Mercato (09/12/2026, fase 3): elenco, creazione, modifica, pausa e cancellazione degli avvisi di
 * prezzo, più l'attivazione delle notifiche push in questo browser. Parla con /api/market/alerts (sessione del sito nei
 * cookie: chi non ha fatto l'accesso riceve 401 e vede l'invito ad accedere, che poi riporta qui con il modulo aperto)
 * e /api/market/push-subscriptions. `?new=<slug>` (con `&game=standin` per la controfigura) apre il modulo su quel
 * pezzo: ci arrivano i tasti "Crea avviso" della scheda e del tabellone (AlertButton.tsx). Dal 16/12/2026 il modulo parte
 * da «viene messo in vendita sotto la media» (`kind: "avg"`, solo Origins e solo Steam): nel modulo è una voce del verso, e
 * con quella fonte, tipo di soglia e riferimento non servono.
 */

type Props = { locale: string; labels: MarketAlertLabels; board: string; demo: string; self: string };
type Draft = { scope: AlertScope; source: AlertSource; direction: AlertDirection; kind: AlertKind; threshold: string; currency: MarketCurrency; cooldownMinutes: number; rebase: boolean };
/** Il pezzo del modulo nuovo, con i prezzi di adesso (Steam e Shop in centesimi di dollaro) per mostrare il riferimento. */
type Target = { slug: string; game: "origins" | "standin"; name: string; card: string | null; prices: PiecePrices; usdPerEur: number | null };
type State = { phase: "loading" } | { phase: "login" } | { phase: "unavailable" } | { phase: "error" } | { phase: "ready"; alerts: ApiAlert[] };

const json = { "Content-Type": "application/json" } as const;

function errorText(L: MarketAlertLabels, status: number, code?: string): string {
  if (status === 401) return L.errors.login;
  if (status === 503) return L.errors.unavailable;
  if (code === "too_many") return fillAlert(L.errors.tooMany, { max: MARKET_ALERT_MAX });
  if (status === 400) return L.errors.invalid;
  if (status === 404) return L.form.notFound;
  return L.errors.generic;
}

/** La soglia scritta nel modulo: percento così com'è, importo in unità (2,50) → centesimi (250). */
function thresholdValue(kind: AlertKind, raw: string): number | null {
  const n = Number(raw.trim().replace(",", "."));
  if (!Number.isFinite(n) || n <= 0) return null;
  return kind === "abs" ? Math.round(n * 100) : Math.round(n * 100) / 100;
}

/** Le parti del modulo che cambiano fra un avviso «sotto la media» e uno sul movimento del prezzo. */
const AVG_DRAFT = { source: "steam", direction: "down", kind: "avg", threshold: String(AVG_MIN), cooldownMinutes: AVG_COOLDOWN_DEFAULT } as const;
const MOVE_DRAFT = { source: "any", direction: "both", kind: "pct", threshold: "10", cooldownMinutes: ALERT_COOLDOWN_DEFAULT } as const;

function draftFrom(a: ApiAlert | null, currency: MarketCurrency, avg = false): Draft {
  if (!a) return { scope: "item", ...(avg ? AVG_DRAFT : MOVE_DRAFT), currency, rebase: false };
  return { scope: a.scope, source: a.source, direction: a.direction, kind: a.kind, threshold: String(a.kind === "abs" ? a.threshold / 100 : a.threshold), currency: a.currency, cooldownMinutes: a.cooldownMinutes, rebase: false };
}

export function AlertsApp({ locale, labels: L, board, demo, self }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const newSlug = params.get("new");
  const newGame = params.get("game") === "standin" ? "standin" : "origins";
  const [state, setState] = useState<State>({ phase: "loading" });
  const [target, setTarget] = useState<Target | null>(null);
  const [targetError, setTargetError] = useState<string | null>(null);
  const [editing, setEditing] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/market/alerts", { cache: "no-store" });
      if (res.status === 401) return setState({ phase: "login" });
      if (res.status === 503) return setState({ phase: "unavailable" });
      if (!res.ok) return setState({ phase: "error" });
      const body = (await res.json()) as { alerts: ApiAlert[] };
      setState({ phase: "ready", alerts: body.alerts });
    } catch {
      setState({ phase: "error" });
    }
  }, []);

  useEffect(() => {
    // lettura iniziale dall'API (fetch in un effetto: la pagina resta statica)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  // il pezzo di `?new=<slug>`: nome e carta dall'API pubblica del Mercato
  useEffect(() => {
    if (!newSlug || !/^[a-z0-9-]{1,120}$/.test(newSlug)) return;
    let gone = false;
    fetch(`/api/market/item/${encodeURIComponent(newSlug)}?game=${newGame}&lang=${encodeURIComponent(locale)}&currency=USD&source=all&range=24h`)
      .then(async (res) => {
        if (gone) return;
        if (!res.ok) return setTargetError(L.form.notFound);
        const body = (await res.json()) as { usdPerEur: number | null; item: { slug: string; hashName: string; title: string; tags: string[]; card: { slug: string } | null; steam: { price: number | null; grade: string | null }; shop: { offers: { grade: string | null; price: number | null }[] } | null } };
        const it = body.item;
        const offers = (it.shop?.offers ?? []).flatMap((o) => (o.price === null ? [] : [{ grade: o.grade, price: o.price }]));
        const prices: PiecePrices = { steamUsd: it.steam.price, steamGrade: steamGrade({ hash: it.hashName, lowGrade: it.steam.grade }), shop: offers.length ? { currency: "USD", offers } : null };
        setTarget({ slug: it.slug, game: newGame, name: [it.title, ...it.tags].join(" · "), card: it.card?.slug ?? null, prices, usdPerEur: body.usdPerEur });
      })
      .catch(() => !gone && setTargetError(L.errors.generic));
    return () => {
      gone = true;
    };
  }, [newSlug, newGame, locale, L]);

  const closeNew = () => {
    setTarget(null);
    setTargetError(null);
    router.replace(self, { scroll: false });
  };

  async function create(d: Draft) {
    if (!target) return;
    const threshold = thresholdValue(d.kind, d.threshold);
    if (threshold === null) return setMessage(L.errors.invalid);
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/market/alerts", {
        method: "POST",
        headers: json,
        body: JSON.stringify({ game: target.game, slug: target.slug, scope: d.scope, source: d.source, kind: d.kind, threshold, direction: d.direction, currency: d.currency, cooldownMinutes: d.cooldownMinutes, lang: locale }),
      });
      const body = (await res.json().catch(() => ({}))) as { alert?: ApiAlert; error?: string };
      if (res.status === 401) return setState({ phase: "login" });
      if (!res.ok || !body.alert) return setMessage(errorText(L, res.status, body.error));
      const created = body.alert;
      setState((s) => (s.phase === "ready" ? { phase: "ready", alerts: [created, ...s.alerts] } : s));
      closeNew();
    } catch {
      setMessage(L.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  async function patch(a: ApiAlert, body: Record<string, unknown>) {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/market/alerts/${a.id}`, { method: "PATCH", headers: json, body: JSON.stringify(body) });
      const out = (await res.json().catch(() => ({}))) as { alert?: ApiAlert; error?: string };
      if (res.status === 401) return setState({ phase: "login" });
      if (!res.ok || !out.alert) return setMessage(errorText(L, res.status, out.error));
      const saved = out.alert;
      // senza ricalcolo del riferimento l'API non rilegge i prezzi: si tiene il prezzo di adesso già in pagina
      const merged = { ...(saved.current === null && !("rebase" in body) && body.source === undefined && body.currency === undefined ? { ...saved, current: a.current, currentSource: a.currentSource, change: a.change } : saved), name: a.name };
      setState((s) => (s.phase === "ready" ? { phase: "ready", alerts: s.alerts.map((x) => (x.id === a.id ? merged : x)) } : s));
      setEditing(null);
    } catch {
      setMessage(L.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  async function remove(a: ApiAlert) {
    if (!window.confirm(fillAlert(L.actions.confirmDelete, { name: a.name }))) return;
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/market/alerts/${a.id}`, { method: "DELETE", headers: json });
      if (res.status === 401) return setState({ phase: "login" });
      if (!res.ok && res.status !== 404) return setMessage(errorText(L, res.status));
      setState((s) => (s.phase === "ready" ? { phase: "ready", alerts: s.alerts.filter((x) => x.id !== a.id) } : s));
    } catch {
      setMessage(L.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  if (state.phase === "loading") return <p className="mt-8 text-sm text-pale-muted">{L.list.loading}</p>;
  if (state.phase === "login") {
    const back = newSlug ? `${self}?new=${encodeURIComponent(newSlug)}${newGame === "standin" ? "&game=standin" : ""}` : self;
    return (
      <section className="felt-panel-mint mt-8 max-w-2xl p-6">
        <h2 className="t-section">{L.login.title}</h2>
        <p className="mt-2 text-pale">{L.login.text}</p>
        <Link href={`/${locale}/login?next=${encodeURIComponent(back)}`} prefetch={false} className="btn btn-mint mt-4 text-sm">
          {L.login.cta}
        </Link>
      </section>
    );
  }
  if (state.phase === "unavailable") return <p className="felt-panel-mint mt-8 max-w-2xl p-6 text-pale">{L.errors.unavailable}</p>;
  if (state.phase === "error")
    return (
      <p className="mt-8 text-pale" role="alert">
        {L.errors.generic}{" "}
        <button type="button" className="link-mint" onClick={() => void load()}>
          ↻
        </button>
      </p>
    );

  const alerts = state.alerts;
  const currency = defaultCurrency(locale);
  return (
    <>
      {message ? (
        <p className="mt-6 text-sm font-bold text-crimson" role="alert">
          {message}
        </p>
      ) : null}

      {target ? (
        <section className="card-night mt-8 p-5" aria-labelledby="mkt-alert-new">
          <h2 id="mkt-alert-new" className="t-section">
            {L.form.newTitle}
          </h2>
          <p className="mt-1 font-bold text-chalk">{target.name}</p>
          <AlertForm L={L} locale={locale} initial={draftFrom(null, currency, target.game === "origins")} canAvg={target.game === "origins"} canCard={Boolean(target.card)} target={target} busy={busy} onSubmit={create} onCancel={closeNew} submit={L.actions.create} />
        </section>
      ) : targetError ? (
        <p className="mt-6 text-sm text-pale" role="status">
          {targetError}
        </p>
      ) : null}

      <PushPanel L={L} />

      <section className="mt-10" aria-labelledby="mkt-alerts-list">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="mkt-alerts-list" className="t-section">
            {L.list.title}
          </h2>
          <p className="text-sm text-chalk-muted">{fillAlert(L.list.count, { n: alerts.length, max: MARKET_ALERT_MAX })}</p>
        </div>
        {alerts.length === 0 ? (
          <div className="card-night mt-4 p-6">
            <p className="text-pale-muted">{L.list.empty}</p>
            <Link href={board} className="btn btn-ink mt-3 text-xs">
              {L.list.board}
            </Link>
          </div>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-3">
            {alerts.map((a) => (
              <li key={a.id} className={`card-night p-4 ${a.active ? "" : "opacity-70"}`}>
                <AlertRow a={a} L={L} locale={locale} base={a.game === "standin" ? demo : board} />
                {editing === a.id ? (
                  <AlertForm
                    L={L}
                    locale={locale}
                    initial={draftFrom(a, a.currency)}
                    canCard={false}
                    canAvg={a.game === "origins"}
                    edit
                    busy={busy}
                    submit={L.actions.save}
                    onCancel={() => setEditing(null)}
                    onSubmit={(d) => {
                      const threshold = thresholdValue(d.kind, d.threshold);
                      if (threshold === null) return setMessage(L.errors.invalid);
                      const body: Record<string, unknown> = {};
                      if (d.kind !== "avg" && d.source !== a.source) body.source = d.source;
                      if (d.kind !== "avg" && d.direction !== a.direction) body.direction = d.direction;
                      if (d.kind !== a.kind || threshold !== a.threshold) Object.assign(body, { kind: d.kind, threshold });
                      if (d.currency !== a.currency) body.currency = d.currency;
                      if (d.cooldownMinutes !== a.cooldownMinutes) body.cooldownMinutes = d.cooldownMinutes;
                      if (d.rebase) body.rebase = true;
                      if (a.lang !== locale) body.lang = locale;
                      if (!Object.keys(body).length) return setEditing(null);
                      void patch(a, body);
                    }}
                  />
                ) : (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className="btn btn-ghost px-3 py-1 text-xs" disabled={busy} onClick={() => setEditing(a.id)}>
                      {L.actions.edit}
                    </button>
                    <button type="button" className="btn btn-ghost px-3 py-1 text-xs" disabled={busy} onClick={() => void patch(a, { active: !a.active })}>
                      {a.active ? L.actions.pause : L.actions.resume}
                    </button>
                    <button type="button" className="btn btn-danger px-3 py-1 text-xs" disabled={busy} onClick={() => void remove(a)}>
                      {L.actions.delete}
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="mt-10 max-w-3xl text-xs text-pale-muted">{L.privacy}</p>
    </>
  );
}

function AlertRow({ a, L, locale, base }: { a: ApiAlert; L: MarketAlertLabels; locale: string; base: string }) {
  const money = (c: number | null) => (c === null ? L.row.noPrice : formatMoney(c, a.currency, locale));
  const when = a.lastFiredAt ? fillAlert(L.row.lastFired, { date: new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(a.lastFiredAt)) }) : L.row.never;
  const cooldown = L.form.cooldowns[String(a.cooldownMinutes) as keyof typeof L.form.cooldowns] ?? `${a.cooldownMinutes} min`;
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <Link href={`${base}/${a.slug}`} className="font-bold text-chalk hover:text-mint">
          {a.name}
        </Link>
        {a.active ? null : <span className="mkt-pill ml-2">{L.row.paused}</span>}
        <p className="mt-1 text-sm text-pale">
          {fillAlert(L.directionShort[a.kind === "avg" ? "avg" : a.direction], { threshold: thresholdText(a, locale) })} · {L.form.sources[a.source]}
          {a.scope === "card" ? ` · ${a.kind === "avg" ? L.row.cardAll : L.row.card}` : ""}
        </p>
        <p className="mt-1 text-xs text-pale-muted">
          {when} · {fillAlert(L.row.every, { cooldown })}
        </p>
      </div>
      {/* «sotto la media» su tutta la carta: non c'è un prezzo solo da mostrare */}
      <dl className={`gap-x-4 text-right text-sm ${a.kind !== "avg" ? "grid grid-cols-2" : a.scope === "card" ? "hidden" : "grid"}`}>
        <dt className="kicker text-chalk-muted">{L.row.now}</dt>
        {a.kind === "avg" ? null : <dt className="kicker text-chalk-muted">{L.row.reference}</dt>}
        <dd className="font-bold text-chalk tabular-nums">
          {money(a.current)}
          {a.change !== null && a.change !== 0 ? <span className={`ml-1 text-xs ${a.change > 0 ? "text-mint" : "text-crimson"}`}>{`${a.change > 0 ? "+" : ""}${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(a.change)}%`}</span> : null}
        </dd>
        {a.kind === "avg" ? null : <dd className="text-pale tabular-nums">{money(a.baseline)}</dd>}
      </dl>
    </div>
  );
}

function AlertForm({
  L,
  locale,
  initial,
  canCard,
  canAvg,
  target,
  edit = false,
  busy,
  submit,
  onSubmit,
  onCancel,
}: {
  L: MarketAlertLabels;
  locale: string;
  initial: Draft;
  canCard: boolean;
  canAvg: boolean;
  target?: Target;
  edit?: boolean;
  busy: boolean;
  submit: string;
  onSubmit: (d: Draft) => void;
  onCancel: () => void;
}) {
  const [d, setD] = useState<Draft>(initial);
  const set = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const avg = d.kind === "avg";
  const sym = new Intl.NumberFormat(locale, { style: "currency", currency: d.currency }).formatToParts(0).find((p) => p.type === "currency")?.value ?? d.currency;
  const go = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(d);
  };
  return (
    <form onSubmit={go} className="mt-4 grid gap-3 sm:grid-cols-2">
      {canCard ? (
        <label className="mkt-field">
          <span className="kicker text-chalk-muted">{L.form.scope}</span>
          <select className="mkt-select" value={d.scope} onChange={(e) => set({ scope: e.target.value as AlertScope })}>
            <option value="item">{L.form.scopes.item}</option>
            <option value="card">{avg ? L.form.scopes.all : L.form.scopes.card}</option>
          </select>
        </label>
      ) : null}
      {avg ? null : (
        <label className="mkt-field">
          <span className="kicker text-chalk-muted">{L.form.source}</span>
          <select className="mkt-select" value={d.source} onChange={(e) => set({ source: e.target.value as AlertSource })}>
            {ALERT_SOURCES.map((s) => (
              <option key={s} value={s}>
                {L.form.sources[s]}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="mkt-field">
        <span className="kicker text-chalk-muted">{L.form.direction}</span>
        <select
          className="mkt-select"
          value={avg ? "avg" : d.direction}
          onChange={(e) => {
            const v = e.target.value as AlertDirection | "avg";
            set(v === "avg" ? AVG_DRAFT : { ...(avg ? MOVE_DRAFT : {}), direction: v });
          }}
        >
          {canAvg ? <option value="avg">{L.form.directions.avg}</option> : null}
          {ALERT_DIRECTIONS.map((x) => (
            <option key={x} value={x}>
              {L.form.directions[x]}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="mkt-field">
        <legend className="kicker text-chalk-muted">{L.form.kind}</legend>
        <div className="flex items-center gap-2">
          <input
            className="mkt-input"
            inputMode="decimal"
            required
            aria-label={L.form.threshold}
            value={d.threshold}
            onChange={(e) => set({ threshold: e.target.value })}
          />
          {avg ? (
            <span className="text-pale">%</span>
          ) : (
            <select className="mkt-select" value={d.kind} aria-label={L.form.threshold} onChange={(e) => set({ kind: e.target.value as AlertKind })}>
              <option value="pct">%</option>
              <option value="abs">{sym}</option>
            </select>
          )}
        </div>
      </fieldset>
      <label className="mkt-field">
        <span className="kicker text-chalk-muted">{L.form.currency}</span>
        <select className="mkt-select" value={d.currency} onChange={(e) => set({ currency: e.target.value as MarketCurrency })}>
          <option value="EUR">EUR €</option>
          <option value="USD">USD $</option>
        </select>
      </label>
      <label className="mkt-field">
        <span className="kicker text-chalk-muted">{L.form.cooldown}</span>
        <select className="mkt-select" value={d.cooldownMinutes} onChange={(e) => set({ cooldownMinutes: Number(e.target.value) })}>
          {ALERT_COOLDOWNS.map((c) => (
            <option key={c} value={c}>
              {L.form.cooldowns[String(c) as keyof typeof L.form.cooldowns]}
            </option>
          ))}
        </select>
      </label>
      {avg ? (
        <p className="text-xs text-pale-muted sm:col-span-2">{L.form.averageNote}</p>
      ) : edit ? (
        <label className="flex items-center gap-2 text-sm text-pale sm:col-span-2">
          <input type="checkbox" checked={d.rebase} onChange={(e) => set({ rebase: e.target.checked })} />
          {L.form.rebase}
        </label>
      ) : (
        <ReferenceNote L={L} locale={locale} d={d} target={target} />
      )}
      <div className="flex flex-wrap gap-2 sm:col-span-2">
        <button type="submit" className="btn btn-mint text-xs" disabled={busy}>
          {busy ? L.actions.saving : submit}
        </button>
        <button type="button" className="btn btn-ghost text-xs" onClick={onCancel} disabled={busy}>
          {L.actions.cancel}
        </button>
      </div>
    </form>
  );
}

/** Il riferimento di partenza del modulo nuovo (per la carta intera lo calcola il server, sul pezzo più economico). */
function ReferenceNote({ L, locale, d, target }: { L: MarketAlertLabels; locale: string; d: Draft; target?: Target }) {
  if (!target || d.scope === "card") return null;
  const now = piecePrice(d.source, target.prices, d.currency, target.usdPerEur);
  return <p className="text-xs text-pale-muted sm:col-span-2">{now ? fillAlert(L.form.reference, { price: formatMoney(now.price, d.currency, locale) }) : L.form.noReference}</p>;
}

/* ---------- notifiche push del browser ---------- */

type PushState = "checking" | "unsupported" | "ios" | "off" | "denied" | "ready" | "on" | "error";
const SW_URL = "/sw-market.js";
const SW_SCOPE = "/sw-market/";

function base64UrlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** L'iscrizione di questo browser, se è fatta con la chiave di adesso del sito (cambia se cambia CRON_SECRET: webPush.ts). */
async function currentSubscription(reg: ServiceWorkerRegistration, key: string): Promise<PushSubscription | null> {
  const sub = await reg.pushManager.getSubscription();
  const used = sub?.options.applicationServerKey;
  if (!sub || !used) return sub;
  const mine = base64UrlToBytes(key);
  const theirs = new Uint8Array(used);
  if (theirs.length === mine.length && theirs.every((b, i) => b === mine[i])) return sub;
  await sub.unsubscribe().catch(() => false);
  return null;
}

/** Il service worker attivo: `navigator.serviceWorker.ready` non basta, perché questa pagina è fuori dal suo scope. */
function activeWorker(reg: ServiceWorkerRegistration): Promise<ServiceWorkerRegistration> {
  if (reg.active) return Promise.resolve(reg);
  const sw = reg.installing ?? reg.waiting;
  return new Promise((resolve, reject) => {
    if (!sw) return reject(new Error("no_worker"));
    sw.addEventListener("statechange", () => {
      if (sw.state === "activated") resolve(reg);
      else if (sw.state === "redundant") reject(new Error("redundant"));
    });
  });
}

function isIosBrowserTab(): boolean {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return ios && !standalone;
}

function PushPanel({ L }: { L: MarketAlertLabels }) {
  const [state, setState] = useState<PushState>("checking");
  const [key, setKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let gone = false;
    (async () => {
      const supported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
      if (!supported) return isIosBrowserTab() ? "ios" : "unsupported";
      const res = await fetch("/api/market/push-subscriptions").catch(() => null);
      const body = res?.ok ? ((await res.json()) as { webPush?: { enabled: boolean; publicKey: string | null } }) : null;
      if (!body?.webPush?.enabled || !body.webPush.publicKey) return "off";
      if (!gone) setKey(body.webPush.publicKey);
      if (Notification.permission === "denied") return "denied";
      const reg = await navigator.serviceWorker.getRegistration(SW_SCOPE);
      const sub = reg ? await currentSubscription(reg, body.webPush.publicKey) : null;
      return sub ? "on" : "ready";
    })()
      .then((s: PushState) => !gone && setState(s))
      .catch(() => !gone && setState("error"));
    return () => {
      gone = true;
    };
  }, []);

  async function enable() {
    if (!key) return;
    setBusy(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") return setState(permission === "denied" ? "denied" : "ready");
      const reg = await activeWorker(await navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE }));
      const sub = (await currentSubscription(reg, key)) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64UrlToBytes(key) }));
      const res = await fetch("/api/market/push-subscriptions", { method: "POST", headers: json, body: JSON.stringify({ ...sub.toJSON(), kind: "web", userAgent: navigator.userAgent.slice(0, 300) }) });
      if (!res.ok) {
        await sub.unsubscribe().catch(() => false);
        return setState("error");
      }
      setState("on");
    } catch {
      setState("error");
    } finally {
      setBusy(false);
    }
  }

  async function disable() {
    setBusy(true);
    try {
      const reg = await navigator.serviceWorker.getRegistration(SW_SCOPE);
      const sub = reg ? await reg.pushManager.getSubscription() : null;
      if (sub) {
        await fetch("/api/market/push-subscriptions", { method: "DELETE", headers: json, body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => null);
        await sub.unsubscribe().catch(() => false);
      }
      setState("ready");
    } catch {
      setState("error");
    } finally {
      setBusy(false);
    }
  }

  const note: Partial<Record<PushState, string>> = { unsupported: L.push.unsupported, ios: L.push.ios, off: L.push.off, denied: L.push.denied, on: L.push.on, error: L.push.error };
  return (
    <section className="felt-panel-mint mt-10 p-5" aria-labelledby="mkt-alerts-push">
      <h2 id="mkt-alerts-push" className="t-section">
        {L.push.title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-pale">{L.push.text}</p>
      {note[state] ? (
        <p className="mt-3 text-sm font-bold text-chalk" role="status">
          {note[state]}
        </p>
      ) : null}
      {state === "ready" || state === "error" ? (
        <button type="button" className="btn btn-mint mt-3 text-xs" disabled={busy || !key} onClick={() => void enable()}>
          {L.push.enable}
        </button>
      ) : state === "on" ? (
        <button type="button" className="btn btn-ghost mt-3 text-xs" disabled={busy} onClick={() => void disable()}>
          {L.push.disable}
        </button>
      ) : null}
    </section>
  );
}
