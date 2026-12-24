import type { Locale } from "./i18n";

/**
 * Date `lastmod` della sitemap (Ondata 1 del piano SEO/GEO, 25/09/2026: TECH-06, SCHEDE-09, RIV-01, GEO-11).
 *
 * Google usa `lastmod` solo se lo trova "costantemente e verificabilmente preciso": prima la sitemap dava a 406
 * pagine la stessa data fissa (SITE_UPDATED) e alle schede spagnole, nate il 25/09, date di agosto. Da qui ogni URL
 * dichiara il giorno più recente fra quelli che ne hanno cambiato davvero il contenuto:
 *   - il modello della pagina (`PAGE_UPDATED`, dalla storia del repository);
 *   - i suoi dati (data della news, `updated` della guida, patch che hanno toccato la carta, `updated_at` di un mazzo…),
 *     che raccoglie `src/lib/sitemapEntries.ts` (dal 25/09/2026 le sitemap sono divise per sezione e lingua);
 *   - due soglie: il giorno in cui la lingua è nata (`LOCALE_SINCE`) e l'ultimo cambio che ha toccato i link di
 *     tutte le pagine (`SITE_WIDE_CHANGE`).
 * Mai nel futuro (si taglia a oggi) e mai con un orario: solo il giorno (aaaa-mm-gg), perché "2026-09-25T12:00Z"
 * letto alle 9 del mattino sarebbe una data che non è ancora arrivata.
 * Funzioni pure, senza import di dati, così si provano con `node --test src/lib/lastmod.test.ts`.
 */

/** Un giorno in formato ISO, senza orario: "2026-09-25". */
export type Day = string;

/** Primo giorno online di ogni lingua: nessuna pagina può dichiararsi cambiata prima di esistere. */
export const LOCALE_SINCE: Record<Locale, Day> = { en: "2026-09-15", it: "2026-09-15", es: "2026-09-25", fr: "2026-10-07", pt: "2026-10-20", de: "2026-10-20", ru: "2026-10-20", "zh-cn": "2026-11-04" };

/**
 * Soglia comune a tutte le pagine: il 25/09/2026 lo spagnolo ha aggiunto a ogni URL l'hreflang `es` (e la voce del
 * selettore della lingua), cioè un cambio dei segnali di lingua di tutto il sito; il 07/10/2026 il francese ha fatto lo
 * stesso con l'hreflang `fr` e il 20/10/2026 il portoghese e il tedesco con gli hreflang `pt` e `de`.
 * Si sposta SOLO quando nasce una lingua nuova o cambia l'hreflang di tutte le pagine. Mai per i link di navigazione
 * nell'header o nel footer (la colonna "Esplora" compresa) né per altri ritocchi del contorno: Google non li considera
 * un cambio del contenuto, e portare ogni URL allo stesso giorno per il contorno toglierebbe credibilità al lastmod
 * (lo stesso difetto della vecchia SITE_UPDATED, TECH-06). Per tutto il resto contano le date delle pagine e dei loro
 * modelli (`PAGE_UPDATED`). Il test la vuole uguale alla nascita della lingua più recente: se un giorno si sposta per
 * un cambio di hreflang senza lingue nuove, si aggiorna anche il test, spiegando perché.
 */
// 04/11/2026: il cinese aggiunge a ogni pagina l'hreflang zh-Hans (data da spostare al giorno in cui va online, con LOCALE_SINCE)
export const SITE_WIDE_CHANGE: Day = "2026-11-04";

/** Ogni news ha una pagina propria dal 21/09/2026: prima esisteva solo la scheda nell'elenco. */
export const NEWS_PAGES_SINCE: Day = "2026-09-21";

/**
 * Ultimo cambio del modello di ogni pagina (testi fissi, sezioni, link, dati mostrati), letto dalla storia del
 * repository. Da aggiornare nello stesso commit che cambia il modello; i ritocchi solo grafici non contano.
 * Le pagine senza dati propri (FAQ, chi siamo, deck builder…) hanno solo questa data.
 */
