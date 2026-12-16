import type { Locale } from "@/lib/i18n";
import type { GuideSlug } from "./guides";

/**
 * FAQ approvate: le risposte che restano. Sono testo scritto e riletto da noi, non generate al momento —
 * l'assistente della pagina serve per le domande nuove, queste sono quelle che valgono per tutti.
 *
 * Perché stanno qui e non in un database: sono contenuto editoriale come le guide, entrano nell'HTML statico
 * (quindi Google le legge) e finiscono nei dati strutturati FAQPage della pagina.
 *
 * Come cresce questo file: dalle domande che arrivano davvero. Quando una domanda torna spesso e la risposta
 * regge, si scrive qui in inglese, italiano, spagnolo, francese, portoghese, tedesco e russo e smette di costare una chiamata al modello.
 * `cards` e `guides` sono gli slug da collegare sotto la risposta. `news` (dal 25/09/2026, MQ-06) porta all'articolo
 * che fa da fonte o da pagina di riferimento, con il testo del link scritto per quella lingua ("Crimson Cup rules",
 * dalla mappa delle query): le stesse news in ogni lingua, lo controlla `newsMeta.test.ts`.
 *
 * Da 6 a 15 risposte con l'Ondata 3 del piano SEO/GEO (25/09/2026, GEO-12, MQ-12): le domande che il picco dello
 * Steam Next Fest farà (data di uscita, lingue, mobile, Riftbound, progressi della demo, classificata, Leggendarie,
 * codici dei mazzi, elenco delle carte). Ogni risposta ha il link alla sua pagina primaria (mappa delle query) e
 * dice da dove viene ogni fatto, con la data in cui l'abbiamo letto. `links` (dalla stessa data) porta a una sezione
 * del sito quando la pagina primaria non è una guida né una news (il deck builder per i codici, il database carte):
 * `path` senza lingua, `label` scritta per quella lingua. I numeri che cambiano con una patch (le Leggendarie, le
 * carte del gioco) li controlla `faq.test.ts` sul database delle carte, così non restano indietro.
 *
 * Dal 28/10/2026 (fine della demo il 27/10/2026, Accesso anticipato 0.8) le risposte parlano del gioco in Accesso
 * anticipato: la demo resta solo come fatto passato (date, patch della demo del 21/09, menu letto a settembre).
 * L'ordine è quello della pagina: prima le domande del festival sul gioco, poi demo ed eventi, poi i mazzi.
 *
 * Dati delle carte (decisione di Pierluigi del 25/09/2026, sera): le risposte non nominano la fonte dell'import
 * delle carte e non chiamano "ufficiali" gli ID delle carte; dicono che cosa è verificato nel gioco, che cosa viene
 * dalle patch notes e che le carte create e le rimosse non sono verificate. Lo controlla faq.test.ts.
 *
 * Le domande di questa pagina sono scritte in modo diverso da quelle delle FAQ delle guide (la guida alla roadmap
 * chiede "Is there a mobile version of Origins TCG?", qui "Is Origins TCG on Android or iOS?"): /faq è la pagina
 * ponte che risponde in breve e rimanda alla pagina primaria, e la stessa domanda con la stessa risposta non compare
 * in due FAQPage del sito.
 */
export type Faq = {
  id: string;
  q: string;
  a: string;
  cards?: string[];
  guides?: GuideSlug[];
  news?: { slug: string; label: string }[];
  links?: { path: string; label: string }[];
  /**
   * Altre parole e frasi con cui si fa la stessa domanda ("release date", "Android", "¿está en español?"): servono
   * solo alla ricerca dell'assistente (`risposteApprovate` in src/lib/faq/retrieve.ts), non vanno sulla pagina né nei
   * dati strutturati. Una parola vale come una parola della domanda; una frase, o una parola di tre lettere come
   * "ios", deve comparire intera nella domanda di chi scrive. Accenti e maiuscole non contano.
   */
  keywords?: string[];
};

/** Le 15 Leggendarie del gioco (con Cinderella e Phantom of the Opera dalla 0.9.1 del 16/12/2026: cards.ts, `enteredGame`), per le schede sotto la risposta. */
const legendaries = [
  "beowulf",
  "cinderella",
  "dorothy",
  "dr-frank",
  "dracula",
  "king-arthur",
  "legion-of-the-dead",
  "merlin",
  "mulan",
  "phantom-of-the-opera",
  "queen-of-hearts",
  "robin-hood",
  "three-not-so-little-pigs",
  "van-helsing",
  "wicked-stepmother",
];

const en: Faq[] = [
  {
    id: "release-date",
    q: "When does Origins TCG come out?",
    a: "It is already out in Early Access: Origins TCG has been free to play on Steam since 27 October 2026, with version 0.8, the update that ended the demo. Koin Games aims to leave Early Access with version 1.0 around 17 March 2027, a date the Steam page gives as indicative and subject to change (read on 28 October 2026). Before that, the free demo was on Steam from 15 July to 27 October 2026. Our roadmap keeps every confirmed date.",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["release", "released", "launch", "come out", "comes out", "release date", "launch date", "early access", "full release", "1.0", "version 1.0"],
  },
  {
    id: "languages",
    q: "What languages is Origins TCG in?",
    a: "Since patch 0.7 of 29 September 2026 the game supports 13 languages: English, French, Italian, German, Spanish (Spain), Spanish (Latin America), Portuguese (Brazil), Portuguese (Portugal), Japanese, Korean, Polish, Russian and Simplified Chinese (official patch notes). The Steam page lists the same 13 for the interface, with full audio in English only (read on 30 September and again on 28 October 2026). To change language, right-click the game in your Steam library, then Properties, Language. OriginsMeta is in English, Italian, Spanish, French (since 7 October 2026), Portuguese, German and Russian (all three since 20 October 2026), with the game's own card texts in Italian, Spanish, French, Portuguese, German and Russian (the German and Russian ones read in the game on 20 October 2026).",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "Patch 0.7 notes" }],
    keywords: ["language", "english", "italian", "spanish", "french", "german", "russian", "translated", "translation", "subtitles", "voice", "espanol", "italiano"],
  },
  {
    id: "mobile",
    q: "Is Origins TCG on Android or iOS?",
    a: "Not yet. The Steam page lists Windows and macOS (read on 25 September 2026). On its pre-registration page Koin Games writes that mobile pack opening is coming: “We have our sights set on 2027 for Origins on Mobile.” Neither page says whether that means Android, iOS or both. The game had a soft launch on the App Store in selected regions in November 2025, before the studio moved card trading to Steam.",
    guides: ["roadmap-and-dates"],
    keywords: ["mobile", "phone", "smartphone", "tablet", "iphone", "ipad", "android", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "Is Origins TCG the same as Riftbound Origins?",
    a: "No. Origins TCG is the digital trading card game by Koin Games, on Steam, with a cast of public-domain legends such as Robin Hood, Mulan and Dracula. “Riftbound Origins” is a card set of Riftbound, the League of Legends trading card game (official Riftbound site, read on 25 September 2026): another game, not made by Koin Games. Searching for “Origins” decks or cards can bring up both.",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "Is Origins TCG pay-to-win?",
    a: "Koin Games says no: every player gets every card for free, and what you buy are collectible versions — graded, limited, tradable on the Steam Market — so money changes what you own, not what you can play. On the Steam page (read on 28 October 2026) Koin writes that the game will remain free-to-play and free-to-compete forever, during Early Access and after, that spending money will never unlock stronger cards or give an advantage in gameplay, and that Early Access will feature some premium paid features. What money buys, in detail, is in our guide.",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "p2w", "free-to-play", "free to play", "free-to-compete", "microtransactions"],
  },
  {
    id: "kickstarter",
    q: "Until when is the Origins TCG Kickstarter open?",
    a: "Until 2 December 2026 at 08:01 UTC, according to the campaign page. It opened on 27 October 2026, the day Origins TCG went into Early Access, and Koin Games announced it on Steam with the post “The Origins Kickstarter is LIVE”. The campaign is for the Alpha Set “Myths & Legends”, a Kickstarter exclusive of 218 cards that Koin says it will release gradually throughout Early Access. Koin Games' CEO, Tim Jooste, had given the date on X on 17 September 2026 (“back the Alpha Edition Kickstarter (Oct 27th)”), and the demo's main menu showed it as “Coming soon – Oct 27”. Our Kickstarter guide keeps everything up to date.",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "Kickstarter AMA of 10 September" }],
    keywords: ["kickstarter", "crowdfunding", "pre-registration", "preregistration", "preregister", "deposit", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "Do I keep my progress from the Origins TCG demo?",
    a: "Yes. The demo ended on 27 October 2026 with version 0.8, and Koin Games' Steam post about it says: “Your account, collection, progression, and everything else now live in the Early Access version of Origins.” On the official Discord, Koin's Studio Head, Mawr, added that all progress has been transferred to Early Access and that the demo can be uninstalled. Earlier, on 21 September 2026, Koin had already let whoever played the demo, the playtest or both keep whichever progress was further ahead, “so no one will have to unlock cards again”.",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "Demo update of 21 September" },
      { slug: "demo-2-progress-carryover", label: "Demo 1 unlocks carry over" },
    ],
    keywords: ["progress", "unlock", "unlocks", "carry over", "carries over", "transfer", "wipe", "reset"],
  },
  {
    id: "ranked",
    q: "When can I play ranked in Origins TCG?",
    a: "Right now: ranked opened in the demo with update 0.7.1 of 15 October 2026, four days before Steam Next Fest, and since 27 October 2026 it is part of the Early Access version. Version 0.8 opened the Grandmaster Division, with its world leaderboard, and the first ranked season of Early Access should end sometime in early December, with limited-edition rewards for those who finish at the highest ranks (Koin's plan, which may change). Ranked already existed in the closed playtest, from patch 0.6.1 of 14 August 2026: a ladder of divisions up to Grandmaster.",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "Demo 0.7.1: ranked opens" },
      { slug: "patch-0-6-1-ranked", label: "Patch 0.6.1: the ranked ladder" },
    ],
    keywords: ["ranked", "ladder", "grandmaster", "ranking", "leaderboard", "divisions"],
  },
  {
    id: "crimson-cup",
    q: "When is the Crimson Cup and what do you win?",
    a: "From 19 to 25 October 2026, during Steam Next Fest: five qualifiers of 512 spots each between the 19th and the 22nd (AMER on the 19th at 7pm EST, EMEA on the 20th at 7pm CEST, AMER on the 21st at 9pm EST, APAC and EMEA on the 22nd), playoffs on the 24th, finals on the 25th. Prizes worth $10,000 in total, split between cash, collectibles and promo cards: the winner gets a 1/1 Dracula promo card, two booster box cases and $1,500, promo cards go down to the top 32 and packs to the top 256. Sign-ups are on Koin's official Discord, and check-in closes five minutes before each qualifier: miss it and you can't play. It was won by CoachCrono on 25 October 2026, from the losers bracket.",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Crimson Cup rules" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono wins the Crimson Cup" }],
    keywords: ["prize", "prizes", "prize pool", "qualifier", "qualifiers", "check-in", "check in", "playoffs"],
  },
  {
    id: "conquest",
    q: "How does the Conquest format work?",
    a: "You register more than one deck, and the decks must differ from each other. Your opponent bans one of your decks, and you win the match by beating them with each of the decks that are left. At the Crimson Cup there are three decks with at least 8 unique cards between each pair, decklists stay hidden until the top 4 (in the ban you only see the Legendary), and best-of-five matches have no ban: you must win with all three. Koin first ran it at Big Bob's Playtest Battle, where each deck needed a different Legendary and at least nine cards of difference.",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Crimson Cup rules" }],
    keywords: ["conquest", "three decks", "ban", "unique cards"],
  },
  {
    id: "deck-rules",
    q: "How many cards does a deck have in Origins TCG?",
    a: "Twenty-five: one Legendary and twelve different cards, each played in two copies. You pick the thirteen names, the game doubles the twelve base cards for you. The deck builder on this site enforces the rule and tells you what is missing.",
    guides: ["origins-tcg-explained"],
    keywords: ["how many cards", "deck size", "legal", "copies", "deck rules"],
  },
  {
    id: "legendaries",
    q: "Which Legendaries are in Origins TCG?",
    a: "There are 15 in the game, with the stats of patch 0.9.1 of 16 December 2026: Beowulf, Cinderella, Dorothy, Dr. Frank, Dracula, King Arthur, Legion of the Dead, Merlin, Mulan, Phantom of the Opera, Queen of Hearts, Robin Hood, Three Not So Little Pigs, Van Helsing and Wicked Stepmother. Dr. Frank came into the game with the patch of 4 November, in the Relentless deck of the boss Cyber Queen; Beowulf with update 0.9 of 8 December, Cinderella and Phantom of the Opera with patch 0.9.1 of 16 December. Every deck is led by exactly one of them; Legion of the Dead is the only spell, the other fourteen are units. Each has its own page in our card database, with the card text, the stats and the balance history.",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "Card database" }],
    keywords: ["legendary", "legendaries"],
  },
  {
    id: "deck-code",
    q: "How do I import a deck code?",
    a: "To bring a deck from the game to this site, paste its code (it starts with OTCG2) into the box at the top of our deck builder and press “Import”: the box also reads a share link or a text list, and names any card it cannot match. The other way round, a deck page on OriginsMeta has a “Copy game code” button when the site has the ID of every card in the deck; in the deck builder, on the same condition, the code is under “Share”. That is the code to paste into Origins.",
    links: [
      { path: "/deck-builder", label: "Deck builder" },
      { path: "/decks", label: "Community decks" },
    ],
    keywords: ["code", "codes", "import", "export", "kgbldc", "otcg2", "game code", "deck code"],
  },
  {
    id: "card-list",
    q: "Where can I see every Origins TCG card?",
    a: "In our card database: the 163 cards of the game with their current stats, the balance history of each one and the text in English, Italian, Spanish, French, Portuguese, German, Russian and Simplified Chinese. We checked 142 of them in the game's collection on 8 December 2026; the 21 that came with patch 0.9.1 on 16 December, and the changes of that patch, follow Koin's notes until we can read them in the game. Plus 23 created cards, the ones that exist only when another card makes them: they are not in the game's collection, so they have not been checked in the game, and their text is the one in the game's files. In the game, the collection is on the Cards tab of My Decks: turn on the “Unowned” filter to see the cards you don't own yet as well.",
    links: [{ path: "/cards", label: "Card database" }],
    keywords: ["card list", "list of cards", "all cards", "all the cards", "every card", "card database", "database", "collection", "unowned"],
  },
  {
    id: "where-cards",
    q: "Where do the card stats on this site come from?",
    a: "Costs, stats, rarities, alignments and texts of the 142 cards in the game's collection were checked one by one in the game on 8 December 2026, on Early Access version 0.9: in the collection, and in the game's own texts in English, Italian, Spanish, French, Portuguese, German, Russian and Simplified Chinese. The 21 cards added by patch 0.9.1 of 16 December and its balance changes come from Koin's notes and have not been checked yet. Balance changes come from the official patch notes on Steam and on the official Discord; when a card changes without being in the notes, as Trash for Treasure did on 4 November, the site follows the game. Created and removed cards are not in the game's collection, so they have not been checked in the game; the text of created cards is the one in the game's files. The illustrations are the official ones from Koin Games; the sagas and the notes on each legend are ours.",
    news: [
      { slug: "patch-notes-0-9", label: "Update 0.9 notes" },
      { slug: "balance-patch-1123-harvest-bowl", label: "Patch notes of 23 November" },
      { slug: "balance-patch-1117-sherwood-forest", label: "Patch notes of 17 November" },
      { slug: "balance-patch-1104-cyber-queen", label: "Patch notes of 4 November" },
      { slug: "patch-0-7", label: "Patch 0.7 notes" },
      { slug: "demo-patch-notes-0921", label: "Demo patch notes of 21 September" },
    ],
    keywords: ["stats", "source", "sources", "data", "accurate", "verified", "checked"],
  },
];

