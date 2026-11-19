# OriginsMeta Tracker (cartella `tracker/`)

Nome: OriginsMeta Tracker fino al 01/10/2026, OriginsMeta Analytics dal 01/10 al 12/10/2026, di nuovo **OriginsMeta
Tracker dalla 0.4.0** (Pierluigi, 12/10/2026: "l'app si chiama OriginsMeta Tracker"; "Analytics" è la pagina delle
statistiche del sito, originsmeta.com/analytics, e la pagina dell'app è originsmeta.com/tracker). Restano quelli di prima
la cartella dei dati `%APPDATA%\OriginsMeta Analytics`, l'AppUserModelId, il prefisso `analytics-v` delle release e
uno zip col nome vecchio per le app 0.3.x (`src/main/appIdentity.ts`). App desktop per Windows che registra da sola le partite di Origins TCG leggendo, in sola lettura, i file che il gioco
salva sul PC. Guida completa (file del gioco, formato dei replay, regole, fasi, collegamento, statistiche, overlay):
[`../docs/tracker.md`](../docs/tracker.md).

## Cosa fa

- **Solo con l'account** (0.4.0, 12/10/2026, `src/main/access.ts`; Pierluigi: "se non sono registrati con il cazzo
  possono usarla"): senza un collegamento a un account OriginsMeta verificato dal sito l'app non legge il gioco, non
  riprende lo schermo, non apre overlay, pannelli né la sorgente per OBS e non registra: mostra solo la schermata di
  collegamento e "Chiudi l'app". Il token si verifica all'avvio e ogni 4 ore (zero partite a `/api/tracker/sync`);
  rifiutato = blocco subito; sito irraggiungibile = 7 giorni di tolleranza dall'ultima verifica riuscita (salvata
  cifrata in `account.json`). Lo storico sul PC resta.
- **OCR senza PowerShell** (0.5.1, 03/11/2026, `src/main/ocr.ts` e `src/ocr/OcrHelper.cs`; dettagli in docs/tracker.md,
  "OCR senza PowerShell"): i ritagli della schermata VS (bot e classificata) li legge l'OCR di Windows attraverso
  `originsmeta-tracker-ocr.exe`, un programma nostro compilato da `build.mjs` con il csc.exe di Windows e messo da
  `package.mjs` in `resources\`. Prima passava da PowerShell con `-EncodedCommand`, e Norton bloccava l'app come infetta.
- **Varianti, magie generate e Leggendaria avversaria** (0.5.4, 10/11/2026; dettagli in docs/tracker.md, "Carte ALPHA"):
  lo scanner riconosce le varianti che il sito ha (ALPHA e promo del Kickstarter) e la Dracula dorata "TOP 8" in mano;
  con Genie, Morgan le Fay o Spellbook nel mazzo le magie senza prova non vanno più all'avversario; la Leggendaria
  dell'avversario si legge dalla schermata della mano iniziale, perché il gioco non ha più la schermata VS. Dalla diretta
  di OrdinaryHarry, segnalazione di Pierluigi.
- **Tabella carte aggiornata** (0.5.3, 07/11/2026): Trash for Treasure a 2 mana, come nel gioco (cambiata senza patch notes,
  segnalata da MagicOfHands). `src/cards.json` sta dentro l'app: un costo corretto sul sito arriva qui solo con una release.
- **Cimiteri nei pannelli** (0.5.2, 05/11/2026, `graveyardStep` di `src/shared/reconstruct.ts`, ruoli delle carte in
  `src/shared/graveRoles.ts`; dettagli in docs/tracker.md, "Cimiteri nei pannelli e round dopo il nono"): con "Mostra i
  cimiteri" in Setup › Overlay il pannello del mio mazzo e quello dell'avversario mostrano in fondo i personaggi morti
  (e, per me, scartati), meno quelli tornati in campo con Dr. Frank, It's Alive o la Rinascita, che non contano più come
  giocate. Dalla stessa versione i round dopo il nono (mana fermo a 10) si contano dalle pianificazioni (`splitByPhase`).
- Icona accanto all'orologio; clic = finestra. La X della finestra chiude tutta l'app, overlay e Deck tracker compresi
  (dal 10/10/2026; prima la nascondeva). Avviata con Windows resta solo nell'icona e registra finché non si sceglie "Esci".
- Riconosce la fine di ogni partita (statistiche del profilo), aspetta il replay (fino a 15 secondi) e salva la partita:
  esito, coda (classificata o normale, non mostrata), mazzo con nome e codice del gioco, rank, Leggendaria
  dell'avversario, carte giocate round per round.
- Storico sul PC in `%APPDATA%\OriginsMeta Analytics\` (fissa anche col nome nuovo) (`matches.jsonl`, `state.json`; al primo avvio col nome nuovo
  copiati da `%APPDATA%\OriginsMeta Tracker\`).
- Grafica del sito (01/10/2026): font, logo e carte intere con le immagini di originsmeta.com (vedi docs/tracker.md).
- **Account OriginsMeta** (Fase 3): con il codice creato su originsmeta.com/account/tracker l'app si collega
  all'account (token cifrato con la protezione dei dati di Windows in `account.json`) e manda le partite al sito
  (`sync.json` tiene quelle già mandate): dell'avversario solo la Leggendaria e le carte che ha giocato. Le partite di
  chi collega l'app entrano sempre anche nelle statistiche anonime del sito: l'app lo dice prima del collegamento.
- **Overlay** (Fase 4): finestrella sopra il gioco (sempre in primo piano, lascia passare i clic finché non si sceglie
  "Sposta", posizione in `overlay.json`) e la stessa pagina come sorgente Browser per OBS su
  `http://127.0.0.1:47015/overlay/` (`?lang=`, `&layout=v`), solo su questo PC.
