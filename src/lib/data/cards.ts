import type { Locale } from "../i18n";
import woo from "./woo-cards.json";
import cardArt from "./card-art.json";
import { cardLore } from "./card-lore";
import { frLore } from "./card-lore-fr";
import { ptLore } from "./card-lore-pt";
import { deLore } from "./card-lore-de";
import { ruLore } from "./card-lore-ru";
import { zhCnLore } from "./card-lore-zh-cn";
import { cardHistory } from "./card-history";
import { cardCredits, type CardCredit } from "./card-credits";

/**
 * Database carte. Quattro sorgenti unite qui:
 * - `woo-cards.json`: dati di gioco (nome, costo, statistiche, testo inglese, tag, rarità, allineamento, chiave
 *   ufficiale) importati dal database community World of Origins con `npm run import:woo`. Strumento interno: dal
 *   25/09/2026 (decisione di Pierluigi) il sito non nomina e non linka la fonte; le pagine dicono solo che cosa è
 *   verificato nel gioco (le carte della collezione della demo, `cardsVerified`) e che cosa viene dalle patch notes;
 * - `card-lore.ts`: saga, origine della leggenda e traduzione italiana del testo, scritte a mano;
 * - `card-history.ts`: storico dei bilanciamenti trascritto dalle patch notes ufficiali su Steam;
 * - `card-art.json`: illustrazioni ufficiali Koin convertite da `npm run import:art`, indicizzate per chiave.
 */

export type L10n = Record<Locale, string>;

/**
 * Lingue in cui il testo delle carte della collezione della demo è quello UFFICIALE letto nel gioco: inglese (22/09/2026),
 * italiano e spagnolo (25/09/2026, card-lore.ts), francese (08/10/2026, card-lore-fr.ts; trascrizione in
 * docs/testi-ufficiali/fr.tsv, prima era una traduzione nostra con un glossario provvisorio) e portoghese del Brasile
 * (20/10/2026, card-lore-pt.ts; trascrizione in docs/testi-ufficiali/pt.tsv). Una lingua fuori da questo
 * elenco avrebbe il testo etichettato come traduzione nostra, e il JSON-LD non lo dichiarerebbe (cardLdTexts). Il tedesco
 * (card-lore-de.ts) è partito il 20/10/2026 con una traduzione nostra provvisoria ed è entrato qui la sera stessa, letti
 * nel gioco i 122 testi (docs/testi-ufficiali/de.tsv, `node scripts/official-texts.mjs de --apply`). Il russo
 * (card-lore-ru.ts) come il tedesco: provvisorio il pomeriggio del 20/10/2026, letti nel gioco la notte stessa (docs/testi-ufficiali/ru.tsv).
 */
export const officialTextLocales: readonly Locale[] = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"];
export type CardType = "unit" | "spell" | "token";
export type ChangeKind = "buff" | "nerf" | "rework" | "deck";
/**
 * Patch del gioco in ordine di uscita. Le versioni del playtest hanno un numero; la patch della demo
 * del 21/09/2026 non ce l'ha (il team la chiama "Demo patch notes - Sep 21 2026"), quindi ha un id nostro
 * e un'etichetta leggibile in `patches`. La seconda della demo, del 29/09/2026, torna ad avere un numero:
 * 0.7 ("Steam Demo Update #2" nell'immagine ufficiale). La prima patch di bilanciamento dell'Accesso anticipato, del
 * 04/11/2026, non ha numero nelle patch notes: id nostro "ea-1104" ed etichetta in `patches`, come la demo del 21/09. La
 * seconda, del 17/11/2026, neanche: "ea-1117". La terza, del 23/11/2026 (il "Balance Update... Update" prima dell'Harvest
 * Bowl), neppure: "ea-1123".
 */
export const patchOrder = ["0.6.1", "0.6.2", "0.6.3", "demo-0921", "0.7", "ea-1104", "ea-1117", "ea-1123", "0.9", "0.9.1"] as const;
export type PatchId = (typeof patchOrder)[number];
export type Alignment = "good" | "evil" | "neutral";
export type Rarity = "common" | "rare" | "epic" | "legendary";

export type SagaId =
  | "arthurian"
  | "wonderland"
  | "hundred-acre-wood"
  | "oz"
  | "sherwood"
  | "gothic"
  | "jungle-book"
  | "fairy-tale"
  | "nursery-rhyme"
  | "myth-folklore"
  | "african-folklore"
  | "american-tales"
  | "classic-literature"
  | "ballad-of-mulan"
  | "arabian-nights"
  | "baker-street"
  | "other";

