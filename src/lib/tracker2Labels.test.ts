/**
 * Prove della pagina /tracker-2 (03/12/2026): testi uguali per forma nelle otto lingue, titolo e descrizione nelle misure
 * dei motori e, soprattutto, nessuna parola che spieghi COME funziona il Tracker (Pierluigi: "senza parlare delle api o
 * dei file, non spieghiamo un cazzo che ci copiano subito").
 * `node --test src/lib/tracker2Labels.test.ts`
 */
import assert from "node:assert/strict";
import { test } from "node:test";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { HIDE_HAND_BUTTON, TRACKER2_CREATORS_PATH, TRACKER2_PATH, tracker2Labels, type Tracker2Labels } from "./tracker2Labels.ts";

/** Le lingue del sito: scritte qui perché i18n.ts non si carica con node --test; la prima prova le confronta con i testi. */
const locales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"] as const;
type Locale = (typeof locales)[number];

/** Tutte le chiavi di un oggetto, in profondità (gli elenchi per indice: "news.items.3.title"). */
function keysOf(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([k, v]) => keysOf(v, prefix ? `${prefix}.${k}` : k));
}

/** Tutte le stringhe di un oggetto, con il percorso. */
function stringsOf(value: unknown, prefix = ""): [string, string][] {
  if (typeof value === "string") return [[prefix, value]];
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([k, v]) => stringsOf(v, prefix ? `${prefix}.${k}` : k));
}

const each = (fn: (l: Locale, L: Tracker2Labels) => void) => {
  for (const l of locales) fn(l, tracker2Labels[l]);
};

/** I segnaposto `{nome}` di un testo, in ordine alfabetico. */
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test("le otto lingue hanno le stesse chiavi, gli stessi segnaposto e nessun testo vuoto", () => {
  assert.deepEqual(Object.keys(tracker2Labels).sort(), [...locales].sort());
  const ref = keysOf(tracker2Labels.en).sort();
  const refStrings = new Map(stringsOf(tracker2Labels.en));
  each((l, L) => {
    assert.deepEqual(keysOf(L).sort(), ref, `chiavi diverse in ${l}`);
    for (const [path, text] of stringsOf(L)) {
      assert.ok(text.trim().length > 0 && text === text.trim(), `${l}.${path} vuoto o con spazi ai bordi`);
      assert.deepEqual(placeholders(text), placeholders(refStrings.get(path) ?? ""), `${l}.${path}: segnaposto diversi dall'inglese`);
    }
  });
});

/**
 * Le parole che direbbero come funziona l'app, in tutte le lingue: file, registri, API, OCR, scanner, schermo, nomi dei
 * file e delle cartelle del gioco. Valgono in ogni lingua (un nome di file è uguale ovunque).
 */
const FORBIDDEN: RegExp[] = [
  /CompanionFiles/i,
  /state\.json/i,
  /Player\.log/i,
  /\.ini\b/i,
  /\.json\b/i,
  /LocalLow|AppData|Beamable/i,
  /\bAPI\b/i,
  /\bOCR\b/i,
  /\blogs?\b/i,
  // registro della partita (it, es, pt), journal (fr), Protokoll (de), журнал (ru), 日志 (zh)
  /\bregistro\b/i,
  /\bjournal\b/i,
  /Protokoll/i,
  /журнал/i,
  /日志/,
  // file del gioco e file in genere
  /\bfiles?\b/i,
  /\barchivos?\b/i,
  /\bfichiers?\b/i,
  /\barquivos?\b/i,
  /Datei/i,
  /файл/i,
  /文件/,
  // lo scanner e lo schermo
  /scann/i,
  /esc[aá]ner/i,
  /сканер/i,
  /扫描/,
  /\bscreens?\b/i,
  /schermo/i,
  /pantalla/i,
  /[ée]cran/i,
  /\btela\b/i,
  /Bildschirm/i,
  /экран/i,
  /屏幕/,
  // "legge il gioco": niente verbi che raccontano da dove arrivano i dati
  /\breads? the game\b|legge (il|lo|la) (gioco|schermo)|lee (el|la) (juego|pantalla)|lit le jeu|l[eê] o jogo|liest das Spiel|читает игру|读取/i,
];

test("la pagina dice che cosa fa, mai come: nessuna parola vietata in nessuna lingua", () => {
  each((l, L) => {
    for (const [path, text] of stringsOf(L)) {
      for (const re of FORBIDDEN) assert.ok(!re.test(text), `${l}.${path}: "${text.slice(0, 60)}…" contiene ${re}`);
    }
  });
});

