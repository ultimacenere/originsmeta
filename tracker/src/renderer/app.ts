/**
 * Interfaccia dell'app (senza Node: parla con il processo principale solo attraverso `window.tracker`, dal preload).
 * Lingua dal sistema: italiano, spagnolo, altrimenti inglese (glossario del sito: round/ronda, corsia/carril, carta
 * generata/creada). Nomi delle carte in inglese, come sul sito.
 *
 * Regole del tracker (docs/tracker.md): nessuna parola su bot o persone e nessun rank dell'avversario (i dati non li
 * hanno); dell'avversario si mostrano la Leggendaria e le carte che ha giocato, non il mazzo completo, che il gioco
 * non fa vedere (resta nello storico sul PC e non va al sito: decisione di Pierluigi del 30/09/2026). La coda
 * (classificata o normale) non si mostra partita per partita.
 *
 * Fase 3 (30/09/2026): pannello "Account OriginsMeta" (codice di collegamento, stato dell'invio, scollega), con la frase
 * sulle statistiche anonime prima del collegamento. Fase 4: pannello "Overlay" (finestra sopra il gioco, sposta,
 * sessione, indirizzi della sorgente per OBS).
 *
 * Setup (0.4.1, 12/10/2026): la pagina principale ha solo i dati del gioco; account, scanner, pannelli e opzioni
 * stanno nella pagina Setup, aperta dal tasto della testata (`page`).
 *
 * Solo con l'account (0.4.0, 12/10/2026, main/access.ts): con l'app bloccata la finestra mostra solo la schermata di
 * collegamento (`lockScreen`: crea un account gratuito o accedi, crea il codice, scrivilo qui) e "Chiudi l'app"; con
 * il collegamento da verificare o scaduto anche "Riprova" e "Scollega".
 *
 * Grafica del 01/10/2026 (Pierluigi: "portiamo nell'app i nostri logo, le palette, i font" e "anche le grafiche delle
 * carte"): logo e font del sito, il mazzo scelto con le sue carte intere, miniature delle Leggendarie in tabelle e
 * partite, il tuo mazzo in carte dentro ogni partita. Le immagini delle carte arrivano da originsmeta.com (le stesse
 * del sito, non copiate nell'app); senza rete resta il nome della carta dentro la cornice.
 */
import cardsTable from "../cards.json";
import { attachCardPeek } from "../overlay/cardPeek";
import { PANEL_TEMPLATES, type AppState, type LinkProblem, type PanelCustom, type PanelCustomChange, type PanelTemplate, type SyncProblem, type TrackedMatch, type TrackerApi } from "../shared/types";

declare global {
  interface Window {
    tracker: TrackerApi & { rendered(): void };
  }
}

type CardRow = { n: string; s: string; m: number | null; t: string; l: 0 | 1; a: 0 | 1 };
const CARDS = cardsTable as Record<string, CardRow>;

type Lang = "en" | "it" | "es";
const lang: Lang = /^it\b/i.test(navigator.language) ? "it" : /^es\b/i.test(navigator.language) ? "es" : "en";
document.documentElement.lang = lang;
// la carta del gioco al passaggio del mouse sulle carte (13/11/2026, ../overlay/cardPeek.ts)
attachCardPeek(document.body, lang);