export const sagas: Record<SagaId, L10n> = {
  arthurian: { en: "Arthurian legend", it: "Ciclo arturiano", es: "Leyenda artúrica", fr: "Légende arthurienne", pt: "Lenda arturiana", de: "Artussage", ru: "Артуровские легенды", "zh-cn": "亚瑟王传说" },
  wonderland: { en: "Wonderland", it: "Paese delle Meraviglie", es: "País de las Maravillas", fr: "Pays des Merveilles", pt: "País das Maravilhas", de: "Wunderland", ru: "Страна чудес", "zh-cn": "仙境" },
  "hundred-acre-wood": { en: "Hundred Acre Wood", it: "Bosco dei Cento Acri", es: "Bosque de los Cien Acres", fr: "Forêt des Rêves bleus", pt: "Bosque dos Cem Acres", de: "Hundertmorgenwald", ru: "Стоакровый лес", "zh-cn": "百亩森林" },
  oz: { en: "Land of Oz", it: "Terra di Oz", es: "Tierra de Oz", fr: "Pays d'Oz", pt: "Terra de Oz", de: "Land Oz", ru: "Страна Оз", "zh-cn": "奥兹国" },
  sherwood: { en: "Sherwood", it: "Sherwood", es: "Sherwood", fr: "Sherwood", pt: "Sherwood", de: "Sherwood", ru: "Шервуд", "zh-cn": "舍伍德" },
  gothic: { en: "Gothic horror", it: "Horror gotico", es: "Terror gótico", fr: "Horreur gothique", pt: "Horror gótico", de: "Gothic Horror", ru: "Готический хоррор", "zh-cn": "哥特恐怖" },
  "jungle-book": { en: "The Jungle Book", it: "Il libro della giungla", es: "El libro de la selva", fr: "Le Livre de la jungle", pt: "O Livro da Selva", de: "Das Dschungelbuch", ru: "Книга джунглей", "zh-cn": "丛林之书" },
  "fairy-tale": { en: "Fairy tales", it: "Fiabe", es: "Cuentos de hadas", fr: "Contes de fées", pt: "Contos de fadas", de: "Märchen", ru: "Сказки", "zh-cn": "童话" },
  "nursery-rhyme": { en: "Nursery rhymes", it: "Filastrocche", es: "Canciones infantiles", fr: "Comptines", pt: "Cantigas infantis", de: "Kinderreime", ru: "Детские стишки", "zh-cn": "童谣" },
  "myth-folklore": { en: "Myth & folklore", it: "Miti e folclore", es: "Mitos y folclore", fr: "Mythes et folklore", pt: "Mitos e folclore", de: "Mythen und Folklore", ru: "Мифы и фольклор", "zh-cn": "神话与民间传说" },
  "african-folklore": { en: "African folklore", it: "Folclore africano", es: "Folclore africano", fr: "Folklore africain", pt: "Folclore africano", de: "Afrikanische Folklore", ru: "Африканский фольклор", "zh-cn": "非洲民间传说" },
  "american-tales": { en: "American tales", it: "Racconti americani", es: "Cuentos americanos", fr: "Récits américains", pt: "Contos americanos", de: "Amerikanische Erzählungen", ru: "Американские сказания", "zh-cn": "美国故事" },
  "classic-literature": { en: "Classic literature", it: "Letteratura classica", es: "Literatura clásica", fr: "Littérature classique", pt: "Literatura clássica", de: "Klassische Literatur", ru: "Классическая литература", "zh-cn": "经典文学" },
  "ballad-of-mulan": { en: "Ballad of Mulan", it: "Ballata di Mulan", es: "Balada de Mulán", fr: "Ballade de Mulan", pt: "Balada de Mulan", de: "Ballade von Mulan", ru: "Баллада о Мулан", "zh-cn": "木兰辞" },
  "arabian-nights": { en: "Arabian Nights", it: "Le mille e una notte", es: "Las mil y una noches", fr: "Les Mille et Une Nuits", pt: "As Mil e Uma Noites", de: "Tausendundeine Nacht", ru: "Тысяча и одна ночь", "zh-cn": "一千零一夜" },
  "baker-street": { en: "Baker Street", it: "Baker Street", es: "Baker Street", fr: "Baker Street", pt: "Baker Street", de: "Baker Street", ru: "Бейкер-стрит", "zh-cn": "贝克街" },
  other: { en: "Other", it: "Altro", es: "Otras", fr: "Autre", pt: "Outras", de: "Sonstige", ru: "Другое", "zh-cn": "其他" },
};

/** `url` è il post Steam della patch (gid verificati con l'API ufficiale Valve `ISteamNews/GetNewsForApp`, appid 4429430). */
/** `news` è lo slug dell'articolo del sito che racconta la patch (MetaShifting ci rimanda). */
/**
 * `at` (facoltativo) è l'ora del post ufficiale in UTC: serve a `patchAt` nel giorno stesso della patch, perché un mazzo
 * creato il 29/09/2026 alle 15:00 UTC è della patch precedente (la 0.7 è stata annunciata alle 19:37).
 */
