import type { Locale } from "./i18n";

/**
 * Testi della pagina /tracker-2 (03/12/2026), la pagina di OriginsMeta Tracker 2.0, nelle otto lingue, più il riquadro
 * che la annuncia in cima a /tracker. L'inglese è il tipo di riferimento. Questo file non importa niente a runtime, così
 * lo carica anche `node --test` (test in tracker2Labels.test.ts).
 *
 * Regola di Pierluigi (03/12/2026): "creiamo una pagina dedicata per il tracker 2.0 con le spiegazioni di che cosa fa
 * (senza parlare delle api o dei file, non spieghiamo un cazzo che ci copiano subito)". Quindi la pagina dice che cosa fa
 * l'app per chi gioca e per chi trasmette, MAI come lo fa: niente file del gioco, registro della partita, nomi di file,
 * API, OCR, scanner, "legge lo schermo". Il test rifiuta le parole che lo direbbero, in tutte le lingue.
 *
 * Solo fatti della scheda del 03/12/2026 (verità del codice dell'app 2.0): niente promesse, niente date che Koin non ha
 * dato (la 2.0 esce con la 0.9 del gioco). Mai nomi di giocatori, mai il rank dell'avversario né se l'avversario è un
 * bot: si dice solo che le partite contro i bot non si registrano. Registro: tú, vous (spazio insecabile prima di : ; ?
 * ! e dentro « »), você, du, вы, 你 (spazio fra cinese e lettere latine). Nomi dei tasti dell'app come li mostra l'app:
 * in inglese, italiano e spagnolo; nelle altre lingue l'app è in inglese.
 */

export const TRACKER2_PATH = "/tracker-2";

/** La copertina di news e slide della 2.0 (la prepara la sessione principale): finché non c'è, l'immagine di riserva. */
export const TRACKER2_IMAGE = "/media/news-tracker-2-0.webp";
export const TRACKER2_IMAGE_FALLBACK = "/media/analytics/tracker-cover.webp";

/** L'ancora della guida del Tracker in /for-creators (la tendina si apre da sola con l'ancora). */
export const TRACKER2_CREATORS_PATH = "/for-creators#tracker";

/** Il nome dell'opzione dell'app che nasconde la mano su Twitch, come lo mostra l'app (tracker/src/renderer/app.ts). */
export const HIDE_HAND_BUTTON: Record<Locale, string> = {
  en: "Hide my hand from viewers",
  it: "Nascondi la mia mano agli spettatori",
  es: "Ocultar mi mano a los espectadores",
  fr: "Hide my hand from viewers",
  pt: "Hide my hand from viewers",
  de: "Hide my hand from viewers",
  ru: "Hide my hand from viewers",
  "zh-cn": "Hide my hand from viewers",
};

export type Tracker2Item = { title: string; text: string };

export type Tracker2Labels = {
  meta: { title: string; description: string; imageAlt: string };
  h1: string;
  /** scritta a penna accanto al titolo */
  penNote: string;
  lead: string;
  /** che cosa serve, una riga sotto i tasti */
  needs: string;
  news: { title: string; items: Tracker2Item[]; winrate: string; winrateLink: string };
  stream: { title: string; lead: string; items: Tracker2Item[]; twitchLink: string; creatorsLink: string };
  update: { title: string; items: string[]; newcomer: string };
  faq: { title: string; items: { q: string; a: string }[] };
  /** il riquadro in cima a /tracker che porta qui */
  fromTracker: { title: string; text: string; link: string };
};

