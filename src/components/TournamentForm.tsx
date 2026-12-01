"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import Link from "@/components/IntentLink";
import { useRouter } from "next/navigation";
import { localeNames, locales, type Dictionary, type Locale } from "@/lib/i18n";
import { supabaseBrowser } from "@/lib/supabase/client";
import { BEST_OF_OPTIONS, CONQUEST_DECKS_RANGE, COVER_BUCKET, COVER_PRESETS, DEFAULT_COVER, TOURNAMENT_SIZES, VISIBILITIES, bestOfLabel, fill, type DeckMode, type Visibility } from "@/lib/tournament/types";
import { createTournament, updateTournament, type TournamentActionState } from "@/lib/tournament/actions";
import { useMounted } from "@/lib/useMounted";
import { RULES } from "@/lib/deckrules";
import { CRIMSON_PRESET, NO_SHOW_RANGE } from "@/lib/tournament/rules";
import { BRACKETS_PRESET, TOP_CUTS } from "@/lib/tournament/stages";
import type { StageLabels } from "@/lib/tournament/stageLabels";
import { GROUP_ADVANCE_RANGE, GROUP_SIZE_RANGE, SIDEBOARD_RANGE, SWISS_PRESET, SWISS_ROUNDS_RANGE, type TournamentFormat } from "@/lib/tournament/formats";
import type { FormatLabels } from "@/lib/tournament/formatLabels";
import { DE_ONLY_SIZES, DE_POOLS_RANGE, DE_QUALIFY_DEFAULT, DE_QUALIFY_OPTIONS } from "@/lib/tournament/doubleElim";
import type { DoubleElimLabels } from "@/lib/tournament/doubleElimLabels";
import { ENTRY_FEE_MAX, PAYPAL_URL_MAX } from "@/lib/tournament/entryFee";
import type { DrawFeeLabels } from "@/lib/tournament/drawFeeLabels";
import { shrinkImage } from "@/lib/shrinkImage";
import { trackEvent, type EventParams } from "@/lib/analytics";

/** Valori attuali per la modifica (pagina di gestione). */
export type TournamentInitial = {
  id: string;
  status: string;
  name: string;
  cover_url: string | null;
  starts_at: string;
  size: number;
  deck_mode: DeckMode;
  conquest_decks: number;
  conquest_min_different: number;
  best_of: number;
  /** 05/10/2026: finale, check-in, liste segrete, minuti di assenza */
  final_best_of: number | null;
  checkin: boolean;
  hidden_decklists: boolean;
  no_show_minutes: number | null;
  /** 08/11/2026 (blocco BRACKET E TOP CUT): fase finale, pausa prima della fase finale, ban di un mazzo */
  top_cut?: number | null;
  top_cut_hold?: boolean;
  deck_ban?: boolean;
  /** 09/11/2026 (blocco SVIZZERA, GIRONI E SIDEBOARD): formato, turni svizzeri, gironi, sideboard */
  format?: TournamentFormat;
  swiss_rounds?: number | null;
  group_size?: number | null;
  group_advance?: number | null;
  group_seeding?: "snake" | "random" | null;
  sideboard?: number | null;
  /** 10/11/2026 (blocco DOPPIA ELIMINAZIONE): tabelloni e qualificati per lato */
  de_pools?: number | null;
  de_qualify?: number | null;
  /** 11/11/2026 (blocco QUALIFICAZIONE SENZA FASE FINALE): la doppia eliminazione finisce con i suoi qualificati */
  de_qualifier?: boolean;
  lang: Locale;
  description: string;
  rules: string;
  discord_url: string | null;
  listed: boolean;
  visibility: Visibility;
  /** 02/12/2026: quota d'iscrizione e link PayPal dell'organizzatore (il pagamento non passa dal sito) */
  entry_fee?: string | null;
  paypal_url?: string | null;
};

type Props = {
  locale: Locale;
  userId: string;
  /** Creator, Pro, Staff o admin (`canListTournaments`, ruoli del 27/09/2026): possono pubblicare sul calendario e caricare una copertina propria */
  canList: boolean;
  labels: Dictionary["tournaments"];
  loginHref: string;
  /** "edit" con `initial`: stesso modulo nella pagina di gestione; data, posti e regole bloccati se il torneo non è più aperto */
  mode?: "create" | "edit";
  initial?: TournamentInitial;
  /** indirizzo dello staff: a chi non può pubblicare sul calendario diciamo come chiedere il tag */
  contactEmail?: string;
  /** testi della fase finale a bracket, della pausa e del ban (08/11/2026), nella lingua della pagina */
  stageText?: StageLabels;
  /** testi di svizzera, gironi e sideboard (09/11/2026); senza, il modulo resta quello dell'eliminazione diretta */
  formatText?: FormatLabels;
  /** testi della doppia eliminazione (10/11/2026); senza, il formato non si offre */
  deText?: DoubleElimLabels;
  /** testi della quota d'iscrizione (02/12/2026); senza, i campi non ci sono */
  feeText?: DrawFeeLabels;
};

/**
 * Il formato del torneo di apix del 28–29/11/2026 in un clic (10/11/2026): 1024 posti in 2 tabelloni a doppia
 * eliminazione, 32 + 32 qualificati da ognuno, Top 128 sorteggiata dopo una pausa, un mazzo con 3 carte di sideboard, al
 * meglio delle 3, check-in e 15 minuti di assenza.
 */