test("le barriere si chiamano come nel gioco, mai torri", () => {
  const barrier: Record<Locale, RegExp> = { en: /barrier/, it: /barriere/, es: /barreras/, fr: /barrières/, pt: /barreiras/, de: /Barrieren/, ru: /барьер/, "zh-cn": /屏障/ };
  const tower = /\btowers?\b|\btorr[ei]\b|\btorres\b|\btours?\b|Turm|Türme|башн|塔/i;
  each((l, L) => {
    const all = stringsOf(L).map(([, t]) => t);
    assert.ok(all.some((t) => barrier[l].test(t)), `${l}: le barriere non sono nominate`);
    for (const t of all) assert.ok(!tower.test(t), `${l}: "${t.slice(0, 60)}…" parla di torri`);
  });
});

test("titolo e descrizione per i motori: gioco e versione nel titolo, misure giuste", () => {
  each((l, L) => {
    const { title, description } = L.meta;
    assert.match(title, /Origins TCG/, `${l}: il titolo non nomina il gioco`);
    assert.match(title, /Tracker 2\.0/, `${l}: il titolo non nomina il Tracker 2.0`);
    // pageTitle aggiunge " · OriginsMeta" solo se il totale resta entro 60 caratteri: il titolo da solo non li supera mai
    assert.ok(title.length <= 60, `${l}: titolo di ${title.length} caratteri`);
    const [min, max] = l === "zh-cn" ? [45, 100] : [120, 158];
    assert.ok(description.length >= min && description.length <= max, `${l}: descrizione di ${description.length} caratteri (${min}–${max})`);
    assert.match(description, /Origins TCG/, `${l}: la descrizione non nomina il gioco`);
    assert.match(description, /Tracker 2\.0/, `${l}: la descrizione non nomina il Tracker 2.0`);
    assert.equal(L.h1, "OriginsMeta Tracker 2.0", `${l}: il titolo della pagina è il nome dell'app`);
  });
});

test("poco testo: elenchi corti, righe brevi", () => {
  each((l, L) => {
    assert.ok(L.news.items.length >= 6 && L.news.items.length <= 8, `${l}: le novità devono essere 6-8`);
    for (const item of [...L.news.items, ...L.stream.items]) {
      assert.ok(item.title.length <= 40, `${l}: titolo lungo "${item.title}" (${item.title.length})`);
      assert.ok(item.text.length <= 200, `${l}: riga lunga "${item.text.slice(0, 40)}…" (${item.text.length})`);
      assert.ok(!/[.:;,]$/.test(item.title), `${l}: titolo con la punteggiatura in fondo "${item.title}"`);
    }
    assert.ok(L.lead.length <= 230, `${l}: presentazione lunga (${L.lead.length})`);
  });
});

test("il nome dell'opzione per nascondere la mano è quello dell'app", () => {
  each((l, L) => {
    const text = L.stream.items.map((i) => i.text).join("\n");
    assert.ok(text.includes(HIDE_HAND_BUTTON[l]), `${l}: manca "${HIDE_HAND_BUTTON[l]}"`);
  });
  // l'app è in inglese, italiano e spagnolo: nelle altre lingue il nome è quello inglese
  for (const l of ["fr", "pt", "de", "ru", "zh-cn"] as const) assert.equal(HIDE_HAND_BUTTON[l], HIDE_HAND_BUTTON.en);
});

test("le domande dicono i fatti della scheda: gratis, account, Windows, gioco intatto, niente bot", () => {
  each((l, L) => {
    assert.equal(L.faq.items.length, 6, `${l}: domande diverse dall'inglese`);
    const all = L.faq.items.map((f) => `${f.q} ${f.a}`).join("\n");
    assert.match(all, /Windows 10/, `${l}: manca Windows`);
    assert.match(all, /64/, `${l}: manca il 64 bit`);
    assert.match(all, /OriginsMeta/, `${l}: manca l'account`);
    assert.match(all, /Discord/, `${l}: manca come si accede`);
  });
});

test("francese: spazio insecabile prima di : ? ! ; e dentro le virgolette", () => {
  for (const [path, text] of stringsOf(tracker2Labels.fr)) {
    assert.ok(!/ [:?!;]/.test(text), `fr.${path}: spazio normale prima della punteggiatura alta`);
    assert.ok(!/« /.test(text) && !/ »/.test(text), `fr.${path}: spazio normale dentro le virgolette`);
  }
});

test("cinese: spazio fra caratteri cinesi e lettere o cifre latine", () => {
  for (const [path, text] of stringsOf(tracker2Labels["zh-cn"])) {
    assert.ok(!/[一-鿿][A-Za-z0-9]|[A-Za-z0-9][一-鿿]/.test(text), `zh-cn.${path}: manca lo spazio fra cinese e latino in "${text}"`);
  }
});

test("indirizzi", () => {
  assert.equal(TRACKER2_PATH, "/tracker-2");
  assert.equal(TRACKER2_CREATORS_PATH, "/for-creators#tracker");
});