const it: Faq[] = [
  {
    id: "release-date",
    q: "Quando esce Origins TCG?",
    a: "È già uscito in Accesso anticipato: Origins TCG si gioca gratis su Steam dal 27 ottobre 2026, con la versione 0.8, l'aggiornamento che ha chiuso la demo. Koin Games punta a uscire dall'Accesso anticipato con la versione 1.0 intorno al 17 marzo 2027, una data che la pagina Steam dà come indicativa e che può cambiare (letta il 28 ottobre 2026). Prima, dal 15 luglio al 27 ottobre 2026, su Steam c'era la demo gratuita. La nostra roadmap raccoglie tutte le date confermate.",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["esce", "uscita", "lancio", "data di uscita", "early access", "accesso anticipato", "release", "1.0", "versione 1.0"],
  },
  {
    id: "languages",
    q: "In che lingue è Origins TCG?",
    a: "Dalla patch 0.7 del 29 settembre 2026 il gioco supporta 13 lingue: inglese, francese, italiano, tedesco, spagnolo (Spagna), spagnolo (America latina), portoghese (Brasile), portoghese (Portogallo), giapponese, coreano, polacco, russo e cinese semplificato (patch notes ufficiali). La pagina Steam elenca le stesse 13 per l'interfaccia, con l'audio completo solo in inglese (letta il 30 settembre e di nuovo il 28 ottobre 2026). Per cambiare lingua: tasto destro sul gioco nella libreria di Steam, Proprietà, Lingua. OriginsMeta è in italiano, inglese, spagnolo, francese (dal 7 ottobre 2026), portoghese, tedesco e russo (tutti e tre dal 20 ottobre 2026), con i testi delle carte del gioco in italiano, spagnolo, francese, portoghese, tedesco e russo (quelli tedeschi e russi letti nel gioco il 20 ottobre 2026).",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "Patch notes della 0.7" }],
    keywords: ["lingua", "lingue", "italiano", "inglese", "spagnolo", "francese", "tedesco", "russo", "tradotto", "traduzione", "sottotitoli", "doppiaggio", "ita"],
  },
  {
    id: "mobile",
    q: "Origins TCG c'è su Android o iOS?",
    a: "Non ancora. La pagina Steam elenca Windows e macOS (letta il 25 settembre 2026). Sulla sua pagina di pre-registrazione Koin Games scrive che l'apertura dei pacchetti su mobile è in arrivo e che l'obiettivo è il 2027: “We have our sights set on 2027 for Origins on Mobile.” Nessuna delle due pagine dice se si tratta di Android, di iOS o di entrambi. Nel novembre 2025 il gioco ha avuto un soft launch sull'App Store in alcune regioni, prima che lo studio spostasse lo scambio delle carte su Steam.",
    guides: ["roadmap-and-dates"],
    keywords: ["mobile", "telefono", "cellulare", "smartphone", "tablet", "iphone", "ipad", "android", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "Origins TCG è la stessa cosa di Riftbound Origins?",
    a: "No. Origins TCG è il gioco di carte collezionabili digitale di Koin Games, su Steam, con un cast di leggende di pubblico dominio come Robin Hood, Mulan e Dracula. “Riftbound Origins” è un set di carte di Riftbound, il gioco di carte collezionabili di League of Legends (sito ufficiale di Riftbound, letto il 25 settembre 2026): un altro gioco, che non è di Koin Games. Cercando mazzi o carte di “Origins” può capitare di trovarli tutti e due.",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "Origins TCG è pay-to-win?",
    a: "Koin Games dice di no: tutte le carte si ottengono gratis, e quello che si compra sono le versioni da collezione — gradate, limitate, scambiabili sul Mercato Steam — quindi i soldi cambiano quello che possiedi, non quello che puoi giocare. Sulla pagina Steam (letta il 28 ottobre 2026) Koin scrive che il gioco resterà free-to-play e free-to-compete per sempre, durante l'Accesso anticipato e dopo, che spendere soldi non sbloccherà mai carte più forti né darà un vantaggio in partita, e che l'Accesso anticipato avrà alcune funzioni premium a pagamento. Che cosa compra il denaro, nel dettaglio, è nella nostra guida.",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "p2w", "gratis", "gratuito", "free-to-play", "free to play", "free-to-compete", "microtransazioni"],
  },
  {
    id: "kickstarter",
    q: "Fino a quando è aperto il Kickstarter di Origins TCG?",
    a: "Fino al 2 dicembre 2026 alle 9:01 ora italiana, secondo la pagina della campagna. È partito il 27 ottobre 2026, il giorno in cui Origins TCG è entrato in Accesso anticipato, e Koin Games l'ha annunciato su Steam con il post “The Origins Kickstarter is LIVE”. La campagna è per l'Alpha Set “Myths & Legends”, un'esclusiva del Kickstarter da 218 carte che Koin dice di voler rilasciare un po' alla volta durante l'Accesso anticipato. La data l'aveva data il CEO di Koin Games, Tim Jooste, su X il 17 settembre 2026 (“back the Alpha Edition Kickstarter (Oct 27th)”), e il menu principale della demo mostrava il Kickstarter come “Coming soon – Oct 27”. La nostra guida al Kickstarter tiene tutto aggiornato.",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "AMA sul Kickstarter del 10 settembre" }],
    keywords: ["kickstarter", "crowdfunding", "pre-registrazione", "preregistrazione", "preregistrarsi", "deposito", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "I progressi della demo di Origins TCG restano?",
    a: "Sì. La demo è finita il 27 ottobre 2026 con la versione 0.8, e il post di Koin Games su Steam lo dice chiaro: account, collezione, progressi e tutto il resto ora stanno nella versione in Accesso anticipato di Origins. Sul Discord ufficiale lo Studio Head di Koin, Mawr, ha aggiunto che tutti i progressi sono stati trasferiti all'Accesso anticipato e che la demo si può disinstallare. Già il 21 settembre 2026 Koin aveva fatto conservare a chi aveva giocato la demo, il playtest o entrambi i progressi del percorso più avanzato, “così nessuno dovrà sbloccare di nuovo le carte”.",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "Aggiornamento della demo del 21 settembre" },
      { slug: "demo-2-progress-carryover", label: "Gli sblocchi della Demo 1 restano" },
    ],
    keywords: ["progressi", "sblocchi", "sbloccare", "salvataggio", "si perdono", "reset"],
  },
  {
    id: "ranked",
    q: "Quando si può giocare la classificata di Origins TCG?",
    a: "Già adesso: la classificata è partita nella demo con l'aggiornamento 0.7.1 del 15 ottobre 2026, quattro giorni prima dello Steam Next Fest, e dal 27 ottobre 2026 fa parte della versione in Accesso anticipato. La versione 0.8 ha aperto la divisione Grandmaster, con la sua classifica mondiale, e la prima stagione classificata dell'Accesso anticipato dovrebbe finire a inizio dicembre, con ricompense in edizione limitata per chi chiude ai ranghi più alti (è il piano di Koin, può cambiare). La classificata c'era già nel playtest chiuso, dalla patch 0.6.1 del 14 agosto 2026: una ladder a divisioni fino a Grandmaster.",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "Demo 0.7.1: parte la classificata" },
      { slug: "patch-0-6-1-ranked", label: "Patch 0.6.1: la classificata" },
    ],
    keywords: ["classificata", "ranked", "ladder", "grandmaster", "divisioni"],
  },
  {
    id: "crimson-cup",
    q: "Quando è la Crimson Cup e che cosa si vince?",
    a: "Dal 19 al 25 ottobre 2026, durante lo Steam Next Fest: cinque qualificazioni da 512 posti fra il 19 e il 22 (AMER il 19 alle 19 EST, EMEA il 20 alle 19 CEST, AMER il 21 alle 21 EST, APAC ed EMEA il 22), playoff il 24, finali il 25. Premi per un valore complessivo di 10.000 $, divisi fra denaro, collezionabili e carte promo: chi vince prende una carta promo Dracula 1/1, due case di booster box e 1.500 $, le carte promo arrivano fino alla top 32 e i pacchetti fino alla top 256. Le iscrizioni sono sul Discord ufficiale di Koin, e il check-in chiude cinque minuti prima di ogni qualificazione: chi lo salta non gioca. L'ha vinta CoachCrono il 25 ottobre 2026, risalendo dal tabellone dei perdenti.",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Regole della Crimson Cup" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono vince la Crimson Cup" }],
    keywords: ["premi", "premio", "montepremi", "qualificazioni", "qualificazione", "check-in", "check in", "playoff"],
  },
  {
    id: "conquest",
    q: "Come funziona il formato Conquest?",
    a: "Si registrano più mazzi, e i mazzi devono essere diversi fra loro. L'avversario ne banna uno, e il match si vince battendolo con tutti i mazzi che restano. Alla Crimson Cup i mazzi sono tre, con almeno 8 carte uniche fra ogni coppia, le liste restano segrete fino alla top 4 (nel ban si vede solo la Leggendaria) e al meglio delle cinque non c'è ban: si vince con tutti e tre. Koin lo ha provato la prima volta a Big Bob's Playtest Battle, dove ogni mazzo doveva avere una Leggendaria diversa e almeno nove carte di differenza.",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Regole della Crimson Cup" }],
    keywords: ["conquest", "tre mazzi", "ban", "carte uniche"],
  },
  {
    id: "deck-rules",
    q: "Quante carte ha un mazzo di Origins TCG?",
    a: "Venticinque: una Leggendaria e dodici carte diverse, ognuna giocata in due copie. Tu scegli i tredici nomi, il gioco raddoppia da solo le dodici carte base. Il deck builder di questo sito applica la regola e ti dice che cosa manca.",
    guides: ["origins-tcg-explained"],
    keywords: ["quante carte", "legale", "copie", "regole del mazzo"],
  },
  {
    id: "legendaries",
    q: "Quali Leggendarie ci sono in Origins TCG?",
    a: "Nel gioco ce ne sono 15, con le statistiche della patch 0.9.1 del 16 dicembre 2026: Beowulf, Cinderella, Dorothy, Dr. Frank, Dracula, King Arthur, Legion of the Dead, Merlin, Mulan, Phantom of the Opera, Queen of Hearts, Robin Hood, Three Not So Little Pigs, Van Helsing e Wicked Stepmother. Dr. Frank è entrato nel gioco con la patch del 4 novembre, nel mazzo Relentless del boss Cyber Queen; Beowulf con l'aggiornamento 0.9 dell'8 dicembre, Cinderella e Phantom of the Opera con la patch 0.9.1 del 16 dicembre. Ogni mazzo ne ha una sola a guidarlo; Legion of the Dead è l'unica magia, le altre quattordici sono unità. Ognuna ha la sua scheda nel nostro database carte, con il testo della carta, le statistiche e lo storico dei bilanciamenti.",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "Database carte" }],
    keywords: ["leggendaria", "leggendarie", "legendary"],
  },
  {
    id: "deck-code",
    q: "Come si importa il codice di un mazzo?",
    a: "Per portare un mazzo dal gioco a questo sito, incolla il suo codice (comincia con OTCG2) nella casella in cima al nostro deck builder e premi “Importa”: la casella legge anche un link di condivisione o una lista in testo, e indica le carte che non riesce ad abbinare. Per la strada opposta, una scheda mazzo di OriginsMeta ha il tasto “Copia codice del gioco” quando il sito ha l'ID di tutte le carte del mazzo; nel deck builder, alla stessa condizione, il codice sta in “Condividi”. È quello da incollare in Origins.",
    links: [
      { path: "/deck-builder", label: "Deck builder" },
      { path: "/decks", label: "Mazzi della community" },
    ],
    keywords: ["codice", "codici", "importare", "esportare", "kgbldc", "otcg2", "codice del gioco"],
  },
  {
    id: "card-list",
    q: "Dove si vedono tutte le carte di Origins TCG?",
    a: "Nel nostro database carte: le 163 carte del gioco con le statistiche attuali, lo storico dei bilanciamenti di ognuna e il testo in inglese, italiano, spagnolo, francese, portoghese, tedesco, russo e cinese semplificato. 142 le abbiamo verificate nella collezione del gioco l'8 dicembre 2026; le 21 arrivate con la patch 0.9.1 del 16 dicembre, e le modifiche di quella patch, seguono le note di Koin finché non potremo leggerle nel gioco. In più 23 carte generate, quelle che esistono solo quando un'altra carta le crea: non sono nella collezione del gioco, quindi non sono state verificate nel gioco, e il loro testo è quello dei file del gioco. Nel gioco la collezione sta in Crea mazzi → I miei deck, scheda Carte: attiva il filtro “Non posseduto” per vedere anche le carte che non hai ancora.",
    links: [{ path: "/cards", label: "Database carte" }],
    keywords: ["lista delle carte", "lista carte", "elenco delle carte", "tutte le carte", "database", "collezione", "non posseduto"],
  },
  {
    id: "where-cards",
    q: "Da dove arrivano le statistiche delle carte di questo sito?",
    a: "Costi, statistiche, rarità, allineamenti e testi delle 142 carte della collezione del gioco sono stati verificati uno per uno nel gioco l'8 dicembre 2026, sulla versione 0.9 dell'Accesso anticipato: nella collezione e nei testi del gioco in inglese, italiano, spagnolo, francese, portoghese, tedesco, russo e cinese semplificato. Le 21 carte arrivate con la patch 0.9.1 del 16 dicembre e le sue modifiche vengono dalle note di Koin e non sono ancora verificate. I bilanciamenti vengono dalle patch notes ufficiali su Steam e sul Discord ufficiale; quando una carta cambia senza essere nelle note, come Trash for Treasure il 4 novembre, il sito segue il gioco. Le carte generate e le carte rimosse non sono nella collezione del gioco, quindi non sono state verificate nel gioco; il testo delle carte generate è quello dei file del gioco. Le illustrazioni sono quelle ufficiali di Koin Games; le saghe e le note sulle origini delle leggende sono nostre.",
    news: [
      { slug: "patch-notes-0-9", label: "Note dell'aggiornamento 0.9" },
      { slug: "balance-patch-1123-harvest-bowl", label: "Patch notes del 23 novembre" },
      { slug: "balance-patch-1117-sherwood-forest", label: "Patch notes del 17 novembre" },
      { slug: "balance-patch-1104-cyber-queen", label: "Patch notes del 4 novembre" },
      { slug: "patch-0-7", label: "Patch notes della 0.7" },
      { slug: "demo-patch-notes-0921", label: "Patch notes della demo del 21 settembre" },
    ],
    keywords: ["statistiche", "fonte", "fonti", "dati", "affidabili", "verificate", "verificati"],
  },
];