const LABELS = {
  en: {
    listening: "Tracking your matches",
    setup: "Setup",
    layout: "Create your layout",
    setupIntro: "Your OriginsMeta account, the screen scanner, the panels above the game and the app's options. Your games stay on the main page.",
    back: "Back to your matches",
    general: "App",
    waiting: "Waiting for Origins TCG",
    activeDeck: "Deck selected in the game",
    noDeck: "No deck selected yet",
    noDeckHint: "Choose a deck in Origins TCG: it shows up here with its cards.",
    yourDeck: "Your deck",
    today: "Today",
    recorded: "Matches recorded",
    record: "Wins–losses",
    winRate: "Win rate",
    byDeck: "Your decks",
    byDeckSub: "Recorded matches, by the deck you played.",
    deck: "Deck",
    games: "Games",
    vs: "Opponents' Legendaries",
    vsSub: "Results from your side, with the Legendary you had.",
    oppLegendary: "Legendary",
    with: "With",
    matches: "Matches",
    matchesSub: "Newest first. Open a match to see it round by round.",
    noMatches: "No match recorded yet: play one and it shows up here a few seconds after it ends.",
    rounds: (n: number) => `${n} ${n === 1 ? "round" : "rounds"}`,
    plays: (n: number) => `${n} plays`,
    noReplay: "result and deck only",
    round: "Round",
    you: "You",
    opponent: "Opponent",
    created: "created card",
    lane: (n: number) => `lane ${n}`,
    oppPlayed: "Cards the opponent played",
    none: "none",
    code: "Game code",
    copy: "Copy",
    copied: "Copied",
    history: "Results according to the game",
    historySub: (n: number, w: number) => `The game keeps the results of all your matches (${n}, ${w} won). The app also recovers the result of matches played while it was closed, only win or loss.`,
    missed: (n: number) => `${n} ${n === 1 ? "match" : "matches"} played with the app closed`,
    startup: "Start automatically",
    start: { game: "With the game", off: "Never" },
    startNote: "With the game: the app doesn't open when your PC starts. It waits invisibly, with no icon, and when you open Origins TCG it starts by itself next to the clock and records your matches; the window, overlay and panels open only when you open the app.",
    dataFolder: "Open the data folder",
    privacy: "OriginsMeta Tracker reads the files Origins TCG saves on this PC and, with the screen scanner on, the game window; it never touches the game. Screen images never leave this PC. Your matches are saved on this PC and sent to your OriginsMeta account, which the app needs in order to work. Card images load from originsmeta.com.",
    unofficial: "OriginsMeta is an unofficial fan site, not affiliated with Koin Games.",
    account: "OriginsMeta account",
    consent:
      "When you link it, the app sends your matches to your account, including the ones already recorded here, and they always go into the site's anonymous stats too: only aggregate numbers, never who played. Without a linked account the app doesn't work.",
    openCodePage: "Create a code on originsmeta.com",
    codeLabel: "Link code",
    link: "Link",
    linking: "Linking…",
    linkedAs: (u: string | null) => (u ? `Linked to @${u}` : "Linked to your account"),
    pending: (n: number) => (n ? `${n} ${n === 1 ? "match" : "matches"} to send` : "All your matches are on the site"),
    lastSync: "Last sync",
    never: "none yet",
    sending: "Sending…",
    syncNow: "Send now",
    unlink: "Unlink this PC",
    unlinkConfirm: "Unlink this PC from your account? The matches already sent stay on the site: you can delete them from originsmeta.com.",
    openStats: "Your stats on originsmeta.com",
    openWinrates: "Win rates on originsmeta.com",
    notPersisted: "Windows data protection isn't available: the link lasts until you close the app.",
    unlinkedNotice: "The site unlinked this PC (or the account no longer exists): link it again with a new code.",
    relinkNotice: "The link saved on this PC can no longer be read: link the app again with a new code.",
    lockTitle: "Link the app to your OriginsMeta account",
    lockIntro: "OriginsMeta Tracker is only for registered OriginsMeta users. Until it's linked to your account the app doesn't read the game, doesn't record matches and doesn't show overlays.",
    step1: "Create a free account on originsmeta.com, or sign in.",
    signUp: "Create an account or sign in",
    step2: "Open the OriginsMeta Tracker page of your account and press “Create a code”.",
    step3: "Type the code here and press Link: the app starts right away.",
    checking: "Checking your link with originsmeta.com…",
    verifyOffline: "Can't reach originsmeta.com to check your link: the app starts as soon as it can. Check your connection.",
    expired: (d: string) => `The app hasn't been able to check your link with originsmeta.com since ${d}, more than 7 days ago: connect to the internet and it starts again by itself.`,
    retry: "Try again",
    guide: "Step-by-step guide",
    offlineGrace: (d: string) => `Can't reach originsmeta.com: the app keeps working until ${d}, then it needs to check your link with the site.`,
    localKept: (n: number) => `The ${n} ${n === 1 ? "match" : "matches"} already recorded stay on this PC: you'll see them again as soon as the app is linked.`,
    linkProblems: {
      invalid_code: "Wrong or expired code: create a new one on the site.",
      too_many_devices: "You already have 10 linked PCs: unlink one on the site.",
      unavailable: "Linking isn't available on the site yet.",
      offline: "Can't reach originsmeta.com: check your connection.",
      error: "Linking failed: please try again.",
    },
    syncProblems: {
      offline: "Can't reach originsmeta.com: I'll try again shortly.",
      server: "The site didn't answer: I'll try again shortly.",
      rate_limited: "Too many matches sent today: I'll continue later.",
      unavailable: "The site isn't ready to receive matches yet: I'll try again later.",
      unlinked: "The site unlinked this PC: link it again with a new code.",
    },
    overlay: "Overlay",
    overlayIntro: "A small window above the game with your deck, the session and the last match, and the same box for OBS. During a match it never shows anything the game hides.",
    overlayWindow: "Show above the game",
    overlayMove: "Move it (while this is on, clicks don't go through to the game)",
    overlayFullscreen: "It shows above the game in windowed or borderless mode, not in exclusive fullscreen.",
    scannerTitle: "Screen scanner",
    scannerIntro: "Since patch 0.7 the game no longer saves match replays: the scanner reads the cards from the game window instead (board, Legendaries on the VS screen, mana). It only watches the Origins TCG window, never other windows. Images stay in this PC's memory and are never sent anywhere: only the card ids go to your account. On the VS screen it reads the opponent's name only to recognize bots: matches against bots are not recorded, and the name is never saved or sent.",
    scannerSwitch: "Read played cards from the game window",
    scannerWatching: "Reading the game window",
    scannerWaiting: "On · waiting for the game",
    scannerOffNote: "Off: matches are saved with result and deck only, and the Deck tracker doesn't update live.",
    updateTitle: "Update on the way: wait before launching the game",
    updateDownloading: (v: string) => "Downloading version " + v + ". Don't open Origins TCG yet: when the download is done the app updates and restarts by itself, then you can play.",
    updateReady: (v: string) => "Version " + v + " is ready. With the game closed the app restarts in a moment: wait before opening it. If the game is already open, the app updates as soon as you close it.",
    updateInstalling: (v: string) => "Updating to version " + v + ": the app restarts in a moment. Wait before opening the game.",
    quitApp: "Close the app",
    noticeTitle: "The screen scanner is on",
    noticeText: "To record the cards played by you and your opponent, OriginsMeta Tracker reads the Origins TCG window while you play. Only that window, nothing leaves this PC except the card ids, and no player names (the opponent's name is read only to skip matches against bots). You can turn it off here or in Setup.",
    noticeOk: "Got it",
    noticeOff: "Turn it off",
    panelStyle: "Panel style",
    panelStyleNote: "Open panels reopen in the new style; each style remembers where you put them.",
    templates: {
      classic: { name: "Classic", text: "Your deck in a column on the left, with the Legendary as a band; the opponent's Legendary and revealed cards in a strip at the top right." },
      strips: { name: "Minimal", text: "Your 12 cards and Legendary in a strip at the bottom left, next to your hand; the opponent's Legendary and revealed cards in a strip at the top right." },
      columns: { name: "Structured", text: "On the left your deck and the cards left in it; on the right the opponent's cards, the cards left in their deck and both players' mana." },
      custom: { name: "Custom", text: "You choose: layout, drawn cards or names only, cards per row, transparency and what to show." },
    },
    customize: {
      title: "Customize",
      orientation: "Layout",
      vertical: "Vertical",
      horizontal: "Horizontal",
      cards: "Cards",
      art: "Drawn",
      names: "Names only",
      perRow: "Cards per row",
      opacity: "Background opacity",
      hideOut: "Hide finished cards",
      me: "Your deck",
      opp: "Opponent",
      legendary: "Legendary",
      deckLeft: "Cards in deck",
      oppLeft: "Cards left",
      life: "Barriers",
      mana: "Mana and combat",
      reset: "Reset",
      note: "Changes show up right away on the open panels and in the OBS source.",
    },
    deckTitle: "Deck tracker",
    deckIntro: "A panel beside the game with the deck you chose: Legendary and the 12 cards by cost. With the screen scanner on it updates live during the match: the cards you played and the round. A second panel shows the opponent's Legendary and the cards they reveal.",
    deckWindow: "Show the deck tracker",
    oppWindow: "Show the opponent's cards",
    inMatch: "Show the panels only during a match",
    hideStream: "Hide the panels from the stream",
    hideStreamNote: "OBS and other screen captures don't record the panels: only you see them. Use it with the OriginsMeta Deck tracker extension in “Like the app” mode, which shows the panels to your viewers.",
    inMatchNote: "They show up when the match starts and disappear shortly after it ends, in the OBS source too. With both the game's match files and the screen scanner off, the panels always stay visible.",
    barriers: "Show the barriers",
    barriersNote: "The three bars with the health of your barriers and the opponent's. With them off the panels are shorter and the round moves next to the logo, in the OBS source too.",
    graveyard: "Show the graveyards",
    graveyardNote: "Your graveyard at the bottom of your deck panel, the opponent's at the bottom of theirs, in the OBS source too: the characters the screen scanner sees die and, for you, the cards you discard. The opponent's discarded cards don't show, because their hand is face down. It's an estimate and it needs the screen scanner.",
    oppShort: "Opponent",
    allOff: "All off",
    live: {
      inMatch: "In a match",
      ended: "Match over",
      logOn: "Game files on",
      round: (n: number) => `Round ${n}`,
      phases: { match_start: "Match start", opening_hand: "Opening hand", mulligan: "Mulligan", round_begin: "Round start", placement: "Placement", reveal: "Reveal", combat: "Combat" } as Record<string, string>,
      mana: "Mana",
      towers: "Barriers",
      you: "You",
      opp: "Opponent",
      left: (n: number) => `Your deck · ${n} left`,
      seen: "Opponent's cards",
      noneSeen: "No cards revealed yet",
      fromLog: "from the game's match log",
      fromScanner: "from the screen scanner",
      onSite: "On the site",
      allSent: "all sent",
      toSend: (n: number) => `${n} to send`,
    },
    companion: {
      title: "Game files (v0.9)",
      intro: "From version 0.9 Origins TCG writes a match log and an overlay feed for tools like this one, when a small file in its data folder turns them on (CompanionFiles.ini). The app writes that file for you: plays, results and your deck then come straight from the game, without the screen scanner. It never touches the game.",
      switch: "Turn on the game files",
      on: "The game is writing them",
      off: "The game says they're off: they start from your next match",
      none: "Your game doesn't write them yet (before 0.9): the screen scanner works as before",
      hideHand: "Hide my hand from viewers",
      hideHandNote: "With the OriginsMeta Twitch extension, viewers don't see the cards in your hand.",
    },
    scannerStandby: "Paused: the game writes the match log, so the scanner isn't needed",
    tour: {
      next: "Next",
      prev: "Back",
      skip: "Skip",
      done: "Start",
      again: "See the tutorial again",
      steps: [
        { title: "Welcome to OriginsMeta Tracker", text: ["The app records your Origins TCG matches on its own: result, deck, rounds and cards played, a few seconds after the match ends.", "It never touches the game: it reads the files the game saves on this PC and, with the scanner, its window."] },
        { title: "Your account", text: ["In Setup you find your OriginsMeta account: the matches still to send and the last sync.", "Your matches reach the site: you see your stats, and community decks get their win rate."] },
        { title: "The screen scanner", text: ["It only looks at the game window and reads the cards on the board, your hand, the mana and the match result.", "Images stay on this PC: only card ids go to the site. You can turn it off here, in Setup."] },
        { title: "The panels above the game", text: ["On the left, your deck: the number on each card is how many copies are still in your deck, and a mint border marks the cards in your hand. Widen it with the handle in the bottom right and close it with the X on the tab.", "Top right, the opponent's cards: their Legendary and the cards they played.", "Drag them wherever you like; choose their style with “Create your layout” and turn them back on here, in Setup."] },
        { title: "Setup and the main page", text: ["The main page only shows your games: deck, matches and results. Account, scanner, panels and the app's options are behind the Setup button, up here.", "The X on this window closes the app: minimize it to keep it running. The icon next to the Windows clock opens it again, and you can see this tutorial again from Setup."] },
      ],
    },
    oppObs: "Opponent's cards for OBS",
    deckObs: "Deck tracker for OBS",
    session: "Session",
    sessionSince: (t: string) => `since ${t}`,
    newSession: "New session",
    obs: "Source for OBS",
    obsHow: "In OBS, add a Browser source with this address: it works on this PC while the app is open.",
    obsH: "Horizontal",
    obsV: "Vertical",
    obsOff: "The source for OBS couldn't start: another program is using its ports.",
    win: "win",
    loss: "loss",
    unknown: "?",
    noToday: "no matches yet",
    problems: {
      noGame: "I can't find Origins TCG's files on this PC yet. The app starts on its own as soon as the game writes them: open the game and play a match.",
      badReplay: "The replay of the last match can't be read: a patch may have changed its format. The match is saved with its result and deck.",
      error: "Error reading the game's files: trying again shortly.",
    },
  },
  it: {
    listening: "Sto registrando le tue partite",
    setup: "Setup",
    layout: "Crea il tuo layout",
    setupIntro: "Il tuo account OriginsMeta, lo scanner dello schermo, i pannelli sopra il gioco e le opzioni dell'app. Il tuo gioco resta nella pagina principale.",
    back: "Torna alle partite",
    general: "App",
    waiting: "In attesa di Origins TCG",
    activeDeck: "Mazzo scelto nel gioco",
    noDeck: "Nessun mazzo scelto per ora",
    noDeckHint: "Scegli un mazzo in Origins TCG: compare qui con le sue carte.",
    yourDeck: "Il tuo mazzo",
    today: "Oggi",
    recorded: "Partite registrate",
    record: "Vittorie–sconfitte",
    winRate: "Win rate",
    byDeck: "I tuoi mazzi",
    byDeckSub: "Partite registrate, per il mazzo che hai giocato.",
    deck: "Mazzo",
    games: "Partite",
    vs: "Leggendarie avversarie",
    vsSub: "Esito dal tuo lato, con la Leggendaria che avevi tu.",
    oppLegendary: "Leggendaria",
    with: "Con",
    matches: "Partite",
    matchesSub: "Dalla più recente. Apri una partita per vederla round per round.",
    noMatches: "Nessuna partita registrata per ora: giocane una e compare qui pochi secondi dopo la fine.",
    rounds: (n: number) => `${n} round`,
    plays: (n: number) => `${n} giocate`,
    noReplay: "solo esito e mazzo",
    round: "Round",
    you: "Tu",
    opponent: "Avversario",
    created: "carta generata",
    lane: (n: number) => `corsia ${n}`,
    oppPlayed: "Carte giocate dall'avversario",
    none: "nessuna",
    code: "Codice del gioco",
    copy: "Copia",
    copied: "Copiato",
    history: "Esiti secondo il gioco",
    historySub: (n: number, w: number) => `Il gioco conserva gli esiti di tutte le tue partite (${n}, ${w} vinte). L'app recupera l'esito anche delle partite giocate mentre era chiusa, solo vittoria o sconfitta.`,
    missed: (n: number) => `${n} ${n === 1 ? "partita giocata" : "partite giocate"} ad app chiusa`,
    startup: "Avvio automatico",
    start: { game: "Con il gioco", off: "Mai" },
    startNote: "Con il gioco: l'app non si apre all'avvio del PC. Resta in attesa, invisibile e senza icona, e quando apri Origins TCG parte da sola accanto all'orologio e registra le tue partite; finestra, overlay e pannelli si aprono solo quando apri l'app.",
    dataFolder: "Apri la cartella dei dati",
    privacy: "OriginsMeta Tracker legge i file che Origins TCG salva su questo PC e, con lo scanner dello schermo acceso, la finestra del gioco; non tocca mai il gioco. Le immagini dello schermo non lasciano mai questo PC. Le tue partite si salvano su questo PC e vanno al tuo account OriginsMeta, che serve all'app per funzionare. Le immagini delle carte arrivano da originsmeta.com.",
    unofficial: "OriginsMeta è un sito fan non ufficiale, non affiliato a Koin Games.",
    account: "Account OriginsMeta",
    consent:
      "Collegandola, l'app manda le tue partite al tuo account, anche quelle già registrate qui, ed entrano sempre anche nelle statistiche anonime del sito: solo numeri aggregati, mai chi ha giocato. Senza un account collegato l'app non funziona.",
    openCodePage: "Crea un codice su originsmeta.com",
    codeLabel: "Codice di collegamento",
    link: "Collega",
    linking: "Collego…",
    linkedAs: (u: string | null) => (u ? `Collegato a @${u}` : "Collegato al tuo account"),
    pending: (n: number) => (n ? `${n} ${n === 1 ? "partita" : "partite"} da inviare` : "Tutte le tue partite sono sul sito"),
    lastSync: "Ultimo invio",
    never: "nessuno per ora",
    sending: "Invio…",
    syncNow: "Invia ora",
    unlink: "Scollega questo PC",
    unlinkConfirm: "Scollegare questo PC dal tuo account? Le partite già inviate restano sul sito: puoi cancellarle da originsmeta.com.",
    openStats: "Le tue statistiche su originsmeta.com",
    openWinrates: "Win rate su originsmeta.com",
    notPersisted: "La protezione dei dati di Windows non è disponibile: il collegamento vale fino alla chiusura dell'app.",
    unlinkedNotice: "Il sito ha scollegato questo PC (o l'account non esiste più): collegalo di nuovo con un codice nuovo.",
    relinkNotice: "Il collegamento salvato su questo PC non si legge più: collega di nuovo l'app con un codice nuovo.",
    lockTitle: "Collega l'app al tuo account OriginsMeta",
    lockIntro: "OriginsMeta Tracker è solo per gli iscritti a OriginsMeta. Finché non è collegata al tuo account l'app non legge il gioco, non registra partite e non mostra overlay.",
    step1: "Crea un account gratuito su originsmeta.com, oppure accedi.",
    signUp: "Crea un account o accedi",
    step2: "Apri la pagina OriginsMeta Tracker del tuo account e premi “Crea un codice”.",
    step3: "Scrivi qui il codice e premi Collega: l'app parte subito.",
    checking: "Sto verificando il collegamento con originsmeta.com…",
    verifyOffline: "Non raggiungo originsmeta.com per verificare il collegamento: l'app parte appena ci riesce. Controlla la connessione.",
    expired: (d: string) => `L'app non riesce a verificare il collegamento con originsmeta.com dal ${d}, più di 7 giorni fa: collegati a internet e riparte da sola.`,
    retry: "Riprova",
    guide: "Guida passo per passo",
    offlineGrace: (d: string) => `Non raggiungo originsmeta.com: l'app continua a funzionare fino al ${d}, poi deve verificare il collegamento con il sito.`,
    localKept: (n: number) => `${n === 1 ? "La partita già registrata resta" : `Le ${n} partite già registrate restano`} su questo PC: ${n === 1 ? "la rivedi" : "le rivedi"} appena l'app è collegata.`,
    linkProblems: {
      invalid_code: "Codice sbagliato o scaduto: creane uno nuovo sul sito.",
      too_many_devices: "Hai già 10 PC collegati: scollegane uno dal sito.",
      unavailable: "Il collegamento non è ancora disponibile sul sito.",
      offline: "Non raggiungo originsmeta.com: controlla la connessione.",
      error: "Collegamento non riuscito: riprova.",
    },
    syncProblems: {
      offline: "Non raggiungo originsmeta.com: riprovo fra poco.",
      server: "Il sito non ha risposto: riprovo fra poco.",
      rate_limited: "Troppe partite inviate oggi: continuo più tardi.",
      unavailable: "Il sito non è ancora pronto a ricevere le partite: riprovo più tardi.",
      unlinked: "Il sito ha scollegato questo PC: collegalo di nuovo con un codice nuovo.",
    },
    overlay: "Overlay",
    overlayIntro: "Una finestrella sopra il gioco con il tuo mazzo, la sessione e l'ultima partita, e lo stesso riquadro per OBS. Durante la partita non mostra mai niente che il gioco nasconde.",
    overlayWindow: "Mostra sopra il gioco",
    overlayMove: "Spostala (finché è acceso, i clic non passano al gioco)",
    overlayFullscreen: "Si vede sopra il gioco in modalità finestra o finestra senza bordi, non a schermo intero esclusivo.",
    scannerTitle: "Scanner dello schermo",
    scannerIntro: "Dalla patch 0.7 il gioco non salva più i replay delle partite: lo scanner legge le carte dalla finestra del gioco (tabellone, Leggendarie della schermata VS, mana). Guarda solo la finestra di Origins TCG, mai altre finestre. Le immagini restano nella memoria di questo PC e non vengono mai inviate: al tuo account arrivano solo gli id delle carte. Nella schermata VS legge il nome dell'avversario solo per riconoscere i bot: le partite contro i bot non vengono registrate e il nome non si salva né si invia.",
    scannerSwitch: "Leggi le carte giocate dalla finestra del gioco",
    scannerWatching: "Sta leggendo la finestra del gioco",
    scannerWaiting: "Acceso · in attesa del gioco",
    scannerOffNote: "Spento: le partite si salvano solo con esito e mazzo, e il Deck tracker non si aggiorna dal vivo.",
    updateTitle: "Aggiornamento in arrivo: aspetta a lanciare il gioco",
    updateDownloading: (v: string) => "Sto scaricando la versione " + v + ". Non aprire ancora Origins TCG: appena ho finito l'app si aggiorna e si riavvia da sola, poi puoi giocare.",
    updateReady: (v: string) => "La versione " + v + " è pronta. Con il gioco chiuso l'app si riavvia fra un attimo: aspetta ad aprirlo. Se il gioco è già aperto, l'app si aggiorna appena lo chiudi.",
    updateInstalling: (v: string) => "Aggiornamento alla versione " + v + ": l'app si riavvia fra un attimo. Aspetta ad aprire il gioco.",
    quitApp: "Chiudi l'app",
    noticeTitle: "Lo scanner dello schermo è acceso",
    noticeText: "Per registrare le carte giocate da te e dall'avversario, OriginsMeta Tracker legge la finestra di Origins TCG mentre giochi. Solo quella finestra, da questo PC escono solo gli id delle carte e mai i nomi dei giocatori (il nome dell'avversario si legge solo per saltare le partite contro i bot). Puoi spegnerlo qui o in Setup.",
    noticeOk: "Ho capito",
    noticeOff: "Spegnilo",
    panelStyle: "Stile dei pannelli",
    panelStyleNote: "I pannelli aperti si riaprono nello stile nuovo; ogni stile ricorda dove li hai messi.",
    templates: {
      classic: { name: "Classico", text: "Il tuo mazzo in una colonna a sinistra, con la Leggendaria a fascia; la Leggendaria e le carte rivelate dell'avversario in una fascia in alto a destra." },
      strips: { name: "Minimal", text: "Le tue 12 carte e la Leggendaria in una fascia in basso a sinistra, accanto alla tua mano; la Leggendaria e le carte rivelate dell'avversario in una fascia in alto a destra." },
      columns: { name: "Strutturato", text: "A sinistra il tuo mazzo e le carte che ti restano; a destra le carte dell'avversario, quelle che gli restano e il mana dei due giocatori." },
      custom: { name: "Personalizzato", text: "Scegli tu: disposizione, carte disegnate o solo nomi, carte per fila, trasparenza e cosa mostrare." },
    },
    customize: {
      title: "Personalizza",
      orientation: "Disposizione",
      vertical: "Verticale",
      horizontal: "Orizzontale",
      cards: "Carte",
      art: "Disegnate",
      names: "Solo nomi",
      perRow: "Carte per fila",
      opacity: "Opacità del fondo",
      hideOut: "Nascondi le carte finite",
      me: "Il tuo mazzo",
      opp: "Avversario",
      legendary: "Leggendaria",
      deckLeft: "Carte nel mazzo",
      oppLeft: "Carte rimanenti",
      life: "Barriere",
      mana: "Mana e combattimento",
      reset: "Ripristina",
      note: "Le modifiche si vedono subito sui pannelli aperti e nella sorgente per OBS.",
    },
    deckTitle: "Deck tracker",
    deckIntro: "Un pannello accanto al gioco con il mazzo che hai scelto: Leggendaria e le 12 carte per costo. Con lo scanner dello schermo acceso si aggiorna dal vivo durante la partita: carte che hai giocato e round. Un secondo pannello mostra la Leggendaria dell'avversario e le carte che rivela.",
    deckWindow: "Mostra il deck tracker",
    oppWindow: "Mostra le carte dell'avversario",
    inMatch: "Mostra i pannelli solo durante la partita",
    hideStream: "Nascondi i pannelli dalla diretta",
    hideStreamNote: "OBS e le altre riprese dello schermo non registrano i pannelli: li vedi solo tu. Usalo con l'estensione OriginsMeta Deck tracker in modalità “Come l'app”, che i pannelli li mostra a chi guarda.",
    inMatchNote: "Compaiono all'inizio della partita e spariscono poco dopo la fine, anche nella sorgente per OBS. Con i file della partita del gioco e lo scanner dello schermo tutti e due spenti, i pannelli restano sempre visibili.",
    barriers: "Mostra le barriere",
    barriersNote: "Le tre barre con la salute delle tue barriere e di quelle dell'avversario. Spente, i pannelli sono più bassi e il round passa accanto al logo, anche nella sorgente per OBS.",
    graveyard: "Mostra i cimiteri",
    graveyardNote: "Il tuo cimitero in fondo al pannello del tuo mazzo, quello dell'avversario in fondo al suo, anche nella sorgente per OBS: i personaggi che lo scanner vede morire e, per te, le carte che scarti. Le carte scartate dall'avversario non si vedono, perché la sua mano è coperta. È una stima e serve lo scanner dello schermo.",
    oppShort: "Avversario",
    allOff: "Tutto spento",
    live: {
      inMatch: "In partita",
      ended: "Partita finita",
      logOn: "File del gioco attivi",
      round: (n: number) => `Round ${n}`,
      phases: { match_start: "Inizio partita", opening_hand: "Mano iniziale", mulligan: "Mulligan", round_begin: "Inizio round", placement: "Piazzamento", reveal: "Rivelazione", combat: "Combattimento" } as Record<string, string>,
      mana: "Mana",
      towers: "Barriere",
      you: "Tu",
      opp: "Avversario",
      left: (n: number) => `Il tuo mazzo · ${n} ${n === 1 ? "rimasta" : "rimaste"}`,
      seen: "Carte dell'avversario",
      noneSeen: "Nessuna carta rivelata per ora",
      fromLog: "dal registro della partita del gioco",
      fromScanner: "dallo scanner dello schermo",
      onSite: "Sul sito",
      allSent: "tutte inviate",
      toSend: (n: number) => `${n} da inviare`,
    },
    companion: {
      title: "File del gioco (v0.9)",
      intro: "Dalla versione 0.9 Origins TCG scrive un registro della partita e lo stato dello schermo per i programmi come questo, quando un piccolo file nella sua cartella dei dati li accende (CompanionFiles.ini). L'app scrive quel file per te: giocate, esiti e mazzo arrivano allora direttamente dal gioco, senza lo scanner dello schermo. Il gioco non viene mai toccato.",
      switch: "Accendi i file del gioco",
      on: "Il gioco li sta scrivendo",
      off: "Il gioco dice che sono spenti: partono dalla prossima partita",
      none: "Il tuo gioco non li scrive ancora (prima della 0.9): lo scanner dello schermo lavora come sempre",
      hideHand: "Nascondi la mia mano agli spettatori",
      hideHandNote: "Con l'estensione Twitch di OriginsMeta chi guarda non vede le carte che hai in mano.",
    },
    scannerStandby: "In pausa: il gioco scrive il registro della partita, lo scanner non serve",
    tour: {
      next: "Avanti",
      prev: "Indietro",
      skip: "Salta",
      done: "Inizia",
      again: "Rivedi il tutorial",
      steps: [
        { title: "Benvenuto in OriginsMeta Tracker", text: ["L'app registra da sola le tue partite di Origins TCG: esito, mazzo, round e carte giocate, pochi secondi dopo la fine.", "Non tocca mai il gioco: legge i file che il gioco salva su questo PC e, con lo scanner, la sua finestra."] },
        { title: "Il tuo account", text: ["In Setup trovi il tuo account OriginsMeta: le partite ancora da inviare e l'ultimo invio.", "Le tue partite arrivano sul sito: vedi le tue statistiche e i mazzi della community prendono il loro win rate."] },
        { title: "Lo scanner dello schermo", text: ["Guarda solo la finestra del gioco e legge le carte sul tabellone, la tua mano, il mana e l'esito della partita.", "Le immagini restano su questo PC: al sito vanno solo gli id delle carte. Lo spegni qui, in Setup."] },
        { title: "I pannelli sopra il gioco", text: ["A sinistra il tuo mazzo: il numero su ogni carta dice quante copie restano nel mazzo, il bordo menta segna le carte che hai in mano. Lo allarghi dalla maniglia in basso a destra e lo chiudi con la X sulla linguetta.", "In alto a destra le carte dell'avversario: la sua Leggendaria e le carte che ha giocato.", "Trascinali dove vuoi; lo stile lo scegli con “Crea il tuo layout”, li riaccendi qui, in Setup."] },
        { title: "Setup e pagina principale", text: ["La pagina principale mostra solo il tuo gioco: mazzo, partite ed esiti. Account, scanner, pannelli e opzioni dell'app stanno dietro il tasto Setup, qui in alto.", "La X di questa finestra chiude l'app: per tenerla accesa riducila a icona. L'icona vicino all'orologio di Windows la riapre, e il tutorial lo rivedi da Setup."] },
      ],
    },
    oppObs: "Carte dell'avversario per OBS",
    deckObs: "Deck tracker per OBS",
    session: "Sessione",
    sessionSince: (t: string) => `dalle ${t}`,
    newSession: "Nuova sessione",
    obs: "Sorgente per OBS",
    obsHow: "In OBS aggiungi una sorgente Browser con questo indirizzo: funziona su questo PC finché l'app è aperta.",
    obsH: "Orizzontale",
    obsV: "Verticale",
    obsOff: "La sorgente per OBS non è partita: un altro programma usa le sue porte.",
    win: "vittoria",
    loss: "sconfitta",
    unknown: "?",
    noToday: "nessuna partita",
    problems: {
      noGame: "Non trovo ancora i file di Origins TCG su questo PC. L'app parte da sola appena il gioco li scrive: apri il gioco e gioca una partita.",
      badReplay: "Il replay dell'ultima partita non si legge: forse una patch ne ha cambiato il formato. La partita è salvata con esito e mazzo.",
      error: "Errore nella lettura dei file del gioco: riprovo fra poco.",
    },
  },
  es: {
    listening: "Registrando tus partidas",
    setup: "Setup",
    layout: "Crea tu layout",
    setupIntro: "Tu cuenta de OriginsMeta, el escáner de pantalla, los paneles sobre el juego y las opciones de la app. Tu juego se queda en la página principal.",
    back: "Volver a las partidas",
    general: "App",
    waiting: "Esperando a Origins TCG",
    activeDeck: "Mazo elegido en el juego",
    noDeck: "Todavía no has elegido mazo",
    noDeckHint: "Elige un mazo en Origins TCG: aparece aquí con sus cartas.",
    yourDeck: "Tu mazo",
    today: "Hoy",
    recorded: "Partidas registradas",
    record: "Victorias–derrotas",
    winRate: "Win rate",
    byDeck: "Tus mazos",
    byDeckSub: "Partidas registradas, según el mazo que jugaste.",
    deck: "Mazo",
    games: "Partidas",
    vs: "Legendarias rivales",
    vsSub: "Resultado desde tu lado, con la Legendaria que llevabas.",
    oppLegendary: "Legendaria",
    with: "Con",
    matches: "Partidas",
    matchesSub: "De la más reciente. Abre una partida para verla ronda a ronda.",
    noMatches: "Todavía no hay partidas registradas: juega una y aparecerá aquí unos segundos después del final.",
    rounds: (n: number) => `${n} ${n === 1 ? "ronda" : "rondas"}`,
    plays: (n: number) => `${n} jugadas`,
    noReplay: "solo resultado y mazo",
    round: "Ronda",
    you: "Tú",
    opponent: "Rival",
    created: "carta creada",
    lane: (n: number) => `carril ${n}`,
    oppPlayed: "Cartas que jugó el rival",
    none: "ninguna",
    code: "Código del juego",
    copy: "Copiar",
    copied: "Copiado",
    history: "Resultados según el juego",
    historySub: (n: number, w: number) => `El juego guarda los resultados de todas tus partidas (${n}, ${w} ganadas). El tracker también recupera el resultado de las partidas jugadas con él apagado, solo victoria o derrota.`,
    missed: (n: number) => `${n} ${n === 1 ? "partida jugada" : "partidas jugadas"} con la app cerrada`,
    startup: "Inicio automático",
    start: { game: "Con el juego", off: "Nunca" },
    startNote: "Con el juego: la app no se abre al iniciar el PC. Espera invisible, sin icono, y cuando abres Origins TCG se inicia sola junto al reloj y registra tus partidas; la ventana, el overlay y los paneles se abren solo cuando abres la app.",
    dataFolder: "Abrir la carpeta de datos",
    privacy: "OriginsMeta Tracker lee los archivos que Origins TCG guarda en este PC y, con el escáner de pantalla activado, la ventana del juego; nunca toca el juego. Las imágenes de la pantalla nunca salen de este PC. Tus partidas se guardan en este PC y se envían a tu cuenta de OriginsMeta, que la app necesita para funcionar. Las imágenes de las cartas se cargan desde originsmeta.com.",
    unofficial: "OriginsMeta es un sitio fan no oficial, sin afiliación con Koin Games.",
    account: "Cuenta de OriginsMeta",
    consent:
      "Al vincularla, la app envía tus partidas a tu cuenta, también las que ya registró aquí, y entran siempre también en las estadísticas anónimas del sitio: solo números agregados, nunca quién jugó. Sin una cuenta vinculada la app no funciona.",
    openCodePage: "Crear un código en originsmeta.com",
    codeLabel: "Código de vinculación",
    link: "Vincular",
    linking: "Vinculando…",
    linkedAs: (u: string | null) => (u ? `Vinculado a @${u}` : "Vinculado a tu cuenta"),
    pending: (n: number) => (n ? `${n} ${n === 1 ? "partida" : "partidas"} por enviar` : "Todas tus partidas están en el sitio"),
    lastSync: "Último envío",
    never: "ninguno todavía",
    sending: "Enviando…",
    syncNow: "Enviar ahora",
    unlink: "Desvincular este PC",
    unlinkConfirm: "¿Desvincular este PC de tu cuenta? Las partidas ya enviadas se quedan en el sitio: puedes borrarlas desde originsmeta.com.",
    openStats: "Tus estadísticas en originsmeta.com",
    openWinrates: "Win rate en originsmeta.com",
    notPersisted: "La protección de datos de Windows no está disponible: la vinculación dura hasta que cierres la app.",
    unlinkedNotice: "El sitio desvinculó este PC (o la cuenta ya no existe): vuelve a vincularlo con un código nuevo.",
    relinkNotice: "La vinculación guardada en este PC ya no se puede leer: vuelve a vincular la app con un código nuevo.",
    lockTitle: "Vincula la app a tu cuenta de OriginsMeta",
    lockIntro: "OriginsMeta Tracker es solo para los usuarios registrados en OriginsMeta. Hasta que esté vinculada a tu cuenta, la app no lee el juego, no registra partidas y no muestra overlays.",
    step1: "Crea una cuenta gratuita en originsmeta.com, o inicia sesión.",
    signUp: "Crear una cuenta o iniciar sesión",
    step2: "Abre la página OriginsMeta Tracker de tu cuenta y pulsa “Crear un código”.",
    step3: "Escribe aquí el código y pulsa Vincular: la app arranca enseguida.",
    checking: "Comprobando la vinculación con originsmeta.com…",
    verifyOffline: "No consigo llegar a originsmeta.com para comprobar la vinculación: la app arranca en cuanto pueda. Revisa la conexión.",
    expired: (d: string) => `La app no consigue comprobar la vinculación con originsmeta.com desde el ${d}, hace más de 7 días: conéctate a internet y arranca sola.`,
    retry: "Reintentar",
    guide: "Guía paso a paso",
    offlineGrace: (d: string) => `No consigo llegar a originsmeta.com: la app sigue funcionando hasta el ${d}, luego tiene que comprobar la vinculación con el sitio.`,
    localKept: (n: number) => `${n === 1 ? "La partida ya registrada se queda" : `Las ${n} partidas ya registradas se quedan`} en este PC: ${n === 1 ? "la verás" : "las verás"} de nuevo en cuanto la app esté vinculada.`,
    linkProblems: {
      invalid_code: "Código incorrecto o caducado: crea uno nuevo en el sitio.",
      too_many_devices: "Ya tienes 10 PC vinculados: desvincula uno en el sitio.",
      unavailable: "La vinculación todavía no está disponible en el sitio.",
      offline: "No consigo llegar a originsmeta.com: revisa la conexión.",
      error: "No se pudo vincular: vuelve a intentarlo.",
    },
    syncProblems: {
      offline: "No consigo llegar a originsmeta.com: lo intento de nuevo en un momento.",
      server: "El sitio no respondió: lo intento de nuevo en un momento.",
      rate_limited: "Demasiadas partidas enviadas hoy: sigo más tarde.",
      unavailable: "El sitio todavía no está listo para recibir partidas: lo intento más tarde.",
      unlinked: "El sitio desvinculó este PC: vuelve a vincularlo con un código nuevo.",
    },
    overlay: "Overlay",
    overlayIntro: "Una ventanita sobre el juego con tu mazo, la sesión y la última partida, y el mismo recuadro para OBS. Durante la partida nunca muestra nada que el juego oculte.",
    overlayWindow: "Mostrar sobre el juego",
    overlayMove: "Moverla (mientras esté activo, los clics no pasan al juego)",
    overlayFullscreen: "Se ve sobre el juego en modo ventana o ventana sin bordes, no en pantalla completa exclusiva.",
    scannerTitle: "Escáner de pantalla",
    scannerIntro: "Desde el parche 0.7 el juego ya no guarda las repeticiones de las partidas: el escáner lee las cartas de la ventana del juego (tablero, Legendarias de la pantalla VS, maná). Solo mira la ventana de Origins TCG, nunca otras ventanas. Las imágenes se quedan en la memoria de este PC y nunca se envían: a tu cuenta solo llegan los id de las cartas. En la pantalla VS lee el nombre del rival solo para reconocer a los bots: las partidas contra bots no se registran y el nombre nunca se guarda ni se envía.",
    scannerSwitch: "Leer las cartas jugadas de la ventana del juego",
    scannerWatching: "Leyendo la ventana del juego",
    scannerWaiting: "Activado · esperando al juego",
    scannerOffNote: "Desactivado: las partidas se guardan solo con resultado y mazo, y el Deck tracker no se actualiza en vivo.",
    updateTitle: "Actualización en camino: espera para abrir el juego",
    updateDownloading: (v: string) => "Descargando la versión " + v + ". No abras todavía Origins TCG: cuando termine, la app se actualiza y se reinicia sola, y luego puedes jugar.",
    updateReady: (v: string) => "La versión " + v + " está lista. Con el juego cerrado la app se reinicia en un momento: espera para abrirlo. Si el juego ya está abierto, la app se actualiza en cuanto lo cierres.",
    updateInstalling: (v: string) => "Actualizando a la versión " + v + ": la app se reinicia en un momento. Espera para abrir el juego.",
    quitApp: "Cerrar la app",
    noticeTitle: "El escáner de pantalla está activado",
    noticeText: "Para registrar las cartas que juegas tú y tu rival, OriginsMeta Tracker lee la ventana de Origins TCG mientras juegas. Solo esa ventana, de este PC solo salen los id de las cartas y nunca los nombres de los jugadores (el nombre del rival se lee solo para saltar las partidas contra bots). Puedes desactivarlo aquí o en Setup.",
    noticeOk: "Entendido",
    noticeOff: "Desactivarlo",
    panelStyle: "Estilo de los paneles",
    panelStyleNote: "Los paneles abiertos se vuelven a abrir con el estilo nuevo; cada estilo recuerda dónde los pusiste.",
    templates: {
      classic: { name: "Clásico", text: "Tu mazo en una columna a la izquierda, con la Legendaria en franja; la Legendaria y las cartas reveladas del rival en una franja arriba a la derecha." },
      strips: { name: "Minimal", text: "Tus 12 cartas y la Legendaria en una franja abajo a la izquierda, junto a tu mano; la Legendaria y las cartas reveladas del rival en una franja arriba a la derecha." },
      columns: { name: "Estructurado", text: "A la izquierda tu mazo y las cartas que te quedan; a la derecha las cartas del rival, las que le quedan y el maná de los dos jugadores." },
      custom: { name: "Personalizado", text: "Tú eliges: disposición, cartas dibujadas o solo nombres, cartas por fila, transparencia y qué mostrar." },
    },
    customize: {
      title: "Personaliza",
      orientation: "Disposición",
      vertical: "Vertical",
      horizontal: "Horizontal",
      cards: "Cartas",
      art: "Dibujadas",
      names: "Solo nombres",
      perRow: "Cartas por fila",
      opacity: "Opacidad del fondo",
      hideOut: "Ocultar las cartas agotadas",
      me: "Tu mazo",
      opp: "Rival",
      legendary: "Legendaria",
      deckLeft: "Cartas en el mazo",
      oppLeft: "Cartas restantes",
      life: "Barreras",
      mana: "Maná y combate",
      reset: "Restablecer",
      note: "Los cambios se ven al momento en los paneles abiertos y en la fuente para OBS.",
    },
    deckTitle: "Deck tracker",
    deckIntro: "Un panel junto al juego con el mazo que elegiste: Legendaria y las 12 cartas por coste. Con el escáner de pantalla activado se actualiza en vivo durante la partida: cartas que jugaste y ronda. Un segundo panel muestra la Legendaria del rival y las cartas que revela.",
    deckWindow: "Mostrar el deck tracker",
    oppWindow: "Mostrar las cartas del rival",
    inMatch: "Mostrar los paneles solo durante la partida",
    hideStream: "Ocultar los paneles del directo",
    hideStreamNote: "OBS y las demás capturas de pantalla no graban los paneles: solo los ves tú. Úsalo con la extensión OriginsMeta Deck tracker en modo “Como la app”, que muestra los paneles a tu público.",
    inMatchNote: "Aparecen al empezar la partida y desaparecen poco después del final, también en la fuente para OBS. Con los archivos de partida del juego y el escáner de pantalla apagados, los paneles siempre quedan visibles.",
    barriers: "Mostrar las barreras",
    barriersNote: "Las tres barras con la salud de tus barreras y las del rival. Apagadas, los paneles son más bajos y la ronda pasa junto al logo, también en la fuente para OBS.",
    graveyard: "Mostrar los cementerios",
    graveyardNote: "Tu cementerio al final del panel de tu mazo, el del rival al final del suyo, también en la fuente para OBS: los personajes que el escáner ve morir y, en tu caso, las cartas que descartas. Las cartas que descarta el rival no se ven, porque su mano está boca abajo. Es una estimación y necesita el escáner de pantalla.",
    oppShort: "Rival",
    allOff: "Todo apagado",
    live: {
      inMatch: "En partida",
      ended: "Partida terminada",
      logOn: "Archivos del juego activos",
      round: (n: number) => `Ronda ${n}`,
      phases: { match_start: "Inicio de la partida", opening_hand: "Mano inicial", mulligan: "Mulligan", round_begin: "Inicio de la ronda", placement: "Colocación", reveal: "Revelación", combat: "Combate" } as Record<string, string>,
      mana: "Maná",
      towers: "Barreras",
      you: "Tú",
      opp: "Rival",
      left: (n: number) => `Tu mazo · ${n} ${n === 1 ? "restante" : "restantes"}`,
      seen: "Cartas del rival",
      noneSeen: "Todavía no ha revelado cartas",
      fromLog: "del registro de la partida del juego",
      fromScanner: "del escáner de pantalla",
      onSite: "En la web",
      allSent: "todas enviadas",
      toSend: (n: number) => `${n} por enviar`,
    },
    companion: {
      title: "Archivos del juego (v0.9)",
      intro: "Desde la versión 0.9 Origins TCG escribe un registro de la partida y el estado de la pantalla para programas como este, cuando un pequeño archivo en su carpeta de datos los activa (CompanionFiles.ini). La app escribe ese archivo por ti: jugadas, resultados y tu mazo llegan entonces directamente del juego, sin el escáner de pantalla. El juego nunca se toca.",
      switch: "Activar los archivos del juego",
      on: "El juego los está escribiendo",
      off: "El juego dice que están desactivados: empiezan en tu próxima partida",
      none: "Tu juego todavía no los escribe (antes de la 0.9): el escáner de pantalla funciona como siempre",
      hideHand: "Ocultar mi mano a los espectadores",
      hideHandNote: "Con la extensión de Twitch de OriginsMeta, quien mira no ve las cartas de tu mano.",
    },
    scannerStandby: "En pausa: el juego escribe el registro de la partida, el escáner no hace falta",
    tour: {
      next: "Siguiente",
      prev: "Atrás",
      skip: "Saltar",
      done: "Empezar",
      again: "Volver a ver el tutorial",
      steps: [
        { title: "Te damos la bienvenida a OriginsMeta Tracker", text: ["La app registra sola tus partidas de Origins TCG: resultado, mazo, rondas y cartas jugadas, pocos segundos después del final.", "Nunca toca el juego: lee los archivos que el juego guarda en este PC y, con el escáner, su ventana."] },
        { title: "Tu cuenta", text: ["En Setup encuentras tu cuenta de OriginsMeta: las partidas que faltan por enviar y el último envío.", "Tus partidas llegan al sitio: ves tus estadísticas y los mazos de la comunidad reciben su win rate."] },
        { title: "El escáner de pantalla", text: ["Solo mira la ventana del juego y lee las cartas del tablero, tu mano, el maná y el resultado de la partida.", "Las imágenes se quedan en este PC: al sitio solo van los id de las cartas. Lo apagas aquí, en Setup."] },
        { title: "Los paneles sobre el juego", text: ["A la izquierda, tu mazo: el número de cada carta indica cuántas copias quedan en el mazo, y el borde menta marca las cartas de tu mano. Lo ensanchas con el tirador de abajo a la derecha y lo cierras con la X de la pestaña.", "Arriba a la derecha, las cartas del rival: su Legendaria y las cartas que jugó.", "Arrástralos donde quieras; eliges su estilo con “Crea tu layout” y los vuelves a activar aquí, en Setup."] },
        { title: "Setup y página principal", text: ["La página principal solo muestra tu juego: mazo, partidas y resultados. La cuenta, el escáner, los paneles y las opciones de la app están detrás del botón Setup, aquí arriba.", "La X de esta ventana cierra la app: minimízala para que siga abierta. El icono junto al reloj de Windows la vuelve a abrir, y el tutorial lo vuelves a ver desde Setup."] },
      ],
    },
    oppObs: "Cartas del rival para OBS",
    deckObs: "Deck tracker para OBS",
    session: "Sesión",
    sessionSince: (t: string) => `desde las ${t}`,
    newSession: "Nueva sesión",
    obs: "Fuente para OBS",
    obsHow: "En OBS, añade una fuente de Navegador con esta dirección: funciona en este PC mientras la app esté abierta.",
    obsH: "Horizontal",
    obsV: "Vertical",
    obsOff: "La fuente para OBS no pudo arrancar: otro programa usa sus puertos.",
    win: "victoria",
    loss: "derrota",
    unknown: "?",
    noToday: "ninguna partida",
    problems: {
      noGame: "Todavía no encuentro los archivos de Origins TCG en este PC. La app empieza sola en cuanto el juego los escribe: abre el juego y juega una partida.",
      badReplay: "No se puede leer la repetición de la última partida: quizá un parche cambió su formato. La partida se guarda con su resultado y su mazo.",
      error: "Error al leer los archivos del juego: vuelvo a intentarlo en un momento.",
    },
  },
} as const;
const L = LABELS[lang];