export const patches: Record<PatchId, { date: string; at?: string; url: string; title: string; label?: L10n; news?: string }> = {
  "0.6.1": {
    date: "2026-08-14",
    url: "https://store.steampowered.com/news/app/4429430/view/1840944183780414",
    title: "Closed Playtest Patch Notes - Update 0.6.1",
    news: "patch-0-6-1-ranked",
  },
  "0.6.2": {
    date: "2026-08-21",
    url: "https://store.steampowered.com/news/app/4429430/view/1841579228669961",
    title: "Closed Playtest Patch Notes - Update 0.6.2",
    news: "patch-0-6-2",
  },
  "0.6.3": {
    date: "2026-08-27",
    url: "https://store.steampowered.com/news/app/4429430/view/1842212951301184",
    title: "Closed Playtest Patch Notes - Update 0.6.3",
    news: "patch-0-6-3",
  },
  // Primo grande aggiornamento della demo: il bilanciamento è "rispetto all'ultima build del playtest" (0.6.3).
  // Il post Steam ne riporta una parte; la versione del Discord ufficiale aggiunge Christopher Robin, due
  // regole di gioco e The Gallows (vedi la news `demo-patch-notes-0921`).
  "demo-0921": {
    date: "2026-09-21",
    url: "https://store.steampowered.com/news/app/4429430/view/1844115010502611",
    title: "The first big update to the Origins demo just landed!",
    label: { en: "Demo · 21 Sep", it: "Demo · 21 set", es: "Demo · 21 sep", fr: "Démo · 21 sept.", pt: "Demo · 21 set.", de: "Demo · 21. Sept.", ru: "Демо · 21 сент.", "zh-cn": "试玩版 · 9月21日" },
    news: "demo-patch-notes-0921",
  },
  // Secondo aggiornamento della demo: post Steam del 29/09/2026 alle 19:37 UTC, "l'ultima patch di bilanciamento prima
  // del torneo" (la Crimson Cup). Il numero 0.7 e il nome "Steam Demo Update #2" vengono dall'immagine ufficiale
  // dell'aggiornamento; il post Steam non li scrive. Attenzione all'import di World of Origins: alcuni creator chiamavano
  // "0.7" anche l'aggiornamento del 21/09. Se l'import porta una patch "0.7" in cui Bagheera costa ancora 1, Mind Palace 2
  // e Spellbook 3, è quella del 21/09: qui `cardSource.patch` diventerebbe "0.7" e i costi nuovi non si applicherebbero più.
  "0.7": {
    date: "2026-09-29",
    at: "2026-09-29T19:37:44Z",
    url: "https://store.steampowered.com/news/app/4429430/view/1844751498235283",
    title: "A small demo update is about to land!",
    news: "patch-0-7",
  },
  // Prima patch di bilanciamento dell'Accesso anticipato, insieme al boss n. 11 (Cyber Queen con il mazzo Relentless e
  // Dr. Frank Leggendaria). Patch notes di apix nel Discord ufficiale il 04/11/2026 alle 10:08 italiane, senza numero di
  // versione: "should land at around" cinque ore dopo, senza aggiornare il client. `at` è quella stima (15:08 italiane),
  // non un orario confermato. Il post Steam è uscito la sera stessa, alle 19:11 UTC ("Origins just got a new boss!", gid
  // letto con ISteamNews il 05/11/2026), con le stesse dieci modifiche: è l'`url` dal 05/11 (prima la pagina delle news).
  // Con questa patch sono entrate nel gioco le otto carte di Dr. Frank (`enteredGame` qui sotto).
  "ea-1104": {
    date: "2026-11-04",
    at: "2026-11-04T14:08:00Z",
    url: "https://store.steampowered.com/news/app/4429430/view/1848557880480522",
    title: "Origins just got a new boss!",
    label: { en: "EA · 4 Nov", it: "EA · 4 nov", es: "EA · 4 nov", fr: "EA · 4 nov.", pt: "EA · 4 nov.", de: "EA · 4. Nov.", ru: "EA · 4 нояб.", "zh-cn": "EA · 11月4日" },
    news: "balance-patch-1104-cyber-queen",
  },
  // Seconda patch di bilanciamento dell'Accesso anticipato, annunciata nell'AMA del 06/11 per il 17/11 e senza numero di
  // versione, come quella del 04/11. Post Steam "Enough with the Merry Men!!!" di apix del 17/11/2026 alle 18:00:28 UTC
  // (gid letto con ISteamNews), con le stesse modifiche delle patch notes del Discord ufficiale ("[BUILD] PATCH NOTES
  // (Nov 17, 2026)"): nove carte, solo costo e statistiche, e il luogo Sherwood Forest da Comune a Raro (i luoghi del sito
  // non hanno la rarità: sta solo nella news). Server giù "1-2 hours" per installarla: `at` è l'ora del post Steam.
  "ea-1117": {
    date: "2026-11-17",
    at: "2026-11-17T18:00:28Z",
    url: "https://store.steampowered.com/news/app/4429430/view/1849458702694759",
    title: "Enough with the Merry Men!!!",
    label: { en: "EA · 17 Nov", it: "EA · 17 nov", es: "EA · 17 nov", fr: "EA · 17 nov.", pt: "EA · 17 nov.", de: "EA · 17. Nov.", ru: "EA · 17 нояб.", "zh-cn": "EA · 11月17日" },
    news: "balance-patch-1117-sherwood-forest",
  },
  // Terza patch di bilanciamento dell'Accesso anticipato, senza numero di versione: annunciata da apix nel Discord ufficiale
  // (#game-announcements) il 20/11/2026 alle 22:33 UTC ("Harvest Bowl Balance Update!", hotfix "targeting this coming Monday,
  // November 23") dopo quattro sondaggi del 19-20/11 in #announcements, e installata il 23/11: server giù "around an hour
  // starting at 10am PST" (Discord: "Servers going down" alle 17:56 UTC, "Servers are back" alle 19:19 UTC). Post Steam
  // "Balance Update... Update" di apix del 23/11/2026 alle 17:58:36 UTC (gid letto con ISteamNews il 25/11), uguale
  // all'annuncio del 20/11: Glinda 2/3, Sandman 1/2, Sorcerer's Apprentice 6 mana 4/4, e la generazione casuale che non
  // crea più Leggendarie (regola di gioco, solo nella news). `at` è l'ora del post Steam.
  "ea-1123": {
    date: "2026-11-23",
    at: "2026-11-23T17:58:36Z",
    url: "https://store.steampowered.com/news/app/4429430/view/1849827110442601",
    title: "Balance Update... Update",
    label: { en: "EA · 23 Nov", it: "EA · 23 nov", es: "EA · 23 nov", fr: "EA · 23 nov.", pt: "EA · 23 nov.", de: "EA · 23. Nov.", ru: "EA · 23 нояб.", "zh-cn": "EA · 11月23日" },
    news: "balance-patch-1123-harvest-bowl",
  },
  // La 0.9, primo aggiornamento dell'Accesso anticipato con un numero di versione (quindi senza `label`): post Steam "Our
  // biggest update ever is here!", gioco uscito su Steam l'08/12/2026 alle 22:50 UTC (build 27229551), ora in `at`. Nessuna
  // statistica cambiata: Lancelot e Reflection funzionano in modo diverso (card-history.ts), dodici carte nuove
  // (`enteredGame` qui sotto) e sette luoghi cambiati (locations.ts).
  "0.9": {
    date: "2026-12-08",
    at: "2026-12-08T22:50:00Z",
    url: "https://store.steampowered.com/news/app/4429430/view/708916237065784574",
    title: "Our biggest update ever is here!",
    news: "patch-notes-0-9",
  },
  // La 0.9.1: post Steam "Phantom of the Opera & Cinderella are joining the stage" del 16/12/2026 alle 18:10:08 UTC (gid letto
  // con ISteamNews), stesse 19 modifiche delle note corrette del Discord ufficiale (12/12), due mazzi nuovi da sbloccare contro i
  // boss Chaos e Bounce (`enteredGame` qui sotto), cinque luoghi (locations.ts) e la rimozione delle abilità che diventa
  // permanente (regola di gioco, solo nella news). `at` PROVVISORIO: è l'ora del post, con i server già giù per installarla
  // ("should be back up in a few hours"); va messa l'ora vera della riapertura. Non si toglie: senza `at` le partite e i mazzi
  // del 16/12 di prima dell'aggiornamento finirebbero nella 0.9.1.
  "0.9.1": {
    date: "2026-12-16",
    at: "2026-12-16T18:10:08Z",
    url: "https://store.steampowered.com/news/app/4429430/view/1852363463725900",
    title: "Phantom of the Opera & Cinderella are joining the stage",
    news: "patch-notes-1216-phantom-cinderella",
  },
};

