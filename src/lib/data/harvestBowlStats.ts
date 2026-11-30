/*
  Harvest Bowl 2026 in numeri (/analytics/harvest-bowl, 30/11/2026). Fotografia dei quattro tornei chiusi sul sito
  (warm-up, qualificazione 1 e 2, giornata finale), letta il 30/11/2026 dalle tabelle pubbliche dei tornei
  (tournament_decks e tournament_matches: con il torneo chiuso mazzi e risultati sono pubblici). Solo totali: nessun id
  utente, nessun nome tranne il vincitore (già nella news). I tornei sono chiusi, quindi i numeri non cambiano più.

  Regole di calcolo: mazzi "giocati" = consegnati da chi ha giocato almeno una partita; vittorie a tavolino escluse;
  percentuali di vittoria (partite al meglio di tre) senza i mirror di Leggendaria; carte contate una volta per mazzo.
  Generato da uno script dell'Agente (dati da Supabase REST): per rifarlo servono gli stessi quattro tornei.
*/

export const harvestStats = {
  "read": "2026-11-30",
  "totals": {
    "decks": 747,
    "distinctLists": 451,
    "distinctCards": 118,
    "matches": 1370,
    "games": 3278,
    "sweeps": 832,
    "medianMinutes": 30,
    "longestMinutes": 85,
    "longestPair": [
      "legion-of-the-dead",
      "van-helsing"
    ],
    "finalsDecks": 128
  },
  "eventDecks": {
    "warmup": 29,
    "q1": 321,
    "q2": 269,
    "finals": 128
  },
  "legendaries": [
    {
      "slug": "three-not-so-little-pigs",
      "decks": 313,
      "byEvent": {
        "warmup": 9,
        "q1": 130,
        "q2": 104,
        "finals": 70
      },
      "matches": 673,
      "wins": 379,
      "gamesWon": 876,
      "gamesLost": 738,
      "mirror": 580,
      "sweeps": 229,
      "finalsSwiss": 70,
      "finalsFivePlus": 15
    },
    {
      "slug": "van-helsing",
      "decks": 119,
      "byEvent": {
        "warmup": 6,
        "q1": 51,
        "q2": 42,
        "finals": 20
      },
      "matches": 378,
      "wins": 189,
      "gamesWon": 455,
      "gamesLost": 454,
      "mirror": 64,
      "sweeps": 113,
      "finalsSwiss": 20,
      "finalsFivePlus": 3
    },
    {
      "slug": "legion-of-the-dead",
      "decks": 105,
      "byEvent": {
        "warmup": 4,
        "q1": 48,
        "q2": 34,
        "finals": 19
      },
      "matches": 336,
      "wins": 188,
      "gamesWon": 446,
      "gamesLost": 360,
      "mirror": 76,
      "sweeps": 124,
      "finalsSwiss": 19,
      "finalsFivePlus": 7
    },
    {
      "slug": "dracula",
      "decks": 68,
      "byEvent": {
        "warmup": 3,
        "q1": 29,
        "q2": 31,
        "finals": 5
      },
      "matches": 192,
      "wins": 71,
      "gamesWon": 192,
      "gamesLost": 272,
      "mirror": 8,
      "sweeps": 41,
      "finalsSwiss": 5,
      "finalsFivePlus": 1
    },
    {
      "slug": "king-arthur",
      "decks": 53,
      "byEvent": {
        "warmup": 3,
        "q1": 25,
        "q2": 18,
        "finals": 7
      },
      "matches": 161,
      "wins": 83,
      "gamesWon": 201,
      "gamesLost": 191,
      "mirror": 24,
      "sweeps": 48,
      "finalsSwiss": 7,
      "finalsFivePlus": 2
    },
    {
      "slug": "queen-of-hearts",
      "decks": 23,
      "byEvent": {
        "warmup": 3,
        "q1": 12,
        "q2": 7,
        "finals": 1
      },
      "matches": 55,
      "wins": 18,
      "gamesWon": 44,
      "gamesLost": 82,
      "mirror": 2,
      "sweeps": 10,
      "finalsSwiss": 1,
      "finalsFivePlus": 0
    },
    {
      "slug": "mulan",
      "decks": 21,
      "byEvent": {
        "warmup": 1,
        "q1": 9,
        "q2": 9,
        "finals": 2
      },
      "matches": 63,
      "wins": 23,
      "gamesWon": 54,
      "gamesLost": 94,
      "mirror": 0,
      "sweeps": 9,
      "finalsSwiss": 2,
      "finalsFivePlus": 0
    },
    {
      "slug": "robin-hood",
      "decks": 14,
      "byEvent": {
        "warmup": 0,
        "q1": 6,
        "q2": 6,
        "finals": 2
      },
      "matches": 45,
      "wins": 19,
      "gamesWon": 51,
      "gamesLost": 60,
      "mirror": 0,
      "sweeps": 11,
      "finalsSwiss": 2,
      "finalsFivePlus": 0
    },
    {
      "slug": "dorothy",
      "decks": 12,
      "byEvent": {
        "warmup": 0,
        "q1": 5,
        "q2": 7,
        "finals": 0
      },
      "matches": 31,
      "wins": 8,
      "gamesWon": 21,
      "gamesLost": 51,
      "mirror": 0,
      "sweeps": 3,
      "finalsSwiss": 0,
      "finalsFivePlus": 0
    },
    {
      "slug": "merlin",
      "decks": 12,
      "byEvent": {
        "warmup": 0,
        "q1": 5,
        "q2": 6,
        "finals": 1
      },
      "matches": 34,
      "wins": 10,
      "gamesWon": 29,
      "gamesLost": 53,
      "mirror": 0,
      "sweeps": 5,
      "finalsSwiss": 1,
      "finalsFivePlus": 0
    },
    {
      "slug": "dr-frank",
      "decks": 6,
      "byEvent": {
        "warmup": 0,
        "q1": 1,
        "q2": 4,
        "finals": 1
      },
      "matches": 16,
      "wins": 5,
      "gamesWon": 14,
      "gamesLost": 24,
      "mirror": 0,
      "sweeps": 3,
      "finalsSwiss": 1,
      "finalsFivePlus": 0
    },
    {
      "slug": "wicked-stepmother",
      "decks": 1,
      "byEvent": {
        "warmup": 0,
        "q1": 0,
        "q2": 1,
        "finals": 0
      },
      "matches": 2,
      "wins": 0,
      "gamesWon": 0,
      "gamesLost": 4,
      "mirror": 0,
      "sweeps": 0,
      "finalsSwiss": 0,
      "finalsFivePlus": 0
    }
  ],
  "matchups": [
    {
      "a": "three-not-so-little-pigs",
      "b": "van-helsing",
      "wins": 109,
      "matches": 214
    },
    {
      "a": "three-not-so-little-pigs",
      "b": "legion-of-the-dead",
      "wins": 89,
      "matches": 181
    },
    {
      "a": "three-not-so-little-pigs",
      "b": "dracula",
      "wins": 59,
      "matches": 83
    },
    {
      "a": "three-not-so-little-pigs",
      "b": "king-arthur",
      "wins": 45,
      "matches": 84
    },
    {
      "a": "van-helsing",
      "b": "three-not-so-little-pigs",
      "wins": 105,
      "matches": 214
    },
    {
      "a": "van-helsing",
      "b": "legion-of-the-dead",
      "wins": 22,
      "matches": 66
    },
    {
      "a": "van-helsing",
      "b": "dracula",
      "wins": 25,
      "matches": 43
    },
    {
      "a": "van-helsing",
      "b": "king-arthur",
      "wins": 9,
      "matches": 18
    },
    {
      "a": "legion-of-the-dead",
      "b": "three-not-so-little-pigs",
      "wins": 92,
      "matches": 181
    },
    {
      "a": "legion-of-the-dead",
      "b": "van-helsing",
      "wins": 44,
      "matches": 66
    },
    {
      "a": "legion-of-the-dead",
      "b": "dracula",
      "wins": 13,
      "matches": 27
    },
    {
      "a": "legion-of-the-dead",
      "b": "king-arthur",
      "wins": 9,
      "matches": 22
    },
    {
      "a": "dracula",
      "b": "three-not-so-little-pigs",
      "wins": 24,
      "matches": 83
    },
    {
      "a": "dracula",
      "b": "van-helsing",
      "wins": 18,
      "matches": 43
    },
    {
      "a": "dracula",
      "b": "legion-of-the-dead",
      "wins": 14,
      "matches": 27
    },
    {
      "a": "dracula",
      "b": "king-arthur",
      "wins": 5,
      "matches": 17
    },
    {
      "a": "king-arthur",
      "b": "three-not-so-little-pigs",
      "wins": 39,
      "matches": 84
    },
    {
      "a": "king-arthur",
      "b": "van-helsing",
      "wins": 9,
      "matches": 18
    },
    {
      "a": "king-arthur",
      "b": "legion-of-the-dead",
      "wins": 13,
      "matches": 22
    },
    {
      "a": "king-arthur",
      "b": "dracula",
      "wins": 12,
      "matches": 17
    }
  ],
  "cards": [
    {
      "slug": "roo",
      "decks": 499,
      "matches": 1333,
      "wins": 726,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 263
    },
    {
      "slug": "boitata",
      "decks": 439,
      "matches": 1188,
      "wins": 660,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 218
    },
    {
      "slug": "ali-baba",
      "decks": 340,
      "matches": 932,
      "wins": 483,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 158
    },
    {
      "slug": "obliterate",
      "decks": 339,
      "matches": 931,
      "wins": 539,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 164
    },
    {
      "slug": "bridge-troll",
      "decks": 327,
      "matches": 931,
      "wins": 526,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 144
    },
    {
      "slug": "en-passant",
      "decks": 298,
      "matches": 729,
      "wins": 388,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 213
    },
    {
      "slug": "searing-light",
      "decks": 283,
      "matches": 874,
      "wins": 444,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 89
    },
    {
      "slug": "spellbook",
      "decks": 250,
      "matches": 726,
      "wins": 343,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 103
    },
    {
      "slug": "boogeyman",
      "decks": 245,
      "matches": 582,
      "wins": 324,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 194
    },
    {
      "slug": "red-knight",
      "decks": 237,
      "matches": 569,
      "wins": 335,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 199
    },
    {
      "slug": "golden-egg",
      "decks": 230,
      "matches": 540,
      "wins": 303,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 179
    },
    {
      "slug": "forbidden-knowledge",
      "decks": 215,
      "matches": 681,
      "wins": 366,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 91
    },
    {
      "slug": "scarecrow",
      "decks": 185,
      "matches": 527,
      "wins": 287,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 66
    },
    {
      "slug": "tin-woodman",
      "decks": 178,
      "matches": 565,
      "wins": 288,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 95
    },
    {
      "slug": "dark-omen",
      "decks": 173,
      "matches": 445,
      "wins": 200,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 52
    },
    {
      "slug": "rain-of-arrows",
      "decks": 159,
      "matches": 446,
      "wins": 211,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 38
    },
    {
      "slug": "flying-monkey",
      "decks": 156,
      "matches": 378,
      "wins": 221,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 104
    },
    {
      "slug": "stroke-of-midnight",
      "decks": 152,
      "matches": 338,
      "wins": 187,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 128
    },
    {
      "slug": "bagheera",
      "decks": 150,
      "matches": 398,
      "wins": 199,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 90
    },
    {
      "slug": "paul-bunyan",
      "decks": 142,
      "matches": 350,
      "wins": 206,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 108
    },
    {
      "slug": "mummy",
      "decks": 130,
      "matches": 278,
      "wins": 126,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 98
    },
    {
      "slug": "asanbosam",
      "decks": 129,
      "matches": 313,
      "wins": 135,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 60
    },
    {
      "slug": "shahrazad",
      "decks": 128,
      "matches": 391,
      "wins": 178,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 75
    },
    {
      "slug": "humpty",
      "decks": 123,
      "matches": 321,
      "wins": 187,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 86
    },
    {
      "slug": "mind-palace",
      "decks": 111,
      "matches": 276,
      "wins": 122,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 33
    },
    {
      "slug": "galahad",
      "decks": 108,
      "matches": 245,
      "wins": 111,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 77
    },
    {
      "slug": "beast",
      "decks": 103,
      "matches": 212,
      "wins": 98,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 93
    },
    {
      "slug": "morgiana",
      "decks": 97,
      "matches": 238,
      "wins": 125,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 69
    },
    {
      "slug": "impundulu",
      "decks": 96,
      "matches": 233,
      "wins": 109,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 55
    },
    {
      "slug": "baby-bear",
      "decks": 95,
      "matches": 267,
      "wins": 126,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 56
    },
    {
      "slug": "rumple",
      "decks": 89,
      "matches": 276,
      "wins": 144,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 45
    },
    {
      "slug": "thumbelina",
      "decks": 86,
      "matches": 191,
      "wins": 88,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 74
    },
    {
      "slug": "phuong-hoang",
      "decks": 83,
      "matches": 263,
      "wins": 126,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 67
    },
    {
      "slug": "imhotep",
      "decks": 80,
      "matches": 225,
      "wins": 115,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 36
    },
    {
      "slug": "bullseye",
      "decks": 77,
      "matches": 179,
      "wins": 72,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 35
    },
    {
      "slug": "beauty",
      "decks": 75,
      "matches": 156,
      "wins": 71,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 69
    },
    {
      "slug": "jack",
      "decks": 75,
      "matches": 261,
      "wins": 150,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 29
    },
    {
      "slug": "jekyll",
      "decks": 74,
      "matches": 247,
      "wins": 123,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 51
    },
    {
      "slug": "three-blind-mice",
      "decks": 69,
      "matches": 161,
      "wins": 85,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 48
    },
    {
      "slug": "cowardly-lion",
      "decks": 68,
      "matches": 209,
      "wins": 98,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 23
    },
    {
      "slug": "jill",
      "decks": 64,
      "matches": 192,
      "wins": 83,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 46
    },
    {
      "slug": "trash-for-treasure",
      "decks": 64,
      "matches": 132,
      "wins": 71,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 53
    },
    {
      "slug": "ellen-trechend",
      "decks": 61,
      "matches": 152,
      "wins": 70,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 33
    },
    {
      "slug": "first-aid",
      "decks": 61,
      "matches": 184,
      "wins": 87,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 29
    },
    {
      "slug": "puck",
      "decks": 61,
      "matches": 182,
      "wins": 90,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 37
    },
    {
      "slug": "sandman",
      "decks": 61,
      "matches": 130,
      "wins": 48,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 21
    },
    {
      "slug": "koschei",
      "decks": 60,
      "matches": 168,
      "wins": 62,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 56
    },
    {
      "slug": "franken-bride",
      "decks": 59,
      "matches": 185,
      "wins": 92,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 25
    },
    {
      "slug": "mary",
      "decks": 57,
      "matches": 154,
      "wins": 90,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 38
    },
    {
      "slug": "card-soldier",
      "decks": 55,
      "matches": 166,
      "wins": 87,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 44
    },
    {
      "slug": "twister-toss",
      "decks": 54,
      "matches": 165,
      "wins": 87,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 44
    },
    {
      "slug": "quasimodo",
      "decks": 53,
      "matches": 156,
      "wins": 59,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 53
    },
    {
      "slug": "underworld-flare",
      "decks": 53,
      "matches": 150,
      "wins": 56,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 53
    },
    {
      "slug": "captain-ahab",
      "decks": 52,
      "matches": 148,
      "wins": 54,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 52
    },
    {
      "slug": "defense-matrix",
      "decks": 52,
      "matches": 118,
      "wins": 33,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 15
    },
    {
      "slug": "ugly-duckling",
      "decks": 52,
      "matches": 149,
      "wins": 56,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 51
    },
    {
      "slug": "lancelot",
      "decks": 51,
      "matches": 148,
      "wins": 72,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 20
    },
    {
      "slug": "aladdin",
      "decks": 50,
      "matches": 145,
      "wins": 54,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 49
    },
    {
      "slug": "magic-carpet",
      "decks": 50,
      "matches": 155,
      "wins": 82,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 43
    },
    {
      "slug": "reinforcements",
      "decks": 48,
      "matches": 95,
      "wins": 38,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 31
    },
    {
      "slug": "genie",
      "decks": 45,
      "matches": 119,
      "wins": 39,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 45
    },
    {
      "slug": "big-bad-wolf",
      "decks": 44,
      "matches": 121,
      "wins": 56,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 19
    },
    {
      "slug": "king-shahryar",
      "decks": 43,
      "matches": 112,
      "wins": 44,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 32
    },
    {
      "slug": "morgan-le-fay",
      "decks": 40,
      "matches": 110,
      "wins": 37,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 38
    },
    {
      "slug": "piggy-bank",
      "decks": 39,
      "matches": 117,
      "wins": 54,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 17
    },
    {
      "slug": "glinda",
      "decks": 38,
      "matches": 77,
      "wins": 28,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 20
    },
    {
      "slug": "itsy-bitsy-spider",
      "decks": 38,
      "matches": 88,
      "wins": 39,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 34
    },
    {
      "slug": "banshee",
      "decks": 35,
      "matches": 66,
      "wins": 27,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 29
    },
    {
      "slug": "merlins-prophecy",
      "decks": 33,
      "matches": 82,
      "wins": 30,
      "mainLegendary": "queen-of-hearts",
      "mainLegendaryDecks": 13
    },
    {
      "slug": "white-queen",
      "decks": 32,
      "matches": 101,
      "wins": 52,
      "mainLegendary": "mulan",
      "mainLegendaryDecks": 10
    },
    {
      "slug": "axe-throw",
      "decks": 30,
      "matches": 69,
      "wins": 21,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 9
    },
    {
      "slug": "little-john",
      "decks": 29,
      "matches": 79,
      "wins": 36,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 11
    },
    {
      "slug": "old-macdonald",
      "decks": 27,
      "matches": 76,
      "wins": 28,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 17
    },
    {
      "slug": "wicked-witch-of-the-west",
      "decks": 26,
      "matches": 75,
      "wins": 32,
      "mainLegendary": "dorothy",
      "mainLegendaryDecks": 8
    },
    {
      "slug": "musketeer",
      "decks": 25,
      "matches": 65,
      "wins": 28,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 15
    },
    {
      "slug": "three-musketeers",
      "decks": 24,
      "matches": 60,
      "wins": 32,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 9
    },
    {
      "slug": "basilisk",
      "decks": 23,
      "matches": 45,
      "wins": 12,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 9
    },
    {
      "slug": "black-knight",
      "decks": 22,
      "matches": 49,
      "wins": 12,
      "mainLegendary": "mulan",
      "mainLegendaryDecks": 7
    },
    {
      "slug": "kanga",
      "decks": 22,
      "matches": 64,
      "wins": 32,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 16
    },
    {
      "slug": "mowgli",
      "decks": 21,
      "matches": 62,
      "wins": 26,
      "mainLegendary": "mulan",
      "mainLegendaryDecks": 13
    },
    {
      "slug": "fairy-godmother",
      "decks": 19,
      "matches": 54,
      "wins": 19,
      "mainLegendary": "mulan",
      "mainLegendaryDecks": 10
    },
    {
      "slug": "cockatrice",
      "decks": 18,
      "matches": 44,
      "wins": 16,
      "mainLegendary": "queen-of-hearts",
      "mainLegendaryDecks": 8
    },
    {
      "slug": "franks-monster",
      "decks": 18,
      "matches": 46,
      "wins": 16,
      "mainLegendary": "queen-of-hearts",
      "mainLegendaryDecks": 9
    },
    {
      "slug": "lightning-strike",
      "decks": 16,
      "matches": 29,
      "wins": 12,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 9
    },
    {
      "slug": "frog-prince",
      "decks": 15,
      "matches": 43,
      "wins": 20,
      "mainLegendary": "mulan",
      "mainLegendaryDecks": 11
    },
    {
      "slug": "shield-maiden",
      "decks": 15,
      "matches": 40,
      "wins": 19,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 7
    },
    {
      "slug": "sorcerers-apprentice",
      "decks": 15,
      "matches": 36,
      "wins": 14,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 7
    },
    {
      "slug": "bigfoot",
      "decks": 14,
      "matches": 28,
      "wins": 14,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 14
    },
    {
      "slug": "blow-the-house-down",
      "decks": 14,
      "matches": 30,
      "wins": 16,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 7
    },
    {
      "slug": "jack-in-the-box",
      "decks": 13,
      "matches": 26,
      "wins": 7,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 9
    },
    {
      "slug": "pegasus",
      "decks": 13,
      "matches": 33,
      "wins": 10,
      "mainLegendary": "dorothy",
      "mainLegendaryDecks": 7
    },
    {
      "slug": "guy-of-gisborne",
      "decks": 12,
      "matches": 16,
      "wins": 0,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 5
    },
    {
      "slug": "billy",
      "decks": 10,
      "matches": 17,
      "wins": 2,
      "mainLegendary": "queen-of-hearts",
      "mainLegendaryDecks": 5
    },
    {
      "slug": "freeze",
      "decks": 10,
      "matches": 14,
      "wins": 2,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 7
    },
    {
      "slug": "heroic-charge",
      "decks": 9,
      "matches": 15,
      "wins": 6,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 6
    },
    {
      "slug": "piglet",
      "decks": 9,
      "matches": 19,
      "wins": 10,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 6
    },
    {
      "slug": "animate-object",
      "decks": 8,
      "matches": 17,
      "wins": 3,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 6
    },
    {
      "slug": "don-quixote",
      "decks": 8,
      "matches": 22,
      "wins": 9,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 6
    },
    {
      "slug": "its-alive",
      "decks": 8,
      "matches": 20,
      "wins": 6,
      "mainLegendary": "dr-frank",
      "mainLegendaryDecks": 4
    },
    {
      "slug": "necromancer",
      "decks": 8,
      "matches": 26,
      "wins": 14,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 8
    },
    {
      "slug": "the-green-knight",
      "decks": 8,
      "matches": 23,
      "wins": 9,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 4
    },
    {
      "slug": "marian",
      "decks": 6,
      "matches": 11,
      "wins": 1,
      "mainLegendary": "robin-hood",
      "mainLegendaryDecks": 4
    },
    {
      "slug": "bandersnatch",
      "decks": 5,
      "matches": 8,
      "wins": 1,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 2
    },
    {
      "slug": "davy-crockett",
      "decks": 5,
      "matches": 13,
      "wins": 6,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 3
    },
    {
      "slug": "poison-apple",
      "decks": 5,
      "matches": 9,
      "wins": 2,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 3
    },
    {
      "slug": "toto",
      "decks": 5,
      "matches": 11,
      "wins": 3,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 2
    },
    {
      "slug": "esmeralda",
      "decks": 4,
      "matches": 11,
      "wins": 4,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 4
    },
    {
      "slug": "hare",
      "decks": 4,
      "matches": 9,
      "wins": 2,
      "mainLegendary": "dorothy",
      "mainLegendaryDecks": 3
    },
    {
      "slug": "huntsman",
      "decks": 4,
      "matches": 8,
      "wins": 1,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 2
    },
    {
      "slug": "baloo",
      "decks": 3,
      "matches": 6,
      "wins": 3,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 2
    },
    {
      "slug": "huck-finn",
      "decks": 3,
      "matches": 6,
      "wins": 1,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 2
    },
    {
      "slug": "lady-of-the-lake",
      "decks": 3,
      "matches": 5,
      "wins": 0,
      "mainLegendary": "king-arthur",
      "mainLegendaryDecks": 3
    },
    {
      "slug": "queen-of-the-night",
      "decks": 3,
      "matches": 7,
      "wins": 2,
      "mainLegendary": "van-helsing",
      "mainLegendaryDecks": 2
    },
    {
      "slug": "tweedledum",
      "decks": 2,
      "matches": 4,
      "wins": 2,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 1
    },
    {
      "slug": "wicked-stepsisters",
      "decks": 2,
      "matches": 2,
      "wins": 0,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 1
    },
    {
      "slug": "christopher-robin",
      "decks": 1,
      "matches": 5,
      "wins": 3,
      "mainLegendary": "three-not-so-little-pigs",
      "mainLegendaryDecks": 1
    },
    {
      "slug": "doppelganger",
      "decks": 1,
      "matches": 2,
      "wins": 0,
      "mainLegendary": "dracula",
      "mainLegendaryDecks": 1
    },
    {
      "slug": "mothman",
      "decks": 1,
      "matches": 1,
      "wins": 0,
      "mainLegendary": "legion-of-the-dead",
      "mainLegendaryDecks": 1
    }
  ],
  "liftUp": [
    {
      "legendary": "van-helsing",
      "card": "searing-light",
      "withWins": 169,
      "withMatches": 309,
      "withoutWins": 20,
      "withoutMatches": 69
    },
    {
      "legendary": "van-helsing",
      "card": "bridge-troll",
      "withWins": 113,
      "withMatches": 196,
      "withoutWins": 76,
      "withoutMatches": 182
    },
    {
      "legendary": "van-helsing",
      "card": "tin-woodman",
      "withWins": 165,
      "withMatches": 315,
      "withoutWins": 24,
      "withoutMatches": 63
    },
    {
      "legendary": "legion-of-the-dead",
      "card": "forbidden-knowledge",
      "withWins": 149,
      "withMatches": 251,
      "withoutWins": 39,
      "withoutMatches": 85
    },
    {
      "legendary": "legion-of-the-dead",
      "card": "bridge-troll",
      "withWins": 144,
      "withMatches": 241,
      "withoutWins": 44,
      "withoutMatches": 95
    },
    {
      "legendary": "three-not-so-little-pigs",
      "card": "red-knight",
      "withWins": 273,
      "withMatches": 450,
      "withoutWins": 106,
      "withoutMatches": 223
    }
  ],
  "liftDown": [
    {
      "legendary": "legion-of-the-dead",
      "card": "dark-omen",
      "withWins": 34,
      "withMatches": 82,
      "withoutWins": 154,
      "withoutMatches": 254
    },
    {
      "legendary": "three-not-so-little-pigs",
      "card": "beauty",
      "withWins": 65,
      "withMatches": 140,
      "withoutWins": 314,
      "withoutMatches": 533
    },
    {
      "legendary": "three-not-so-little-pigs",
      "card": "itsy-bitsy-spider",
      "withWins": 34,
      "withMatches": 75,
      "withoutWins": 345,
      "withoutMatches": 598
    },
    {
      "legendary": "van-helsing",
      "card": "spellbook",
      "withWins": 153,
      "withMatches": 318,
      "withoutWins": 36,
      "withoutMatches": 60
    },
    {
      "legendary": "dracula",
      "card": "genie",
      "withWins": 39,
      "withMatches": 119,
      "withoutWins": 32,
      "withoutMatches": 73
    },
    {
      "legendary": "three-not-so-little-pigs",
      "card": "mummy",
      "withWins": 98,
      "withMatches": 200,
      "withoutWins": 281,
      "withoutMatches": 473
    }
  ],
  "lists": [
    {
      "legendary": "three-not-so-little-pigs",
      "cards": [
        "boitata",
        "boogeyman",
        "bridge-troll",
        "en-passant",
        "flying-monkey",
        "golden-egg",
        "obliterate",
        "paul-bunyan",
        "red-knight",
        "roo",
        "scarecrow",
        "stroke-of-midnight"
      ],
      "copies": 31,
      "wins": 43,
      "matches": 68,
      "events": [
        "warmup",
        "q1",
        "q2",
        "finals"
      ]
    },
    {
      "legendary": "three-not-so-little-pigs",
      "cards": [
        "ali-baba",
        "bagheera",
        "beast",
        "beauty",
        "boitata",
        "en-passant",
        "galahad",
        "humpty",
        "mummy",
        "red-knight",
        "roo",
        "thumbelina"
      ],
      "copies": 15,
      "wins": 15,
      "matches": 32,
      "events": [
        "warmup",
        "q1",
        "q2",
        "finals"
      ]
    },
    {
      "legendary": "three-not-so-little-pigs",
      "cards": [
        "ali-baba",
        "asanbosam",
        "boitata",
        "boogeyman",
        "en-passant",
        "flying-monkey",
        "golden-egg",
        "impundulu",
        "morgiana",
        "obliterate",
        "roo",
        "searing-light"
      ],
      "copies": 14,
      "wins": 12,
      "matches": 27,
      "events": [
        "q1",
        "q2",
        "finals"
      ]
    },
    {
      "legendary": "three-not-so-little-pigs",
      "cards": [
        "boitata",
        "boogeyman",
        "bridge-troll",
        "en-passant",
        "flying-monkey",
        "golden-egg",
        "obliterate",
        "paul-bunyan",
        "red-knight",
        "roo",
        "stroke-of-midnight",
        "trash-for-treasure"
      ],
      "copies": 11,
      "wins": 15,
      "matches": 22,
      "events": [
        "warmup",
        "q1",
        "q2",
        "finals"
      ]
    },
    {
      "legendary": "van-helsing",
      "cards": [
        "baby-bear",
        "boitata",
        "forbidden-knowledge",
        "jekyll",
        "jill",
        "obliterate",
        "phuong-hoang",
        "puck",
        "roo",
        "shahrazad",
        "spellbook",
        "tin-woodman"
      ],
      "copies": 10,
      "wins": 4,
      "matches": 21,
      "events": [
        "q1",
        "q2"
      ]
    }
  ],
  "manaCurve": [
    {
      "value": 2,
      "wins": 9,
      "matches": 27
    },
    {
      "value": 2.5,
      "wins": 39,
      "matches": 101
    },
    {
      "value": 3,
      "wins": 108,
      "matches": 245
    },
    {
      "value": 3.5,
      "wins": 279,
      "matches": 579
    },
    {
      "value": 4,
      "wins": 350,
      "matches": 674
    },
    {
      "value": 4.5,
      "wins": 204,
      "matches": 352
    }
  ],
  "spellCount": [
    {
      "value": 0,
      "wins": 17,
      "matches": 33
    },
    {
      "value": 1,
      "wins": 78,
      "matches": 161
    },
    {
      "value": 2,
      "wins": 159,
      "matches": 323
    },
    {
      "value": 3,
      "wins": 285,
      "matches": 580
    },
    {
      "value": 4,
      "wins": 268,
      "matches": 484
    },
    {
      "value": 5,
      "wins": 97,
      "matches": 197
    },
    {
      "value": 6,
      "wins": 54,
      "matches": 120
    },
    {
      "value": 7,
      "wins": 24,
      "matches": 48
    },
    {
      "value": 8,
      "wins": 11,
      "matches": 40
    }
  ],
  "legendaryShape": [
    {
      "slug": "three-not-so-little-pigs",
      "mana": 3.33,
      "spells": 2.8
    },
    {
      "slug": "van-helsing",
      "mana": 3.9,
      "spells": 4.2
    },
    {
      "slug": "legion-of-the-dead",
      "mana": 4.03,
      "spells": 4.3
    },
    {
      "slug": "dracula",
      "mana": 3.72,
      "spells": 2.7
    },
    {
      "slug": "king-arthur",
      "mana": 3.3,
      "spells": 3.8
    }
  ],
  "sideboard": [
    {
      "slug": "rain-of-arrows",
      "decks": 249
    },
    {
      "slug": "jack",
      "decks": 194
    },
    {
      "slug": "dark-omen",
      "decks": 126
    },
    {
      "slug": "puck",
      "decks": 122
    },
    {
      "slug": "boitata",
      "decks": 117
    },
    {
      "slug": "obliterate",
      "decks": 72
    },
    {
      "slug": "stroke-of-midnight",
      "decks": 60
    },
    {
      "slug": "bridge-troll",
      "decks": 55
    }
  ],
  "winner": {
    "name": "baine1",
    "legendary": "legion-of-the-dead",
    "cards": [
      "rumple",
      "searing-light",
      "humpty",
      "roo",
      "ali-baba",
      "bridge-troll",
      "spellbook",
      "boitata",
      "obliterate",
      "paul-bunyan",
      "forbidden-knowledge",
      "bagheera"
    ],
    "sideboard": [
      "jack",
      "first-aid",
      "franken-bride"
    ],
    "sameLegendaryDecks": 19,
    "cardCounts": [
      {
        "slug": "rumple",
        "inSameLegendary": 9,
        "inFinals": 13
      },
      {
        "slug": "searing-light",
        "inSameLegendary": 13,
        "inFinals": 46
      },
      {
        "slug": "humpty",
        "inSameLegendary": 1,
        "inFinals": 22
      },
      {
        "slug": "roo",
        "inSameLegendary": 16,
        "inFinals": 102
      },
      {
        "slug": "ali-baba",
        "inSameLegendary": 10,
        "inFinals": 63
      },
      {
        "slug": "bridge-troll",
        "inSameLegendary": 15,
        "inFinals": 76
      },
      {
        "slug": "spellbook",
        "inSameLegendary": 10,
        "inFinals": 35
      },
      {
        "slug": "boitata",
        "inSameLegendary": 17,
        "inFinals": 97
      },
      {
        "slug": "obliterate",
        "inSameLegendary": 15,
        "inFinals": 76
      },
      {
        "slug": "paul-bunyan",
        "inSameLegendary": 1,
        "inFinals": 31
      },
      {
        "slug": "forbidden-knowledge",
        "inSameLegendary": 15,
        "inFinals": 39
      },
      {
        "slug": "bagheera",
        "inSameLegendary": 6,
        "inFinals": 28
      }
    ]
  },
  "top8Legendaries": [
    {
      "slug": "three-not-so-little-pigs",
      "n": 4
    },
    {
      "slug": "van-helsing",
      "n": 2
    },
    {
      "slug": "dracula",
      "n": 1
    },
    {
      "slug": "legion-of-the-dead",
      "n": 1
    }
  ],
  "top8Cards": [
    {
      "slug": "boitata",
      "top8": 7,
      "finals": 97
    },
    {
      "slug": "bridge-troll",
      "top8": 7,
      "finals": 76
    },
    {
      "slug": "roo",
      "top8": 6,
      "finals": 102
    },
    {
      "slug": "obliterate",
      "top8": 5,
      "finals": 76
    },
    {
      "slug": "red-knight",
      "top8": 4,
      "finals": 59
    },
    {
      "slug": "scarecrow",
      "top8": 4,
      "finals": 36
    },
    {
      "slug": "ali-baba",
      "top8": 3,
      "finals": 63
    },
    {
      "slug": "boogeyman",
      "top8": 3,
      "finals": 60
    },
    {
      "slug": "en-passant",
      "top8": 3,
      "finals": 61
    },
    {
      "slug": "forbidden-knowledge",
      "top8": 3,
      "finals": 39
    }
  ]
};

export type HarvestStats = typeof harvestStats;