/* ---------- aiuti ---------- */

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const SITE = "https://originsmeta.com";
// le chiavi del file del gioco possono avere la variante (C00176_MC_V00000); la tabella delle carte no
const card = (key: string | null) => (key ? CARDS[key.replace(/_V\d+$/, "")] : undefined);

/**
 * Una carta intera, come .card-tile del sito in piccolo: immagine del sito (mai ritagliata), gemma del mana in alto a
 * sinistra, stella delle Leggendarie in alto a destra, cornice dorata per le Leggendarie. Sotto i 40 px resta solo la
 * carta (`tiny`). Link alla scheda sul sito per le carte giocabili (`link: false` dove il clic serve ad altro); il clic
 * passa dal processo principale.
 */
function cardArt(key: string | null, width: number, opts: { mana?: boolean; link?: boolean } = {}) {
  const c = card(key);
  const name = c?.n ?? L.created;
  const tiny = width < 40;
  const cls = `cardimg${c?.l ? " is-legendary" : ""}${c ? "" : " noimg"}${tiny ? " tiny" : ""}`;
  const inner =
    (c ? `<img src="${SITE}/cards/${esc(c.s)}.webp" alt="" loading="lazy" draggable="false" />` : "") +
    `<span class="fallback">${esc(name)}</span>` +
    (opts.mana !== false && c?.m != null ? `<span class="mana">${c.m}</span>` : "") +
    (c?.l ? '<span class="cstar" aria-hidden="true">★</span>' : "");
  // `data-gc-key` (13/11/2026): al passaggio del mouse la carta del gioco accanto (../overlay/cardPeek.ts)
  const gcKey = c && key && /^C\d{5}_[A-Z]{2}(?:_V\d+)?$/.test(key) ? ` data-gc-key="${esc(key)}"` : "";
  const attrs = `class="${cls}" style="--w:${width}px" title="${esc(name)}"${gcKey}`;
  return c?.a && opts.link !== false ? `<a ${attrs} href="${SITE}/${lang}/cards/${esc(c.s)}" data-link aria-label="${esc(name)}">${inner}</a>` : `<span ${attrs} role="img" aria-label="${esc(name)}">${inner}</span>`;
}
/** Le carte di un mazzo nell'ordine del sito: la Leggendaria per prima, poi per costo e per nome. */
const sortCards = (keys: readonly string[]) =>
  [...keys].sort((a, b) => {
    const ca = card(a);
    const cb = card(b);
    return (cb?.l ?? 0) - (ca?.l ?? 0) || (ca?.m ?? 99) - (cb?.m ?? 99) || (ca?.n ?? a).localeCompare(cb?.n ?? b);
  });