const es: Faq[] = [
  {
    id: "release-date",
    q: "¿Cuándo sale Origins TCG?",
    a: "Ya ha salido en Acceso anticipado: Origins TCG se juega gratis en Steam desde el 27 de octubre de 2026, con la versión 0.8, la actualización que cerró la demo. Koin Games quiere salir del Acceso anticipado con la versión 1.0 hacia el 17 de marzo de 2027, una fecha que la página de Steam da como orientativa y que puede cambiar (consultada el 28 de octubre de 2026). Antes, del 15 de julio al 27 de octubre de 2026, en Steam estaba la demo gratuita. Nuestra hoja de ruta reúne todas las fechas confirmadas.",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["sale", "salida", "lanzamiento", "fecha de lanzamiento", "fecha de salida", "early access", "acceso anticipado", "release", "1.0", "version 1.0"],
  },
  {
    id: "languages",
    q: "¿Origins TCG está en español?",
    a: "Sí: desde el parche 0.7 del 29 de septiembre de 2026 el juego admite 13 idiomas, entre ellos el español de España y el de Latinoamérica (notas oficiales del parche); ya el 25 de septiembre de 2026 el juego tenía la interfaz y los textos de las cartas en español (comprobado en el juego). La página de Steam indica los mismos 13 idiomas para la interfaz (inglés, francés, italiano, alemán, español de España y de Latinoamérica, portugués de Brasil y de Portugal, japonés, coreano, polaco, ruso y chino simplificado), con audio completo solo en inglés (consultada el 30 de septiembre y de nuevo el 28 de octubre de 2026). Para cambiar el idioma: clic derecho sobre el juego en tu biblioteca de Steam, Propiedades, Idioma. OriginsMeta está en español, inglés, italiano, francés (desde el 7 de octubre de 2026), portugués, alemán y ruso (los tres desde el 20 de octubre de 2026), con los textos de las cartas del juego en español, italiano, francés, portugués, alemán y ruso (los alemanes y los rusos, leídos en el juego el 20 de octubre de 2026).",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "Notas del parche 0.7" }],
    keywords: ["idioma", "idiomas", "espanol", "castellano", "ingles", "italiano", "frances", "aleman", "ruso", "traducido", "traduccion", "subtitulos", "doblaje"],
  },
  {
    id: "mobile",
    q: "¿Origins TCG está en Android o iOS?",
    a: "Todavía no. La página de Steam indica Windows y macOS (consultada el 25 de septiembre de 2026). En su página de prerregistro, Koin Games escribe que la apertura de sobres en dispositivos móviles está en camino y que el objetivo es 2027: “We have our sights set on 2027 for Origins on Mobile.” Ninguna de las dos páginas dice si será en Android, en iOS o en ambos. El juego tuvo un soft launch en el App Store en algunas regiones en noviembre de 2025, antes de que el estudio llevara el intercambio de cartas a Steam.",
    guides: ["roadmap-and-dates"],
    keywords: ["movil", "moviles", "telefono", "celular", "smartphone", "tablet", "iphone", "ipad", "android", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "¿Origins TCG es lo mismo que Riftbound Origins?",
    a: "No. Origins TCG es el juego de cartas coleccionables digital de Koin Games, en Steam, con un elenco de leyendas de dominio público como Robin Hood, Mulan y Dracula. “Riftbound Origins” es un set de cartas de Riftbound, el juego de cartas coleccionables de League of Legends (sitio oficial de Riftbound, consultado el 25 de septiembre de 2026): otro juego, que no es de Koin Games. Si buscas mazos o cartas de “Origins”, puedes encontrar los dos.",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "¿Origins TCG es pay-to-win?",
    a: "Koin Games dice que no: todos los jugadores consiguen todas las cartas gratis, y lo que compras son versiones de colección —gradeadas, limitadas, intercambiables en el Mercado de Steam—, así que el dinero cambia lo que posees, no lo que puedes jugar. En la página de Steam (consultada el 28 de octubre de 2026) Koin escribe que el juego seguirá siendo free-to-play y free-to-compete para siempre, durante el Acceso anticipado y después, que gastar dinero nunca desbloqueará cartas más fuertes ni dará ventaja en las partidas, y que el Acceso anticipado tendrá algunas funciones premium de pago. Qué compra el dinero, en detalle, está en nuestra guía.",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "p2w", "gratis", "gratuito", "free-to-play", "free to play", "free-to-compete", "microtransacciones"],
  },
  {
    id: "kickstarter",
    q: "¿Hasta cuándo está abierto el Kickstarter de Origins TCG?",
    a: "Hasta el 2 de diciembre de 2026 a las 08:01 UTC, según la página de la campaña. Abrió el 27 de octubre de 2026, el día en que Origins TCG entró en Acceso anticipado, y Koin Games lo anunció en Steam con la publicación “The Origins Kickstarter is LIVE”. La campaña es para el Alpha Set “Myths & Legends”, una exclusiva del Kickstarter de 218 cartas que Koin dice que irá publicando poco a poco durante el Acceso anticipado. La fecha la había dado el CEO de Koin Games, Tim Jooste, en X el 17 de septiembre de 2026 (“back the Alpha Edition Kickstarter (Oct 27th)”), y el menú principal de la demo mostraba el Kickstarter como “Coming soon – Oct 27”. Nuestra guía del Kickstarter lo mantiene todo al día.",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "AMA del Kickstarter del 10 de septiembre" }],
    keywords: ["kickstarter", "crowdfunding", "prerregistro", "preregistro", "prerregistrarse", "deposito", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "¿Conservo mi progreso de la demo de Origins TCG?",
    a: "Sí. La demo terminó el 27 de octubre de 2026 con la versión 0.8, y la publicación de Koin Games en Steam lo dice claro: la cuenta, la colección, el progreso y todo lo demás están ahora en la versión en Acceso anticipado de Origins. En el Discord oficial, el Studio Head de Koin, Mawr, añadió que todo el progreso se ha transferido al Acceso anticipado y que la demo se puede desinstalar. Ya el 21 de septiembre de 2026 Koin había hecho que quien jugó a la demo, al playtest o a ambos conservara el progreso del que estuviera más avanzado, “para que nadie tenga que volver a desbloquear cartas”.",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "Actualización de la demo del 21 de septiembre" },
      { slug: "demo-2-progress-carryover", label: "Los desbloqueos de la Demo 1 se conservan" },
    ],
    keywords: ["progreso", "desbloqueos", "desbloquear", "conservo", "se pierde", "reinicio"],
  },
  {
    id: "ranked",
    q: "¿Cuándo se puede jugar la clasificatoria de Origins TCG?",
    a: "Ya: la clasificatoria se abrió en la demo con la actualización 0.7.1 del 15 de octubre de 2026, cuatro días antes del Steam Next Fest, y desde el 27 de octubre de 2026 forma parte de la versión en Acceso anticipado. La versión 0.8 abrió la división Grandmaster, con su ranking mundial, y la primera temporada clasificatoria del Acceso anticipado debería terminar a principios de diciembre, con recompensas de edición limitada para quienes acaben en los rangos más altos (es el plan de Koin y puede cambiar). La clasificatoria ya existía en el playtest cerrado desde el parche 0.6.1 del 14 de agosto de 2026: una ladder con divisiones hasta Grandmaster.",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "Demo 0.7.1: se abre la clasificatoria" },
      { slug: "patch-0-6-1-ranked", label: "Parche 0.6.1: la clasificatoria" },
    ],
    keywords: ["clasificatoria", "ranked", "ladder", "grandmaster", "ranking", "divisiones"],
  },
  {
    id: "crimson-cup",
    q: "¿Cuándo es la Crimson Cup y qué se gana?",
    a: "Del 19 al 25 de octubre de 2026, durante el Steam Next Fest: cinco clasificatorios de 512 plazas cada uno entre el 19 y el 22 (AMER el 19 a las 19:00 EST, EMEA el 20 a las 19:00 CEST, AMER el 21 a las 21:00 EST, APAC y EMEA el 22), playoffs el 24 y finales el 25. Premios por un valor total de 10.000 dólares, repartidos entre dinero, coleccionables y cartas promo: el ganador se lleva una carta promo Dracula 1/1, dos cases de cajas de sobres y 1.500 dólares, las cartas promo llegan hasta el top 32 y los sobres hasta el top 256. Las inscripciones están en el Discord oficial de Koin, y el check-in cierra cinco minutos antes de cada clasificatorio: si te lo pierdes, no puedes jugar. La ganó CoachCrono el 25 de octubre de 2026, remontando desde el cuadro de perdedores.",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Reglas de la Crimson Cup" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono gana la Crimson Cup" }],
    keywords: ["premios", "premio", "bolsa de premios", "check-in", "check in", "playoffs"],
  },
  {
    id: "conquest",
    q: "¿Cómo funciona el formato Conquest?",
    a: "Registras más de un mazo, y los mazos tienen que ser diferentes entre sí. Tu oponente banea uno de tus mazos, y ganas el enfrentamiento si lo vences con cada uno de los mazos que quedan. En la Crimson Cup hay tres mazos con al menos 8 cartas únicas entre cada par, las listas se mantienen ocultas hasta el top 4 (en el ban solo ves la Legendaria) y en los enfrentamientos al mejor de cinco no hay ban: tienes que ganar con los tres. Koin lo estrenó en Big Bob's Playtest Battle, donde cada mazo necesitaba una Legendaria distinta y al menos nueve cartas de diferencia.",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Reglas de la Crimson Cup" }],
    keywords: ["conquest", "tres mazos", "ban", "cartas unicas"],
  },
  {
    id: "deck-rules",
    q: "¿Cuántas cartas tiene un mazo de Origins TCG?",
    a: "Veinticinco: una Legendaria y doce cartas distintas, cada una en dos copias. Tú eliges los trece nombres y el juego duplica por ti las doce cartas base. El deck builder de este sitio aplica la regla y te dice qué falta.",
    guides: ["origins-tcg-explained"],
    keywords: ["cuantas cartas", "valido", "legal", "copias", "reglas del mazo"],
  },
  {
    id: "legendaries",
    q: "¿Qué Legendarias hay en Origins TCG?",
    a: "En el juego hay 15, con las estadísticas del parche 0.9.1 del 16 de diciembre de 2026: Beowulf, Cinderella, Dorothy, Dr. Frank, Dracula, King Arthur, Legion of the Dead, Merlin, Mulan, Phantom of the Opera, Queen of Hearts, Robin Hood, Three Not So Little Pigs, Van Helsing y Wicked Stepmother. Dr. Frank llegó al juego con el parche del 4 de noviembre, en el mazo Relentless del jefe Cyber Queen; Beowulf, con la actualización 0.9 del 8 de diciembre; Cinderella y Phantom of the Opera, con el parche 0.9.1 del 16 de diciembre. Cada mazo lleva exactamente una; Legion of the Dead es el único hechizo, las otras catorce son unidades. Cada una tiene su página en nuestra base de datos de cartas, con el texto de la carta, las estadísticas y el historial de cambios.",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "Base de datos de cartas" }],
    keywords: ["legendaria", "legendarias", "legendary"],
  },
  {
    id: "deck-code",
    q: "¿Cómo se importa el código de un mazo?",
    a: "Para llevar un mazo del juego a este sitio, pega su código (empieza por OTCG2) en el cuadro de la parte superior de nuestro deck builder y pulsa “Importar”: el cuadro también lee un enlace para compartir o una lista en texto, e indica las cartas que no consigue identificar. Para el camino inverso, una página de mazo de OriginsMeta tiene el botón “Copiar código del juego” cuando el sitio tiene el ID de todas las cartas del mazo; en el deck builder, con la misma condición, el código está en “Compartir”. Es el que se pega en Origins.",
    links: [
      { path: "/deck-builder", label: "Deck builder" },
      { path: "/decks", label: "Mazos de la comunidad" },
    ],
    keywords: ["codigo", "codigos", "importar", "exportar", "kgbldc", "otcg2", "codigo del juego"],
  },
  {
    id: "card-list",
    q: "¿Dónde puedo ver todas las cartas de Origins TCG?",
    a: "En nuestra base de datos de cartas: las 163 cartas del juego con sus estadísticas actuales, el historial de cambios de cada una y el texto en inglés, italiano, español, francés, portugués, alemán, ruso y chino simplificado. Comprobamos 142 en la colección del juego el 8 de diciembre de 2026; las 21 que llegaron con el parche 0.9.1 del 16 de diciembre, y los cambios de ese parche, siguen las notas de Koin hasta que podamos leerlas en el juego. Además, 23 cartas creadas, las que solo existen cuando otra carta las crea: no están en la colección del juego, así que no se han comprobado en el juego, y su texto es el de los archivos del juego. En el juego, la colección está en Mis mazos, en la pestaña de las cartas: activa el filtro “No poseído” para ver también las cartas que aún no tienes.",
    links: [{ path: "/cards", label: "Base de datos de cartas" }],
    keywords: ["lista de cartas", "todas las cartas", "base de datos", "coleccion", "no poseido"],
  },
  {
    id: "where-cards",
    q: "¿De dónde salen las estadísticas de las cartas de este sitio?",
    a: "Los costes, las estadísticas, las rarezas, los alineamientos y los textos de las 142 cartas de la colección del juego se comprobaron uno por uno en el juego el 8 de diciembre de 2026, en la versión 0.9 del Acceso anticipado: en la colección y en los textos del propio juego en inglés, italiano, español, francés, portugués, alemán, ruso y chino simplificado. Las 21 cartas que añadió el parche 0.9.1 del 16 de diciembre y sus cambios de equilibrio vienen de las notas de Koin y aún no están comprobados. Los cambios de equilibrio vienen de las notas oficiales de los parches en Steam y en el Discord oficial; cuando una carta cambia sin estar en las notas, como Trash for Treasure el 4 de noviembre, el sitio sigue al juego. Las cartas creadas y las retiradas no están en la colección del juego, así que no se han comprobado en el juego; el texto de las cartas creadas es el de los archivos del juego. Las ilustraciones son las oficiales de Koin Games; las sagas y las notas sobre cada leyenda son nuestras.",
    news: [
      { slug: "patch-notes-0-9", label: "Notas de la actualización 0.9" },
      { slug: "balance-patch-1123-harvest-bowl", label: "Notas del parche del 23 de noviembre" },
      { slug: "balance-patch-1117-sherwood-forest", label: "Notas del parche del 17 de noviembre" },
      { slug: "balance-patch-1104-cyber-queen", label: "Notas del parche del 4 de noviembre" },
      { slug: "patch-0-7", label: "Notas del parche 0.7" },
      { slug: "demo-patch-notes-0921", label: "Notas del parche de la demo del 21 de septiembre" },
    ],
    keywords: ["estadisticas", "fuente", "fuentes", "datos", "fiables", "verificadas", "comprobadas"],
  },
];

