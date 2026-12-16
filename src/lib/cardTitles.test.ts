/**
 * Test dei title e delle description delle schede carta, dei mazzi e delle guide ai mazzi (`cardTitles.ts`), delle
 * date delle schede carta (`cardDates.ts`, le stesse della sitemap e del `dateModified`) e, in fondo, delle etichette
 * delle modifiche di bilanciamento (`linkLabels.ts`), con il runner integrato di Node:
 * `node --test src/lib/cardTitles.test.ts`. Come per gli altri test, gli import hanno l'estensione `.ts`.
 *
 * Gira su TUTTE le carte del database, nelle sei lingue (`locales`; le parti che leggono guide ed etichette dei
 * bilanciamenti nelle lingue che le hanno già, `contentLocales`), e usa il codice vero del sito: il database di `cards.ts`
 * (con l'unione di woo-cards.json, card-lore.ts, card-history.ts e le patch uscite dopo l'import), `pageTitle` di
 * `page.ts`, le guide di `guides.ts` e le date di `cardDates.ts`. Quei moduli sono scritti per Next (import senza estensione, JSON senza
 * attributi, `next/navigation`), quindi prima di caricarli il test registra un piccolo hook di risoluzione dei moduli
 * di Node (`module.registerHooks`, Node ≥ 22.15): aggiunge `.ts` agli import relativi senza estensione, dichiara i
 * JSON e sostituisce `next/navigation`, di cui `page.ts` usa solo `notFound` (che qui non serve). Così, se cambiano
 * l'unione delle carte o `pageTitle`, il test lo vede.
 */
import * as nodeModule from "node:module";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  CARD_DESC_MAX,
  CARD_DESC_MIN,
  CARD_TITLE_MAX,
  DECK_TITLE_MAX,
  cardDescription,
  cardTitle,
  creatorsOf,
  deckLead,
  deckShortTail,
  deckTitle,
  textOutdated,
  type TextSource,
  type TitleCard,
  // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
} from "./cardTitles.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { changeDetail, changeLabel, linkLabels, patchIntro } from "./linkLabels.ts";

type Resolved = { url: string; format?: string | null; importAttributes?: Record<string, string>; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
// I tipi di @types/node del progetto (20.x) non conoscono ancora `registerHooks`: la funzione c'è in Node 24.
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "next/navigation") return { url: "data:text/javascript,export function notFound(){throw new Error('notFound')}", shortCircuit: true };
    if (/^\.\.?\//.test(specifier) && !/\.(?:[cm]?[jt]sx?|json)$/.test(specifier)) {
      try {
        return next(`${specifier}.ts`, context);
      } catch {
        // non è un modulo .ts: si risolve com'è scritto
      }
    }
    const resolved = next(specifier, context);
    return resolved.url.endsWith(".json") ? { ...resolved, importAttributes: { type: "json" } } : resolved;
  },
});

// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const cardsModule: typeof import("./data/cards") = await import("./data/cards.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const pageModule: typeof import("./page") = await import("./page.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const guidesModule: typeof import("./content/guides") = await import("./content/guides.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const datesModule: typeof import("./cardDates") = await import("./cardDates.ts");
const { pageTitle } = pageModule;
const { cardDates, cardLastmod, cardTextSource: src, localizedTextsRead } = datesModule;

type Locale = "en" | "it" | "es" | "fr" | "pt" | "de" | "ru" | "zh-cn";
const locales: Locale[] = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"];
/**
 * Le lingue in cui esistono già le guide (`getGuides`, letto anche da `cardLastmod`) e le etichette dei bilanciamenti
 * (`linkLabels`): il francese è entrato con `guides-fr.ts` e `linkLabels.fr`, il portoghese con `guides-pt.ts` e
 * `linkLabels.pt` (20/10/2026), il tedesco con `guides-de.ts` e `linkLabels.de` (20/10/2026). Il russo (20/10/2026) entra qui
 * quando ci sono `guides-ru.ts` e `linkLabels.ru`; title e description delle schede lo provano già (`locales`).
 */
const contentLocales: Locale[] = ["en", "it", "es", "fr", "pt", "de"];
const cards: readonly TitleCard[] = cardsModule.cards;

const card = (slug: string): TitleCard => {
  const c = cardsModule.getCard(slug);
  assert.ok(c, `carta assente dal database: ${slug}`);
  return c;
};

describe("database", () => {
  test("le carte ci sono tutte, di ogni tipo", () => {
    assert.ok(cards.length >= 200, `solo ${cards.length} carte`);
    assert.ok(cards.some((c) => c.legendary && c.status === "active"));
    assert.ok(cards.some((c) => !c.legendary && c.status === "active" && c.type !== "token"));
    assert.ok(cards.some((c) => c.type === "token"));
    assert.ok(cards.some((c) => c.status === "removed"));
  });
});