const deckStrip = (keys: readonly string[], width: number) => `<div class="deckstrip">${sortCards(keys).map((k) => cardArt(k, width)).join("")}</div>`;
const pct = (w: number, n: number) => (n ? Math.round((100 * w) / n) : 0);
const star = (key: string | null) => (card(key)?.l ? '<span class="star" aria-hidden="true">★</span>' : "");
const gem = (key: string | null) => `<span class="gem">${card(key)?.m ?? "?"}</span>`;
const cardName = (key: string | null) => {
  if (!key) return `<span class="gen">${esc(L.created)}</span>`;
  const c = card(key);
  if (!c) return esc(key);
  // un link vero (va a capo con il testo); il clic lo apre nel browser predefinito attraverso il processo principale
  return c.a ? `<a href="https://originsmeta.com/${lang}/cards/${esc(c.s)}" data-link>${esc(c.n)}</a>` : esc(c.n);
};
const resChip = (r: TrackedMatch["result"]) => (r === "W" ? `<span class="res W" title="${esc(L.win)}">${lang === "en" ? "W" : "V"}</span>` : r === "L" ? `<span class="res L" title="${esc(L.loss)}">${lang === "en" ? "L" : lang === "it" ? "S" : "D"}</span>` : `<span class="res X">${L.unknown}</span>`);
const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString(lang === "en" ? "en-GB" : lang, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—");
const deckLabel = (m: TrackedMatch) => m.deck.name ?? card(m.deck.legendary)?.n ?? "?";

function groupBy<T>(list: T[], keyOf: (x: T) => string) {
  const map = new Map<string, T[]>();
  for (const x of list) map.set(keyOf(x), [...(map.get(keyOf(x)) ?? []), x]);
  return [...map.entries()].sort((a, b) => b[1].length - a[1].length);
}
const wl = (list: TrackedMatch[]) => {
  const w = list.filter((m) => m.result === "W").length;
  const l = list.filter((m) => m.result === "L").length;
  return { w, l, n: list.length };
};

/* ---------- parti della pagina ---------- */

function top(s: AppState) {
  const ok = s.status.cache;
  // 19/11/2026: in partita lo dice la testata (con il round); con il registro della v0.9 "file del gioco attivi"
  const lv = s.live?.live ?? null;
  const logOn = s.companion.on && s.companion.matchLog === "on";
  const pillText = lv?.inMatch ? `${L.live.inMatch}${lv.round ? ` · ${L.live.round(lv.round)}` : ""}` : logOn ? L.live.logOn : ok ? L.listening : L.waiting;
  const pillCls = lv?.inMatch ? "live" : logOn || ok ? "ok" : "wait";
  const pill = s.access.open ? `<span class="pill ${pillCls}"><span>${esc(pillText)}</span></span>` : "";
  // Setup (0.4.1): dalla pagina principale si apre, da Setup si torna alle partite; con l'app bloccata non c'è
  const nav = !s.access.open ? "" : page === "main" ? `<button type="button" class="btn btn-setup" id="open-setup">${GEAR}<span>${esc(L.setup)}</span></button>` : `<button type="button" class="btn" id="close-setup">${esc(L.back)}</button>`;
  return `<header class="top">
      <h1 class="brand"><img class="wordmark" src="logo-originsmeta.webp" srcset="logo-originsmeta-sm.webp 320w, logo-originsmeta.webp 640w" sizes="143px" width="143" height="44" alt="OriginsMeta" draggable="false" /><span class="tag">Tracker</span></h1>
      <span class="top-right">${pill}${nav}<button type="button" class="btn" id="quit-app">${esc(L.quitApp)}</button></span>
    </header>
    ${s.access.open && s.status.problem && !logOn ? `<p class="problem">${esc(L.problems[s.status.problem])}</p>` : ""}`;
}

/**
 * "Crea il tuo layout" (12/10/2026 sera, Pierluigi: "sul main il pulsante opzioni deve essere messo sulla destra del
 * nome del mazzo e si deve chiamare 'crea il tuo layout', ben visibile"): apre Setup sulla scelta dello stile dei
 * pannelli (`pendingScroll`). Setup resta anche nella testata, per account, scanner e opzioni dell'app.
 */
const layoutButton = `<button type="button" class="btn btn-primary btn-layout" data-open-layout>${esc(L.layout)}</button>`;
let pendingScroll: string | null = null;

/**
 * La partita dal vivo (Tracker V2.0, 19/11/2026, stile del gioco scelto da Pierluigi: "A, stile del gioco"): round e
 * fase, mana dei due, torri, luoghi, le mie carte con le copie ancora nel mazzo e le carte rivelate dall'avversario. Dal
 * registro della v0.9 (o dallo scanner con il gioco 0.8); accanto la giornata. Al posto del mazzo scelto finché la partita
 * è in corso o finita da poco.
 */
function liveHero(s: AppState) {
  const v = s.live;
  const lv = v?.live;
  if (!v || !lv) return "";
  const phase = lv.phase ? (L.live.phases[lv.phase] ?? null) : null;
  const title = lv.inMatch ? `${lv.round ? L.live.round(lv.round) : L.live.inMatch}${phase ? ` · ${phase}` : ""}` : L.live.ended;
  const deckName = v.deck?.name ?? v.deck?.legendary?.name ?? "";
  const mana = (m: { current: number; max: number } | null) => (m ? `<b>${m.current}</b>/${m.max}` : "–");
  // barre in scala sulla vita più alta della partita: 20 all'inizio, 40 per una torre rievocata (evento `tower`, build 400)
  const towerMax = Math.max(20, ...(lv.towers ? [...lv.towers.me, ...lv.towers.opp] : []));
  const towerRow = (label: string, list: number[], cls: string) =>
    `<div class="towers"><span class="t-lbl">${esc(label)}</span>${list.map((h) => `<span class="tbar ${cls}" title="${h}"><i style="width:${Math.max(0, Math.min(100, (h / towerMax) * 100))}%"></i><b>${h}</b></span>`).join("")}</div>`;
  const towers = lv.towers && (lv.towers.me.length || lv.towers.opp.length) ? `<div class="tower-box"><p class="t-lbl">${esc(L.live.towers)}</p>${towerRow(L.live.you, lv.towers.me, "me")}${towerRow(L.live.opp, lv.towers.opp, "opp")}</div>` : "";
  const locs = (lv.locations ?? []).some((l) => l && l.name)
    ? `<div class="locs">${(lv.locations ?? []).map((l) => (l && l.name ? `<div class="loc"><b>${esc(l.name)}</b><span>${esc(l.text)}</span></div>` : `<div class="loc empty-loc"><b>?</b></div>`)).join("")}</div>`
    : "";
  const deckCards = v.deck ? [...(v.deck.legendary ? [v.deck.legendary] : []), ...v.deck.cards] : [];
  const mine = deckCards
    .map((c) => {
      const left = Math.max(0, c.copies - c.drawn);
      return `<span class="mini${left === 0 ? " out" : ""}">${cardArt(c.key, 44, { link: false })}<b class="left">${left}</b></span>`;
    })
    .join("");
  const seen = lv.opponent.seen.map((c) => `<span class="mini">${cardArt(c.key, 46, { link: false })}${c.copies > 1 ? `<b class="left opp">×${c.copies}</b>` : ""}</span>`).join("");
  const today = new Date().toDateString();
  const t = wl(s.matches.filter((m) => m.endedAt && new Date(m.endedAt).toDateString() === today));
  const all = wl(s.matches);
  const pending = s.account.pending;
  return `<div class="live-grid">
    <section class="panel live-hero${lv.inMatch ? " is-live" : ""}" aria-label="${esc(title)}">
      <div class="live-head"><h2 class="live-title">${esc(title)}</h2><span class="live-sub">${esc(deckName)}${deckName ? " · " : ""}${esc(lv.source === "log" ? L.live.fromLog : L.live.fromScanner)}</span>${layoutButton}</div>
      <div class="vs">
        <div class="side me">${v.deck?.legendary ? cardArt(v.deck.legendary.key, 118) : `<span class="empty-card" aria-hidden="true">?</span>`}<span class="who">${esc(L.live.you)}</span></div>
        <div class="mid">
          <div class="mana-row"><span class="mana-v me">${mana(lv.mana.me)}</span><span class="t-lbl">${esc(L.live.mana)}</span><span class="mana-v opp">${mana(lv.mana.opp)}</span></div>
          ${towers}
          ${locs}
        </div>
        <div class="side opp">${lv.opponent.legendary ? cardArt(lv.opponent.legendary.key, 118) : `<span class="empty-card" aria-hidden="true">?</span>`}<span class="who">${esc(L.live.opp)}</span></div>
      </div>
      ${deckCards.length ? `<p class="t-lbl">${esc(L.live.left(lv.deckLeft ?? deckCards.reduce((n, c) => n + Math.max(0, c.copies - c.drawn), 0)))}</p><div class="minis">${mine}</div>` : ""}
      <p class="t-lbl">${esc(L.live.seen)}</p>
      ${seen ? `<div class="minis">${seen}</div>` : `<p class="sub">${esc(L.live.noneSeen)}</p>`}
    </section>
    <aside class="panel today-box">
      <p class="t-lbl">${esc(L.today)}</p>
      <p class="big">${t.n ? `${t.w}–${t.l}` : "—"}</p>
      <dl class="kv">
        <dt>${esc(L.winRate)}</dt><dd>${all.n ? `${pct(all.w, all.n)}%` : "—"}</dd>
        <dt>${esc(L.recorded)}</dt><dd>${all.n} · ${all.w}–${all.l}</dd>
        <dt>${esc(L.live.onSite)}</dt><dd>${s.account.linked ? esc(pending ? L.live.toSend(pending) : L.live.allSent) : "—"}</dd>
      </dl>
      ${s.matches.length ? `<p class="t-lbl recent-lbl">${esc(L.matches)}</p><ul class="recent">${s.matches
        .slice(0, 6)
        .map((m) => `<li>${resChip(m.result)}${cardArt(m.opponent?.legendary ?? null, 24, { link: false })}<span>${star(m.opponent?.legendary ?? null)}${esc(card(m.opponent?.legendary ?? null)?.n ?? "—")}</span></li>`)
        .join("")}</ul>` : ""}
    </aside>
  </div>`;
}

/** Il mazzo scelto adesso nel gioco, in grande: la Leggendaria intera, i numeri e le altre 12 carte. */
function hero(s: AppState) {
  const all = wl(s.matches);
  const today = new Date().toDateString();
  const t = wl(s.matches.filter((m) => m.endedAt && new Date(m.endedAt).toDateString() === today));
  const d = s.activeDeck;
  const legendary = card(d?.legendary ?? null);
  const others = d ? d.cards.filter((k) => !card(k)?.l) : [];
  return `<section class="panel hero" aria-label="${esc(L.activeDeck)}">
      <div class="hero-card">${d?.legendary ? cardArt(d.legendary, 148) : `<span class="empty-card" aria-hidden="true">?</span>`}</div>
      <div class="hero-main">
        <p class="kicker">${esc(L.activeDeck)}</p>
        <div class="deck-title"><h2 class="deck-name">${esc(d ? (d.name ?? legendary?.n ?? "?") : L.noDeck)}</h2>${layoutButton}</div>
        ${d ? (legendary && d.name ? `<p class="deck-leg">${star(d.legendary)}${esc(legendary.n)}</p>` : "") : `<p class="sub">${esc(L.noDeckHint)}</p>`}
        <div class="tiles">
          <div class="tile"><span class="v">${t.n ? `${t.w}–${t.l}` : "—"}</span><span class="l">${esc(L.today)}${t.n ? "" : ` · ${esc(L.noToday)}`}</span></div>
          <div class="tile"><span class="v">${all.n}</span><span class="l">${esc(L.recorded)} · ${all.w}–${all.l}</span></div>
          <div class="tile"><span class="v rate">${all.n ? `${pct(all.w, all.n)}%` : "—"}</span><span class="l">${esc(L.winRate)}</span></div>
        </div>
        ${others.length ? deckStrip(others, 56) : ""}
      </div>
    </section>`;
}

function decks(s: AppState) {
  const rows = groupBy(s.matches, deckLabel).map(([name, list]) => {
    const r = wl(list);
    const legendary = list[0].deck.legendary;
    const rate = pct(r.w, r.n);
    return `<tr><td><span class="name">${cardArt(legendary, 30)}<span>${star(legendary)}${esc(name)}</span></span></td><td class="num">${r.n} · ${r.w}–${r.l}</td><td><span class="bar"><i style="width:${Math.max(rate, 2)}px"></i><b>${rate}%</b></span></td></tr>`;
  });
  return `<section class="panel"><h2>${esc(L.byDeck)}</h2><p class="sub">${esc(L.byDeckSub)}</p>
      ${rows.length ? `<div class="scroll"><table><thead><tr><th>${esc(L.deck)}</th><th class="num">${esc(L.games)}</th><th>${esc(L.winRate)}</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>` : `<p class="empty">—</p>`}
    </section>`;
}

function opponents(s: AppState) {
  const withOpp = s.matches.filter((m) => m.opponent?.legendary);
  const rows = groupBy(withOpp, (m) => m.opponent!.legendary!).map(([key, list]) => {
    const r = wl(list);
    const mine = groupBy(list, (m) => m.deck.legendary ?? "?").map(([k, sub]) => {
      const x = wl(sub);
      return `${esc(card(k)?.n ?? k)} ${x.w}–${x.l}`;
    });
    return `<tr><td><span class="name">${cardArt(key, 30)}<span>${star(key)}${cardName(key)}</span></span></td><td class="num">${r.w}–${r.l}</td><td class="sub">${mine.join("<br>")}</td></tr>`;
  });
  return `<section class="panel"><h2>${esc(L.vs)}</h2><p class="sub">${esc(L.vsSub)}</p>
      ${rows.length ? `<div class="scroll"><table><thead><tr><th>${esc(L.oppLegendary)}</th><th class="num">${lang === "en" ? "W–L" : lang === "it" ? "V–S" : "V–D"}</th><th>${esc(L.with)}</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>` : `<p class="empty">—</p>`}
    </section>`;
}

const openMatches = new Set<string>();
// la partita più recente è aperta finché il giocatore non apre o chiude qualcosa da sé
let userToggled = false;

function matchRow(m: TrackedMatch, index: number) {
  const rounds = m.turns ?? 0;
  const cell = (t: number, me: boolean) => {
    const ps = m.plays.filter((p) => p.turn === t && p.me === me);
    if (!ps.length) return `<td class="none"></td>`;
    return `<td class="${me ? "me" : "opp"}">${ps.map((p) => `<span class="play">${gem(p.card)}${star(p.card)}${cardName(p.card)}${p.lane === null ? "" : `<span class="lane-tag">${esc(L.lane(p.lane + 1))}</span>`}</span>`).join("")}</td>`;
  };
  const oppPlayed = [...new Set(m.plays.filter((p) => !p.me && p.card).map((p) => p.card as string))];
  const nums = Array.from({ length: rounds }, (_, i) => i + 1);
  const opp = m.opponent?.legendary ?? null;
  const open = openMatches.has(m.id) || (!userToggled && index === 0);
  // nel riepilogo la carta non è un link: un clic lì apre la partita
  const thumb = (key: string | null) => cardArt(key, 30, { link: false });
  return `<details class="match" data-id="${esc(m.id)}"${open ? " open" : ""}>
      <summary><span class="m-when">${esc(when(m.endedAt))}</span><span class="m-title">${resChip(m.result)}<span class="m-side">${thumb(m.deck.legendary)}<span>${star(m.deck.legendary)}${esc(deckLabel(m))}</span></span>${opp ? `<span class="vs">vs</span><span class="m-side">${thumb(opp)}<span>${star(opp)}${esc(card(opp)?.n ?? opp)}</span></span>` : ""}</span><span class="m-meta">${m.turns ? `${esc(L.rounds(m.turns))} · ${esc(L.plays(m.plays.length))}` : esc(L.noReplay)}</span></summary>
      <div class="m-body">
        ${rounds ? `<div class="scroll"><table class="timeline"><thead><tr><th class="who">${esc(L.round)}</th>${nums.map((t) => `<th>${t}</th>`).join("")}</tr></thead><tbody><tr><th class="who">${esc(L.you)}</th>${nums.map((t) => cell(t, true)).join("")}</tr><tr><th class="who">${esc(L.opponent)}</th>${nums.map((t) => cell(t, false)).join("")}</tr></tbody></table></div>` : ""}
        ${m.opponent ? `<div><p class="sub">${esc(L.oppPlayed)}</p><div class="chips">${oppPlayed.length ? oppPlayed.map((k) => `<span class="chip">${gem(k)}${star(k)}${esc(card(k)?.n ?? k)}</span>`).join("") : `<span class="sub">${esc(L.none)}</span>`}</div></div>` : ""}
        ${m.deck.cards.length ? `<div><p class="sub">${esc(L.yourDeck)}</p>${deckStrip(m.deck.cards, 52)}</div>` : ""}
        ${m.deck.code ? `<div class="row"><span class="sub">${esc(L.code)}</span><code class="code">${esc(m.deck.code)}</code><button type="button" class="btn" data-copy="${esc(m.deck.code)}">${esc(L.copy)}</button></div>` : ""}
      </div>
    </details>`;
}

function matches(s: AppState) {
  return `<section class="panel"><h2>${esc(L.matches)}</h2><p class="sub">${esc(L.matchesSub)}</p>
      ${s.matches.length ? `<div class="matches">${s.matches.map(matchRow).join("")}</div>` : `<p class="empty">${esc(L.noMatches)}</p>`}
    </section>`;
}

function history(s: AppState) {
  if (!s.history) return "";
  const chronological = [...s.history].reverse();
  const w = chronological.filter((r) => r === "W").length;
  const missed = s.missed.length;
  return `<section class="panel"><h2>${esc(L.history)}</h2><p class="sub">${esc(L.historySub(chronological.length, w))}</p>
      <div class="strip">${chronological.map((r) => resChip(r === "W" || r === "L" ? r : null)).join("")}</div>
      ${missed ? `<p class="sub">${esc(L.missed(missed))}</p>` : ""}
    </section>`;
}

/* ---------- account OriginsMeta (Fase 3) e overlay (Fase 4) ---------- */

// stato solo dell'interfaccia: il collegamento in corso e il suo ultimo errore
let linkBusy = false;
let linkError: LinkProblem | null = null;
const SYNC_PROBLEMS: Record<SyncProblem, string> = L.syncProblems;
const clock = (iso: string) => new Date(iso).toLocaleTimeString(lang === "en" ? "en-GB" : lang, { hour: "2-digit", minute: "2-digit" });

const codeUrl = `https://originsmeta.com/${lang}/account/tracker`;
// iscrizione e accesso sono la stessa pagina del sito (accesso senza password); dopo si torna al codice
const loginUrl = `https://originsmeta.com/${lang}/login?next=${encodeURIComponent(`/${lang}/account/tracker`)}`;
// la guida all'installazione sulla pagina dell'app del sito, con l'ancora nella lingua
const guideUrl = `https://originsmeta.com/${lang}/tracker#${({ en: "install", it: "installazione", es: "instalacion" } as const)[lang]}`;
const day = (iso: string) => new Date(iso).toLocaleDateString(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "long", year: "numeric" });