const fr: Faq[] = [
  {
    id: "release-date",
    q: "Quand sort Origins TCG ?",
    a: "Il est déjà sorti en Accès anticipé : Origins TCG se joue gratuitement sur Steam depuis le 27 octobre 2026, avec la version 0.8, la mise à jour qui a mis fin à la démo. Koin Games vise une sortie de l'Accès anticipé avec la version 1.0 vers le 17 mars 2027, une date que la page Steam donne comme indicative et susceptible de changer (lue le 28 octobre 2026). Avant cela, la démo gratuite était sur Steam du 15 juillet au 27 octobre 2026. Notre feuille de route réunit toutes les dates confirmées.",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["sortie", "sort", "sortir", "lancement", "date de sortie", "date de lancement", "early access", "acces anticipe", "release", "1.0", "version 1.0"],
  },
  {
    id: "languages",
    q: "Origins TCG est-il en français ?",
    a: "Oui. Depuis le patch 0.7 du 29 septembre 2026, le jeu prend en charge 13 langues (notes de patch officielles) : anglais, français, italien, allemand, espagnol (Espagne), espagnol (Amérique latine), portugais (Brésil), portugais (Portugal), japonais, coréen, polonais, russe et chinois simplifié. La page Steam indique les mêmes 13 langues pour l'interface, avec l'audio complet en anglais seulement (lue le 30 septembre et de nouveau le 28 octobre 2026). Pour changer de langue : clic droit sur le jeu dans votre bibliothèque Steam, puis Propriétés, Langue. OriginsMeta est en français, anglais, italien, espagnol et, depuis le 20 octobre 2026, portugais, allemand et russe ; les textes des cartes sont ceux du jeu, en français comme en anglais, en italien, en espagnol, en portugais, en allemand et en russe (les textes allemands et russes lus dans le jeu le 20 octobre 2026).",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "Notes du patch 0.7" }],
    keywords: ["langue", "langues", "francais", "anglais", "italien", "espagnol", "allemand", "russe", "traduit", "traduction", "sous-titres", "doublage"],
  },
  {
    id: "mobile",
    q: "Origins TCG est-il sur Android ou iOS ?",
    a: "Pas encore. La page Steam indique Windows et macOS (lue le 25 septembre 2026). Sur sa page de préinscription, Koin Games écrit que l'ouverture de boosters sur mobile arrive : « We have our sights set on 2027 for Origins on Mobile. » Aucune des deux pages ne dit s'il s'agira d'Android, d'iOS ou des deux. Le jeu a connu un soft launch sur l'App Store dans certaines régions en novembre 2025, avant que le studio ne déplace l'échange des cartes sur Steam.",
    guides: ["roadmap-and-dates"],
    keywords: ["mobile", "telephone", "portable", "smartphone", "tablette", "iphone", "ipad", "android", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "Origins TCG, est-ce la même chose que Riftbound Origins ?",
    a: "Non. Origins TCG est le jeu de cartes à collectionner numérique de Koin Games, sur Steam, avec un casting de légendes du domaine public comme Robin Hood, Mulan et Dracula. « Riftbound Origins » est un set de cartes de Riftbound, le jeu de cartes à collectionner de League of Legends (site officiel de Riftbound, lu le 25 septembre 2026) : un autre jeu, qui n'est pas de Koin Games. En cherchant des decks ou des cartes « Origins », vous pouvez tomber sur les deux.",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "Origins TCG est-il pay-to-win ?",
    a: "Koin Games dit non : chaque joueur obtient toutes les cartes gratuitement, et ce que vous achetez, ce sont des versions de collection — gradées, limitées, échangeables sur le Marché Steam —, donc l'argent change ce que vous possédez, pas ce que vous pouvez jouer. Sur la page Steam (lue le 28 octobre 2026), Koin écrit que le jeu restera free-to-play et free-to-compete pour toujours, pendant l'Accès anticipé et après, que dépenser de l'argent ne débloquera jamais de cartes plus fortes ni d'avantage en partie, et que l'Accès anticipé proposera quelques fonctions premium payantes. Ce que l'argent achète, en détail, est dans notre guide.",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "p2w", "gratuit", "gratuite", "free-to-play", "free to play", "free-to-compete", "microtransactions"],
  },
  {
    id: "kickstarter",
    q: "Jusqu'à quand le Kickstarter d'Origins TCG est-il ouvert ?",
    a: "Jusqu'au 2 décembre 2026 à 08:01 UTC, d'après la page de la campagne. Il a ouvert le 27 octobre 2026, le jour où Origins TCG est passé en Accès anticipé, et Koin Games l'a annoncé sur Steam avec le post « The Origins Kickstarter is LIVE ». La campagne porte sur l'Alpha Set « Myths & Legends », une exclusivité Kickstarter de 218 cartes que Koin dit vouloir sortir peu à peu pendant l'Accès anticipé. Le CEO de Koin Games, Tim Jooste, avait donné la date sur X le 17 septembre 2026 (« back the Alpha Edition Kickstarter (Oct 27th) »), et le menu principal de la démo l'affichait comme « Coming soon – Oct 27 ». Notre guide du Kickstarter tient tout à jour.",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "AMA Kickstarter du 10 septembre" }],
    keywords: ["kickstarter", "crowdfunding", "financement participatif", "preinscription", "pre-inscription", "depot", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "Est-ce que je garde ma progression de la démo d'Origins TCG ?",
    a: "Oui. La démo a pris fin le 27 octobre 2026 avec la version 0.8, et le post de Koin Games sur Steam le dit clairement : le compte, la collection, la progression et tout le reste se trouvent désormais dans la version en Accès anticipé d'Origins. Sur le Discord officiel, le Studio Head de Koin, Mawr, a ajouté que toute la progression a été transférée vers l'Accès anticipé et que la démo peut être désinstallée. Dès le 21 septembre 2026, Koin avait laissé à ceux qui avaient joué à la démo, au playtest ou aux deux la progression la plus avancée, « pour que personne n'ait à débloquer les cartes de nouveau ».",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "Mise à jour de la démo du 21 septembre" },
      { slug: "demo-2-progress-carryover", label: "Les déblocages de la Demo 1 sont conservés" },
    ],
    keywords: ["progression", "progres", "deblocage", "deblocages", "debloquer", "conserve", "conservee", "transfert", "perdu", "reinitialisation", "reset"],
  },
  {
    id: "ranked",
    q: "Quand peut-on jouer en classé dans Origins TCG ?",
    a: "Dès maintenant : le mode classé a ouvert dans la démo avec la mise à jour 0.7.1 du 15 octobre 2026, quatre jours avant le Steam Next Fest, et depuis le 27 octobre 2026 il fait partie de la version en Accès anticipé. La version 0.8 a ouvert la division Grandmaster, avec son classement mondial, et la première saison classée de l'Accès anticipé devrait se terminer début décembre, avec des récompenses en édition limitée pour ceux qui finissent aux rangs les plus élevés (c'est le plan de Koin, il peut changer). Le classé existait déjà dans le playtest fermé, depuis le patch 0.6.1 du 14 août 2026 : un ladder de divisions jusqu'à Grandmaster.",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "Démo 0.7.1 : le classé ouvre" },
      { slug: "patch-0-6-1-ranked", label: "Patch 0.6.1 : le ladder classé" },
    ],
    keywords: ["classe", "classee", "ranked", "ladder", "grandmaster", "classement", "divisions"],
  },
  {
    id: "crimson-cup",
    q: "Quand a lieu la Crimson Cup et que gagne-t-on ?",
    a: "Du 19 au 25 octobre 2026, pendant le Steam Next Fest : cinq qualifications de 512 places chacune entre le 19 et le 22 (AMER le 19 à 19:00 EST, EMEA le 20 à 19:00 CEST, AMER le 21 à 21:00 EST, APAC et EMEA le 22), playoffs le 24, finales le 25. Des lots d'une valeur totale de 10 000 dollars, répartis entre argent, objets de collection et cartes promo : le vainqueur reçoit une carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars, les cartes promo vont jusqu'au top 32 et les boosters jusqu'au top 256. Les inscriptions se font sur le Discord officiel de Koin, et le check-in ferme cinq minutes avant chaque qualification : si vous le manquez, vous ne jouez pas. CoachCrono l'a remportée le 25 octobre 2026, en remontant depuis le tableau des perdants.",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Règles de la Crimson Cup" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono remporte la Crimson Cup" }],
    keywords: ["prix", "lots", "cagnotte", "qualification", "qualifications", "check-in", "check in", "playoffs"],
  },
  {
    id: "conquest",
    q: "Comment fonctionne le format Conquest ?",
    a: "Vous inscrivez plusieurs decks, qui doivent être différents les uns des autres. Votre adversaire en bannit un, et vous gagnez le match en le battant avec chacun des decks restants. À la Crimson Cup, il y a trois decks avec au moins 8 cartes uniques entre chaque paire, les listes restent cachées jusqu'au top 4 (lors du ban, vous ne voyez que la Légendaire) et les matchs au meilleur des cinq manches n'ont pas de ban : vous devez gagner avec les trois. Koin l'a utilisé pour la première fois à Big Bob's Playtest Battle, où chaque deck devait avoir une Légendaire différente et au moins neuf cartes de différence.",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Règles de la Crimson Cup" }],
    keywords: ["conquest", "trois decks", "ban", "cartes uniques"],
  },
  {
    id: "deck-rules",
    q: "Combien de cartes contient un deck dans Origins TCG ?",
    a: "Vingt-cinq : une Légendaire et douze cartes différentes, chacune jouée en deux exemplaires. Vous choisissez les treize noms, le jeu double pour vous les douze cartes de base. Le Deck builder de ce site applique la règle et vous dit ce qui manque.",
    guides: ["origins-tcg-explained"],
    keywords: ["combien de cartes", "taille du deck", "legal", "valide", "exemplaires", "copies", "regles du deck"],
  },
  {
    id: "legendaries",
    q: "Quelles Légendaires y a-t-il dans Origins TCG ?",
    a: "Il y en a 15 dans le jeu, avec les statistiques du patch 0.9.1 du 16 décembre 2026 : Beowulf, Cinderella, Dorothy, Dr. Frank, Dracula, King Arthur, Legion of the Dead, Merlin, Mulan, Phantom of the Opera, Queen of Hearts, Robin Hood, Three Not So Little Pigs, Van Helsing et Wicked Stepmother. Dr. Frank est arrivé dans le jeu avec le patch du 4 novembre, dans le deck Relentless du boss Cyber Queen ; Beowulf avec la mise à jour 0.9 du 8 décembre, Cinderella et Phantom of the Opera avec le patch 0.9.1 du 16 décembre. Chaque deck est mené par exactement l'une d'elles ; Legion of the Dead est le seul sort, les quatorze autres sont des unités. Chacune a sa page dans notre base de données des cartes, avec le texte de la carte, les statistiques et l'historique des équilibrages.",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "Base de données des cartes" }],
    keywords: ["legendaire", "legendaires", "legendary"],
  },
  {
    id: "deck-code",
    q: "Comment importer le code d'un deck ?",
    a: "Pour amener un deck du jeu sur ce site, collez son code (il commence par OTCG2) dans la case en haut de notre Deck builder et appuyez sur « Importer » : la case lit aussi un lien de partage ou une liste en texte, et signale les cartes qu'elle ne reconnaît pas. Dans l'autre sens, la page d'un deck sur OriginsMeta a un bouton « Copier le code du jeu » quand le site a l'ID de toutes les cartes du deck ; dans le Deck builder, à la même condition, le code se trouve sous « Partager ». C'est ce code qu'il faut coller dans Origins.",
    links: [
      { path: "/deck-builder", label: "Deck builder" },
      { path: "/decks", label: "Decks de la communauté" },
    ],
    keywords: ["code", "codes", "importer", "exporter", "kgbldc", "otcg2", "code du jeu", "code du deck"],
  },
  {
    id: "card-list",
    q: "Où voir toutes les cartes d'Origins TCG ?",
    a: "Dans notre base de données des cartes : les 163 cartes du jeu avec leurs statistiques actuelles, l'historique des équilibrages de chacune et le texte en français, en anglais, en italien, en espagnol, en portugais, en allemand, en russe et en chinois simplifié. Nous en avons vérifié 142 dans la collection du jeu le 8 décembre 2026 ; les 21 arrivées avec le patch 0.9.1 du 16 décembre, et les changements de ce patch, suivent les notes de Koin en attendant que nous puissions les lire dans le jeu. S'y ajoutent 23 cartes créées, celles qui n'existent que lorsqu'une autre carte les crée : elles ne sont pas dans la collection du jeu, donc elles n'ont pas été vérifiées dans le jeu, et leur texte est celui des fichiers du jeu. Dans le jeu, la collection se trouve dans le menu des decks, onglet des cartes : activez le filtre des cartes non possédées pour voir aussi celles que vous n'avez pas encore.",
    links: [{ path: "/cards", label: "Base de données des cartes" }],
    keywords: ["liste des cartes", "toutes les cartes", "base de donnees", "collection", "non possedees", "unowned"],
  },
  {
    id: "where-cards",
    q: "D'où viennent les statistiques des cartes de ce site ?",
    a: "Les coûts, les statistiques, les raretés, les alignements et les textes des 142 cartes de la collection du jeu ont été vérifiés un par un dans le jeu le 8 décembre 2026, sur la version 0.9 de l'Accès anticipé : dans la collection et dans les textes du jeu en français, en anglais, en italien, en espagnol, en portugais, en allemand, en russe et en chinois simplifié. Les 21 cartes ajoutées par le patch 0.9.1 du 16 décembre et ses équilibrages viennent des notes de Koin et ne sont pas encore vérifiés. Les équilibrages viennent des notes de patch officielles sur Steam et sur le Discord officiel ; quand une carte change sans figurer dans les notes, comme Trash for Treasure le 4 novembre, le site suit le jeu. Les cartes créées et les cartes retirées ne sont pas dans la collection du jeu, donc elles n'ont pas été vérifiées dans le jeu ; le texte des cartes créées est celui des fichiers du jeu. Les illustrations sont les illustrations officielles de Koin Games ; les sagas et les notes sur chaque légende sont les nôtres.",
    news: [
      { slug: "patch-notes-0-9", label: "Notes de la mise à jour 0.9" },
      { slug: "balance-patch-1123-harvest-bowl", label: "Notes du patch du 23 novembre" },
      { slug: "balance-patch-1117-sherwood-forest", label: "Notes du patch du 17 novembre" },
      { slug: "balance-patch-1104-cyber-queen", label: "Notes du patch du 4 novembre" },
      { slug: "patch-0-7", label: "Notes du patch 0.7" },
      { slug: "demo-patch-notes-0921", label: "Notes de patch de la démo du 21 septembre" },
    ],
    keywords: ["statistiques", "stats", "source", "sources", "donnees", "fiables", "verifiees", "verifies"],
  },
];