describe("cardTitle", () => {
  test("un modello per tipo, nelle sette lingue", () => {
    assert.equal(cardTitle(card("merlin"), "en"), "Merlin: Origins TCG Legendary card");
    assert.equal(cardTitle(card("merlin"), "it"), "Merlin: carta Leggendaria di Origins TCG");
    assert.equal(cardTitle(card("merlin"), "es"), "Merlin: carta Legendaria de Origins TCG");
    assert.equal(cardTitle(card("merlin"), "fr"), "Merlin\u00a0: carte Légendaire d'Origins TCG");
    assert.equal(cardTitle(card("aladdin"), "en"), "Aladdin: Origins TCG card");
    assert.equal(cardTitle(card("aladdin"), "it"), "Aladdin: carta di Origins TCG");
    assert.equal(cardTitle(card("aladdin"), "es"), "Aladdin: carta de Origins TCG");
    assert.equal(cardTitle(card("aladdin"), "fr"), "Aladdin\u00a0: carte d'Origins TCG");
    assert.equal(cardTitle(card("garlic"), "en"), "Garlic: Origins TCG created card");
    assert.equal(cardTitle(card("garlic"), "it"), "Garlic: carta generata di Origins TCG");
    assert.equal(cardTitle(card("garlic"), "es"), "Garlic: carta creada de Origins TCG");
    assert.equal(cardTitle(card("garlic"), "fr"), "Garlic\u00a0: carte créée d'Origins TCG");
    assert.equal(cardTitle(card("baker"), "en"), "Baker: removed Origins TCG card");
    assert.equal(cardTitle(card("baker"), "it"), "Baker: carta rimossa di Origins TCG");
    assert.equal(cardTitle(card("baker"), "es"), "Baker: carta retirada de Origins TCG");
    assert.equal(cardTitle(card("baker"), "fr"), "Baker\u00a0: carte retirée d'Origins TCG");
    assert.equal(cardTitle(card("alice"), "en"), "Alice: removed Origins TCG Legendary");
    assert.equal(cardTitle(card("alice"), "it"), "Alice: Leggendaria rimossa di Origins TCG");
    assert.equal(cardTitle(card("alice"), "es"), "Alice: Legendaria retirada de Origins TCG");
    assert.equal(cardTitle(card("alice"), "fr"), "Alice\u00a0: Légendaire retirée d'Origins TCG");
    assert.equal(cardTitle(card("merlin"), "pt"), "Merlin: carta Lendária de Origins TCG");
    assert.equal(cardTitle(card("aladdin"), "pt"), "Aladdin: carta do jogo Origins TCG");
    assert.equal(cardTitle(card("garlic"), "pt"), "Garlic: carta criada de Origins TCG");
    assert.equal(cardTitle(card("baker"), "pt"), "Baker: carta removida de Origins TCG");
    assert.equal(cardTitle(card("alice"), "pt"), "Alice: Lendária removida de Origins TCG");
    assert.equal(cardTitle(card("merlin"), "de"), "Merlin: Legendäre Karte aus Origins TCG");
    assert.equal(cardTitle(card("aladdin"), "de"), "Aladdin: Karte aus Origins TCG");
    assert.equal(cardTitle(card("garlic"), "de"), "Garlic: erschaffene Karte aus Origins TCG");
    assert.equal(cardTitle(card("baker"), "de"), "Baker: entfernte Karte aus Origins TCG");
    assert.equal(cardTitle(card("alice"), "de"), "Alice: entfernte Legendäre aus Origins TCG");
    assert.equal(cardTitle(card("merlin"), "ru"), "Merlin: Легендарная карта Origins TCG");
    assert.equal(cardTitle(card("aladdin"), "ru"), "Aladdin: карта Origins TCG");
    assert.equal(cardTitle(card("garlic"), "ru"), "Garlic: созданная карта Origins TCG");
    assert.equal(cardTitle(card("baker"), "ru"), "Baker: удалённая карта Origins TCG");
    assert.equal(cardTitle(card("alice"), "ru"), "Alice: удалённая Легендарная карта Origins TCG");
  });

  test("ogni carta, in ogni lingua: nome in testa, Origins TCG dentro, title finale entro 60 caratteri", () => {
    const bad: string[] = [];
    for (const c of cards)
      for (const locale of locales) {
        const title = cardTitle(c, locale);
        if (title.length > CARD_TITLE_MAX || !title.includes("Origins TCG") || !title.startsWith(`${c.name}${locale === "fr" ? " : " : locale === "zh-cn" ? "：" : ": "}`) || pageTitle(title).length > 60) bad.push(`${locale} ${title} (${title.length})`);
      }
    assert.deepEqual(bad, []);
  });

  test("le sette lingue hanno sette title diversi, e in ogni lingua i title non si ripetono", () => {
    for (const c of cards) assert.equal(new Set(locales.map((l) => cardTitle(c, l))).size, locales.length, c.slug);
    for (const locale of locales) {
      const titles = cards.map((c) => cardTitle(c, locale));
      assert.equal(new Set(titles).size, titles.length, locale);
    }
  });
});

describe("creatorsOf", () => {
  const names = (slug: string) => creatorsOf(card(slug), cards).map((c) => c.name);
  test("dal testo della carta che la nomina, non dal campo `related` (che a volte salta un passaggio)", () => {
    assert.deepEqual(names("garlic"), ["Van Helsing's Tools"]);
    assert.deepEqual(names("mama-bear"), ["Papa Bear"]);
    assert.deepEqual(names("van-helsings-tools"), ["Van Helsing"]);
  });
  test("anche dal testo italiano o spagnolo: Silver Bullet in inglese è scritta \"Silver Bolt\"", () => {
    assert.deepEqual(names("silver-bullet"), ["Van Helsing's Tools"]);
  });
  test("al plurale, e fra più fonti solo quelle nella demo", () => {
    assert.deepEqual(names("pumpkin"), ["Old MacDonald"]);
    // Necromancer è di nuovo nel gioco dalla patch del 04/11/2026 (`enteredGame`)
    assert.deepEqual(names("zombie"), ["Legion of the Dead", "Necromancer"]);
  });
  test("un nome dentro un nome più lungo non conta", () => {
    for (const c of creatorsOf(card("little-pig"), cards)) assert.notEqual(c.slug, "three-not-so-little-pigs");
  });
  test("se nessun testo la nomina, nessuno: le sole carte create senza chi le crea sono queste", () => {
    // Se il database cambia e questo elenco con lui, va ricontrollato a mano che cosa dicono i testi.
    const orphans = cards.filter((c) => c.type === "token" && !creatorsOf(c, cards).length).map((c) => c.slug);
    assert.deepEqual(orphans.sort(), ["little-pig", "off-with-your-head", "phantoms-mask", "reflection"]);
    for (const c of cards) if (c.type !== "token") assert.equal(creatorsOf(c, cards).length, 0, c.slug);
  });
});

/** Parole vuote che non devono restare prima dei puntini (un campione per lingua). */
const danglers = /\s(?:a|an|the|of|to|your|il|la|di|del|della|nella|e|el|los|las|de|en|y|que|le|les|un|une|des|du|à|et|pour|dans|sur|par|votre|qui|o|os|as|um|uma|do|da|no|na|em|com|para|seu|sua|der|die|das|den|dem|ein|eine|und|mit|von|zu|auf|für|dein|deine|и|в|на|с|к|для|из|по|от|ваш|вашу|свою|его|её)…$/i;