/**
 * Setup (0.4.1, 12/10/2026, Pierluigi: "nella main app, le opzioni devono essere raggiungibili attraverso tasto setup,
 * nella pagina principale solo i dati del gioco"): account, scanner dello schermo, pannelli sopra il gioco e opzioni
 * dell'app stanno in una pagina a parte, aperta dal tasto Setup della testata; la pagina principale tiene solo mazzo,
 * numeri, partite ed esiti. In Setup ogni riquadro è aperto, con il titolo e una riga di stato (le tendine del 12/10
 * servivano a lasciare salire le statistiche, che ora hanno la pagina tutta per loro). La pagina non si ricorda: a ogni
 * avvio si parte dalle partite.
 */
type Page = "main" | "setup";
// "#setup" solo dagli screenshot di verifica (--capture-setup)
let page: Page = location.hash === "#setup" ? "setup" : "main";
const GEAR = '<svg class="gear" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.5 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1L11 21h4l.4-2.9a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" /></svg>';
function section(id: string, title: string, status: string, body: string) {
  return `<section class="panel setup-box" id="${id}">
      <div class="box-head"><h2>${esc(title)}</h2>${status ? `<span class="box-status">${esc(status)}</span>` : ""}</div>
      ${body}
    </section>`;
}

/** Il pannello dell'account con l'app sbloccata (0.4.0: sbloccata vuol dire sempre collegata). */
function accountPanel(s: AppState) {
  const a = s.account;
  const offline = s.access.offline && s.access.graceUntil ? L.offlineGrace(day(s.access.graceUntil)) : null;
  return section("account", L.account, `${L.linkedAs(a.username)}${a.pending ? ` · ${L.pending(a.pending)}` : ""}`, `
      <p><span class="linked">${esc(L.linkedAs(a.username))}</span></p>
      <p class="sub">${esc(a.running ? L.sending : L.pending(a.pending))} · ${esc(L.lastSync)}: ${esc(a.lastSyncAt ? when(a.lastSyncAt) : L.never)}</p>
      ${offline ? `<p class="problem">${esc(offline)}</p>` : a.problem && a.problem !== "unlinked" ? `<p class="problem">${esc(SYNC_PROBLEMS[a.problem])}</p>` : ""}
      ${a.persisted ? "" : `<p class="fine">${esc(L.notPersisted)}</p>`}
      <div class="row">
        <button type="button" class="btn btn-primary" id="sync-now"${a.running || !a.pending ? " disabled" : ""}>${esc(L.syncNow)}</button>
        <a href="${codeUrl}" data-link>${esc(L.openStats)}</a>
        <a href="https://originsmeta.com/${lang}/analytics" data-link>${esc(L.openWinrates)}</a>
        <button type="button" class="link" id="unlink">${esc(L.unlink)}</button>
      </div>`);
}

