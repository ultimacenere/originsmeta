"use client";

import Link from "@/components/IntentLink";
import { useCallback, useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState, useTransition, type ReactNode } from "react";
import type { BuilderMeta } from "@/app/api/builder/meta/route";
import type { BuilderExtras } from "@/lib/builderExtras";
import type { LegendaryStats } from "@/lib/community/builderMeta";
import { RULES, byPoolOrder, emptyDeck, isComplete, maxSharedFor, sharedBaseCards, validateConquest, validateConquestShared, validateDeck, type BuilderCard, type DeckState } from "@/lib/deckrules";
import { OM_PREFIX, baseKey, decodeGameCode, hasGameCode, decodeOmCode, encodeGameCode, encodeOmCode, parseTextList, toTextList } from "@/lib/deckcode";
import { cleanDeckLinkName, decodeDeckLink, deckLinkPath, encodeDeckLink } from "@/lib/deckLink";
import { CURVE_MAX, addDraft, deckDiff, deckSlugs, deckSummary, isChanged, isPlayable, parseDrafts, viewCard, type Draft, type ViewCard } from "@/lib/builderTools";
import { BUILDER_STORAGE_KEY, PENDING_PUBLISH_KEY } from "@/lib/community/types";
import { saveDeckPrivate, type ActionState } from "@/lib/community/actions";
import type { PoolType } from "@/lib/cardSearch";
import type { GameCardLang } from "@/game-card/model";
import { legendaryParam, trackEvent } from "@/lib/analytics";
import { convertCents, formatMoney } from "@/lib/market/market";
import { supabaseBrowser } from "@/lib/supabase/client";
import { supabaseEnabled } from "@/lib/supabase/env";
import { DECK_SLUG_RE, deckSaveCardsHref } from "@/lib/community/deckVersions";
import { DECK_SET_MIN_DIFFERENT, DECK_SET_PENDING_KEY, joinSetCodes, splitSetCodes } from "@/lib/community/deckSets";
import type { DeckVersionLabels } from "@/lib/deckVersionLabels";
import { THEORY_PATH, THEORY_STORAGE_KEY } from "@/lib/theoryCraftPaths";
import { CompareDialog, DraftsDialog, MarketDialog, ShareDialog, letter } from "./builder/dialogs";
import { CardFace, Modal, Peek, cardSpeech, changeText, fill } from "./builder/parts";
import { Pool } from "./builder/Pool";
import s from "./builder/builder.module.css";
import { GameCardFace } from "./GameCard";
import { useMarketCurrency } from "./market/currency";

/*
  Il deck builder: tutto il mazzo in vista a carte intere e il pool accanto (15/12/2026, richieste di MagicOfHands). Qui
  stanno lo stato e la logica (ripristino, salvataggio nel browser e nel profilo, pubblicazione, tornei); il pool, le
  finestre e il disegno delle carte sono in ./builder.
*/

type Issues = {
  missingLegendary: string;
  tooFewCards: string;
  tooManyCards: string;
  duplicateCard: string;
  hasCustom: string;
  duplicateLegendary: string;
  tooSimilar: string;
};

export type BuilderLabels = {
  deckTitle: string;
  deckName: string;
  deckNamePlaceholder: string;
  legendarySlot: string;
  pickLegendary: string;
  pool: string;
  poolHint: string;
  searchPool: string;
  /** segnaposto della ricerca: dice che si cerca anche nel testo della carta (feedback del 24/09/2026) */
  searchPoolHint: string;
  filterType: string;
  filterCost: string;
  /** sotto i filtri, solo mentre si filtra: "{n} carte", il singolare e il pool vuoto */
  poolCount: string;
  poolCountOne: string;
  poolEmpty: string;
  clearFilters: string;
  all: string;
  remove: string;
  curve: string;
  valid: string;
  invalid: string;
  issues: Issues;
  customTitle: string;
  customHint: string;
  customName: string;
  customCost: string;
  customLegendary: string;
  customAdd: string;
  /* importazione */
  importQuestion: string;
  importPlaceholder: string;
  importTitle: string;
  importOk: string;
  importUnknown: string;
  importError: string;
  teachTitle: string;
  teachHint: string;
  teachSend: string;
  restored: string;
  undoLink: string;
  /* i quattro tasti: Pubblica sul sito, Salva privato, Condividi, Svuota mazzo */
  publish: string;
  /** sotto i tasti quando il mazzo non è completo: pubblicare e salvare nel profilo richiedono Leggendaria + 12 carte */
  completeHint: string;
  publishLoginHint: string;
  /** testo del lucchetto sui tasti che richiedono l'accesso (letto dai lettori di schermo) */
  loginRequired: string;
  savePrivate: string;
  savingPrivate: string;
  savedPrivate: string;
  saved: string;
  viewProfile: string;
  savePrivateErrors: Record<string, string>;
  /* finestra "Condividi" (note del 22/09/2026): link, codice del gioco, lista in testo */
  share: string;
  shareTitle: string;
  shareLink: string;
  shareGame: string;
  shareText: string;
  shareNative: string;
  copyLink: string;
  copyGame: string;
  copyText: string;
  copied: string;
  close: string;
  exportGameMissing: string;
  clear: string;
  autosaved: string;
  /* Conquest */
  minDifferent: string;
  distinctLegendaries: string;
  shared: string;
  deckLabel: string;
  typeUnit: string;
  typeSpell: string;
  typeLegendary: string;
  /** didascalia sotto i pulsanti del tipo: che cosa sono unità e magie */
  typeHint: string;
  /** filtro per allineamento del pool (suggerimento di Trunk, 10/10/2026) */
  filterAlignment: string;
  alignGood: string;
  alignNeutral: string;
  alignEvil: string;
  /** riga sotto le carte che ne creano altre: "{creates}: Pumpkin" */
  creates: string;
};

/** `format` (15/12/2026): "event" = il torneo a due mazzi senza carte in comune; manca nei salvataggi di prima */
type Persisted = { mode: "single" | "tournament"; format?: "event"; active: number; decks: DeckState[]; keyMap: Record<string, string> };
/** Scelte di chi guarda, a parte dai mazzi: valori della patch annunciata e carte per riga. */
type View = { next: boolean; per: number | null };

/** Esito di "Salva privato", legato al codice del mazzo salvato: se il mazzo cambia, il messaggio sparisce. */
type SaveResult = { code: string; ok: true; href: string } | { code: string; ok: false; error: string };

/**
 * Lucchetto dei tasti che richiedono un account (Pierluigi, 23/09/2026: "chiunque può creare un deck, solo chi è
 * registrato può salvarlo: se non sei registrato i tasti pubblica e salva devono essere con un lucchetto").
 * Disegno per chi vede, testo per chi ascolta: il simbolo è nascosto ai lettori di schermo e al suo posto passa
 * "Serve l'accesso", che entra nel nome del tasto.
 */
function Lock({ label }: { label: string }) {
  return (
    <>
      <span aria-hidden="true">🔒</span>
      <span className="sr-only">{label}. </span>
    </>
  );
}

/** Salvataggio del browser: null se manca, se è illeggibile o se lo storage è bloccato (finestra privata). */
function readSaved(key: string): Persisted | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const p = JSON.parse(raw) as Persisted | null;
    return p && typeof p === "object" ? p : null;
  } catch {
    return null;
  }
}

const isEmptyDeck = (d: Partial<DeckState> | null | undefined) => !d || (!d.legendary && !d.cards?.length);
const sameDeck = (a: Partial<DeckState>, b: DeckState) => encodeOmCode({ ...emptyDeck(), ...a }) === encodeOmCode(b);

/** Regole imposte da un torneo (Tournament Organizer): modalità, numero di mazzi e carte diverse non modificabili, memoria separata. */
export type BuilderPreset = { mode: "single" | "tournament"; deckCount: number; minDifferent: number; storageKey: string };
export type SubmitLabels = { submit: string; submitting: string; saved: string; incomplete: string; errors: Record<string, string> };
/** "Pubblica i 3 mazzi" della modalità Torneo (Mazzi torneo, 04/10/2026): pagina di pubblicazione, testo del tasto e riga che dice che cosa manca. */
export type SetPublish = { href: string; label: string; hint: string };
/** Theory craft (29/10/2026): pastiglia delle carte non ancora nel gioco e filtro del pool "Nel gioco / Non nel gioco". */
export type TheoryBuilderLabels = { pill: string; filter: string; filterAll: string; filterGame: string; filterTheory: string };
type Dialog = "share" | "compare" | "drafts" | "market" | "import";