describe("cardDescription", () => {
  test("ogni carta, in ogni lingua: 120–158 caratteri, nome in testa, Origins TCG e Koin Games dentro", () => {
    const bad: string[] = [];
    for (const c of cards)
      for (const locale of locales) {
        const d = cardDescription(c, locale, cards, src);
        const tails = (d.match(/OriginsMeta/g) ?? []).length;
        if (d.length < CARD_DESC_MIN || d.length > CARD_DESC_MAX || !d.startsWith(c.name) || !d.includes("Origins TCG") || !d.includes("Koin Games") || /\s{2}/.test(d) || tails > 1)
          bad.push(`${locale} ${c.slug} (${d.length}): ${d}`);
      }
    assert.deepEqual(bad, []);
  });

  test("un testo tagliato non finisce con una parola vuota", () => {
    const bad: string[] = [];
    for (const c of cards)
      for (const locale of locales) {
        const d = cardDescription(c, locale, cards, src);
        if (danglers.test(d)) bad.push(`${locale} ${c.slug}: ${d}`);
      }
    assert.deepEqual(bad, []);
  });

  test("il testo della carta, quando ci sta intero, c'è anche se l'attacco arriva già a 120", () => {
    const d = cardDescription(card("hansel-and-gretel"), "en", cards, src);
    assert.ok(d.includes(card("hansel-and-gretel").ability?.en.split(/[.\n]/)[0] ?? "?"), d);
  });

  test("frase dai dati: tipo, allineamento, costo e statistiche", () => {
    assert.match(cardDescription(card("merlin"), "en", cards, src), /^Merlin, Neutral Legendary unit in Origins TCG by Koin Games: \d+ mana, \d+\/\d+\. /);
    assert.match(cardDescription(card("merlin"), "it", cards, src), /^Merlin, unità Leggendaria Neutral di Origins TCG \(Koin Games\): \d+ mana, \d+\/\d+\. /);
    assert.match(cardDescription(card("merlin"), "es", cards, src), /^Merlin, unidad Legendaria Neutral de Origins TCG \(Koin Games\): \d+ de maná, \d+\/\d+\. /);
    assert.match(cardDescription(card("legion-of-the-dead"), "es", cards, src), /^Legion of the Dead, hechizo Legendario /);
    // francese: spazio insecabile (U+00A0) prima dei due punti, "Légendaire" uguale per unità e sort
    assert.match(cardDescription(card("merlin"), "fr", cards, src), /^Merlin, unité Légendaire Neutral d'Origins TCG \(Koin Games\)\u00a0: \d+ mana, \d+\/\d+\. /);
    assert.match(cardDescription(card("legion-of-the-dead"), "fr", cards, src), /^Legion of the Dead, sort Légendaire /);
    // portoghese: il tipo del gioco, "personagem" e "feitiço", tutti e due maschili
    assert.match(cardDescription(card("merlin"), "pt", cards, src), /^Merlin, personagem Lendário Neutral de Origins TCG \(Koin Games\): \d+ de mana, \d+\/\d+\. /);
    assert.match(cardDescription(card("legion-of-the-dead"), "pt", cards, src), /^Legion of the Dead, feitiço Lendário /);
    // tedesco: Charakter e Zauber del glossario provvisorio, tutti e due maschili
    assert.match(cardDescription(card("merlin"), "de", cards, src), /^Merlin, Legendärer Charakter Neutral aus Origins TCG \(Koin Games\): \d+ Mana, \d+\/\d+\. /);
    assert.match(cardDescription(card("legion-of-the-dead"), "de", cards, src), /^Legion of the Dead, Legendärer Zauber /);
    // russo: "персонаж" e "заклинание" del glossario del gioco, con l'aggettivo accordato; il costo in "ед. маны"
    assert.match(cardDescription(card("merlin"), "ru", cards, src), /^Merlin, Легендарный персонаж Neutral из Origins TCG \(Koin Games\): \d+ ед\. маны, \d+\/\d+\. /);
    assert.match(cardDescription(card("legion-of-the-dead"), "ru", cards, src), /^Legion of the Dead, Легендарное заклинание /);
  });

  test("le carte create dicono chi le crea solo se un testo lo dice; le rimosse che non sono più nel gioco", () => {
    assert.match(cardDescription(card("garlic"), "en", cards, src), /card created by Van Helsing's Tools in Origins TCG/);
    assert.match(cardDescription(card("garlic"), "it", cards, src), /generata da Van Helsing's Tools/);
    assert.match(cardDescription(card("silver-bullet"), "es", cards, src), /creada por Van Helsing's Tools/);
    assert.match(cardDescription(card("garlic"), "fr", cards, src), /carte Neutral créée par Van Helsing's Tools dans Origins TCG/);
    assert.match(cardDescription(card("garlic"), "pt", cards, src), /carta Neutral criada por Van Helsing's Tools em Origins TCG/);
    assert.match(cardDescription(card("garlic"), "de", cards, src), /Karte Neutral, erschaffen von Van Helsing's Tools in Origins TCG/);
    assert.match(cardDescription(card("garlic"), "ru", cards, src), /карта Neutral, которую создаёт карта Van Helsing's Tools в Origins TCG/);
    // Reflection: World of Origins la collega a Mulan, ma nessun testo di carta dice chi la crea
    for (const locale of locales) {
      const d = cardDescription(card("reflection"), locale, cards, src);
      assert.doesNotMatch(d, /created by|generata da|creada por|créée par|criada por|erschaffen von|создаёт карта|создают карты|生成的/, d);
    }
    assert.match(cardDescription(card("alice"), "en", cards, src), /no longer in the game/);
    assert.match(cardDescription(card("alice"), "it", cards, src), /non più nel gioco/);
    assert.match(cardDescription(card("alice"), "es", cards, src), /que ya no está en el juego/);
    assert.match(cardDescription(card("alice"), "fr", cards, src), /qui n.est plus dans le jeu/);
    assert.match(cardDescription(card("alice"), "pt", cards, src), /não está mais no jogo/);
    assert.match(cardDescription(card("alice"), "de", cards, src), /nicht mehr im Spiel/);
    assert.match(cardDescription(card("alice"), "ru", cards, src), /больше нет в игре/);
  });

  test("il nome precedente resta nella description", () => {
    const renamed = cards.find((c) => c.formerName);
    assert.ok(renamed);
    for (const locale of locales) assert.ok(cardDescription(renamed, locale, cards, src).includes(renamed.formerName ?? ""), locale);
  });

  test("Silver Bullet: costo e testo del gioco (1 danno a un personaggio o a una barriera, 0 mana, letti l'11/11/2026)", () => {
    for (const locale of locales) {
      const d = cardDescription(card("silver-bullet"), locale, cards, src);
      assert.doesNotMatch(d, /\b3 (?:damage|danni|de daño|dégâts|de dano|Schaden)\b|\b3 (?:ед\. )?урон|3 点伤害/, d);
      // restano gli altri pezzi: chi la crea e le statistiche
      assert.match(d, /Van Helsing's Tools/, d);
      assert.match(d, locale === "zh-cn" ? /^Silver Bullet，.*：0 费。/ : /^Silver Bullet, .*: 0 (?:de |ед\. )?(?:mana|maná|Mana|маны)\./, d);
    }
  });
});

describe("textOutdated", () => {
  test("dalla verifica dell'11/11/2026 nessuna carta in gioco ha il testo superato", () => {
    // Se l'elenco cambia, va ricontrollato a mano il testo delle carte nuove (e magari corretto in card-lore.ts).
    // Fino al 10/11/2026 c'erano Twister Toss (rifatta dalla 0.7, letta nel gioco l'11/11) e due carte create, Silver Bullet e
    // Wooden Stake, il cui testo dall'11/11 viene dai file del gioco.
    assert.deepEqual(cards.filter((c) => c.status === "active" && textOutdated(c, src)).map((c) => c.slug).sort(), []);
  });
  test("le correzioni (`fix`) non rendono superato il testo: Heroic Charge e Humpty nella 0.7", () => {
    for (const slug of ["heroic-charge", "humpty"]) {
      assert.ok(card(slug).history.some((h) => h.patch === "0.7" && h.fix), slug);
      assert.equal(textOutdated(card(slug), src), false, slug);
    }
  });
  test("Silver Bullet: le modifiche della 0.6.2 e della demo vengono prima della lettura dei file del gioco, il testo è attuale", () => {
    // Fino al 10/11/2026 bastava la sola 0.6.2 (danno da 3 a 1) a dirla superata: il testo era quello importato, 3 danni
    const silver = card("silver-bullet");
    const only062 = { ...silver, history: silver.history.filter((h) => h.patch === "0.6.2") };
    assert.equal(only062.history.length, 1);
    assert.equal(textOutdated(only062, src), false);
    assert.equal(textOutdated(silver, src), false);
  });
  test("le carte della collezione lette nel gioco dopo la patch citano il testo: Don Quixote", () => {
    // Don Quixote prende Difensore con la patch della demo del 21/09, ma il testo è quello letto nel gioco il 22/09
    assert.equal(textOutdated(card("don-quixote"), src), false);
    assert.match(cardDescription(card("don-quixote"), "en", cards, src), /Defender/);
  });
  test("conta la fonte del testo: la verifica sul gioco per la collezione, qualunque modifica per carte create e rimosse", () => {
    // Patch finte con gli id veri: verifica sul gioco fra la 0.6.2 e la 0.6.3
    const source: TextSource = { dates: { "0.6.1": "2026-01-01", "0.6.2": "2026-02-01", "0.6.3": "2026-03-01" }, verified: "2026-02-15" };
    type History = TitleCard["history"];
    const note = { en: "", it: "", es: "", fr: "", pt: "", de: "", ru: "", "zh-cn": "" };
    const text = (patch: "0.6.2" | "0.6.3", kind: "buff" | "deck" = "buff"): History => [{ patch, kind, note }];
    const unit = (history: History) => ({ status: "active" as const, type: "unit" as const, history });
    const token = (history: History) => ({ status: "active" as const, type: "token" as const, history });
    assert.equal(textOutdated(unit(text("0.6.3")), source), true);
    assert.equal(textOutdated(unit(text("0.6.2")), source), false);
    // carte create in gioco: dall'11/11/2026 il loro testo viene dai file del gioco, letti alla verifica, come la collezione
    assert.equal(textOutdated(token(text("0.6.3")), source), true);
    assert.equal(textOutdated(token(text("0.6.2")), source), false);
    // carte rimosse: nessuno le ha rilette nel gioco, e il testo importato può essere rimasto indietro
    assert.equal(textOutdated({ ...unit(text("0.6.2")), status: "removed" }, source), true);
    // statistiche, allineamento e modifiche ai mazzi non toccano il testo
    assert.equal(textOutdated(unit([{ patch: "0.6.3", kind: "nerf", from: { mana: 2 }, to: { mana: 3 }, note }]), source), false);
    assert.equal(textOutdated(unit([{ patch: "0.6.3", kind: "rework", alignment: { from: "good", to: "evil" }, note }]), source), false);
    assert.equal(textOutdated(token(text("0.6.3", "deck")), source), false);
    // una correzione dichiarata (`fix`) cambia come funziona la carta, non il testo
    assert.equal(textOutdated(unit([{ patch: "0.6.3", kind: "buff", fix: true, note }]), source), false);
    assert.equal(textOutdated(token([{ patch: "0.6.3", kind: "buff", fix: true, note }]), source), false);
    assert.equal(textOutdated(token([{ patch: "0.6.2", kind: "nerf", from: { power: 3 }, to: { power: 1 }, note }]), source), false);
  });
});

describe("patchAt", () => {
  test("il giorno della patch 0.7 conta l'ora del post (19:37 UTC del 29/09/2026), se il mazzo ce l'ha", () => {
    const { patchAt } = cardsModule;
    assert.equal(patchAt("2026-09-29T15:02:23.59659+00:00"), "demo-0921");
    assert.equal(patchAt("2026-09-29T19:37:43Z"), "demo-0921");
    assert.equal(patchAt("2026-09-29T19:37:44Z"), "0.7");
    assert.equal(patchAt("2026-09-29T23:10:00+02:00"), "0.7");
    assert.equal(patchAt("2026-09-30T01:00:00+00:00"), "0.7");
    // senza ora vale la patch uscita quel giorno; le patch senza `at` guardano solo il giorno
    assert.equal(patchAt("2026-09-29"), "0.7");
    assert.equal(patchAt("2026-09-21T08:00:00+00:00"), "demo-0921");
    assert.equal(patchAt("2026-08-13T23:00:00Z"), undefined);
  });
});

describe("cardDates", () => {
  test("i testi italiani e spagnoli letti nel gioco il 25/09 contano solo sulle schede in quelle lingue", () => {
    // Baker: carta rimossa senza patch, guide né fasce; cambia solo il suo testo italiano e spagnolo
    const baker = cardsModule.getCard("baker");
    assert.ok(baker);
    assert.equal(datesLatest(cardDates(baker, "it")), localizedTextsRead.it);
    assert.equal(datesLatest(cardDates(baker, "es")), localizedTextsRead.es);
    assert.equal(datesLatest(cardDates(baker, "en")), undefined);
  });
  // La scheda (`dateModified`) e la sitemap (`lastmod`) chiamano tutte e due `cardLastmod`: la scheda senza guide, che
  // la funzione legge da sé, la sitemap con quelle che ha già letto per ogni lingua.
  test("le guide lette da `cardLastmod` sono quelle che passa la sitemap: stesso giorno per ogni carta", () => {
    for (const c of cardsModule.cards)
      for (const locale of contentLocales) assert.equal(cardLastmod(c, locale, "2026-12-31"), cardLastmod(c, locale, "2026-12-31", guidesModule.getGuides(locale)), `${locale} ${c.slug}`);
  });
  test("una guida che cita la carta, più recente delle sue patch, sposta il giorno; mai oltre oggi", () => {
    const merlin = cardsModule.getCard("merlin");
    assert.ok(merlin);
    // Merlin è nella 0.9.1 del 16/12/2026: la guida di prova deve essere più recente
    // date dopo l'ultimo cambio del modello delle schede carta (PAGE_UPDATED["/cards/[slug]"])
    const guide = { ...guidesModule.getGuides("en")[0], updated: "2026-12-20", tags: { cards: ["merlin"] } };
    assert.equal(cardLastmod(merlin, "en", "2026-12-31", [guide]), "2026-12-20");
    assert.ok(cardLastmod(merlin, "en", "2026-12-31", []) < "2026-12-20");
    assert.equal(cardLastmod(merlin, "en", "2026-11-01", [guide]), "2026-11-01");
  });
});

/** Il giorno più recente di un elenco di date, come `latestDay` di lastmod.ts (qui basta il confronto fra stringhe). */
function datesLatest(dates: readonly (string | undefined)[]): string | undefined {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1);
}

describe("deckTitle", () => {
  test("nome del mazzo in testa, poi la Leggendaria, nelle sette lingue (mappa delle query, C34)", () => {
    assert.equal(deckTitle("Spellcast", "Merlin", "en"), "Spellcast, Merlin deck");
    assert.equal(deckTitle("Spellcast", "Merlin", "it"), "Spellcast, mazzo di Merlin");
    assert.equal(deckTitle("Spellcast", "Merlin", "es"), "Spellcast, mazo de Merlin");
    assert.equal(deckTitle("Spellcast", "Merlin", "fr"), "Spellcast, deck Merlin");
    assert.equal(pageTitle(deckTitle("Healing Healsing", "Van Helsing", "en")), "Healing Healsing, Van Helsing deck · Origins TCG");
    assert.equal(pageTitle(deckTitle("Healing Healsing", "Van Helsing", "it")), "Healing Healsing, mazzo di Van Helsing · Origins TCG");
    assert.equal(pageTitle(deckTitle("Healing Healsing", "Van Helsing", "es")), "Healing Healsing, mazo de Van Helsing · Origins TCG");
    assert.equal(pageTitle(deckTitle("Healing Healsing", "Van Helsing", "fr")), "Healing Healsing, deck Van Helsing · Origins TCG");
    assert.equal(deckTitle("Spellcast", "Merlin", "pt"), "Spellcast, deck de Merlin");
    assert.equal(pageTitle(deckTitle("Healing Healsing", "Van Helsing", "pt")), "Healing Healsing, deck de Van Helsing · Origins TCG");
    assert.equal(deckTitle("Spellcast", "Merlin", "de"), "Spellcast, Deck mit Merlin");
    assert.equal(pageTitle(deckTitle("Healing Healsing", "Van Helsing", "de")), "Healing Healsing, Deck mit Van Helsing · Origins TCG");
    assert.equal(deckTitle("Spellcast", "Merlin", "ru"), "Spellcast, колода Merlin");
    assert.equal(pageTitle(deckTitle("Healing Healsing", "Van Helsing", "ru")), "Healing Healsing, колода Van Helsing · Origins TCG");
  });
  test("un nome uguale alla Leggendaria o che la contiene non la ripete; senza Leggendaria resta il nome", () => {
    assert.equal(deckTitle("merlin", "Merlin", "en"), "Merlin deck");
    assert.equal(deckTitle("merlin", "Merlin", "it"), "Mazzo di Merlin");
    assert.equal(deckTitle("", "Merlin", "es"), "Mazo de Merlin");
    assert.equal(deckTitle("merlin", "Merlin", "fr"), "Deck Merlin");
    assert.equal(deckTitle("Dorothy Combo", "Dorothy", "en"), "Dorothy Combo deck");
    assert.equal(deckTitle("Dorothy Combo", "Dorothy", "it"), "Dorothy Combo, mazzo di Origins TCG");
    assert.equal(deckTitle("Dracula SUPER FUN", "Dracula", "es"), "Dracula SUPER FUN, mazo de Origins TCG");
    assert.equal(deckTitle("Dorothy Combo", "Dorothy", "fr"), "Dorothy Combo, deck pour Origins TCG");
    assert.equal(deckTitle("merlin", "Merlin", "pt"), "Deck de Merlin");
    assert.equal(deckTitle("Dorothy Combo", "Dorothy", "pt"), "Dorothy Combo, deck de Origins TCG");
    assert.equal(deckTitle("merlin", "Merlin", "de"), "Deck mit Merlin");
    assert.equal(deckTitle("Dorothy Combo", "Dorothy", "de"), "Dorothy Combo, Deck für Origins TCG");
    assert.equal(deckTitle("merlin", "Merlin", "ru"), "Колода Merlin");
    assert.equal(deckTitle("Dorothy Combo", "Dorothy", "ru"), "Dorothy Combo, колода для Origins TCG");
    assert.equal(pageTitle(deckTitle("Dorothy Combo", "Dorothy", "it")), "Dorothy Combo, mazzo di Origins TCG · OriginsMeta");
    assert.equal(deckTitle("Merlinator", "Merlin", "en"), "Merlinator, Merlin deck");
    assert.equal(deckTitle("Buff", undefined, "it"), "Buff");
  });
  test("un nome che dice già \"deck\", \"mazzo\" o \"mazo\" nella lingua della pagina non ripete la parola", () => {
    assert.equal(deckTitle("Merlin Deck", "Merlin", "en"), "Merlin Deck");
    assert.equal(deckTitle("Dracula deck", "Dracula", "en"), "Dracula deck");
    assert.equal(pageTitle(deckTitle("Merlin Deck", "Merlin", "en")), "Merlin Deck · Origins TCG · OriginsMeta");
    assert.equal(deckTitle("Spellcast Deck", "Merlin", "en"), "Spellcast Deck with Merlin");
    assert.equal(deckTitle("Mazzo Merlin", "Merlin", "it"), "Mazzo Merlin per Origins TCG");
    assert.equal(deckTitle("Mazzo Spellcast", "Merlin", "it"), "Mazzo Spellcast con Merlin");
    assert.equal(deckTitle("Mazo Merlin", "Merlin", "es"), "Mazo Merlin para Origins TCG");
    assert.equal(deckTitle("Mazo Spellcast", "Merlin", "es"), "Mazo Spellcast con Merlin");
    // in francese la parola è la stessa dell'inglese, le forme no
    assert.equal(deckTitle("Merlin Deck", "Merlin", "fr"), "Merlin Deck pour Origins TCG");
    assert.equal(deckTitle("Spellcast Deck", "Merlin", "fr"), "Spellcast Deck avec Merlin");
    assert.equal(deckTitle("Merlin Deck", "Merlin", "pt"), "Merlin Deck para Origins TCG");
    assert.equal(deckTitle("Spellcast Deck", "Merlin", "pt"), "Spellcast Deck com Merlin");
    assert.equal(deckTitle("Merlin Deck", "Merlin", "de"), "Merlin Deck für Origins TCG");
    assert.equal(deckTitle("Spellcast Deck", "Merlin", "de"), "Spellcast Deck mit Merlin");
    // in russo la parola è "колода" (anche declinata): "Merlin Deck" non la contiene
    assert.equal(deckTitle("Колода Merlin", "Merlin", "ru"), "Колода Merlin для Origins TCG");
    assert.equal(deckTitle("Колода Spellcast", "Merlin", "ru"), "Колода Spellcast с Merlin");
    assert.equal(deckTitle("Merlin Deck", "Merlin", "ru"), "Merlin Deck, колода для Origins TCG");
    assert.equal(deckTitle("Колодец", "Merlin", "ru"), "Колодец, колода Merlin");
    // la parola di un'altra lingua non ripete niente
    assert.equal(deckTitle("Spellcast Deck", "Merlin", "it"), "Spellcast Deck, mazzo di Merlin");
    assert.equal(deckTitle("Merlin Deck", "Merlin", "es"), "Merlin Deck, mazo de Origins TCG");
    assert.equal(deckTitle("Mazzo Spellcast", "Merlin", "en"), "Mazzo Spellcast, Merlin deck");
    assert.equal(deckTitle("Mazzo Merlin", "Merlin", "fr"), "Mazzo Merlin, deck pour Origins TCG");
    // una parola che la contiene non conta ("Deckard", "Mazzola")
    assert.equal(deckTitle("Deckard", "Merlin", "en"), "Deckard, Merlin deck");
    assert.equal(deckTitle("Mazzola", "Merlin", "it"), "Mazzola, mazzo di Merlin");
    for (const locale of locales)
      for (const name of ["Merlin Deck", "Spellcast Deck", "Mazzo Merlin", "Mazo Spellcast"]) {
        const t = deckTitle(name, "Merlin", locale);
        assert.doesNotMatch(t, /\b(deck|mazzo|mazo)\b.*\b\1\b/i, `${locale} ${t}`);
      }
  });
  test("se il modello con la Leggendaria non ci sta, resta il solo nome", () => {
    for (const locale of locales) {
      assert.equal(deckTitle("The Trick-or-Treat Legion", "Legion of the Dead", locale), "The Trick-or-Treat Legion");
      assert.equal(deckTitle("3 Pigs Mid Range", "Three Not So Little Pigs", locale), "3 Pigs Mid Range");
    }
    assert.equal(deckTitle("Value Board", "Three Not So Little Pigs", "it"), "Value Board, mazzo di Three Not So Little Pigs");
    assert.equal(deckTitle("Zombie rush for the Crimson Cup finals", "Legion of the Dead", "en"), "Zombie rush for the Crimson Cup finals");
  });
  test("poi il nome accorciato a parola intera, senza parole vuote in fondo, anche sul trattino", () => {
    const t = deckTitle("3 Pigs Mid Range with extra bacon and a lot of words to read", "Three Not So Little Pigs", "it");
    assert.ok(t.startsWith("3 Pigs Mid Range with extra bacon"), t);
    assert.ok(t.endsWith("…") && !/ (?:and|a|of)…$/.test(t), t);
    assert.ok(t.length <= DECK_TITLE_MAX, t);
    assert.equal(deckTitle("The Trick-or-Treat Legion of Halloween and friends", "Legion of the Dead", "en"), "The Trick-or-Treat Legion of Halloween…");
    assert.equal(deckTitle("Trick-or-Treat-Halloween-Legion-Zombies-and-Pumpkins", "Three Not So Little Pigs", "es"), "Trick-or-Treat-Halloween-Legion-Zombies…");
  });
  test("con il modello lungo le sette lingue hanno sette title diversi", () => {
    for (const [name, legendary] of [
      ["Spellcast", "Merlin"],
      ["Healing Healsing", "Van Helsing"],
      ["Dorothy Combo", "Dorothy"],
      ["Value Board", "Three Not So Little Pigs"],
      ["Spellcast Deck", "Merlin"],
      ["Merlin Deck", "Merlin"],
      ["Mazzo Spellcast", "Merlin"],
      ["Mazo Merlin", "Merlin"],
    ] as const) {
      const titles = locales.map((l) => deckTitle(name, legendary, l));
      assert.equal(new Set(titles).size, locales.length, titles.join(" | "));
    }
  });
  test("due mazzi diversi della stessa Leggendaria non hanno lo stesso title", () => {
    const names = ["Spellcast", "Spellcast Deck", "The Trick-or-Treat Legion", "Trick or Treat Zombies", "Legion of the Dead", "3 Pigs Mid Range", "Value Board", "Zombie rush for the Crimson Cup finals"];
    for (const l of ["Merlin", "Legion of the Dead", "Three Not So Little Pigs"])
      for (const locale of locales) {
        const titles = names.map((n) => deckTitle(n, l, locale));
        assert.equal(new Set(titles).size, titles.length, `${locale} ${l}: ${titles.join(" | ")}`);
      }
  });
  test("qualunque nome: title finale entro 60 caratteri, mai vuoto, e senza \"Origins TCG\" entro 46", () => {
    const names = ["A", "Spellcast", "The Trick-or-Treat Legion", "x".repeat(80), `${"word ".repeat(30)}end`, "Dracula SUPER FUN", "Just f***in em", "Move/Combo/Tempo/Value/Aggro/Control", "Dracula and the very long list of words that follows", "Merlin Deck", "Mazzo Merlin with a very long name for a deck", "Mazo de Legion of the Dead"];
    const legendaries = [undefined, "Merlin", "Dracula", "Three Not So Little Pigs", "Legion of the Dead", "A custom Legendary with a very very long name typed by hand"];
    for (const n of names)
      for (const l of legendaries)
        for (const locale of locales) {
          const t = deckTitle(n, l, locale);
          assert.ok(t.length > 0 && (t.includes("Origins TCG") || t.length <= DECK_TITLE_MAX), `${locale} "${t}"`);
          assert.ok(pageTitle(t).length <= 60, `${locale} "${pageTitle(t)}"`);
        }
  });
});

describe("guide ai mazzi e schede dei mazzi", () => {
  // Le guide che trattano un mazzo della community: la prima carta dei tag è la sua Leggendaria.
  const deckGuides = (locale: Locale) => guidesModule.getGuides(locale).filter((g) => g.tags?.communityDecks?.length);
  test("metaTitle della guida con la Leggendaria, title finale entro 60 caratteri, diverso da quello della scheda del mazzo", () => {
    // Non si controllano le parole della guida (le scrive guides.ts), solo che guida e scheda non si contendano il title
    for (const locale of contentLocales) {
      const guides = deckGuides(locale);
      assert.ok(guides.length >= 6, locale);
      for (const g of guides) {
        const legendary = card(g.tags?.cards?.[0] ?? "");
        assert.ok(legendary.legendary, `${g.slug}: la prima carta dei tag non è una Leggendaria`);
        const meta = g.metaTitle ?? g.title;
        assert.ok(meta.includes(legendary.name), `${locale} ${g.slug}: ${meta}`);
        assert.ok(pageTitle(meta).length <= 60, `${locale} ${pageTitle(meta)} (${pageTitle(meta).length})`);
        const deck = g.tags?.communityDecks?.[0];
        assert.ok(deck);
        assert.notEqual(pageTitle(deckTitle(deck.name, legendary.name, locale)), pageTitle(meta), `${locale} ${g.slug}`);
      }
    }
  });
  test("i mazzi delle guide: nome in testa, nessun title ripetuto fra mazzi diversi", () => {
    for (const locale of contentLocales) {
      const decks = new Map<string, { name: string; legendary: string }>();
      for (const g of deckGuides(locale)) {
        const legendary = card(g.tags?.cards?.[0] ?? "").name;
        // le guide di confronto citano più mazzi: la Leggendaria dei tag vale solo per il primo
        const deck = g.tags?.communityDecks?.[0];
        if (deck && !decks.has(deck.slug)) decks.set(deck.slug, { name: deck.name, legendary });
      }
      assert.ok(decks.size >= 5, locale);
      const titles = [...decks.values()].map(({ name, legendary }) => deckTitle(name, legendary, locale));
      for (const [i, { name }] of [...decks.values()].entries()) assert.ok(titles[i].startsWith(name), `${locale} ${titles[i]}`);
      assert.equal(new Set(titles).size, titles.length, `${locale}: ${titles.join(" | ")}`);
    }
  });
});

describe("deckLead", () => {
  test("Leggendaria, Origins TCG, autore e archetipo corto", () => {
    assert.equal(deckLead({ name: "Buff", legendary: "Robin Hood", author: "albeo", archetype: "Swarm / go wide" }, "en"), "Robin Hood deck for Origins TCG: Buff by albeo, Swarm archetype.");
    assert.equal(deckLead({ name: "Buff", legendary: "Robin Hood", author: "albeo", archetype: "Swarm / vai largo" }, "it"), "Mazzo di Robin Hood per Origins TCG: Buff di albeo, archetipo Swarm.");
    assert.equal(deckLead({ name: "Buff", legendary: "Robin Hood", author: "albeo", archetype: "Swarm / ir a lo ancho" }, "es"), "Mazo de Robin Hood para Origins TCG: Buff de albeo, arquetipo Swarm.");
    assert.equal(deckLead({ name: "Buff", legendary: "Robin Hood", author: "albeo", archetype: "Swarm / jouer large" }, "fr"), "Deck Robin Hood pour Origins TCG\u00a0: Buff par albeo, archétype Swarm.");
    assert.equal(deckLead({ name: "Buff", author: "albeo", archetype: "Aggro" }, "en"), "Origins TCG deck: Buff by albeo, Aggro archetype.");
    assert.equal(deckLead({ name: "Buff", author: "albeo", archetype: "Aggro" }, "fr"), "Deck pour Origins TCG\u00a0: Buff par albeo, archétype Aggro.");
    assert.equal(deckLead({ name: "Buff", legendary: "Robin Hood", author: "albeo", archetype: "Swarm / jogar largo" }, "pt"), "Deck de Robin Hood para Origins TCG: Buff de albeo, arquétipo Swarm.");
    assert.equal(deckLead({ name: "Buff", author: "albeo", archetype: "Aggro" }, "pt"), "Deck de Origins TCG: Buff de albeo, arquétipo Aggro.");
    assert.equal(deckLead({ name: "Buff", legendary: "Robin Hood", author: "albeo", archetype: "Swarm / breit spielen" }, "de"), "Deck mit Robin Hood für Origins TCG: Buff von albeo, Archetyp Swarm.");
    assert.equal(deckLead({ name: "Buff", author: "albeo", archetype: "Aggro" }, "de"), "Deck für Origins TCG: Buff von albeo, Archetyp Aggro.");
    assert.equal(deckLead({ name: "Buff", legendary: "Robin Hood", author: "albeo", archetype: "Swarm / играть вширь" }, "ru"), "Колода с Robin Hood для Origins TCG: Buff, автор albeo, архетип Swarm.");
    assert.equal(deckLead({ name: "Buff", author: "albeo", archetype: "Aggro" }, "ru"), "Колода для Origins TCG: Buff, автор albeo, архетип Aggro.");
  });
  test("la coda corta c'è nelle sette lingue e dice OriginsMeta", () => {
    for (const locale of locales) assert.match(deckShortTail[locale], /OriginsMeta[.。]$/);
  });
});

// ---------- Modifiche di bilanciamento (linkLabels.ts) ----------
// Stanno qui perché questo file è nello script `npm test` (package.json elenca i test uno per uno) e ha già il
// database carte vero: le modifiche di una patch sono quelle di `patchChanges`, le stesse del blocco della patch nelle
// news e di MetaShifting. La 0.6.1 ha 1 carta cambiata (Huntsman) e 7 carte nelle modifiche ai mazzi preimpostati del
// playtest (tipo "deck": tre scambi per sei carte, più Koschei), che non sono rework.

const common = { buff: "Buff", nerf: "Nerf", rework: "Rework" };
const patchItemsOf = (patch: string) => cardsModule.patchChanges().find((g) => g.patch === patch)?.items ?? [];

describe("changeLabel", () => {
  test("le modifiche ai mazzi hanno la loro etichetta nelle tre lingue, le altre quella del dizionario", () => {
    assert.equal(changeLabel("deck", "en", common), "Deck change");
    assert.equal(changeLabel("deck", "it", common), "Cambio di mazzo");
    assert.equal(changeLabel("deck", "es", common), "Cambio de mazo");
    for (const locale of contentLocales) {
      assert.equal(changeLabel("rework", locale, common), "Rework");
      assert.equal(changeLabel("buff", locale, common), "Buff");
      assert.equal(changeLabel("nerf", locale, common), "Nerf");
    }
  });
});

describe("changeDetail", () => {
  test("modifica al mazzo: niente dettaglio, solo la nota (mai \"abilità\")", () => {
    const deckChanges = patchItemsOf("0.6.1").filter((m) => m.change.kind === "deck");
    assert.equal(deckChanges.length, 7);
    for (const { change } of deckChanges) assert.equal(changeDetail(change), "none");
  });
  test("statistiche, allineamento, testo", () => {
    assert.equal(changeDetail({ kind: "rework", from: { mana: 4 }, to: { mana: 6 } }), "stats");
    assert.equal(changeDetail({ kind: "rework", alignment: { from: "neutral", to: "evil" } }), "alignment");
    assert.equal(changeDetail({ kind: "buff" }), "text");
  });
});

describe("patchIntro", () => {
  test("0.6.1: 1 carta cambiata e 7 nelle modifiche ai mazzi, contate a parte, nelle tre lingue", () => {
    const items = patchItemsOf("0.6.1");
    assert.equal(items.length, 8);
    assert.equal(
      patchIntro(items, "en"),
      "1 card changes in this patch. 7 cards are part of the changes to the playtest's preset decks. Each name opens the card page with its full balance history.",
    );
    assert.equal(
      patchIntro(items, "it"),
      "In questa patch cambia 1 carta. Le modifiche ai mazzi preimpostati del playtest riguardano 7 carte. Ogni nome apre la scheda della carta con tutto il suo storico dei bilanciamenti.",
    );
    assert.equal(
      patchIntro(items, "es"),
      "En este parche cambia 1 carta. Los cambios en los mazos predefinidos del playtest afectan a 7 cartas. Cada nombre abre la página de la carta con todo su historial de cambios de equilibrio.",
    );
  });
  test("senza modifiche ai mazzi resta la sola frase delle carte cambiate; una carta con due modifiche conta una volta", () => {
    const one = { slug: "x" };
    const items = [
      { card: one, change: { kind: "nerf" as const } },
      { card: one, change: { kind: "rework" as const } },
    ];
    assert.equal(patchIntro(items, "it"), `${linkLabels.it.patch.introOne} ${linkLabels.it.patch.linksOne}`);
    const many = patchItemsOf("demo-0921");
    assert.ok(many.length > 1);
    assert.ok(many.every((m) => m.change.kind !== "deck"));
    const n = new Set(many.map((m) => m.card.slug)).size;
    for (const locale of contentLocales) {
      const l = linkLabels[locale].patch;
      assert.equal(patchIntro(many, locale), `${l.introMany.replace("{n}", String(n))} ${l.linksMany}`);
    }
  });
  test("solo modifiche ai mazzi: niente frase sulle carte cambiate", () => {
    const items = [{ card: { slug: "a" }, change: { kind: "deck" as const } }];
    for (const locale of contentLocales) assert.equal(patchIntro(items, locale), `${linkLabels[locale].patch.swapsOne} ${linkLabels[locale].patch.linksOne}`);
  });
});