export const PAGE_UPDATED = {
  "/": "2026-11-30", // 30/11: prima slide le statistiche dell'Harvest Bowl (/analytics/harvest-bowl) al posto della slide del Kickstarter; 12/11: home ricomposta: in evidenza una notizia grande e due piccole, nella striscia della tier list le fasce delle Leggendarie con le carte e la data dell'ultimo aggiornamento, MetaShifting con carta e valori prima e dopo; 09/11: title e description sull'Accesso anticipato, riga della tier list con le classifiche vive; 28/10: la demo è finita: stato del gioco sull'Accesso anticipato (recensioni, versione 1.0, wishlist, Kickstarter aperto), slide della key art verso la pagina del gioco, terza guida "Parti da qui" la classificata; 18/10: stato del gioco con 13 lingue e 206 recensioni (pagina Steam riletta); 12/10: prima slide di OriginsMeta Tracker verso /tracker, invito alla tier list della community senza conteggi; 08/10: video dei creator sotto le news in evidenza, riassunti delle news a tre righe; 30/09: prima slide con la copertina della patch 0.7 e il tasto all'articolo; FUMETTI: i fumetti dei creator fra le news in evidenza e in bacheca (ISR); Ondata 3: invito alla tier list della community (TierInvite); Ondata 1: title sul marchio, "In breve"
  "/news": "2026-10-28", // 28/10: title e description senza la demo; FUMETTI: i fumetti dei creator nell'elenco (ISR) e il link a /news/comics; Ondata 1: title senza "patch notes", link a MetaShifting; 25/09: news senza fonte citabile senza "Fonte"
  "/news/comics": "2026-10-28", // 28/10: description con "i testi nelle lingue del sito" (era l'elenco di tre o quattro lingue); FUMETTI: nascita dell'elenco dei fumetti dei creator
  "/news/comics/[slug]": "2026-10-18", // 18/10: description con autore e gioco in coda alle presentazioni corte; 30/09: versioni disegnate in altre lingue (tavole, titolo, presentazione e copertina della lingua della pagina) e 308 dagli indirizzi dei fumetti uniti; FUMETTI: nascita delle pagine dei fumetti
  "/news/[slug]": "2026-09-25", // Ondata 2: firma con la Person unica e "Tutti gli autori", Event della Crimson Cup; via World of Origins
  "/guides": "2026-09-29", // 29/09: titoli delle guide della community tradotti; un elenco solo, guide della redazione e della community insieme dalla più recente (Pierluigi: niente divisione), pagina in ISR; GUIDE: sezione "Guide della community" e riquadro "Scrivi una guida"; Ondata 1: title e description
  "/guides/community": "2026-09-29", // 29/09: titoli tradotti nelle schede; GUIDE: nascita dell'elenco delle guide della community
  "/guides/community/[slug]": "2026-10-22", // 22/10: testo con la formattazione (grassetto, elenchi, citazioni, titoletti); 29/09: titolo tradotto (H1, title, dati strutturati); niente più "Guida della community" nel kicker e nelle briciole, copertina caricata; GUIDE: nascita delle guide della community
  "/guides/[slug]": "2026-09-25", // Ondata 2: firma e "Tutti gli autori", Event del Next Fest, Davdas linkato nelle sue guide
  "/cards": "2026-12-16", // 16/12: le ventuno carte della 0.9.1 e le sue modifiche, dalle note di Koin, ancora da leggere nel gioco; 09/12: le dodici carte della 0.9 nel gioco, testi della 0.9 e verifica dell'8/12 (142 carte); 02/12: Ali Baba con il tag Draw (filtro effetto "Pesca"); 25/11: verifica sui dati del gioco dopo la patch del 23/11; 23/11: riga dei dati con la patch del 23/11 (ea-1123); 17/11: riga dei dati con la patch del 17/11 (ea-1117); 11/11: nota dei dati e riga delle fonti con la verifica dell'11/11 (130 carte, otto lingue); 05/11: nota dei dati e riga delle fonti con le otto carte di Dr. Frank, nel gioco dalla patch del 4/11 e non verificate (130 carte nel gioco); 28/10: title, introduzione, conteggio e nota dei dati senza la Demo 2.0, patch notes della 0.8 senza modifiche alle carte; 07/10: voti degli iscritti (media, voti e fascia) sotto le carte votate, pagina in ISR; 29/09: sotto il titolo solo il tasto "Esplora i luoghi", introduzione e note in fondo; Ondata 1: archivio delle carte rimosse; 25/09: righe dei dati senza World of Origins (solo verificato/patch notes)
  "/cards/[slug]": "2026-11-05", // 05/11: In breve con "verificata nella collezione" riferito alla carta; per le otto di Dr. Frank frase d'attacco, In breve, riga dei dati ed etichette del testo da carta entrata nel gioco con la patch del 4/11, non verificata; 28/10: frase d'attacco, In breve, title delle rimosse e stato nei dati strutturati senza la Demo 2.0 ("carta giocabile", "non più nel gioco"); 18/10: title francese con lo spazio insecabile prima dei due punti; 06/10: riquadro "Voti alle carte" (voto da 1 a 10 e fascia nella tier list dei voti); Ondata 2: mazzi, frase d'attacco, In breve, JSON-LD a due nodi; 25/09: via World of Origins e "Carte collegate"
  "/locations": "2026-12-16", // 16/12: i cinque luoghi cambiati dalla 0.9.1; 11/12: i 22 luoghi della 0.9 e il filtro dei nuovi; 28/10: titolo e introduzione sui luoghi registrati finora, non più sulla Demo 2.0; 30/09: nota in fondo sulla rarità dei luoghi (patch 0.7); 71a6dad: effetti con il glossario ufficiale del gioco; 25/09: riga della fonte senza World of Origins
  "/decks": "2026-11-09", // 09/11: title con "migliori mazzi" nelle lingue diverse dall'inglese, "best" in inglese; 04/10: schede "Mazzi singoli · Mazzi torneo" in cima; 30/09: filtro per versione del gioco nel pannello, con tutte le versioni; 29/09: via il riquadro "Pubblica il tuo mazzo" (resta il tasto), tasto verso i migliori mazzi, classifica dopo l'elenco, introduzione e In breve in fondo; ruoli del 27/09: filtri "Ruolo" e "Pubblicato da", Creator e Autore nelle pastiglie; CREATOR: ruolo, canali e LIVE accanto al nome; Ondata 3: i migliori mazzi di Origins TCG adesso; Ondata 2: ItemList con la soglia di qualità
  "/decks/[slug]": "2026-09-27", // ruoli del 27/09: "Pubblicato da" al posto di "Autore"; 63fa759
  "/decks/tournament": "2026-10-04", // 04/10: nascita dei Mazzi torneo (tre mazzi Conquest con una guida)
  "/decks/tournament/[slug]": "2026-10-22", // 22/10: guida con la formattazione (grassetto, elenchi, citazioni) e sezione dei commenti; 04/10: nascita della scheda del mazzo torneo
  "/decks/community/[slug]": "2026-10-29", // 29/10: mazzi theory craft (pastiglia, avviso con le carte non ancora nel gioco, briciole verso /theory-craft/decks); 22/10: guida con la formattazione (grassetto, elenchi, citazioni) e sezione dei commenti; 12/10: nel riquadro dei win rate i link alla pagina dei win rate e ad Analytics, per tutti; 10/10: torna il riquadro dei win rate delle partite registrate con OriginsMeta Analytics, con il link all'app; ruoli del 27/09: pastiglia Creator/Autore accanto al nome, "chi ha pubblicato il mazzo" nelle note della guida e delle risorse; CREATOR: ruolo, canali e LIVE accanto al nome; VIDEO: lettore a clic e risorse; STREAM: menu "Per le dirette" e og:image dalla lista del mazzo; Ondata 2: soglia di qualità, JSON-LD di autore e carte, altri mazzi per Leggendaria
  "/deck-builder": "2026-12-16", // 16/12: le carte della 0.9.1 e nota dei dati (142 carte verificate l'8/12, le nuove no); 09/12: le dodici carte della 0.9 e nota dei dati con la verifica dell'8/12; 25/11: nota dei dati con la verifica del 25/11; 11/11: nota dei dati con la verifica dell'11/11 (130 carte); 05/11: nota dei dati con le carte portate nel gioco dalla patch del 4/11, non ancora verificate; 28/10: nota dei dati senza la Demo 2.0, con la 0.8 senza modifiche alle carte; 30/09: nota dati con la patch 0.7, uscita dopo la verifica sul gioco; Ondata 2: WebApplication nei dati strutturati
  "/theory-craft": "2026-10-29", // 29/10: nascita del Theory craft, il deck builder con le carte non ancora nel gioco
  "/theory-craft/decks": "2026-10-29", // 29/10: nascita dell'elenco dei mazzi theory craft
  "/draft": "2026-10-02", // 02/10: nascita del draft contro il Cervello (tre formati); fase 2: "Contro un amico" con le stanze online
  "/tier-list": "2026-12-16", // 16/12: riquadro dell'ultima patch con la 0.9.1, Cinderella e Phantom of the Opera senza fascia; 09/12: riquadro dell'ultima patch con la 0.9, Beowulf senza fascia; 27/11: Leggendarie e carte base diventano il replay delle patch (fasce delle carte base con la media della patch), testi, description e metodo nuovi; 09/11: prima tier list pubblicata (Leggendarie, tierRule.ts), metodo e testi nuovi; via "in preparazione": testi, description e testata datati al 9/11 con i link alle classifiche vive; 28/10: la classifica di OriginsMeta "in preparazione" (la Crimson Cup è finita), non più "dopo la Crimson Cup", nei testi, nella description e nella testata; 12/10: via la scheda "Win rate" dalla testata (le statistiche stanno in /analytics, fuori dalla tier list); 10/10: la quinta scheda torna "Win rate" (/tier-list/win-rate) al posto di "Analytics · in pausa"; 06/10: scheda "Voti alle carte" nella testata e riquadro di rimando; 02/10: la quarta scheda diventa "Analytics"; 30/09: quarta scheda "Win rate" nella testata; ruoli del 27/09: pastiglia Creator/Autore accanto al nome nei mazzi più votati; Ondata 3: mazzi più votati solo fra le schede indicizzabili; Ondata 1: In breve dai dati
  "/tier-list/community": "2026-11-09", // 09/11: nel link verso la tier list e nella testata le classifiche vive al posto di "in preparazione"; 28/10: nella testata e nel link verso la tier list la classifica di OriginsMeta è "in preparazione", non più "dopo la Crimson Cup"; 12/10: niente numero di persone né di liste (riga del campione, anteprima, note, dati strutturati); 12/10: via la scheda "Win rate" dalla testata (le statistiche stanno in /analytics, fuori dalla tier list); 10/10: la quinta scheda torna "Win rate" (/tier-list/win-rate) al posto di "Analytics · in pausa"; 06/10: scheda "Voti alle carte" nella testata; 02/10: la quarta scheda diventa "Analytics"; 30/09: quarta scheda "Win rate" nella testata; 29/09: testi in fondo, un solo link verso la tier list di OriginsMeta; ruoli del 27/09 nelle tier list firmate; Ondata 3: tier list firmate; Ondata 2: ItemList delle carte
  "/tier-list/votes": "2026-11-09", // 09/11: nella testata le classifiche vive al posto di "in preparazione"; 28/10: nella testata la classifica di OriginsMeta è "in preparazione", non più "dopo la Crimson Cup"; 12/10: niente numero di votanti (riga del campione, anteprima, dati strutturati); 12/10: via la scheda "Win rate" dalla testata (le statistiche stanno in /analytics, fuori dalla tier list); 10/10: la quinta scheda torna "Win rate" (/tier-list/win-rate) al posto di "Analytics · in pausa"; 06/10: nascita della tier list dei voti alle carte (voti da 1 a 10 degli iscritti)
  "/tier-list/most-played": "2026-12-02", // 02/12: negli archetipi i primi 3 mazzi e gli altri nella tendina "e altri N"; 09/11: nella testata e nel link verso la tier list le classifiche vive al posto di "in preparazione"; 28/10: nella testata e nel link verso la tier list la classifica di OriginsMeta è "in preparazione", non più "dopo la Crimson Cup"; 12/10: via la scheda "Win rate" dalla testata (le statistiche stanno in /analytics, fuori dalla tier list); 10/10: la quinta scheda torna "Win rate" (/tier-list/win-rate) al posto di "Analytics · in pausa"; 06/10: scheda "Voti alle carte" nella testata; 02/10: la quarta scheda diventa "Analytics"; 30/09: quarta scheda "Win rate" nella testata; Ondata 2: ItemList delle carte più giocate
  "/tier-list/create": "2026-12-16", // 16/12: le carte della 0.9.1 e nota dei dati; 09/12: le dodici carte della 0.9 e nota dei dati con la verifica dell'8/12; 25/11: nota dei dati con la verifica del 25/11; 11/11: nota dei dati con la verifica dell'11/11; 05/11: nota dei dati con Dr. Frank e le altre carte del 4/11, non verificate; 28/10: description, introduzione e nota dei dati senza la Demo 2.0; 12/10: via la scheda "Win rate" dalla testata (le statistiche stanno in /analytics, fuori dalla tier list); 10/10: la quinta scheda torna "Win rate" (/tier-list/win-rate) al posto di "Analytics · in pausa"; 06/10: scheda "Voti alle carte" nella testata; 02/10: la quarta scheda diventa "Analytics"; 30/09: quarta scheda "Win rate" nella testata; Ondata 1: H1
  "/analytics": "2026-12-11", // 11/12: via il riquadro della Crimson Cup; 09/11: sezione "Fonte e come citarla" e nodo Dataset; per chi non ha l'accesso la pagina della fonte, indicizzabile e stabile in sitemap; 01/11: una riga per lista nella classifica dei mazzi ("stessa lista anche in"), archetipi dal mazzo pubblicato più vicino; 20/10: fascia "Crimson Cup" con i tre fatti dell'ultima qualificazione e il tasto verso /analytics/crimson-cup; 12/10: design "Meta Snapshot v2.0" (scoreboard, podio, tabellone a forbici, mappa del meta, classifica dei mazzi, archetipi con i simbolini, carte, scontri con filtro e pannello); 12/10: le statistiche si chiamano Analytics e passano da /tier-list/win-rate (ora un 308) a /analytics, con una testata propria fuori dalla tier list e il tasto verso /tracker; 12/10: aperta a tutti e in sitemap da 100 partite, via i riquadri gialli (soglia di prova; il ripiego sulla patch precedente diventa una riga grigia) e il numero di giocatori, testi senza la soglia dei 20 e 3; 10/10: la pagina dei win rate torna (30/09 la nascita, dal 02/10 un 308 verso /analytics), con il riquadro verso l'app
  "/analytics/crimson-cup/playoffs": "2026-12-11", // 11/12: nota d'archivio; 26/10: il campione (CoachCrono, dall'annuncio ufficiale) e lo stato "Concluso"; 25/10: nascita della pagina, il tabellone dei playoff da Tourney Bot
  "/analytics/harvest-bowl": "2026-11-30", // 30/11: nascita della pagina con le statistiche dei quattro tornei dell'Harvest Bowl (Leggendarie, matchup, carte, liste, costruzione, campione)
  "/analytics/crimson-cup": "2026-12-11", // 11/12: nota d'archivio; 26/10: sezione "Le finali" (campione, liste dei quattro finalisti, Leggendarie e carte delle finali); 25/10: tasto verso il tabellone dei playoff; 22/10: sezione "Le qualificazioni a confronto" (ban rate, mazzi e carte qualificazione per qualificazione, tre fatti che le legano); 20/10: nascita della pagina con i numeri ufficiali della Crimson Cup (ban rate, mazzi consegnati, carte più giocate, torneo contro ladder)
  "/tracker": "2026-12-08", // 08/12: in cima il riquadro "Novità: OriginsMeta Tracker 2.0" verso /tracker-2; 12/10: la pagina dell'app passa da /analytics a /tracker e l'app si chiama OriginsMeta Tracker; download solo con l'accesso, collegamento all'account obbligatorio nella guida; 10/10: non più "in pausa": la pagina dell'app con download, funzioni (scanner, Deck tracker, overlay) e guida all'installazione passo per passo, senza il tasto "Sei interessato?"; 02/10: nascita della pagina di OriginsMeta Analytics (al posto di /tier-list/win-rate)
  "/metashifting": "2026-09-25", // Ondata 1: title "patch notes" e riga sull'ultima patch
  "/tournaments": "2026-11-19", // 19/11: la Harvest Bowl in calendario (events.ts) con la scheda che porta a /events/harvest-bowl; 01/11: il Kickstarter della Alpha Edition in calendario (events.ts), senza nodo Event; 28/10: Crimson Cup e Steam Next Fest al passato (events.ts), senza la demo come presente; 07/10: Crimson Cup con cinque qualificazioni, montepremi del 05/10 e luoghi esclusi (events.ts); Ondata 2: formato della Crimson Cup con orari e fusi, voci collegate agli Event
  "/tournaments/[slug]": "2026-09-25", // Ondata 2: Event solo per i tornei pubblici, organizzatore per @id
  "/faq": "2026-12-16", // 16/12: quindici Leggendarie, risposte card-list e where-cards con la 0.9.1; 09/12: tredici Leggendarie, risposte card-list e where-cards con la 0.9 e la verifica dell'8/12; 25/11: risposte card-list e where-cards con la verifica del 25/11; 23/11: patch notes del 23/11 in cima alla risposta where-cards, otto lingue; 17/11: risposta legendaries (statistiche della patch del 17/11, Dr. Frank letto nel gioco l'11/11, testi cinesi ufficiali) e link alla patch del 17/11 in where-cards, otto lingue; 11/11: risposte card-list e where-cards con la verifica dell'11/11 in otto lingue; 09/11: risposta "kickstarter" su fino a quando è aperto; 05/11: 12 Leggendarie con Dr. Frank, 130 carte nel gioco, patch del 4/11 nelle risposte sulle carte; 28/10: la demo è finita: uscita in Accesso anticipato (0.8), free-to-play dalla pagina Steam, Kickstarter aperto, progressi trasferiti, Grandmaster, carte senza la Demo 2.0; 26/10: risposta "crimson-cup" con il vincitore (CoachCrono) e il link all'articolo; 07/10: risposta "crimson-cup" con le cinque qualificazioni e il montepremi del 05/10; 30/09: patch 0.7, risposte "languages" (13 lingue) e "where-cards"; 28/09: risposta "kickstarter" con la data confermata dal CEO di Koin Games; Ondata 3: 15 risposte, ognuna con la sua pagina primaria; Ondata 1: H1, link alle news
  "/about": "2026-12-16", // 16/12: come verifichiamo i dati: le 21 carte della 0.9.1 non ancora verificate; 09/12: come verifichiamo i dati con la verifica dell'8/12; 25/11: come verifichiamo i dati con la verifica del 25/11; 11/11: come verifichiamo i dati con la verifica dell'11/11 (otto lingue, file del gioco); 28/10: fra le fonti il post Steam dell'Accesso anticipato al posto della pagina della demo; Ondata 2: description, come verifichiamo i dati, disclaimer, link agli autori; 25/09: via World of Origins da fonti e metodo
  "/authors": "2026-09-27", // 27/09: la pagina si chiama Redazione (decisione di Pierluigi); Ondata 2: voci collegate alle Person
  "/authors/[slug]": "2026-09-27", // 27/09: "Tutta la redazione"; Ondata 2: Person unica, link al profilo della community, tagline di Davdas
  "/u/[username]": "2026-11-27", // 27/11: grafica «In onda» (sottopancia, tabellone con il win rate delle sue liste dal Tracker, classifica dei mazzi, contro il meta); 27/09, profili: VETRINA (copertina, accento, frase, Leggendaria del cuore, mazzo e video in evidenza, orari), SEGUI (tasto Segui), TRAGUARDI (traguardi, numeri pubblici della vetrina, tornei in evidenza), GUIDE (guide della community); ruoli del 27/09 (Creator, Autore) e bio da 600 caratteri; CREATOR: bio, canali e lingue, sameAs, tornei organizzati; Ondata 2: noindex senza contenuti, ProfilePage
  "/creators": "2026-11-12", // 12/11: il tasto verso la pagina per i creator diventa un riquadro con una riga per chi fa dirette o video; 30/10: tasto verso la pagina per i creator (/for-creators); ruoli del 27/09: "Creator e autori", filtro per ruolo; CREATOR: nascita della directory
  "/events/harvest-bowl": "2026-11-30", // 30/11: tasto verso /analytics/harvest-bowl; regole dei mazzi con la patch del 23/11 (non più quella del 17/11) e il suo link, otto lingue; 19/11: nascita della pagina dell'Harvest Bowl (orari, formato, premi, iscrizione, bacheca degli annunci)
  "/tracker-2": "2026-12-09", // 09/12: online con il Tracker 2.0; 08/12: nascita della pagina di OriginsMeta Tracker 2.0 (novità, per chi trasmette, aggiornamento, domande)
  "/twitch": "2026-11-12", // 12/11: nascita della pagina: Tracker più estensione Twitch in una schermata, il passo zero sul sito (accesso e richiesta del ruolo Creator), sette passi e i contatti
  "/for-creators": "2026-11-12", // 12/11: sotto i tasti della testata la riga verso /twitch (Tracker ed estensione in una schermata); 10/11: sezioni e guide degli strumenti a tendina (ac32960); 30/10: nascita della pagina per i creator (strumenti con le guide passo passo, media kit, ruolo Creator)
  "/market": "2026-12-16", // 16/12: colonne dall'alto in basso; 13/12: pezzi in gruppi per tipo, totali di vendite e ordini, prezzi per grado; nasce la sua sitemap
  "/market/listings": "2026-12-16", // 16/12: annunci sotto la media e colonne dall'alto in basso
  "/market/overview": "2026-12-24", // 24/12: vendite più alte per periodo; 14/12: nascita della panoramica
  "/market/sales": "2026-12-13", // 13/12: nascita della pagina delle vendite
  "/market/[slug]": "2026-12-13", // 13/12: vendite, ordini e prezzi per grado; title e description sul prezzo, indicizzabile da 10 vendite
} as const satisfies Record<string, Day>;