/** Nome della patch da mostrare: l'etichetta quando c'è (patch senza numero), altrimenti il numero di versione. */
export function patchLabel(id: PatchId, locale: Locale): string {
  return patches[id].label?.[locale] ?? id;
}

/** L'ultima patch uscita. */
export const latestPatch: PatchId = patchOrder[patchOrder.length - 1];

/**
 * La patch in vigore a una certa data (23/09/2026, richiesta di Pierluigi: "sui mazzi del sito deve essere
 * specificato, la data di creazione e la versione del gioco o patch"). È l'ultima patch uscita entro quella
 * data: non è un dato inventato, si legge dal calendario delle patch ufficiali qui sopra. Un mazzo pubblicato
 * prima della prima patch che conosciamo non ha versione (undefined), e la scheda non ne mostra nessuna.
 * `date` è una data ISO (aaaa-mm-gg) o un timestamp: si confronta il giorno e, nel giorno di una patch che ha l'ora del
 * post (`at`), anche l'ora, se `date` ce l'ha (i `created_at` dei mazzi). Senza ora vale la patch uscita quel giorno.
 */
export function patchAt(date: string): PatchId | undefined {
  const day = date.slice(0, 10);
  const time = date.length > 10 ? Date.parse(date) : NaN;
  let found: PatchId | undefined;
  for (const id of patchOrder) {
    const p = patches[id];
    if (p.date > day) continue;
    if (p.date === day && p.at && !Number.isNaN(time) && time < Date.parse(p.at)) continue;
    found = id;
  }
  return found;
}

