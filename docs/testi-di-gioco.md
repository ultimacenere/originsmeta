# Testi di gioco in italiano e spagnolo (dal 25/09/2026), in francese (dall'08/10/2026), in portoghese e in tedesco (dal 20/10/2026)

Il gioco è tradotto: nella Demo 2.0 le carte hanno un testo ufficiale anche in italiano e in spagnolo, con le parole
chiave tradotte. Il 25/09/2026 li abbiamo letti tutti nel gioco (122 carte, collezione con le carte non possedute) e
ora sono quelli del sito. Questo file dice cosa ne segue e come rifare la verifica.

**Francese (08/10/2026)**: il gioco è tradotto anche in francese. Il sito è partito il 07/10/2026 con testi nostri e un
glossario provvisorio; l'08/10/2026 abbiamo letto nel gioco in francese le 122 carte della collezione (patch 0.7,
trascrizione in `docs/testi-ufficiali/fr.tsv`, `node scripts/official-texts.mjs fr --apply` scrive in
`src/lib/data/card-lore-fr.ts`) e allineato glossario, etichette, carte create, luoghi, guide e news. Il glossario
francese del gioco sta in `docs/francese.md` (Première frappe, case, Mauvais, "se produire"). In francese Twister Toss
ha già il testo della patch 0.7, che in inglese, italiano e spagnolo non abbiamo ancora riletto nel gioco.

**Portoghese (20/10/2026)**: il gioco è tradotto anche in portoghese del Brasile ("Português - Brasil"). Questa volta
i testi sono stati letti nel gioco prima di scrivere il resto: il 20/10/2026 le 122 carte della collezione (demo 0.7.1,
testi della patch 0.7, tasto "Não obtidas" acceso), trascrizione in `docs/testi-ufficiali/pt.tsv`,
`node scripts/official-texts.mjs pt --apply` scrive in `src/lib/data/card-lore-pt.ts` (campo `text`), `pt` sta in
`officialTextLocales`. Carte create e rimosse sono una traduzione nostra con il glossario del gioco, che sta in
`docs/portoghese.md` (Ao revelar, Atropelar, Toque mortífero, Primeiro golpe, Tiro certeiro, espaço, local, Maligno,
"acontece"; "Comida", il Food delle carte rimosse, è una scelta nostra). La trascrizione tiene le incoerenze del gioco: forme europee come
"se ainda lá não estiver" (Van Helsing) ed "Escolhe uma", "Mover um aliado" all'infinito (En Passant), "volto" minuscolo
dopo i due punti (Koschei). Anche qui Twister Toss ha già il testo della patch 0.7.

**Tedesco (20/10/2026)**: il gioco è tradotto anche in tedesco. Il sito è partito il pomeriggio del 20/10/2026 con
testi provvisori (Pierluigi: "per le carte testi provvisori finché non apro il game e ti avviso"); la sera stessa abbiamo
letto nel gioco in tedesco le 122 carte della collezione (demo 0.7.1, testi della patch 0.7, filtro "Nicht im Besitz"):
trascrizione in `docs/testi-ufficiali/de.tsv`, `node scripts/official-texts.mjs de --apply` (79 testi cambiati, 36
uguali), `de` in `officialTextLocales`. Il glossario del gioco (Beim Aufdecken, Bei Tod, Bei Vernichtung, Überrennen,
Todesberührung, Erstschlag, Präzisionsschuss, Feld, Ort, EINEN BELIEBIGEN, Kraft e Leben) sta in `docs/tedesco.md`
e vale per carte create e rimosse, luoghi, guide, news ed etichette, che restano traduzioni nostre ("Essen" per il Food
è una scelta nostra). Il provvisorio sbagliava quattro parole: Beim Tod, Beim Töten, Trampeln, Stärke. Anche qui Twister
Toss ha già il testo della patch 0.7.