export type PageRoute = keyof typeof PAGE_UPDATED;

const DAY = /^(\d{4}-\d{2}-\d{2})/;

/** Il giorno di una data ISO o di un timestamp ("2026-09-24T16:59:00+02:00" → "2026-09-24"); undefined se non è una data. */
export function toDay(value: string | null | undefined): Day | undefined {
  const m = value ? DAY.exec(value.trim()) : null;
  return m && !Number.isNaN(Date.parse(`${m[1]}T00:00:00Z`)) ? m[1] : undefined;
}

/** Il giorno più recente fra quelli validi (le date ISO si confrontano come stringhe); undefined se non ce n'è nessuno. */
export function latestDay(values: Iterable<string | null | undefined>): Day | undefined {
  let best: Day | undefined;
  for (const v of values) {
    const d = toDay(v);
    if (d && (!best || d > best)) best = d;
  }
  return best;
}

/** Oggi in UTC, senza orario: il limite oltre il quale nessuna data può andare. */
export function todayUtc(now: Date = new Date()): Day {
  return now.toISOString().slice(0, 10);
}

/**
 * Il `lastmod` di un URL: il giorno più recente fra le date del contenuto, il giorno in cui la lingua è nata e
 * l'ultimo cambio di tutto il sito; poi tagliato a oggi, così una data scritta in anticipo non esce mai nel futuro.
 */
export function lastmodFor(locale: Locale, dates: Iterable<string | null | undefined>, today: Day): Day {
  const best = latestDay([...dates, LOCALE_SINCE[locale], SITE_WIDE_CHANGE]) ?? LOCALE_SINCE[locale];
  const limit = toDay(today) ?? best;
  return best > limit ? limit : best;
}

/** Il `lastmod` di una pagina: data del suo modello più le date dei dati che mostra. */
export function pageLastmod(route: PageRoute, locale: Locale, dates: Iterable<string | null | undefined>, today: Day): Day {
  return lastmodFor(locale, [PAGE_UPDATED[route], ...dates], today);
}