export function DeckBuilder({
  pool,
  labels,
  contactEmail,
  shareBase,
  publishHref,
  locale: localeProp,
  preset,
  onSubmit,
  submitLabels,
  updateLabels,
  setPublish,
  theory,
  theoryRedirect,
  extras,
  heading,
}: {
  pool: BuilderCard[];
  labels: BuilderLabels;
  contactEmail: string;
  shareBase: string;
  /** pagina "Pubblica sul sito": riceve il mazzo nell'hash (#OM1…) */
  publishHref: string;
  /** lingua della pagina, per "Salva privato" e per l'accesso; se manca si ricava da `publishHref` (/it/…) */
  locale?: string;
  preset?: BuilderPreset;
  /** consegna dei codici al torneo (Server Action): sostituisce il bottone "Pubblica" */
  onSubmit?: (codes: string[]) => Promise<{ error?: string; ok?: boolean }>;
  submitLabels?: SubmitLabels;
  /** testi della modalità aggiornamento (?update=<slug>, blocco VERSIONI del 30/09/2026); senza, la modalità non c'è */
  updateLabels?: DeckVersionLabels["builder"];
  /** in modalità Torneo il tasto principale pubblica i tre mazzi insieme come mazzo torneo (04/10/2026); senza, resta "Pubblica" */
  setPublish?: SetPublish;
  /** Theory craft (29/10/2026): il pool ha anche le carte non ancora nel gioco (`theory` delle carte), il browser salva a parte */
  theory?: TheoryBuilderLabels;
  /**
   * Nel deck builder di sempre: un link con carte non ancora nel gioco (`slugs`) si apre nel Theory craft (`href`), con lo
   * stesso hash e la stessa query (?draft, ?update). Così ogni "Apri nel deck builder" di un mazzo theory craft funziona.
   */
  theoryRedirect?: { href: string; slugs: string[] };
  /** testi nuovi, patch annunciata, torneo a due mazzi (src/lib/builderExtras.ts) */
  extras: BuilderExtras;
  /** titolo della pagina, sulla stessa riga delle scelte: così il mazzo comincia più in alto */
  heading?: ReactNode;
}) {
  const ui = extras.ui;
  const count = preset?.deckCount ?? 3;
  const locked = Boolean(preset);
  const storageKey = preset?.storageKey ?? (theory ? THEORY_STORAGE_KEY : BUILDER_STORAGE_KEY);
  /** copia dei mazzi del browser quando un link li sostituisce: "Torna al mazzo di prima" */
  const backupKey = `${storageKey}.prev`;
  const viewKey = `${storageKey}.view`;
  const draftsKey = `${storageKey}.drafts`;
  const locale = localeProp ?? (publishHref.split("/")[1] || "en");
  const indices = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  const [mode, setMode] = useState<"single" | "tournament">(preset?.mode ?? "single");
  const [eventOn, setEventOn] = useState(false);
  /** il torneo a due mazzi non è ancora finito (si guarda l'orologio solo nel browser) */
  const [eventOpen, setEventOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [decks, setDecks] = useState<DeckState[]>(() => Array.from({ length: count }, () => emptyDeck()));
  const [keyMap, setKeyMap] = useState<Record<string, string>>({});
  /* regole Conquest del builder (13/10/2026): carte base al massimo in comune e Leggendarie diverse come regola a parte;
     un torneo (preset) le fissa dal suo minimo di carte uniche diverse */
  const [maxShared, setMaxShared] = useState<number>(maxSharedFor(preset?.minDifferent ?? RULES.conquestMinDifferent));
  const [distinctLegendaries, setDistinctLegendaries] = useState(true);
  const [submitState, setSubmitState] = useState<"idle" | "saved" | string>("idle");
  const [submitting, startSubmit] = useTransition();
  const [type, setType] = useState<PoolType>("all");
  /** valori della patch annunciata al posto di quelli di oggi */
  const [next, setNext] = useState(false);
  const [per, setPer] = useState<number | null>(null);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [meta, setMeta] = useState<BuilderMeta | null>(null);
  const [stats, setStats] = useState<Record<string, LegendaryStats>>({});
  /** sul telefono: il pannello del mazzo aperto per intero */
  const [open, setOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [toast, setToast] = useState("");
  const [importText, setImportText] = useState("");
  /** messaggio nella finestra "Importa": `bad` per gli errori (codice illeggibile, nessuna carta riconosciuta) */
  const [notice, setNotice] = useState<{ text: string; bad: boolean } | null>(null);
  const [unknownKeys, setUnknownKeys] = useState<string[]>([]);
  const [teach, setTeach] = useState<Record<string, string>>({});
  const [customName, setCustomName] = useState("");
  const [customCost, setCustomCost] = useState("");
  const [customLegendary, setCustomLegendary] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [hasBackup, setHasBackup] = useState(false);
  const [autoSaved, setAutoSaved] = useState(false);
  const [gameCode, setGameCode] = useState<{ sig: string; code: string } | null>(null);
  const [saveResult, setSaveResult] = useState<SaveResult | null>(null);
  const [saving, startSave] = useTransition();
  const restoredOnce = useRef(false);
  /** modifiche non ancora scritte nel browser: senza, niente scrittura (neanche alla chiusura della scheda) */
  const dirty = useRef(false);
  /** primo giro del salvataggio automatico dopo il ripristino: lo stato è quello appena letto, non una modifica */
  const firstAutosave = useRef(true);
  /** ritorno dall'accesso partito da "Salva privato": il salvataggio riparte da solo */
  const pendingSave = useRef(false);
  /** mazzo privato aperto da /account (?draft=): id della riga e casella in cui si è aperto */
  const draftLink = useRef<{ id: string; slot: number } | null>(null);
  /** Aggiornamento delle carte di un mazzo pubblicato (?update=<slug>, 30/09/2026): slug del mazzo e casella in cui si
   *  lavora. Il tasto principale di quella casella porta alla pagina di modifica con le carte nuove, invece di "Pubblica".
   *  `update` resta nell'indirizzo: dopo un ricaricamento la modalità riparte sulla casella attiva. */
  const [updating, setUpdating] = useState<{ slug: string; slot: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const slotsRef = useRef<HTMLDivElement>(null);
  /** carta del mazzo che si sta trascinando: lasciata sul pool, esce dal mazzo */
  const dragged = useRef<string | null>(null);
  /** il pool mostra le Leggendarie perché si è toccato il loro posto vuoto: scelta una, si torna a tutte le carte */
  const askedLegendary = useRef(false);
  const toastTimer = useRef(0);
  const currency = useMarketCurrency(locale);

  const say = useCallback((text: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(text);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  /* Il guscio arriva in fondo alla finestra: serve sapere dove comincia. Sulle pagine con un'introduzione lunga non si
     sottrae tutto, altrimenti resterebbe una striscia. */
  useLayoutEffect(() => {
    const measure = () => {
      const top = (shellRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
      rootRef.current?.style.setProperty("--builder-top", `${Math.round(Math.min(top, window.innerHeight * 0.34))}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const deck = decks[active];

  /* Accesso: pubblicare e salvare nel profilo richiedono un account; builder, link e codici restano liberi. */
  const [loggedIn, setLoggedIn] = useState<boolean | null>(supabaseEnabled ? null : false);
  useEffect(() => {
    const sb = supabaseBrowser();
    if (!sb) return;
    let alive = true;
    sb.auth.getSession().then(({ data }) => {
      if (alive) setLoggedIn(Boolean(data.session));
    });
    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange((_event, session) => {
      if (alive) setLoggedIn(Boolean(session));
    });
    return () => {
      alive = false;
      subscription.unsubscribe();
    };
  }, []);

  const showNext = next && Boolean(extras.announced);
  const views = useMemo(() => pool.map((c) => viewCard(c, showNext)), [pool, showNext]);
  const bySlug = useMemo(() => new Map<string, ViewCard>([...decks.flatMap((d) => d.customCards), ...views].map((c) => [c.slug, c])), [views, decks]);
  const lookup = useCallback((slug: string) => bySlug.get(slug), [bySlug]);

  const applySaved = useCallback(
    (p: Persisted, activeOverride?: number) => {
      if (Array.isArray(p.decks) && p.decks.length) setDecks(Array.from({ length: count }, (_, i) => ({ ...emptyDeck(), ...(p.decks[i] ?? {}) })));
      if (!locked && (p.mode === "single" || p.mode === "tournament")) setMode(p.mode);
      if (!locked) setEventOn(p.format === "event");
      const a = activeOverride ?? p.active;
      if (typeof a === "number") setActive(Math.min(count - 1, Math.max(0, a)));
      if (p.keyMap && typeof p.keyMap === "object") setKeyMap(p.keyMap);
    },
    [count, locked],
  );

  /* --- ripristino da link (#OM1… o ?deck=OM1…) o dal browser: una volta, dopo l'idratazione (sul server non c'è storage).
         Il ref evita il secondo giro dello Strict Mode, che dopo la pulizia dell'indirizzo rimetterebbe il vecchio mazzo. --- */
  /* eslint-disable react-hooks/set-state-in-effect -- lettura una tantum di indirizzo e localStorage al montaggio */
  useEffect(() => {
    if (restoredOnce.current) return;
    restoredOnce.current = true;
    const saved = readSaved(storageKey);
    const ev = extras.event;
    const evOpen = Boolean(ev && Date.now() < Date.parse(`${ev.until}T00:00:00Z`) + 36 * 3_600_000);
    setEventOpen(evOpen);
    let wantNext = false;
    try {
      const v = JSON.parse(localStorage.getItem(viewKey) ?? "null") as Partial<View> | null;
      wantNext = v?.next === true;
      if (typeof v?.per === "number") setPer(v.per);
      setDrafts(parseDrafts(localStorage.getItem(draftsKey)));
    } catch {
      /* scelte illeggibili: si parte da quelle di sempre */
    }
    // la copia lasciata da un link aperto in una visita precedente resta raggiungibile finché non la si usa o la si scarta
    try {
      if (localStorage.getItem(backupKey)) setHasBackup(true);
    } catch {
      /* storage non disponibile */
    }

    let linked: DeckState | null = null;
    let linkedSet: DeckState[] | null = null;
    let wantTournament = false;
    let updateSlug = "";
    try {
      const url = new URL(window.location.href);
      const params = url.searchParams;
      const hash = url.hash.slice(1);
      // tre mazzi nel link ("Apri i tre mazzi nel deck builder" di un mazzo torneo, 04/10/2026): si aprono tutti e tre
      const setCodes = !locked && count >= 3 ? splitSetCodes(hash) : [];
      if (setCodes.length === 3) {
        const decoded = setCodes.map((c) => decodeOmCode(c));
        if (decoded.every(Boolean)) linkedSet = decoded as DeckState[];
      }
      if (!locked && params.get("mode") === "tournament") wantTournament = true;
      const fromHash = hash.startsWith(OM_PREFIX) && !linkedSet;
      const code = fromHash ? hash : (params.get("deck") ?? "");
      linked = code.startsWith(OM_PREFIX) ? decodeOmCode(code) : null;
      // un mazzo con carte non ancora nel gioco si apre nel Theory craft (29/10/2026), con lo stesso indirizzo dopo il percorso
      if (theoryRedirect && [linked, ...(linkedSet ?? [])].some((d) => d && [d.legendary, ...d.cards].some((x) => x && theoryRedirect.slugs.includes(x)))) {
        window.location.replace(`${theoryRedirect.href}${url.search}${url.hash}`);
        return;
      }
      // un link con la patch annunciata (?patch=next) o con le sue carte si apre con i valori nuovi
      const comes = new Set(pool.filter((c) => c.arriving).map((c) => c.slug));
      if (params.get("patch") === "next" || [linked, ...(linkedSet ?? [])].some((d) => d && deckSlugs(d).some((x) => comes.has(x)))) wantNext = true;
      if (params.get("intent") === "save") pendingSave.current = true;
      // mazzo privato aperto da /account (?draft=<id>): "Salva privato" aggiorna quello invece di crearne un altro
      const draft = params.get("draft") ?? "";
      if (linked && /^[0-9a-f-]{36}$/i.test(draft)) draftLink.current = { id: draft, slot: 0 };
      const upd = params.get("update") ?? "";
      if (!locked && updateLabels && DECK_SLUG_RE.test(upd)) updateSlug = upd;
      // Il mazzo del link passa nello stato (e nel salvataggio automatico): lo si toglie dall'indirizzo, così un
      // ricaricamento non rimette la versione del link sopra le modifiche fatte nel frattempo.
      if (linkedSet || fromHash || params.has("deck") || params.has("intent") || params.has("draft") || params.has("mode") || params.has("patch")) {
        params.delete("mode");
        params.delete("patch");
        params.delete("deck");
        params.delete("intent");
        params.delete("draft");
        const qs = params.toString();
        const clean = `${url.pathname}${qs ? `?${qs}` : ""}${fromHash || linkedSet ? "" : url.hash}`;
        // Qui Next non ha ancora agganciato la cronologia (gli effetti dei figli partono prima dei suoi): lo stato della
        // voce si conserva, se no "indietro" non riapre il builder, e subito dopo si ripete il cambio perché lo sappia
        // anche Next, se no al primo aggiornamento della pagina ("Salva privato") rimette il link nell'indirizzo.
        window.history.replaceState(window.history.state, "", clean);
        window.setTimeout(() => {
          if (window.location.pathname === url.pathname) window.history.replaceState(null, "", clean);
        }, 0);
      }
    } catch {
      /* indirizzo non leggibile: si prosegue con il salvataggio del browser */
    }
    setNext(wantNext);

    if (linkedSet) {
      // il trio prende le prime tre caselle; i mazzi che c'erano restano recuperabili con "Torna al mazzo di prima"
      dirty.current = true;
      const prevDecks = Array.isArray(saved?.decks) ? saved.decks : [];
      if (saved && prevDecks.some((d) => !isEmptyDeck(d)) && !linkedSet.every((d, i) => prevDecks[i] && sameDeck(prevDecks[i], d))) {
        try {
          localStorage.setItem(backupKey, JSON.stringify(saved));
          setHasBackup(true);
        } catch {
          /* storage non disponibile */
        }
      }
      if (saved?.keyMap && typeof saved.keyMap === "object") setKeyMap(saved.keyMap);
      const base = Array.from({ length: count }, (_, i) => ({ ...emptyDeck(), ...(linkedSet[i] ?? prevDecks[i] ?? {}) }));
      setDecks(base);
      setActive(0);
      setMode("tournament");
      say(labels.restored);
      setHydrated(true);
      return;
    }
    if (linked) {
      // lo stato che arriva da un link non è ancora nel browser: il salvataggio automatico lo scrive subito
      dirty.current = true;
      const prevDecks = Array.isArray(saved?.decks) ? saved.decks : [];
      // Il mazzo del link è già tra quelli del browser (per esempio al ritorno dall'accesso): si riapre quello.
      const already = prevDecks.findIndex((d) => !isEmptyDeck(d) && sameDeck(d, linked));
      if (saved && already >= 0) {
        if (draftLink.current) draftLink.current.slot = Math.min(count - 1, already);
        if (updateSlug) setUpdating({ slug: updateSlug, slot: Math.min(count - 1, already) });
        applySaved(saved, already);
        setAutoSaved(true);
        setHydrated(true);
        return;
      }
      // Il link apre il mazzo solo nella casella attiva: le altre (i mazzi B e C del Conquest) restano intatte.
      const slot = Math.min(count - 1, Math.max(0, typeof saved?.active === "number" ? saved.active : 0));
      if (draftLink.current) draftLink.current.slot = slot;
      if (updateSlug) setUpdating({ slug: updateSlug, slot });
      // Se la casella sostituita non era vuota, se ne tiene una copia da ripristinare ("Torna al mazzo di prima").
      if (saved && !isEmptyDeck(prevDecks[slot])) {
        try {
          localStorage.setItem(backupKey, JSON.stringify(saved));
          setHasBackup(true);
        } catch {
          /* storage non disponibile */
        }
      }
      // le chiavi ufficiali insegnate dall'utente restano, anche quando il mazzo arriva da un link
      if (saved?.keyMap && typeof saved.keyMap === "object") setKeyMap(saved.keyMap);
      const base = Array.from({ length: count }, (_, i) => ({ ...emptyDeck(), ...(prevDecks[i] ?? {}) }));
      base[slot] = linked;
      setDecks(base);
      setActive(slot);
      if (!locked && (saved?.mode === "single" || saved?.mode === "tournament")) setMode(saved.mode);
      if (!locked) setEventOn(saved?.format === "event");
      say(labels.restored);
      setHydrated(true);
      return;
    }
    if (updateSlug) setUpdating({ slug: updateSlug, slot: Math.min(count - 1, Math.max(0, typeof saved?.active === "number" ? saved.active : 0)) });
    if (saved) {
      applySaved(saved);
      // i mazzi mostrati sono quelli del browser: sono già salvati
      if (Array.isArray(saved.decks) && saved.decks.some((d) => !isEmptyDeck(d))) setAutoSaved(true);
    }
    // "Pubblica un mazzo torneo" di /decks/tournament apre il builder già in modalità Torneo
    if (wantTournament) {
      setMode("tournament");
      setEventOn(false);
    }
    setHydrated(true);
  }, [labels.restored, storageKey, backupKey, viewKey, draftsKey, count, locked, applySaved, updateLabels, theoryRedirect, extras.event, pool, say]);
  /* eslint-enable react-hooks/set-state-in-effect */

  /* --- salvataggio automatico nel browser (niente più tasto "Salva nel browser") ---
     TRAPPOLA 1: prima del ripristino lo stato è vuoto e salvarlo cancellerebbe i mazzi del browser, quindi
     niente scrittura finché `hydrated` è falso. `writeNow` legge lo stato aggiornato al momento dello scatto.
     TRAPPOLA 2 (verificata nella prova del 22/09): con il builder aperto in due schede, la scheda rimasta ferma
     riscriveva i suoi mazzi vecchi alla chiusura (pagehide) sopra quelli appena modificati nell'altra. Quindi si
     scrive solo se in questa scheda c'è una modifica non ancora salvata (`dirty`). */
  const writeNow = useEffectEvent(() => {
    if (!dirty.current) return;
    try {
      const cur: Persisted = { mode, ...(eventOn ? { format: "event" as const } : {}), active, decks, keyMap };
      localStorage.setItem(storageKey, JSON.stringify(cur));
      dirty.current = false;
      setAutoSaved(true);
    } catch {
      setAutoSaved(false);
    }
  });
  useEffect(() => {
    if (!hydrated) return;
    if (firstAutosave.current) {
      firstAutosave.current = false;
      // il giro del ripristino: si scrive solo se lo stato è arrivato da un link (il ripristino ha segnato `dirty`)
      if (!dirty.current) return;
    } else {
      dirty.current = true;
    }
    const t = window.setTimeout(() => writeNow(), 400);
    return () => window.clearTimeout(t);
  }, [hydrated, decks, mode, eventOn, active, keyMap]);
  /* chiusura della scheda o cambio di pagina prima dei 400 ms: si scrive subito, se c'è qualcosa da scrivere */
  useEffect(() => {
    if (!hydrated) return;
    const flush = () => writeNow();
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(viewKey, JSON.stringify({ next, per } satisfies View));
    } catch {
      /* storage non disponibile */
    }
  }, [hydrated, viewKey, next, per]);

  /* --- suggerimenti e prezzi: una risposta pubblica per tutti; quota e win rate solo con l'accesso (builderMeta.ts) --- */
  useEffect(() => {
    let alive = true;
    fetch("/api/builder/meta")
      .then((r) => (r.ok ? (r.json() as Promise<BuilderMeta>) : null))
      .then((m) => {
        if (alive && m) setMeta(m);
      })
      .catch(() => {
        /* senza suggerimenti il builder funziona lo stesso */
      });
    return () => {
      alive = false;
    };
  }, []);
  const canStats = loggedIn === true || extras.statsOpen;
  const askStats = canStats && deck.legendary && meta?.rank[deck.legendary] && !stats[deck.legendary] ? deck.legendary : "";
  useEffect(() => {
    if (!askStats) return;
    let alive = true;
    fetch(`/api/builder/stats?l=${encodeURIComponent(askStats)}`)
      .then((r) => (r.ok ? (r.json() as Promise<LegendaryStats>) : null))
      .then((r) => {
        if (alive && r) setStats((all) => ({ ...all, [askStats]: r }));
      })
      .catch(() => {
        /* resta l'ordine senza numeri */
      });
    return () => {
      alive = false;
    };
  }, [askStats]);

  /* --- bozze del browser: si rileggono prima di scriverle, un'altra scheda può averne aggiunte --- */
  const storeDrafts = (fn: (list: Draft[]) => Draft[]) => {
    try {
      const list = fn(parseDrafts(localStorage.getItem(draftsKey)));
      localStorage.setItem(draftsKey, JSON.stringify(list));
      setDrafts(list);
    } catch {
      setDrafts(fn);
    }
  };
  const keepDraft = (d: DeckState) => {
    if (!isEmptyDeck(d)) storeDrafts((list) => addDraft(list, encodeOmCode(d), Date.now()));
  };

  const updateDeck = (fn: (d: DeckState) => DeckState) => {
    setDecks((prev) => prev.map((d, i) => (i === active ? fn(d) : d)));
  };

  const addCard = (c: BuilderCard) => {
    updateDeck((d) => {
      if (c.legendary) return { ...d, legendary: c.slug };
      if (d.cards.includes(c.slug) || d.cards.length >= RULES.distinctCards) return d;
      return { ...d, cards: [...d.cards, c.slug] };
    });
  };
  const removeCard = (slug: string) => {
    updateDeck((d) => ({ ...d, legendary: d.legendary === slug ? null : d.legendary, cards: d.cards.filter((s) => s !== slug) }));
  };

  /** Un clic su una carta del pool o di un suggerimento: la mette nel mazzo, o la toglie se c'è già. */
  const pick = (slug: string) => {
    const c = lookup(slug);
    if (!c) return;
    if (deckSlugs(deck).includes(slug)) return removeCard(slug);
    if (!c.legendary && deck.cards.length >= RULES.distinctCards) return say(ui.full);
    addCard(c);
    if (c.legendary && askedLegendary.current) setType("all");
    askedLegendary.current = false;
  };
  const askLegendary = () => {
    askedLegendary.current = true;
    setType("legendary");
    setOpen(false);
    const el = document.getElementById("builder-pool");
    if (window.matchMedia("(min-width: 1024px)").matches) el?.scrollTo({ top: 0 });
    else el?.scrollIntoView({ block: "start" });
  };
  /** Tolta una carta da tastiera il suo tasto sparisce: il fuoco passa alla carta che prende il suo posto. */
  const focusSlot = (gone: HTMLElement) => {
    const at = [...(slotsRef.current?.querySelectorAll("button") ?? [])].indexOf(gone as HTMLButtonElement);
    if (document.activeElement !== gone) return;
    window.requestAnimationFrame(() => {
      const list = slotsRef.current?.querySelectorAll("button");
      if (list?.length) list[Math.min(at, list.length - 1)].focus();
    });
  };

  const addCustom = () => {
    const name = customName.trim();
    if (!name) return;
    const slug = `custom:${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    const card: BuilderCard = { slug, name, type: "unit", legendary: customLegendary, mana: customCost ? Number(customCost) : undefined, sagaLabel: "custom", custom: true };
    updateDeck((d) => {
      const customCards = d.customCards.some((c) => c.slug === slug) ? d.customCards : [...d.customCards, card];
      if (card.legendary) return { ...d, customCards, legendary: slug };
      if (d.cards.includes(slug) || d.cards.length >= RULES.distinctCards) return { ...d, customCards };
      return { ...d, customCards, cards: [...d.cards, slug] };
    });
    setCustomName("");
    setCustomCost("");
    setCustomLegendary(false);
  };

  /* --- import --- */
  const imported = (text: string) => {
    setNotice(null);
    setImportText("");
    setDialog(null);
    say(text);
  };
  /** esito dell'importazione: quante carte riconosciute e quali no; senza nessuna carta riconosciuta è un errore */
  const importReport = (matched: number, unknown: string[]) => {
    const ok = fill(labels.importOk, { n: matched });
    if (matched && !unknown.length) return imported(ok);
    setNotice({ text: unknown.length ? `${ok} ${fill(labels.importUnknown, { list: unknown.join(", ") })}` : ok, bad: matched === 0 });
  };
  const fromShortLink = (code: string, name = ""): DeckState | null => {
    const d = decodeDeckLink(code, (id) => pool.find((c) => c.linkId === id));
    if (!d) return null;
    if (d.next) setNext(true);
    let title = "";
    try {
      title = cleanDeckLinkName(decodeURIComponent(name.replace(/\+/g, " ")));
    } catch {
      /* nome illeggibile: il mazzo si apre senza */
    }
    return { ...emptyDeck(title), legendary: d.legendary, cards: d.cards };
  };
  const doImport = async () => {
    const text = importText.trim();
    setUnknownKeys([]);
    // la copia di "Torna al mazzo di prima" resta: l'importazione cambia solo la casella attiva
    if (!text) return;
    // un mazzo importato non è più il mazzo privato aperto da /account: "Salva privato" ne creerà uno nuovo
    if (draftLink.current?.slot === active) draftLink.current = null;
    // un link OM1 (base64url) può contenere per caso "-otcg…": prima il codice OriginsMeta, come in PublishDeckForm
    if (hasGameCode(text) && !text.includes(OM_PREFIX)) {
      const res = await decodeGameCode(text);
      if ("error" in res) {
        setNotice({ text: labels.importError, bad: true });
        return;
      }
      const byKey = new Map<string, BuilderCard>();
      for (const c of pool) if (c.key) byKey.set(baseKey(c.key), c);
      for (const [k, slug] of Object.entries(keyMap)) {
        const c = pool.find((x) => x.slug === slug);
        if (c) byKey.set(baseKey(k), c);
      }
      const matched: BuilderCard[] = [];
      const unknown: string[] = [];
      for (const k of res.keys) {
        const c = byKey.get(baseKey(k));
        if (c) matched.push(c);
        else unknown.push(baseKey(k));
      }
      applyCards(matched);
      setUnknownKeys(unknown);
      if (matched.length) setImportText("");
      importReport(matched.length, unknown);
      return;
    }
    // un link corto del sito (/m/<codice>?n=<nome>), quello che si copia da "Condividi"
    const short = /\/m\/([0-9a-z]+)(?:\?n=([^&\s]+))?/.exec(text);
    if (short || text.includes(OM_PREFIX)) {
      const d = short ? fromShortLink(short[1], short[2]) : decodeOmCode(text);
      if (!d) {
        setNotice({ text: labels.importError, bad: true });
        return;
      }
      keepDraft(deck);
      updateDeck(() => d);
      imported(fill(labels.importOk, { n: deckSlugs(d).length }));
      return;
    }
    const entries = parseTextList(text);
    const matched: BuilderCard[] = [];
    const unknown: string[] = [];
    for (const e of entries) {
      const c = pool.find((x) => x.name.toLowerCase() === e.name.toLowerCase());
      if (c) matched.push(c);
      else unknown.push(e.name);
    }
    applyCards(matched);
    if (matched.length) setImportText("");
    importReport(matched.length, unknown);
  };

  const applyCards = (cards: BuilderCard[]) => {
    if (cards.length === 0) return; // niente di riconosciuto: il mazzo resta com'è
    keepDraft(deck);
    updateDeck((d) => {
      const legendary = cards.find((c) => c.legendary)?.slug ?? d.legendary;
      const base = Array.from(new Set(cards.filter((c) => !c.legendary).map((c) => c.slug))).slice(0, RULES.distinctCards);
      return { ...d, legendary, cards: base };
    });
  };

  /** "Torna al mazzo di prima": rimette i mazzi del browser che un link aveva sostituito. */
  const restoreBackup = () => {
    const p = readSaved(backupKey);
    if (p) applySaved(p);
    try {
      localStorage.removeItem(backupKey);
    } catch {
      /* ignore */
    }
    setHasBackup(false);
  };
  /** Scarta la copia: il tasto "Torna al mazzo di prima" sparisce anche dalle visite successive. */
  const dropBackup = () => {
    try {
      localStorage.removeItem(backupKey);
    } catch {
      /* ignore */
    }
    setHasBackup(false);
  };

  /* --- stato del mazzo e codici --- */
  const omCode = encodeOmCode(deck);
  const slugs = deckSlugs(deck);
  const inDeck = new Set(slugs);
  /** codice del link corto e dell'immagine: null con carte aggiunte a mano, che non hanno un numero */
  const linkCode = encodeDeckLink(deck, (x) => lookup(x)?.linkId, showNext);
  const issues = validateDeck(deck);
  const complete = isComplete(deck);
  const deckEmpty = isEmptyDeck(deck);
  /** torneo a due mazzi senza carte in comune (Christmas Clash, 17–20/12/2026) */
  const twoDecks = Boolean(extras.event) && eventOpen && eventOn && mode === "tournament" && !locked;
  // "Singolo" (16/12/2026, Pierluigi): un mazzo solo, senza caselle. Quelli delle altre caselle restano per Conquest.
  const tabs = twoDecks ? [0, 1] : count > 1 && mode === "tournament" ? indices : [];
  /** "Confronta": le caselle in vista; con un mazzo solo, quello in vista con i mazzi delle altre caselle e con le bozze */
  const alone = tabs.length === 0;
  const others = useMemo(() => {
    if (!alone || locked) return [];
    const byCode = new Map<string, DeckState>();
    for (const d of [...decks.filter((_, j) => j !== active), ...drafts.flatMap((x) => decodeOmCode(x.code) ?? [])]) if (!isEmptyDeck(d)) byCode.set(encodeOmCode(d), d);
    byCode.delete(encodeOmCode({ ...emptyDeck(), ...decks[active] }));
    return [...byCode.values()];
  }, [alone, locked, decks, active, drafts]);
  const compareDecks = alone ? [deck, ...others] : tabs.map((j) => decks[j]);
  const inOther = new Map(twoDecks ? deckSlugs(decks[1 - Math.min(1, active)]).map((x) => [x, letter(1 - Math.min(1, active))] as const) : []);
  const chooseFormat = (f: "single" | "conquest" | "event") => {
    setMode(f === "single" ? "single" : "tournament");
    setEventOn(f === "event");
    if (f === "event" && active > 1) setActive(0);
  };
  /** carte che il gioco non ha ancora: con una di queste il mazzo non si pubblica, non si salva e non ha il codice del gioco */
  const arrivingHere = slugs.filter((x) => lookup(x)?.arriving);
  /* misura: caselle il cui mazzo è già stato contato come completo (deck_complete, più sotto) */
  const completedSlots = useRef(new Set<number>());
  /** "Svuota": niente conferma, perché il mazzo tolto resta fra le bozze. */
  const clearDeck = () => {
    keepDraft(deck);
    updateDeck((d) => ({ ...emptyDeck(d.name), customCards: [] }));
    completedSlots.current.delete(active); // misura: un mazzo nuovo in questa casella conterà di nuovo
    // il mazzo nuovo che nascerà qui non è il mazzo privato aperto da /account
    if (draftLink.current?.slot === active) draftLink.current = null;
    say(ui.cleared);
  };
  const cardCount = (deck.legendary ? 1 : 0) + deck.cards.length * RULES.copiesPerCard;
  const conquestIssues = mode === "tournament" && !twoDecks ? validateConquestShared(decks, { maxShared, distinctLegendaries }) : [];
  /* consegna al torneo: tutti i mazzi richiesti completi e regole Conquest rispettate */
  const submittable = mode === "tournament" ? decks.slice(0, count).every((d) => isComplete(d)) && conquestIssues.length === 0 : complete;
  /* mazzo torneo (04/10/2026): tre mazzi completi con le regole della Crimson Cup, a prescindere dal minimo scelto qui */
  const setFlow = Boolean(setPublish && mode === "tournament" && !twoDecks && !onSubmit && count >= 3);
  const setReady = setFlow && decks.slice(0, 3).every((d) => isComplete(d) && !deckSlugs(d).some((x) => lookup(x)?.arriving)) && validateConquest(decks.slice(0, 3), DECK_SET_MIN_DIFFERENT).length === 0;
  const setCodes = setFlow ? joinSetCodes(decks.slice(0, 3).map((d) => encodeOmCode(d))) : "";

  /* --- misura (src/lib/analytics.ts): builder del sito o di un torneo --- */
  const placement = preset ? "tournament_builder" : theory ? "theory_builder" : "builder";
  /* deck_complete: il mazzo attivo arriva a 25 carte per una modifica fatta qui (anche un'importazione), non al
     ripristino dal browser né passando a un'altra casella già completa. Una volta per casella e per scheda: con 12
     carte diverse lo scambio di una carta passa da 24 a 25 ogni volta, e contarlo farebbe di ogni ritocco un mazzo
     nuovo. "Svuota mazzo" rimette in gioco la casella (clearDeck). */
  const completeSeen = useRef<{ slot: number; complete: boolean } | null>(null);
  useEffect(() => {
    if (!hydrated) return;
    const prev = completeSeen.current;
    completeSeen.current = { slot: active, complete };
    if (!prev || prev.slot !== active || prev.complete || !complete || completedSlots.current.has(active)) return;
    completedSlots.current.add(active);
    trackEvent("deck_complete", { placement });
  }, [hydrated, active, complete, placement]);

  /* codice del gioco: servono le chiavi ufficiali di tutte le carte (dal database o insegnate dall'utente) */
  const gameKeys = slugs.map((s) => lookup(s)?.key ?? Object.entries(keyMap).find(([, v]) => v === s)?.[0]);
  const missingKeys = gameKeys.filter((k) => !k).length;
  const gameSig = slugs.length && !missingKeys ? (gameKeys as string[]).join("|") : "";
  /* il codice del gioco ha un checksum asincrono: lo si calcola quando la finestra è aperta, così "Copia" resta
     sincrono (Safari rifiuta la scrittura negli appunti dopo un'attesa) */
  useEffect(() => {
    if (dialog !== "share" || !gameSig) return;
    let alive = true;
    encodeGameCode(gameSig.split("|"))
      .then((code) => {
        if (alive) setGameCode({ sig: gameSig, code });
      })
      .catch(() => {
        /* resta il messaggio senza codice */
      });
    return () => {
      alive = false;
    };
  }, [dialog, gameSig]);
  const gameCodeNow = gameCode && gameCode.sig === gameSig ? gameCode.code : null;

  /* --- accesso, "Pubblica sul sito" e "Salva privato" --- */
  const loginUrl = (next: string) => `/${locale}/login?next=${encodeURIComponent(next)}`;
  /* chi non è loggato passa dall'accesso e torna alla pubblicazione con il mazzo (?deck=…); il mazzo in attesa
     resta anche nel browser, dove il modulo di pubblicazione lo cerca comunque */
  const publishLoginHref = loginUrl(`${publishHref}?deck=${omCode}`);
  const rememberPending = () => {
    try {
      localStorage.setItem(PENDING_PUBLISH_KEY, omCode);
    } catch {
      /* ignore */
    }
  };

  const saveShown = saveResult && saveResult.code === omCode ? saveResult : null;
  const savedNow = Boolean(saveShown?.ok);
  /** Salva il mazzo attivo nel profilo, non pubblico (bozza in `community_decks`). Serve un mazzo completo, come per
   *  pubblicarlo; il nome può mancare (lo sceglie il server). `auto`: ripartenza dopo l'accesso, senza nuovi giri di login. */
  const savePrivate = (auto = false) => {
    if (!complete || arrivingHere.length) return;
    const code = omCode;
    const name = deck.name.replace(/\s+/g, " ").trim();
    // Il mazzo sopravvive al giro dell'accesso perché è nell'indirizzo di ritorno (e nel salvataggio del browser).
    // In `?deck=` e non nell'hash, come per la pubblicazione: la query passa intatta per /auth/callback anche
    // quando il link via email si apre in un altro browser; il ripristino qui sopra legge entrambi.
    // mazzo privato aperto da /account: si aggiorna quello, se è ancora nella casella in cui si era aperto
    const draftId = draftLink.current && draftLink.current.slot === active ? draftLink.current.id : "";
    const toLogin = () => window.location.assign(loginUrl(`${window.location.pathname}?intent=save&deck=${code}${draftId ? `&draft=${draftId}` : ""}`));
    // Nel builder di un torneo niente giro dall'accesso: al ritorno il mazzo del link prenderebbe il posto di
    // uno dei mazzi del torneo. Lì si mostra l'errore "accedi", e l'accesso si fa dalla pagina del torneo.
    const canGoToLogin = !auto && !onSubmit;
    // senza Supabase configurato non c'è accesso: si lascia rispondere l'azione ("disabled")
    if (loggedIn === false && supabaseEnabled && canGoToLogin) {
      toLogin();
      return;
    }
    startSave(async () => {
      const fd = new FormData();
      fd.set("code", code);
      fd.set("name", name);
      fd.set("locale", locale);
      if (draftId) fd.set("draft", draftId);
      let r: ActionState;
      try {
        r = await saveDeckPrivate({}, fd);
      } catch {
        r = { error: "db" };
      }
      if (r.ok) {
        setSaveResult({ code, ok: true, href: r.href ?? `/${locale}/account#private` });
        // deck_created (evento GA4 già online dal 25/09/2026): nome e parametri di allora, più il posto del builder.
        // Solo quando il server ha creato un mazzo privato nuovo (`created`): aggiornare quello riaperto da /account
        // o risalvare lo stesso mazzo non è una creazione (revisione dell'integrazione dell'Ondata 2).
        if (r.created) trackEvent("deck_created", { locale, legendary: legendaryParam(deck.legendary), cards: deck.cards.length, placement });
        return;
      }
      if (r.error === "notLoggedIn" && canGoToLogin) {
        toLogin();
        return;
      }
      setSaveResult({ code, ok: false, error: r.error ?? "db" });
    });
  };
  const saveAfterLogin = useEffectEvent(() => savePrivate(true));
  useEffect(() => {
    if (!hydrated || loggedIn !== true || !pendingSave.current) return;
    pendingSave.current = false;
    saveAfterLogin();
  }, [hydrated, loggedIn]);

  const submitDecks = () => {
    if (!onSubmit || !submitLabels) return;
    startSubmit(async () => {
      setSubmitState("idle");
      const codes = decks.slice(0, mode === "tournament" ? count : 1).map((d) => encodeOmCode(d));
      const r = await onSubmit(codes);
      setSubmitState(r.error ? (submitLabels.errors[r.error] ?? submitLabels.errors.db ?? r.error) : "saved");
    });
  };

  const updateHere = updating && updating.slot === active ? updating : null;
  const stopUpdating = () => {
    setUpdating(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("update");
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    } catch {
      /* indirizzo non modificabile: la modalità resta spenta fino al prossimo ricaricamento */
    }
  };

  /** Consegna al torneo (Tournament Organizer), aggiornamento, mazzo torneo oppure "Pubblica sul sito". */
  const mainAction = (cls: string) => {
    if (onSubmit && submitLabels) {
      return (
        <button
          type="button"
          className={cls}
          disabled={submitting || !submittable}
          title={submittable ? undefined : submitLabels.incomplete}
          onClick={submitDecks}
        >
          {submitting ? submitLabels.submitting : submitLabels.submit}
        </button>
      );
    }
    // "Pubblica i 3 mazzi": la pagina dei mazzi torneo riceve i tre codici nell'hash (o, dopo l'accesso, in ?decks=)
    if (setPublish && setFlow && !updateHere) {
      if (!setReady) {
        return (
          <button type="button" disabled aria-describedby="builder-hint" className={cls}>
            {setPublish.label}
          </button>
        );
      }
      if (loggedIn === false) {
        return (
          <a
            className={cls}
            href={loginUrl(`${setPublish.href}?decks=${encodeURIComponent(setCodes)}`)}
            onClick={() => {
              try {
                localStorage.setItem(DECK_SET_PENDING_KEY, setCodes);
              } catch {
                /* ignore */
              }
            }}
          >
            <Lock label={labels.loginRequired} />
            {setPublish.label}
          </a>
        );
      }
      return (
        <a className={cls} href={`${setPublish.href}#${setCodes}`}>
          {setPublish.label}
        </a>
      );
    }
    // aggiornamento di un mazzo pubblicato: si torna alla sua pagina di modifica (che chiede l'accesso, se serve)
    if (updateHere && updateLabels) {
      return complete ? (
        <a className={cls} href={deckSaveCardsHref(locale, updateHere.slug, omCode)}>
          {updateLabels.update}
        </a>
      ) : (
        <button type="button" disabled aria-describedby="builder-hint" className={cls}>
          {updateLabels.update}
        </button>
      );
    }
    // mazzo incompleto o con carte che il gioco non ha ancora: stesso bottone, spento; una riga dice che cosa manca
    if (!complete || arrivingHere.length) {
      return (
        <button type="button" disabled aria-describedby="builder-hint" className={cls}>
          {labels.publish}
        </button>
      );
    }
    if (loggedIn === false) {
      return (
        <a className={cls} href={publishLoginHref} onClick={rememberPending}>
          <Lock label={labels.loginRequired} />
          {labels.publish}
        </a>
      );
    }
    return (
      <a className={cls} href={`${publishHref}#${omCode}`}>
        {labels.publish}
      </a>
    );
  };

  const sendTeach = () => {
    const lines = Object.entries(teach)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k} = ${v}`);
    if (!lines.length) return;
    // l'abbinamento resta anche nel browser: il salvataggio automatico lo scrive insieme ai mazzi
    setKeyMap((m) => ({ ...m, ...Object.fromEntries(Object.entries(teach).filter(([, v]) => v)) }));
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("Origins TCG card keys")}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  const issueText = (code: string) => (labels.issues as Record<string, string>)[code] ?? code;
  const nameOf = (slug: string) => lookup(slug)?.name ?? slug;
  const names = (list: string[]) => list.map(nameOf).join(", ");
  /** la carta da disegnare; una carta che questo pool non ha resta visibile col suo slug, così la si può togliere */
  const cardAt = (slug: string): ViewCard => lookup(slug) ?? { slug, name: slug, type: "unit", legendary: false, sagaLabel: "" };
  /* Le carte del mazzo nell'ordine del pool (costo, poi nome), non in quello in cui sono state aggiunte (suggerimento di
     Trunk, 10/10/2026): l'ordine salvato resta quello di sempre, così codici e link non cambiano. */
  const shownCards = deck.cards.map(cardAt).sort(byPoolOrder);
  const summary = deckSummary(deck, lookup);
  const maxCurve = Math.max(4, ...summary.curve);
  const oneDecimal = (n: number) => new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
  const percent = (n: number) => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(n / 100);

  /* ---------- suggerimenti ---------- */
  const leader = deck.legendary ? lookup(deck.legendary) : undefined;
  const rank = leader ? meta?.rank[leader.slug] : undefined;
  const taken = (slug: string) => inDeck.has(slug) || inOther.has(slug);
  const usable = (slug: string) => {
    const c = lookup(slug);
    return Boolean(c && isPlayable(c, showNext) && !taken(slug));
  };
  const suggestions = ((): { title: string; list: string[]; note?: string } => {
    if (!deck.legendary) {
      const arrivals = showNext ? views.filter((c) => c.legendary && c.arriving).map((c) => c.slug) : [];
      return { title: ui.suggestPick, list: [...arrivals, ...(meta?.order ?? [])].filter(usable) };
    }
    const name = leader?.name ?? "";
    if (rank?.length) return { title: fill(ui.suggestPlayed, { name }), list: rank.filter(usable), note: ui.suggestNote };
    const together = leader?.arriving ? views.filter((c) => !c.legendary && c.arriving === leader.arriving).map((c) => c.slug) : [];
    return { title: fill(ui.suggestTogether, { name }), list: together.filter(usable) };
  })();
  const playedLists = leader ? (meta?.lists[leader.slug] ?? []) : [];
  const loadList = (cards: string[]) => {
    keepDraft(deck);
    updateDeck((d) => ({ ...d, cards: [...cards] }));
    say(ui.listLoaded);
  };
  const rates = deck.legendary ? stats[deck.legendary]?.cards : undefined;

  /* ---------- Mercato ---------- */
  const usdPerEur = meta?.usdPerEur ?? null;
  const money = (usd: number) => {
    const cents = convertCents(usd, currency, usdPerEur);
    return cents === null ? formatMoney(usd, "USD", locale) : formatMoney(cents, currency, locale);
  };
  const priced = slugs.flatMap((x) => {
    const price = meta?.market[x];
    return price ? [{ card: cardAt(x), price }] : [];
  });

  /* ---------- righe informative ---------- */
  const changing = slugs.map(cardAt).filter((c) => isChanged(c) || c.next);
  const common = twoDecks ? deckDiff(decks[0], decks[1]).common : [];
  const fact = (key: string, text: ReactNode, action?: ReactNode, tone = "") => (
    <div key={key} className={`${s.fact} ${tone}`}>
      <span>{text}</span>
      {action}
    </div>
  );
  const showNextButton = showNext ? undefined : (
    <button type="button" className={s.quiet} onClick={() => setNext(true)}>
      {ui.showNext}
    </button>
  );

  /** un posto del mazzo: la carta, che un clic toglie, o il vuoto */
  const slot = (c: ViewCard | null, i: number) => {
    const first = i === 0;
    if (!c)
      return first ? (
        <button key="leader" type="button" className={`${s.card} ${s.slot} ${s.leader} ${s.empty}`} onClick={askLegendary} aria-label={labels.pickLegendary}>
          {labels.legendarySlot}
        </button>
      ) : (
        <span key={`empty-${i}`} className={`${s.card} ${s.slot} ${s.empty}`} role="img" aria-label={ui.emptySlot} />
      );
    return (
      <button
        key={c.slug}
        type="button"
        draggable
        data-peek={c.slug}
        data-slot={c.slug}
        className={`${s.card} ${s.slot} ${first ? s.leader : ""} ${common.includes(c.slug) ? s.wrong : ""} ${isPlayable(c, showNext) ? "" : s.notYet}`}
        aria-label={`${labels.remove} ${c.name}`}
        onClick={(e) => {
          removeCard(c.slug);
          focusSlot(e.currentTarget);
        }}
      >
        <CardFace card={c} ui={ui} sizes={first ? "(max-width: 1023px) 14vw, 12vw" : "(max-width: 1023px) 14vw, 7vw"} eager art />
        <span className={s.remove} aria-hidden="true">
          {labels.remove}
        </span>
      </button>
    );
  };

  const segment = (key: string, on: boolean, label: string, click: () => void) => (
    <button key={key} type="button" aria-pressed={on} onClick={click}>
      {label}
    </button>
  );
  const formatNow = twoDecks ? "event" : mode === "tournament" ? "conquest" : "single";
  const toastEl = (
    <p role="status" className={`${s.toast} ${toast ? s.toastOn : ""}`}>
      {toast}
    </p>
  );
  const closeDialog = () => setDialog(null);
  const dialogProps = { ui, labels, locale, onClose: closeDialog, toast: toastEl };
  const hint = onSubmit && submitLabels ? (submittable ? "" : submitLabels.incomplete) : setPublish && setFlow && !updateHere ? (setReady ? "" : setPublish.hint) : complete ? (loggedIn === false ? labels.publishLoginHint : "") : labels.completeHint;
  const mainIsPrimary = Boolean(onSubmit || updateHere || setFlow);

  return (
    <div ref={rootRef} className={s.root}>
      <div className={s.bar}>
        {heading ? <div className={s.heading}>{heading}</div> : null}
        {locked ? null : (
          <div className={s.seg} role="group" aria-label={ui.formatAria}>
            {segment("single", formatNow === "single", ui.formatSingle, () => chooseFormat("single"))}
            {segment("conquest", formatNow === "conquest", ui.formatConquest, () => chooseFormat("conquest"))}
            {extras.event && eventOpen ? segment("event", formatNow === "event", fill(ui.formatEvent, { event: extras.event.name }), () => chooseFormat("event")) : null}
          </div>
        )}
        {extras.announced ? (
          <div className={s.seg} role="group" aria-label={ui.valuesAria}>
            {segment("now", !showNext, fill(ui.valuesNow, { v: extras.patchName }), () => setNext(false))}
            {segment("next", showNext, fill(ui.valuesNext, { date: extras.announced.date }), () => setNext(true))}
          </div>
        ) : null}
      </div>
      {/* ---------- aggiornamento di un mazzo pubblicato (30/09/2026): che cosa si sta facendo e come uscirne ---------- */}
      {updateHere && updateLabels ? (
        <div role="status" className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border-2 border-gold bg-gold/10 px-4 py-2 text-sm text-chalk">
          <span className="min-w-0 flex-1 basis-64">{deck.name.trim() ? updateLabels.banner.replace("{name}", deck.name.trim()) : updateLabels.bannerNoName}</span>
          <button type="button" onClick={stopUpdating} className="btn btn-ghost px-3 py-1.5 text-xs">
            {updateLabels.cancel}
          </button>
        </div>
      ) : null}

      <div ref={shellRef} className={s.shell}>
        {/* ---------- mazzo ---------- */}
        <section
          id="builder-deck"
          aria-labelledby="builder-deck-title"
          className={`${s.deck} ${open ? s.open : ""}`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const slug = e.dataTransfer.getData("text/plain");
            if (lookup(slug) && !inDeck.has(slug)) pick(slug);
          }}
          onDragStart={(e) => {
            const t = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-slot]") : null;
            if (!t?.dataset.slot) return;
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", t.dataset.slot);
            dragged.current = t.dataset.slot;
          }}
          onDragEnd={() => {
            dragged.current = null;
          }}
        >
          <h2 id="builder-deck-title" className="sr-only">
            {labels.deckTitle}
          </h2>
          <div className={s.head}>
            {tabs.map((i) => (
              <button
                key={i}
                type="button"
                aria-pressed={active === i}
                aria-label={`${fill(ui.deckX, { x: letter(i) })}${isComplete(decks[i]) ? `, ${labels.valid}` : ""}`}
                className={`${s.tab} ${isComplete(decks[i]) ? s.done : ""}`}
                onClick={() => setActive(i)}
              >
                {letter(i)}
              </button>
            ))}
            <input
              id={`deck-name-${active}`}
              className={s.name}
              value={deck.name}
              onChange={(e) => updateDeck((d) => ({ ...d, name: e.target.value.slice(0, 60) }))}
              placeholder={labels.deckNamePlaceholder}
              aria-label={labels.deckName}
              autoComplete="off"
            />
            <span className={`${s.count} ${complete ? s.ok : ""}`}>
              {cardCount}/{RULES.deckSize}
              <span className="sr-only">, {complete ? labels.valid : labels.invalid}</span>
            </span>
          </div>

          <div ref={slotsRef} className={`${s.slots} ${dragging ? s.over : ""}`}>
            {slot(deck.legendary ? cardAt(deck.legendary) : null, 0)}
            {Array.from({ length: Math.max(RULES.distinctCards, shownCards.length) }, (_, i) => slot(shownCards[i] ?? null, i + 1))}
            <button type="button" className={s.toggle} aria-expanded={open} aria-controls="builder-deck" onClick={() => setOpen((o) => !o)}>
              {open ? ui.less : ui.more}
            </button>
          </div>

          <div className={`${s.mid} ${s.more}`}>
            <div>
              <h3 className={s.label}>
                {labels.curve} <span>{fill(ui.curveInfo, { avg: oneDecimal(summary.average), u: summary.units, s: summary.spells })}</span>
              </h3>
              <div className={s.curve} aria-hidden="true">
                {summary.curve.map((n, i) => (
                  <div key={i}>
                    {n || ""}
                    <i style={{ height: `${Math.round((n / maxCurve) * 58)}%` }} />
                    {i === CURVE_MAX ? `${i}+` : i}
                  </div>
                ))}
              </div>
            </div>
            {suggestions.list.length ? (
              <div>
                <h3 className={s.label}>{suggestions.title}</h3>
                <ul className={s.suggest}>
                  {suggestions.list.slice(0, 8).map((x) => {
                    const c = cardAt(x);
                    const r = rates?.[x];
                    return (
                      <li key={x}>
                        <button type="button" data-peek={x} onClick={() => pick(x)} aria-label={[cardSpeech(c, ui), r ? fill(ui.shareOf, { n: percent(r.share) }) : ""].filter(Boolean).join(" ")}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- miniatura già pronta */}
                          {c.art ? <img src={c.art} alt="" loading="lazy" /> : null}
                          <span>
                            {r ? <small>{percent(r.share)}</small> : null}
                            {c.name}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {playedLists.length ? (
                  <p className={s.played}>
                    {ui.playedLists}
                    {playedLists.map((cards, i) => (
                      <button key={i} type="button" className={s.pill} onClick={() => loadList(cards)}>
                        {fill(ui.playedList, { n: i + 1 })}
                      </button>
                    ))}
                  </p>
                ) : null}
                {suggestions.note ? (
                  <p className={s.small}>
                    {suggestions.note}{" "}
                    {loggedIn === false && !extras.statsOpen && supabaseEnabled && !onSubmit ? (
                      <a className="link-mint" href={loginUrl(`/${locale}${theory ? THEORY_PATH : "/deck-builder"}`)}>
                        {ui.suggestSignIn}
                      </a>
                    ) : null}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className={`${s.facts} ${s.more}`} aria-live="polite">
            {submitLabels && submitState !== "idle" ? fact("submit", submitState === "saved" ? submitLabels.saved : submitState, undefined, submitState === "saved" ? s.good : s.warn) : null}
            {saveShown
              ? saveShown.ok
                ? fact(
                    "saved",
                    labels.savedPrivate,
                    <Link href={saveShown.href} className={s.quiet}>
                      {labels.viewProfile}
                    </Link>,
                    s.good,
                  )
                : fact("saved", labels.savePrivateErrors[saveShown.error] ?? labels.savePrivateErrors.db, undefined, s.warn)
              : null}
            {twoDecks && extras.event
              ? common.length
                ? fact("event", fill(ui.eventShared, { event: extras.event.name, list: names(common) }), undefined, s.warn)
                : fact("event", fill(isComplete(decks[0]) && isComplete(decks[1]) ? ui.eventReady : ui.eventClear, { event: extras.event.name }), undefined, s.good)
              : null}
            {/* Conquest: carte base al massimo in comune e Leggendarie diverse come casella a parte (13/10/2026); in un
                torneo (preset) le fissa l'organizzatore. Con un mazzo incompleto il conto può solo crescere: niente esito. */}
            {mode === "tournament" && !twoDecks ? (
              <div className={`${s.fact} ${conquestIssues.length ? s.warn : ""}`}>
                <div className={s.rules}>
                  <label>
                    {labels.minDifferent}
                    <input
                      id="conquest-max-shared"
                      type="number"
                      min={0}
                      max={RULES.distinctCards}
                      value={maxShared}
                      readOnly={locked}
                      onChange={(e) => setMaxShared(Math.max(0, Math.min(RULES.distinctCards, Math.trunc(Number(e.target.value)) || 0)))}
                    />
                  </label>
                  <label>
                    <input id="conquest-distinct-legendaries" type="checkbox" checked={distinctLegendaries} disabled={locked} onChange={(e) => setDistinctLegendaries(e.target.checked)} />
                    {labels.distinctLegendaries}
                  </label>
                  <span>
                    {labels.shared}:{" "}
                    {indices
                      .flatMap((i) => indices.filter((j) => j > i).map((j) => `${letter(i)}–${letter(j)} ${sharedBaseCards(decks[i], decks[j]).length}`))
                      .join(", ")}
                  </span>
                </div>
                {conquestIssues.map((c, i) => (
                  <span key={i}>{c.code === "tooSimilar" && c.decks ? fill(labels.issues.tooSimilar, { a: letter(c.decks[0]), b: letter(c.decks[1]), n: c.value ?? 0, max: maxShared }) : issueText(c.code)}</span>
                ))}
              </div>
            ) : null}
            {arrivingHere.length ? fact("arriving", `${fill(ui.factArriving, { date: extras.announced?.date ?? "", list: names(arrivingHere) })} ${showNext ? ui.arrivingBlocked : ""}`, showNextButton) : null}
            {extras.announced && changing.length
              ? fact("changing", fill(ui.factChanging, { list: changing.map((c) => [c.name, changeText(c, ui)].filter(Boolean).join(" ")).join("; ") }), arrivingHere.length ? undefined : showNextButton)
              : null}
            {issues.filter((i) => i.code !== "missingLegendary" && i.code !== "tooFewCards").map((i) => fact(i.code, issueText(i.code), undefined, i.level === "error" ? s.warn : ""))}
            {priced.length
              ? fact(
                  "market",
                  fill(ui.marketFact, { price: money(Math.min(...priced.map((x) => x.price.p))) }),
                  <button type="button" className={s.quiet} onClick={() => setDialog("market")}>
                    {ui.marketCta}
                  </button>,
                )
              : null}
            {/* la copia dei mazzi sostituiti da un link sopravvive ai ricaricamenti finché non la si usa o la si scarta */}
            {hasBackup
              ? fact(
                  "backup",
                  labels.restored,
                  <>
                    <button type="button" onClick={restoreBackup} className={s.quiet}>
                      {labels.undoLink}
                    </button>
                    <button type="button" onClick={dropBackup} className={s.quiet}>
                      {labels.close}
                    </button>
                  </>,
                )
              : null}
          </div>

          <div className={`${s.actions} ${s.more}`}>
            {mainIsPrimary ? mainAction("btn btn-primary") : null}
            <button type="button" className={`btn ${mainIsPrimary ? "btn-ghost" : "btn-primary"}`} onClick={() => setDialog("share")} disabled={deckEmpty}>
              {labels.share}
            </button>
            {mainIsPrimary ? null : mainAction("btn btn-ghost")}
            <button type="button" className="btn btn-ghost" onClick={() => savePrivate()} disabled={!complete || saving || savedNow || arrivingHere.length > 0} aria-describedby="builder-hint">
              {/* Chi non è registrato costruisce il mazzo come tutti, ma per salvarlo serve un account (Pierluigi, 23/09/2026) */}
              {loggedIn === false ? <Lock label={labels.loginRequired} /> : null}
              {saving ? labels.savingPrivate : savedNow ? labels.saved : labels.savePrivate}
            </button>
            {compareDecks.length > 1 ? (
              <button type="button" className="btn btn-ghost" onClick={() => setDialog("compare")}>
                {ui.compare}
              </button>
            ) : null}
            <button type="button" className="btn btn-ghost" onClick={() => setDialog("drafts")}>
              {ui.drafts}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setDialog("import")}>
              {labels.importTitle}
            </button>
            <button type="button" className="btn btn-ghost" onClick={clearDeck} disabled={deckEmpty}>
              {labels.clear}
            </button>
            <p id="builder-hint" className={`${s.small} w-full`}>
              {hint || (autoSaved ? labels.autosaved : "")}
            </p>
          </div>
        </section>

        {/* ---------- carte ---------- */}
        <Pool
          cards={views}
          next={showNext}
          grouped={showNext}
          labels={labels}
          ui={ui}
          theory={theory}
          type={type}
          onType={setType}
          legendary={deck.legendary}
          inDeck={inDeck}
          inOther={inOther}
          full={deck.cards.length >= RULES.distinctCards}
          rank={rank}
          per={per}
          onPer={setPer}
          date={extras.announced?.date ?? ""}
          onPick={pick}
          onDragCard={(slug) => setDragging(Boolean(slug))}
          onDropOut={() => {
            if (dragged.current) removeCard(dragged.current);
            dragged.current = null;
          }}
          footer={
            <div className={s.foot}>
              <p>{labels.poolHint}</p>
              <p>{labels.typeHint}</p>
              <details className="mt-3">
                <summary>{labels.customTitle}</summary>
                <p className="mt-1">{labels.customHint}</p>
                <div className={s.custom}>
                  <input id="custom-name" value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder={labels.customName} aria-label={labels.customName} />
                  <input id="custom-cost" type="number" min={0} max={12} value={customCost} onChange={(e) => setCustomCost(e.target.value)} placeholder={labels.customCost} aria-label={labels.customCost} />
                  <label>
                    <input id="custom-legendary" type="checkbox" checked={customLegendary} onChange={(e) => setCustomLegendary(e.target.checked)} />
                    {labels.customLegendary}
                  </label>
                  <button type="button" className={s.pill} onClick={addCustom}>
                    {labels.customAdd}
                  </button>
                </div>
              </details>
            </div>
          }
        />
      </div>

      {dialog ? null : toastEl}

      {dialog === "share" ? (
        <ShareDialog
          {...dialogProps}
          say={say}
          name={deck.name.trim()}
          code={linkCode}
          imageData={extras.imageData}
          link={linkCode ? `${window.location.origin}${deckLinkPath(linkCode, deck.name.trim())}` : `${shareBase}#${omCode}`}
          gameCode={gameCodeNow}
          gameNote={arrivingHere.length ? ui.arrivingBlocked : missingKeys ? fill(labels.exportGameMissing, { n: missingKeys }) : undefined}
          textList={toTextList(deck, lookup)}
          placement={placement}
        />
      ) : null}
      {dialog === "compare" ? (
        <CompareDialog
          {...dialogProps}
          decks={compareDecks}
          first={alone ? 0 : active}
          cardOf={lookup}
          linkCode={(d) => encodeDeckLink(d, (x) => lookup(x)?.linkId)}
          stats={canStats}
          onDuplicate={alone ? undefined : (from, to) => {
            keepDraft(decks[to]);
            const copy: DeckState = { ...decks[from], name: decks[from].name ? `${decks[from].name} 2`.slice(0, 60) : "" };
            if (draftLink.current?.slot === to) draftLink.current = null;
            setDecks((all) => all.map((d, i) => (i === to ? copy : d)));
            setActive(to);
            setDialog(null);
            say(fill(ui.duplicated, { b: letter(to) }));
          }}
        />
      ) : null}
      {dialog === "drafts" ? (
        <DraftsDialog
          {...dialogProps}
          drafts={drafts}
          cardOf={lookup}
          slot={alone ? null : letter(active)}
          canKeep={!deckEmpty}
          loggedIn={loggedIn === true}
          onKeep={() => {
            keepDraft(deck);
            say(ui.draftKept);
          }}
          onOpen={(d, draftId) => {
            if (!sameDeck(deck, d)) keepDraft(deck);
            updateDeck(() => d);
            completedSlots.current.delete(active);
            if (draftId) draftLink.current = { id: draftId, slot: active };
            else if (draftLink.current?.slot === active) draftLink.current = null;
            setDialog(null);
          }}
          onDelete={(code) => storeDrafts((list) => list.filter((d) => d.code !== code))}
        />
      ) : null}
      {dialog === "market" ? <MarketDialog {...dialogProps} cards={priced} money={money} /> : null}
      {dialog === "import" ? (
        <Modal title={labels.importTitle} close={labels.close} onClose={closeDialog} toast={toastEl}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void doImport();
            }}
          >
            <label htmlFor="deck-import" className="text-sm text-pale">
              {labels.importQuestion}
            </label>
            <textarea id="deck-import" className={s.text} value={importText} onChange={(e) => setImportText(e.target.value)} rows={5} spellCheck={false} autoComplete="off" placeholder={labels.importPlaceholder} />
            <div aria-live="polite">{notice ? <p className={`mt-3 ${notice.bad ? "alert-bad" : "rounded-lg bg-night-3/70 px-3 py-2 text-sm text-pale"}`}>{notice.text}</p> : null}</div>
            <div className={s.buttons}>
              <button type="submit" className="btn btn-primary">
                {labels.importTitle}
              </button>
            </div>
          </form>
          {unknownKeys.length ? (
            <div className="mt-4">
              <h3 className="text-sm font-bold text-chalk">{labels.teachTitle}</h3>
              <p className={s.small}>{labels.teachHint}</p>
              <ul className="mt-2 space-y-1">
                {unknownKeys.map((k) => (
                  <li key={k} className="flex items-center gap-2">
                    <code className="font-mono text-xs">{k}</code>
                    <select
                      value={teach[k] ?? ""}
                      aria-label={`${labels.teachTitle}: ${k}`}
                      onChange={(e) => setTeach((t) => ({ ...t, [k]: e.target.value }))}
                      className="min-w-0 flex-1 rounded border border-sky bg-night px-2 py-1 text-xs"
                    >
                      <option value="">—</option>
                      {pool.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-ghost mt-2" onClick={sendTeach}>
                {labels.teachSend}
              </button>
            </div>
          ) : null}
        </Modal>
      ) : null}

      <Peek root={rootRef}>
        {(slug) => {
          const c = cardAt(slug);
          const r = rates?.[slug];
          const price = meta?.market[slug];
          const change = changeText(c, ui);
          return (
            <>
              {/* la carta come la mostra il gioco, col testo, come in tutte le anteprime del sito (25/11/2026) */}
              <div className={s.peekCard}>
                <GameCardFace
                  input={{ slug: c.slug, name: c.name, type: c.type, cost: c.mana ?? null, power: c.power ?? null, health: c.health ?? null, legendary: c.legendary, alignment: c.alignment ?? null, text: c.ability ?? "", art: c.art ?? null }}
                  lang={locale as GameCardLang}
                />
              </div>
              {change ? <p className={s.peekChange}>{change}</p> : null}
              {c.creates?.length ? (
                <p className={s.peekNote}>
                  {labels.creates}: {c.creates.join(", ")}
                </p>
              ) : null}
              {c.sagaLabel ? <p className={s.peekNote}>{c.sagaLabel}</p> : null}
              {r ? <p className={s.peekNote}>{[fill(ui.shareOf, { n: percent(r.share) }), r.win === null ? "" : fill(ui.winRate, { n: percent(r.win) })].filter(Boolean).join(", ")}</p> : null}
              {price ? <p className={s.peekNote}>{fill(ui.marketFromPrice, { price: money(price.p) })}</p> : null}
            </>
          );
        }}
      </Peek>
    </div>
  );
}