/**
 * Ultima verifica carta per carta sul gioco: data e numero di carte confrontate. Il deck builder la mostra nel disclaimer
 * sui dati; va aggiornata a ogni nuova verifica. Prima: 22/09/2026, 122 carte della collezione della demo. L'11/11/2026
 * (Accesso anticipato 0.8.2): le 130 carte della collezione, otto di Dr. Frank comprese, rilette a vista nella collezione in
 * italiano (Crea mazzi → I miei deck → Carte, "Non posseduto" acceso, un costo alla volta) e confrontate con i dati e le
 * tabelle delle traduzioni del gioco in tutte le lingue del sito; testi in card-lore*.ts e docs/testi-ufficiali/. Il 25/11/2026,
 * dopo la patch del 23/11 (dati del gioco scaricati quel giorno, cartella v0-8-2): `scripts/game-texts.mjs --json` confrontato
 * con questo database, 152 carte attive (le 130 della collezione e le carte create) uguali per costo, statistiche, rarità,
 * allineamento e testo inglese, poteri delle 12 Leggendarie e testi delle sette lingue tradotte uguali (unica differenza il
 * refuso del gioco su Boogeyman, che il sito non copia). L'08/12/2026, con la 0.9 (build 27229551): stesso confronto con i
 * file del gioco, 142 carte della collezione (le 130 di prima e le dodici nuove) uguali per costo, statistiche, rarità e
 * allineamento; testi delle otto lingue riallineati al gioco, carte create comprese (resta solo il refuso di Boogeyman).
 */
export const cardsVerified = { date: "2026-12-08", count: 142 };

/**
 * Carte entrate nel gioco con una patch, quando i dati importati le danno ancora fra le rimosse (05/11/2026, Pierluigi:
 * "hai visto le carte che son state sbloccate no? la sezione carte, deckbuilder, e mazzi son pronti per queste carte? le
 * hai invece rimosse da theorycrafting e i deck in theory crafting devono diventare deck veri"). Con la patch indicata
 * qui la carta è nel gioco, quindi è attiva: entra nel deck builder, nei mazzi singoli, nelle tier list, nel draft e
 * nelle statistiche, esce dal Theory craft (theoryCraft.ts) e i mazzi theory craft che non hanno altre carte fuori dal
 * gioco passano da soli fra i mazzi singoli, con lo stesso indirizzo.
 *
 * Le otto di Dr. Frank sono arrivate con la patch del 04/11/2026 (`ea-1104`), Leggendaria del mazzo Relentless del boss
 * Cyber Queen: post Steam "Origins just got a new boss!" ("a handful of new cards") e le otto carte che Koin ha dato ai
 * creator il 02/11 per rivelarle (Bounty Blitz). Costo, statistiche, allineamento e chiavi coincidono con i file del
 * gioco 0.8.1 (`CardBaseData`, letti in sola lettura il 05/11/2026), dove prima della patch erano "Hidden".
 *
 * Le dodici della 0.9 (08/12/2026, "12 new cards" nelle patch notes, che non ne danno i nomi) sono quelle passate da "Hidden"
 * ad "Active" nei file del gioco della build 27229551. Beowulf è la tredicesima Leggendaria. Le altre "Hidden" restano fuori.
 *
 * Le ventuno della 0.9.1 (16/12/2026) sono quelle dell'elenco di Koin del 12/12 (Discord ufficiale, #game-announcements), con
 * Phantom of the Opera e Cinderella quattordicesima e quindicesima Leggendaria. L'elenco ne conta 22 perché c'è anche Phantom's
 * Mask, che nei file del gioco è una carta creata dal potere di Phantom of the Opera (`IsCollectible` falso, nessuna rarità, come
 * Reflection di Mulan): è fra i token di woo-cards.json. Il post Steam dice "24 new cards" senza elencarle: le mancanti si
 * aggiungono solo quando si leggono nella build nuova. Dati e testi dai file della 0.9, dove erano "Hidden": da riconfrontare.
 *
 * Diversamente dalle statistiche delle patch (`isAfterImport` qui sotto), lo stato non torna ai dati importati dopo un
 * import nuovo: che una carta sia nel gioco lo dice la patch, non l'import. Se un giorno una di queste carte esce di
 * nuovo dal gioco, si toglie da qui. Il campo `since` della carta ne tiene la patch: finché la verifica nella collezione
 * (`cardsVerified`) è più vecchia di quella patch, testo e dati non si dicono letti nel gioco (`checkedInGame`).
 */
export const enteredGame: Readonly<Partial<Record<string, PatchId>>> = {
  "dr-frank": "ea-1104",
  "its-alive": "ea-1104",
  "franks-monster": "ea-1104",
  "franken-bride": "ea-1104",
  "morgan-le-fay": "ea-1104",
  doppelganger: "ea-1104",
  necromancer: "ea-1104",
  "red-knight": "ea-1104",
  "baba-yaga": "0.9",
  "bell-witch": "0.9",
  beowulf: "0.9",
  "burning-oil": "0.9",
  "count-orlok": "0.9",
  "dragons-breath": "0.9",
  eeyore: "0.9",
  "eeyores-tail": "0.9",
  grendel: "0.9",
  "magic-lamp": "0.9",
  sinbad: "0.9",
  slime: "0.9",
  balor: "0.9.1",
  barry: "0.9.1",
  "bass-reeves": "0.9.1",
  "blue-knight": "0.9.1",
  "buffalo-bill": "0.9.1",
  "butch-cassidy": "0.9.1",
  cinderella: "0.9.1",
  "el-charro-negro": "0.9.1",
  gargoyle: "0.9.1",
  "glass-slipper": "0.9.1",
  jabberwock: "0.9.1",
  "lil-billy-goat-gruff": "0.9.1",
  "little-miss-muffet": "0.9.1",
  moriarty: "0.9.1",
  "phantom-of-the-opera": "0.9.1",
  "pied-piper": "0.9.1",
  "prince-charming": "0.9.1",
  "queen-guinevere": "0.9.1",
  sherlock: "0.9.1",
  tigger: "0.9.1",
  watson: "0.9.1",
};