// Portoghese del Brasile dal 20/10/2026 (docs/portoghese.md): você, "deck", "Lendária", "a ranqueada" (il modo Competitivo
// del gioco), "classificatória", nomi di carte, eventi e prodotti in inglese; tradotto dall'inglese.
const pt: Faq[] = [
  {
    id: "release-date",
    q: "Quando Origins TCG vai ser lançado?",
    a: "Já foi lançado em Acesso Antecipado: Origins TCG está de graça na Steam desde 27 de outubro de 2026, com a versão 0.8, a atualização que encerrou a demo. A Koin Games quer sair do Acesso Antecipado com a versão 1.0 por volta de 17 de março de 2027, uma data que a página da Steam dá como indicativa e sujeita a mudanças (lido em 28 de outubro de 2026). Antes disso, de 15 de julho a 27 de outubro de 2026, a demo gratuita esteve na Steam. O nosso roadmap reúne todas as datas confirmadas.",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["lancamento", "lancado", "lanca", "data de lancamento", "quando sai", "sai quando", "acesso antecipado", "early access", "release", "1.0", "versao 1.0"],
  },
  {
    id: "languages",
    q: "Origins TCG está em português?",
    a: "Sim: desde o patch 0.7 de 29 de setembro de 2026 o jogo tem 13 idiomas: inglês, francês, italiano, alemão, espanhol (Espanha), espanhol (América Latina), português (Brasil), português (Portugal), japonês, coreano, polonês, russo e chinês simplificado (notas oficiais do patch). A página da Steam lista os mesmos 13 para a interface, com áudio completo só em inglês (lido em 30 de setembro e de novo em 28 de outubro de 2026). Para mudar o idioma, clique com o botão direito no jogo na sua biblioteca da Steam e depois em Propriedades, Idioma. O OriginsMeta está em português, em alemão e em russo desde 20 de outubro de 2026, além de inglês, italiano, espanhol e francês, com os textos das cartas do próprio jogo em português, italiano, espanhol, francês, alemão e russo (os alemães e os russos lidos no jogo em 20 de outubro de 2026).",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "Notas do patch 0.7" }],
    keywords: ["portugues", "brasil", "portugal", "idioma", "idiomas", "lingua", "linguas", "russo", "traduzido", "traducao", "legendas", "dublagem", "audio", "ingles", "espanhol"],
  },
  {
    id: "mobile",
    q: "Origins TCG tem versão para Android ou iOS?",
    a: "Ainda não. A página da Steam lista Windows e macOS (lido em 25 de setembro de 2026). Na sua página de pré-registro, a Koin Games escreve que a abertura de pacotes no celular está a caminho: “We have our sights set on 2027 for Origins on Mobile.” Nenhuma das duas páginas diz se isso significa Android, iOS ou os dois. O jogo teve um soft launch na App Store em algumas regiões em novembro de 2025, antes de o estúdio levar a troca de cartas para a Steam.",
    guides: ["roadmap-and-dates"],
    keywords: ["mobile", "celular", "telefone", "smartphone", "tablet", "iphone", "ipad", "android", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "Origins TCG é o mesmo jogo que Riftbound Origins?",
    a: "Não. Origins TCG é o jogo de cartas colecionáveis digital da Koin Games, na Steam, com um elenco de lendas de domínio público como Robin Hood, Mulan e Dracula. “Riftbound Origins” é uma coleção de cartas de Riftbound, o jogo de cartas colecionáveis de League of Legends (site oficial de Riftbound, lido em 25 de setembro de 2026): outro jogo, que não é da Koin Games. Buscar decks ou cartas de “Origins” pode trazer os dois.",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "Origins TCG é pay-to-win?",
    a: "A Koin Games diz que não: todos os jogadores recebem todas as cartas de graça, e o que se compra são versões colecionáveis — graduadas, limitadas, negociáveis no Mercado da Steam —, então o dinheiro muda o que você tem, não o que você pode jogar. Na página da Steam (lido em 28 de outubro de 2026), a Koin escreve que o jogo vai continuar free-to-play e free-to-compete para sempre, durante o Acesso Antecipado e depois, que gastar dinheiro nunca vai desbloquear cartas mais fortes nem dar vantagem nas partidas, e que o Acesso Antecipado terá alguns recursos premium pagos. O que o dinheiro compra, em detalhe, está no nosso guia.",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "pay-to-win", "p2w", "free-to-play", "free to play", "free-to-compete", "pagar para ganhar", "microtransacoes"],
  },
  {
    id: "kickstarter",
    q: "Até quando o Kickstarter de Origins TCG fica aberto?",
    a: "Até 2 de dezembro de 2026, às 08:01 UTC, segundo a página da campanha. Ele abriu em 27 de outubro de 2026, o dia em que Origins TCG entrou em Acesso Antecipado, e a Koin Games o anunciou na Steam com o post “The Origins Kickstarter is LIVE”. A campanha é do Alpha Set “Myths & Legends”, uma exclusividade do Kickstarter com 218 cartas que a Koin diz que vai lançar aos poucos durante o Acesso Antecipado. O CEO da Koin Games, Tim Jooste, tinha dado a data no X em 17 de setembro de 2026 (“back the Alpha Edition Kickstarter (Oct 27th)”), e o menu principal da demo mostrava o Kickstarter como “Coming soon – Oct 27”. O nosso guia do Kickstarter mantém tudo atualizado.",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "AMA do Kickstarter de 10 de setembro" }],
    keywords: ["kickstarter", "financiamento coletivo", "crowdfunding", "pre-registro", "preregistro", "deposito", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "Eu mantenho o meu progresso da demo de Origins TCG?",
    a: "Sim. A demo terminou em 27 de outubro de 2026 com a versão 0.8, e o post da Koin Games na Steam diz: “Your account, collection, progression, and everything else now live in the Early Access version of Origins.” No Discord oficial, o Studio Head da Koin, Mawr, acrescentou que todo o progresso foi transferido para o Acesso Antecipado e que a demo pode ser desinstalada. Já em 21 de setembro de 2026 a Koin tinha deixado quem jogou a demo, o playtest ou os dois ficar com o progresso mais avançado, “so no one will have to unlock cards again”.",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "Atualização da demo de 21 de setembro" },
      { slug: "demo-2-progress-carryover", label: "Os desbloqueios da Demo 1 passam para a Demo 2" },
    ],
    keywords: ["progresso", "desbloqueio", "desbloqueios", "desbloquear", "transferir", "manter", "mantenho", "perco", "perder", "apagar"],
  },
  {
    id: "ranked",
    q: "Quando posso jogar ranqueada em Origins TCG?",
    a: "Já: a ranqueada abriu na demo com a atualização 0.7.1 de 15 de outubro de 2026, quatro dias antes do Steam Next Fest, e desde 27 de outubro de 2026 faz parte da versão em Acesso Antecipado; no jogo, a ranqueada é o modo Competitivo. A versão 0.8 abriu a divisão Grandmaster, com o seu ranking mundial, e a primeira temporada ranqueada do Acesso Antecipado deve terminar no início de dezembro, com recompensas de edição limitada para quem terminar nos ranks mais altos (é o plano da Koin e pode mudar). A ranqueada já existia no playtest fechado, desde o patch 0.6.1 de 14 de agosto de 2026: uma escada de divisões até Grandmaster.",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "Demo 0.7.1: a ranqueada abre" },
      { slug: "patch-0-6-1-ranked", label: "Patch 0.6.1: a escada da ranqueada" },
    ],
    keywords: ["ranqueada", "ranqueado", "ranked", "competitivo", "ladder", "grandmaster", "ranking", "divisoes"],
  },
  {
    id: "crimson-cup",
    q: "Quando é a Crimson Cup e o que se ganha?",
    a: "A Crimson Cup (Copa Crimson no jogo) vai de 19 a 25 de outubro de 2026, durante o Steam Next Fest: cinco classificatórias de 512 vagas cada entre os dias 19 e 22 (AMER no dia 19 às 19:00 EST, EMEA no dia 20 às 19:00 CEST, AMER no dia 21 às 21:00 EST, APAC e EMEA no dia 22), playoffs no dia 24, finais no dia 25. Prêmios no valor total de 10.000 dólares, divididos entre dinheiro, colecionáveis e cartas promocionais: o vencedor leva uma carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares, as cartas promo vão até o top 32 e os pacotes até o top 256. As inscrições são no Discord oficial da Koin, e o check-in fecha cinco minutos antes de cada classificatória: quem perder o check-in não joga. CoachCrono venceu em 25 de outubro de 2026, vindo da chave dos perdedores.",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Regras da Crimson Cup" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono vence a Crimson Cup" }],
    keywords: ["premio", "premios", "premiacao", "classificatoria", "classificatorias", "check-in", "check in", "playoffs", "copa crimson"],
  },
  {
    id: "conquest",
    q: "Como funciona o formato Conquest?",
    a: "Você inscreve mais de um deck, e os decks precisam ser diferentes entre si. O seu oponente bane um dos seus decks, e você vence a partida derrotando-o com cada um dos decks que sobram. Na Crimson Cup são três decks com pelo menos 8 cartas únicas entre cada par, as listas ficam ocultas até o top 4 (no ban você só vê a Lendária), e as partidas em melhor de cinco não têm ban: é preciso vencer com os três. A Koin usou o formato pela primeira vez no Big Bob's Playtest Battle, onde cada deck precisava de uma Lendária diferente e de pelo menos nove cartas de diferença.",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Regras da Crimson Cup" }],
    keywords: ["conquest", "tres decks", "ban", "cartas unicas"],
  },
  {
    id: "deck-rules",
    q: "Quantas cartas tem um deck de Origins TCG?",
    a: "Vinte e cinco: uma Lendária e doze cartas diferentes, cada uma jogada em duas cópias. Você escolhe os treze nomes, e o jogo dobra as doze cartas base para você. O Deck builder deste site aplica a regra e diz o que está faltando.",
    guides: ["origins-tcg-explained"],
    keywords: ["quantas cartas", "tamanho do deck", "valido", "valida", "legal", "copias", "regras do deck", "montar"],
  },
  {
    id: "legendaries",
    q: "Quais são as Lendárias de Origins TCG?",
    a: "Há 15 no jogo, com as estatísticas do patch 0.9.1 de 16 de dezembro de 2026: Beowulf, Cinderella, Dorothy, Dr. Frank, Dracula, King Arthur, Legion of the Dead, Merlin, Mulan, Phantom of the Opera, Queen of Hearts, Robin Hood, Three Not So Little Pigs, Van Helsing e Wicked Stepmother. Dr. Frank entrou no jogo com o patch de 4 de novembro, no deck Relentless do chefe Cyber Queen; Beowulf, com a atualização 0.9 de 8 de dezembro; Cinderella e Phantom of the Opera, com o patch 0.9.1 de 16 de dezembro. Cada deck é liderado por exatamente uma delas; Legion of the Dead é o único feitiço, as outras quatorze são personagens. Cada uma tem a sua página no nosso banco de dados de cartas, com o texto da carta, as estatísticas e o histórico de balanceamento.",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "Banco de dados de cartas" }],
    keywords: ["lendaria", "lendarias", "legendary"],
  },
  {
    id: "deck-code",
    q: "Como importo um código de deck?",
    a: "Para trazer um deck do jogo para este site, cole o código dele (começa com OTCG2) no campo no topo do nosso Deck builder e aperte “Importar”: o campo também lê um link de compartilhamento ou uma lista em texto, e diz o nome de qualquer carta que não conseguir reconhecer. No caminho inverso, a página de um deck no OriginsMeta tem o botão “Copiar código do jogo” quando o site tem o ID de todas as cartas do deck; no Deck builder, na mesma condição, o código fica em “Compartilhar”. É esse o código para colar no Origins.",
    links: [
      { path: "/deck-builder", label: "Deck builder" },
      { path: "/decks", label: "Decks da comunidade" },
    ],
    keywords: ["codigo", "codigos", "importar", "importo", "exportar", "kgbldc", "otcg2", "codigo do jogo", "codigo do deck"],
  },
  {
    id: "card-list",
    q: "Onde posso ver todas as cartas de Origins TCG?",
    a: "No nosso banco de dados de cartas: as 163 cartas do jogo com as estatísticas atuais, o histórico de balanceamento de cada uma e o texto em inglês, italiano, espanhol, francês, português, alemão, russo e chinês simplificado. Verificamos 142 delas na coleção do jogo em 8 de dezembro de 2026; as 21 que chegaram com o patch 0.9.1 de 16 de dezembro, e as mudanças desse patch, seguem as notas da Koin até podermos lê-las no jogo. Mais 23 cartas criadas, as que só existem quando outra carta as gera: não estão na coleção do jogo, por isso não foram verificadas no jogo, e o texto delas é o dos arquivos do jogo. No jogo, a coleção fica em Os meus decks → Cartas: ative o filtro “Não obtidas” para ver também as cartas que você ainda não tem.",
    links: [{ path: "/cards", label: "Banco de dados de cartas" }],
    keywords: ["lista de cartas", "lista das cartas", "todas as cartas", "banco de dados", "database", "colecao", "nao obtidas"],
  },
  {
    id: "where-cards",
    q: "De onde vêm as estatísticas das cartas deste site?",
    a: "Os custos, as estatísticas, as raridades, os alinhamentos e os textos das 142 cartas da coleção do jogo foram verificados um a um no jogo em 8 de dezembro de 2026, na versão 0.9 do Acesso Antecipado: na coleção e nos textos do próprio jogo em inglês, italiano, espanhol, francês, português, alemão, russo e chinês simplificado. As 21 cartas que o patch 0.9.1 de 16 de dezembro adicionou e as mudanças de balanceamento dele vêm das notas da Koin e ainda não foram verificadas. As mudanças de balanceamento vêm das notas oficiais do patch na Steam e no Discord oficial; quando uma carta muda sem estar nas notas, como Trash for Treasure em 4 de novembro, o site segue o jogo. As cartas criadas e as cartas removidas não estão na coleção do jogo, por isso não foram verificadas no jogo; o texto das cartas criadas é o dos arquivos do jogo. As ilustrações são as oficiais da Koin Games; as sagas e as notas sobre cada lenda são nossas.",
    news: [
      { slug: "patch-notes-0-9", label: "Notas da atualização 0.9" },
      { slug: "balance-patch-1123-harvest-bowl", label: "Notas do patch de 23 de novembro" },
      { slug: "balance-patch-1117-sherwood-forest", label: "Notas do patch de 17 de novembro" },
      { slug: "balance-patch-1104-cyber-queen", label: "Notas do patch de 4 de novembro" },
      { slug: "patch-0-7", label: "Notas do patch 0.7" },
      { slug: "demo-patch-notes-0921", label: "Notas do patch da demo de 21 de setembro" },
    ],
    keywords: ["estatisticas", "stats", "fonte", "fontes", "dados", "confiaveis", "verificadas", "verificados", "verificacao"],
  },
];

