import type { Dictionary, Locale } from "@/lib/i18n";
import { cards, sagas } from "@/lib/data/cards";
import type { BuilderCard } from "@/lib/deckrules";
import type { BuilderLabels } from "@/components/DeckBuilder";
import type { PoolCard } from "@/components/PublishDeckForm";
import { isTheoryCard } from "@/lib/theoryCraft";
import { createdChain } from "@/lib/cardSynergy";

/** Etichette del deck builder dal dizionario (usate da /deck-builder e dal builder dedicato ai tornei). */
export function builderLabels(d: Dictionary): BuilderLabels {
  const b = d.builder;
  return {
    deckTitle: b.deckTitle,
    modeSingle: b.modeSingle,
    modeTournament: b.modeTournament,
    deckName: b.deckName,
    deckNamePlaceholder: b.deckNamePlaceholder,
    legendarySlot: b.legendarySlot,
    // dopo il nome di una Leggendaria, per i lettori di schermo: la stessa parola del titolo della casella
    legendary: b.legendarySlot,
    pickLegendary: b.pickLegendary,
    slots: b.slots,
    slotsHint: b.slotsHint,
    slotsLeft: b.slotsLeft,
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
    cost: b.cost,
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
    actions: b.actions,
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
    clearConfirm: b.clearConfirm,
    clearYes: b.clearYes,
    cancel: b.cancel,
    autosaved: b.autosaved,
    // barra in basso sul telefono
    viewDeck: b.viewDeck,
    summaryBar: b.summaryBar,
    // Conquest
    tournamentTitle: b.tournamentTitle,
    tournamentHint: b.tournamentHint,
    tournamentHintRules: b.tournamentHintRules,
    minDifferent: b.minDifferent,
    distinctLegendaries: b.distinctLegendaries,
    diffTable: b.diffTable,
    shared: b.shared,
    deckLabel: b.deckLabel,
    ok: b.ok,
    typeUnit: b.typeUnit,
    typeSpell: b.typeSpell,
    typeLegendary: b.typeLegendary,
    typeHint: b.typeHint,
    spell: d.common.spell,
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
 */
export function builderPool(locale: Locale, d?: Dictionary, { theory = false }: { theory?: boolean } = {}): BuilderCard[] {
  const typeLabel = d ? ({ unit: d.common.unit, spell: d.common.spell, token: d.common.token } as const) : undefined;
  const alignLabel = d ? ({ good: d.common.good, evil: d.common.evil, neutral: d.common.neutral } as const) : undefined;
  return cards
    .filter((c) => c.type !== "token" && (c.status === "active" || (theory && isTheoryCard(c.slug))))
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      type: c.type,
      legendary: Boolean(c.legendary),
      mana: c.mana,
      power: c.power,
      health: c.health,
      sagaLabel: sagas[c.saga][locale],
      ...(c.status === "active" ? { key: c.key } : { theory: true }),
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