/**
 * Un problema dell'account sulla pagina principale (0.4.1): l'account sta in Setup, ma il sito che non risponde o
 * l'invio fermo li deve vedere anche chi non apre Setup; il tasto porta lì.
 */
function accountAlert(s: AppState) {
  const a = s.account;
  const text = s.access.offline && s.access.graceUntil ? L.offlineGrace(day(s.access.graceUntil)) : a.problem && a.problem !== "unlinked" ? SYNC_PROBLEMS[a.problem] : "";
  return text ? `<p class="problem">${esc(text)} <button type="button" class="link" data-open-setup>${esc(L.setup)}</button></p>` : "";
}

/**
 * Schermata di blocco (0.4.0, 12/10/2026): l'app senza un collegamento verificato. Mai collegata, scollegata o con il
 * collegamento illeggibile: i tre passi e il modulo del codice. Collegata ma da verificare o oltre la tolleranza: lo
 * stato della verifica, "Riprova" e "Scollega questo PC" (per collegare un altro account). Niente tendine né tutorial.
 */
function lockScreen(s: AppState) {
  const x = s.access;
  const a = s.account;
  const linked = x.reason === "verify" || x.reason === "expired";
  const notice =
    x.reason === "unlinked" ? L.unlinkedNotice
    : x.reason === "relink" ? L.relinkNotice
    : x.checking ? L.checking
    : x.reason === "expired" ? L.expired(x.verifiedAt ? day(x.verifiedAt) : "—")
    : x.reason === "verify" && x.offline ? L.verifyOffline
    : x.reason === "verify" ? L.checking
    : "";
  const body = linked
    ? `<p><span class="linked">${esc(L.linkedAs(a.username))}</span></p>
        <div class="row">
          <button type="button" class="btn btn-primary" id="verify-now"${x.checking ? " disabled" : ""}>${esc(L.retry)}</button>
          <button type="button" class="link" id="unlink">${esc(L.unlink)}</button>
        </div>`
    : `<ol class="steps">
          <li>${esc(L.step1)} <a href="${loginUrl}" data-link>${esc(L.signUp)}</a></li>
          <li>${esc(L.step2)} <a href="${codeUrl}" data-link>${esc(L.openCodePage)}</a></li>
          <li>${esc(L.step3)}</li>
        </ol>
        <form id="link-form" class="row" autocomplete="off">
          <label class="field"><span>${esc(L.codeLabel)}</span><input id="link-code" name="code" spellcheck="false" maxlength="20" placeholder="ABCD-EFGH" /></label>
          <button type="submit" class="btn btn-primary"${linkBusy ? " disabled" : ""}>${esc(linkBusy ? L.linking : L.link)}</button>
        </form>
        ${linkError ? `<p class="problem">${esc(L.linkProblems[linkError])}</p>` : ""}
        <p class="fine">${esc(L.consent)}</p>`;
  return `<section class="panel lock" id="account"><h2>${esc(L.lockTitle)}</h2>
      <p class="sub">${esc(L.lockIntro)}</p>
      ${notice ? `<p class="problem" role="status">${esc(notice)}</p>` : ""}
      ${body}
      ${x.localMatches ? `<p class="fine">${esc(L.localKept(x.localMatches))}</p>` : ""}
      <p class="fine"><a href="${guideUrl}" data-link>${esc(L.guide)}</a></p>
    </section>`;
}

/**
 * Aggiornamento automatico in corso (11/10/2026), nessun tasto (l'app fa da sola). Dal 12/10/2026 sera un riquadro in
 * evidenza, in cima a ogni pagina (Pierluigi: "un avviso sulla main nel momento che c'è una nuova versione di aspettare
 * a lanciare il game per fine aggiornamento"): l'app si installa solo a gioco chiuso (updater.ts), quindi chi apre il
 * gioco durante il download rimanda l'aggiornamento a quando lo chiude.
 */
function updateNotice(s: AppState) {
  const u = s.update;
  if (!u || !u.version || u.state === "idle" || u.state === "error") return "";
  const text = u.state === "downloading" ? L.updateDownloading(u.version) : u.state === "ready" ? L.updateReady(u.version) : L.updateInstalling(u.version);
  return `<section class="notice update" role="status"><h2>${esc(L.updateTitle)}</h2><p>${esc(text)}</p></section>`;
}

/**
 * File del gioco della v0.9 (Tracker V2.0, 19/11/2026): l'interruttore di CompanionFiles.ini (prima solo nel menu
 * dell'icona), che cosa dice il gioco in Player.log e, per l'estensione Twitch, la mano nascosta agli spettatori.
 */
function companionPanel(s: AppState) {
  const c = s.companion;
  const st = c.matchLog === "on" ? L.companion.on : c.matchLog === "off" ? L.companion.off : L.companion.none;
  return section("companion", L.companion.title, st, `<p class="sub">${esc(L.companion.intro)}</p>
      <div class="row"><label class="switch"><input type="checkbox" id="companion-on"${c.on ? " checked" : ""} /> ${esc(L.companion.switch)}</label></div>
      <p class="fine${c.matchLog === "on" ? " live" : ""}">${esc(st)}</p>
      <div class="row"><label class="switch"><input type="checkbox" id="stream-hide-hand"${s.stream.hideHand ? " checked" : ""} /> ${esc(L.companion.hideHand)}</label></div>
      <p class="fine">${esc(L.companion.hideHandNote)}</p>`);
}