- **Deck tracker** (10/10/2026): pannello accanto al gioco con il mazzo scelto (Leggendaria e 12 carte per costo) che,
  con lo scanner acceso, si aggiorna dal vivo (carte giocate, round, Leggendaria e carte rivelate dall'avversario);
  posizione in `deck.json`, e per OBS su `http://127.0.0.1:47015/overlay/deck`.
- **0.5.0** (28/10/2026; dettagli in docs/tracker.md, "Gioco completo e marchio in scritta"): parte e legge il gioco
  completo (`OriginsTCG.exe`, cartella "Origins TCG"), non più la demo; riconosce il file delle statistiche della
  release, che non ha più l'esito delle partite (prima prendeva il mazzo dalla cache vecchia della demo); nei pannelli e
  nell'overlay per OBS il marchio è una scritta, "◆ OriginsMeta", come nell'estensione Twitch.
- **0.4.1** (13/10/2026, pubblicata; dettagli in docs/tracker.md, "Setup e correzioni"): opzioni nella pagina Setup e
  pagina principale solo con il gioco; template dei pannelli (Classico, Minimal, Strutturato, Personalizzato), pannelli solo in partita, avviso dell'aggiornamento; niente carta fantasma (voce `CardId: 0` dell'inventario) e mazzo modificato nel
  gioco riletto subito.
- **0.3.8** (12/10/2026; dettagli in docs/tracker.md): carte ALPHA (`src/card-art-extra.json`), pannello a L largo 480
  e trascinabile, "Barriere", carte rimanenti dell'avversario stimate dalla sua mano, contatore delle copie in basso,
  linguetta con il logo e maniglia sul Deck tracker, vittoria contro un boss (pennellata gialla), niente doppioni dopo
  un riavvio, tendine nella finestra principale, mini tutorial al primo avvio.
- **Pannelli e scanner** (0.3.7, 11/10/2026 sera; dettagli in docs/tracker.md, "Pannelli e scanner, 0.3.7"): Deck
  tracker a 3 carte per fila con il numero delle copie rimaste e il bordo menta per le carte in mano; pannello
  dell'avversario a L nell'angolo in alto a destra (Leggendaria, vita, carte viste 3 per fila, e sopra il pannello del
  mana del gioco il mana dei due e la freccia del combattimento; angolo vuoto trasparente, clic al gioco); lo scanner
  legge il mana dell'avversario (`OPP_MANA_TEXT`) e la freccia (`readDirection`) e lo stendardo anche sopra
  l'animazione di una Leggendaria; l'aggiornamento si installa solo a gioco chiuso, con lo script nascosto
  (`launcherScript`).
- **Esito anche da una partita incompleta** (0.3.6, 11/10/2026, `resultAround` in `src/shared/reconstruct.ts`): la
  vittoria o la sconfitta lette dallo stendardo si registrano anche se la partita non è stata vista dal round 1 (finestre
  piccole, dove il mana si legge a tratti); giocate e carte dell'avversario solo dalle partite viste intere. Cifre del
  mana lette da 6 px di altezza (prima 10).
- **Niente zoom nei pannelli** (0.3.5, 11/10/2026, `lockZoom` in `src/main/main.ts`): Deck tracker, carte
  dell'avversario e overlay restano al 100% anche con Ctrl + rotella o il pizzico (Chromium ricorderebbe lo zoom in
  `Preferences`, anche dopo la disinstallazione), e il doppio clic sulla zona trascinabile non li massimizza.