// tedesco (20/10/2026, docs/tedesco.md): du, nomi delle carte in inglese; i testi tedeschi delle carte della collezione
// sono quelli del gioco, letti il 20/10/2026 (languages, legendaries, card-list, where-cards)
const de: Faq[] = [
  {
    id: "release-date",
    q: "Wann erscheint Origins TCG?",
    a: "Es ist bereits im Early Access erschienen: Origins TCG ist seit dem 27. Oktober 2026 kostenlos auf Steam spielbar, mit Version 0.8, dem Update, mit dem die Demo endete. Koin Games will den Early Access mit Version 1.0 etwa am 17. März 2027 verlassen, ein Datum, das die Steam-Seite als vorläufig angibt und das sich ändern kann (gelesen am 28. Oktober 2026). Davor war vom 15. Juli bis 27. Oktober 2026 die kostenlose Demo auf Steam. Unsere Roadmap sammelt alle bestätigten Termine.",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["erscheint", "erscheinen", "release", "releasedatum", "erscheinungsdatum", "veröffentlichung", "launch", "early access", "wann kommt", "1.0", "version 1.0"],
  },
  {
    id: "languages",
    q: "Gibt es Origins TCG auf Deutsch?",
    a: "Ja: Seit Patch 0.7 vom 29. September 2026 unterstützt das Spiel 13 Sprachen: Englisch, Französisch, Italienisch, Deutsch, Spanisch (Spanien), Spanisch (Lateinamerika), Portugiesisch (Brasilien), Portugiesisch (Portugal), Japanisch, Koreanisch, Polnisch, Russisch und vereinfachtes Chinesisch (offizielle Patchnotes). Die Steam-Seite nennt dieselben 13 Sprachen für die Oberfläche, mit vollständiger Sprachausgabe nur auf Englisch (gelesen am 30. September und erneut am 28. Oktober 2026). Zum Wechseln der Sprache klickst du in deiner Steam-Bibliothek mit der rechten Maustaste auf das Spiel, dann auf Eigenschaften, Sprache. OriginsMeta gibt es seit dem 20. Oktober 2026 auch auf Deutsch und Russisch, neben Englisch, Italienisch, Spanisch, Französisch und Portugiesisch. Die Kartentexte auf Italienisch, Spanisch, Französisch, Portugiesisch, Deutsch und Russisch sind die des Spiels; die deutschen und russischen haben wir am 20. Oktober 2026 im Spiel gelesen.",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "Patchnotes zu 0.7" }],
    keywords: ["deutsch", "deutsche", "sprache", "sprachen", "russisch", "übersetzt", "übersetzung", "untertitel", "sprachausgabe", "synchronisation", "englisch", "lokalisierung"],
  },
  {
    id: "mobile",
    q: "Gibt es Origins TCG für Android oder iOS?",
    a: "Noch nicht. Die Steam-Seite nennt Windows und macOS (gelesen am 25. September 2026). Auf seiner Seite zur Vorregistrierung schreibt Koin Games, dass das Öffnen von Packs auf dem Handy kommt: „We have our sights set on 2027 for Origins on Mobile.“ Keine der beiden Seiten sagt, ob damit Android, iOS oder beides gemeint ist. Im November 2025 hatte das Spiel einen Soft Launch im App Store in einigen Regionen, bevor das Studio den Kartenhandel zu Steam verlegt hat.",
    guides: ["roadmap-and-dates"],
    keywords: ["mobile", "handy", "smartphone", "telefon", "tablet", "iphone", "ipad", "android", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "Ist Origins TCG dasselbe wie Riftbound Origins?",
    a: "Nein. Origins TCG ist das digitale Sammelkartenspiel von Koin Games auf Steam, mit gemeinfreien Legenden wie Robin Hood, Mulan und Dracula. „Riftbound Origins“ ist ein Kartenset von Riftbound, dem Sammelkartenspiel zu League of Legends (offizielle Website von Riftbound, gelesen am 25. September 2026): ein anderes Spiel, nicht von Koin Games. Wer nach Decks oder Karten zu „Origins“ sucht, kann auf beide stoßen.",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "Ist Origins TCG Pay-to-Win?",
    a: "Koin Games sagt nein: Jeder Spieler bekommt jede Karte kostenlos, und was du kaufst, sind Sammlerversionen – gegradet, limitiert, auf dem Steam-Markt handelbar –, also ändert Geld, was du besitzt, nicht, was du spielen kannst. Auf der Steam-Seite (gelesen am 28. Oktober 2026) schreibt Koin, dass das Spiel für immer Free-to-Play und Free-to-Compete bleibt, im Early Access und danach, dass Geld nie stärkere Karten freischaltet oder einen Vorteil im Spiel verschafft und dass der Early Access einige kostenpflichtige Premium-Funktionen haben wird. Was Geld im Einzelnen kauft, steht in unserem Guide.",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "pay-to-win", "p2w", "free-to-play", "free to play", "free-to-compete", "mikrotransaktionen"],
  },
  {
    id: "kickstarter",
    q: "Bis wann läuft der Kickstarter von Origins TCG?",
    a: "Bis 2. Dezember 2026 um 08:01 UTC, laut der Kampagnenseite. Er ist am 27. Oktober 2026 gestartet, an dem Tag, an dem Origins TCG in den Early Access ging, und Koin Games hat ihn auf Steam mit dem Beitrag „The Origins Kickstarter is LIVE“ angekündigt. Die Kampagne gilt dem Alpha Set „Myths & Legends“, exklusiv auf Kickstarter: 218 Karten, die Koin nach eigenen Worten nach und nach im Laufe des Early Access veröffentlichen will. Das Datum hatte der CEO von Koin Games, Tim Jooste, am 17. September 2026 auf X genannt („back the Alpha Edition Kickstarter (Oct 27th)“), und das Hauptmenü der Demo zeigte den Kickstarter als „Coming soon – Oct 27“. Unser Kickstarter-Guide hält alles aktuell.",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "Kickstarter-AMA vom 10. September" }],
    keywords: ["kickstarter", "crowdfunding", "vorregistrierung", "anzahlung", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "Behalte ich meinen Fortschritt aus der Demo von Origins TCG?",
    a: "Ja. Die Demo endete am 27. Oktober 2026 mit Version 0.8, und der Steam-Beitrag von Koin Games dazu sagt: „Your account, collection, progression, and everything else now live in the Early Access version of Origins.“ Im offiziellen Discord ergänzte Mawr, Studio Head von Koin, dass der gesamte Fortschritt in den Early Access übertragen wurde und die Demo deinstalliert werden kann. Schon am 21. September 2026 hatte Koin allen, die die Demo, den Playtest oder beides gespielt hatten, den jeweils weiteren Fortschritt gelassen, „so no one will have to unlock cards again“.",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "Demo-Update vom 21. September" },
      { slug: "demo-2-progress-carryover", label: "Freischaltungen aus Demo 1 bleiben erhalten" },
    ],
    keywords: ["fortschritt", "freischaltung", "freischaltungen", "freigeschaltet", "übernommen", "übertragen", "behalten", "zurückgesetzt", "verlieren"],
  },
  {
    id: "ranked",
    q: "Wann kann ich in Origins TCG Ranked spielen?",
    a: "Schon jetzt: Ranked wurde in der Demo mit dem Update 0.7.1 vom 15. Oktober 2026 freigeschaltet, vier Tage vor dem Steam Next Fest, und seit dem 27. Oktober 2026 ist es Teil der Early-Access-Version. Version 0.8 hat die Division Grandmaster mit ihrer weltweiten Bestenliste geöffnet, und die erste Ranglisten-Saison des Early Access soll Anfang Dezember enden, mit Belohnungen in limitierter Auflage für alle, die in den höchsten Rängen abschließen (so plant es Koin, das kann sich ändern). Den Ranglisten-Modus gab es bereits im geschlossenen Playtest, seit Patch 0.6.1 vom 14. August 2026: eine Leiter aus Divisionen bis Grandmaster.",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "Demo 0.7.1: Ranked startet" },
      { slug: "patch-0-6-1-ranked", label: "Patch 0.6.1: die Ranked-Leiter" },
    ],
    keywords: ["ranked", "rangliste", "ranglisten", "ranglistenmodus", "ladder", "grandmaster", "ranking", "divisionen", "bestenliste", "leaderboard"],
  },
  {
    id: "crimson-cup",
    q: "Wann ist der Crimson Cup und was gibt es zu gewinnen?",
    a: "Vom 19. bis 25. Oktober 2026, während des Steam Next Fest: fünf Qualifikationen mit je 512 Plätzen zwischen dem 19. und dem 22. (AMER am 19. um 19:00 EST, EMEA am 20. um 19:00 CEST, AMER am 21. um 21:00 EST, APAC und EMEA am 22.), Playoffs am 24., Finals am 25. Preise im Gesamtwert von 10.000 Dollar, aufgeteilt in Geld, Sammelobjekte und Promokarten: Der Sieger bekommt eine Dracula-Promokarte 1/1, zwei Cases mit Booster-Displays und 1.500 Dollar, Promokarten gibt es bis zu den Top 32 und Packs bis zu den Top 256. Die Anmeldung läuft über den offiziellen Discord von Koin, und der Check-in schließt fünf Minuten vor jeder Qualifikation: Wer ihn verpasst, kann nicht spielen. Gewonnen hat ihn CoachCrono am 25. Oktober 2026, aus dem Loser-Bracket.",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Regeln des Crimson Cup" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono gewinnt den Crimson Cup" }],
    keywords: ["preis", "preise", "preisgeld", "gewinnen", "qualifikation", "qualifikationen", "check-in", "check in", "playoffs"],
  },
  {
    id: "conquest",
    q: "Wie funktioniert das Conquest-Format?",
    a: "Du meldest mehr als ein Deck an, und die Decks müssen sich voneinander unterscheiden. Dein Gegner bannt eines deiner Decks, und du gewinnst das Match, wenn du ihn mit jedem der übrigen Decks schlägst. Beim Crimson Cup sind es drei Decks mit mindestens 8 einzigartigen Karten Unterschied zwischen je zwei Decks, die Decklists bleiben bis zu den Top 4 verdeckt (beim Ban siehst du nur die Legendäre), und Matches im Best-of-Five haben keinen Ban: Du musst mit allen dreien gewinnen. Koin hat das Format zum ersten Mal beim Big Bob's Playtest Battle eingesetzt, wo jedes Deck eine andere Legendäre und mindestens neun Karten Unterschied brauchte.",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Regeln des Crimson Cup" }],
    keywords: ["conquest", "drei decks", "ban", "bannen", "einzigartige karten"],
  },
  {
    id: "deck-rules",
    q: "Wie viele Karten hat ein Deck in Origins TCG?",
    a: "Fünfundzwanzig: eine Legendäre und zwölf verschiedene Karten, jede in zwei Exemplaren. Du wählst die dreizehn Namen, das Spiel verdoppelt die zwölf Basiskarten für dich. Der Deckbuilder auf dieser Website prüft die Regel und sagt dir, was fehlt.",
    guides: ["origins-tcg-explained"],
    keywords: ["wie viele karten", "deckgröße", "legal", "gültig", "exemplare", "kopien", "deckregeln"],
  },
  {
    id: "legendaries",
    q: "Welche Legendären gibt es in Origins TCG?",
    a: "Im Spiel sind es 15, mit den Werten von Patch 0.9.1 vom 16. Dezember 2026: Beowulf, Cinderella, Dorothy, Dr. Frank, Dracula, King Arthur, Legion of the Dead, Merlin, Mulan, Phantom of the Opera, Queen of Hearts, Robin Hood, Three Not So Little Pigs, Van Helsing und Wicked Stepmother. Dr. Frank kam mit dem Patch vom 4. November ins Spiel, im Relentless-Deck des Bosses Cyber Queen, Beowulf mit Update 0.9 vom 8. Dezember, Cinderella und Phantom of the Opera mit Patch 0.9.1 vom 16. Dezember. Jedes Deck wird von genau einer davon angeführt; Legion of the Dead ist der einzige Zauber, die anderen vierzehn sind Charaktere. Jede hat ihre eigene Seite in unserer Kartendatenbank, mit dem Kartentext, den Werten und der Balance-Historie.",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "Kartendatenbank" }],
    keywords: ["legendäre", "legendären", "legendär", "legendary", "legendaries"],
  },
  {
    id: "deck-code",
    q: "Wie importiere ich einen Deckcode?",
    a: "Um ein Deck aus dem Spiel auf diese Website zu holen, füge seinen Code (er beginnt mit OTCG2) in das Feld oben in unserem Deckbuilder ein und drück auf „Importieren“: Das Feld liest auch einen Teilen-Link oder eine Textliste und nennt jede Karte, die es nicht zuordnen kann. Umgekehrt hat eine Deckseite auf OriginsMeta den Knopf „Spielcode kopieren“, wenn die Website die ID jeder Karte im Deck kennt; im Deckbuilder steht der Code unter derselben Bedingung unter „Teilen“. Das ist der Code, den du in Origins einfügst.",
    links: [
      { path: "/deck-builder", label: "Deck builder" },
      { path: "/decks", label: "Community-Decks" },
    ],
    keywords: ["code", "codes", "deckcode", "spielcode", "importieren", "importiere", "exportieren", "kgbldc", "otcg2"],
  },
  {
    id: "card-list",
    q: "Wo sehe ich alle Karten von Origins TCG?",
    a: "In unserer Kartendatenbank: die 163 Karten des Spiels mit ihren aktuellen Werten, der Balance-Historie jeder Karte und dem Text auf Englisch, Italienisch, Spanisch, Französisch, Portugiesisch, Deutsch, Russisch und vereinfachtem Chinesisch. 142 davon haben wir am 8. Dezember 2026 in der Sammlung des Spiels geprüft; die 21 Karten aus Patch 0.9.1 vom 16. Dezember und die Änderungen dieses Patches folgen Koins Patchnotes, bis wir sie im Spiel lesen können. Dazu 23 erschaffene Karten, die nur entstehen, wenn eine andere Karte sie erschafft: Sie sind nicht in der Sammlung des Spiels und wurden daher nicht im Spiel geprüft; ihr Text ist der aus den Dateien des Spiels. Im Spiel liegt die Sammlung unter Meine Decks → Karten: Schalte den Filter „Nicht im Besitz“ ein, um auch die Karten zu sehen, die du noch nicht besitzt.",
    links: [{ path: "/cards", label: "Kartendatenbank" }],
    keywords: ["kartenliste", "liste der karten", "alle karten", "jede karte", "kartendatenbank", "datenbank", "database", "sammlung", "unowned"],
  },
  {
    id: "where-cards",
    q: "Woher stammen die Kartenwerte auf dieser Website?",
    a: "Kosten, Werte, Seltenheiten, Gesinnungen und Texte der 142 Karten der Sammlung des Spiels wurden am 8. Dezember 2026 einzeln im Spiel geprüft, auf Version 0.9 des Early Access: in der Sammlung und in den Texten des Spiels auf Englisch, Italienisch, Spanisch, Französisch, Portugiesisch, Deutsch, Russisch und vereinfachtem Chinesisch. Die 21 Karten aus Patch 0.9.1 vom 16. Dezember und seine Balance-Änderungen stammen aus Koins Patchnotes und sind noch nicht geprüft. Die Balance-Änderungen stammen aus den offiziellen Patchnotes auf Steam und im offiziellen Discord; ändert sich eine Karte, ohne in den Notes zu stehen, wie Trash for Treasure am 4. November, folgt die Website dem Spiel. Erschaffene und entfernte Karten sind nicht in der Sammlung des Spiels, deshalb wurden sie nicht im Spiel geprüft; der Text der erschaffenen Karten ist der aus den Dateien des Spiels. Die Illustrationen sind die offiziellen von Koin Games; die Sagen und die Notizen zu jeder Legende sind von uns.",
    news: [
      { slug: "patch-notes-0-9", label: "Patchnotes zu Update 0.9" },
      { slug: "balance-patch-1123-harvest-bowl", label: "Patchnotes vom 23. November" },
      { slug: "balance-patch-1117-sherwood-forest", label: "Patchnotes vom 17. November" },
      { slug: "balance-patch-1104-cyber-queen", label: "Patchnotes vom 4. November" },
      { slug: "patch-0-7", label: "Patchnotes zu 0.7" },
      { slug: "demo-patch-notes-0921", label: "Patchnotes der Demo vom 21. September" },
    ],
    keywords: ["werte", "kartenwerte", "stats", "statistiken", "quelle", "quellen", "daten", "zuverlässig", "geprüft", "verifiziert"],
  },
];