export type Stats = { mana?: number; power?: number; health?: number };

export type Change = {
  patch: PatchId;
  kind: ChangeKind;
  from?: Stats;
  to?: Stats;
  /** cambio di allineamento, quando la patch lo tocca (es. Itsy Bitsy Spider da Neutrale a Malvagia) */
  alignment?: { from: Alignment; to: Alignment };
  /**
   * correzione di come funziona la carta (un bug, un caso limite) che le patch notes descrivono senza dire che il testo
   * cambia: `textOutdated` (cardTitles.ts) non la conta, così la scheda non dice che il testo è superato. Esempi della 0.7:
   * Heroic Charge (il +2⚔️ resta se la carta perde le abilità) e Humpty (la carta casuale non può più essere Humpty).
   */
  fix?: true;
  note: L10n;
};

export type Card = {
  slug: string;
  name: string;
  /** nome con cui la carta era conosciuta in una patch precedente */
  formerName?: string;
  /** carta da collezione ufficiale intera, 480 px (es. /cards/mulan.webp); assente per le carte che il materiale Koin non copre */
  image?: string;
  /** stessa carta a 160 px, per i chip e la griglia (es. /cards/sm/mulan.webp) */
  thumb?: string;
  /** sola finestra d'arte, per la carta di gioco che disegniamo noi (es. /cards/art/mulan.webp) */
  art?: string;
  /** ritaglio 16:9 dell'arte, solo per le Leggendarie: copertina dei mazzi della community */
  cover?: string;
  /** illustratore e numero di collezione stampati sulla carta ufficiale */
  credit?: CardCredit;
  /** chiave ufficiale della carta nei codici-mazzo del gioco (es. C00012_MC), quando nota */
  key?: string;
  type: CardType;
  legendary?: boolean;
  saga: SagaId;
  mana?: number;
  power?: number;
  health?: number;
  alignment?: Alignment;
  /** assente per le carte create (token) */
  rarity?: Rarity;
  /** parole chiave e tag del testo, come li classifica World of Origins */
  keywords?: string[];
  /** testo ufficiale della carta (en) e traduzione (it) */
  ability?: L10n;
  origin?: L10n;
  status: "active" | "removed";
  /**
   * patch con cui la carta è entrata nel gioco quando i dati importati la davano fra le rimosse (`enteredGame`): la carta
   * è attiva, ma se la patch è dopo la verifica nella collezione testo e dati non sono ancora letti nel gioco
   */
  since?: PatchId;
  history: Change[];
};

type WooCard = {
  id: string;
  slug: string;
  key?: string;
  name: string;
  formerName?: string;
  type: CardType;
  tokenOnly?: boolean;
  legendary: boolean;
  status: "active" | "removed";
  mana?: number;
  power?: number;
  health?: number;
  alignment?: Alignment;
  rarity?: Rarity;
  series?: number;
  keywords: string[];
  ability?: string;
  // Il JSON ha anche `related` (carte collegate secondo la fonte dell'import): dal 25/09/2026 il sito non lo legge più.
};

// Dal 25/09/2026 il JSON non porta più `source` né `license` (li scriveva `import-woo.mjs`): cards.ts lo importa intero e
// il file arriva anche nei chunk del browser, dove il nome della fonte non deve comparire.
type WooData = { patch: string; fetched: string; cards: WooCard[] };
const data = woo as unknown as WooData;

/**
 * Patch e data dell'ultimo import dei dati di gioco: servono alla logica delle patch qui sotto e alla riga delle carte
 * rimosse ("ultimi dati noti, alla patch …"). Dal 25/09/2026, per decisione di Pierluigi, il sito non nomina e non
 * linka la fonte dell'import (World of Origins): nome e indirizzo non stanno più qui né in `woo-cards.json`, così
 * nessuna pagina e nessun chunk del browser li può mostrare. L'import resta uno strumento interno (`npm run import:woo`).
 */
export const cardSource = {
  patch: data.patch.replace(/^.*:v/, ""),
  fetched: data.fetched,
};

/**
 * Patch uscite dopo i dati importati da World of Origins: le loro modifiche, trascritte dalle patch notes
 * ufficiali in `card-history.ts`, si applicano sopra, così costo, statistiche e allineamento restano quelli
 * del gioco anche prima del prossimo import. Quando World of Origins importa la patch, `cardSource.patch` la
 * raggiunge (o porta un nome che non conosciamo) e qui non si applica più nulla: vincono i suoi dati.
 */
const importedIndex = (patchOrder as readonly string[]).indexOf(cardSource.patch);
function isAfterImport(patch: PatchId): boolean {
  return importedIndex >= 0 && patchOrder.indexOf(patch) > importedIndex;
}