const DE_PRESET = {
  size: 1024,
  de_pools: 2,
  de_qualify: 32,
  top_cut: null,
  top_cut_hold: true,
  deck_ban: false,
  best_of: 3,
  final_best_of: null,
  sideboard: 3,
  checkin: true,
  no_show_minutes: 15,
} as const;

const inputCls = "mt-1 w-full rounded-lg border border-sky bg-night px-3 py-2 text-pale focus:border-mint";
/** Opzione di un gruppo (radio nascosto dentro l'etichetta): cornice di focus visibile anche da tastiera. */
const choiceCls = "btn btn-choice text-xs cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-mint";
const MAX_UPLOAD = 1024 * 1024;
/** Copertine mostrate prima di "Mostra tutte": le 20 del media kit insieme erano un muro di immagini. */
const COVERS_SHOWN = 8;
/** Errori che riguardano campi dentro "Altre opzioni": quando arrivano, il blocco si apre da solo. */
const MORE_ERRORS = new Set(["discord", "cover", "listing", "listing_not_allowed", "visibility", "lang", "private_not_listed", "entryFee", "paypal", "paypalNeedsFee", "feeOff"]);
/** Posti proposti all'inizio (prima era scritto nel campo): il preset del formato a bracket li porta a 256. */
const DEFAULT_SIZE = 8;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** Valore per <input type="datetime-local"> nell'ora locale del browser. */
function toLocalInput(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function defaultStart(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(21, 0, 0, 0);
  return toLocalInput(d);
}

/**
 * Modulo "Organizza un torneo". L'ora di inizio è scelta nell'ora locale e inviata in ISO (campo nascosto);
 * la copertina è un'immagine del media kit oppure, per chi ha il tag giusto, un file caricato dal browser
 * direttamente nello Storage (le policy del bucket controllano tag, cartella, dimensione e tipo): al server
 * arriva solo l'URL, che viene verificato. Il modulo si monta solo nel browser (valori di default locali).
 *
 * Struttura (21/09/2026): prima erano 12 decisioni tutte aperte quando serve solo il nome. Ora il blocco
 * "L'essenziale" (nome, data, posti, regole dei mazzi, durata degli incontri) è sempre aperto e ha il tasto
 * Crea subito sotto; copertina, testi, Discord, lingua, visibilità e calendario stanno in un <details> chiuso,
 * che si apre da solo se l'errore riguarda uno di quei campi. I campi chiusi viaggiano comunque con il modulo.
 */
export function TournamentForm(props: Props) {
  const mounted = useMounted();
  if (!mounted) return <div className="card-night min-h-[24rem] p-6" aria-busy="true" />;
  return <TournamentFormInner {...props} />;
}

function TournamentFormInner({ locale, userId, canList, labels, loginHref, mode = "create", initial, contactEmail, stageText, formatText, deText, feeText }: Props) {
  const sl = stageText;
  const fl = formatText;
  const dl = deText;
  const x = labels;
  const c = x.create;
  const edit = mode === "edit" && Boolean(initial);
  const lockRules = edit && initial?.status !== "open";
  const router = useRouter();
  const [state, formAction, pending] = useActionState<TournamentActionState, FormData>(edit ? updateTournament : createTournament, {});
  const [, startSubmit] = useTransition();
  /* misura: il torneo inviato, per l'evento tournament_create quando l'azione risponde "fatto" (solo in creazione) */
  const sent = useRef<EventParams["tournament_create"] | null>(null);
  const [deckMode, setDeckMode] = useState<DeckMode>(initial?.deck_mode ?? "free");
  // regole del torneo: valori iniziali dei campi (non controllati); "Usa le regole della Crimson Cup" li cambia e
  // rimonta i campi con una chiave nuova (05/10/2026)
  const [rules, setRules] = useState(() => ({
    conquest_decks: initial?.conquest_decks ?? CONQUEST_DECKS_RANGE.default,
    conquest_min_different: initial?.conquest_min_different ?? RULES.conquestMinDifferent,
    best_of: initial?.best_of ?? 1,
    final_best_of: initial?.final_best_of ?? null,
    checkin: initial?.checkin ?? false,
    hidden_decklists: initial?.hidden_decklists ?? false,
    no_show_minutes: initial?.no_show_minutes ?? null,
    size: initial?.size ?? DEFAULT_SIZE,
    top_cut: initial?.top_cut ?? null,
    top_cut_hold: initial?.top_cut_hold ?? false,
    deck_ban: initial?.deck_ban ?? false,
    swiss_rounds: initial?.swiss_rounds ?? null,
    group_size: initial?.group_size ?? GROUP_SIZE_RANGE.default,
    group_advance: initial?.group_advance ?? GROUP_ADVANCE_RANGE.default,
    group_seeding: initial?.group_seeding ?? "snake",
    sideboard: initial?.sideboard ?? null,
    de_pools: initial?.de_pools ?? DE_POOLS_RANGE.default,
    de_qualify: initial?.de_qualify ?? DE_QUALIFY_DEFAULT,
  }));
  // 09/11/2026: formato del torneo (eliminazione diretta, svizzera, gironi)
  const [format, setFormat] = useState<TournamentFormat>(initial?.format ?? "single_elim");
  const [swissApplied, setSwissApplied] = useState(false);
  const [rulesKey, setRulesKey] = useState(0);
  const [presetApplied, setPresetApplied] = useState(false);
  const applyCrimson = () => {
    setDeckMode("conquest");
    setRules((r) => ({ ...r, ...CRIMSON_PRESET }));
    setRulesKey((k) => k + 1);
    setPresetApplied(true);
    setBracketsApplied(false);
    setSwissApplied(false);
  };
  // 08/11/2026: il formato del torneo della community italiana (256 posti, 16 bracket + Top 16, ban di un mazzo)
  const [bracketsApplied, setBracketsApplied] = useState(false);
  // la fase finale scelta: senza, la pausa prima della fase finale non ha senso e la casella si spegne
  const [topCut, setTopCut] = useState<number | null>(initial?.top_cut ?? null);
  const applyBrackets = () => {
    setDeckMode("conquest");
    setRules((r) => ({ ...r, ...BRACKETS_PRESET }));
    setTopCut(BRACKETS_PRESET.top_cut);
    setRulesKey((k) => k + 1);
    setBracketsApplied(true);
    setPresetApplied(false);
    setSwissApplied(false);
    setFormat("single_elim");
  };
  // "Usa il formato Svizzera + Top 8" (09/11/2026): i mazzi restano quelli scelti
  const applySwiss = () => {
    setFormat("swiss");
    setRules((r) => ({ ...r, ...SWISS_PRESET, deck_ban: deckMode === "conquest" && r.deck_ban }));
    setTopCut(SWISS_PRESET.top_cut);
    setRulesKey((k) => k + 1);
    setSwissApplied(true);
    setPresetApplied(false);
    setBracketsApplied(false);
  };
  const [deApplied, setDeApplied] = useState(false);
  // 11/11/2026: qualificazione senza fase finale (la pausa prima della fase finale non ha senso e la casella si spegne)
  const [deQualifier, setDeQualifier] = useState<boolean>(initial?.de_qualifier ?? false);
  const applyDe = () => {
    setDeQualifier(false);
    setFormat("double_elim");
    setDeckMode("free");
    setRules((r) => ({ ...r, ...DE_PRESET }));
    setTopCut(null);
    setRulesKey((k) => k + 1);
    setDeApplied(true);
    setSwissApplied(false);
    setPresetApplied(false);
    setBracketsApplied(false);
  };
  const [startLocal, setStartLocal] = useState<string>(() => (initial ? toLocalInput(new Date(initial.starts_at)) : defaultStart()));
  const [cover, setCover] = useState<string>(initial?.cover_url ?? DEFAULT_COVER);
  const [visibility, setVisibility] = useState<Visibility>(initial?.visibility ?? "public");
  // chi può pubblicare sul calendario lo trova già spuntato (in creazione); in modifica vale quello salvato
  const [listed, setListed] = useState<boolean>(initial ? initial.listed : canList);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(false);
  const [moreOpen, setMoreOpen] = useState<boolean>(edit);
  const [allCovers, setAllCovers] = useState<boolean>(() => (COVER_PRESETS as readonly string[]).indexOf(initial?.cover_url ?? DEFAULT_COVER) >= COVERS_SHOWN);

  // un errore su un campo di "Altre opzioni" apre il blocco (stato aggiornato durante il render, senza effetto)
  const [seenState, setSeenState] = useState<TournamentActionState>(state);
  if (seenState !== state) {
    setSeenState(state);
    if (state.error && MORE_ERRORS.has(state.error)) setMoreOpen(true);
  }

  useEffect(() => {
    if (!state.ok || !state.href) return;
    if (edit) router.refresh();
    else {
      if (sent.current) trackEvent("tournament_create", sent.current);
      sent.current = null;
      router.push(state.href);
    }
  }, [state, router, edit]);

  const startDate = new Date(startLocal);
  const startIso = Number.isNaN(startDate.getTime()) ? "" : startDate.toISOString();

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setUploadError(false);
    setUploading(true);
    try {
      const sb = supabaseBrowser();
      if (!sb) throw new Error("disabled");
      const blob = await shrinkImage(file);
      if (blob.size > MAX_UPLOAD) throw new Error("too_big");
      const path = `${userId}/${crypto.randomUUID()}.webp`;
      const { error } = await sb.storage.from(COVER_BUCKET).upload(path, blob, { contentType: "image/webp", upsert: false });
      if (error) throw error;
      setCover(sb.storage.from(COVER_BUCKET).getPublicUrl(path).data.publicUrl);
    } catch {
      setUploadError(true);
    } finally {
      setUploading(false);
    }
  };

  const errorText = state.error ? (x.errors[state.error as keyof typeof x.errors] ?? sl?.errors[state.error as keyof StageLabels["errors"]] ?? fl?.errors[state.error as keyof FormatLabels["errors"]] ?? dl?.errors[state.error as keyof DoubleElimLabels["errors"]] ?? feeText?.errors[state.error as keyof DrawFeeLabels["errors"]] ?? x.errors.db) : null;
  const uploaded = !(COVER_PRESETS as readonly string[]).includes(cover);
  const shownCovers = allCovers ? COVER_PRESETS : COVER_PRESETS.filter((p, i) => i < COVERS_SHOWN || p === cover);
  const [howToBefore, howToAfter] = c.listedHowTo.split("{email}");

  /** Errore e tasto di invio; `withAlert` solo sul primo, così un lettore di schermo non annuncia l'errore due volte. */
  const submitRow = (withAlert: boolean) => (
    <div className="grid gap-3">
      {errorText ? (
        <p role={withAlert ? "alert" : undefined} className="alert-bad">
          {errorText}{" "}
          {state.error === "notLoggedIn" ? (
            <Link href={loginHref} className="link-mint">
              →
            </Link>
          ) : null}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending || uploading || !startIso} className="btn btn-primary">
          {pending ? c.submitting : edit ? x.manage.saveDetails : c.submit}
        </button>
        {edit && state.ok && !pending ? <span className="alert-good !inline-block">{x.manage.saved}</span> : null}
      </div>
    </div>
  );

  return (
    <form
      // invio a mano invece di <form action>: React 19 riporta i campi non controllati al valore iniziale quando
      // l'azione finisce, anche se torna un errore, e l'organizzatore perderebbe nome, descrizione, regole e link
      // (come in PublishDeckForm). La validazione del browser resta.
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        if (!edit) sent.current = { visibility, deck_mode: deckMode };
        startSubmit(() => formAction(fd));
      }}
      // un campo non valido dentro "Altre opzioni" chiuso non si può mettere a fuoco: prima si apre il blocco
      // (subito nel DOM, così il browser trova il campo già in questo invio, e nello stato)
      onInvalidCapture={(e) => {
        const det = (e.target as HTMLElement).closest("details");
        if (det) {
          det.open = true;
          setMoreOpen(true);
        }
      }}
      className="card-night grid gap-6 p-6 sm:p-8"
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="cover_url" value={cover} />
      <input type="hidden" name="starts_at" value={startIso} />
      {edit && initial ? <input type="hidden" name="id" value={initial.id} /> : null}
      {lockRules && initial ? (
        <>
          {/* a torneo avviato posti e regole non cambiano: i controlli sono disabilitati e i valori viaggiano qui */}
          <input type="hidden" name="size" value={initial.size} />
          <input type="hidden" name="deck_mode" value={initial.deck_mode} />
          <input type="hidden" name="conquest_decks" value={initial.conquest_decks} />
          <input type="hidden" name="conquest_min_different" value={initial.conquest_min_different} />
          <input type="hidden" name="best_of" value={initial.best_of} />
          <input type="hidden" name="final_best_of" value={initial.final_best_of ?? ""} />
          <input type="hidden" name="checkin" value={initial.checkin ? "on" : ""} />
          <input type="hidden" name="hidden_decklists" value={initial.hidden_decklists ? "on" : ""} />
          <input type="hidden" name="no_show_minutes" value={initial.no_show_minutes ?? ""} />
          <input type="hidden" name="top_cut" value={initial.top_cut ?? ""} />
          <input type="hidden" name="top_cut_hold" value={initial.top_cut_hold ? "on" : ""} />
          <input type="hidden" name="deck_ban" value={initial.deck_ban ? "on" : ""} />
          <input type="hidden" name="format" value={initial.format ?? "single_elim"} />
          <input type="hidden" name="swiss_rounds" value={initial.swiss_rounds ?? ""} />
          <input type="hidden" name="group_size" value={initial.group_size ?? ""} />
          <input type="hidden" name="group_advance" value={initial.group_advance ?? ""} />
          <input type="hidden" name="group_seeding" value={initial.group_seeding ?? ""} />
          <input type="hidden" name="sideboard" value={initial.sideboard ?? ""} />
          <input type="hidden" name="de_pools" value={initial.de_pools ?? ""} />
          <input type="hidden" name="de_qualify" value={initial.de_qualify ?? ""} />
          <input type="hidden" name="de_qualifier" value={initial.de_qualifier ? "on" : ""} />
        </>
      ) : null}

      {/* ---------- L'essenziale: sempre aperto ---------- */}
      <fieldset>
        <legend className="font-display text-lg font-extrabold text-chalk">{c.essentials}</legend>
        <div className="mt-1 grid gap-5">
          <p className="text-sm text-pale-muted">{c.essentialsHint}</p>

          <label className="block text-sm">
            <span className="kicker text-mint">{c.name}</span>
            <input name="name" required minLength={3} maxLength={60} defaultValue={initial?.name ?? ""} className={inputCls} autoComplete="off" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="kicker text-mint">{c.startsAt}</span>
              <input type="datetime-local" value={startLocal} onChange={(e) => setStartLocal(e.target.value)} required readOnly={lockRules} className={inputCls} />
            </label>
            <label className="block text-sm">
              <span className="kicker text-mint">{c.size}</span>
              <select key={`sz-${rulesKey}`} name="size" defaultValue={rules.size} disabled={lockRules} className={inputCls}>
                {[...TOURNAMENT_SIZES, ...(format === "double_elim" ? DE_ONLY_SIZES : [])].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <span className="mt-1 block text-xs text-pale-muted">{c.sizeHint}</span>
              {dl ? <span className="mt-1 block text-xs text-pale-muted">{dl.sizeHint}</span> : null}
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset>
              <legend className="kicker text-mint">{c.deckMode}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["free", "conquest"] as const).map((m) => (
                  <label key={m} className={`${choiceCls} ${deckMode === m ? "is-on" : ""}`}>
                    <input type="radio" name="deck_mode" value={m} checked={deckMode === m} onChange={() => setDeckMode(m)} disabled={lockRules} className="sr-only" />
                    {deckMode === m ? "✓ " : ""}
                    {x.deckModes[m]}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block text-sm">
              <span className="kicker text-mint">{c.bestOf}</span>
              <select key={`bo-${rulesKey}`} name="best_of" defaultValue={rules.best_of} disabled={lockRules} className={inputCls}>
                {BEST_OF_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {bestOfLabel(x, b)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {deckMode === "conquest" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-pale-muted">{c.conquestDecks}</span>
                <input key={`cd-${rulesKey}`} type="number" name="conquest_decks" min={CONQUEST_DECKS_RANGE.min} max={CONQUEST_DECKS_RANGE.max} defaultValue={rules.conquest_decks} disabled={lockRules} className={inputCls} />
              </label>
              <label className="block text-sm">
                <span className="text-pale-muted">{c.conquestMin}</span>
                <input key={`cm-${rulesKey}`} type="number" name="conquest_min_different" min={0} max={13} defaultValue={rules.conquest_min_different} disabled={lockRules} className={inputCls} />
              </label>
            </div>
          ) : null}

          {/* Formato (09/11/2026): eliminazione diretta, svizzera con la Top facoltativa, gironi con la fase finale; sideboard */}
          {fl ? (
            <fieldset className="grid gap-4 rounded-xl border-2 border-sky/60 p-4">
              <legend className="kicker px-1 text-mint">{fl.formFormat}</legend>
              {!lockRules ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button type="button" onClick={applySwiss} className="btn btn-gold text-xs">
                    {fl.preset}
                  </button>
                  <span className="text-xs text-pale-muted">{swissApplied ? fl.presetApplied : fl.presetHint}</span>
                </div>
              ) : null}
              {!lockRules && dl ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button type="button" onClick={applyDe} className="btn btn-gold text-xs">
                    {dl.preset}
                  </button>
                  <span className="text-xs text-pale-muted">{deApplied ? dl.presetApplied : dl.presetHint}</span>
                </div>
              ) : null}
              <div className="flex flex-wrap gap-2">
                {(dl ? (["single_elim", "swiss", "groups", "double_elim"] as const) : (["single_elim", "swiss", "groups"] as const)).map((f) => (
                  <label key={f} className={`${choiceCls} ${format === f ? "is-on" : ""}`}>
                    <input type="radio" name="format" value={f} checked={format === f} onChange={() => setFormat(f)} disabled={lockRules} className="sr-only" />
                    {format === f ? "✓ " : ""}
                    {x.formats[f]}
                  </label>
                ))}
              </div>
              <p className="text-xs text-pale-muted">{fl.formFormatHint}</p>
              {format === "swiss" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="text-pale-muted">{fl.formSwissRounds}</span>
                    <select key={`sr-${rulesKey}`} name="swiss_rounds" defaultValue={rules.swiss_rounds ?? ""} disabled={lockRules} className={inputCls}>
                      <option value="">{fl.formSwissRoundsAuto}</option>
                      {Array.from({ length: SWISS_ROUNDS_RANGE.max - SWISS_ROUNDS_RANGE.min + 1 }, (_, i) => i + SWISS_ROUNDS_RANGE.min).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <span className="mt-1 block text-xs text-pale-muted">{fl.formSwissRoundsHint}</span>
                  </label>
                  <label className="block text-sm">
                    <span className="text-pale-muted">{fl.formSwissTop}</span>
                    <select key={`st-${rulesKey}`} name="top_cut" defaultValue={rules.top_cut ?? ""} onChange={(e) => setTopCut(e.target.value ? Number(e.target.value) : null)} disabled={lockRules} className={inputCls}>
                      <option value="">{fl.formSwissTopNone}</option>
                      {TOP_CUTS.map((n) => (
                        <option key={n} value={n}>
                          {fill(fl.formSwissTopOption, { n })}
                        </option>
                      ))}
                    </select>
                    <span className="mt-1 block text-xs text-pale-muted">{fl.formSwissTopHint}</span>
                  </label>
                </div>
              ) : null}
              {format === "groups" ? (
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="block text-sm">
                    <span className="text-pale-muted">{fl.formGroupSize}</span>
                    <input key={`gs-${rulesKey}`} type="number" name="group_size" min={GROUP_SIZE_RANGE.min} max={GROUP_SIZE_RANGE.max} defaultValue={rules.group_size ?? GROUP_SIZE_RANGE.default} disabled={lockRules} className={inputCls} />
                  </label>
                  <label className="block text-sm">
                    <span className="text-pale-muted">{fl.formGroupAdvance}</span>
                    <input key={`ga-${rulesKey}`} type="number" name="group_advance" min={GROUP_ADVANCE_RANGE.min} max={GROUP_ADVANCE_RANGE.max} defaultValue={rules.group_advance ?? GROUP_ADVANCE_RANGE.default} disabled={lockRules} className={inputCls} />
                  </label>
                  <label className="block text-sm">
                    <span className="text-pale-muted">{fl.formGroupSeeding}</span>
                    <select key={`gd-${rulesKey}`} name="group_seeding" defaultValue={rules.group_seeding ?? "snake"} disabled={lockRules} className={inputCls}>
                      <option value="snake">{fl.seedingSnake}</option>
                      <option value="random">{fl.seedingRandom}</option>
                    </select>
                  </label>
                  <p className="text-xs text-pale-muted sm:col-span-3">{fl.formGroupHint}</p>
                </div>
              ) : null}
              {format === "double_elim" && dl ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="text-pale-muted">{dl.formPools}</span>
                    <select key={`dp-${rulesKey}`} name="de_pools" defaultValue={rules.de_pools ?? DE_POOLS_RANGE.default} disabled={lockRules} className={inputCls}>
                      {Array.from({ length: DE_POOLS_RANGE.max - DE_POOLS_RANGE.min + 1 }, (_, i) => i + DE_POOLS_RANGE.min).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <span className="mt-1 block text-xs text-pale-muted">{dl.formPoolsHint}</span>
                  </label>
                  <label className="block text-sm">
                    <span className="text-pale-muted">{dl.formQualify}</span>
                    <select key={`dq-${rulesKey}`} name="de_qualify" defaultValue={rules.de_qualify ?? DE_QUALIFY_DEFAULT} disabled={lockRules} className={inputCls}>
                      {DE_QUALIFY_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                          {fill(dl.formQualifyOption, { n })}
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="text-xs text-pale-muted sm:col-span-2">{dl.formHint}</p>
                  <label className="flex items-start gap-2 text-sm sm:col-span-2">
                    <input type="checkbox" name="de_qualifier" checked={deQualifier} onChange={(e) => setDeQualifier(e.target.checked)} disabled={lockRules} className="mt-1 accent-mint" />
                    <span>
                      <span className="font-semibold text-pale">{dl.formQualifier}</span>
                      <span className="mt-0.5 block text-xs text-pale-muted">{dl.formQualifierHint}</span>
                    </span>
                  </label>
                </div>
              ) : null}
              {format !== "single_elim" && sl ? (
                <label className="flex items-start gap-2 text-sm">
                  <input
                    key={`fh-${rulesKey}-${format}-${deQualifier ? 1 : 0}`}
                    type="checkbox"
                    name="top_cut_hold"
                    defaultChecked={rules.top_cut_hold && !(format === "double_elim" && deQualifier)}
                    disabled={lockRules || (format === "swiss" && topCut === null) || (format === "double_elim" && deQualifier)}
                    className="mt-1 accent-mint"
                  />
                  <span>
                    <span className="font-semibold text-pale">{sl.formHold}</span>
                    <span className="mt-0.5 block text-xs text-pale-muted">{sl.formHoldHint}</span>
                  </span>
                </label>
              ) : null}
              <label className="block text-sm sm:max-w-xs">
                <span className="text-pale-muted">{fl.formSideboard}</span>
                <select key={`sb-${rulesKey}`} name="sideboard" defaultValue={rules.sideboard ?? ""} disabled={lockRules} className={inputCls}>
                  <option value="">{fl.formSideboardOff}</option>
                  {Array.from({ length: SIDEBOARD_RANGE.max - SIDEBOARD_RANGE.min + 1 }, (_, i) => i + SIDEBOARD_RANGE.min).map((n) => (
                    <option key={n} value={n}>
                      {fill(fl.formSideboardOption, { n })}
                    </option>
                  ))}
                </select>
              </label>
              <p className="-mt-2 text-xs text-pale-muted">{fl.formSideboardHint}</p>
            </fieldset>
          ) : null}

          {/* Regole del torneo (05/10/2026): finale, check-in e lista d'attesa, liste segrete, assenza */}
          <fieldset className="grid gap-4 rounded-xl border-2 border-sky/60 p-4">
            <legend className="kicker px-1 text-mint">{c.rulesTitle}</legend>
            {!lockRules ? (
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={applyCrimson} className="btn btn-gold text-xs">
                  {c.crimsonPreset}
                </button>
                <span className="text-xs text-pale-muted">{presetApplied ? c.crimsonApplied : c.crimsonPresetHint}</span>
              </div>
            ) : null}
            {!lockRules && sl ? (
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={applyBrackets} className="btn btn-gold text-xs">
                  {sl.preset}
                </button>
                <span className="text-xs text-pale-muted">{bracketsApplied ? sl.presetApplied : sl.presetHint}</span>
              </div>
            ) : null}
            {sl && format === "single_elim" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="text-pale-muted">{sl.formTopCut}</span>
                  <select
                    key={`tc-${rulesKey}`}
                    name="top_cut"
                    defaultValue={rules.top_cut ?? ""}
                    onChange={(e) => setTopCut(e.target.value ? Number(e.target.value) : null)}
                    disabled={lockRules}
                    className={inputCls}
                  >
                    <option value="">{sl.formTopCutNone}</option>
                    {TOP_CUTS.map((n) => (
                      <option key={n} value={n}>
                        {fill(sl.formTopCutOption, { n })}
                      </option>
                    ))}
                  </select>
                  <span className="mt-1 block text-xs text-pale-muted">{sl.formTopCutHint}</span>
                </label>
                <label className="flex items-start gap-2 self-center text-sm">
                  <input key={`th-${rulesKey}`} type="checkbox" name="top_cut_hold" defaultChecked={rules.top_cut_hold} disabled={lockRules || topCut === null} className="mt-1 accent-mint" />
                  <span>
                    <span className="font-semibold text-pale">{sl.formHold}</span>
                    <span className="mt-0.5 block text-xs text-pale-muted">{sl.formHoldHint}</span>
                  </span>
                </label>
              </div>
            ) : null}
            {sl && deckMode === "conquest" ? (
              <label className="flex items-start gap-2 text-sm">
                <input key={`db-${rulesKey}`} type="checkbox" name="deck_ban" defaultChecked={rules.deck_ban} disabled={lockRules} className="mt-1 accent-mint" />
                <span>
                  <span className="font-semibold text-pale">{sl.formDeckBan}</span>
                  <span className="mt-0.5 block text-xs text-pale-muted">{sl.formDeckBanHint}</span>
                </span>
              </label>
            ) : null}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-pale-muted">{c.finalBestOf}</span>
                <select key={`fb-${rulesKey}`} name="final_best_of" defaultValue={rules.final_best_of ?? ""} disabled={lockRules} className={inputCls}>
                  <option value="">{c.finalSame}</option>
                  {BEST_OF_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {bestOfLabel(x, b)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                <span className="text-pale-muted">{c.noShow}</span>
                <input key={`ns-${rulesKey}`} type="number" name="no_show_minutes" min={NO_SHOW_RANGE.min} max={NO_SHOW_RANGE.max} placeholder={c.noShowOff} defaultValue={rules.no_show_minutes ?? ""} disabled={lockRules} className={inputCls} />
                <span className="mt-1 block text-xs text-pale-muted">{c.noShowHint}</span>
              </label>
            </div>
            <label className="flex items-start gap-2 text-sm">
              <input key={`ci-${rulesKey}`} type="checkbox" name="checkin" defaultChecked={rules.checkin} disabled={lockRules} className="mt-1 accent-mint" />
              <span>
                <span className="font-semibold text-pale">{c.checkin}</span>
                <span className="mt-0.5 block text-xs text-pale-muted">{c.checkinHint}</span>
              </span>
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input key={`hd-${rulesKey}`} type="checkbox" name="hidden_decklists" defaultChecked={rules.hidden_decklists} disabled={lockRules} className="mt-1 accent-mint" />
              <span>
                <span className="font-semibold text-pale">{c.hiddenDecklists}</span>
                <span className="mt-0.5 block text-xs text-pale-muted">{c.hiddenDecklistsHint}</span>
              </span>
            </label>
          </fieldset>
        </div>
      </fieldset>

      {!edit ? (
        <div className="grid gap-3 border-t border-sky/40 pt-5">
          {canList && listed && visibility === "public" ? <p className="text-xs text-pale">{c.listedDefault}</p> : null}
          <p className="text-xs text-pale-muted">{c.consent}</p>
          {submitRow(true)}
        </div>
      ) : null}

      {/* ---------- Altre opzioni: chiuse (aperte in modifica) ---------- */}
      <details open={moreOpen} onToggle={(e) => setMoreOpen(e.currentTarget.open)} className="group rounded-xl border-2 border-sky bg-night-2/50">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0">
            <span className="block font-display text-base font-extrabold text-chalk">{c.more}</span>
            <span className="mt-0.5 block text-xs text-pale-muted">{c.moreHint}</span>
          </span>
          <span aria-hidden="true" className="shrink-0 font-mono text-lg text-sky transition-transform group-open:rotate-180">
            ▾
          </span>
        </summary>

        <div className="grid gap-6 border-t border-sky/40 p-4 sm:p-5">
          <fieldset>
            <legend className="kicker text-mint">{c.cover}</legend>
            <p className="mt-1 text-xs text-pale-muted">{c.coverHint}</p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {shownCovers.map((p, i) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setCover(p)}
                  className={`relative aspect-[16/7] overflow-hidden rounded-lg border-2 ${cover === p ? "border-mint shadow-mint" : "border-sky"}`}
                  aria-pressed={cover === p}
                  aria-label={`${c.cover} ${i + 1}`}
                >
                  {/* miniature ridimensionate da next/image: prima si scaricavano le 20 immagini a piena risoluzione */}
                  <Image src={p} alt="" fill sizes="(min-width: 640px) 200px, 45vw" className="object-cover" />
                  {cover === p ? <span className="absolute right-1 top-1 rounded bg-mint px-1.5 font-mono text-[11px] font-bold text-ink">✓</span> : null}
                </button>
              ))}
            </div>
            {COVER_PRESETS.length > COVERS_SHOWN ? (
              <button type="button" onClick={() => setAllCovers((v) => !v)} className="link-mint mt-2 text-sm" aria-expanded={allCovers}>
                {allCovers ? c.showFewerCovers : fill(c.showAllCovers, { n: COVER_PRESETS.length })}
              </button>
            ) : null}
            {canList ? (
              <div className="mt-4 rounded-lg border border-sky bg-night-2/70 p-3">
                <p className="text-sm font-semibold text-pale">{c.coverUpload}</p>
                <p className="mt-1 text-xs text-pale-muted">{c.coverSpecs}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {/* input file nascosto: il bottone è l'etichetta, così si vede anche sul fondo notte */}
                  <label className={`btn btn-ink text-xs has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-mint ${uploading ? "opacity-60" : "cursor-pointer"}`}>
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} disabled={uploading} />
                    {uploading ? c.coverUploading : c.coverUploadButton}
                  </label>
                  {uploaded && !uploading ? (
                    <>
                      <span className="text-xs text-good">✓ {c.coverUploaded}</span>
                      <button type="button" onClick={() => setCover(DEFAULT_COVER)} className="btn btn-ghost !px-2 !py-1 text-[11px]">
                        {c.coverRemove}
                      </button>
                    </>
                  ) : null}
                  {uploadError ? (
                    <span role="alert" className="text-xs text-error">
                      {x.errors.uploadFailed}
                    </span>
                  ) : null}
                </div>
                {uploaded ? (
                  <div className="mt-3 aspect-[16/7] max-w-sm overflow-hidden rounded-lg border-2 border-mint">
                    {/* copertina caricata nello Storage (dominio esterno): immagine semplice */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cover} alt="" className="h-full w-full object-cover" />
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="mt-2 text-xs text-pale-muted">{c.coverLocked}</p>
            )}
          </fieldset>

          <label className="block text-sm">
            <span className="kicker text-mint">{c.description}</span>
            <textarea name="description" rows={5} maxLength={2000} defaultValue={initial?.description ?? ""} className={inputCls} />
            <span className="mt-1 block text-xs text-pale-muted">{c.descriptionHint}</span>
          </label>
          <label className="block text-sm">
            <span className="kicker text-mint">{c.rules}</span>
            <textarea name="rules" rows={5} maxLength={2000} defaultValue={initial?.rules ?? ""} className={inputCls} />
            <span className="mt-1 block text-xs text-pale-muted">{c.rulesHint}</span>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="kicker text-mint">{c.discord}</span>
              <input name="discord_url" type="url" placeholder="https://discord.gg/…" maxLength={200} defaultValue={initial?.discord_url ?? ""} className={inputCls} />
              <span className="mt-1 block text-xs text-pale-muted">{c.discordHint}</span>
            </label>
            <label className="block text-sm">
              <span className="kicker text-mint">{c.lang}</span>
              <select name="lang" defaultValue={initial?.lang ?? locale} className={inputCls}>
                {locales.map((l) => (
                  <option key={l} value={l}>
                    {localeNames[l]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {feeText ? (
            <fieldset className="grid gap-4 rounded-xl border-2 border-sky/60 p-4">
              <legend className="kicker px-1 text-mint">{feeText.fee.formTitle}</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="kicker text-mint">{feeText.fee.fee}</span>
                  <input name="entry_fee" maxLength={ENTRY_FEE_MAX} placeholder={feeText.fee.feePlaceholder} defaultValue={initial?.entry_fee ?? ""} autoComplete="off" className={inputCls} />
                  <span className="mt-1 block text-xs text-pale-muted">{feeText.fee.feeHint}</span>
                </label>
                <label className="block text-sm">
                  <span className="kicker text-mint">{feeText.fee.paypal}</span>
                  <input name="paypal_url" type="text" inputMode="url" spellCheck={false} maxLength={PAYPAL_URL_MAX} placeholder="https://paypal.me/…" defaultValue={initial?.paypal_url ?? ""} autoComplete="off" className={inputCls} />
                </label>
              </div>
              <p className="rounded-lg border border-gold bg-gold/10 p-3 text-xs text-pale">{feeText.fee.paypalHint}</p>
            </fieldset>
          ) : null}

          <fieldset>
            <legend className="kicker text-mint">{c.visibility}</legend>
            {/* chi ha il tag trova in cima la casella del calendario, già spuntata */}
            {canList && visibility === "public" ? (
              <label className="mt-2 flex items-start gap-3 rounded-lg border border-sky bg-night/60 p-3 text-sm text-pale">
                <input type="checkbox" name="listed" checked={listed} onChange={(e) => setListed(e.target.checked)} className="mt-1 h-4 w-4 accent-mint" />
                <span>
                  <span className="font-semibold text-chalk">{c.listed}</span>
                  <span className="block text-xs text-pale-muted">{c.listedHint}</span>
                </span>
              </label>
            ) : null}
            <div className="mt-3 flex flex-wrap gap-2">
              {VISIBILITIES.map((v) => (
                <label key={v} className={`${choiceCls} ${visibility === v ? "is-on" : ""}`}>
                  <input type="radio" name="visibility" value={v} checked={visibility === v} onChange={() => setVisibility(v)} className="sr-only" />
                  {visibility === v ? "✓ " : ""}
                  {x.visibilities[v]}
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-pale-muted">{c.visibilityHint}</p>
            {visibility === "private" ? (
              <p className="mt-3 rounded-lg border border-sky bg-night-2/70 p-3 text-xs text-pale-muted">{c.listedPrivate}</p>
            ) : !canList ? (
              <p className="mt-3 rounded-lg border border-sky bg-night-2/70 p-3 text-xs text-pale-muted">
                {c.listedLocked}{" "}
                {contactEmail ? (
                  <>
                    {howToBefore}
                    <a className="link-mint" href={`mailto:${contactEmail}?subject=${encodeURIComponent("OriginsMeta tag")}`}>
                      {contactEmail}
                    </a>
                    {howToAfter ?? ""}
                  </>
                ) : null}
              </p>
            ) : null}
          </fieldset>

          {/* in creazione un secondo tasto in fondo, per chi ha compilato le opzioni e non vuole risalire */}
          {!edit ? submitRow(false) : null}
        </div>
      </details>

      {edit ? submitRow(true) : null}
    </form>
  );
}