// russo (20/10/2026, docs/russo.md): вы, nomi delle carte in inglese; i testi russi delle carte della collezione
// sono quelli del gioco, letti la notte del 20/10/2026 (languages, legendaries, card-list, where-cards)
const ru: Faq[] = [
  {
    id: "release-date",
    q: "Когда выходит Origins TCG?",
    a: "Игра уже вышла в раннем доступе: Origins TCG бесплатно доступна в Steam с 27 октября 2026, в версии 0.8 — с этим обновлением завершилась демоверсия. Koin Games рассчитывает выйти из раннего доступа с версией 1.0 примерно 17 марта 2027; на странице Steam эта дата указана как ориентировочная и может измениться (по состоянию на 28 октября 2026). До этого, с 15 июля по 27 октября 2026, в Steam была бесплатная демоверсия. В нашей дорожной карте собраны все подтверждённые даты.",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["выходит", "выход", "выйдет", "релиз", "релиза", "дата выхода", "дата релиза", "запуск", "early access", "ранний доступ", "раннем доступе", "1.0", "версия 1.0"],
  },
  {
    id: "languages",
    q: "Есть ли Origins TCG на русском языке?",
    a: "Да: с патча 0.7 от 29 сентября 2026 игра поддерживает 13 языков: английский, французский, итальянский, немецкий, испанский (Испания), испанский (Латинская Америка), португальский (Бразилия), португальский (Португалия), японский, корейский, польский, русский и упрощённый китайский (официальные патчноуты). Страница Steam указывает те же 13 языков для интерфейса, а полная озвучка есть только на английском (по состоянию на 30 сентября и снова на 28 октября 2026). Чтобы сменить язык, щёлкните правой кнопкой мыши по игре в библиотеке Steam, затем выберите «Свойства» и «Язык». OriginsMeta с 20 октября 2026 есть и на русском, а также на английском, итальянском, испанском, французском, португальском и немецком. Тексты карт на итальянском, испанском, французском, португальском, немецком и русском взяты из игры (немецкие и русские мы прочитали в игре 20 октября 2026).",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "Патчноуты 0.7" }],
    keywords: ["русский", "русском", "русская", "язык", "языки", "языке", "языков", "перевод", "переведена", "локализация", "субтитры", "озвучка", "английский"],
  },
  {
    id: "mobile",
    q: "Есть ли Origins TCG на Android или iOS?",
    a: "Пока нет. Страница Steam указывает Windows и macOS (по состоянию на 25 сентября 2026). На странице предварительной регистрации Koin Games пишет, что открытие паков на мобильных устройствах появится: «We have our sights set on 2027 for Origins on Mobile.» Ни одна из страниц не уточняет, идёт ли речь об Android, iOS или об обеих платформах. В ноябре 2025 года у игры был мягкий запуск в App Store в отдельных регионах, до того как студия перенесла торговлю картами в Steam.",
    guides: ["roadmap-and-dates"],
    keywords: ["мобильный", "мобильная", "мобильной", "мобильных", "телефон", "телефоне", "смартфон", "планшет", "iphone", "ipad", "android", "андроид", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "Origins TCG — это то же самое, что Riftbound Origins?",
    a: "Нет. Origins TCG — цифровая коллекционная карточная игра от Koin Games в Steam, где играют легенды из общественного достояния, такие как Robin Hood, Mulan и Dracula. «Riftbound Origins» — набор карт для Riftbound, коллекционной карточной игры по League of Legends (официальный сайт Riftbound, по состоянию на 25 сентября 2026): это другая игра, и её делает не Koin Games. Если искать колоды или карты «Origins», можно наткнуться на обе.",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "Origins TCG — это pay-to-win?",
    a: "Koin Games говорит, что нет: каждый игрок получает все карты бесплатно, а покупаются коллекционные версии — с грейдингом, ограниченные, которыми можно торговать на Торговой площадке Steam. Так что деньги меняют то, чем вы владеете, а не то, чем вы можете играть. На странице Steam (по состоянию на 28 октября 2026) Koin пишет, что игра навсегда останется free-to-play и free-to-compete — и в раннем доступе, и после, что траты никогда не откроют более сильные карты и не дадут преимущества в игре, а в раннем доступе будут некоторые платные премиум-функции. Что именно покупают за деньги, подробно написано в нашем гайде.",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "pay-to-win", "p2w", "донат", "донатная", "free-to-play", "free to play", "free-to-compete", "микротранзакции"],
  },
  {
    id: "kickstarter",
    q: "До какого числа открыт Kickstarter Origins TCG?",
    a: "До 2 декабря 2026, 08:01 UTC, по странице кампании. Он открылся 27 октября 2026, в день, когда Origins TCG вышла в ранний доступ, и Koin Games объявила об этом в Steam постом «The Origins Kickstarter is LIVE». Кампания посвящена Alpha Set «Myths & Legends» — эксклюзиву Kickstarter из 218 карт, которые Koin, по её словам, будет постепенно выпускать в течение раннего доступа. Дату ещё 17 сентября 2026 назвал в X генеральный директор Koin Games Tim Jooste («back the Alpha Edition Kickstarter (Oct 27th)»), а главное меню демоверсии показывало Kickstarter как «Coming soon – Oct 27». В нашем гайде по Kickstarter всё самое актуальное.",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "AMA по Kickstarter от 10 сентября" }],
    keywords: ["kickstarter", "кикстартер", "краудфандинг", "предрегистрация", "предварительная регистрация", "депозит", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "Сохранится ли мой прогресс из демоверсии Origins TCG?",
    a: "Да. Демоверсия завершилась 27 октября 2026 с выходом версии 0.8, и пост Koin Games в Steam говорит об этом так: «Your account, collection, progression, and everything else now live in the Early Access version of Origins». В официальном Discord глава студии Koin, Mawr, добавил, что весь прогресс перенесён в ранний доступ, а демоверсию можно удалить. Ещё 21 сентября 2026 Koin оставила всем, кто играл в демоверсию, в плейтест или и туда и туда, тот прогресс, который продвинулся дальше, «so no one will have to unlock cards again».",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "Обновление демоверсии от 21 сентября" },
      { slug: "demo-2-progress-carryover", label: "Открытое в Demo 1 сохраняется" },
    ],
    keywords: ["прогресс", "сохранится", "сохраняется", "перенос", "переносится", "переносятся", "разблокировка", "открытые", "сброс", "сбросят", "потеряю"],
  },
  {
    id: "ranked",
    q: "Когда в Origins TCG можно будет играть в рейтинговом режиме?",
    a: "Уже сейчас: рейтинговый режим открылся в демоверсии с обновлением 0.7.1 от 15 октября 2026, за четыре дня до Steam Next Fest, а с 27 октября 2026 он входит в версию раннего доступа. Версия 0.8 открыла дивизион Grandmaster с мировой таблицей лидеров, а первый рейтинговый сезон раннего доступа закончится 2 декабря; те, кто завершит его на самых высоких рангах, получат награды ограниченного выпуска (таков план Koin, он может измениться). Рейтинговый режим уже был в закрытом плейтесте, начиная с патча 0.6.1 от 14 августа 2026: лестница дивизионов до Grandmaster.",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "Демоверсия 0.7.1: открыт рейтинговый режим" },
      { slug: "patch-0-6-1-ranked", label: "Патч 0.6.1: рейтинговая лестница" },
    ],
    keywords: ["рейтинг", "рейтинговый", "рейтинговом", "рейтинговая", "ранкед", "ranked", "ladder", "лестница", "grandmaster", "грандмастер", "дивизион", "дивизионы", "таблица лидеров", "лидерборд"],
  },
  {
    id: "crimson-cup",
    q: "Когда проходит Crimson Cup и что можно выиграть?",
    a: "С 19 по 25 октября 2026, во время Steam Next Fest: пять квалификаций по 512 мест каждая с 19-го по 22-е (AMER 19-го в 19:00 EST, EMEA 20-го в 19:00 CEST, AMER 21-го в 21:00 EST, APAC и EMEA 22-го), плей-офф 24-го, финалы 25-го. Призы общей стоимостью 10 000 долларов делятся на деньги, коллекционные предметы и промокарты: победитель получает промокарту Dracula 1/1, два кейса бустер-боксов и 1500 долларов, промокарты достаются вплоть до топ-32, а паки — до топ-256. Регистрация проходит в официальном Discord Koin, а чек-ин закрывается за пять минут до каждой квалификации: пропустите его — и сыграть не получится. Турнир выиграл CoachCrono 25 октября 2026 года, пройдя через нижнюю сетку.",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Правила Crimson Cup" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono выигрывает Crimson Cup" }],
    keywords: ["приз", "призы", "призовой", "призовой фонд", "выиграть", "квалификация", "квалификации", "чек-ин", "check-in", "check in", "плей-офф", "playoffs"],
  },
  {
    id: "conquest",
    q: "Как работает формат Conquest?",
    a: "Вы регистрируете больше одной колоды, и колоды должны отличаться друг от друга. Соперник банит одну из ваших колод, а вы выигрываете матч, если победите его каждой из оставшихся. На Crimson Cup колод три, между каждой парой — не меньше 8 уникальных карт разницы, списки колод скрыты до топ-4 (при бане вы видите только Легендарную), а в матчах best-of-five бана нет: нужно выиграть всеми тремя. Впервые Koin провела этот формат на Big Bob's Playtest Battle, где каждой колоде была нужна своя Легендарная и не меньше девяти карт разницы.",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Правила Crimson Cup" }],
    keywords: ["conquest", "конквест", "формат", "три колоды", "бан", "банит", "уникальные карты", "уникальных"],
  },
  {
    id: "deck-rules",
    q: "Сколько карт в колоде Origins TCG?",
    a: "Двадцать пять: одна Легендарная и двенадцать разных карт, каждая в двух копиях. Вы выбираете тринадцать названий, а игра сама удваивает двенадцать базовых карт. Конструктор колод на этом сайте проверяет правило и подсказывает, чего не хватает.",
    guides: ["origins-tcg-explained"],
    keywords: ["сколько карт", "размер колоды", "собрать", "допустимая", "допустимую", "легальная", "копии", "копий", "правила колоды"],
  },
  {
    id: "legendaries",
    q: "Какие Легендарные карты есть в Origins TCG?",
    a: "В игре их 15, с характеристиками патча 0.9.1 от 16 декабря 2026: Beowulf, Cinderella, Dorothy, Dr. Frank, Dracula, King Arthur, Legion of the Dead, Merlin, Mulan, Phantom of the Opera, Queen of Hearts, Robin Hood, Three Not So Little Pigs, Van Helsing и Wicked Stepmother. Карта Dr. Frank появилась в игре с патчем от 4 ноября, в колоде Relentless босса Cyber Queen, Beowulf — с обновлением 0.9 от 8 декабря, а Cinderella и Phantom of the Opera — с патчем 0.9.1 от 16 декабря. Каждую колоду возглавляет ровно одна из них; Legion of the Dead — единственное заклинание, остальные четырнадцать — персонажи. У каждой есть своя страница в нашей базе карт: с текстом карты, характеристиками и историей балансных изменений.",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "База карт" }],
    keywords: ["легендарные", "легендарная", "легендарных", "легендарки", "legendary", "legendaries"],
  },
  {
    id: "deck-code",
    q: "Как импортировать код колоды?",
    a: "Чтобы перенести колоду из игры на этот сайт, вставьте её код (он начинается с OTCG2) в поле вверху нашего конструктора колод и нажмите «Импортировать»: поле понимает также ссылку для обмена или текстовый список и называет каждую карту, которую не удалось распознать. В обратную сторону: на странице колоды на OriginsMeta есть кнопка «Копировать код игры», если сайт знает ID каждой карты в колоде; в конструкторе колод при том же условии код находится под кнопкой «Поделиться». Именно этот код нужно вставить в Origins.",
    links: [
      { path: "/deck-builder", label: "Конструктор колод" },
      { path: "/decks", label: "Колоды сообщества" },
    ],
    keywords: ["код", "коды", "код колоды", "код игры", "импорт", "импортировать", "экспорт", "экспортировать", "kgbldc", "otcg2"],
  },
  {
    id: "card-list",
    q: "Где посмотреть все карты Origins TCG?",
    a: "В нашей базе карт: 163 карты игры с актуальными характеристиками, историей балансных изменений каждой и текстом на английском, итальянском, испанском, французском, португальском, немецком, русском и упрощённом китайском. 142 из них мы проверили в коллекции игры 8 декабря 2026 года; 21 карта из патча 0.9.1 от 16 декабря и изменения этого патча даны по описанию Koin, пока мы не сможем прочитать их в игре. Плюс 23 созданные карты — те, что появляются, только когда их создаёт другая карта: их нет в коллекции игры, поэтому они не проверены в игре, а их текст взят из файлов игры. В игре коллекция находится в разделе «Мои колоды», на вкладке карт: включите фильтр «Не в коллекции», чтобы видеть и карты, которых у вас ещё нет.",
    links: [{ path: "/cards", label: "База карт" }],
    keywords: ["список карт", "все карты", "каждую карту", "база карт", "база данных", "коллекция", "коллекции", "unowned"],
  },
  {
    id: "where-cards",
    q: "Откуда берутся характеристики карт на этом сайте?",
    a: "Стоимость, характеристики, редкость, мировоззрения и тексты 142 карт коллекции игры проверены в игре по одной 8 декабря 2026 года, на версии 0.9 раннего доступа: в коллекции и в текстах самой игры на английском, итальянском, испанском, французском, португальском, немецком, русском и упрощённом китайском. 21 карта из патча 0.9.1 от 16 декабря и его изменения баланса взяты из описания Koin и ещё не проверены. Изменения баланса взяты из официальных патчноутов в Steam и в официальном Discord; если карта меняется без упоминания в патчноутах, как Trash for Treasure 4 ноября, сайт следует за игрой. Созданных и удалённых карт нет в коллекции игры, поэтому они не проверены в игре; текст созданных карт взят из файлов игры. Иллюстрации — официальные, от Koin Games; саги и заметки о каждой легенде — наши.",
    news: [
      { slug: "patch-notes-0-9", label: "Патч-ноуты обновления 0.9" },
      { slug: "balance-patch-1123-harvest-bowl", label: "Патчноуты от 23 ноября" },
      { slug: "balance-patch-1117-sherwood-forest", label: "Патчноуты от 17 ноября" },
      { slug: "balance-patch-1104-cyber-queen", label: "Патчноуты от 4 ноября" },
      { slug: "patch-0-7", label: "Патчноуты 0.7" },
      { slug: "demo-patch-notes-0921", label: "Патчноуты демоверсии от 21 сентября" },
    ],
    keywords: ["характеристики", "статы", "источник", "источники", "откуда", "данные", "точные", "проверены", "проверка"],
  },
];

