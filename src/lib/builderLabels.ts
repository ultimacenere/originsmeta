import type { Dictionary, Locale } from "@/lib/i18n";
import { cards, latestPatch, sagas } from "@/lib/data/cards";
import type { BuilderCard } from "@/lib/deckrules";
import type { BuilderLabels } from "@/components/DeckBuilder";
import type { PoolCard } from "@/components/PublishDeckForm";
import { isTheoryCard } from "@/lib/theoryCraft";
import { createdChain } from "@/lib/cardSynergy";
import { announcedPatch, arrivingGroup, beforeLatest, latestIsRecent, unknownArrivals } from "@/lib/builderPatch";
import { cardLinkId } from "@/lib/deckLink";

/** Etichette del deck builder dal dizionario (usate da /deck-builder e dal builder dedicato ai tornei). */
export function builderLabels(d: Dictionary): BuilderLabels {
  const b = d.builder;
  return {
    deckTitle: b.deckTitle,
    deckName: b.deckName,
    deckNamePlaceholder: b.deckNamePlaceholder,
    legendarySlot: b.legendarySlot,
    // dopo il nome di una Leggendaria, per i lettori di schermo: la stessa parola del titolo della casella
    pickLegendary: b.pickLegendary,
    pool: b.pool,
    poolHint: b.poolHint,
    searchPool: b.searchPool,
    searchPoolHint: b.searchPoolHint,
    filterType: b.filterType,
    filterCost: b.filterCost,
    poolCount: b.poolCount,
    poolCountOne: b.poolCountOne,
    poolEmpty: b.poolEmpty,
    clearFilters: d.common.clearFilters,
    all: d.common.all,
    remove: b.remove,
    curve: b.curve,
    valid: b.valid,
    invalid: b.invalid,
    issues: b.issues,
    customTitle: b.customTitle,
    customHint: b.customHint,
    customName: b.customName,
    customCost: b.customCost,
    customLegendary: b.customLegendary,
    customAdd: b.customAdd,
    // importazione
    importQuestion: b.importQuestion,
    importPlaceholder: b.importPlaceholder,
    importTitle: b.importTitle,
    importOk: b.importOk,
    importUnknown: b.importUnknown,
    importError: b.importError,
    teachTitle: b.teachTitle,
    teachHint: b.teachHint,
    teachSend: b.teachSend,
    restored: b.restored,
    undoLink: b.undoLink,
    // i quattro tasti
    publish: b.publish,
    completeHint: b.completeHint,
    publishLoginHint: b.publishLoginHint,
    loginRequired: b.loginRequired,
    savePrivate: b.savePrivate,
    savingPrivate: b.savingPrivate,
    savedPrivate: b.savedPrivate,
    saved: b.saved,
    viewProfile: b.viewProfile,
    savePrivateErrors: b.savePrivateErrors,
    // "Condividi" a tre voci: link, codice del gioco, lista in testo (il codice OriginsMeta non si mostra più)
    share: b.share,
    shareTitle: b.shareTitle,
    shareLink: b.shareLink,
    shareGame: b.shareGame,
    shareText: b.shareText,
    shareNative: b.shareNative,
    copyLink: b.copyLink,
    copyGame: b.copyGame,
    copyText: b.copyText,
    copied: b.copied,
    close: b.close,
    exportGameMissing: b.exportGameMissing,
    clear: b.clear,
    autosaved: b.autosaved,
    // barra in basso sul telefono
    // Conquest
    minDifferent: b.minDifferent,
    distinctLegendaries: b.distinctLegendaries,
    shared: b.shared,
    deckLabel: b.deckLabel,
    typeUnit: b.typeUnit,
    typeSpell: b.typeSpell,
    typeLegendary: b.typeLegendary,
    typeHint: b.typeHint,
    filterAlignment: d.common.alignment,
    alignGood: d.common.good,
    alignNeutral: d.common.neutral,
    alignEvil: d.common.evil,
    creates: b.createsLabel,
  };
}

/**
 * Carte giocabili nel deck builder (attive, non create da altre carte) con l'etichetta della saga nella lingua.
 * `theory` (Theory craft, 29/10/2026): anche le carte che oggi non sono nel gioco, con `theory: true` e senza la chiave del
 * gioco, così il codice del gioco non si genera (il gioco non le ha) e un codice del gioco incollato non le riconosce.
 * `announced` (15/12/2026): anche le carte e i valori della patch annunciata (upcomingPatch.ts), per l'interruttore del deck
 * builder. Le carte in arrivo hanno `arriving` e, come quelle del Theory craft, niente chiave del gioco finché non escono.
 */
