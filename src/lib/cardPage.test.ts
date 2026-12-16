/**
 * Test dei testi della scheda carta (`cardPage.ts`, Ondata 2 del piano SEO/GEO) con il runner integrato di Node:
 * `node --test src/lib/cardPage.test.ts`. Controlla la frase d'attacco e il riquadro "In breve" nelle tre lingue, su
 * esempi scritti a mano e su TUTTE le carte del database, più le etichette (stesse chiavi in inglese, italiano e
 * spagnolo), l'alt dell'illustrazione e le righe delle fonti.
 * Come in `cardTitles.test.ts`, i moduli del sito si caricano con un hook di risoluzione di Node
 * (`module.registerHooks`, Node ≥ 22.15) che aggiunge `.ts` agli import relativi e dichiara i JSON.
 */
import * as nodeModule from "node:module";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

type Resolved = { url: string; format?: string | null; importAttributes?: Record<string, string>; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
// I tipi di @types/node del progetto (20.x) non conoscono ancora `registerHooks`: la funzione c'è in Node 24.
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
registerHooks({
  resolve(specifier, context, next) {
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
const pageModule: typeof import("./cardPage") = await import("./cardPage.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const synergy: typeof import("./cardSynergy") = await import("./cardSynergy.ts");
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
const cardsModule: typeof import("./data/cards") = await import("./data/cards.ts");
const {
  asOfLine,
  cardBrief,
  cardImageAlt,
  cardImageSize,
  cardLabels,
  cardLdTexts,
  cardLead,
  cardStatusLd,
  createdFromDemo,
  deckSentence,
  fill,
  fillParts,
  itDei,
  itNei,
  legendaryPowers,
  partsText,
} = pageModule;
type CardFacts = import("./cardPage").CardFacts;
type DeckCount = import("./cardPage").DeckCount;
type BriefCompanion = import("./cardPage").BriefCompanion;
const { cardRelations } = synergy;
const { cards, cardSource, getCard, checkedInGame, newCards } = cardsModule;

type Locale = "en" | "it" | "es" | "fr" | "pt" | "de" | "ru";
const locales: Locale[] = ["en", "it", "es", "fr", "pt", "de", "ru"];

const card = (slug: string) => {
  const c = getCard(slug);
  assert.ok(c, `carta assente dal database: ${slug}`);
  return c;
};
const facts = (slug: string, decks?: DeckCount, companions?: BriefCompanion[]): CardFacts => ({ decks, companions, ...cardRelations(card(slug), cards) });
/** Una compagna di mazzo per "In breve": la carta vera e in quanti mazzi sta insieme. */
const mate = (slug: string, together: number): BriefCompanion => ({ card: card(slug), together });
const lead = (slug: string, locale: Locale, decks?: DeckCount) => partsText(cardLead(card(slug), facts(slug, decks), locale));

describe("frase d'attacco: esempi", () => {
  test("una Leggendaria del gioco, con il conto dei mazzi", () => {
    const decks = { n: 1, total: 16 };
    assert.equal(
      lead("merlin", "en", decks),
      "Merlin is a Legendary unit in Origins TCG, the digital card game by Koin Games. It costs 5 mana, has 5 Power and 5 Health, and is Neutral. It is a playable card (checked in the game on December 8, 2026). It leads 1 of the 16 decks published on OriginsMeta.",
    );
    assert.equal(
      lead("merlin", "it", decks),
      "Merlin è un'unità Leggendaria di Origins TCG, il gioco di carte digitale di Koin Games. Costa 5 mana, ha 5 di Potenza e 5 di Salute ed è Neutral. È nella collezione del gioco (verificata l'8 dicembre 2026). Guida 1 dei 16 mazzi pubblicati su OriginsMeta.",
    );
    assert.equal(
      lead("merlin", "es", decks),
      "Merlin es una unidad Legendaria de Origins TCG, el juego de cartas digital de Koin Games. Cuesta 5 de maná, tiene 5 de Poder y 5 de Salud y es Neutral. Está en la colección del juego (verificada el 8 de diciembre de 2026). Lidera 1 de los 16 mazos publicados en OriginsMeta.",
    );
    assert.equal(
      lead("merlin", "pt", decks),
      "Merlin é um personagem Lendário de Origins TCG, o jogo de cartas digital da Koin Games. Custa 5 de mana, tem 5 de Poder e 5 de Vida e é Neutral. Está na coleção do jogo (verificado em 8 de dezembro de 2026). Lidera 1 dos 16 decks publicados no OriginsMeta.",
    );
    assert.equal(
      lead("merlin", "de", decks),
      "Merlin ist ein Legendärer Charakter aus Origins TCG, dem digitalen Kartenspiel von Koin Games. Er kostet 5 Mana, hat 5 Kraft und 5 Leben und ist Neutral. Die Karte ist in der Sammlung (am 8. Dezember 2026 im Spiel überprüft). Er führt 1 der 16 auf OriginsMeta veröffentlichten Decks an.",
    );
    assert.equal(
      lead("merlin", "ru", decks),
      "Merlin — Легендарный персонаж из Origins TCG, цифровой карточной игры от Koin Games. Стоит 5 ед. маны, имеет Силу 5 и Здоровье 5, мировоззрение — Neutral. Карта есть в коллекции (проверено в игре 8 декабря 2026 г.). Возглавляет 1 из 16 опубликованных на OriginsMeta колод.",
    );
  });

  test("senza la lettura dei mazzi la frase non dice niente sui mazzi (mai \"nessun mazzo\" per un errore)", () => {
    for (const l of locales) assert.doesNotMatch(lead("merlin", l), /OriginsMeta/, l);
  });

  test("una magia: niente Potenza e Salute; in spagnolo \"hechizo\" è maschile", () => {
    const decks = { n: 0, total: 16 };
    assert.equal(
      lead("spellbook", "es", decks),
      "Spellbook es un hechizo de Origins TCG, el juego de cartas digital de Koin Games. Cuesta 4 de maná y es Neutral. Está en la colección del juego (verificado el 8 de diciembre de 2026). Ninguno de los 16 mazos publicados en OriginsMeta lo usa todavía.",
    );
    assert.match(lead("spellbook", "it", decks), /^Spellbook è una magia di Origins TCG.*Costa 4 mana ed è Neutral\..*Nessuno dei 16 mazzi pubblicati su OriginsMeta la usa ancora\.$/);
    assert.match(lead("spellbook", "pt", decks), /^Spellbook é um feitiço de Origins TCG.*Custa 4 de mana e é Neutral\. Está na coleção do jogo \(verificado em .*Nenhum dos 16 decks publicados no OriginsMeta usa esta carta ainda\.$/);
    assert.match(lead("spellbook", "de", decks), /^Spellbook ist ein Zauber aus Origins TCG.*Er kostet 4 Mana und ist Neutral\. Die Karte ist in der Sammlung \(am .* im Spiel überprüft\)\. Keines der 16 auf OriginsMeta veröffentlichten Decks nutzt diese Karte bisher\.$/);
    // russo: il numero regge il caso ("из 16 … колод", "из 21 … колоды")
    assert.match(lead("spellbook", "ru", decks), /^Spellbook — заклинание из Origins TCG.*Стоит 4 ед\. маны, мировоззрение — Neutral\. Карта есть в коллекции \(проверено в игре .*Ни одна из 16 опубликованных на OriginsMeta колод пока не использует эту карту\.$/);
    assert.match(lead("spellbook", "ru", { n: 0, total: 21 }), /Ни одна из 21 опубликованной на OriginsMeta колоды пока не использует эту карту\.$/);
  });

  test("una carta creata: non si aggiunge nel deck builder e chi la genera, con la catena dai testi", () => {
    assert.equal(
      lead("garlic", "en"),
      "Garlic is a created card in Origins TCG, the digital card game by Koin Games: it cannot be added to a deck in the deck builder, and during a match it is created by Van Helsing's Tools, which is in turn created by Van Helsing. It costs 0 mana and is Neutral.",
    );
    assert.equal(
      lead("garlic", "it"),
      "Garlic è una carta generata di Origins TCG, il gioco di carte digitale di Koin Games: non si può mettere nel mazzo con il deck builder, in partita la genera Van Helsing's Tools, a sua volta generata da Van Helsing. Costa 0 mana ed è Neutral.",
    );
    assert.equal(
      lead("garlic", "es"),
      "Garlic es una carta creada de Origins TCG, el juego de cartas digital de Koin Games: no se puede añadir a un mazo en el deck builder, durante la partida la crea Van Helsing's Tools, a su vez creada por Van Helsing. Cuesta 0 de maná y es Neutral.",
    );
    assert.equal(
      lead("garlic", "pt"),
      "Garlic é uma carta criada de Origins TCG, o jogo de cartas digital da Koin Games: não pode ser adicionada a um deck no deck builder, e durante a partida é criada por Van Helsing's Tools, por sua vez criada por Van Helsing. Custa 0 de mana e é Neutral.",
    );
    assert.equal(
      lead("garlic", "de"),
      "Garlic ist eine erschaffene Karte aus Origins TCG, dem digitalen Kartenspiel von Koin Games: Im Deckbuilder lässt sie sich nicht in ein Deck aufnehmen; im Match entsteht sie durch Van Helsing's Tools, ihrerseits erschaffen von Van Helsing. Sie kostet 0 Mana und ist Neutral.",
    );
    assert.equal(
      lead("garlic", "ru"),
      "Garlic — созданная карта из Origins TCG, цифровой карточной игры от Koin Games: её нельзя добавить в колоду в конструкторе колод; в матче её создаёт Van Helsing's Tools, которую, в свою очередь, создаёт Van Helsing. Стоит 0 ед. маны, мировоззрение — Neutral.",
    );
    // i nomi delle carte della catena sono link alle loro schede
    const parts = cardLead(card("garlic"), facts("garlic"), "it");
    assert.deepEqual(
      parts.filter((p) => typeof p !== "string").map((p) => ("card" in p ? p.card : "")),
      ["garlic", "van-helsings-tools", "van-helsing"],
    );
  });

  test("Pumpkin finisce nel mazzo dell'avversario: la frase non dice mai che una carta creata non va nel mazzo", () => {
    // old-macdonald: "shuffle three Pumpkins into your opponent's deck". Si dice solo che il deck builder non la accetta.
    assert.equal(
      lead("pumpkin", "en"),
      "Pumpkin is a created card in Origins TCG, the digital card game by Koin Games: it cannot be added to a deck in the deck builder, and during a match it is created by Old MacDonald. It costs 0 mana and is Neutral.",
    );
    for (const c of cards.filter((x) => x.type === "token"))
      for (const l of locales) {
        const text = partsText(cardLead(c, facts(c.slug), l)) + cardBrief(c, facts(c.slug), l).map((i) => partsText(i.a)).join(" ");
        assert.doesNotMatch(text, /never goes in a deck|non si mette nel mazzo|nunca va en el mazo|nunca vai em um deck|kommt nie in ein Deck/, `${l} ${c.slug}`);
      }
  });

  test("una carta creata che nessun testo nomina: dice solo questo, senza legami presi dai dati importati", () => {
    assert.match(lead("reflection", "en"), /deck builder\. No card text says which card creates it\. It costs/);
    assert.match(lead("reflection", "it"), /deck builder\. Nessun testo di carta dice quale carta la genera\. Costa/);
    assert.match(lead("reflection", "es"), /deck builder\. Ningún texto de carta dice qué carta la crea\. Cuesta/);
    assert.match(lead("reflection", "pt"), /deck builder\. Nenhum texto de carta diz qual carta a cria\. Custa/);
    assert.match(lead("reflection", "de"), /Deck aufnehmen\. Kein Kartentext sagt, welche Karte sie erschafft\. Sie kostet/);
    assert.match(lead("reflection", "ru"), /конструкторе колод\. Ни один текст карты не говорит, какая карта её создаёт\. Стоит/);
    for (const l of locales) assert.doesNotMatch(lead("reflection", l), /Mulan/, l);
  });

  test("più carte la generano: verbo al plurale", () => {
    assert.match(lead("broomstick", "it"), /in partita la generano Animate Object e Sorcerer's Apprentice\./);
    assert.match(lead("broomstick", "es"), /durante la partida la crean Animate Object y Sorcerer's Apprentice\./);
    assert.match(lead("broomstick", "de"), /im Match entsteht sie durch Animate Object und Sorcerer's Apprentice\./);
    assert.match(lead("broomstick", "ru"), /в матче её создают Animate Object и Sorcerer's Apprentice\./);
  });

  test("una carta rimossa: la prima cosa è che non è più nel gioco e non entra nel deck builder", () => {
    assert.equal(
      lead("baker", "en"),
      "Baker is no longer in the game, so it cannot be added in the deck builder. It was a unit in earlier builds of Origins TCG, the digital card game by Koin Games. Last known stats: it cost 3 mana, had 2 Power and 1 Health, and was Evil.",
    );
    assert.equal(
      lead("baker", "it"),
      "Baker non è più nel gioco, quindi non si può aggiungere nel deck builder. Era un'unità delle build precedenti di Origins TCG, il gioco di carte digitale di Koin Games. Ultime statistiche note: costava 3 mana, aveva 2 di Potenza e 1 di Salute ed era Evil.",
    );
    assert.equal(
      lead("baker", "es"),
      "Baker ya no está en el juego, así que no se puede añadir en el deck builder. Era una unidad de las builds anteriores de Origins TCG, el juego de cartas digital de Koin Games. Últimas estadísticas conocidas: costaba 3 de maná, tenía 2 de Poder y 1 de Salud y era Evil.",
    );
    assert.equal(
      lead("baker", "pt"),
      "Baker não está mais no jogo, então não pode entrar em um deck no deck builder. Era um personagem das builds anteriores de Origins TCG, o jogo de cartas digital da Koin Games. Últimas estatísticas conhecidas: custava 3 de mana, tinha 2 de Poder e 1 de Vida e era Evil.",
    );
    assert.equal(
      lead("baker", "de"),
      "Baker ist nicht mehr im Spiel und lässt sich daher im Deckbuilder nicht hinzufügen. Er war ein Charakter aus früheren Builds von Origins TCG, dem digitalen Kartenspiel von Koin Games. Zuletzt bekannte Werte: Er kostete 3 Mana, hatte 2 Kraft und 1 Leben und war Evil.",
    );
    assert.equal(
      lead("baker", "ru"),
      "Baker больше нет в игре, поэтому эту карту нельзя добавить в конструкторе колод. Это персонаж из прежних сборок Origins TCG, цифровой карточной игры от Koin Games. Последние известные характеристики: стоила 3 ед. маны, имела Силу 2 и Здоровье 1, мировоззрение — Evil.",
    );
  });

  test("il vecchio nome chiude la frase: è anche una ricerca", () => {
    assert.match(lead("boots", "en"), /In earlier builds it was called Puss in Boots\.$/);
    assert.match(lead("boots", "it"), /Nelle build precedenti si chiamava Puss in Boots\.$/);
    assert.match(lead("boots", "es"), /En builds anteriores se llamaba Puss in Boots\.$/);
    assert.match(lead("boots", "pt"), /Em builds anteriores, se chamava Puss in Boots\.$/);
    assert.match(lead("boots", "de"), /In früheren Builds hieß er Puss in Boots\.$/);
    assert.match(lead("boots", "ru"), /В прежних сборках карта называлась Puss in Boots\.$/);
  });
});

describe("frase d'attacco: tutte le carte", () => {
  test("gioco e casa sempre dentro, niente buchi, ogni tipo con il suo modello", () => {
    const bad: string[] = [];
    for (const c of cards)
      for (const l of locales) {
        const playable = c.status === "active" && c.type !== "token";
        // carte entrate nel gioco dopo la verifica nella collezione (le otto di Dr. Frank, 05/11/2026): da quale patch, non verificate
        const fresh = playable && !checkedInGame(c);
        const text = partsText(cardLead(c, { decks: playable ? { n: 2, total: 16 } : undefined, ...cardRelations(c, cards) }, l));
        const problems = [
          !text.startsWith(c.name) && "nome in testa",
          !text.includes("Origins TCG") && "Origins TCG",
          !text.includes("Koin Games") && "Koin Games",
          /undefined|NaN|\?|\{|\}| {2}|\s[.,;]/.test(text) && "buchi",
          // "verificata nel gioco" solo sulle carte della collezione del gioco (CARDS-09)
          !playable && /checked in the game|verificat|verificad|vérifié|überprüft|проверен/.test(text) && "verificata",
          playable && !fresh && !/checked in the game|verificat|verificad|vérifié|im Spiel überprüft|проверено в игре/.test(text) && "stato",
          fresh &&
            !/has been in the game since the patch of .+, but it has not been checked in the game yet|È nel gioco dalla patch del .+, ma non è ancora stata verificata nel gioco|Está en el juego desde el parche del .+, pero todavía no se ha verificado en el juego|est dans le jeu depuis le patch du .+, mais n'a pas encore été vérifiée? dans le jeu|Está no jogo desde o patch de .+, mas ainda não foi verificad[oa] no jogo|ist seit dem Patch vom .+ im Spiel, wurde dort aber noch nicht überprüft|в игре с патча от .+, но в игре её ещё не проверяли/.test(text) &&
            "stato (carta nuova)",
          fresh && /checked in the game on|verificata il|verificad[oa] el|vérifiée? le|verificad[oa] em|im Spiel überprüft\)|проверено в игре/.test(text) && "verificata (carta nuova)",
          c.status === "removed" && !/is no longer in the game|non è più nel gioco|ya no está en el juego|n'est plus dans le jeu|não está mais no jogo|ist nicht mehr im Spiel| больше нет в игре/.test(text.slice(c.name.length, c.name.length + 36)) && "prima riga",
          c.type === "token" &&
            c.status === "active" &&
            !/cannot be added to a deck in the deck builder|non si può mettere nel mazzo con il deck builder|no se puede añadir a un mazo en el deck builder|impossible de l'ajouter à un deck dans le deck builder|não pode ser adicionada a um deck no deck builder|Im Deckbuilder lässt sie sich nicht in ein Deck aufnehmen|её нельзя добавить в колоду в конструкторе колод/.test(text) &&
            "deck builder",
        ].filter(Boolean);
        if (problems.length) bad.push(`${l} ${c.slug}: ${problems.join(", ")} — ${text}`);
      }
    assert.deepEqual(bad, []);
  });
});

describe("deckSentence", () => {
  const merlin = card("merlin");
  const spellbook = card("spellbook");
  test("i casi limite: nessun mazzo, un mazzo solo", () => {
    assert.equal(deckSentence(merlin, { n: 0, total: 0 }, "it"), "Su OriginsMeta non ci sono ancora mazzi pubblicati.");
    assert.equal(deckSentence(merlin, { n: 1, total: 1 }, "en"), "It leads the only deck published on OriginsMeta.");
    assert.equal(deckSentence(spellbook, { n: 0, total: 1 }, "es"), "El único mazo publicado en OriginsMeta no lo usa.");
    assert.equal(deckSentence(spellbook, { n: 1, total: 1 }, "it"), "È nell'unico mazzo pubblicato su OriginsMeta.");
    assert.equal(deckSentence(merlin, { n: 0, total: 0 }, "pt"), "Ainda não há decks publicados no OriginsMeta.");
    assert.equal(deckSentence(merlin, { n: 0, total: 1 }, "pt"), "O único deck publicado no OriginsMeta é liderado por outra Lendária.");
    assert.equal(deckSentence(spellbook, { n: 0, total: 1 }, "pt"), "O único deck publicado no OriginsMeta não usa esta carta.");
    assert.equal(deckSentence(merlin, { n: 0, total: 0 }, "de"), "Auf OriginsMeta wurden noch keine Decks veröffentlicht.");
    assert.equal(deckSentence(merlin, { n: 0, total: 1 }, "de"), "Das einzige auf OriginsMeta veröffentlichte Deck wird von einer anderen Legendären angeführt.");
    assert.equal(deckSentence(spellbook, { n: 1, total: 1 }, "de"), "Er steckt im einzigen auf OriginsMeta veröffentlichten Deck.");
    assert.equal(deckSentence(spellbook, { n: 3, total: 16 }, "de"), "Er steckt in 3 der 16 auf OriginsMeta veröffentlichten Decks.");
    assert.equal(deckSentence(merlin, { n: 0, total: 0 }, "ru"), "На OriginsMeta пока нет опубликованных колод.");
    assert.equal(deckSentence(merlin, { n: 0, total: 1 }, "ru"), "Единственную колоду, опубликованную на OriginsMeta, возглавляет другая Легендарная карта.");
    assert.equal(deckSentence(spellbook, { n: 1, total: 1 }, "ru"), "Есть в единственной колоде, опубликованной на OriginsMeta.");
    assert.equal(deckSentence(spellbook, { n: 3, total: 16 }, "ru"), "Есть в 3 из 16 опубликованных на OriginsMeta колод.");
    assert.equal(deckSentence(merlin, { n: 2, total: 21 }, "ru"), "Возглавляет 2 из 21 опубликованной на OriginsMeta колоды.");
    assert.equal(deckSentence(spellbook, { n: 0, total: 11 }, "ru"), "Ни одна из 11 опубликованных на OriginsMeta колод пока не использует эту карту.");
  });
  test("l'articolo italiano davanti ai numeri: dei 16, degli 11, degli 8", () => {
    assert.equal(itDei(16), "dei");
    assert.equal(itDei(11), "degli");
    assert.equal(itDei(8), "degli");
    assert.equal(itDei(80), "degli");
    assert.equal(itDei(110), "dei");
    assert.equal(itDei(11000), "degli");
    assert.equal(deckSentence(spellbook, { n: 3, total: 11 }, "it"), "È in 3 degli 11 mazzi pubblicati su OriginsMeta.");
  });
});

describe("In breve", () => {
  test("Merlin: gioco e patch con il link alla news; senza carte in comune fra due mazzi, niente terza domanda", () => {
    // Merlin con la sola patch 0.6.3: dalla 0.9.1 (16/12/2026) le sue patch sono due, controllate in fondo
    const merlin = { ...card("merlin"), history: card("merlin").history.slice(0, 1) };
    const items = cardBrief(merlin, facts("merlin", { n: 1, total: 16 }), "en");
    assert.deepEqual(
      items.map((i) => i.q),
      ["Is Merlin playable in Origins TCG?", "Has a patch changed Merlin?"],
    );
    // una patch sola: la si dice direttamente, senza "in 1 patch. The latest is…"
    assert.equal(partsText(items[1].a), "Yes: patch 0.6.3 (August 27, 2026) changed its Power from 3 to 5.");
    assert.equal(partsText(cardBrief(merlin, facts("merlin"), "it")[1].a), "Sì: la patch 0.6.3 del 27 agosto 2026 ha cambiato la Potenza da 3 a 5.");
    assert.equal(partsText(cardBrief(merlin, facts("merlin"), "es")[1].a), "Sí: el parche 0.6.3 del 27 de agosto de 2026 cambió su Poder de 3 a 5.");
    assert.equal(partsText(cardBrief(merlin, facts("merlin"), "pt")[1].a), "Sim: o patch 0.6.3 de 27 de agosto de 2026 mudou o Poder de 3 para 5.");
    assert.equal(cardBrief(merlin, facts("merlin"), "pt")[0].q, "Dá para jogar com Merlin em Origins TCG?");
    assert.equal(partsText(cardBrief(merlin, facts("merlin"), "de")[1].a), "Ja: Patch 0.6.3 vom 27. August 2026 änderte die Kraft von 3 auf 5.");
    assert.equal(cardBrief(merlin, facts("merlin"), "de")[0].q, "Ist Merlin in Origins TCG spielbar?");
    assert.equal(partsText(cardBrief(merlin, facts("merlin"), "ru")[1].a), "Да: патч 0.6.3 от 27 августа 2026 г. изменил Силу с 3 до 5.");
    assert.equal(cardBrief(merlin, facts("merlin"), "ru")[0].q, "Можно ли играть картой Merlin в Origins TCG?");
    assert.ok(items[1].a.some((p) => typeof p !== "string" && "path" in p && p.path === "/news/patch-0-6-3"));
    // numeri uguali e nota sul potere leggendario: non "il testo"
    assert.equal(partsText(cardBrief(card("merlin"), facts("merlin"), "en")[1].a), "Yes, in 2 patches. The latest is patch 0.9.1 (December 16, 2026), which changed its Legendary Power.");
    assert.equal(partsText(cardBrief(card("merlin"), facts("merlin"), "it")[1].a), "Sì, in 2 patch. L'ultima è la patch 0.9.1 del 16 dicembre 2026, che ha cambiato il potere leggendario.");
  });

  test("il conto dei mazzi sta nella frase d'attacco e non si ripete: la terza domanda sono le carte più spesso insieme", () => {
    const mates = [mate("genie", 2), mate("koschei", 2), mate("captain-ahab", 2), mate("spellbook", 1)];
    // Merlin non genera carte (Dracula sì: per lui la terza domanda è "quali carte genera")
    const en = cardBrief(card("merlin"), facts("merlin", { n: 2, total: 16 }, mates), "en");
    assert.equal(en[2].q, "Which cards are often in the same deck as Merlin?");
    assert.equal(partsText(en[2].a), "The cards found most often in the 2 decks it leads: Captain Ahab (in 2 of 2), Genie (in 2 of 2) and Koschei (in 2 of 2).");
    for (const l of locales) {
      const all = cardBrief(card("merlin"), facts("merlin", { n: 2, total: 16 }, mates), l).map((i) => partsText(i.a)).join(" ");
      assert.doesNotMatch(all, /OriginsMeta/, `${l}: il conto dei mazzi pubblicati è già nella frase d'attacco`);
    }
    // l'articolo italiano davanti a 8 e 11: "negli 8 mazzi che guida"; carta base: "nei suoi 8"
    assert.match(partsText(cardBrief(card("merlin"), facts("merlin", { n: 8, total: 16 }, mates), "it")[2].a), /^Le carte più presenti negli 8 mazzi che guida: Captain Ahab \(in 2 su 8\)/);
    assert.match(partsText(cardBrief(card("genie"), facts("genie", { n: 8, total: 16 }, [mate("dracula", 3)]), "it")[2].a), /^Le carte più presenti nei suoi 8 mazzi pubblicati: Dracula \(in 3 su 8\)\.$/);
    assert.match(partsText(cardBrief(card("genie"), facts("genie", { n: 3, total: 16 }, [mate("dracula", 3)]), "es")[2].a), /^Las cartas más presentes en sus 3 mazos publicados: Dracula \(en 3 de 3\)\.$/);
    assert.match(partsText(cardBrief(card("genie"), facts("genie", { n: 3, total: 16 }, [mate("dracula", 3)]), "pt")[2].a), /^As cartas mais presentes nos seus 3 decks publicados: Dracula \(em 3 de 3\)\.$/);
    assert.match(partsText(cardBrief(card("genie"), facts("genie", { n: 3, total: 16 }, [mate("dracula", 3)]), "de")[2].a), /^Die häufigsten Karten in den 3 veröffentlichten Decks mit dieser Karte: Dracula \(in 3 von 3\)\.$/);
    assert.match(partsText(cardBrief(card("merlin"), facts("merlin", { n: 2, total: 16 }, mates), "de")[2].a), /^Die häufigsten Karten in den 2 Decks, die er anführt: Captain Ahab \(in 2 von 2\), Genie \(in 2 von 2\) und Koschei \(in 2 von 2\)\.$/);
    assert.match(partsText(cardBrief(card("merlin"), facts("merlin", { n: 2, total: 16 }, mates), "ru")[2].a), /^Чаще всего в колодах, которые возглавляет эта карта \(всего 2\): Captain Ahab \(в 2 из 2\), Genie \(в 2 из 2\) и Koschei \(в 2 из 2\)\.$/);
    assert.match(partsText(cardBrief(card("genie"), facts("genie", { n: 3, total: 16 }, [mate("dracula", 3)]), "ru")[2].a), /^Чаще всего в опубликованных колодах с этой картой \(всего 3\): Dracula \(в 3 из 3\)\.$/);
    assert.equal(itNei(8), "negli");
    assert.equal(itNei(16), "nei");
  });

  test("carte create: la prima risposta dice lo stato senza ripetere chi la genera; senza una carta del gioco che la generi, non si può dire", () => {
    const garlic = cardBrief(card("garlic"), facts("garlic"), "en");
    assert.equal(partsText(garlic[0].a), "Yes, as a created card: it cannot be added to a deck in the deck builder, but it comes into a match from a card in the game's collection.");
    assert.equal(partsText(cardBrief(card("garlic"), facts("garlic"), "it")[0].a), "Sì, come carta generata: non si può mettere nel mazzo con il deck builder, ma in partita arriva da una carta della collezione del gioco.");
    for (const slug of ["reflection", "little-pig", "off-with-your-head"]) {
      assert.equal(createdFromDemo(facts(slug)), false, slug);
      // mai un "sì" senza una base verificabile, e nessuna fonte nominata (dal 25/09/2026)
      assert.match(partsText(cardBrief(card(slug), facts(slug), "en")[0].a), /^We cannot say for sure: no card text in the game creates it, and created cards are not in the game's collection\. /, slug);
      assert.match(partsText(cardBrief(card(slug), facts(slug), "it")[0].a), /^Non si può dire con certezza: nessun testo delle carte del gioco la genera, /, slug);
      assert.match(partsText(cardBrief(card(slug), facts(slug), "es")[0].a), /^No se puede decir con certeza: ningún texto de las cartas del juego la crea, /, slug);
      assert.match(partsText(cardBrief(card(slug), facts(slug), "pt")[0].a), /^Não dá para afirmar com certeza: nenhum texto das cartas do jogo a cria, /, slug);
      assert.match(partsText(cardBrief(card(slug), facts(slug), "de")[0].a), /^Das lässt sich nicht sicher sagen: Kein Kartentext des Spiels erschafft sie, /, slug);
      assert.match(partsText(cardBrief(card(slug), facts(slug), "ru")[0].a), /^Точно сказать нельзя: ни один текст карт игры её не создаёт, /, slug);
      assert.equal(partsText(cardBrief(card(slug), facts(slug), "en")[2].a), "No card text says so.", slug);
    }
    for (const c of cards.filter((x) => x.type === "token"))
      for (const l of locales) for (const g of facts(c.slug).createdBy.flat()) assert.ok(!partsText(cardBrief(c, facts(c.slug), l)[0].a).includes(g.name), `${l} ${c.slug}: ${g.name}`);
  });

  test("carte rimosse che generavano: al passato", () => {
    const en = cardBrief(card("headless-horseman"), facts("headless-horseman"), "en");
    assert.equal(en[2].q, "Which cards did Headless Horseman create?");
    assert.equal(partsText(en[2].a), "Headless Horseman created Pumpkin (from the card texts).");
    assert.equal(partsText(cardBrief(card("pumpkin-patch"), facts("pumpkin-patch"), "it")[2].a), "Pumpkin Patch generava Pumpkin (dai testi delle carte).");
    // Necromancer era fra le rimosse fino alla patch del 04/11/2026, che l'ha portata nel gioco (`enteredGame`): ora al presente
    assert.equal(partsText(cardBrief(card("necromancer"), facts("necromancer"), "it")[2].a), "Necromancer genera Zombie (dai testi delle carte).");
    assert.equal(partsText(cardBrief(card("pumpkin-patch"), facts("pumpkin-patch"), "es")[2].a), "Pumpkin Patch creaba Pumpkin (según los textos de las cartas).");
    assert.equal(cardBrief(card("headless-horseman"), facts("headless-horseman"), "pt")[2].q, "Quais cartas Headless Horseman criava?");
    assert.equal(partsText(cardBrief(card("headless-horseman"), facts("headless-horseman"), "pt")[2].a), "Headless Horseman criava Pumpkin (segundo os textos das cartas).");
    assert.equal(cardBrief(card("headless-horseman"), facts("headless-horseman"), "de")[2].q, "Welche Karten erschuf Headless Horseman?");
    assert.equal(partsText(cardBrief(card("headless-horseman"), facts("headless-horseman"), "de")[2].a), "Headless Horseman erschuf Pumpkin (laut den Kartentexten).");
    assert.equal(cardBrief(card("headless-horseman"), facts("headless-horseman"), "ru")[2].q, "Какие карты создавала Headless Horseman?");
    assert.equal(partsText(cardBrief(card("headless-horseman"), facts("headless-horseman"), "ru")[2].a), "Headless Horseman создавала Pumpkin (по текстам карт).");
  });

  test("le carte create dicono chi le genera, anche nelle build precedenti", () => {
    const it = cardBrief(card("pumpkin"), facts("pumpkin"), "it");
    assert.equal(it[2].q, "Quale carta genera Pumpkin?");
    assert.equal(partsText(it[2].a), "La genera Old MacDonald (dai testi delle carte). Nelle build precedenti la generavano anche Headless Horseman e Pumpkin Patch.");
    const pt = cardBrief(card("pumpkin"), facts("pumpkin"), "pt");
    assert.equal(pt[2].q, "Qual carta cria Pumpkin?");
    assert.equal(partsText(pt[2].a), "É criada por Old MacDonald (segundo os textos das cartas). Em builds anteriores, também era criada por Headless Horseman e Pumpkin Patch.");
    const de = cardBrief(card("pumpkin"), facts("pumpkin"), "de");
    assert.equal(de[2].q, "Welche Karte erschafft Pumpkin?");
    assert.equal(partsText(de[2].a), "Sie entsteht durch Old MacDonald (laut den Kartentexten). In früheren Builds entstand sie auch durch Headless Horseman und Pumpkin Patch.");
    const ru = cardBrief(card("pumpkin"), facts("pumpkin"), "ru");
    assert.equal(ru[2].q, "Какая карта создаёт Pumpkin?");
    assert.equal(partsText(ru[2].a), "Её создаёт Old MacDonald (по текстам карт). В прежних сборках её также создавали Headless Horseman и Pumpkin Patch.");
  });

  test("le carte che generano: la catena in avanti", () => {
    const es = cardBrief(card("van-helsing"), facts("van-helsing", { n: 2, total: 16 }), "es");
    assert.equal(partsText(es[2].a), "Van Helsing crea Van Helsing's Tools, que a su vez crea Garlic, Holy Water, Silver Bullet y Wooden Stake (según los textos de las cartas).");
    const pt = cardBrief(card("van-helsing"), facts("van-helsing", { n: 2, total: 16 }), "pt");
    assert.equal(partsText(pt[2].a), "Van Helsing cria Van Helsing's Tools, que por sua vez cria Garlic, Holy Water, Silver Bullet e Wooden Stake (segundo os textos das cartas).");
    const de = cardBrief(card("van-helsing"), facts("van-helsing", { n: 2, total: 16 }), "de");
    assert.equal(partsText(de[2].a), "Van Helsing erschafft Van Helsing's Tools; diese erschafft wiederum Garlic, Holy Water, Silver Bullet und Wooden Stake (laut den Kartentexten).");
    const ru = cardBrief(card("van-helsing"), facts("van-helsing", { n: 2, total: 16 }), "ru");
    assert.equal(partsText(ru[2].a), "Van Helsing создаёт Van Helsing's Tools, которая, в свою очередь, создаёт Garlic, Holy Water, Silver Bullet и Wooden Stake (по текстам карт).");
  });

  test("un cambio di allineamento e un cambio del solo testo", () => {
    assert.match(partsText(cardBrief(card("itsy-bitsy-spider"), facts("itsy-bitsy-spider"), "it")[1].a), /ha cambiato l'allineamento da Neutral a Evil\.$/);
    assert.match(partsText(cardBrief(card("silver-bullet"), facts("silver-bullet"), "en")[1].a), /^Yes, in 2 patches\..*which changed its text\.$/);
    assert.match(partsText(cardBrief(card("itsy-bitsy-spider"), facts("itsy-bitsy-spider"), "ru")[1].a), /изменил мировоззрение с Neutral на Evil\.$/);
    assert.match(partsText(cardBrief(card("silver-bullet"), facts("silver-bullet"), "ru")[1].a), /^Да, в патчах: 2\..*который изменил текст\.$/);
  });

  test("ogni carta, ogni lingua: 2 o 3 domande, risposte senza buchi, le rimosse dicono di no alla demo", () => {
    const bad: string[] = [];
    for (const c of cards)
      for (const l of locales) {
        const playable = c.status === "active" && c.type !== "token";
        const items = cardBrief(c, { decks: playable ? { n: 0, total: 16 } : undefined, ...cardRelations(c, cards) }, l);
        if (items.length < 2 || items.length > 3) bad.push(`${l} ${c.slug}: ${items.length} domande`);
        for (const it of items) if (/undefined|NaN|\{|\}| {2}/.test(it.q + partsText(it.a))) bad.push(`${l} ${c.slug}: ${it.q} ${partsText(it.a)}`);
        if (c.status === "removed" && !/^(No|No:|Non|Não|Nein|Нет)/.test(partsText(items[0].a))) bad.push(`${l} ${c.slug}: demo`);
      }
    assert.deepEqual(bad, []);
  });
});

describe("etichette e fonti", () => {
  /** Tutte le chiavi, anche annidate, di un oggetto di etichette. */
  const keys = (o: object, prefix = ""): string[] =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? keys(v as object, `${prefix}${k}.`) : [`${prefix}${k}`])).sort();

  test("le sette lingue hanno le stesse etichette, tutte scritte, con gli stessi segnaposto", () => {
    const en = keys(cardLabels.en);
    for (const l of locales) assert.deepEqual(keys(cardLabels[l]), en, l);
    const flat = (o: object): Record<string, string> =>
      Object.fromEntries(Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? Object.entries(flat(v as object)).map(([kk, vv]) => [`${k}.${kk}`, vv]) : [[k, String(v)]])));
    const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).filter((h) => h !== "dei").sort();
    const base = flat(cardLabels.en);
    for (const l of locales) {
      const labels = flat(cardLabels[l]);
      for (const [k, v] of Object.entries(labels)) {
        assert.ok(v.trim(), `${l} ${k} vuota`);
        assert.deepEqual(holes(v), holes(base[k]), `${l} ${k}`);
      }
    }
  });

  test("testo inglese del gioco e traduzione nostra: le etichette chieste dal piano", () => {
    assert.equal(cardLabels.it.textEnglish, "Testo inglese del gioco");
    assert.equal(cardLabels.es.textEnglish, "Texto en inglés del juego");
    assert.equal(cardLabels.it.textOurs, "Traduzione di OriginsMeta (glossario del gioco)");
    assert.equal(cardLabels.es.textOurs, "Traducción de OriginsMeta (glosario del juego)");
    // carte create e rimosse: il testo non è verificabile nel gioco, e l'etichetta dice solo questo (dal 25/09/2026 non
    // nomina più da dove viene), come la pagina inglese
    assert.equal(cardLabels.it.textEnglishWoo, "Testo inglese (non verificato nel gioco)");
    assert.equal(cardLabels.es.textEnglishWoo, "Texto en inglés (no verificado en el juego)");
    assert.equal(cardLabels.en.textWoo, "Card text (not checked in the game)");
    assert.equal(cardLabels.pt.textOurs, "Tradução do OriginsMeta (glossário do jogo)");
    assert.equal(cardLabels.pt.brief, "Em resumo");
    // tedesco: dal 20/10/2026 i testi della collezione sono quelli del gioco, la traduzione nostra (create e rimosse) usa
    // il glossario del gioco come nelle altre lingue
    assert.equal(cardLabels.de.textOurs, "Übersetzung von OriginsMeta (Glossar des Spiels)");
    assert.equal(cardLabels.de.brief, "Kurz gesagt");
    // russo: dal 20/10/2026 (la notte) i testi della collezione sono quelli del gioco, la traduzione nostra (create e
    // rimosse) usa il glossario del gioco come nelle altre lingue
    assert.equal(cardLabels.ru.textOurs, "Перевод OriginsMeta (глоссарий игры)");
    assert.equal(cardLabels.ru.brief, "Коротко");
  });

  test("\"Spesso nello stesso mazzo\": davanti a \"suoi\" l'articolo è sempre \"dei\", davanti al numero cambia", () => {
    for (const n of [2, 8, 11, 16]) assert.equal(fill(cardLabels.it.togetherIntro, { name: "Genie", min: 2, n }), `Carte presenti insieme a Genie in almeno 2 dei suoi ${n} mazzi pubblicati.`);
    assert.equal(fill(cardLabels.it.togetherIntroLed, { name: "Dracula", min: 2, n: 8, dei: itDei(8) }), "Carte presenti in almeno 2 degli 8 mazzi guidati da Dracula.");
  });

  test("misure della carta ufficiale da card-art.json, non dal file (la scheda è ISR)", () => {
    assert.deepEqual(cardImageSize({ key: "C00001_MB", image: "/cards/tuck.webp" }), { width: 480, height: 690 });
    assert.equal(cardImageSize({ key: "C00001_MB" }), undefined);
    assert.equal(cardImageSize({ key: "NESSUNA", image: "/cards/x.webp" }), undefined);
    for (const c of cards) if (c.image) assert.ok(cardImageSize(c)?.height, c.slug);
  });

  test("testi nel JSON-LD: solo del gioco, con la loro lingua, uguali su tutte le pagine", () => {
    const merlin = cardLdTexts(card("merlin"), false);
    assert.deepEqual(
      merlin.map((t) => t.lang),
      ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"],
    );
    assert.ok(merlin.every((t) => !/\n| {2}/.test(t.text)));
    // carte create e rimosse: il solo inglese, mai la nostra traduzione
    for (const slug of ["garlic", "baker"]) assert.deepEqual(cardLdTexts(card(slug), false).map((t) => t.lang), card(slug).ability ? ["en"] : [], slug);
    assert.deepEqual(cardLdTexts(card("merlin"), true), []);
  });

  test("stato nei dati strutturati: uguale in ogni lingua; le carte create senza catena da una carta giocabile non si dicono nel gioco", () => {
    assert.equal(cardStatusLd(card("merlin"), facts("merlin")), "In the game");
    assert.equal(cardStatusLd(card("garlic"), facts("garlic")), "Created card in the game");
    assert.equal(cardStatusLd(card("reflection"), facts("reflection")), "Created card, not verified in the game");
    assert.equal(cardStatusLd(card("baker"), facts("baker")), "No longer in the game (earlier builds)");
  });

  test("alt della carta ufficiale: nome, tipo, gioco, illustratore e © Koin Games", () => {
    const merlin = card("merlin");
    const illus = merlin.credit?.illus;
    assert.ok(illus);
    assert.equal(cardImageAlt(merlin, "en"), `Merlin, Legendary unit: official Origins TCG card, art by ${illus}, © Koin Games`);
    assert.equal(cardImageAlt(merlin, "it"), `Merlin, unità Leggendaria: carta ufficiale di Origins TCG, illustrazione di ${illus}, © Koin Games`);
    assert.equal(cardImageAlt(card("legion-of-the-dead"), "es").split(":")[0], "Legion of the Dead, hechizo Legendario");
    assert.equal(cardImageAlt(merlin, "pt"), `Merlin, personagem Lendário: carta oficial de Origins TCG, ilustração de ${illus}, © Koin Games`);
    assert.equal(cardImageAlt(merlin, "de"), `Merlin, Legendärer Charakter: offizielle Karte aus Origins TCG, Illustration von ${illus}, © Koin Games`);
    assert.equal(cardImageAlt(merlin, "ru"), `Merlin, Легендарный персонаж: официальная карта Origins TCG, иллюстрация: ${illus}, © Koin Games`);
    for (const c of cards) for (const l of locales) assert.match(cardImageAlt(c, l), /Origins TCG.*© Koin Games$/, `${l} ${c.slug}`);
  });

  test("riga sotto le statistiche: le carte create e rimosse non si dicono verificate nel gioco, e nessuna fonte è nominata", () => {
    assert.equal(asOfLine(card("merlin"), "it", cardSource), undefined);
    const notChecked: Record<Locale, RegExp> = {
      en: /not been checked in the game|cannot be checked in the game/,
      it: /non sono stati verificati nel gioco|non si può verificare nel gioco/,
      es: /no se han verificado en el juego|no se puede verificar en el juego/,
      fr: /n'ont pas été vérifiés dans le jeu|impossible à vérifier dans le jeu|pas vérifié[es]* dans le jeu/,
      pt: /não foram verificados no jogo|não é possível verificar no jogo/,
      de: /nicht im Spiel überprüft|im Spiel nicht überprüfbar/,
      ru: /не проверены в игре|проверить в игре нельзя/,
    };
    for (const l of locales) {
      for (const slug of ["garlic", "baker"]) {
        const line = asOfLine(card(slug), l, cardSource) ?? "";
        assert.match(line, notChecked[l], `${l} ${slug}`);
        assert.doesNotMatch(line, /World of Origins|worldoforigins|database|base de datos|import/i, `${l} ${slug}`);
      }
      // le carte rimosse: gli ultimi dati noti, con la patch dei dati importati
      assert.match(asOfLine(card("baker"), l, cardSource) ?? "", /0\.6\.3/, l);
    }
    assert.match(asOfLine(card("baker"), "en", cardSource) ?? "", /^No longer in the game/);
  });

  test("le patch si nominano con patchLabel, mai con l'id (anche quando l'import arriverà alla demo-0921)", () => {
    const later = { patch: "demo-0921" };
    for (const l of locales) {
      const text = asOfLine(card("baker"), l, later) ?? "";
      assert.match(text, /D[ée]mo · 21|Демо · 21/, l);
      assert.doesNotMatch(text, /demo-0921/, l);
    }
    // una patch che il sito non conosce resta com'è
    assert.match(asOfLine(card("baker"), "en", { patch: "0.7.0" }) ?? "", /as of patch 0\.7\.0/);
  });

  test("fillParts: i segnaposto diventano pezzi, anche elenchi di carte", () => {
    const parts = fillParts("Build a deck with {roots} for {name}.", { roots: [{ card: "a", text: "A" }, " or ", { card: "b", text: "B" }], name: "X" });
    assert.equal(partsText(parts), "Build a deck with A or B for X.");
    assert.equal(parts.filter((p) => typeof p !== "string").length, 2);
  });

  test("potere leggendario: vuoto finché non è letto nel gioco (SCHEDE-13), e solo per Leggendarie", () => {
    for (const [slug, text] of Object.entries(legendaryPowers)) {
      assert.ok(card(slug).legendary, slug);
      for (const l of locales) assert.ok(text?.[l]?.trim(), `${slug} ${l}`);
    }
  });
});

/**
 * Dal 25/09/2026, per decisione di Pierluigi, il sito non nomina e non linka World of Origins, il database della
 * community da cui `npm run import:woo` importa i dati delle carte: l'import resta uno strumento interno. Questo test
 * fallisce se il nome o il dominio ricompaiono nei testi pubblici scritti nel codice: etichette della scheda carta,
 * etichette di /about e dei dati strutturati del sito, dizionari, news, etichette dei tag, luoghi ed eventi; se
 * `cardSource` torna a portare nome o indirizzo della fonte, che le pagine potrebbero mostrare; e se `woo-cards.json`,
 * che cards.ts importa intero e che quindi arriva anche nei chunk del browser, torna ad avere nome o dominio.
 * Da estendere a faq.ts, guide e llms.txt quando saranno ripuliti anche loro (li sta modificando un altro lavoro).
 */
describe("World of Origins non si nomina nei testi pubblici", () => {
  const woo = /world\s*of\s*origins|worldoforigins/i;

  test("etichette, dizionari, news, tag, luoghi ed eventi", async () => {
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const entity: typeof import("./entityLabels") = await import("./entityLabels.ts");
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const dictEn: typeof import("./dictionaries/en") = await import("./dictionaries/en.ts");
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const dictIt: typeof import("./dictionaries/it") = await import("./dictionaries/it.ts");
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const dictEs: typeof import("./dictionaries/es") = await import("./dictionaries/es.ts");
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const newsModule: typeof import("./data/news") = await import("./data/news.ts");
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const keywords: typeof import("./keywordLabels") = await import("./keywordLabels.ts");
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const locationsModule: typeof import("./data/locations") = await import("./data/locations.ts");
    // @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
    const eventsModule: typeof import("./data/events") = await import("./data/events.ts");
    const sources: Record<string, unknown> = {
      cardLabels,
      entityLabels: entity.entityLabels,
      "dictionaries/en": dictEn.en,
      "dictionaries/it": dictIt.it,
      "dictionaries/es": dictEs.es,
      news: newsModule.news,
      keywordLabels: keywords.keywordLabels,
      locations: locationsModule.locations,
      locationTagLabels: locationsModule.locationTagLabels,
      events: eventsModule.events,
    };
    for (const [name, value] of Object.entries(sources)) assert.doesNotMatch(JSON.stringify(value), woo, name);
    for (const l of locales) assert.doesNotMatch(entity.aboutDisclaimer(l) + entity.aboutChecks(l, { date: "D", count: 1, textsDate: "T" }).join(" "), woo, l);
  });

  test("le frasi della scheda di ogni carta, in ogni lingua", () => {
    const bad: string[] = [];
    for (const c of cards)
      for (const l of locales) {
        const f = facts(c.slug, c.status === "active" && c.type !== "token" ? { n: 1, total: 16 } : undefined);
        const text = [partsText(cardLead(c, f, l)), ...cardBrief(c, f, l).map((i) => i.q + partsText(i.a)), asOfLine(c, l, cardSource) ?? "", cardStatusLd(c, f)].join(" ");
        if (woo.test(text)) bad.push(`${l} ${c.slug}`);
      }
    assert.deepEqual(bad, []);
  });

  test("cardSource porta solo patch e data dell'import, niente nome né indirizzo della fonte", () => {
    assert.deepEqual(Object.keys(cardSource).sort(), ["fetched", "patch"]);
  });

  test("woo-cards.json, che arriva intero nei chunk del browser, non nomina la fonte", () => {
    const raw = readFileSync(new URL("./data/woo-cards.json", import.meta.url), "utf8");
    const json = JSON.parse(raw) as Record<string, unknown>;
    assert.deepEqual(Object.keys(json).sort(), ["cards", "fetched", "patch"]);
    assert.doesNotMatch(raw, woo);
  });
});

describe("carte entrate nel gioco dopo la verifica (05/11/2026), verificate l'11/11/2026", () => {
  // Le otto di Dr. Frank, nel gioco dalla patch del 04/11/2026 (cards.ts, `enteredGame`): dalla verifica dell'11/11/2026
  // sono lette nel gioco come le altre; `newCards` torna a riempirsi solo con carte entrate con una patch successiva.
  const frank = ["doppelganger", "dr-frank", "franken-bride", "franks-monster", "its-alive", "morgan-le-fay", "necromancer", "red-knight"];
  // Le ventuno della 0.9.1 (16/12/2026): nel gioco dalle note di Koin, da leggere nel gioco (cardsVerified resta all'08/12)
  const v091 = ["balor", "barry", "bass-reeves", "blue-knight", "buffalo-bill", "butch-cassidy", "cinderella", "el-charro-negro", "gargoyle", "glass-slipper", "jabberwock", "lil-billy-goat-gruff", "little-miss-muffet", "moriarty", "phantom-of-the-opera", "pied-piper", "prince-charming", "queen-guinevere", "sherlock", "tigger", "watson"];
  test("attendono la verifica solo le ventuno della 0.9.1: le otto di Dr. Frank sono nel gioco e verificate", () => {
    assert.deepEqual(newCards.map((c) => c.slug).sort(), v091);
    for (const slug of v091) assert.equal(checkedInGame(card(slug)), false, slug);
    for (const slug of frank) {
      const c = card(slug);
      assert.equal(c.status, "active", slug);
      assert.equal(c.since, "ea-1104", slug);
      assert.equal(checkedInGame(c), true, slug);
    }
    assert.equal(checkedInGame(card("merlin")), true);
    assert.equal(checkedInGame(card("zombie")), false);
  });
  test("frase d'attacco e In breve dicono la verifica, la riga dei dati non dice più che manca", () => {
    const lead = partsText(cardLead(card("dr-frank"), facts("dr-frank", { n: 1, total: 16 }), "en"));
    assert.match(lead, /checked in the game on December 8, 2026/);
    assert.doesNotMatch(lead, /not been checked/);
    for (const slug of frank) assert.equal(asOfLine(card(slug), "en", cardSource), undefined, slug);
    assert.equal(
      partsText(cardBrief(card("merlin"), facts("merlin"), "en")[0].a),
      "Yes: it is one of the 15 Legendaries in the game and was checked in the game's collection on December 8, 2026, so it can lead a deck in the deck builder.",
    );
  });
  test("nel JSON-LD i testi del gioco in tutte le lingue, come le altre carte della collezione", () => {
    assert.deepEqual(cardLdTexts(card("necromancer"), false).map((t) => t.lang), ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"]);
  });
});