- **Overlay di Davdas** (0.3.4, 11/10/2026): Deck tracker a griglia 4 × 3 di carte grandi che si scuriscono quando si
  pescano (lo scanner legge anche la mano), Leggendaria a parte, carte ancora nel mazzo e vita dell'eroe; pannello
  dell'avversario con Leggendaria, vita e carte viste che compaiono una alla volta; finestre alte come il contenuto.
- **Finestre di qualunque forma** (0.3.3, 11/10/2026, `layoutFor` e `windowContent` in `src/shared/recognize.ts`): lo
  scanner toglie la barra del titolo di Windows e cerca il tabellone 3D e l'interfaccia con la scala giusta per la forma
  della finestra (misure e taratura in docs/tracker.md, "Finestre di qualunque forma").
- **Aggiornamento automatico** (0.3.2, 11/10/2026, `updater.ts` e `updateRules.ts`): l'app impacchettata controlla le
  release `analytics-v…` su GitHub 30 s dopo l'avvio e ogni 3 ore, scarica lo zip dal nome fisso (solo da github.com,
  dimensione controllata), lo scompatta con il tar di Windows e, a gioco chiuso (dalla 0.3.7; prima fuori dalle
  partite), si chiude: uno script
  (attesa con tasklist e find, robocopy; fino alla 0.5.0 `Wait-Process` di PowerShell) copia i file nuovi e la riapre. Registro in `%TEMP%\OriginsMeta-Analytics-update-<v>\`.
  Prove: `ORIGINSMETA_UPDATE_FROM=<versione finta>`, `ORIGINSMETA_UPDATE_DELAY_MS`; spento con `ORIGINSMETA_NO_UPDATE=1`.
- Tasto "Chiudi l'app" in alto a destra (11/10/2026), come la X e "Esci".
- Interfaccia e menu dell'icona in inglese, italiano e spagnolo secondo la lingua di Windows.
- Avvio automatico (0.4.7; dalla 0.4.9 solo "Con il gioco" o "Mai", niente più "Con Windows"): "Con il gioco" di default (l'app aspetta il gioco e parte solo come icona accanto
  all'orologio, senza finestra né pannelli), "Con Windows" o "Mai", nella pagina Setup o nel menu dell'icona.

## Regole (da docs/tracker.md)

- Solo lettura, mai il processo del gioco, mai i token della cache.
- **Mai PowerShell** (0.5.1, 03/11/2026): gli antivirus bloccano le sue righe di comando lanciate da un'app sconosciuta
  (Norton: "IDP.HELU.PSE96 - Command Line Detection"); test in `src/main/ocr.test.ts`.
- **Mai dire se l'avversario è un bot o una persona**: niente segnale bot, modalità "BotBattle" o rank dell'avversario
  in nessuna parte dell'app (test in `src/main/watcher.test.ts`, `sync.test.ts`, `overlay.test.ts` e nel lettore).
- Mai nomi né id di giocatori o partite; il mazzo completo dell'avversario resta sul PC.

## Comandi (dalla cartella `tracker/`)

```
npm install        # Electron ed esbuild (se il binario di Electron manca: node node_modules/electron/install.js)
npm start          # build + avvio dell'app
npm test           # test dell'app (cartelle finte del gioco, rete finta, server locale su 127.0.0.1)
npm run typecheck  # tipi dell'app e del lettore
npm run capture    # screenshot della finestra in out/capture.png (verifiche)
npm run scan       # app con lo scanner acceso anche se spento nelle preferenze (dalla 0.3.0 è acceso di default)
npm run frames     # come scan, e salva anche i fotogrammi in %APPDATA%\OriginsMeta Analytics\frames\ per la taratura
npm run card-art   # rigenera src/card-art.json (riferimenti dello scanner) dalle immagini delle carte del sito
npm run package    # versione portatile non firmata: out/OriginsMeta-Tracker-<versione>-win-x64.zip con LEGGIMI.txt,
                   # più OriginsMeta-Tracker-win-x64.zip (nome fisso) e OriginsMeta-Analytics-win-x64.zip (per
                   # l'aggiornamento delle app 0.3.x): tutti e due nella stessa release su GitHub