export const tracker2Labels: Record<Locale, Tracker2Labels> = {
  en: {
    meta: {
      title: "OriginsMeta Tracker 2.0: what's new for Origins TCG",
      description: "OriginsMeta Tracker 2.0 records your Origins TCG matches round by round, tracks deck, graveyards and barriers live and brings the board to Twitch. Free.",
      imageAlt: "OriginsMeta Tracker 2.0 for Origins TCG",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "arrives with 0.9",
    lead: "The new version of the Windows app that records your Origins TCG matches on its own: more precise, lighter, with panels in the game's style and everything you need to stream on Twitch.",
    needs: "Free, for Windows 10 and 11 (64-bit), with an OriginsMeta account.",
    news: {
      title: "What's new",
      items: [
        { title: "Every match, round by round", text: "At the end of each match it records result, deck, queue (ranked or Casual), the opposing Legendary and the cards played by you and your opponent in every round." },
        { title: "More precise with 0.9", text: "Every card, spells included, with who played it." },
        { title: "Mulligan counted right", text: "The cards you send back leave your hand, and the cards in your deck are counted right." },
        { title: "Live deck tracker", text: "The cards left in your deck, drawn and played, plus the cards your opponent has revealed." },
        { title: "Exact graveyards", text: "Yours and your opponent's, with the cards that come back into play." },
        { title: "Round, mana, barriers and locations", text: "The round, your mana, barrier health and locations with name and text, live in the panels above the game, on OBS and on Twitch." },
        { title: "In the game's style", text: "Panels with the game's fonts and colors, and the detail card just like in a match." },
        { title: "Lighter on your PC", text: "With 0.9 the app weighs less on your computer while you play." },
      ],
      winrate: "Your matches also go into the site's anonymous win rates: only totals, never who played.",
      winrateLink: "Go to Analytics",
    },
    stream: {
      title: "For streamers",
      lead: "With the OriginsMeta Twitch extension your viewers follow the match the way you see it.",
      items: [
        { title: "Readable cards on the board", text: "Viewers hover over the cards on the board and read them." },
        { title: "Your deck, the revealed cards", text: "They open your deck and the cards your opponent has revealed." },
        { title: "The whole table on Twitch", text: "Locations with name and text, the round and barrier health, for your viewers too." },
        { title: "Your hand stays yours", text: "Turn on “Hide my hand from viewers” in the app: viewers don't see the cards in your hand." },
      ],
      twitchLink: "Set up your Twitch layout",
      creatorsLink: "Guides for creators",
    },
    update: {
      title: "Already have it?",
      items: [
        "It updates on its own: if you have 0.5 or later, 2.0 arrives without you doing anything.",
        "Keep the game closed while the app updates and restarts: it will ask you.",
        "It works even if your game isn't updated yet.",
      ],
      newcomer: "Don't have it yet? Download it for free and follow the install guide.",
    },
    faq: {
      title: "Questions",
      items: [
        { q: "Is it free?", a: "Yes, OriginsMeta Tracker is free." },
        { q: "Do I need an account?", a: "Yes, a free OriginsMeta account: the app downloads and works only linked to your account. You sign in with Discord or your email, no password." },
        { q: "Which PCs does it run on?", a: "Windows 10 and 11 (64-bit), with Origins TCG installed from Steam." },
        { q: "Does it modify the game?", a: "No. OriginsMeta Tracker never modifies Origins TCG." },
        { q: "Does it record matches against bots?", a: "No. It doesn't record friendly matches or matches against bots: training, bosses and tutorial." },
        { q: "What do others see?", a: "Your matches stay in your account; on the site they only go into the anonymous win rates. Never player names, never your opponent's rank." },
      ],
    },
    fromTracker: { title: "New: OriginsMeta Tracker 2.0", text: "What changes for players and streamers.", link: "Discover 2.0" },
  },
  it: {
    meta: {
      title: "OriginsMeta Tracker 2.0: le novità per Origins TCG",
      description: "OriginsMeta Tracker 2.0 registra le tue partite di Origins TCG round per round, segue mazzo, cimiteri e barriere dal vivo e porta il tabellone su Twitch.",
      imageAlt: "OriginsMeta Tracker 2.0 per Origins TCG",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "arriva con la 0.9",
    lead: "La nuova versione dell'app per Windows che registra da sola le tue partite di Origins TCG: più precisa, più leggera, con i pannelli nello stile del gioco e tutto quello che serve per le dirette su Twitch.",
    needs: "Gratis, per Windows 10 e 11 a 64 bit, con un account OriginsMeta.",
    news: {
      title: "Che cosa c'è di nuovo",
      items: [
        { title: "Ogni partita, round per round", text: "A fine partita registra esito, mazzo, coda (classificata o Casual), la Leggendaria avversaria e le carte giocate da te e dall'avversario in ogni round." },
        { title: "Più precisa con la 0.9", text: "Ogni carta, anche le magie, con chi l'ha giocata." },
        { title: "Mulligan contato giusto", text: "Le carte che rimandi escono dalla mano e quelle nel mazzo si contano giuste." },
        { title: "Deck tracker dal vivo", text: "Le carte rimaste nel mazzo, pescate e giocate, più quelle che l'avversario ha rivelato." },
        { title: "Cimiteri esatti", text: "Il tuo e quello dell'avversario, con le carte che tornano in campo." },
        { title: "Round, mana, barriere e luoghi", text: "Il round, il mana, la vita delle barriere e i luoghi con nome e testo, dal vivo nei pannelli sopra il gioco, su OBS e su Twitch." },
        { title: "Nello stile del gioco", text: "Pannelli con i font e i colori del gioco e la carta di dettaglio come la vedi in partita." },
        { title: "Più leggera sul PC", text: "Con la 0.9 l'app pesa meno sul computer mentre giochi." },
      ],
      winrate: "Le tue partite entrano anche nei win rate anonimi del sito: solo i totali, mai chi ha giocato.",
      winrateLink: "Vai ad Analytics",
    },
    stream: {
      title: "Per chi trasmette",
      lead: "Con l'estensione Twitch di OriginsMeta chi ti guarda segue la partita come la vedi tu.",
      items: [
        { title: "Carte leggibili sul tabellone", text: "Chi guarda passa il mouse sulle carte sul tabellone e le legge." },
        { title: "Il tuo mazzo, le carte rivelate", text: "Apre il tuo mazzo e le carte che l'avversario ha rivelato." },
        { title: "Tutto il tavolo su Twitch", text: "I luoghi con nome e testo, il round e la vita delle barriere, anche per chi ti guarda." },
        { title: "La tua mano resta tua", text: "Accendi «Nascondi la mia mano agli spettatori» nell'app: chi guarda non vede le carte che hai in mano." },
      ],
      twitchLink: "Prepara il layout di Twitch",
      creatorsLink: "Le guide per i creator",
    },
    update: {
      title: "Ce l'hai già?",
      items: [
        "Si aggiorna da sola: se hai la 0.5 o una versione successiva, la 2.0 arriva senza che tu faccia niente.",
        "Tieni chiuso il gioco mentre l'app si aggiorna e si riavvia: te lo chiede lei.",
        "Funziona anche se il gioco non è ancora aggiornato.",
      ],
      newcomer: "Non ce l'hai? Scaricala gratis e segui la guida d'installazione.",
    },
    faq: {
      title: "Domande",
      items: [
        { q: "È gratis?", a: "Sì, OriginsMeta Tracker è gratis." },
        { q: "Serve un account?", a: "Sì, un account OriginsMeta gratuito: l'app si scarica e funziona solo collegata al tuo account. Si accede con Discord o con l'email, senza password." },
        { q: "Su quali PC funziona?", a: "Su Windows 10 e 11 a 64 bit, con Origins TCG installato da Steam." },
        { q: "Modifica il gioco?", a: "No. OriginsMeta Tracker non modifica mai Origins TCG." },
        { q: "Registra le partite contro i bot?", a: "No. Non registra le amichevoli né le partite contro i bot: allenamento, boss e tutorial." },
        { q: "Che cosa vedono gli altri?", a: "Le tue partite restano nel tuo account; sul sito entrano solo nei win rate anonimi. Mai i nomi dei giocatori, mai il rank dell'avversario." },
      ],
    },
    fromTracker: { title: "Novità: OriginsMeta Tracker 2.0", text: "Che cosa cambia per chi gioca e per chi trasmette.", link: "Scopri la 2.0" },
  },
  es: {
    meta: {
      title: "OriginsMeta Tracker 2.0: novedades para Origins TCG",
      description: "OriginsMeta Tracker 2.0 registra tus partidas de Origins TCG ronda a ronda, sigue mazo, cementerios y barreras en directo y lleva el tablero a Twitch.",
      imageAlt: "OriginsMeta Tracker 2.0 para Origins TCG",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "llega con la 0.9",
    lead: "La nueva versión de la app para Windows que registra sola tus partidas de Origins TCG: más precisa, más ligera, con paneles al estilo del juego y todo lo que necesitas para hacer directos en Twitch.",
    needs: "Gratis, para Windows 10 y 11 de 64 bits, con una cuenta de OriginsMeta.",
    news: {
      title: "Qué hay de nuevo",
      items: [
        { title: "Cada partida, ronda a ronda", text: "Al final de cada partida registra resultado, mazo, cola (clasificatoria o Casual), la Legendaria rival y las cartas que jugaron tú y tu rival en cada ronda." },
        { title: "Más precisa con la 0.9", text: "Cada carta, también los hechizos, con quién la jugó." },
        { title: "Mulligan bien contado", text: "Las cartas que devuelves salen de tu mano y las del mazo se cuentan bien." },
        { title: "Deck tracker en directo", text: "Las cartas que quedan en tu mazo, las robadas y las jugadas, más las que reveló tu rival." },
        { title: "Cementerios exactos", text: "El tuyo y el de tu rival, con las cartas que vuelven al juego." },
        { title: "Ronda, maná, barreras y ubicaciones", text: "La ronda, el maná, la vida de las barreras y las ubicaciones con nombre y texto, en directo en los paneles sobre el juego, en OBS y en Twitch." },
        { title: "Al estilo del juego", text: "Paneles con las fuentes y los colores del juego y la carta de detalle como la ves en la partida." },
        { title: "Más ligera para tu PC", text: "Con la 0.9 la app pesa menos en tu PC mientras juegas." },
      ],
      winrate: "Tus partidas también entran en el win rate anónimo del sitio: solo totales, nunca quién jugó.",
      winrateLink: "Ir a Analytics",
    },
    stream: {
      title: "Para quien hace directos",
      lead: "Con la extensión de Twitch de OriginsMeta, tu público sigue la partida como la ves tú.",
      items: [
        { title: "Cartas legibles en el tablero", text: "Tu público pasa el cursor sobre las cartas del tablero y las lee." },
        { title: "Tu mazo y las cartas reveladas", text: "Abre tu mazo y las cartas que reveló tu rival." },
        { title: "Toda la mesa en Twitch", text: "Las ubicaciones con nombre y texto, la ronda y la vida de las barreras, también para tu público." },
        { title: "Tu mano es solo tuya", text: "Activa «Ocultar mi mano a los espectadores» en la app: tu público no ve las cartas de tu mano." },
      ],
      twitchLink: "Prepara tu layout de Twitch",
      creatorsLink: "Guías para creadores",
    },
    update: {
      title: "¿Ya la tienes?",
      items: [
        "Se actualiza sola: si tienes la 0.5 o una versión posterior, la 2.0 llega sin que hagas nada.",
        "Mantén el juego cerrado mientras la app se actualiza y se reinicia: te lo pedirá.",
        "Funciona aunque tu juego todavía no esté actualizado.",
      ],
      newcomer: "¿No la tienes? Descárgala gratis y sigue la guía de instalación.",
    },
    faq: {
      title: "Preguntas",
      items: [
        { q: "¿Es gratis?", a: "Sí, OriginsMeta Tracker es gratis." },
        { q: "¿Necesito una cuenta?", a: "Sí, una cuenta gratuita de OriginsMeta: la app se descarga y funciona solo vinculada a tu cuenta. Inicias sesión con Discord o con tu email, sin contraseña." },
        { q: "¿En qué PC funciona?", a: "En Windows 10 y 11 de 64 bits, con Origins TCG instalado desde Steam." },
        { q: "¿Modifica el juego?", a: "No. OriginsMeta Tracker nunca modifica Origins TCG." },
        { q: "¿Registra las partidas contra bots?", a: "No. No registra las partidas amistosas ni las partidas contra bots: entrenamiento, jefes y tutorial." },
        { q: "¿Qué ven los demás?", a: "Tus partidas se quedan en tu cuenta; en el sitio solo entran en el win rate anónimo. Nunca nombres de jugadores, nunca el rango de tu rival." },
      ],
    },
    fromTracker: { title: "Novedad: OriginsMeta Tracker 2.0", text: "Qué cambia para quien juega y para quien hace directos.", link: "Descubre la 2.0" },
  },
  fr: {
    meta: {
      title: "OriginsMeta Tracker 2.0 : les nouveautés pour Origins TCG",
      description: "OriginsMeta Tracker 2.0 enregistre vos parties d'Origins TCG manche par manche, suit deck, cimetières et barrières en direct et amène le plateau sur Twitch.",
      imageAlt: "OriginsMeta Tracker 2.0 pour Origins TCG",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "arrive avec la 0.9",
    lead: "La nouvelle version de l'application Windows qui enregistre seule vos parties d'Origins TCG : plus précise, plus légère, avec des panneaux dans le style du jeu et tout ce qu'il faut pour streamer sur Twitch.",
    needs: "Gratuit, pour Windows 10 et 11 (64 bits), avec un compte OriginsMeta.",
    news: {
      title: "Les nouveautés",
      items: [
        { title: "Chaque partie, manche par manche", text: "À la fin de chaque partie, elle enregistre le résultat, le deck, le mode (classé ou Casual), la Légendaire adverse et les cartes jouées par vous et par votre adversaire à chaque manche." },
        { title: "Plus précise avec la 0.9", text: "Chaque carte, sorts compris, avec qui l'a jouée." },
        { title: "Mulligan bien compté", text: "Les cartes que vous renvoyez quittent votre main et celles du deck sont comptées juste." },
        { title: "Deck tracker en direct", text: "Les cartes qui restent dans votre deck, piochées et jouées, et celles que votre adversaire a révélées." },
        { title: "Cimetières exacts", text: "Le vôtre et celui de votre adversaire, avec les cartes qui reviennent en jeu." },
        { title: "Manche, mana, barrières et lieux", text: "La manche, le mana, la vie des barrières et les lieux avec leur nom et leur texte, en direct dans les panneaux au-dessus du jeu, sur OBS et sur Twitch." },
        { title: "Dans le style du jeu", text: "Des panneaux avec les polices et les couleurs du jeu, et la carte de détail comme en partie." },
        { title: "Plus légère pour votre PC", text: "Avec la 0.9, l'application pèse moins sur votre ordinateur pendant que vous jouez." },
      ],
      winrate: "Vos parties entrent aussi dans les win rates anonymes du site : seulement des totaux, jamais qui a joué.",
      winrateLink: "Voir Analytics",
    },
    stream: {
      title: "Pour les streamers",
      lead: "Avec l'extension Twitch d'OriginsMeta, votre public suit la partie comme vous la voyez.",
      items: [
        { title: "Des cartes lisibles sur le plateau", text: "Votre public survole les cartes du plateau avec la souris et les lit." },
        { title: "Votre deck, les cartes révélées", text: "Il ouvre votre deck et les cartes que votre adversaire a révélées." },
        { title: "Toute la table sur Twitch", text: "Les lieux avec leur nom et leur texte, la manche et la vie des barrières, pour votre public aussi." },
        { title: "Votre main reste à vous", text: "Activez « Hide my hand from viewers » dans l'application : votre public ne voit pas les cartes de votre main." },
      ],
      twitchLink: "Préparer votre layout Twitch",
      creatorsLink: "Les guides pour les créateurs",
    },
    update: {
      title: "Vous l'avez déjà ?",
      items: [
        "Elle se met à jour toute seule : si vous avez la 0.5 ou une version plus récente, la 2.0 arrive sans rien faire.",
        "Gardez le jeu fermé pendant que l'application se met à jour et redémarre : elle vous le demande.",
        "Elle fonctionne même si votre jeu n'est pas encore à jour.",
      ],
      newcomer: "Vous ne l'avez pas ? Téléchargez-la gratuitement et suivez le guide d'installation.",
    },
    faq: {
      title: "Questions",
      items: [
        { q: "C'est gratuit ?", a: "Oui, OriginsMeta Tracker est gratuit." },
        { q: "Faut-il un compte ?", a: "Oui, un compte OriginsMeta gratuit : l'application se télécharge et ne fonctionne qu'associée à votre compte. Vous vous connectez avec Discord ou votre e-mail, sans mot de passe." },
        { q: "Sur quels PC fonctionne-t-elle ?", a: "Sous Windows 10 et 11 (64 bits), avec Origins TCG installé depuis Steam." },
        { q: "Modifie-t-elle le jeu ?", a: "Non. OriginsMeta Tracker ne modifie jamais Origins TCG." },
        { q: "Enregistre-t-elle les parties contre les bots ?", a: "Non. Elle n'enregistre ni les parties amicales ni les parties contre les bots : entraînement, boss et tutoriel." },
        { q: "Que voient les autres ?", a: "Vos parties restent dans votre compte ; sur le site, elles n'entrent que dans les win rates anonymes. Jamais de noms de joueurs, jamais le rang de votre adversaire." },
      ],
    },
    fromTracker: { title: "Nouveau : OriginsMeta Tracker 2.0", text: "Ce qui change pour les joueurs et les streamers.", link: "Découvrir la 2.0" },
  },
  pt: {
    meta: {
      title: "OriginsMeta Tracker 2.0: novidades para Origins TCG",
      description: "O OriginsMeta Tracker 2.0 registra suas partidas de Origins TCG rodada a rodada, acompanha deck, cemitérios e barreiras ao vivo e leva o tabuleiro à Twitch.",
      imageAlt: "OriginsMeta Tracker 2.0 para Origins TCG",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "chega com a 0.9",
    lead: "A nova versão do app para Windows que registra sozinho as suas partidas de Origins TCG: mais preciso, mais leve, com painéis no estilo do jogo e tudo o que você precisa para fazer live na Twitch.",
    needs: "Grátis, para Windows 10 e 11 (64 bits), com uma conta do OriginsMeta.",
    news: {
      title: "O que há de novo",
      items: [
        { title: "Cada partida, rodada a rodada", text: "No fim de cada partida, registra resultado, deck, fila (Competitivo ou Casual), a Lendária do oponente e as cartas jogadas por você e pelo oponente em cada rodada." },
        { title: "Mais preciso com a 0.9", text: "Cada carta, feitiços incluídos, com quem a jogou." },
        { title: "Mulligan contado certo", text: "As cartas que você devolve saem da mão, e as do deck são contadas certo." },
        { title: "Deck tracker ao vivo", text: "As cartas que restam no deck, compradas e jogadas, e as que o oponente revelou." },
        { title: "Cemitérios exatos", text: "O seu e o do oponente, com as cartas que voltam ao jogo." },
        { title: "Rodada, mana, barreiras e locais", text: "A rodada, a mana, a vida das barreiras e os locais com nome e texto, ao vivo nos painéis em cima do jogo, no OBS e na Twitch." },
        { title: "No estilo do jogo", text: "Painéis com as fontes e as cores do jogo e a carta de detalhe como você vê na partida." },
        { title: "Mais leve no seu PC", text: "Com a 0.9, o app pesa menos no seu computador enquanto você joga." },
      ],
      winrate: "As suas partidas também entram nos win rates anônimos do site: só totais, nunca quem jogou.",
      winrateLink: "Ir para o Analytics",
    },
    stream: {
      title: "Para quem faz live",
      lead: "Com a extensão da Twitch do OriginsMeta, quem assiste acompanha a partida do jeito que você vê.",
      items: [
        { title: "Cartas legíveis no tabuleiro", text: "Quem assiste passa o mouse sobre as cartas do tabuleiro e lê cada uma." },
        { title: "O seu deck, as cartas reveladas", text: "Abre o seu deck e as cartas que o oponente revelou." },
        { title: "A mesa inteira na Twitch", text: "Os locais com nome e texto, a rodada e a vida das barreiras, para quem assiste também." },
        { title: "A sua mão é só sua", text: "Ative “Hide my hand from viewers” no app: quem assiste não vê as cartas da sua mão." },
      ],
      twitchLink: "Monte o seu layout da Twitch",
      creatorsLink: "Guias para criadores",
    },
    update: {
      title: "Já tem o app?",
      items: [
        "Ele se atualiza sozinho: se você tem a 0.5 ou uma versão mais nova, a 2.0 chega sem você fazer nada.",
        "Mantenha o jogo fechado enquanto o app se atualiza e reinicia: ele vai pedir.",
        "Funciona mesmo se o seu jogo ainda não estiver atualizado.",
      ],
      newcomer: "Ainda não tem? Baixe de graça e siga o guia de instalação.",
    },
    faq: {
      title: "Perguntas",
      items: [
        { q: "É grátis?", a: "Sim, o OriginsMeta Tracker é grátis." },
        { q: "Preciso de uma conta?", a: "Sim, uma conta gratuita do OriginsMeta: o app só pode ser baixado e só funciona vinculado à sua conta. Você entra com o Discord ou com o seu e-mail, sem senha." },
        { q: "Em quais PCs funciona?", a: "No Windows 10 e 11 (64 bits), com o Origins TCG instalado pela Steam." },
        { q: "Ele modifica o jogo?", a: "Não. O OriginsMeta Tracker nunca modifica o Origins TCG." },
        { q: "Registra as partidas contra bots?", a: "Não. Não registra partidas amistosas nem partidas contra bots: treino, chefes e tutorial." },
        { q: "O que os outros veem?", a: "As suas partidas ficam na sua conta; no site, entram só nos win rates anônimos. Nunca nomes de jogadores, nunca o rank do oponente." },
      ],
    },
    fromTracker: { title: "Novidade: OriginsMeta Tracker 2.0", text: "O que muda para quem joga e para quem faz live.", link: "Conheça a 2.0" },
  },
  de: {
    meta: {
      title: "OriginsMeta Tracker 2.0: Neuheiten für Origins TCG",
      description: "OriginsMeta Tracker 2.0 erfasst deine Matches in Origins TCG Runde für Runde, zeigt Deck, Friedhöfe und Barrieren live und bringt das Spielfeld auf Twitch.",
      imageAlt: "OriginsMeta Tracker 2.0 für Origins TCG",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "kommt mit 0.9",
    lead: "Die neue Version der Windows-App, die deine Matches in Origins TCG von selbst erfasst: genauer, leichter, mit Panels im Stil des Spiels und allem, was du zum Streamen auf Twitch brauchst.",
    needs: "Kostenlos, für Windows 10 und 11 (64 Bit), mit einem OriginsMeta-Konto.",
    news: {
      title: "Was ist neu",
      items: [
        { title: "Jedes Match, Runde für Runde", text: "Am Ende jedes Matches erfasst sie Ergebnis, Deck, Modus (Ranglisten oder Casual), die gegnerische Legendäre und die Karten, die du und dein Gegner in jeder Runde gespielt habt." },
        { title: "Genauer mit 0.9", text: "Jede Karte, auch Zauber, und wer sie gespielt hat." },
        { title: "Mulligan richtig gezählt", text: "Die Karten, die du zurücklegst, verlassen deine Hand, und die Karten im Deck werden richtig gezählt." },
        { title: "Deck tracker live", text: "Die Karten, die noch im Deck sind, gezogene und gespielte, dazu die Karten, die dein Gegner aufgedeckt hat." },
        { title: "Genaue Friedhöfe", text: "Deiner und der deines Gegners, mit den Karten, die zurück ins Spiel kommen." },
        { title: "Runde, Mana, Barrieren und Orte", text: "Die Runde, das Mana, das Leben der Barrieren und die Orte mit Name und Text, live in den Panels über dem Spiel, in OBS und auf Twitch." },
        { title: "Im Stil des Spiels", text: "Panels mit den Schriften und Farben des Spiels und die Detailkarte wie im Match." },
        { title: "Leichter für deinen PC", text: "Mit 0.9 belastet die App deinen Computer beim Spielen weniger." },
      ],
      winrate: "Deine Matches fließen auch in die anonymen Win-Rates der Website ein: nur Summen, nie wer gespielt hat.",
      winrateLink: "Zu Analytics",
    },
    stream: {
      title: "Für Streamer",
      lead: "Mit der Twitch-Erweiterung von OriginsMeta verfolgen deine Zuschauer das Match so, wie du es siehst.",
      items: [
        { title: "Lesbare Karten auf dem Spielfeld", text: "Deine Zuschauer fahren mit der Maus über die Karten auf dem Spielfeld und lesen sie." },
        { title: "Dein Deck, die aufgedeckten Karten", text: "Sie öffnen dein Deck und die Karten, die dein Gegner aufgedeckt hat." },
        { title: "Der ganze Tisch auf Twitch", text: "Die Orte mit Name und Text, die Runde und das Leben der Barrieren, auch für deine Zuschauer." },
        { title: "Deine Hand bleibt deine", text: "Schalte in der App „Hide my hand from viewers“ ein: Deine Zuschauer sehen die Karten auf deiner Hand nicht." },
      ],
      twitchLink: "Twitch-Layout einrichten",
      creatorsLink: "Anleitungen für Creator",
    },
    update: {
      title: "Hast du sie schon?",
      items: [
        "Sie aktualisiert sich von selbst: Ab Version 0.5 kommt die 2.0, ohne dass du etwas tun musst.",
        "Lass das Spiel geschlossen, während sich die App aktualisiert und neu startet: Sie sagt es dir.",
        "Sie funktioniert auch, wenn dein Spiel noch nicht aktualisiert ist.",
      ],
      newcomer: "Noch nicht installiert? Lade sie kostenlos herunter und folge der Installationsanleitung.",
    },
    faq: {
      title: "Fragen",
      items: [
        { q: "Ist sie kostenlos?", a: "Ja, OriginsMeta Tracker ist kostenlos." },
        { q: "Brauche ich ein Konto?", a: "Ja, ein kostenloses OriginsMeta-Konto: Die App lässt sich nur damit herunterladen und funktioniert nur mit deinem Konto verknüpft. Du meldest dich mit Discord oder deiner E-Mail an, ohne Passwort." },
        { q: "Auf welchen PCs läuft sie?", a: "Auf Windows 10 und 11 (64 Bit), mit Origins TCG von Steam." },
        { q: "Verändert sie das Spiel?", a: "Nein. OriginsMeta Tracker verändert Origins TCG nie." },
        { q: "Erfasst sie Matches gegen Bots?", a: "Nein. Freundschaftsspiele und Matches gegen Bots erfasst sie nicht: Training, Bosse und Tutorial." },
        { q: "Was sehen andere?", a: "Deine Matches bleiben in deinem Konto; auf der Website fließen sie nur in die anonymen Win-Rates ein. Nie Spielernamen, nie der Rang deines Gegners." },
      ],
    },
    fromTracker: { title: "Neu: OriginsMeta Tracker 2.0", text: "Was sich für Spieler und Streamer ändert.", link: "Die 2.0 entdecken" },
  },
  ru: {
    meta: {
      title: "OriginsMeta Tracker 2.0: что нового для Origins TCG",
      description: "OriginsMeta Tracker 2.0 записывает ваши партии в Origins TCG по раундам, показывает колоду, кладбища и барьеры вживую и выводит поле на Twitch.",
      imageAlt: "OriginsMeta Tracker 2.0 для Origins TCG",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "выходит вместе с 0.9",
    lead: "Новая версия приложения для Windows, которое само записывает ваши партии в Origins TCG: точнее, легче, с панелями в стиле игры и всем, что нужно для стримов на Twitch.",
    needs: "Бесплатно, для Windows 10 и 11 (64 бит), с аккаунтом OriginsMeta.",
    news: {
      title: "Что нового",
      items: [
        { title: "Каждая партия по раундам", text: "В конце каждой партии приложение записывает результат, колоду, режим (рейтинговый или Casual), Легендарную карту соперника и карты, сыгранные вами и соперником в каждом раунде." },
        { title: "Точнее с версией 0.9", text: "Каждая карта, включая заклинания, и кто её сыграл." },
        { title: "Правильный муллиган", text: "Карты, которые вы возвращаете, уходят из руки, а карты в колоде считаются правильно." },
        { title: "Deck tracker вживую", text: "Карты, оставшиеся в колоде, вытянутые и сыгранные, а также карты, раскрытые соперником." },
        { title: "Точные кладбища", text: "Ваше и соперника, с картами, которые возвращаются в игру." },
        { title: "Раунд, мана, барьеры и локации", text: "Раунд, мана, здоровье барьеров и локации с названием и текстом — вживую на панелях поверх игры, в OBS и на Twitch." },
        { title: "В стиле игры", text: "Панели со шрифтами и цветами игры и карта с подробностями, как в партии." },
        { title: "Легче для вашего ПК", text: "С версией 0.9 приложение меньше нагружает компьютер во время игры." },
      ],
      winrate: "Ваши партии также попадают в анонимные винрейты сайта: только итоги, никогда — кто играл.",
      winrateLink: "Перейти в Analytics",
    },
    stream: {
      title: "Для стримеров",
      lead: "С расширением OriginsMeta для Twitch зрители следят за партией так, как видите её вы.",
      items: [
        { title: "Карты на поле можно прочитать", text: "Зрители наводят мышь на карты на поле и читают их." },
        { title: "Ваша колода и раскрытые карты", text: "Они открывают вашу колоду и карты, которые раскрыл соперник." },
        { title: "Весь стол на Twitch", text: "Локации с названием и текстом, раунд и здоровье барьеров — и для зрителей." },
        { title: "Ваша рука — только ваша", text: "Включите в приложении «Hide my hand from viewers»: зрители не увидят карты у вас в руке." },
      ],
      twitchLink: "Настроить оверлей для Twitch",
      creatorsLink: "Инструменты для стримеров",
    },
    update: {
      title: "Приложение уже есть?",
      items: [
        "Оно обновляется само: если у вас версия 0.5 или новее, версия 2.0 придёт без ваших действий.",
        "Не запускайте игру, пока приложение обновляется и перезапускается: оно само об этом попросит.",
        "Оно работает, даже если игра ещё не обновлена.",
      ],
      newcomer: "Ещё нет? Скачайте бесплатно и следуйте инструкции по установке.",
    },
    faq: {
      title: "Вопросы",
      items: [
        { q: "Это бесплатно?", a: "Да, OriginsMeta Tracker бесплатный." },
        { q: "Нужен ли аккаунт?", a: "Да, бесплатный аккаунт OriginsMeta: приложение скачивается и работает только в связке с вашим аккаунтом. Вход через Discord или по email, без пароля." },
        { q: "На каких ПК оно работает?", a: "На Windows 10 и 11 (64 бит), с Origins TCG из Steam." },
        { q: "Изменяет ли оно игру?", a: "Нет. OriginsMeta Tracker никогда не изменяет Origins TCG." },
        { q: "Записывает ли оно партии против ботов?", a: "Нет. Оно не записывает дружеские партии и партии против ботов: тренировку, боссов и обучение." },
        { q: "Что видят другие?", a: "Ваши партии остаются в вашем аккаунте; на сайте они попадают только в анонимные винрейты. Никаких имён игроков и никакого ранга соперника." },
      ],
    },
    fromTracker: { title: "Новинка: OriginsMeta Tracker 2.0", text: "Что меняется для игроков и стримеров.", link: "Узнать о 2.0" },
  },
  "zh-cn": {
    meta: {
      title: "OriginsMeta Tracker 2.0：Origins TCG 新功能一览",
      description: "OriginsMeta Tracker 2.0 按回合记录你的 Origins TCG 对局，实时显示卡组、墓地和屏障的生命，还能把战场搬上 Twitch。免费使用。",
      imageAlt: "Origins TCG 的 OriginsMeta Tracker 2.0",
    },
    h1: "OriginsMeta Tracker 2.0",
    penNote: "随 0.9 推出",
    lead: "这是自动记录你的 Origins TCG 对局的 Windows 应用的新版本：更精准、更轻量，面板采用游戏风格，Twitch 直播需要的功能也都有了。",
    needs: "免费，适用于 Windows 10 和 11（64 位），需要一个 OriginsMeta 账号。",
    news: {
      title: "新功能",
      items: [
        { title: "每场对局，逐回合记录", text: "每场对局结束后，自动记录结果、卡组、模式（排位或 Casual）、对手的传奇卡牌，以及你和对手每回合打出的卡牌。" },
        { title: "0.9 更精准", text: "每一张卡牌，包括法术，以及是谁打出的。" },
        { title: "调度计算准确", text: "你换掉的卡牌会离开手牌，卡组里的卡牌数量也算得准确。" },
        { title: "实时 Deck tracker", text: "卡组中剩余、已抽到和已打出的卡牌，以及对手展示过的卡牌。" },
        { title: "准确的墓地", text: "你的和对手的墓地，包括重新回到场上的卡牌。" },
        { title: "回合、法力、屏障和地点", text: "回合、法力、屏障的生命，以及带名称和文字的地点，实时显示在游戏上方的面板、OBS 和 Twitch 上。" },
        { title: "游戏风格", text: "面板使用游戏的字体和颜色，详情卡牌和对局中看到的一样。" },
        { title: "电脑负担更轻", text: "在 0.9 中，应用在你游玩时占用的电脑资源更少。" },
      ],
      winrate: "你的对局也会计入网站的匿名胜率：只有总数，从不显示是谁打的。",
      winrateLink: "前往 Analytics",
    },
    stream: {
      title: "给主播",
      lead: "有了 OriginsMeta 的 Twitch 扩展，观众能像你一样看清这场对局。",
      items: [
        { title: "战场上的卡牌看得清", text: "观众把鼠标移到战场上的卡牌上，就能阅读卡牌。" },
        { title: "你的卡组和展示过的卡牌", text: "观众可以打开你的卡组和对手展示过的卡牌。" },
        { title: "整张牌桌搬上 Twitch", text: "带名称和文字的地点、回合和屏障的生命，观众也能看到。" },
        { title: "你的手牌只属于你", text: "在应用中打开“Hide my hand from viewers”：观众就看不到你手里的卡牌。" },
      ],
      twitchLink: "设置你的 Twitch 直播布局",
      creatorsLink: "主播工具与指南",
    },
    update: {
      title: "已经装好了？",
      items: [
        "它会自动更新：如果你用的是 0.5 或更新的版本，无需任何操作就会升级到 2.0。",
        "应用更新并重启时，请保持游戏关闭：应用会提醒你。",
        "即使游戏还没更新，它也能正常使用。",
      ],
      newcomer: "还没有？免费下载，然后按照安装指南操作。",
    },
    faq: {
      title: "常见问题",
      items: [
        { q: "免费吗？", a: "是的，OriginsMeta Tracker 免费。" },
        { q: "需要账号吗？", a: "需要一个免费的 OriginsMeta 账号：应用只有关联你的账号后才能下载和使用。可以用 Discord 或邮箱登录，无需密码。" },
        { q: "支持哪些电脑？", a: "Windows 10 和 11（64 位），并通过 Steam 安装 Origins TCG。" },
        { q: "它会修改游戏吗？", a: "不会。OriginsMeta Tracker 从不修改 Origins TCG。" },
        { q: "会记录对战机器人的对局吗？", a: "不会。它不记录友谊赛，也不记录对战机器人的对局：训练、首领战和教程。" },
        { q: "其他人能看到什么？", a: "你的对局保留在你的账号里；在网站上只计入匿名胜率。从不显示玩家名字，也从不显示对手的段位。" },
      ],
    },
    fromTracker: { title: "新版本：OriginsMeta Tracker 2.0", text: "看看玩家和主播能用上哪些新功能。", link: "了解 2.0" },
  },
};