/** Avviso del primo avvio: lo scanner è acceso (0.3.0, 10/10/2026), che cosa fa e come si spegne. */
function scannerNotice(s: AppState) {
  if (!s.scanner.on || s.scanner.noticeSeen) return "";
  return `<section class="notice" role="status">
      <h2>${esc(L.noticeTitle)}</h2>
      <p>${esc(L.noticeText)}</p>
      <div class="row"><button type="button" class="btn btn-primary" id="scan-ok">${esc(L.noticeOk)}</button><button type="button" class="btn" id="scan-off">${esc(L.noticeOff)}</button></div>
    </section>`;
}

function scannerPanel(s: AppState) {
  const sc = s.scanner;
  const state = sc.standby ? L.scannerStandby : sc.on ? (sc.capturing ? L.scannerWatching : L.scannerWaiting) : L.scannerOffNote;
  return section("scanner", L.scannerTitle, state, `<p class="sub">${esc(L.scannerIntro)}</p>
      <div class="row"><label class="switch"><input type="checkbox" id="scanner-on"${sc.on || sc.standby ? " checked" : ""} /> ${esc(L.scannerSwitch)}</label></div>
      <p class="fine${sc.on && sc.capturing ? " live" : ""}">${esc(state)}</p>`);
}

/**
 * Lo schema di un template, uno schermo in piccolo (0.4.1): in viola dove stanno i pannelli, in menta il mio mazzo e
 * in magenta quello dell'avversario, come nei disegni di Pierluigi.
 */
const TEMPLATE_SKETCH: Record<PanelTemplate, string> = {
  classic: '<rect class="me" x="1" y="6" width="9" height="20" rx="1.5"/><rect class="opp" x="43" y="1" width="20" height="6" rx="1.5"/>',
  strips: '<rect class="me" x="1" y="29" width="20" height="6" rx="1.5"/><rect class="opp" x="43" y="1" width="20" height="6" rx="1.5"/>',
  columns: '<rect class="me" x="1" y="6" width="9" height="20" rx="1.5"/><rect class="opp" x="54" y="10" width="9.5" height="17" rx="1.5"/>',
  custom: '<rect class="me" x="2" y="11" width="10" height="5" rx="1.5"/><rect class="me" x="2" y="18" width="10" height="5" rx="1.5"/><rect class="opp" x="47" y="2" width="15" height="5" rx="1.5"/><path class="pen" d="M26 31l10-10 3 3-10 10h-3z"/>',
};
const sketch = (t: PanelTemplate) => `<svg class="tpl-sketch" viewBox="0 0 64 36" aria-hidden="true"><rect class="screen" x="0.5" y="0.5" width="63" height="35" rx="3"/><rect class="board" x="14" y="9" width="38" height="18" rx="1"/>${TEMPLATE_SKETCH[t]}</svg>`;

/** La scelta del template dei pannelli: tre schede con lo schema e due righe. */
function templatePicker(current: PanelTemplate) {
  return `<fieldset class="tpl"><legend>${esc(L.panelStyle)}</legend>
      <div class="tpl-opts">${PANEL_TEMPLATES.map(
        (t) => `<label class="tpl-opt"><input type="radio" name="panel-template" value="${t}"${t === current ? " checked" : ""} />${sketch(t)}<b>${esc(L.templates[t].name)}</b><span>${esc(L.templates[t].text)}</span></label>`,
      ).join("")}</div>
      <p class="fine">${esc(L.panelStyleNote)}</p>
    </fieldset>`;
}

/**
 * Le opzioni del template personalizzato (0.4.1), sotto le schede quando è quello scelto. Ogni cambio va subito ai
 * pannelli (`setPanelCustom`); i cursori mandano ogni passo e, mentre si trascinano, la pagina non si ridisegna
 * (`holdRender`), altrimenti il cursore sparirebbe sotto il dito.
 */
function customEditor(c: PanelCustom) {
  const C = L.customize;
  const radio = (name: string, value: string, label: string, on: boolean) => `<label class="seg"><input type="radio" name="${name}" value="${value}"${on ? " checked" : ""} /><span>${esc(label)}</span></label>`;
  const check = (key: string, label: string, on: boolean) => `<label class="switch"><input type="checkbox" data-custom="${key}"${on ? " checked" : ""} /> ${esc(label)}</label>`;
  const range = (key: "perRow" | "opacity", label: string, min: number, max: number, value: number, unit: string) =>
    `<label class="range"><span>${esc(label)} <output data-out="${key}">${value}${unit}</output></span><input type="range" data-custom="${key}" min="${min}" max="${max}" value="${value}" /></label>`;
  return `<fieldset class="custom-ed"><legend>${esc(C.title)}</legend>
      <div class="ed-row"><span class="ed-label">${esc(C.orientation)}</span><span class="segs">${radio("c-orientation", "vertical", C.vertical, c.orientation === "vertical")}${radio("c-orientation", "horizontal", C.horizontal, c.orientation === "horizontal")}</span></div>
      <div class="ed-row"><span class="ed-label">${esc(C.cards)}</span><span class="segs">${radio("c-cards", "art", C.art, c.cards === "art")}${radio("c-cards", "names", C.names, c.cards === "names")}</span></div>
      <div class="ed-ranges">${range("perRow", C.perRow, 1, 13, c.perRow, "")}${range("opacity", C.opacity, 0, 100, c.opacity, "%")}</div>
      <div class="row">${check("hideOut", C.hideOut, c.hideOut)}</div>
      <div class="ed-cols">
        <div class="ed-group"><span class="ed-label">${esc(C.me)}</span>${check("me.legendary", C.legendary, c.me.legendary)}${check("me.deckLeft", C.deckLeft, c.me.deckLeft)}${check("me.life", C.life, c.me.life)}</div>
        <div class="ed-group"><span class="ed-label">${esc(C.opp)}</span>${check("opp.legendary", C.legendary, c.opp.legendary)}${check("opp.deckLeft", C.oppLeft, c.opp.deckLeft)}${check("opp.life", C.life, c.opp.life)}${check("opp.mana", C.mana, c.opp.mana)}</div>
      </div>
      <div class="row"><button type="button" class="btn" id="custom-reset">${esc(C.reset)}</button><span class="fine">${esc(C.note)}</span></div>
    </fieldset>`;
}

/** Un cambio dell'editor: va ai pannelli e resta nello stato che la pagina ha in mano (l'app non lo rimanda). */
async function changeCustom(change: PanelCustomChange | "reset", redraw: boolean) {
  const next = await window.tracker.setPanelCustom(change);
  if (last) last = { ...last, overlay: { ...last.overlay, custom: next } };
  if (redraw) rerender();
}

function overlayPanel(s: AppState) {
  const o = s.overlay;
  const v = o.view;
  const url = (layout: "h" | "v") => (o.obsUrl ? `${o.obsUrl}${layout === "v" ? "&layout=v" : ""}` : "");
  const obsRow = (label: string, layout: "h" | "v") =>
    `<div class="row"><span class="sub">${esc(label)}</span><code class="code">${esc(url(layout))}</code><button type="button" class="btn" data-copy-text="${esc(url(layout))}">${esc(L.copy)}</button></div>`;
  const on = [o.window ? L.overlay : "", o.deckWindow ? L.deckTitle : "", o.oppWindow ? L.oppShort : ""].filter(Boolean).join(" · ") || L.allOff;
  return section("overlay", L.overlay, on, `<p class="sub">${esc(L.overlayIntro)}</p>
      <div class="row">
        <label class="switch"><input type="checkbox" id="ov-window"${o.window ? " checked" : ""} /> ${esc(L.overlayWindow)}</label>
        <label class="switch"><input type="checkbox" id="ov-move"${o.clickThrough ? "" : " checked"}${o.window ? "" : " disabled"} /> ${esc(L.overlayMove)}</label>
      </div>
      <p class="fine">${esc(L.overlayFullscreen)}</p>
      <div class="row"><span class="sub">${esc(L.session)} ${v.session.wins}–${v.session.losses} · ${esc(L.sessionSince(clock(o.sessionStart)))}</span><button type="button" class="btn" id="ov-session">${esc(L.newSession)}</button></div>
      <h3>${esc(L.obs)}</h3>
      ${o.obsUrl ? `<p class="sub">${esc(L.obsHow)}</p>${obsRow(L.obsH, "h")}${obsRow(L.obsV, "v")}` : `<p class="problem">${esc(L.obsOff)}</p>`}
      <h3>${esc(L.deckTitle)}</h3>
      <p class="sub">${esc(L.deckIntro)}</p>
      ${templatePicker(o.template)}
      ${o.template === "custom" ? customEditor(o.custom) : ""}
      <div class="row"><label class="switch"><input type="checkbox" id="deck-window"${o.deckWindow ? " checked" : ""} /> ${esc(L.deckWindow)}</label></div>
      <div class="row"><label class="switch"><input type="checkbox" id="opp-window"${o.oppWindow ? " checked" : ""} /> ${esc(L.oppWindow)}</label></div>
      <div class="row"><label class="switch"><input type="checkbox" id="panels-in-match"${o.onlyInMatch ? " checked" : ""} /> ${esc(L.inMatch)}</label></div>
      <p class="fine">${esc(L.inMatchNote)}</p>
      <div class="row"><label class="switch"><input type="checkbox" id="panels-barriers"${o.barriers ? " checked" : ""} /> ${esc(L.barriers)}</label></div>
      <p class="fine">${esc(L.barriersNote)}</p>
      <div class="row"><label class="switch"><input type="checkbox" id="panels-graveyard"${o.graveyard ? " checked" : ""} /> ${esc(L.graveyard)}</label></div>
      <p class="fine">${esc(L.graveyardNote)}</p>
      <div class="row"><label class="switch"><input type="checkbox" id="panels-hide-stream"${o.hideFromStream ? " checked" : ""} /> ${esc(L.hideStream)}</label></div>
      <p class="fine">${esc(L.hideStreamNote)}</p>
      ${o.deckObsUrl ? `<div class="row"><span class="sub">${esc(L.deckObs)}</span><code class="code">${esc(o.deckObsUrl)}</code><button type="button" class="btn" data-copy-text="${esc(o.deckObsUrl)}">${esc(L.copy)}</button></div>` : ""}
      ${o.oppObsUrl ? `<div class="row"><span class="sub">${esc(L.oppObs)}</span><code class="code">${esc(o.oppObsUrl)}</code><button type="button" class="btn" data-copy-text="${esc(o.oppObsUrl)}">${esc(L.copy)}</button></div>` : ""}`);
}

/** Le opzioni dell'app, in Setup: avvio automatico (con il gioco o mai; "con Windows" tolto nella 0.4.9), cartella dei dati, tutorial, guida e informativa. */
function appPanel(s: AppState) {
  const start = (["game", "off"] as const)
    .map((m) => `<label class="seg"><input type="radio" name="startup" value="${m}"${s.startMode === m ? " checked" : ""} /><span>${esc(L.start[m])}</span></label>`)
    .join("");
  return section("app", L.general, `v${s.version}`, `<div class="row"><span class="sub">${esc(L.startup)}</span><span class="segs">${start}</span></div>
      <p class="fine">${esc(L.startNote)}</p>
      <div class="row"><button type="button" class="btn" id="folder">${esc(L.dataFolder)}</button></div>
      <p class="fine"><button type="button" class="link" id="tour-again">${esc(L.tour.again)}</button> · <a href="${guideUrl}" data-link>${esc(L.guide)}</a></p>
      <p class="fine">${esc(L.privacy)}</p>`);
}

function setupHead() {
  return `<div class="setup-head"><h2 class="t-setup">${GEAR}<span>${esc(L.setup)}</span></h2><p class="sub">${esc(L.setupIntro)}</p></div>`;
}

/** La dicitura "non affiliato a Koin Games" resta in tutte e due le pagine. */
function footer(s: AppState) {
  return `<footer class="foot">
      <p class="fine foot-brand"><img src="logo-originsmeta-sm.webp" alt="OriginsMeta" width="58" height="18" draggable="false" /><span>${esc(L.unofficial)} · v${esc(s.version)}</span></p>
    </footer>`;
}

function lockFooter(s: AppState) {
  return `<footer class="foot">
      <p class="fine foot-brand"><img src="logo-originsmeta-sm.webp" alt="OriginsMeta" width="58" height="18" draggable="false" /><span>${esc(L.unofficial)} · v${esc(s.version)}</span></p>
    </footer>`;
}

/* ---------- tutorial del primo avvio (12/10/2026) ---------- */

/**
 * Mini tutorial al primo avvio (Pierluigi, 12/10/2026: "vorrei un mini tutorial all'apertura dell'app", "che indichino
 * dove sono le cose"): cinque passi, ognuno con un riflettore sulla parte della finestra di cui parla (il resto si
 * scurisce) e il fumetto accanto. Al passo dei pannelli il Deck tracker e il pannello dell'avversario, finestre a parte
 * sopra il gioco, si illuminano e dicono il loro nome (`spotPanels`). Si vede una volta (`TOUR_KEY` in localStorage) e
 * si rivede da Setup. Esc lo chiude, le frecce cambiano passo. Dalla 0.4.1 i passi su account, scanner e pannelli
 * aprono Setup e l'ultimo torna alla pagina principale e indica il tasto Setup; la chiave è nuova (v2), così chi aveva
 * già visto il tutorial lo rivede una volta e scopre dove sono finite le opzioni.
 */
const TOUR_KEY = "originsmeta.tracker.tour.v2";
/** Dove punta ogni passo e in quale pagina: il mazzo scelto, i tre riquadri di Setup, il tasto Setup. */
const TOUR_TARGETS = [".hero, .live-hero", "#account", "#scanner", "#overlay", "#open-setup"] as const;
const TOUR_PAGES = ["main", "setup", "setup", "setup", "main"] as const;
const TOUR_PANELS_STEP = 3;
let tourStep: number | null = (() => {
  try {
    return localStorage.getItem(TOUR_KEY) ? null : 0;
  } catch {
    return 0;
  }
})();
let tourScrolledTo: number | null = null;
let panelsLit = false;