```

- `npm run package` (01/10/2026, prima build per Davdas, 0.2.0): `scripts/package.mjs` compila, impacchetta con
  `@electron/packager` preso con npx (non è una dipendenza; Electron dalla cache, la versione delle devDependencies),
  solo `dist/` e `package.json` in asar, e fa lo zip con il LEGGIMI (SmartScreen, collegamento, overlay). Le build
  condivise si archiviano in `G:\Il mio Drive\OriginsMeta\20_Tracker_build\`. Prima di una build per i tester: soglia
  delle statistiche a 20 e 3 (docs/tracker.md, "Statistiche anonime").

- **Riserva del download** (08/11/2026, GitHub in timeout per chi non aveva fatto l'accesso; Pierluigi: "Si crea
  alternativa"): se GitHub non risponde entro 3,5 s, il tasto del sito manda a una copia dello zip su Vercel Blob
  (`TRACKER_MIRROR_URL` in `../src/lib/trackerDownload.ts`). **A ogni release**, dopo `npm run package`, dalla radice
  del repo collegata al progetto Vercel (`vercel link --project originsmeta`):
  `vercel blob put tracker/out/OriginsMeta-Tracker-win-x64.zip --access public --pathname tracker/OriginsMeta-Tracker-<versione>-win-x64.zip`
  (se la CLI chiede `BLOB_STORE_ID`, togliere `VERCEL_OIDC_TOKEN` dal `.env.local` scaricato), poi aggiornare
  `TRACKER_MIRROR_URL`. Il test `src/lib/trackerDownload.test.ts` fallisce se la riserva non è alla versione di
  `package.json`. Lo stesso nome non si sovrascrive: il CDN lo tiene in cache 30 giorni.

- `npm run build` rigenera anche `src/cards.json` dal database carte del sito (`../src/lib/data/cards.ts`).
- Prove senza toccare lo storico vero: `ORIGINSMETA_TRACKER_DATA=<cartella>` (dati dell'app),
  `ORIGINSMETA_TRACKER_CACHE` e `ORIGINSMETA_TRACKER_REPLAYS` (cartelle del gioco finte, separate da `;`),
  `ORIGINSMETA_TRACKER_SITE=<https://anteprima… o http://localhost:3000>` (sito a cui collegarsi).
- Icona: `npx electron scripts/make-icon.cjs` la rigenera da `../src/app/icon.svg` (assets/icon.ico e icon.png).
- Un'app già aperta (una sola copia) va chiusa dal menu dell'icona ("Esci") prima di avviare una build nuova; la
  modalità `--capture` non ne tiene conto e si può usare anche con l'app aperta.

## Demo senza il gioco (Tracker V2.0, 19/11/2026)

Per mostrare app, Deck tracker, pannelli, OBS e la partita dal vivo prima che esca la v0.9, con dati scritti da zero
(nessun file di Koin, nessun giocatore vero). Da PowerShell, nella cartella `tracker/`, dopo `npm run build`:

```powershell
node scripts/demo-data.mjs $env:TEMP\om-demo\data
$env:ORIGINSMETA_TRACKER_DATA = "$env:TEMP\om-demo\data"; $env:ORIGINSMETA_TRACKER_GAMEDATA = "$env:TEMP\om-demo\game"; $env:ORIGINSMETA_TRACKER_CACHE = "$env:TEMP\om-demo\cache"; $env:ORIGINSMETA_TRACKER_REPLAYS = "$env:TEMP\om-demo\replays"; node_modules\electron\dist\electron.exe . --demo-unlocked --no-scan
```

e in un'altra finestra `node scripts/demo-match.mjs $env:TEMP\om-demo\game --speed 1 --loop`: ogni partita (8 round,
maialini contro Robin Hood, tre luoghi) compare dal vivo nella pagina principale, nei pannelli e su OBS, e alla fine
entra nello storico. `--demo-unlocked` vale solo fuori dall'app impacchettata; con un account collegato non serve.
`ORIGINSMETA_TRACKER_GAMEDATA` tiene CompanionFiles.ini fuori dalla cartella vera del gioco.

## Struttura

- `src/main/main.ts`: processo principale (icona, finestre, avvio con Windows, collegamento, invio, overlay, IPC,
  sicurezza).
- `src/main/watcher.ts`: il tracker (file del gioco, attesa del replay, coda, partite); `store.ts`: storico sul PC;
  `paths.ts`: cartelle del gioco.
- `src/main/account.ts`: token cifrato; `sync.ts`: codice → token e coda di invio; `overlay.ts`: dati dell'overlay e
  server della sorgente per OBS.
- `src/preload/preload.ts` (le funzioni che l'interfaccia può chiamare) e `overlay-preload.ts` (la finestra
  dell'overlay può solo leggere i suoi dati).
- `src/renderer/`: interfaccia (HTML, CSS, TypeScript senza librerie); `src/overlay/`: la pagina dell'overlay.
- Il lettore dei file e la forma delle partite da mandare sono quelli del sito, `../src/lib/tracker/` (con i loro test
  in `npm test` del sito): esbuild li mette nel pacchetto, non ce n'è una copia.

## Non ancora (Fase 5)

Installer firmato, aggiornamenti automatici, pagina per scaricare l'app, prova con pochi giocatori e lancio.

OriginsMeta è un sito fan non ufficiale, non affiliato a Koin Games.
