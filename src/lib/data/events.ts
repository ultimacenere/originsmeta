import type { Locale } from "../i18n";
import type { GuideSlug } from "../content/guides";

type L10n = Record<Locale, string>;

export type Event = {
  slug: string;
  official: boolean;
  start: string; // ISO date
  end?: string;
  title: L10n;
  where: L10n;
  format?: L10n;
  prizes?: L10n;
  text: L10n;
  signup?: { label: L10n; url: string };
  /** fonte ufficiale dell'annuncio (post Steam, pagina del festival): resta il tasto "Fonte" della scheda */
  source?: string;
  /** slug della guida dedicata all'evento */
  guide?: GuideSlug;
  /**
   * la nostra news con le regole e il formato dell'evento (`news` = slug) e il testo del link nella scheda di
   * /tournaments, con il nome dell'evento dentro ("Crimson Cup rules"), come l'etichetta di `signup`. Dal 25/09/2026
   * (MQ-06): un link fisso verso l'articolo sulle regole della Crimson Cup, che prima riceveva link quasi solo dal
   * blocco "Altre news", a rotazione.
   */
  rules?: { news: string; label: L10n };
  /** i numeri dell'evento su una pagina del sito (percorso senza lingua) e il testo del link (dal 20/10/2026, Crimson Cup) */
  stats?: { path: string; label: L10n };
  /**
   * la pagina del sito dedicata all'evento (percorso senza lingua) e il testo del tasto della scheda: dal 01/11/2026,
   * Kickstarter della Alpha Edition. La striscia del calendario porta lì invece che alla scheda di /tournaments.
   */
  page?: { path: string; label: L10n };
  /**
   * Una campagna di vendita (dal 01/11/2026, il Kickstarter della Alpha Edition), non un evento da giocare: resta nel
   * calendario e su /tournaments, ma senza nodo Event nei dati strutturati, perché Google esclude le vendite dagli eventi.
   */
  campaign?: true;
  /**
   * Dati strutturati dell'evento (schema.org Event, rilievo GEO-09 dell'Ondata 2, 25/09/2026), usati da
   * src/lib/jsonld/events.ts. Tutto facoltativo:
   * - `name`: il nome nei dati strutturati quando non è il titolo della scheda: il nome ufficiale ("Crimson Cup", "Crimson Cup") o il
   *   nome del gioco davanti, perché l'evento non si confonda con il festival di Valve; senza, vale `title`;
   * - `alternateName`: un altro nome con cui l'evento si cerca;
   * - `startAt`: inizio con orario e fuso (ISO 8601), solo quando la fonte ufficiale lo dà; senza, vale il giorno `start`;
   * - `image`: immagine dell'evento dal materiale ufficiale in public/media (come contenuto), al posto di og.jpg;
   * - `free`: partecipare non costa nulla (isAccessibleForFree, e l'iscrizione diventa un'offerta a prezzo 0);
   * - `festival`: l'evento fa parte dello Steam Next Fest (`steamNextFest` qui sotto), che organizza Valve.
   */
  ld?: { name?: L10n; alternateName?: L10n; startAt?: string; image?: string; free?: boolean; festival?: boolean };
};

const n = (en: string, it: string, es: string, fr: string, pt: string, de: string, ru: string, zh: string): L10n => ({ en, it, es, fr, pt, de, ru, "zh-cn": zh });

/**
 * Lo Steam Next Fest di ottobre 2026: il festival delle demo giocabili di Valve (non di Koin Games), di cui fa parte
 * l'evento `steam-next-fest` qui sotto. Inizio con orario e fuso dal calendario ufficiale di Steam, come lo riporta la
 * guida steam-next-fest-2026 (lunedì 19 ottobre alle 10:00 ora del Pacifico, cioè le 19:00 in Italia); la fine solo
 * come giorno, perché la guida non ne dà l'ora. Nei dati strutturati è il `superEvent`, con Valve come organizzatore.
 */
export const steamNextFest = {
  slug: "steam-next-fest-october-2026",
  name: "Steam Next Fest: October 2026 Edition",
  organizer: { name: "Valve", url: "https://www.valvesoftware.com/" },
  startAt: "2026-10-19T10:00:00-07:00",
  end: "2026-10-26",
  url: "https://store.steampowered.com/sale/nextfest",
} as const;