const tourBox = document.createElement("div");
tourBox.id = "tour";
document.body.appendChild(tourBox);

function setPanelsLit(on: boolean) {
  if (on === panelsLit) return;
  panelsLit = on;
  void window.tracker.spotPanels(on);
}

function endTour() {
  tourStep = null;
  page = "main";
  try {
    localStorage.setItem(TOUR_KEY, "1");
  } catch {
    // senza memoria il tutorial ricompare al prossimo avvio
  }
  setPanelsLit(false);
  tourBox.innerHTML = "";
  rerender();
}

/** Schermata di blocco: niente riflettore né pannelli illuminati; il tutorial resta da vedere. */
function hideTour() {
  setPanelsLit(false);
  tourBox.innerHTML = "";
}

function goTour(step: number) {
  tourStep = Math.max(0, Math.min(TOUR_TARGETS.length - 1, step));
  page = TOUR_PAGES[tourStep];
  rerender();
}

/** Disegna il riflettore e il fumetto del passo, dopo ogni ridisegno della pagina. */
function drawTour() {
  if (tourStep === null) {
    tourBox.innerHTML = "";
    return;
  }
  const steps = L.tour.steps;
  const st = steps[tourStep];
  const lastStep = tourStep === steps.length - 1;
  setPanelsLit(tourStep === TOUR_PANELS_STEP);
  const target = document.querySelector<HTMLElement>(TOUR_TARGETS[tourStep]);
  if (target && tourScrolledTo !== tourStep) {
    tourScrolledTo = tourStep;
    target.scrollIntoView({ block: "center" });
  }
  tourBox.innerHTML = `<div class="tour-hole" aria-hidden="true"></div>
    <div class="tour-tip" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      <p class="tour-count">${tourStep + 1} / ${steps.length}</p>
      <h2 id="tour-title">${esc(st.title)}</h2>
      ${st.text.map((t) => `<p>${esc(t)}</p>`).join("")}
      <div class="tour-dots" aria-hidden="true">${steps.map((_, i) => `<i${i === tourStep ? ` class="on"` : ""}></i>`).join("")}</div>
      <div class="tour-actions">
        <button type="button" class="link" data-tour="skip">${esc(L.tour.skip)}</button>
        <span class="grow"></span>
        ${tourStep > 0 ? `<button type="button" class="btn" data-tour="prev">${esc(L.tour.prev)}</button>` : ""}
        <button type="button" class="btn btn-primary" data-tour="${lastStep ? "done" : "next"}">${esc(lastStep ? L.tour.done : L.tour.next)}</button>
      </div>
    </div>`;
  placeTour();
  tourBox.querySelector<HTMLButtonElement>(".tour-tip .btn-primary")?.focus({ preventScroll: true });
}

/** Il riflettore sopra la parte di cui si parla, il fumetto sotto (o sopra, se sotto non c'è spazio). */
function placeTour() {
  if (tourStep === null) return;
  const hole = tourBox.querySelector<HTMLElement>(".tour-hole");
  const tip = tourBox.querySelector<HTMLElement>(".tour-tip");
  const target = document.querySelector<HTMLElement>(TOUR_TARGETS[tourStep]);
  if (!hole || !tip) return;
  const pad = 8;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!target) {
    hole.style.cssText = `top:${vh / 2}px;left:${vw / 2}px;width:0;height:0`;
    tip.style.cssText = `top:${Math.max(16, vh / 2 - tip.offsetHeight / 2)}px;left:${Math.max(16, vw / 2 - tip.offsetWidth / 2)}px`;
    return;
  }
  const r = target.getBoundingClientRect();
  const top = Math.max(4, r.top - pad);
  const bottom = Math.min(vh - 4, r.bottom + pad);
  hole.style.cssText = `top:${top}px;left:${Math.max(4, r.left - pad)}px;width:${Math.min(vw - 8, r.width + pad * 2)}px;height:${Math.max(0, bottom - top)}px`;
  const tw = tip.offsetWidth;
  const th = tip.offsetHeight;
  const below = bottom + 12 + th <= vh - 8;
  const y = below ? bottom + 12 : Math.max(8, top - 12 - th);
  const x = Math.min(Math.max(8, r.left), vw - tw - 8);
  tip.style.cssText = `top:${y}px;left:${x}px`;
}

tourBox.addEventListener("click", (e) => {
  const act = (e.target as HTMLElement).closest<HTMLElement>("[data-tour]")?.dataset.tour;
  if (act === "next" && tourStep !== null) goTour(tourStep + 1);
  else if (act === "prev" && tourStep !== null) goTour(tourStep - 1);
  else if (act === "skip" || act === "done") endTour();
});
document.addEventListener("keydown", (e) => {
  if (tourStep === null || !last?.access.open) return;
  if (e.key === "Escape") endTour();
  else if (e.key === "ArrowRight") goTour(tourStep + 1);
  else if (e.key === "ArrowLeft") goTour(tourStep - 1);
});
window.addEventListener("resize", placeTour);
window.addEventListener("scroll", placeTour, { passive: true });

/* ---------- disegno ed eventi ---------- */

const root = document.getElementById("app")!;
let first = true;
let last: AppState | null = null;

let renderedPage: Page = page;
/** Un cursore dell'editor è tenuto premuto: lo stato nuovo aspetta il rilascio (vedi customEditor). */
let holdRender = false;
let heldState = false;
function render(s: AppState) {
  last = s;
  if (holdRender) {
    heldState = true;
    return;
  }
  // cambio di pagina (Setup ↔ partite): si parte dall'alto; altrimenti il ridisegno non sposta la pagina
  const scroll = renderedPage === page ? window.scrollY : 0;
  renderedPage = page;
  // il codice che il giocatore sta scrivendo sopravvive ai ridisegni (arrivano a ogni cambio di stato)
  const input = document.getElementById("link-code") as HTMLInputElement | null;
  const typed = input?.value ?? "";
  const focused = document.activeElement === input && input !== null;
  const caret = focused ? [input.selectionStart, input.selectionEnd] : null;
  root.innerHTML = (
    s.access.open
      ? page === "setup"
        ? [top(s), updateNotice(s), setupHead(), `<div class="cols">${accountPanel(s)}${companionPanel(s)}</div>`, scannerPanel(s), overlayPanel(s), appPanel(s), footer(s)]
        : [top(s), updateNotice(s), scannerNotice(s), accountAlert(s), s.live?.live ? liveHero(s) : hero(s), `<div class="cols">${decks(s)}${opponents(s)}</div>`, matches(s), history(s), footer(s)]
      : [top(s), updateNotice(s), lockScreen(s), lockFooter(s)]
  ).join("");
  const again = document.getElementById("link-code") as HTMLInputElement | null;
  if (again) {
    again.value = typed;
    if (focused) {
      again.focus();
      if (caret) again.setSelectionRange(caret[0], caret[1]);
    }
  }
  window.scrollTo(0, scroll);
  if (pendingScroll) {
    document.querySelector(pendingScroll)?.scrollIntoView({ block: "start" });
    pendingScroll = null;
  }
  // il tutorial parte solo con l'app sbloccata, cioè al primo avvio dopo il primo collegamento verificato (0.4.0):
  // sulla schermata di blocco resta in sospeso, senza segnarlo come visto
  if (s.access.open) drawTour();
  else hideTour();
  if (first) {
    first = false;
    window.tracker.rendered();
  }
}
const rerender = () => last && render(last);

/** Copia con gli appunti dell'app (il browser dell'interfaccia non ha il permesso degli appunti). */
async function copyWith(button: HTMLButtonElement, text: string) {
  await window.tracker.copyText(text);
  button.textContent = L.copied;
  setTimeout(() => (button.textContent = L.copy), 1500);
}

// immagine di una carta che non arriva (niente rete, carta senza immagine): resta il nome dentro la cornice. L'evento
// "error" delle immagini non risale: si ascolta nella fase di cattura.
root.addEventListener(
  "error",
  (e) => {
    if (e.target instanceof HTMLImageElement) e.target.closest(".cardimg")?.classList.add("noimg");
  },
  true,
);

root.addEventListener("click", async (e) => {
  const target = e.target as HTMLElement;
  if (target.closest("#tour-again")) {
    tourScrolledTo = null;
    return void goTour(0);
  }
  if (target.closest("[data-open-layout]")) {
    page = "setup";
    pendingScroll = ".tpl";
    return void rerender();
  }
  if (target.closest("#open-setup, [data-open-setup]") || target.closest("#close-setup")) {
    page = target.closest("#close-setup") ? "main" : "setup";
    return void rerender();
  }
  const link = target.closest<HTMLAnchorElement>("a[data-link]");
  if (link) {
    e.preventDefault();
    return void window.tracker.openLink(link.href);
  }
  const copy = target.closest<HTMLButtonElement>("[data-copy]");
  if (copy) return void copyWith(copy, copy.dataset.copy!);
  const copyText = target.closest<HTMLButtonElement>("[data-copy-text]");
  if (copyText) return void copyWith(copyText, copyText.dataset.copyText!);
  if (target.id === "folder") void window.tracker.openDataFolder();
  if (target.id === "custom-reset") void changeCustom("reset", true);
  if (target.id === "sync-now") void window.tracker.syncNow();
  if (target.id === "verify-now") void window.tracker.verifyNow();
  if (target.id === "ov-session") void window.tracker.resetSession();
  if (target.id === "quit-app") void window.tracker.quitApp();
  if (target.id === "scan-ok") void window.tracker.dismissScannerNotice();
  if (target.id === "scan-off") void window.tracker.setScanner(false);
  if (target.id === "unlink" && window.confirm(L.unlinkConfirm)) {
    linkError = null;
    void window.tracker.unlinkAccount();
  }
});
root.addEventListener("pointerdown", (e) => {
  if ((e.target as HTMLElement).matches?.('input[type="range"]')) holdRender = true;
});
const releaseRange = () => {
  if (!holdRender) return;
  holdRender = false;
  if (heldState) {
    heldState = false;
    rerender();
  }
};
document.addEventListener("pointerup", releaseRange);
document.addEventListener("pointercancel", releaseRange);
// i cursori dell'editor mandano ogni passo ai pannelli, senza ridisegnare la pagina
root.addEventListener("input", (e) => {
  const t = e.target as HTMLInputElement;
  const key = t.dataset.custom;
  if (t.type !== "range" || (key !== "perRow" && key !== "opacity")) return;
  const out = root.querySelector<HTMLOutputElement>(`output[data-out="${key}"]`);
  if (out) out.textContent = `${t.value}${key === "opacity" ? "%" : ""}`;
  void changeCustom({ [key]: Number(t.value) }, false);
});
root.addEventListener("change", async (e) => {
  const t = e.target as HTMLInputElement;
  if (t.name === "c-orientation" && t.checked) return void changeCustom({ orientation: t.value as PanelCustom["orientation"] }, true);
  if (t.name === "c-cards" && t.checked) return void changeCustom({ cards: t.value as PanelCustom["cards"] }, true);
  if (t.type === "checkbox" && t.dataset.custom) {
    const [group, field] = t.dataset.custom.split(".");
    return void changeCustom(field ? { [group]: { [field]: t.checked } } : { [group]: t.checked }, true);
  }
  if (t.name === "startup" && t.checked) await window.tracker.setStartMode(t.value as AppState["startMode"]);
  if (t.id === "ov-window") t.checked = await window.tracker.setOverlayWindow(t.checked);
  if (t.id === "deck-window") t.checked = await window.tracker.setDeckWindow(t.checked);
  if (t.id === "opp-window") t.checked = await window.tracker.setOppWindow(t.checked);
  if (t.id === "panels-in-match") t.checked = await window.tracker.setPanelsOnlyInMatch(t.checked);
  if (t.id === "panels-hide-stream") t.checked = await window.tracker.setPanelsHideFromStream(t.checked);
  if (t.id === "panels-barriers") t.checked = await window.tracker.setPanelsBarriers(t.checked);
  if (t.id === "panels-graveyard") t.checked = await window.tracker.setPanelsGraveyard(t.checked);
  if (t.name === "panel-template" && t.checked) await window.tracker.setPanelTemplate(t.value as PanelTemplate);
  if (t.id === "scanner-on") t.checked = await window.tracker.setScanner(t.checked);
  if (t.id === "companion-on") t.checked = await window.tracker.setCompanion(t.checked);
  if (t.id === "stream-hide-hand") t.checked = await window.tracker.setStreamHideHand(t.checked);
  // "Sposta" acceso = la finestra non lascia passare i clic
  if (t.id === "ov-move") t.checked = !(await window.tracker.setOverlayClickThrough(!t.checked));
});
root.addEventListener("submit", async (e) => {
  const form = e.target as HTMLFormElement;
  if (form.id !== "link-form") return;
  e.preventDefault();
  const input = document.getElementById("link-code") as HTMLInputElement | null;
  if (linkBusy || !input) return;
  linkBusy = true;
  linkError = null;
  rerender();
  const result = await window.tracker.linkAccount(input.value);
  linkBusy = false;
  if (result.ok) {
    const field = document.getElementById("link-code") as HTMLInputElement | null;
    if (field) field.value = "";
  } else linkError = result.problem;
  rerender();
});
// clic sul riepilogo di una partita: la scelta del giocatore vale anche dopo i ridisegni
root.addEventListener("click", (e) => {
  const summary = (e.target as HTMLElement).closest("summary");
  const d = summary?.parentElement as HTMLDetailsElement | null;
  if (!d?.dataset.id) return;
  userToggled = true;
  if (d.open) openMatches.delete(d.dataset.id); // sta per chiudersi
  else openMatches.add(d.dataset.id);
});

window.tracker.onState(render);
void window.tracker.getState().then((s) => s && render(s));