export const cards: Card[] = data.cards.map((w) => {
  const lore = cardLore[w.slug];
  // carta entrata nel gioco con una patch che i dati importati non hanno ancora (`enteredGame`): mai le carte create
  const entered = w.type === "token" ? undefined : enteredGame[w.slug];
  const card: Card = {
    slug: w.slug,
    name: w.name,
    type: w.type,
    saga: lore?.saga ?? "other",
    status: entered ? "active" : w.status,
    history: cardHistory[w.slug] ?? [],
  };
  if (entered) card.since = entered;
  if (w.formerName) card.formerName = w.formerName;
  // La chiave di una carta creata può mancare in World of Origins: in quel caso la dà `card-lore.ts`, letta dal materiale ufficiale.
  const key = w.key ?? lore?.key;
  if (key) card.key = key;
  const art = key ? (cardArt.art as Record<string, { slug: string; cover?: boolean }>)[key] : undefined;
  if (art) {
    card.image = `/cards/${art.slug}.webp`;
    card.thumb = `/cards/sm/${art.slug}.webp`;
    card.art = `/cards/art/${art.slug}.webp`;
    if (art.cover) card.cover = `/cards/cover/${art.slug}.webp`;
    if (cardCredits[art.slug]) card.credit = cardCredits[art.slug];
  }
  if (w.legendary) card.legendary = true;
  if (w.mana !== undefined) card.mana = w.mana;
  // costo letto nel gioco quando l'import sbaglia da sempre (card-lore.ts, `mana`); le patch dopo l'import, qui sotto, vincono
  if (lore?.mana !== undefined) card.mana = lore.mana;
  if (w.power !== undefined) card.power = w.power;
  if (w.health !== undefined) card.health = w.health;
  if (w.alignment) card.alignment = w.alignment;
  for (const ch of card.history) {
    if (!isAfterImport(ch.patch)) continue;
    if (ch.to?.mana !== undefined) card.mana = ch.to.mana;
    if (ch.to?.power !== undefined) card.power = ch.to.power;
    if (ch.to?.health !== undefined) card.health = ch.to.health;
    if (ch.alignment) card.alignment = ch.alignment.to;
  }
  if (w.rarity && !w.tokenOnly) card.rarity = w.rarity;
  // rarità letta nel gioco quando l'import sbaglia (card-lore.ts, `rarity`: Lancelot è Rara, 11/11/2026)
  if (lore?.rarity && card.rarity) card.rarity = lore.rarity;
  // Le parole chiave corrette in `card-lore.ts` vincono su quelle di World of Origins, come il testo qui sotto.
  const keywords = lore?.keywords ?? w.keywords;
  if (keywords.length) card.keywords = keywords;
  // Il testo letto nel gioco (`card-lore.ts`, campo `en`) vince su quello di World of Origins quando è rimasto indietro.
  const abilityEn = lore?.en ?? w.ability;
  // Il francese sta in card-lore-fr.ts (testo ufficiale letto nel gioco l'08/10/2026; traduzione nostra per create e rimosse): senza voce resta l'inglese, come per le altre lingue.
  // Il portoghese (card-lore-pt.ts, dal 20/10/2026) segue lo stesso schema: testo ufficiale letto nel gioco, traduzione nostra per create e rimosse.
  const fr = frLore[w.slug];
  const pt = ptLore[w.slug];
  // Il tedesco (card-lore-de.ts, dal 20/10/2026) come il portoghese: testo ufficiale letto nel gioco (dalla sera del 20/10), traduzione nostra per create e rimosse.
  const de = deLore[w.slug];
  // Il russo (card-lore-ru.ts, dal 20/10/2026) come il tedesco: testo ufficiale letto nel gioco (dalla notte del 20/10), traduzione nostra per create e rimosse.
  const ru = ruLore[w.slug];
  // Il cinese semplificato (card-lore-zh-cn.ts, dal 04/11/2026): dall'11/11/2026 testi ufficiali del gioco (Accesso anticipato 0.8.2) per collezione e carte create; "zh-cn" è in officialTextLocales.
  const zh = zhCnLore[w.slug];
  if (abilityEn) card.ability = { en: abilityEn, it: lore?.it ?? abilityEn, es: lore?.es ?? abilityEn, fr: fr?.text ?? abilityEn, pt: pt?.text ?? abilityEn, de: de?.text ?? abilityEn, ru: ru?.text ?? abilityEn, "zh-cn": zh?.text ?? abilityEn };
  if (lore?.origin) card.origin = { ...lore.origin, fr: fr?.origin ?? lore.origin.en, pt: pt?.origin ?? lore.origin.en, de: de?.origin ?? lore.origin.en, ru: ru?.origin ?? lore.origin.en, "zh-cn": zh?.origin ?? lore.origin.en };
  return card;
});

const bySlug = new Map(cards.map((c) => [c.slug, c]));

export function getCard(slug: string): Card | undefined {
  return bySlug.get(slug);
}

const byKey = new Map<string, Card>();
for (const c of cards) if (c.key && !byKey.has(c.key)) byKey.set(c.key, c);