// cinese semplificato (04/11/2026, docs/cinese.md): 你, nomi di carte, eventi e prodotti in inglese, punteggiatura a
// larghezza piena; tradotto dall'inglese. I testi cinesi delle carte sono una traduzione nostra (languages, legendaries,
// card-list, where-cards lo dicono). Le `keywords` sono parole cinesi intere: la ricerca le divide in coppie di
// ideogrammi come le domande (`spezzaCjk` in src/lib/faq/retrieve.ts).
const zhCn: Faq[] = [
  {
    id: "release-date",
    q: "Origins TCG 什么时候发售？",
    a: "游戏已经以抢先体验的形式推出：自 2026年10月27日起，Origins TCG 在 Steam 上免费开放，版本为 0.8，正是这次更新结束了试玩版。Koin Games 的目标是在 2027年3月17日左右以 1.0 版本结束抢先体验，Steam 页面注明这个日期仅供参考、可能变动（2026年10月28日查阅）。在此之前，免费试玩版于 2026年7月15日至10月27日在 Steam 上开放。我们的路线图收录了每一个已确认的日期。",
    guides: ["roadmap-and-dates", "play-the-demo"],
    keywords: ["发售", "上线", "推出", "什么时候出", "发售日期", "上线时间", "正式版", "抢先体验", "1.0", "release", "early access"],
  },
  {
    id: "languages",
    q: "Origins TCG 有哪些语言版本？",
    a: "自 2026年9月29日的 0.7 补丁起，游戏支持 13 种语言：英语、法语、意大利语、德语、西班牙语（西班牙）、西班牙语（拉丁美洲）、葡萄牙语（巴西）、葡萄牙语（葡萄牙）、日语、韩语、波兰语、俄语和简体中文（官方补丁说明）。Steam 页面列出的界面语言也是这 13 种，完整语音只有英语（2026年9月30日查阅，10月28日再次查阅）。要切换语言，在 Steam 库中右键点击游戏，依次选择“属性”和“语言”。OriginsMeta 提供英语、意大利语、西班牙语、法语（自 2026年10月7日起）、葡萄牙语、德语、俄语（这三种自 2026年10月20日起）和简体中文（自 2026年11月4日起）版本；意大利语、西班牙语、法语、葡萄牙语、德语和俄语的卡牌文本与游戏内一致（德语和俄语于 2026年10月20日在游戏中读取），中文卡牌文本目前是我们自己的翻译。",
    guides: ["play-the-demo"],
    news: [{ slug: "patch-0-7", label: "0.7 补丁说明" }],
    keywords: ["语言", "中文", "简体中文", "汉化", "翻译", "字幕", "配音", "英语", "chinese"],
  },
  {
    id: "mobile",
    q: "Origins TCG 有安卓或 iOS 版吗？",
    a: "暂时没有。Steam 页面列出的平台是 Windows 和 macOS（2026年9月25日查阅）。Koin Games 在预注册页面上写道，手机端开包功能即将推出：“我们把 Origins 手机版的目标定在 2027 年。”两个页面都没有说明这指的是安卓、iOS 还是两者都有。2025年11月，在工作室把卡牌交易转到 Steam 之前，游戏曾在部分地区的 App Store 小范围上线（soft launch）。",
    guides: ["roadmap-and-dates"],
    keywords: ["手机", "移动端", "手游", "安卓", "苹果", "平板", "iphone", "ipad", "android", "ios", "app store", "google play", "mac", "macos"],
  },
  {
    id: "riftbound",
    q: "Origins TCG 和 Riftbound Origins 是同一款游戏吗？",
    a: "不是。Origins TCG 是 Koin Games 在 Steam 上推出的数字集换式卡牌游戏，角色是 Robin Hood、Mulan、Dracula 等公有领域的传说人物。“Riftbound Origins”是 Riftbound 的一个卡牌系列，而 Riftbound 是《英雄联盟》的集换式卡牌游戏（Riftbound 官网，2026年9月25日查阅）：那是另一款游戏，并非 Koin Games 制作。搜索“Origins”的卡组或卡牌时，两者都可能出现。",
    guides: ["origins-tcg-explained"],
    keywords: ["riftbound", "英雄联盟", "拳头", "league of legends", "riot"],
  },
  {
    id: "free-to-compete",
    q: "Origins TCG 是付费取胜（pay-to-win）的游戏吗？",
    a: "Koin Games 说不是：每位玩家都能免费获得所有卡牌，你购买的是收藏版本——经过评级、限量发行、可以在 Steam 市场交易——所以花钱改变的是你拥有什么，而不是你能用什么来玩。在 Steam 页面上（2026年10月28日查阅），Koin 写道：无论在抢先体验期间还是之后，游戏都将永远免费游玩、免费竞技；花钱永远不会解锁更强的卡牌，也不会带来游戏上的优势；抢先体验期间会有一些付费的高级功能。花钱具体能买到什么，详见我们的攻略。",
    guides: ["is-origins-tcg-pay-to-win"],
    keywords: ["pay to win", "p2w", "氪金", "付费", "付费取胜", "免费游玩", "免费竞技", "内购", "微交易", "free to play"],
  },
  {
    id: "kickstarter",
    q: "Origins TCG 的 Kickstarter 开放到什么时候？",
    a: "根据众筹页面，开放到 2026年12月2日 08:01 UTC。它于 2026年10月27日开启，正是 Origins TCG 进入抢先体验的那一天，Koin Games 在 Steam 上以帖子“The Origins Kickstarter is LIVE”宣布。这次众筹的对象是 Alpha Set “Myths & Legends”，一套 Kickstarter 独占的 218 张卡牌，Koin 表示会在抢先体验期间逐步发布。Koin Games 的 CEO Tim Jooste 早在 2026年9月17日就在 X 上公布了日期（“back the Alpha Edition Kickstarter (Oct 27th)”），试玩版的主菜单也曾显示“Coming soon – Oct 27”。我们的 Kickstarter 攻略会持续更新所有信息。",
    guides: ["origins-tcg-kickstarter", "collector-economy"],
    news: [{ slug: "kickstarter-ama-pre-registration", label: "9月10日的 Kickstarter AMA" }],
    keywords: ["kickstarter", "众筹", "预注册", "预约", "定金", "founder", "alpha"],
  },
  {
    id: "demo-progress",
    q: "Origins TCG 试玩版的进度会保留吗？",
    a: "会。试玩版于 2026年10月27日随 0.8 版本结束，Koin Games 在 Steam 上的相关帖子写道：“你的账号、收藏、进度以及其他一切，现在都在 Origins 的抢先体验版中。”在官方 Discord 上，Koin 的工作室负责人 Mawr 补充说，所有进度都已转移到抢先体验版，试玩版可以卸载。更早之前，在 2026年9月21日，Koin 就已经让玩过试玩版、封闭测试或两者都玩过的玩家保留进度更靠前的那一份，“这样就没有人需要重新解锁卡牌了”。",
    guides: ["play-the-demo"],
    news: [
      { slug: "demo-first-big-update", label: "9月21日的试玩版更新" },
      { slug: "demo-2-progress-carryover", label: "Demo 1 的解锁会保留" },
    ],
    keywords: ["进度", "解锁", "继承", "保留", "转移", "存档", "重置", "清空"],
  },
  {
    id: "ranked",
    q: "什么时候可以在 Origins TCG 玩排位赛？",
    a: "现在就可以：排位赛于 2026年10月15日随 0.7.1 更新在试玩版中开放，比 Steam Next Fest 早四天；自 2026年10月27日起，它成为抢先体验版的一部分。0.8 版本开放了 Grandmaster 段位及其全球排行榜，抢先体验的第一个排位赛季预计在 12 月初结束，最终排名最高的玩家将获得限量版奖励（这是 Koin 的计划，可能会变）。排位赛在封闭测试中就已存在，始于 2026年8月14日的 0.6.1 补丁：一条直达 Grandmaster 的段位天梯。",
    guides: ["origins-tcg-ranked", "steam-next-fest-2026"],
    news: [
      { slug: "demo-patch-notes-0-7-1", label: "试玩版 0.7.1：排位赛开放" },
      { slug: "patch-0-6-1-ranked", label: "0.6.1 补丁：排位天梯" },
    ],
    keywords: ["排位", "排位赛", "天梯", "段位", "排行榜", "赛季", "grandmaster", "ranked"],
  },
  {
    id: "crimson-cup",
    q: "Crimson Cup 什么时候举行，奖励是什么？",
    a: "2026年10月19日至25日，在 Steam Next Fest 期间举行：19日至22日进行五场预选赛，每场 512 个名额（AMER 19日 EST 晚上 7 点，EMEA 20日 CEST 晚上 7 点，AMER 21日 EST 晚上 9 点，APAC 和 EMEA 22日），24日季后赛，25日决赛。奖励总价值 10,000 美元，分为现金、收藏品和宣传卡：冠军获得一张 1/1 的 Dracula 宣传卡、两整箱补充包和 1,500 美元，宣传卡一直发到前 32 名，卡包发到前 256 名。报名在 Koin 的官方 Discord 上进行，签到在每场预选赛开始前五分钟截止：错过签到就不能参赛。2026年10月25日，CoachCrono 从败者组一路打上来，赢得了冠军。",
    guides: ["steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Crimson Cup 规则" }, { slug: "crimson-cup-coachcrono-wins", label: "CoachCrono 赢得 Crimson Cup" }],
    keywords: ["奖励", "奖品", "奖金", "预选赛", "签到", "季后赛", "决赛", "报名", "prize"],
  },
  {
    id: "conquest",
    q: "Conquest 赛制是怎么运作的？",
    a: "你要报名不止一副卡组，而且各卡组之间必须有所不同。对手会禁掉你的一副卡组，你需要用剩下的每一副卡组都战胜对手，才能赢下这场比赛。在 Crimson Cup 中是三副卡组，每两副之间至少有 8 张独有卡牌，卡表在前 4 名之前都不公开（禁用时你只能看到传说卡），五局三胜的比赛没有禁用：你必须用全部三副卡组获胜。Koin 第一次使用这个赛制是在 Big Bob's Playtest Battle，当时每副卡组需要不同的传说卡，且至少有九张卡牌不同。",
    guides: ["origins-tcg-conquest", "steam-next-fest-2026"],
    news: [{ slug: "crimson-cup-format-check-in", label: "Crimson Cup 规则" }],
    keywords: ["conquest", "三副卡组", "禁用", "禁卡", "独特卡牌", "ban"],
  },
  {
    id: "deck-rules",
    q: "Origins TCG 的一副卡组有多少张牌？",
    a: "二十五张：一张传说卡，加上十二张不同的卡牌，每张各两份。你只需选出十三个卡名，游戏会自动把十二张基础卡牌各复制一份。本站的卡组构筑器会按这条规则检查你的卡组，并告诉你还缺什么、哪里不合规。",
    guides: ["origins-tcg-explained"],
    keywords: ["多少张", "卡组大小", "合规", "组建", "构筑", "两份", "卡组规则"],
  },
  {
    id: "legendaries",
    q: "Origins TCG 有哪些传说卡？",
    a: "游戏中共有 15 张，数值为 2026年12月16日 0.9.1 补丁的数值：Beowulf、Cinderella、Dorothy、Dr. Frank、Dracula、King Arthur、Legion of the Dead、Merlin、Mulan、Phantom of the Opera、Queen of Hearts、Robin Hood、Three Not So Little Pigs、Van Helsing 和 Wicked Stepmother。Dr. Frank 随 11月4日的补丁加入游戏，是首领 Cyber Queen 的 Relentless 卡组的传说卡；Beowulf 随 12月8日的 0.9 更新加入；Cinderella 和 Phantom of the Opera 随 12月16日的 0.9.1 补丁加入。每副卡组都恰好由其中一张领衔；Legion of the Dead 是唯一的法术，其余十四张都是角色。每张传说卡在我们的卡牌数据库中都有自己的页面，包括卡牌文本、数值和平衡改动记录。",
    cards: legendaries,
    guides: ["origins-tcg-legendaries", "origins-tcg-explained"],
    links: [{ path: "/cards", label: "卡牌数据库" }],
    keywords: ["传说", "传说卡", "legendary"],
  },
  {
    id: "deck-code",
    q: "如何导入卡组代码？",
    a: "要把游戏里的卡组带到本站，把它的代码（以 OTCG2 开头）粘贴到卡组构筑器顶部的输入框中，然后点击“导入”：输入框也能读取分享链接或文字卡表，并会列出无法匹配的卡牌。反过来，当本站掌握卡组中每张卡牌的 ID 时，OriginsMeta 的卡组页面会有“复制游戏代码”按钮；在卡组构筑器中，满足同样条件时，代码在“分享”下面。这就是要粘贴到 Origins 里的代码。",
    links: [
      { path: "/deck-builder", label: "卡组构筑器" },
      { path: "/decks", label: "社区卡组" },
    ],
    keywords: ["代码", "导入", "导出", "kgbldc", "otcg2", "游戏代码", "卡组代码"],
  },
  {
    id: "card-list",
    q: "在哪里可以看到 Origins TCG 的全部卡牌？",
    a: "在我们的卡牌数据库里：游戏中的 163 张卡牌，附有当前数值、每张卡的平衡改动记录，以及英语、意大利语、西班牙语、法语、葡萄牙语、德语、俄语和简体中文文本。其中 142 张已于 2026年12月8日在游戏收藏中核对；随 12月16日 0.9.1 补丁到来的 21 张以及该补丁的改动，在我们能于游戏中读到之前均以 Koin 的说明为准。另外还有 23 张衍生卡牌，也就是只有在其他卡牌生成它们时才会出现的卡：它们不在游戏收藏中，因此未在游戏中核实，其文本来自游戏文件。在游戏里，收藏位于卡组界面的卡牌页：打开未拥有卡牌的筛选，就能同时看到你还没有的卡牌。",
    links: [{ path: "/cards", label: "卡牌数据库" }],
    keywords: ["卡牌列表", "全部卡牌", "卡牌数据库", "数据库", "图鉴", "收藏", "unowned"],
  },
  {
    id: "where-cards",
    q: "本站的卡牌数据从哪里来？",
    a: "游戏收藏中 142 张卡牌的费用、数值、稀有度、阵营和文本，已于 2026年12月8日在游戏中逐张核对（抢先体验 0.9 版本）：包括收藏界面，以及游戏自带的英语、意大利语、西班牙语、法语、葡萄牙语、德语、俄语和简体中文文本。随 12月16日 0.9.1 补丁加入的 21 张卡牌及其平衡改动来自 Koin 的说明，尚未核对。平衡改动来自 Steam 和官方 Discord 上的官方补丁说明；如果某张卡牌的改动没有写进补丁说明，比如 11月4日的 Trash for Treasure，本站以游戏为准。衍生卡牌和已移除的卡牌不在游戏收藏中，因此未在游戏中核实；衍生卡牌的文本来自游戏文件。卡图是 Koin Games 的官方插画；系列和每个传说的介绍由我们撰写。",
    news: [
      { slug: "patch-notes-0-9", label: "0.9 更新说明" },
      { slug: "balance-patch-1123-harvest-bowl", label: "11月23日补丁说明" },
      { slug: "balance-patch-1117-sherwood-forest", label: "11月17日补丁说明" },
      { slug: "balance-patch-1104-cyber-queen", label: "11月4日补丁说明" },
      { slug: "patch-0-7", label: "0.7 补丁说明" },
      { slug: "demo-patch-notes-0921", label: "9月21日的试玩版补丁说明" },
    ],
    keywords: ["数据", "数值", "来源", "出处", "准确", "核实", "核对", "验证"],
  },
];

export const faqs: Record<Locale, Faq[]> = { en, it, es, fr, pt, de, ru, "zh-cn": zhCn };

/** Domande pronte sotto il campo: non sostituiscono la domanda libera, la riempiono. */
export const suggerimenti: Record<Locale, string[]> = {
  en: [
    "What does Mulan do?",
    "Which cards work well with Van Helsing?",
    "How do I build a legal deck?",
    "What changed in the patch of 21 September?",
    "Which Legendaries are in the game?",
    "What is On Reveal?",
  ],
  it: [
    "Che cosa fa Mulan?",
    "Quali carte funzionano bene con Van Helsing?",
    "Come si costruisce un mazzo legale?",
    "Che cosa è cambiato nella patch del 21 settembre?",
    "Quali Leggendarie ci sono nel gioco?",
    "Che cosa fa un'abilità Alla Rivelazione?",
  ],
  es: [
    "¿Qué hace Mulan?",
    "¿Qué cartas funcionan bien con Van Helsing?",
    "¿Cómo construyo un mazo válido?",
    "¿Qué cambió en el parche del 21 de septiembre?",
    "¿Qué Legendarias hay en el juego?",
    "¿Qué hace una habilidad Al revelar?",
  ],  fr: [
    "Que fait Mulan ?",
    "Quelles cartes fonctionnent bien avec Van Helsing ?",
    "Comment construire un deck légal ?",
    "Qu'est-ce qui a changé dans le patch du 21 septembre ?",
    "Quelles Légendaires y a-t-il dans le jeu ?",
    "Que fait une capacité À la révélation ?",
  ],
  pt: [
    "O que faz Mulan?",
    "Quais cartas funcionam bem com Van Helsing?",
    "Como montar um deck válido?",
    "O que mudou no patch de 21 de setembro?",
    "Quais Lendárias há no jogo?",
    "O que faz uma habilidade Ao revelar?",
  ],
  de: [
    "Was macht Mulan?",
    "Welche Karten passen gut zu Van Helsing?",
    "Wie baue ich ein gültiges Deck?",
    "Was hat sich im Patch vom 21. September geändert?",
    "Welche Legendären gibt es im Spiel?",
    "Was macht eine Fähigkeit Beim Aufdecken?",
  ],
  ru: [
    "Что делает Mulan?",
    "Какие карты хорошо сочетаются с Van Helsing?",
    "Как собрать допустимую колоду?",
    "Что изменилось в патче от 21 сентября?",
    "Какие Легендарные карты есть в игре?",
    "Что делает способность При раскрытии?",
  ],
  "zh-cn": [
    "Mulan 有什么效果？",
    "哪些卡牌和 Van Helsing 搭配得好？",
    "怎样组建一副合规的卡组？",
    "9月21日的补丁改了什么？",
    "游戏里有哪些传说卡？",
    "揭示时能力有什么作用？",
  ],
};