export function builderPool(locale: Locale, d?: Dictionary, { theory = false, announced = false }: { theory?: boolean; announced?: boolean } = {}): BuilderCard[] {
  const typeLabel = d ? ({ unit: d.common.unit, spell: d.common.spell, token: d.common.token } as const) : undefined;
  const alignLabel = d ? ({ good: d.common.good, evil: d.common.evil, neutral: d.common.neutral } as const) : undefined;
  const recent = latestIsRecent();
  const arrives = (slug: string) => (announced ? arrivingGroup(slug) : undefined);
  const known = cards
    .filter((c) => c.type !== "token" && (c.status === "active" || (theory && isTheoryCard(c.slug)) || arrives(c.slug)))
    .map((c): BuilderCard => ({
      slug: c.slug,
      name: c.name,
      type: c.type,
      legendary: Boolean(c.legendary),
      mana: c.mana,
      power: c.power,
      health: c.health,
      sagaLabel: sagas[c.saga][locale],
      ...(c.status === "active" ? { key: c.key } : arrives(c.slug) ? { arriving: arrives(c.slug) } : { theory: true }),
      ...patchValues(c, locale, announced, recent),
      linkId: cardLinkId(c) ?? undefined,
      thumb: c.thumb,
      image: c.image,
      art: c.art,
      // per l'anteprima al passaggio del mouse: testo già nella lingua della pagina, niente database nel bundle
      ability: c.ability?.[locale],
      // per la ricerca: il gioco è in inglese, chi ci gioca cerca "draw" o "discard" anche sulla pagina italiana
      abilityEn: locale !== "en" && c.ability && c.ability.en !== c.ability[locale] ? c.ability.en : undefined,
      alignment: c.alignment,
      alignmentLabel: c.alignment && alignLabel ? alignLabel[c.alignment] : undefined,
      typeLabel: typeLabel ? typeLabel[c.type] : undefined,
      // le carte create che il testo genera, in avanti (Van Helsing → Van Helsing's Tools → Holy Water…): le stesse della
      // sezione "Carte che genera" della scheda carta (suggerimento di Trunk, 10/10/2026)
      ...creates(c),
    }));
  if (!announced) return known;
  // le carte annunciate che il database non ha ancora: costo, statistiche e testo delle patch notes, niente illustrazione
  const unknown = unknownArrivals().map(
    (c): BuilderCard => ({
      slug: c.slug,
      name: c.name,
      type: c.type,
      legendary: Boolean(c.legendary),
      mana: c.mana,
      power: c.power,
      health: c.health,
      sagaLabel: arrivingGroup(c.slug) ?? "",
      arriving: arrivingGroup(c.slug),
      linkId: cardLinkId(c) ?? undefined,
      ability: c.ability[locale],
      abilityEn: locale !== "en" ? c.ability.en : undefined,
      typeLabel: typeLabel?.[c.type],
    }),
  );
  return [...known, ...unknown];
}

/** Valori della patch annunciata (solo nel deck builder) e valori prima dell'ultima patch uscita, finché è recente. */
function patchValues(c: (typeof cards)[number], locale: Locale, announced: boolean, recent: boolean): Pick<BuilderCard, "next" | "prev" | "fresh"> {
  const to = announced ? announcedPatch?.changes[c.slug] : undefined;
  const prev = recent ? beforeLatest(c) : null;
  return {
    ...(to ? { next: { mana: to.mana, power: to.power, health: to.health, ...(to.note ? { note: to.note[locale] } : {}) } } : {}),
    ...(prev ? { prev } : {}),
    ...(recent && c.status === "active" && c.since === latestPatch ? { fresh: true } : {}),
  };
}

function creates(c: (typeof cards)[number]): { creates?: string[] } {
  const names = createdChain(c, cards)
    .flat()
    .map((t) => t.name);
  return names.length ? { creates: names } : {};
}

/**
 * Le carte del modulo di pubblicazione e di modifica di un mazzo: quelle del gioco più quelle del Theory craft (29/10/2026),
 * che si pubblicano come mazzi singoli e vanno fra i mazzi theory craft. `key` = ID ufficiale, solo per le carte del gioco:
 * serve a riconoscere un codice del gioco (OTCG2…) incollato; `image` solo per le Leggendarie, per il confronto con
 * l'artwork del creator (29/09/2026).
 */
export function publishPool(): PoolCard[] {
  return cards
    .filter((c) => c.type !== "token" && (c.status === "active" || isTheoryCard(c.slug)))
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      legendary: Boolean(c.legendary),
      ...(c.key && c.status === "active" ? { key: c.key } : {}),
      ...(c.status !== "active" ? { theory: true } : {}),
      ...(c.legendary && (c.thumb ?? c.image) ? { image: c.thumb ?? c.image } : {}),
    }));
}