**Russo (20/10/2026)**: partito il pomeriggio con una traduzione nostra provvisoria (glossario provvisorio: Натиск per
Trample, Переместить per Move, verbi all'imperativo), la notte stessa Pierluigi ha aperto la demo in «Русский»: i 122
testi della collezione (con «Не в коллекции» acceso; le 8 carte non possedute si trovano anche cercandole per nome) sono
in `docs/testi-ufficiali/ru.tsv`, scritti in `card-lore-ru.ts` da `node scripts/official-texts.mjs ru --apply` (100
diversi dai nostri, 15 uguali), e `ru` sta in `officialTextLocales`. Il glossario del gioco è in `docs/russo.md`: il
provvisorio sbagliava Trample (nel gioco «Пробивной удар») e la parola chiave Move («Перемещение»), e le carte del
gioco parlano in terza persona («Наносит», «Даёт», «Призывает»), non all'imperativo. Vale per carte create e rimosse,
luoghi, storico, guide, news ed etichette, che restano traduzioni nostre.

## La regola

- **Testi di gioco** (testo delle carte, carte create e rimosse, effetti dei luoghi): in italiano e spagnolo si usa il
  **testo ufficiale del gioco** quando c'è (`it` ed `es` in `src/lib/data/card-lore.ts`), altrimenti una traduzione
  nostra scritta con il **glossario ufficiale** qui sotto (carte create e rimosse, che la collezione non mostra; luoghi,
  finché non li confrontiamo nel gioco).
- **Nomi** di carte, carte create, luoghi e mazzi: restano in inglese, come nel gioco ("Evoca una Broomstick",
  "Invoca a Tweedledee", "tre Pumpkins").
- **Testi editoriali** (guide, news, storico dei bilanciamenti, interfaccia): anche loro usano i termini del gioco,
  per decisione di Pierluigi del 25/09/2026 ("ok allinea anche guide e news"). Quando la parola chiave sta per
  "l'abilità" si scrive "abilità Alla Rivelazione" / "habilidad Al revelar" ("la sua abilità Alla Rivelazione
  evoca…"); nelle tre guide introduttive (`origins-tcg-explained`, `play-the-demo`, `origins-tcg-locations`) la
  prima citazione di ogni parola chiave porta il nome inglese tra parentesi, "Alla Rivelazione (On Reveal)", perché
  chi ha giocato il playtest le conosce in inglese. Restano in inglese i nomi di carte, luoghi e mazzi (anche "On
  Reveal Mid Range"), le citazioni in inglese e le etichette Good / Evil / Neutral. "Casella" resta solo quando è
  quella dell'interfaccia (la casella di ricerca).
- **Pastiglie e guide dei mazzi** (25/09/2026, "traduci anche le pastiglie e le guide dei mazzi"): i tag di World of
  Origins sotto le schede carta e nei grafici dei mazzi hanno le etichette di `src/lib/keywordLabels.ts` (nomi
  ufficiali per le parole chiave del gioco, il verbo della carta per le categorie: Evoca / Invoca, Pesca / Roba…);
  il traduttore automatico delle guide dei mazzi usa lo stesso glossario (`GAME_KEYWORDS` in `deckTranslation.ts`,
  un test controlla che coincida con le etichette). Il testo che l'autore scrive nella sua lingua resta com'è.
- **Resta in inglese** solo il gergo: "mazzo move" / "mazo move" e l'etichetta d'archetipo Move/Combo, come midrange.

## Glossario ufficiale

Letto nei testi delle carte del gioco. Le parole chiave hanno la maiuscola anche a metà frase, come nel gioco.

| inglese | italiano | spagnolo |
|---|---|---|
| On Reveal: | Alla Rivelazione: | Al revelar: |
| On Death: | Alla Morte: | Al morir: |
| On Kill: | All'Uccisione: | Al matar: |
| Shield | Scudo | Escudo |
| Trample | Travolgere | Arrollar |
| Deathtouch | Tocco letale | Toque mortal |
| Defender | Difensore | Defensor |
| Rebirth | Rinascita | Renacer |
| First Strike | Primo colpo | Primer golpe |
| Double Attack | Doppio attacco | Ataque doble |
| Snipe 2 | Tiro di precisione 2 | Disparo certero 2 |
| Move (parola chiave) | Muovere | Mover |
| Move an ally / I move | Muovi un alleato / mi muovo | Mueve a un aliado / me muevo |
| I can Move each round | Posso Muovermi ogni round | Puedo Moverme cada ronda |
| Stun ANY character | Stordisci QUALSIASI personaggio | Aturde a CUALQUIER personaje |
| space | spazio (maschile: "uno spazio casuale") | espacio ("un espacio aleatorio") |
| location | luogo | ubicación |
| barrier / opponent's barrier | barriera / barriera avversaria | barrera / barrera del oponente |
| graveyard, board | cimitero, campo ("tabellone" prima della 0.9) | cementerio, tablero |
| a Good / Evil character (nel testo) | un personaggio Buono / i personaggi Malvagi | un personaje Bueno / los personajes Malvados |
| ANY, ALL | QUALSIASI, TUTTI / TUTTE | CUALQUIER, TODOS / TODAS |
| Choose one: … OR … | Scegline uno: … OPPURE … (anche "Scegli uno: … O …") | Elige una: … O … |
| deal 3 damage | Infliggi 3 danni ("1 danno") | Inflige 3 de daño |
| heal 3 damage from | Cura 3 danni a | Cura 3 de daño de |
| return … to its owner's hand | Riporta … nella mano del suo proprietario | Devuelve … a la mano de su dueño |
| permanently | in modo permanente / permanentemente | permanentemente |
| this round, each round, next round | in questo round, ogni round, nel prossimo round | esta ronda, cada ronda, la próxima ronda |
| +1 mana | +1 mana | +1 maná |
| Summon, Draw, Discard, Destroy | Evoca, Pesca, Scarta, Distruggi | Invoca, Roba, Descarta, Destruye |

Etichette sulla carta: **Good / Evil** restano in inglese anche nel gioco tradotto (è la fascia sotto il nome), mentre
nel testo delle regole il gioco scrive "Buono / Malvagi" e "Bueno / Malvados".

Stile del gioco da imitare nei testi nostri:
- **Italiano**: dalla 0.9 ⚔️ è maschile ("il mio ⚔️"), prima era femminile; il personaggio parla al maschile
  anche quando è una donna ("Quando vengo scartato", Esmeralda); le abilità "avvengono" ("Quando avviene un'abilità
  Alla Rivelazione", "Impedisci che TUTTE le abilità Alla Rivelazione avvengano qui").
- **Spagnolo**: indicativo dopo "cuando" ("Cuando juegas", "Cuando recibo daño", "Cuando un enemigo daña") e dopo
  "después de que" ("Después de que un enemigo es jugado aquí"); congiuntivo solo dove la grammatica lo vuole ("el
  primer hechizo que juegues", "hasta que sea objetivo"); le abilità "ocurren"; "frente a mí" / "frente a él";
  personaggio al maschile ("Cuando soy descartado").

## Come si rifà la verifica (dopo ogni patch)

**Dall'11/11/2026 si parte dai file del gioco** (Accesso anticipato 0.8.2, verifica di quel giorno: 130 carte, otto lingue):

1. Aprire il gioco una volta dopo la patch, così scarica i dati nuovi delle carte in
   `%USERPROFILE%\AppData\LocalLow\Koin Games\Origins TCG\Data\production\<id>\<versione>\CardBaseData`.
2. `node scripts/game-texts.mjs` legge in sola lettura quei dati e le tabelle delle traduzioni nella cartella del gioco
   (Steam), e riscrive `docs/testi-ufficiali/<lingua>.tsv` per italiano, spagnolo, francese, portoghese, tedesco, russo e
   cinese semplificato, nella notazione del sito; con `--json <file>` scrive anche costo, statistiche, rarità, testi delle
   carte create e potere leggendario (quello della finestra della carta nella collezione, per `legendaryPowers` di
   `cardPage.ts`) di tutte le carte, da confrontare con `cards.ts`.
3. `node scripts/official-texts.mjs <lingua>` dice quali testi del sito sono diversi e `--apply` li scrive. L'inglese, le
   carte entrate con una patch (`enteredGame`) e le carte create non passano da lì: si correggono nei file dei testi a
   mano, come l'11/11/2026.
4. Poi si riguarda la collezione nel gioco, un costo alla volta (filtri 0-1 … 8+), per i nomi, le statistiche e le carte
   che i dati non dicono; le differenze dei dati che non vengono da una patch (rarità, costo) vanno in `card-lore.ts`,
   campi `mana` e `rarity`. Refusi del gioco che il sito non copia: Boogeyman in inglese ("its me").

**Verifica del 25/11/2026** (dopo la patch del 23/11, gioco aperto da Pierluigi alle 10:39, dati ancora nella cartella `v0-8-2`): `game-texts.mjs --json` confrontato con `cards.ts`, 152 carte attive uguali per costo, statistiche, rarità, allineamento e testo inglese; poteri delle 12 Leggendarie e testi delle sette lingue (115 per lingua) uguali; unica differenza il refuso di Boogeyman. `cardsVerified` al 25/11 e le frasi "verificate nel gioco il…" di dizionari, FAQ, guida alle Leggendarie e llms.txt aggiornate; le news restano con le loro date. Il Tracker installato (0.5.4) ha ancora la sua copia delle carte dell'11/11: si allinea con la prossima release.

**Verifica dell'08/12/2026** (0.9, build 27229551, dati letti alle 23:55): 142 carte della collezione, le 130 di prima e le dodici nuove, uguali per costo, statistiche, rarità e allineamento. I testi delle otto lingue sono riallineati al gioco, carte create comprese; unica differenza rimasta il refuso di Boogeyman. L'italiano del gioco ora scrive "Alla Rivelazione", "Alla Morte" e "All'Uccisione", usa ⚔️ al maschile e "campo" per board: le parole chiave sono cambiate in glossario, etichette, guide, storico e luoghi, mentre "tabellone" resta nei testi nostri; le news vecchie restano com'erano. Il Tracker installato e l'estensione Twitch hanno ancora la loro copia delle carte.

**Prima dell'11/11/2026 la verifica era solo a vista**, così:

1. Nel gioco, lingua italiana o spagnola: "I miei deck" / "Mis mazos" → scheda Carte, filtro "Non posseduto" /
   "No poseído" acceso (le carte non possedute sono sbiadite, conviene ingrandirle), ordine per mana. Otto carte per
   schermata; tre scatti della rotella scorrono di una fila.
2. Si trascrive in `docs/testi-ufficiali/<lingua>.tsv`, una carta per riga ("Nome<TAB>testo", `\n` per gli a capo,
   statistiche come nel sito: `[5⚔️/3❤️]`). Il file com'è oggi è la lettura del 25/09/2026: basta correggere le righe
   che cambiano.
3. `node scripts/official-texts.mjs it` (o `es`, `fr`, `pt`, `de`, `ru`) elenca le carte il cui testo nel sito è diverso dalla trascrizione e
   controlla che ci siano tutte le carte e gli stessi a capo dell'inglese; con `--apply` scrive in `card-lore.ts` (per il
   francese in `card-lore-fr.ts`, per il portoghese in `card-lore-pt.ts`, campo `text`).
4. Le carte nuove della patch prendono anche la riga `origin` e il resto della voce, come sempre.
