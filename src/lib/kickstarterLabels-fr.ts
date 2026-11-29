import type { KickstarterLabels } from "./kickstarterLabels";

/** Testi del Kickstarter in francese (forma e regole in kickstarterLabels.ts). */
export const fr: KickstarterLabels = {
  meta: {
    title: "Soutenez l'Alpha Edition d'Origins TCG sur Kickstarter",
    description:
      "L'Alpha Edition d'Origins TCG n'est que sur Kickstarter, dès le 27 octobre 2026. Première édition jamais réimprimée, taux officiels, cartes à vous sur Steam.",
  },
  kicker: "Kickstarter · à partir du 27 octobre 2026",
  h1: "L'Alpha Edition d'Origins TCG est uniquement sur Kickstarter",
  lead: "La première édition de collection de Myths and Legends : des cartes avec l'Alpha tag, jamais réimprimées, qui restent à vous en tant qu'objets Steam.",
  points: [
    "Uniquement sur Kickstarter : après la campagne, Koin Games n'émettra plus de cartes, de boosters, de boîtes ni de cases Alpha",
    "Des taux d'obtention publics pour chaque rareté, de la Rare dans chaque booster à la Storybook dans 1 booster sur 1 200",
    "Pas nécessaire pour jouer : les cartes de jeu restent gratuites pour tous",
  ],
  ctaPre: "M'avertir sur Kickstarter",
  cta: "Choisir ma récompense Alpha sur Kickstarter",
  ctaNote: "Vous mène à la campagne officielle de Koin Games, sur Kickstarter.",
  disclosure: "Lien de parrainage : OriginsMeta est un site de fans non officiel et reçoit de Koin Games une commission sur les contributions qui partent d'ici. Le prix reste le même pour vous.",
  launchNote: "La campagne ouvre le 27 octobre 2026. Si elle n'a pas encore commencé, Kickstarter vous permet de demander une notification au lancement.",
  heroAlt: "Un Collector Booster Myths & Legends d'Origins TCG de 5 cartes, avec en couverture une héroïne blonde portant des lunettes de protection, pendant l'ouverture de boosters.",
  heroCaption: "Un Collector Booster Myths & Legends à l'ouverture des boosters. Capture d'écran officielle, version de développement.",
  more: "Ce qu'elle contient",
  why: {
    title: "Pourquoi l'Alpha Edition",
    items: [
      {
        title: "Première édition, imprimée une seule fois",
        text: "Myths and Legends est le premier set : 218 personnages. Son Alpha Edition est vendue uniquement sur ce Kickstarter, et chaque carte porte l'Alpha tag. Les personnages peuvent revenir dans les sets suivants, jamais en Alpha.",
      },
      {
        title: "Scellée, comme un TCG physique",
        text: "Boosters de collection à 5 cartes, boîtes de 24 boosters, cases de 6 boîtes. Boîtes et cases uniquement en précommande : une fois le tirage terminé, il n'y en a plus.",
      },
      {
        title: "À vous, sur Steam",
        text: "Boosters, boîtes et cartes sont des objets de l'inventaire Steam. Ouvrez-les, gardez-les scellés ou échangez-les avec d'autres joueurs sur Steam.",
      },
      {
        title: "Rien de caché",
        text: "Koin publie le taux d'obtention de chaque carte de chaque set, pour toujours, et des pop reports qui indiquent combien d'exemplaires existent de chaque carte, booster, boîte et case.",
      },
      {
        title: "Cartes avec erreurs, God packs, gradation",
        text: "La page de la campagne de Koin promet « error cards, god packs, & digitally graded cards you really own ». Les notes vont de 1 à 10, demi-notes comprises ; en octobre, Koin a écrit que le système était encore en cours de mise au point.",
      },
    ],
  },
  rates: {
    title: "Les taux d'obtention, tels que Koin les publie",
    intro: "Probabilités par booster pour chaque rareté de l'Alpha Edition, d'après la page VIP officielle du Kickstarter de Koin Games (consultée le {date}).",
    tier: "Rareté",
    odds: "Probabilité",
    everyPack: "Dans chaque booster",
    oneIn: "1 booster sur {n}",
    anyAlt: "Une Alternate Art de tout type : 1 booster sur {n}.",
    source: "Source : founder.origins-tcg.com, la page VIP officielle de Koin Games.",
  },
  game: {
    title: "Le jeu en bref",
    text: "Origins TCG est un jeu de cartes compétitif gratuit sur Steam, de Koin Games. Il est free-to-compete : chaque carte de jeu est gratuite pour tous les joueurs, à chaque saison, et rien de ce que vous achetez ne rend un deck plus fort. Le Kickstarter concerne la collection.",
    reviews: "Avant l'Accès anticipé, la démo gratuite affichait sur Steam « Très positives » : {n} % de {total} évaluations (chiffres relevés le {date}).",
  },
  how: {
    title: "Comment fonctionne le soutien sur Kickstarter",
    steps: [
      { title: "Choisissez un palier", text: "Sur la page de la campagne, Koin liste les paliers et ce que chacun comprend." },
      { title: "Vous ne payez que si le projet est financé", text: "Kickstarter fonctionne en tout ou rien : votre carte bancaire est débitée à la fin de la campagne, et seulement si elle atteint son objectif." },
      { title: "Vous pouvez changer d'avis", text: "Tant que la campagne est ouverte, vous pouvez en général modifier ou annuler votre contribution, selon les règles de Kickstarter." },
    ],
    note: "Une contribution soutient un projet : les récompenses et la livraison dépendent de la campagne, alors lisez sa page avant de contribuer.",
  },
  faq: {
    title: "Questions avant de soutenir la campagne",
    items: [
      {
        q: "Quand le Kickstarter a-t-il ouvert ?",
        a: "Le 27 octobre 2026 : Koin Games l'a annoncé sur Steam le jour même (« The Origins Kickstarter is LIVE »).",
      },
      {
        q: "Combien coûtent les paliers ?",
        a: "Koin publie les paliers et les prix sur la page de la campagne à son ouverture. Nous les ajouterons ici dès qu'ils seront en ligne.",
      },
      {
        q: "Faut-il le Kickstarter pour jouer ?",
        a: "Non. Les cartes de jeu sont gratuites, le mode classé ne demande aucun achat et le jeu est free-to-play sur Steam.",
      },
      {
        q: "Où vont mes boosters et mes cartes ?",
        a: "Dans votre inventaire Steam, comme objets que vous pouvez ouvrir, garder scellés ou échanger sur Steam, d'après la page officielle de Koin.",
      },
      {
        q: "J'ai fait la préinscription VIP : quel lien utiliser ?",
        a: "Le lien VIP que Koin vous a envoyé : votre remise de 15 % y est liée.",
      },
      {
        q: "Qu'est-ce que ce lien de parrainage ?",
        a: "Un lien Kickstarter avec notre code : Koin Games voit que vous venez d'OriginsMeta et nous verse une commission sur votre contribution. Vous payez le même prix. Le paiement se fait sur Kickstarter : nous ne voyons jamais vos données.",
      },
    ],
  },
  final: {
    title: "L'Alpha Edition n'est imprimée qu'une fois",
    text: "Commencez votre collection d'Origins par la première édition.",
  },
  about: {
    title: "Qui vous en parle",
    text: "OriginsMeta est un site de fans indépendant consacré à Origins TCG : la base de données des 122 cartes vérifiées dans le jeu, le Deck builder, les tier lists, les guides et OriginsMeta Tracker. Sur cette page, nous n'utilisons que ce que Koin Games a publié.",
    guide: "Tout sur le Kickstarter, avec les dates et les sources",
  },
  unofficial: "OriginsMeta est un site de fans non officiel et n'est pas affilié à Koin Games. Pour le Kickstarter, il participe au programme de parrainage de Koin.",
  tiers: {
    title: "Les paliers de la campagne",
    intro: "Les paliers de la campagne tels que Koin Games les publie, du moins cher au plus cher. Prix en dollars américains.",
    digital: "Toutes les récompenses du Kickstarter sont des produits numériques, comme l'indique Koin Games.",
    packs: { one: "{n} booster", few: "{n} boosters", many: "{n} boosters", other: "{n} boosters" },
    includes: "Tout ce que contient ce palier",
    from: "Paliers de {min} à {max}",
    faq: "De {min} à {max} : les paliers et leur contenu sont dans la section ci-dessus.",
    source: "Paliers et contenus de la campagne de Koin Games sur Kickstarter.",
  },
  stickyNote: "Lien de parrainage · même prix pour vous",
  bar: { text: "L'Alpha Edition d'Origins TCG est sur Kickstarter à partir du 27 octobre", cta: "Découvrir l'Alpha Edition", close: "Fermer" },
  slide: {
    kicker: "Kickstarter · 27 octobre",
    title: "L'Alpha Edition est uniquement sur Kickstarter",
    text: "Première édition jamais réimprimée, taux d'obtention officiels : tout ce qu'il faut savoir avant de la soutenir.",
    cta: "Découvrir l'Alpha Edition",
    alt: "Goldi, héroïne blonde d'Origins TCG, sourit les bras croisés à côté de son nom doré orné d'une tête d'ours.",
  },
  guide: {
    title: "La campagne est sur Kickstarter",
    text: "La campagne de l'Alpha Edition ouvre sur Kickstarter le 27 octobre 2026. Notre page résume ce qu'elle contient, avec les taux d'obtention officiels.",
    landing: "L'Alpha Edition en bref",
  },
  promos: {
    title: "Les promos Alpha",
    intro: "Les cartes promo de l'Alpha Edition ont des illustrations alternatives, différentes de celles des cartes du jeu, et Koin les montre dans leur boîtier de gradation. Voici celles qui sont déjà publiques et les paliers qui les contiennent.",
    box: {
      title: "Alpha Alt-Art Promo Box",
      text: "Chaque contributeur à partir du palier Apprentice reçoit l'Alpha Alt-Art Promo Box. Elle commence avec Van Helsing et s'agrandit à chaque stretch goal atteint, jusqu'à {n} cartes à {max}. Koin écrit que ces cartes ne seront plus jamais distribuées après le Kickstarter.",
      start: "Dès le lancement",
      unlocked: "Débloquée",
      goal: "Stretch goal : {usd}",
      more: "Les stretch goals encore à débloquer ({n})",
      status: "Stretch goals tels que les affichait la page de la campagne le {date}.",
      allIn: "Chaque contributeur à partir du palier Apprentice reçoit l'Alpha Alt-Art Promo Box. Depuis le {date}, elle contient les {n} promos, sans attendre les stretch goals. Koin écrit que ces cartes ne seront plus jamais distribuées après le Kickstarter.",
      allInStatus: "Contenu de la boîte tel que Koin l'a annoncé le {date}.",
    },
    golden: { title: "Golden Slab Promos", text: "Van Helsing à partir du palier Hero ; Van Helsing et Rapunzel à partir de Champion." },
    oz: { title: "Premium Alternate Art Promo Set", text: "À partir du palier Icon : les cinq personnages du Magicien d'Oz, Dorothy, Scarecrow, Tin Woodman, Cowardly Lion et Toto." },
    profiles: {
      title: "Portraits numérotés",
      text: "Chaque palier Myth comprend le portrait numéroté de son personnage : Winnie-the-Pooh, Death, Alice, Robin Hood ou Queen of Hearts. Les paliers Legend ajoutent une version signée, ici celle de Winnie-the-Pooh ; le {date}, ils étaient affichés comme épuisés.",
    },
    signed: "Signée",
    artist: "Illustr. {name}",
    alt: "{name}, carte promo de l'Alpha Edition d'Origins TCG avec illustration alternative, dans son boîtier de gradation",
    credit: "Images officielles de Koin Games issues du kit média pour les créateurs ; chaque carte indique son illustrateur.",
    guideAnchor: "promos-alpha",
  },
};