export const events: Event[] = [
  {
    // 12/12/2026: il Christmas Clash, torneo di Koin Games del 17-20/12 sul loro Tournament Hub (compete.origins-tcg.com), non su
    // OriginsMeta. Date, formato e premi dal post Steam del 07/12/2026 alle 23:19 UTC (gid 1851095567589368); check-in e
    // iscrizioni aperte letti sulla pagina della prima qualificazione il 12/12. Il montepremi completo non è ancora uscito.
    slug: "christmas-clash",
    official: true,
    start: "2026-12-17",
    end: "2026-12-20",
    title: n("Christmas Clash", "Christmas Clash", "Christmas Clash", "Christmas Clash", "Christmas Clash", "Christmas Clash", "Christmas Clash", "Christmas Clash"),
    where: n(
      "Online, in game; sign-ups and brackets on Koin Games' Tournament Hub",
      "Online, in gioco; iscrizioni e tabelloni sul Tournament Hub di Koin Games",
      "Online, en el juego; inscripciones y cuadros en el Tournament Hub de Koin Games",
      "En ligne, dans le jeu ; inscriptions et tableaux sur le Tournament Hub de Koin Games",
      "Online, no jogo; inscrições e chaves no Tournament Hub da Koin Games",
      "Online, im Spiel; Anmeldung und Brackets im Tournament Hub von Koin Games",
      "Онлайн, в игре; регистрация и сетки на Tournament Hub от Koin Games",
      "线上，游戏内进行；报名和对阵表在 Koin Games 的 Tournament Hub 上",
    ),
    format: n(
      "Three open qualifiers with no player cap, and you can enter all of them: Thursday 17 December at 17:00 UTC, Friday 18 December at 01:00 and 11:00 UTC. Up to 7 matches, out after 3 losses; 128 players go through in total. Saturday 19 and Sunday 20 December from 15:00 UTC: 7-round Swiss and Top 8. Best-of-3 Conquest with two decks that share no cards, no bans: you have to win with both.",
      "Tre qualificazioni aperte senza limite di posti, e si possono giocare tutte: giovedì 17 dicembre alle 18:00 italiane, venerdì 18 dicembre alle 02:00 e alle 12:00. Fino a 7 partite, fuori dopo 3 sconfitte; passano in tutto 128 giocatori. Sabato 19 e domenica 20 dicembre dalle 16:00: svizzera da 7 turni e Top 8. Conquest al meglio di tre con due mazzi senza carte in comune, senza ban: bisogna vincere con tutti e due.",
      "Tres clasificatorias abiertas sin límite de plazas, y puedes jugarlas todas: jueves 17 de diciembre a las 17:00 UTC, viernes 18 de diciembre a la 01:00 y a las 11:00 UTC. Hasta 7 partidas, fuera tras 3 derrotas; pasan 128 jugadores en total. Sábado 19 y domingo 20 de diciembre desde las 15:00 UTC: suizo de 7 rondas y Top 8. Conquest al mejor de tres con dos mazos sin cartas en común, sin bans: hay que ganar con los dos.",
      "Trois qualifications ouvertes sans limite de places, et on peut toutes les jouer : jeudi 17 décembre à 18 h (heure de Paris), vendredi 18 décembre à 2 h et à 12 h. Jusqu'à 7 matchs, éliminé après 3 défaites ; 128 joueurs passent au total. Samedi 19 et dimanche 20 décembre à partir de 16 h : rondes suisses en 7 tours et Top 8. Conquest en deux manches gagnantes avec deux decks sans aucune carte en commun, sans ban : il faut gagner avec les deux.",
      "Três classificatórias abertas sem limite de vagas, e dá para jogar todas: quinta-feira, 17 de dezembro, às 17:00 UTC; sexta-feira, 18 de dezembro, à 01:00 e às 11:00 UTC. Até 7 partidas, fora após 3 derrotas; passam 128 jogadores no total. Sábado, 19, e domingo, 20 de dezembro, a partir das 15:00 UTC: suíço de 7 rodadas e Top 8. Conquest em melhor de três com dois decks sem nenhuma carta em comum, sem bans: é preciso vencer com os dois.",
      "Drei offene Qualifier ohne Teilnehmerlimit, und du kannst alle spielen: Donnerstag, 17. Dezember, 18:00 Uhr MEZ, Freitag, 18. Dezember, 02:00 und 12:00 Uhr MEZ. Bis zu 7 Matches, nach 3 Niederlagen ist Schluss; insgesamt kommen 128 Spieler weiter. Samstag, 19., und Sonntag, 20. Dezember, ab 16:00 Uhr MEZ: Schweizer System mit 7 Runden und Top 8. Conquest im Best-of-3 mit zwei Decks ohne gemeinsame Karten, ohne Bans: Du musst mit beiden gewinnen.",
      "Три открытые квалификации без ограничения мест, играть можно во всех: четверг, 17 декабря, 17:00 UTC; пятница, 18 декабря, 01:00 и 11:00 UTC. До 7 матчей, вылет после 3 поражений; всего проходят 128 игроков. Суббота, 19 декабря, и воскресенье, 20 декабря, с 15:00 UTC: швейцарка из 7 туров и Top 8. Conquest до двух побед с двумя колодами без общих карт и без банов: выиграть нужно обеими.",
      "三场公开资格赛，不限人数，可全部参加：12月17日周四 UTC 17:00，12月18日周五 UTC 01:00 和 11:00。最多 7 场对局，输 3 场即淘汰；共 128 人晋级。12月19日周六和 20日周日 UTC 15:00 起：7 轮瑞士轮加八强。Conquest 赛制，三局两胜，两套卡组不能有任何相同卡牌，没有禁用环节：必须用两套卡组各赢一局。",
    ),
    prizes: n(
      "From the Top 128: Spellbook as the tournament promo card, card backs in several tiers and packs. Koin Games has not published the full breakdown yet.",
      "Dalla Top 128: Spellbook come carta promo del torneo, dorsi di vari livelli e pacchetti. Koin Games non ha ancora pubblicato la ripartizione completa.",
      "Desde el Top 128: Spellbook como carta promo del torneo, dorsos de varios niveles y sobres. Koin Games aún no ha publicado el reparto completo.",
      "À partir du Top 128 : Spellbook en carte promo du tournoi, des dos de cartes de plusieurs niveaux et des boosters. Koin Games n'a pas encore publié la répartition complète.",
      "A partir do Top 128: Spellbook como carta promo do torneio, versos de carta de vários níveis e pacotes. A Koin Games ainda não publicou a divisão completa.",
      "Ab den Top 128: Spellbook als Promokarte des Turniers, Kartenrücken in mehreren Stufen und Packs. Die vollständige Aufteilung hat Koin Games noch nicht veröffentlicht.",
      "Начиная с Top 128: Spellbook как промокарта турнира, рубашки карт нескольких уровней и паки. Полное распределение призов Koin Games ещё не опубликовала.",
      "前 128 名起：赛事促销卡 Spellbook、多个等级的卡背和卡包。Koin Games 尚未公布完整的奖励分配。",
    ),
    text: n(
      "Koin Games' Christmas tournament for Origins TCG, played on its new Tournament Hub: sign in with Steam, register and submit your two decks. Check-in opens two hours before the first qualifier. It will be played on the patch planned for 16 December, and every card in the game is allowed, new ones included.",
      "Il torneo di Natale di Origins TCG organizzato da Koin Games, sul suo nuovo Tournament Hub: si entra con Steam, ci si iscrive e si consegnano i due mazzi. Il check-in apre due ore prima della prima qualificazione. Si gioca con la patch prevista per il 16 dicembre e valgono tutte le carte del gioco, comprese le nuove.",
      "El torneo navideño de Origins TCG de Koin Games, en su nuevo Tournament Hub: entras con Steam, te inscribes y entregas tus dos mazos. El check-in abre dos horas antes de la primera clasificatoria. Se juega con el parche previsto para el 16 de diciembre y valen todas las cartas del juego, incluidas las nuevas.",
      "Le tournoi de Noël d'Origins TCG organisé par Koin Games, sur son nouveau Tournament Hub : on se connecte avec Steam, on s'inscrit et on dépose ses deux decks. Le check-in ouvre deux heures avant la première qualification. Il se joue sur le patch prévu pour le 16 décembre, et toutes les cartes du jeu sont autorisées, nouvelles comprises.",
      "O torneio de Natal de Origins TCG da Koin Games, no seu novo Tournament Hub: entre com o Steam, inscreva-se e envie seus dois decks. O check-in abre duas horas antes da primeira classificatória. Será jogado no patch previsto para 16 de dezembro, e valem todas as cartas do jogo, inclusive as novas.",
      "Das Weihnachtsturnier von Koin Games für Origins TCG, im neuen Tournament Hub: mit Steam anmelden, registrieren und deine zwei Decks einreichen. Der Check-in öffnet zwei Stunden vor dem ersten Qualifier. Gespielt wird auf dem für den 16. Dezember geplanten Patch, und alle Karten im Spiel sind erlaubt, auch die neuen.",
      "Рождественский турнир Koin Games по Origins TCG, на новом Tournament Hub: войдите через Steam, зарегистрируйтесь и сдайте две колоды. Check-in открывается за два часа до первой квалификации. Играть будут на патче, запланированном на 16 декабря; разрешены все карты игры, включая новые.",
      "Koin Games 举办的 Origins TCG 圣诞锦标赛，在其全新的 Tournament Hub 上进行：用 Steam 登录、报名并提交两套卡组。首场资格赛开始前两小时开放签到。比赛使用计划于 12月16日上线的补丁，游戏中的所有卡牌均可使用，包括新卡。",
    ),
    rules: { news: "patch-notes-1216-phantom-cinderella", label: n("Patch for the Christmas Clash", "La patch del Christmas Clash", "El parche del Christmas Clash", "Le patch du Christmas Clash", "O patch do Christmas Clash", "Der Patch zum Christmas Clash", "Патч для Christmas Clash", "Christmas Clash 使用的补丁") },
    signup: { label: n("Christmas Clash sign-up", "Iscriviti al Christmas Clash", "Inscríbete en el Christmas Clash", "S'inscrire au Christmas Clash", "Inscreva-se no Christmas Clash", "Zum Christmas Clash anmelden", "Записаться на Christmas Clash", "报名 Christmas Clash"), url: "https://compete.origins-tcg.com/" },
    source: "https://store.steampowered.com/news/app/4429430/view/1851095567589368",
    // Inizio della prima qualificazione come nel post Steam: 12 PM ET (ora solare, -05:00) = 17:00 UTC.
    ld: {
      name: n("Christmas Clash 2026", "Christmas Clash 2026", "Christmas Clash 2026", "Christmas Clash 2026", "Christmas Clash 2026", "Christmas Clash 2026", "Christmas Clash 2026", "Christmas Clash 2026"),
      alternateName: n("Origins TCG Christmas Clash", "Christmas Clash di Origins TCG", "Christmas Clash de Origins TCG", "Christmas Clash d'Origins TCG", "Christmas Clash de Origins TCG", "Christmas Clash von Origins TCG", "Christmas Clash по Origins TCG", "Origins TCG Christmas Clash"),
      startAt: "2026-12-17T12:00:00-05:00",
    },
  },
  {
    // 01/11/2026: finita la Crimson Cup il calendario era vuoto e la striscia spariva (EventTicker non disegna niente senza
    // eventi futuri). Date dalle fonti già usate da src/lib/kickstarter.ts: apertura il 27/10/2026 (post Steam di Koin),
    // chiusura mercoledì 2 dicembre 2026 alle 09:01 CET (pagina della campagna). Niente tasto con il link referral: la
    // scheda porta alla landing /kickstarter, che lo dichiara accanto al tasto; la fonte è la campagna senza codice.
    slug: "alpha-edition-kickstarter",
    official: true,
    start: "2026-10-27",
    end: "2026-12-02",
    title: n(
      "Origins TCG Alpha Edition on Kickstarter",
      "La Alpha Edition di Origins TCG su Kickstarter",
      "La Alpha Edition de Origins TCG en Kickstarter",
      "L'Alpha Edition d'Origins TCG sur Kickstarter",
      "A Alpha Edition de Origins TCG no Kickstarter",
      "Die Alpha Edition von Origins TCG auf Kickstarter",
      "Alpha Edition Origins TCG на Kickstarter", "Origins TCG Alpha Edition 登陆 Kickstarter",
    ),
    where: n("Kickstarter", "Kickstarter", "Kickstarter", "Kickstarter", "Kickstarter", "Kickstarter", "Kickstarter", "Kickstarter"),
    text: n(
      "Koin Games' campaign for the Alpha Edition of Myths and Legends, the first set of Origins TCG: the first collectible edition, sold only on this Kickstarter, with the Alpha tag on every card. Packs, boxes and cards are Steam inventory items. It opened on 27 October 2026 and, according to the campaign page, closes on Wednesday 2 December 2026 at 09:01 CET. Kickstarter is all or nothing: you are charged when the campaign ends, and only if it reaches its goal. Gameplay cards stay free for everyone: the Alpha Edition is about collecting.",
      "La campagna di Koin Games per la Alpha Edition di Myths and Legends, il primo set di Origins TCG: la prima edizione da collezione, venduta solo con questo Kickstarter, con l'Alpha tag su ogni carta. Pacchetti, box e carte sono oggetti dell'inventario di Steam. È aperta dal 27 ottobre 2026 e, secondo la pagina della campagna, chiude mercoledì 2 dicembre 2026 alle 09:01 ora italiana. Kickstarter è tutto o niente: l'addebito arriva alla chiusura della campagna, e solo se raggiunge l'obiettivo. Le carte per giocare restano gratis per tutti: la Alpha Edition è collezionismo.",
      "La campaña de Koin Games para la Alpha Edition de Myths and Legends, el primer set de Origins TCG: la primera edición de colección, que solo se vende en este Kickstarter, con el Alpha tag en cada carta. Los sobres, las cajas y las cartas son objetos del inventario de Steam. Está abierta desde el 27 de octubre de 2026 y, según la página de la campaña, cierra el miércoles 2 de diciembre de 2026 a las 09:01 CET. Kickstarter es todo o nada: el cargo se hace al cerrar la campaña, y solo si alcanza su objetivo. Las cartas para jugar siguen siendo gratis para todos: la Alpha Edition es coleccionismo.",
      "La campagne de Koin Games pour l'Alpha Edition de Myths and Legends, le premier set d'Origins TCG : la première édition de collection, vendue uniquement sur ce Kickstarter, avec l'Alpha tag sur chaque carte. Boosters, boîtes et cartes sont des objets de l'inventaire Steam. Elle est ouverte depuis le 27 octobre 2026 et, d'après la page de la campagne, se termine le mercredi 2 décembre 2026 à 9 h 01 (heure de Paris). Kickstarter fonctionne en tout ou rien : le débit a lieu à la fin de la campagne, et seulement si elle atteint son objectif. Les cartes de jeu restent gratuites pour tous : l'Alpha Edition concerne la collection.",
      "A campanha da Koin Games para a Alpha Edition de Myths and Legends, o primeiro set de Origins TCG: a primeira edição de colecionador, vendida só neste Kickstarter, com a marca Alpha em toda carta. Pacotes, caixas e cartas são itens do inventário do Steam. Está aberta desde 27 de outubro de 2026 e, segundo a página da campanha, termina na quarta-feira, 2 de dezembro de 2026, às 09:01 CET (05:01 em Brasília). O Kickstarter é tudo ou nada: a cobrança acontece quando a campanha termina, e só se ela atingir a meta. As cartas de jogo continuam grátis para todos: a Alpha Edition é sobre colecionar.",
      "Die Kampagne von Koin Games für die Alpha Edition von Myths and Legends, dem ersten Set von Origins TCG: die erste Sammleredition, nur über diesen Kickstarter verkauft, mit dem Alpha-Tag auf jeder Karte. Packs, Displays und Karten sind Gegenstände im Steam-Inventar. Sie läuft seit dem 27. Oktober 2026 und endet laut Kampagnenseite am Mittwoch, 2. Dezember 2026, um 09:01 Uhr MEZ. Kickstarter funktioniert nach dem Alles-oder-nichts-Prinzip: Abgebucht wird am Ende der Kampagne, und nur, wenn sie ihr Ziel erreicht. Die Spielkarten bleiben für alle kostenlos: Bei der Alpha Edition geht es ums Sammeln.",
      "Кампания Koin Games по Alpha Edition сета Myths and Legends, первого сета Origins TCG: первое коллекционное издание, которое продаётся только в этой кампании на Kickstarter, с меткой Alpha на каждой карте. Бустеры, бустер-боксы и карты — это предметы инвентаря Steam. Кампания открыта с 27 октября 2026 года и, по данным её страницы, закрывается в среду, 2 декабря 2026 года, в 09:01 CET (11:01 по Москве). Kickstarter работает по принципу «всё или ничего»: деньги списываются после окончания кампании и только если она достигла цели. Игровые карты остаются бесплатными для всех: Alpha Edition — про коллекционирование.", "Koin Games 为 Origins TCG 首个系列 Myths and Legends 的 Alpha Edition 发起的众筹：第一个收藏版，只在这次 Kickstarter 上发售，每张卡都带有 Alpha 标记。卡包、卡盒和卡牌都是 Steam 库存物品。众筹于 2026年10月27日开始，根据众筹页面，将于 2026年12月2日（周三）09:01 CET 结束。Kickstarter 采用全有或全无模式：众筹结束时才扣款，而且只有达到目标才会扣款。用于对战的卡牌对所有人保持免费：Alpha Edition 只关乎收藏。",
    ),
    page: {
      path: "/kickstarter",
      label: n("Discover the Alpha Edition", "Scopri la Alpha Edition", "Descubre la Alpha Edition", "Découvrir l'Alpha Edition", "Conheça a Alpha Edition", "Alpha Edition entdecken", "Узнать об Alpha Edition", "了解 Alpha Edition"),
    },
    // KICKSTARTER_PROJECT_URL di src/lib/kickstarter.ts (qui scritto per intero: events.ts non ha import a runtime, i test
    // lo caricano con Node); kickstarter.test.ts controlla che coincidano.
    source: "https://www.kickstarter.com/projects/koingames/origins-trading-card-game-alpha-edition",
    campaign: true,
  },
  {
    // 19/11/2026: la Harvest Bowl, torneo di Koin Games del 28-29/11 ospitato sulla piattaforma tornei del sito (post Steam
    // del 13/11/2026 alle 20:57 UTC). La scheda e la striscia del calendario portano alla pagina dell'evento
    // (/events/harvest-bowl, src/lib/harvestBowl.ts), dove ci sono le qualificazioni, gli orari e la bacheca degli annunci.
    slug: "harvest-bowl",
    official: true,
    start: "2026-11-28",
    end: "2026-11-29",
    title: n("Harvest Bowl", "Harvest Bowl", "Harvest Bowl", "Harvest Bowl", "Harvest Bowl", "Harvest Bowl", "Harvest Bowl", "Harvest Bowl"),
    where: n(
      "Online, in game; sign-ups, brackets and matches on OriginsMeta",
      "Online, in gioco; iscrizioni, tabelloni e partite su OriginsMeta",
      "Online, en el juego; inscripciones, cuadros y partidas en OriginsMeta",
      "En ligne, dans le jeu ; inscriptions, tableaux et matchs sur OriginsMeta",
      "Online, no jogo; inscrições, chaves e partidas no OriginsMeta",
      "Online, im Spiel; Anmeldung, Brackets und Matches auf OriginsMeta",
      "Онлайн, в игре; регистрация, сетки и матчи на OriginsMeta",
      "线上，游戏内进行；报名、对阵表和对局在 OriginsMeta 上",
    ),
    format: n(
      "Saturday 28 November: two double-elimination qualifiers of 512 players, at 15:00 and 21:00 UTC; 64 from each go to Sunday. Sunday 29 November at 15:00 UTC: 128-player seeded Swiss with a Top 8. Best-of-3, one deck plus a 3-card sideboard, open decklists.",
      "Sabato 28 novembre: due qualificazioni a doppia eliminazione da 512 giocatori, alle 16:00 e alle 22:00 italiane; da ognuna 64 passano a domenica. Domenica 29 novembre alle 16:00: svizzera da 128 con teste di serie e Top 8. Al meglio di tre, un mazzo più una riserva di 3 carte, liste pubbliche.",
      "Sábado 28 de noviembre: dos clasificatorias de doble eliminación de 512 jugadores, a las 15:00 y a las 21:00 UTC; de cada una pasan 64 al domingo. Domingo 29 de noviembre a las 15:00 UTC: suizo de 128 con cabezas de serie y Top 8. Al mejor de tres, un mazo más un banquillo de 3 cartas, listas públicas.",
      "Samedi 28 novembre : deux qualifications en double élimination de 512 joueurs, à 16 h et 22 h (heure de Paris) ; 64 de chacune passent au dimanche. Dimanche 29 novembre à 16 h : rondes suisses à 128 avec têtes de série et Top 8. Deux manches gagnantes, un deck plus une réserve de 3 cartes, listes publiques.",
      "Sábado, 28 de novembro: duas classificatórias em eliminação dupla com 512 jogadores, às 15:00 e às 21:00 UTC; 64 de cada uma vão para o domingo. Domingo, 29 de novembro, às 15:00 UTC: suíço de 128 com cabeças de chave e Top 8. Melhor de três, um deck mais um sideboard de 3 cartas, listas abertas.",
      "Samstag, 28. November: zwei Double-Elimination-Qualifier mit je 512 Spielern, um 16:00 und 22:00 Uhr MEZ; aus jedem kommen 64 in den Sonntag. Sonntag, 29. November, 16:00 Uhr MEZ: gesetztes Schweizer System mit 128 Spielern und Top 8. Best-of-3, ein Deck plus 3-Karten-Sideboard, offene Decklisten.",
      "Суббота, 28 ноября: две квалификации на выбывание после двух поражений по 512 игроков, в 15:00 и 21:00 UTC; из каждой 64 проходят в воскресенье. Воскресенье, 29 ноября, 15:00 UTC: швейцарка на 128 игроков с посевом и Top 8. Матчи до двух побед, одна колода плюс сайдборд из 3 карт, открытые списки.",
      "11月28日周六：两场各 512 人的双败淘汰资格赛，分别在 UTC 15:00 和 21:00 开始；每场前 64 名进入周日。11月29日周日 UTC 15:00：128 人有种子排位的瑞士轮加八强。三局两胜，一套卡组加 3 张备牌，卡组公开。",
    ),
    prizes: n(
      "Top 32: the next set of Tournament Promo cards; everyone who reaches Day 2 gets a prize too.",
      "Top 32: il prossimo set di carte Tournament Promo; anche chi arriva al secondo giorno riceve un premio.",
      "Top 32: el próximo set de cartas Tournament Promo; quien llegue al segundo día también recibe un premio.",
      "Top 32 : la prochaine série de cartes Tournament Promo ; tous ceux qui atteignent le deuxième jour reçoivent aussi une récompense.",
      "Top 32: o próximo conjunto de cartas Tournament Promo; quem chegar ao segundo dia também ganha um prêmio.",
      "Top 32: das nächste Set Tournament-Promo-Karten; alle, die Tag 2 erreichen, bekommen ebenfalls einen Preis.",
      "Top 32: следующий набор карт Tournament Promo; все, кто дойдёт до второго дня, тоже получат приз.",
      "前 32 名：下一套 Tournament Promo 卡牌；所有进入第二天的玩家也有奖励。",
    ),
    text: n(
      "Koin Games' Origins TCG tournament for Early Access, played entirely on OriginsMeta: sign up for one of the two qualifiers, submit your deck and check in on Saturday. Schedule in your time zone, rules and announcements from the organizers are on the event page.",
      "Il torneo di Origins TCG di Koin Games per l'Accesso anticipato, giocato tutto su OriginsMeta: ci si iscrive a una delle due qualificazioni, si consegna il mazzo e sabato si fa il check-in. Orari nel tuo fuso, regole e annunci degli organizzatori sono sulla pagina dell'evento.",
      "El torneo de Origins TCG de Koin Games para el Acceso anticipado, jugado por completo en OriginsMeta: te inscribes en una de las dos clasificatorias, entregas tu mazo y el sábado haces el check-in. Horarios en tu zona, reglas y anuncios de los organizadores están en la página del evento.",
      "Le tournoi Origins TCG de Koin Games pour l'Accès anticipé, joué entièrement sur OriginsMeta : on s'inscrit à l'une des deux qualifications, on dépose son deck et on fait le check-in le samedi. Horaires dans votre fuseau, règles et annonces des organisateurs sont sur la page de l'événement.",
      "O torneio de Origins TCG da Koin Games para o Acesso Antecipado, jogado todo no OriginsMeta: você se inscreve em uma das duas classificatórias, envia o deck e faz o check-in no sábado. Horários no seu fuso, regras e anúncios dos organizadores estão na página do evento.",
      "Das Origins-TCG-Turnier von Koin Games für den Early Access, komplett auf OriginsMeta gespielt: Du meldest dich für einen der beiden Qualifier an, reichst dein Deck ein und checkst am Samstag ein. Zeiten in deiner Zeitzone, Regeln und Ankündigungen der Organisatoren stehen auf der Eventseite.",
      "Турнир Koin Games по Origins TCG в раннем доступе, полностью на OriginsMeta: запишитесь на одну из двух квалификаций, сдайте колоду и в субботу пройдите check-in. Время в вашем часовом поясе, правила и объявления организаторов — на странице события.",
      "Koin Games 为抢先体验举办的 Origins TCG 锦标赛，全程在 OriginsMeta 上进行：报名两场资格赛之一，提交卡组，周六签到。按你的时区显示的赛程、规则和主办方公告都在活动页面上。",
    ),
    page: {
      path: "/events/harvest-bowl",
      label: n("Schedule, rules and sign-up", "Orari, regole e iscrizione", "Horarios, reglas e inscripción", "Horaires, règles et inscription", "Horários, regras e inscrição", "Zeitplan, Regeln und Anmeldung", "Расписание, правила и регистрация", "赛程、规则与报名"),
    },
    source: "https://store.steampowered.com/news/app/4429430/view/1849192144189171",
    // Inizio della Qualificazione 1 come nel post Steam: 10:00 ET (ora solare della costa est, -05:00) = 15:00 UTC; iscrizione gratuita.
    ld: {
      name: n("Harvest Bowl 2026", "Harvest Bowl 2026", "Harvest Bowl 2026", "Harvest Bowl 2026", "Harvest Bowl 2026", "Harvest Bowl 2026", "Harvest Bowl 2026", "Harvest Bowl 2026"),
      alternateName: n("Origins TCG Harvest Bowl", "Harvest Bowl di Origins TCG", "Harvest Bowl de Origins TCG", "Harvest Bowl d'Origins TCG", "Harvest Bowl de Origins TCG", "Harvest Bowl von Origins TCG", "Harvest Bowl по Origins TCG", "Origins TCG Harvest Bowl"),
      startAt: "2026-11-28T10:00:00-05:00",
      free: true,
    },
  },
  {
    slug: "next-fest-tournament",
    official: true,
    guide: "steam-next-fest-2026",
    // testo del link dalla mappa delle query (C12): "Crimson Cup rules" / "regole della Crimson Cup" / "reglas de la Crimson Cup"
    rules: { news: "crimson-cup-format-check-in", label: n("Crimson Cup rules", "Regole della Crimson Cup", "Reglas de la Crimson Cup", "Règles de la Crimson Cup", "Regras da Crimson Cup", "Regeln des Crimson Cup", "Правила Crimson Cup", "Crimson Cup 规则") },
    // i numeri ufficiali di Koin qualificazione per qualificazione (20/10/2026), pagina /analytics/crimson-cup
    stats: { path: "/analytics/crimson-cup", label: n("Crimson Cup numbers", "Numeri della Crimson Cup", "Números de la Crimson Cup", "Chiffres de la Crimson Cup", "Números da Crimson Cup", "Zahlen zum Crimson Cup", "Цифры Crimson Cup", "Crimson Cup 数据") },
    start: "2026-10-19",
    end: "2026-10-25",
    // Titolo visibile invariato (striscia del calendario e schede): il nome ufficiale "Crimson Cup" sta in `ld.name`, nei
    // dati strutturati. Metterlo in testa anche qui è un cambio editoriale da far decidere a Pierluigi (Ondata 2, GEO-09).
    title: n("Steam Next Fest Tournament (Crimson Cup)", "Torneo dello Steam Next Fest (Crimson Cup)", "Torneo del Steam Next Fest (Crimson Cup)", "Tournoi du Steam Next Fest (Crimson Cup)", "Torneio do Steam Next Fest (Crimson Cup)", "Turnier zum Steam Next Fest (Crimson Cup)", "Турнир Steam Next Fest (Crimson Cup)", "Steam Next Fest 锦标赛（Crimson Cup）"),
    where: n("Online, in game; sign-ups on the official Discord", "Online, in gioco; iscrizioni sul Discord ufficiale", "Online, en el juego; inscripciones en el Discord oficial", "En ligne, en jeu ; inscriptions sur le Discord officiel", "On-line, no jogo; inscrições no Discord oficial", "Online, im Spiel; Anmeldung im offiziellen Discord", "Онлайн, в игре; регистрация в официальном Discord", "线上，游戏内进行；在官方 Discord 报名"),
    // formato completato con l'annuncio sul Discord ufficiale del 24/09/2026 (news `crimson-cup-format-check-in`) e con il
    // post Steam del 05/10/2026 (news `crimson-cup-prizepool-qualifiers`: cinque qualificazioni, montepremi, sette luoghi
    // esclusi); orari e fusi come li scrive la grafica ufficiale del calendario allegata a quel post
    // (media/news-crimson-cup-prizepool.webp), senza conversioni nostre
    format: n(
      "Five qualifiers of 512 spots each, open to everyone, 32 advancing from each: AMER on 19 October at 7pm EST, EMEA on the 20th at 7pm CEST, AMER on the 21st at 9pm EST, APAC on the 22nd at 7pm SGT and EMEA on the 22nd at 7pm CEST, plus 96 wild cards. Playoffs on the 24th at 10am EST (4pm CEST) with 256 spots, four of whom reach the finals on the 25th at 10am EST. Three-deck Conquest with at least 8 unique cards between each pair of decks, decklists hidden until the top 4 (in the ban you only see the Legendary). Best-of-3 matches, best-of-5 grand final: no ban there, you have to win with all three decks. Seven locations are out of the tournament pool: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum and Nostradamus' Call. You may enter more than one qualifier.",
      "Cinque qualificazioni da 512 posti ciascuna, aperte a tutti, con 32 che passano da ognuna: AMER il 19 ottobre alle 19 EST, EMEA il 20 alle 19 CEST, AMER il 21 alle 21 EST, APAC il 22 alle 19 SGT ed EMEA il 22 alle 19 CEST, più 96 wild card. Playoff il 24 alle 10 EST (16 CEST) con 256 posti, quattro dei quali arrivano alle finali del 25 alle 10 EST. Conquest a tre mazzi con almeno 8 carte uniche fra ogni coppia, liste segrete fino alla top 4 (nel ban si vede solo la Leggendaria). Partite al meglio delle tre, gran finale al meglio delle cinque: lì niente ban, si vince con tutti e tre i mazzi. Sette luoghi sono fuori dal pool del torneo: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum e Nostradamus' Call. Ci si può iscrivere a più di una qualificazione.",
      "Cinco clasificatorios de 512 plazas cada uno, abiertos a todos, con 32 que pasan de cada uno: AMER el 19 de octubre a las 19:00 EST, EMEA el 20 a las 19:00 CEST, AMER el 21 a las 21:00 EST, APAC el 22 a las 19:00 SGT y EMEA el 22 a las 19:00 CEST, más 96 wild cards. Playoffs el 24 a las 10:00 EST (16:00 CEST) con 256 plazas; cuatro de sus jugadores llegan a las finales del 25, a las 10:00 EST. Conquest con tres mazos y al menos 8 cartas únicas entre cada par de mazos, listas ocultas hasta el top 4 (en el ban solo ves la Legendaria). Enfrentamientos al mejor de tres, gran final al mejor de cinco: ahí no hay ban, tienes que ganar con los tres mazos. Siete ubicaciones quedan fuera del pool del torneo: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum y Nostradamus' Call. Puedes inscribirte en más de un clasificatorio.",
      "Cinq qualifications de 512 places chacune, ouvertes à tous, avec 32 qualifiés dans chacune : AMER le 19 octobre à 19:00 EST, EMEA le 20 à 19:00 CEST, AMER le 21 à 21:00 EST, APAC le 22 à 19:00 SGT et EMEA le 22 à 19:00 CEST, plus 96 wild cards. Playoffs le 24 à 10:00 EST (16:00 CEST) avec 256 places, dont quatre joueurs atteignent les finales du 25 à 10:00 EST. Conquest à trois decks avec au moins 8 cartes uniques entre chaque paire de decks, listes cachées jusqu'au top 4 (lors du ban, vous ne voyez que la Légendaire). Matchs au meilleur des trois manches, grande finale au meilleur des cinq : pas de ban, il faut gagner avec les trois decks. Sept lieux sont hors du pool du tournoi : Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum et Nostradamus' Call. Vous pouvez vous inscrire à plus d'une qualification.",
      "Cinco classificatórias de 512 vagas cada, abertas a todos, com 32 classificados em cada uma: AMER em 19 de outubro às 19:00 EST, EMEA no dia 20 às 19:00 CEST, AMER no dia 21 às 21:00 EST, APAC no dia 22 às 19:00 SGT e EMEA no dia 22 às 19:00 CEST, mais 96 wild cards. Playoffs no dia 24 às 10:00 EST (16:00 CEST) com 256 vagas, das quais quatro chegam às finais do dia 25 às 10:00 EST. Conquest com três decks e pelo menos 8 cartas únicas entre cada par de decks, listas ocultas até o top 4 (no ban você só vê a Lendária). Partidas em melhor de três, grande final em melhor de cinco: ali não há ban, é preciso vencer com os três decks. Sete locais estão fora do pool do torneio: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum e Nostradamus' Call. Você pode se inscrever em mais de uma classificatória.",
      "Fünf Qualifikationen mit je 512 Plätzen, offen für alle, aus jeder kommen 32 weiter: AMER am 19. Oktober um 19:00 EST, EMEA am 20. um 19:00 CEST, AMER am 21. um 21:00 EST, APAC am 22. um 19:00 SGT und EMEA am 22. um 19:00 CEST, dazu 96 Wildcards. Playoffs am 24. um 10:00 EST (16:00 CEST) mit 256 Plätzen; vier Spieler davon erreichen die Finals am 25. um 10:00 EST. Conquest mit drei Decks und mindestens 8 einzigartigen Karten Unterschied zwischen je zwei Decks, Decklists verdeckt bis zu den Top 4 (beim Ban siehst du nur die Legendäre). Matches im Best-of-Three, großes Finale im Best-of-Five: Dort gibt es keinen Ban, du musst mit allen drei Decks gewinnen. Sieben Orte sind nicht im Pool des Turniers: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum und Nostradamus' Call. Du kannst dich für mehr als eine Qualifikation anmelden.",
      "Пять квалификаций по 512 мест каждая, открытых для всех, из каждой проходят 32 игрока: AMER 19 октября в 19:00 EST, EMEA 20-го в 19:00 CEST, AMER 21-го в 21:00 EST, APAC 22-го в 19:00 SGT и EMEA 22-го в 19:00 CEST, плюс 96 вайлд-кардов. Плей-офф 24-го в 10:00 EST (16:00 CEST) на 256 мест, четверо из этих игроков выходят в финалы 25-го в 10:00 EST. Conquest на три колоды, не меньше 8 уникальных карт разницы между каждой парой колод, списки скрыты до топ-4 (при бане видна только Легендарная). Матчи best-of-three, гранд-финал best-of-five: там бана нет, нужно выиграть всеми тремя колодами. Семь локаций исключены из пула турнира: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum и Nostradamus' Call. Записаться можно больше чем на одну квалификацию.", "五场预选赛，每场 512 个名额，对所有人开放，每场晋级 32 人：AMER 10月19日 7pm EST，EMEA 20日 7pm CEST，AMER 21日 9pm EST，APAC 22日 7pm SGT，EMEA 22日 7pm CEST，另有 96 个外卡名额。季后赛于 24日 10am EST（4pm CEST）进行，共 256 个名额，其中四人进入 25日 10am EST 的决赛。三卡组 Conquest 赛制，每两套卡组之间至少有 8 张不同的卡牌，卡表在四强之前保密（禁用阶段只能看到传说卡）。比赛为三局两胜，总决赛五局三胜：总决赛不禁用，必须用三套卡组都赢一次。七个地点不在锦标赛地点池中：Junkyard、Cloning Lab、Reflecting Pool、Amplifying Amphitheatre、Giant's Beacon、The Colosseum 和 Nostradamus' Call。可以报名不止一场预选赛。",
    ),
    prizes: n(
      "Prizes worth $10,000, split between cash, collectibles and exclusive promo cards (breakdown of 5 October): the winner gets a 1/1 Dracula promo card, two booster box cases and $1,500; 2nd a 1/8 Dracula promo card, one case and $750; 3rd and 4th a 1/8 promo card, two booster boxes and $350; the top 8 a booster box, a 1/8 promo card and $125; the top 16 a booster box and a Finalist Plus card; the top 32 ten packs and a Finalist card; then 8, 4 and 2 packs down to the top 256.",
      "Premi per un valore complessivo di 10.000 $, divisi fra denaro, collezionabili e carte promo esclusive (ripartizione del 5 ottobre): chi vince prende una carta promo Dracula 1/1, due case di booster box e 1.500 $; il 2° una carta promo Dracula 1/8, un case e 750 $; 3° e 4° una promo 1/8, due booster box e 350 $; la top 8 un booster box, una promo 1/8 e 125 $; la top 16 un booster box e una carta Finalist Plus; la top 32 dieci pacchetti e una carta Finalist; poi 8, 4 e 2 pacchetti fino alla top 256.",
      "Premios por un valor de 10.000 dólares, repartidos entre dinero, coleccionables y cartas promo exclusivas (reparto del 5 de octubre): el ganador se lleva una carta promo Dracula 1/1, dos cases de cajas de sobres y 1.500 dólares; el 2.º, una carta promo Dracula 1/8, un case y 750 dólares; 3.º y 4.º, una promo 1/8, dos cajas de sobres y 350 dólares; el top 8, una caja de sobres, una promo 1/8 y 125 dólares; el top 16, una caja de sobres y una carta Finalist Plus; el top 32, diez sobres y una carta Finalist; después 8, 4 y 2 sobres hasta el top 256.",
      "Des lots d'une valeur totale de 10 000 dollars, répartis entre argent, objets de collection et cartes promo exclusives (répartition du 5 octobre) : le vainqueur reçoit une carte promo Dracula 1/1, deux cases de boîtes de boosters et 1 500 dollars ; le 2e une carte promo Dracula 1/8, une case et 750 dollars ; les 3e et 4e une carte promo 1/8, deux boîtes de boosters et 350 dollars ; le top 8 une boîte de boosters, une carte promo 1/8 et 125 dollars ; le top 16 une boîte de boosters et une carte Finalist Plus ; le top 32 dix boosters et une carte Finalist ; puis 8, 4 et 2 boosters jusqu'au top 256.",
      "Prêmios no valor de 10.000 dólares, divididos entre dinheiro, colecionáveis e cartas promocionais exclusivas (divisão de 5 de outubro): o vencedor leva uma carta promo Dracula 1/1, dois cases de caixas de boosters e 1.500 dólares; o 2º, uma carta promo Dracula 1/8, um case e 750 dólares; o 3º e o 4º, uma promo 1/8, duas caixas de boosters e 350 dólares; o top 8, uma caixa de boosters, uma promo 1/8 e 125 dólares; o top 16, uma caixa de boosters e uma carta Finalist Plus; o top 32, dez pacotes e uma carta Finalist; depois 8, 4 e 2 pacotes até o top 256.",
      "Preise im Wert von 10.000 Dollar, aufgeteilt in Geld, Sammelobjekte und exklusive Promokarten (Aufteilung vom 5. Oktober): Der Sieger bekommt eine Dracula-Promokarte 1/1, zwei Cases mit Booster-Displays und 1.500 Dollar; Platz 2 eine Dracula-Promokarte 1/8, ein Case und 750 Dollar; Platz 3 und 4 eine Promokarte 1/8, zwei Booster-Displays und 350 Dollar; die Top 8 ein Booster-Display, eine Promokarte 1/8 und 125 Dollar; die Top 16 ein Booster-Display und eine Finalist-Plus-Karte; die Top 32 zehn Packs und eine Finalist-Karte; danach 8, 4 und 2 Packs bis zu den Top 256.",
      "Призы общей стоимостью 10 000 долларов делятся на деньги, коллекционные предметы и эксклюзивные промокарты (распределение от 5 октября): победитель получает промокарту Dracula 1/1, два кейса бустер-боксов и 1500 долларов; 2-е место — промокарту Dracula 1/8, один кейс и 750 долларов; 3-е и 4-е места — промокарту 1/8, два бустер-бокса и 350 долларов; топ-8 — бустер-бокс, промокарту 1/8 и 125 долларов; топ-16 — бустер-бокс и карту Finalist Plus; топ-32 — десять паков и карту Finalist; дальше 8, 4 и 2 пака вплоть до топ-256.", "奖品总价值 10,000 美元，分为现金、收藏品和独家特典卡（10月5日公布的分配）：冠军获得 1/1 Dracula 特典卡、两箱补充包盒和 1,500 美元；亚军获得 1/8 Dracula 特典卡、一箱补充包盒和 750 美元；第三、四名获得 1/8 特典卡、两盒补充包和 350 美元；八强获得一盒补充包、1/8 特典卡和 125 美元；十六强获得一盒补充包和一张 Finalist Plus 卡；三十二强获得十包卡包和一张 Finalist 卡；之后依次为 8 包、4 包和 2 包，直到前 256 名。",
    ),
    text: n(
      "Koin Games' biggest event so far, run during Steam Next Fest. Players could join any qualifier regardless of where they lived, but the team asked them to sign up only for the ones they could actually attend. Content creators got wildcard invites straight into the playoffs. Check-in opened two hours before each qualifier and closed five minutes before the start, together with deck submission: whoever missed it could not play. The tournament was played on the main demo, with the tournament card list; patch 0.7 of 29 September was the last balance patch before it, and Koin hosted weekly no-stakes practice tournaments, announced on Discord. CoachCrono won it on 25 October 2026, from the losers bracket.",
      "L'evento più grande di Koin Games finora, durante lo Steam Next Fest. Ci si poteva iscrivere a qualsiasi qualificazione a prescindere da dove si vivesse, ma il team chiedeva di iscriversi solo a quelle a cui si poteva davvero partecipare. I creator avevano inviti wildcard direttamente ai playoff. Il check-in apriva due ore prima di ogni qualificazione e chiudeva cinque minuti prima dell'inizio, insieme alla consegna dei mazzi: chi lo saltava non giocava. Il torneo si è giocato sulla demo principale, con la lista carte del torneo; la patch 0.7 del 29 settembre è stata l'ultima patch di bilanciamento prima del torneo, e Koin organizzava tornei di prova settimanali senza niente in palio, annunciati su Discord. L'ha vinto CoachCrono il 25 ottobre 2026, risalendo dal tabellone dei perdenti.",
      "El mayor evento de Koin Games hasta ahora, celebrado durante el Steam Next Fest. Se podía participar en cualquier clasificatorio, se viviera donde se viviera, pero el equipo pedía inscribirse solo en los que de verdad se pudieran jugar. Los creadores de contenido recibieron invitaciones wildcard directas a los playoffs. El check-in abría dos horas antes de cada clasificatorio y cerraba cinco minutos antes del inicio, junto con la entrega de mazos: quien se lo perdía no podía jugar. El torneo se jugó en la demo principal, con la lista de cartas del torneo; el parche 0.7 del 29 de septiembre fue el último parche de equilibrio antes del torneo, y Koin organizaba torneos de práctica semanales sin nada en juego, anunciados en Discord. Lo ganó CoachCrono el 25 de octubre de 2026, remontando desde el cuadro de perdedores.",
      "Le plus grand événement de Koin Games à ce jour, organisé pendant le Steam Next Fest. On pouvait participer à n'importe quelle qualification, où que l'on vive, mais l'équipe demandait de ne s'inscrire qu'à celles auxquelles on pouvait vraiment participer. Les créateurs de contenu ont reçu des invitations wildcard directement pour les playoffs. Le check-in ouvrait deux heures avant chaque qualification et fermait cinq minutes avant le début, en même temps que la remise des decks : qui le manquait ne jouait pas. Le tournoi s'est joué sur la démo principale, avec la liste de cartes du tournoi ; le patch 0.7 du 29 septembre a été le dernier patch d'équilibrage avant le tournoi, et Koin organisait des tournois d'entraînement hebdomadaires sans enjeu, annoncés sur Discord. CoachCrono l'a remporté le 25 octobre 2026, en remontant depuis le tableau des perdants.",
      "O maior evento da Koin Games até agora, durante o Steam Next Fest. Dava para participar de qualquer classificatória, não importava onde a pessoa morasse, mas a equipe pedia que cada um se inscrevesse só naquelas de que realmente pudesse participar. Criadores de conteúdo receberam convites wildcard direto para os playoffs. O check-in abria duas horas antes de cada classificatória e fechava cinco minutos antes do início, junto com a entrega dos decks: quem perdia o check-in não jogava. O torneio foi jogado na demo principal, com a lista de cartas do torneio; o patch 0.7 de 29 de setembro foi o último patch de balanceamento antes do torneio, e a Koin organizava torneios de treino semanais sem nada em jogo, anunciados no Discord. CoachCrono venceu em 25 de outubro de 2026, vindo da chave dos perdedores.",
      "Das bisher größte Event von Koin Games, während des Steam Next Fest. Man konnte an jeder Qualifikation teilnehmen, egal wo man wohnte, aber das Team bat darum, sich nur für die anzumelden, an denen man wirklich teilnehmen konnte. Content Creator erhielten Wildcard-Einladungen direkt in die Playoffs. Der Check-in öffnete zwei Stunden vor jeder Qualifikation und schloss fünf Minuten vor dem Start, zusammen mit der Abgabe der Decks: Wer ihn verpasste, konnte nicht spielen. Das Turnier lief auf der Hauptdemo mit der Kartenliste des Turniers; Patch 0.7 vom 29. September war der letzte Balance-Patch davor, und Koin veranstaltete wöchentliche Trainingsturniere ohne Einsatz, die auf Discord angekündigt wurden. Gewonnen hat es CoachCrono am 25. Oktober 2026, aus dem Loser-Bracket.",
      "Крупнейшее на сегодня событие Koin Games, прошедшее во время Steam Next Fest. Участвовать можно было в любой квалификации, где бы игрок ни жил, но команда просила записываться только на те, в которых действительно получится сыграть. Контент-мейкеры получили вайлд-кард-приглашения сразу в плей-офф. Чек-ин открывался за два часа до каждой квалификации и закрывался за пять минут до старта вместе с подачей колод: кто его пропускал, сыграть не мог. Турнир прошёл на основной демоверсии со списком карт турнира; патч 0.7 от 29 сентября стал последним балансным патчем перед турниром, а Koin каждую неделю проводила тренировочные турниры без призов и объявляла их в Discord. Турнир выиграл CoachCrono 25 октября 2026 года, пройдя через нижнюю сетку.", "Koin Games 迄今为止最大的赛事，在 Steam Next Fest 期间举行。无论身在何处，玩家都可以参加任意一场预选赛，但团队要求大家只报名自己真正能参加的场次。内容创作者获得外卡邀请，直接进入季后赛。签到在每场预选赛开始前两小时开放，开赛前五分钟与卡组提交一同关闭：错过的人无法参赛。锦标赛在主试玩版上进行，使用锦标赛卡表；9月29日的 0.7 补丁是赛前最后一个平衡补丁，Koin 还每周举办不计输赢的练习赛，在 Discord 上公布。CoachCrono 于 2026年10月25日从败者组一路杀出，赢得冠军。",
    ),
    signup: { label: n("Sign up on Discord", "Iscriviti su Discord", "Inscríbete en Discord", "S'inscrire sur Discord", "Inscreva-se no Discord", "Auf Discord anmelden", "Записаться в Discord", "在 Discord 报名"), url: "https://discord.gg/originstcg" },
    source: "https://store.steampowered.com/news/app/4429430/view/1843481262690278",
    // Inizio = qualificazione AMER aggiunta il 05/10/2026, 19 ottobre alle 19:00 "EST" della grafica ufficiale. Koin scrive
    // EST ma la sua stessa grafica fa coincidere le 10 EST con le 16 CEST, cioè l'ora legale della costa est (UTC-4, in vigore
    // fino al 1° novembre): quindi -04:00, le 23:00 UTC, l'1:00 del 20 ottobre in Italia (prima: EMEA del 20 alle 19:00 CEST).
    // La fine resta un giorno: la grafica dà l'ora d'inizio delle finali, non quella di chiusura.
    // Iscriversi è gratis (offerta a prezzo 0 verso il Discord ufficiale). È il torneo di Koin dello Steam Next Fest: il
    // festival è il `superEvent`, come per la classificata qui sotto, e l'organizzatore resta Koin Games.
    ld: {
      name: n("Crimson Cup", "Crimson Cup", "Crimson Cup", "Crimson Cup", "Crimson Cup", "Crimson Cup", "Crimson Cup", "Crimson Cup"),
      alternateName: n("Origins TCG Steam Next Fest tournament", "Torneo dello Steam Next Fest di Origins TCG", "Torneo del Steam Next Fest de Origins TCG", "Tournoi du Steam Next Fest d'Origins TCG", "Torneio do Steam Next Fest de Origins TCG", "Origins TCG Turnier zum Steam Next Fest", "Турнир Origins TCG на Steam Next Fest", "Origins TCG Steam Next Fest 锦标赛"),
      startAt: "2026-10-19T19:00:00-04:00",
      image: "/media/news-crimson-cup.webp",
      free: true,
      festival: true,
    },
  },
  {
    slug: "steam-next-fest",
    official: true,
    // la guida della classificata (C13, Ondata 3): la guida al festival resta collegata alla Crimson Cup (next-fest-tournament)
    guide: "origins-tcg-ranked",
    start: "2026-10-19",
    end: "2026-10-26",
    title: n("Steam Next Fest: ranked in the demo", "Steam Next Fest: la classificata nella demo", "Steam Next Fest: la clasificatoria en la demo", "Steam Next Fest : le classé dans la démo", "Steam Next Fest: a ranqueada na demo", "Steam Next Fest: Ranked in der Demo", "Steam Next Fest: рейтинговый режим в демоверсии", "Steam Next Fest：试玩版中的排位赛"),
    where: n("Steam", "Steam", "Steam", "Steam", "Steam", "Steam", "Steam", "Steam"),
    text: n(
      "Origins TCG took part in the festival with its demo, where ranked mode had opened on 15 October with update 0.7.1, four days before the start (the team had announced ranked for the festival on 21 September, the day of the first big demo update). Koin's numbers of 27 October: over 20,000 Steam wishlists, 30,000 demo downloads, more than 300 people streaming the game and a peak of over 5,000 viewers during the Crimson Cup. The day after the festival, on 27 October 2026, the demo ended and Origins TCG went into Early Access on Steam with version 0.8.",
      "Origins TCG ha partecipato al festival con la sua demo, dove la classificata era partita il 15 ottobre con l'aggiornamento 0.7.1, quattro giorni prima dell'inizio (il team l'aveva annunciata per il festival il 21 settembre, il giorno del primo grande aggiornamento della demo). I numeri di Koin del 27 ottobre: oltre 20.000 wishlist su Steam, 30.000 download della demo, più di 300 persone che hanno trasmesso il gioco e un picco di oltre 5.000 spettatori durante la Crimson Cup. Il giorno dopo la fine del festival, il 27 ottobre 2026, la demo è finita e Origins TCG è entrato in Accesso anticipato su Steam con la versione 0.8.",
      "Origins TCG participó en el festival con su demo, donde la clasificatoria se había abierto el 15 de octubre con la actualización 0.7.1, cuatro días antes del inicio (el equipo la había anunciado para el festival el 21 de septiembre, el día de la primera gran actualización de la demo). Las cifras de Koin del 27 de octubre: más de 20.000 wishlists en Steam, 30.000 descargas de la demo, más de 300 personas que retransmitieron el juego y un pico de más de 5.000 espectadores durante la Crimson Cup. Al día siguiente del final del festival, el 27 de octubre de 2026, la demo terminó y Origins TCG entró en Acceso anticipado en Steam con la versión 0.8.",
      "Origins TCG a participé au festival avec sa démo, où le mode classé avait ouvert le 15 octobre avec la mise à jour 0.7.1, quatre jours avant le début (l'équipe l'avait annoncé pour le festival le 21 septembre, le jour de la première grande mise à jour de la démo). Les chiffres de Koin du 27 octobre : plus de 20 000 ajouts à la liste de souhaits sur Steam, 30 000 téléchargements de la démo, plus de 300 personnes qui ont diffusé le jeu en stream et un pic de plus de 5 000 spectateurs pendant la Crimson Cup. Le lendemain de la fin du festival, le 27 octobre 2026, la démo a pris fin et Origins TCG est passé en Accès anticipé sur Steam avec la version 0.8.",
      "Origins TCG participou do festival com a sua demo, onde a ranqueada tinha aberto em 15 de outubro com a atualização 0.7.1, quatro dias antes do início (a equipe a tinha anunciado para o festival em 21 de setembro, o dia da primeira grande atualização da demo). Os números da Koin de 27 de outubro: mais de 20.000 wishlists na Steam, 30.000 downloads da demo, mais de 300 pessoas transmitindo o jogo e um pico de mais de 5.000 espectadores durante a Crimson Cup. No dia seguinte ao fim do festival, 27 de outubro de 2026, a demo terminou e Origins TCG entrou em Acesso Antecipado na Steam com a versão 0.8.",
      "Origins TCG war mit seiner Demo beim Festival dabei; der Ranglisten-Modus war dort schon am 15. Oktober mit dem Update 0.7.1 gestartet, vier Tage vor Beginn (angekündigt hatte das Team ihn für das Festival am 21. September, dem Tag des ersten großen Demo-Updates). Die Zahlen von Koin vom 27. Oktober: über 20.000 Wunschlisten-Einträge auf Steam, 30.000 Downloads der Demo, mehr als 300 Leute, die das Spiel gestreamt haben, und ein Höchststand von über 5.000 Zuschauern während des Crimson Cup. Am Tag nach dem Festival, dem 27. Oktober 2026, endete die Demo, und Origins TCG ging mit Version 0.8 in den Early Access auf Steam.",
      "Origins TCG участвовала в фестивале со своей демоверсией, где рейтинговый режим открылся ещё 15 октября с обновлением 0.7.1, за четыре дня до начала (команда анонсировала его к фестивалю 21 сентября, в день первого крупного обновления демоверсии). Цифры Koin от 27 октября: больше 20 000 добавлений в список желаемого в Steam, 30 000 загрузок демоверсии, больше 300 человек, которые стримили игру, и пик более 5000 зрителей во время Crimson Cup. На следующий день после фестиваля, 27 октября 2026, демоверсия завершилась, и Origins TCG вышла в раннем доступе в Steam с версией 0.8.", "Origins TCG 带着试玩版参加了这次游戏节，排位模式已于 10月15日随 0.7.1 更新开放，比游戏节开始早四天（团队在 9月21日，也就是试玩版第一次大更新的那天，宣布了游戏节期间的排位赛）。Koin 10月27日公布的数据：Steam 愿望单超过 20,000，试玩版下载 30,000 次，超过 300 人直播这款游戏，Crimson Cup 期间观众峰值超过 5,000 人。游戏节结束后的第二天，即 2026年10月27日，试玩版结束，Origins TCG 以 0.8 版本在 Steam 上开启抢先体验。",
    ),
    signup: { label: n("Steam page", "Pagina Steam", "Página de Steam", "Page Steam", "Página da Steam", "Steam-Seite", "Страница в Steam", "Steam 页面"), url: "https://store.steampowered.com/app/4429430/Origins_TCG/" },
    source: "https://store.steampowered.com/sale/nextfest",
    // L'evento è di Koin (la classificata nella demo durante il festival: aperta il 15/10/2026 con la 0.7.1), dentro il
    // festival di Valve: nei dati strutturati il nome porta il gioco davanti e il festival diventa il `superEvent`.
    // Nessun orario: l'evento coincide con il festival. Dal 28/10/2026 il testo è al passato, con i numeri ufficiali del
    // post Steam del 27/10 e la fine della demo. Niente `free`: all'evento non ci si iscriveva, e un'offerta a prezzo 0
    // verso la pagina Steam del gioco direbbe che l'evento è il gioco.
    ld: {
      name: n(
        "Origins TCG at Steam Next Fest: ranked in the demo",
        "Origins TCG allo Steam Next Fest: la classificata nella demo",
        "Origins TCG en el Steam Next Fest: la clasificatoria en la demo",
        "Origins TCG au Steam Next Fest : le classé dans la démo",
        "Origins TCG no Steam Next Fest: a ranqueada na demo",
        "Origins TCG beim Steam Next Fest: Ranked in der Demo",
        "Origins TCG на Steam Next Fest: рейтинговый режим в демоверсии", "Origins TCG 参加 Steam Next Fest：试玩版中的排位赛",
      ),
      image: "/media/keyart-queen-of-hearts.webp",
      festival: true,
    },
  },
  {
    slug: "big-bobs-playtest-battle",
    official: true,
    // la news dell'annuncio racconta il formato (primo Conquest, al meglio delle tre, eliminazione diretta)
    rules: { news: "big-bobs-playtest-battle", label: n("Big Bob's format", "Formato del Big Bob's", "Formato del Big Bob's", "Format du Big Bob's", "Formato do Big Bob's", "Format von Big Bob's", "Формат Big Bob's", "Big Bob's 赛制") },
    start: "2026-08-28",
    title: n("Big Bob's Playtest Battle", "Big Bob's Playtest Battle", "Big Bob's Playtest Battle", "Big Bob's Playtest Battle", "Big Bob's Playtest Battle", "Big Bob's Playtest Battle", "Big Bob's Playtest Battle", "Big Bob's Playtest Battle"),
    where: n("Playtest build; brackets on Discord", "Build del playtest; tabelloni su Discord", "Versión del playtest; cuadros en Discord", "Build du playtest ; tableaux sur Discord", "Build do playtest; chaves no Discord", "Playtest-Build; Turnierbäume auf Discord", "Сборка плейтеста; сетки в Discord", "测试版本；对阵表在 Discord 上"),
    format: n(
      "Best-of-3, single elimination. First ever use of the Conquest format: several decks, a different Legendary in each, at least nine cards of difference, one ban.",
      "Best-of-3, eliminazione diretta. Primo uso del formato Conquest: più mazzi, una Leggendaria diversa in ciascuno, almeno nove carte di differenza, un ban.",
      "Al mejor de tres, eliminación directa. Estreno del formato Conquest: varios mazos, una Legendaria distinta en cada uno, al menos nueve cartas de diferencia, un ban.",
      "Au meilleur des trois manches, élimination directe. Première utilisation du format Conquest : plusieurs decks, une Légendaire différente dans chacun, au moins neuf cartes de différence, un ban.",
      "Melhor de três, eliminação simples. Primeiro uso do formato Conquest: vários decks, uma Lendária diferente em cada um, pelo menos nove cartas de diferença, um ban.",
      "Best-of-Three, K.-o.-System. Erster Einsatz des Conquest-Formats: mehrere Decks, in jedem eine andere Legendäre, mindestens neun Karten Unterschied, ein Ban.",
      "Best-of-three, на выбывание. Первое применение формата Conquest: несколько колод, в каждой своя Легендарная, не меньше девяти карт разницы, один бан.", "三局两胜，单败淘汰。首次使用 Conquest 赛制：多套卡组，每套使用不同的传说卡，卡组之间至少相差九张牌，禁用一套。",
    ),
    prizes: n("Wildcard invite to the Next Fest tournament and Collector Packs.", "Invito wildcard al torneo del Next Fest e Collector Pack.", "Invitación wildcard al torneo del Next Fest y Collector Packs.", "Invitation wildcard au tournoi du Next Fest et Collector Packs.", "Convite wildcard para o torneio do Next Fest e Collector Packs.", "Wildcard-Einladung zum Turnier des Next Fest und Collector Packs.", "Вайлд-кард-приглашение на турнир Next Fest и Collector Packs.", "Next Fest 锦标赛的外卡邀请和 Collector Packs。"),
    text: n(
      "Over 130 players registered. Played on patch 0.6.3, released two days earlier.",
      "Oltre 130 iscritti. Giocato sulla patch 0.6.3, uscita due giorni prima.",
      "Más de 130 jugadores inscritos. Se jugó en el parche 0.6.3, publicado dos días antes.",
      "Plus de 130 inscrits. Joué sur le patch 0.6.3, sorti deux jours plus tôt.",
      "Mais de 130 jogadores inscritos. Jogado no patch 0.6.3, lançado dois dias antes.",
      "Über 130 Spieler angemeldet. Gespielt auf Patch 0.6.3, der zwei Tage vorher erschienen war.",
      "Зарегистрировались больше 130 игроков. Играли на патче 0.6.3, вышедшем за два дня до турнира.", "超过 130 名玩家报名。使用两天前发布的 0.6.3 补丁。",
    ),
    source: "https://store.steampowered.com/news/app/4429430/view/1841579228677617",
  },
  {
    slug: "first-demo-tournament",
    official: true,
    start: "2026-07-24",
    title: n("First demo tournament", "Primo torneo della demo", "Primer torneo de la demo", "Premier tournoi de la démo", "Primeiro torneio da demo", "Erstes Turnier der Demo", "Первый турнир демоверсии", "首个试玩版锦标赛"),
    where: n("Discord", "Discord", "Discord", "Discord", "Discord", "Discord", "Discord", "Discord"),
    format: n("For fun, demo decks.", "Amichevole, mazzi della demo.", "Amistoso, con mazos de la demo.", "Amical, decks de la démo.", "Amistoso, com decks da demo.", "Zum Spaß, mit Decks der Demo.", "Для удовольствия, с колодами демоверсии.", "娱乐赛，使用试玩版卡组。"),
    prizes: n("Wildcard invite to the Next Fest tournament and a secret prize.", "Invito wildcard al torneo del Next Fest e un premio segreto.", "Invitación wildcard al torneo del Next Fest y un premio secreto.", "Invitation wildcard au tournoi du Next Fest et un prix secret.", "Convite wildcard para o torneio do Next Fest e um prêmio secreto.", "Wildcard-Einladung zum Turnier des Next Fest und ein geheimer Preis.", "Вайлд-кард-приглашение на турнир Next Fest и секретный приз.", "Next Fest 锦标赛的外卡邀请和一份神秘奖品。"),
    text: n(
      "Announced with the first demo stats: over 1,000 players and 13,000 matches in the first week, with a median play time of 1h51m.",
      "Annunciato insieme ai primi numeri della demo: oltre 1.000 giocatori e 13.000 partite nella prima settimana, con un tempo di gioco mediano di 1h51m.",
      "Anunciado junto con las primeras cifras de la demo: más de 1.000 jugadores y 13.000 partidas en la primera semana, con una mediana de tiempo de juego de 1 h 51 min.",
      "Annoncé avec les premiers chiffres de la démo : plus de 1 000 joueurs et 13 000 parties la première semaine, pour un temps de jeu médian de 1 h 51 min.",
      "Anunciado junto com os primeiros números da demo: mais de 1.000 jogadores e 13.000 partidas na primeira semana, com tempo de jogo mediano de 1h51min.",
      "Angekündigt zusammen mit den ersten Zahlen der Demo: über 1.000 Spieler und 13.000 Partien in der ersten Woche, bei einer mittleren Spielzeit von 1 Std. 51 Min.",
      "Объявлен вместе с первыми цифрами демоверсии: больше 1000 игроков и 13 000 матчей за первую неделю при медианном игровом времени 1 ч 51 мин.", "与试玩版的首批数据一同公布：第一周超过 1,000 名玩家、13,000 场对局，游戏时长中位数为 1 小时 51 分钟。",
    ),
    source: "https://store.steampowered.com/news/app/4429430/view/1838407329269463",
  },
  {
    slug: "card-party-fort-lauderdale",
    official: true,
    start: "2026-07-24",
    end: "2026-07-26",
    title: n("Card Party, Fort Lauderdale", "Card Party, Fort Lauderdale", "Card Party, Fort Lauderdale", "Card Party, Fort Lauderdale", "Card Party, Fort Lauderdale", "Card Party, Fort Lauderdale", "Card Party, Fort Lauderdale", "Card Party, Fort Lauderdale"),
    where: n("Card show, Florida (USA)", "Fiera del collezionismo, Florida (USA)", "Feria de cartas coleccionables, Florida (EE. UU.)", "Salon de cartes, Floride (États-Unis)", "Feira de cartas colecionáveis, Flórida (EUA)", "Kartenmesse, Florida (USA)", "Выставка карт, Флорида (США)", "卡牌展会，佛罗里达州（美国）"),
    text: n(
      "Part of the team took Origins to collectors, with the first public pack openings and a Slab giveaway for anyone pulling a 10/10 Alternate Art.",
      "Parte del team ha portato Origins ai collezionisti, con le prime aperture pubbliche di pacchetti e uno Slab in regalo a chi pescava un'Alternate Art 10/10.",
      "Parte del equipo llevó Origins a los coleccionistas, con las primeras aperturas públicas de sobres y un Slab de regalo para quien sacara una Alternate Art 10/10.",
      "Une partie de l'équipe a présenté Origins aux collectionneurs, avec les premières ouvertures publiques de boosters et un Slab offert à qui tirait une Alternate Art 10/10.",
      "Parte da equipe levou Origins aos colecionadores, com as primeiras aberturas públicas de pacotes e um Slab de presente para quem tirasse uma Alternate Art 10/10.",
      "Ein Teil des Teams hat Origins zu den Sammlern gebracht, mit den ersten öffentlichen Pack-Openings und einem Slab als Geschenk für alle, die eine Alternate Art 10/10 gezogen haben.",
      "Часть команды представила Origins коллекционерам: первые публичные открытия паков и Slab в подарок тому, кто вытащит Alternate Art 10/10.", "团队部分成员把 Origins 带到收藏家面前，进行了首批公开开包，抽到 10/10 异画的人都能获赠一个 Slab。",
    ),
    source: "https://store.steampowered.com/news/app/4429430/view/1838407329269463",
  },
];

export function upcomingEvents(today = new Date()): Event[] {
  const t = today.toISOString().slice(0, 10);
  return events.filter((e) => (e.end ?? e.start) >= t).sort((a, b) => a.start.localeCompare(b.start));
}

export function pastEvents(today = new Date()): Event[] {
  const t = today.toISOString().slice(0, 10);
  return events.filter((e) => (e.end ?? e.start) < t).sort((a, b) => b.start.localeCompare(a.start));
}