/** Carta dalla chiave del gioco senza variante (C00176_MC), come la scrivono il tracker e i codici del gioco. */
export function getCardByKey(key: string): Card | undefined {
  return byKey.get(key);
}

/** Carte giocabili oggi (attive, non create da altre carte). */
export const activeCards: Card[] = cards.filter((c) => c.status === "active" && c.type !== "token");

/**
 * La carta è nella collezione del gioco e testo e dati sono stati letti lì (`cardsVerified`)? Vero per le carte attive
 * e non create, tranne quelle entrate nel gioco con una patch uscita dopo l'ultima verifica (`since`, `enteredGame`):
 * per quelle il testo è quello delle carte ufficiali, ma nella collezione del gioco nessuno lo ha ancora riletto, e le
 * pagine lo dicono. Quando la verifica si rifà (`cardsVerified.date` dopo la patch) contano anche loro, da sole.
 */
export function checkedInGame(card: Pick<Card, "status" | "type" | "since">): boolean {
  if (card.status !== "active" || card.type === "token") return false;
  return !card.since || patches[card.since].date <= cardsVerified.date;
}

/** Le carte entrate nel gioco dopo l'ultima verifica nella collezione: attive, con testo e dati non ancora letti nel gioco. */
export const newCards: Card[] = activeCards.filter((c) => !checkedInGame(c));

export function statLine(card: Pick<Card, "mana" | "power" | "health" | "type">): string {
  if (card.mana === undefined && card.power === undefined) return "";
  if (card.power === undefined) return card.mana !== undefined ? `${card.mana}` : "";
  return `${card.mana ?? "?"} · ${card.power ?? "?"}/${card.health ?? "?"}`;
}

/** Ultima patch che ha toccato la carta. */
export function lastChange(card: Card): Change | undefined {
  return card.history[card.history.length - 1];
}

const kindOrder: Record<ChangeKind, number> = { buff: 0, nerf: 1, rework: 2, deck: 3 };

export type Moved = { card: Card; change: Change; delta: number };

/** Impatto di una modifica sulle statistiche: +Potenza +Salute −costo. Zero per le modifiche solo di testo o allineamento. */
function deltaOf(ch: Change): number {
  if (!ch.from || !ch.to) return 0;
  const dp = (ch.to.power ?? 0) - (ch.from.power ?? 0);
  const dh = (ch.to.health ?? 0) - (ch.from.health ?? 0);
  const dm = (ch.to.mana ?? 0) - (ch.from.mana ?? 0);
  return dp + dh - dm;
}

/**
 * Ordine per importanza: prima chi cambia statistiche, poi le Leggendarie (guidano i mazzi), poi l'entità
 * della variazione, poi chi cambia costo, poi il tipo di modifica e il nome.
 */
function byImpact(a: Moved, b: Moved): number {
  const stats = (m: Moved) => (m.change.from && m.change.to ? 1 : 0);
  const mana = (m: Moved) => (m.change.from?.mana !== undefined && m.change.to?.mana !== undefined && m.change.from.mana !== m.change.to.mana ? 1 : 0);
  return (
    stats(b) - stats(a) ||
    Number(!!b.card.legendary) - Number(!!a.card.legendary) ||
    Math.abs(b.delta) - Math.abs(a.delta) ||
    mana(b) - mana(a) ||
    kindOrder[a.change.kind] - kindOrder[b.change.kind] ||
    a.card.name.localeCompare(b.card.name)
  );
}

/** Movers: carte con variazioni di statistiche, ordinate per importanza; con `patch`, solo quelle di quella patch. */
export function movers(patch?: PatchId): Moved[] {
  const out: Moved[] = [];
  for (const card of cards) {
    for (const ch of card.history) {
      if (!ch.from || !ch.to) continue;
      if (patch && ch.patch !== patch) continue;
      out.push({ card, change: ch, delta: deltaOf(ch) });
    }
  }
  return out.sort(byImpact);
}

/**
 * Le prime `n` carte cambiate dall'ultima patch, per la home e /tier-list: quelle che cambiano statistiche o, se la patch
 * non ne tocca nessuna (la 0.9), le altre modifiche. Così il riquadro dell'ultima patch non resta vuoto.
 */
export function latestMoves(n: number): Moved[] {
  const stats = movers(latestPatch);
  return (stats.length ? stats : (patchChanges().find((g) => g.patch === latestPatch)?.items ?? [])).slice(0, n);
}

/**
 * Tutte le modifiche raggruppate per patch, dalla più recente (MetaShifting): statistiche, effetti e
 * allineamenti. Così l'ultima patch sta in cima e le modifiche solo di testo non spariscono.
 */
export function patchChanges(): { patch: PatchId; items: Moved[] }[] {
  return [...patchOrder]
    .reverse()
    .map((patch) => {
      const items: Moved[] = [];
      for (const card of cards) for (const ch of card.history) if (ch.patch === patch) items.push({ card, change: ch, delta: deltaOf(ch) });
      return { patch, items: items.sort(byImpact) };
    })
    .filter((group) => group.items.length > 0);
}
