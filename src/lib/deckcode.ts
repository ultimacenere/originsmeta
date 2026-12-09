/**
 * Codici-mazzo.
 *
 * 1) Formato del gioco (Koin Games). Due versioni, lette tutte e due; il sito scrive solo la 2, come il gioco dalla 0.9
 *    (09/12/2026, guida ufficiale "Origins TCG Deck Codes, format version 2" di Koin, riservata, nella KB):
 *    - versione 2 (dal 09/12/2026): "OTCG2" + Crockford Base32 (0-9 e A-Z senza I, L, O, U), una trentina di caratteri.
 *      Bit dal più significativo: 30 bit di checksum (primi 30 bit di SHA-256 su "2|chiave|chiave…", chiavi in ordine di
 *      valore), poi una voce per carta in ordine crescente di valore = numero * 4 + suffisso (MB 0, MC 1, SB 2, SC 3),
 *      scritta come scarto dalla precedente in Exp-Golomb di ordine 5, poi zeri fino a un multiplo di 5. Niente varianti
 *      (_V…): il gioco legge ogni carta nella versione base. Nel testo si cerca ignorando maiuscole e minuscole, O vale 0,
 *      I e L valgono 1.
 *    - versione 1 (fino alla 0.8): "KGBLDC" + base64( "v1|KEY|KEY|…" ) + ":" + i primi 4 byte di SHA-256 del testo
 *      "v1|…" in esadecimale. Si cerca PRIMA della 2: il base64 può contenere "OTCG2" dopo un + o un /.
 *    Il codice contiene ogni carta una volta, Leggendaria compresa (es. C00175_MC, Wicked Stepmother). Per scriverlo
 *    servono le chiavi ufficiali di ogni carta (campo `key` in cards.ts); importando un codice con chiavi che non
 *    conosciamo ancora, le chiavi restano visibili così da poterle associare alle carte.
 *
 * 2) Formato OriginsMeta (per condividere link e salvataggi anche senza chiavi ufficiali):
 *    "OM1." + base64url( JSON {n: nome, l: slug leggendaria, c: [slug…], x: [carte custom…]} )
 */
import type { BuilderCard, DeckState } from "./deckrules";

/** Prefisso dei codici del gioco della versione 1 (fino alla 0.8). */
export const GAME_PREFIX = "KGBLDC";
/** Prefisso dei codici del gioco della versione 2 (dalla 0.9), quelli che il sito scrive. */
export const GAME_PREFIX_V2 = "OTCG2";
export const OM_PREFIX = "OM1.";

/** Un codice del gioco intero, così come lo scrive il gioco (v1 o v2 in maiuscolo): per i controlli di forma. */
export const GAME_CODE_RE = /^(?:KGBLDC[A-Za-z0-9+/=]+:[0-9a-f]{8}|OTCG2[0-9A-Z]+)$/;

const V1_CODE = /KGBLDC([A-Za-z0-9+/\r\n]+=*):([0-9a-f]{8})/;
const V2_CODE = /(?<![0-9A-Za-z])OTCG([0-9A-Za-z])([0-9A-Za-z]*)/gi;
const V2_HINT = /(?<![0-9A-Za-z])OTCG[0-9A-Za-z]/i;

/** Il testo contiene qualcosa che somiglia a un codice del gioco (v1 o v2)? Non controlla il checksum. */
export function hasGameCode(text: string): boolean {
  return Boolean(text) && (text.includes(GAME_PREFIX) || V2_HINT.test(text));
}

function utf8ToBase64(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function base64ToUtf8(b64: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

async function sha256(text: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
}

async function checksumV1(payload: string): Promise<string> {
  return Array.from((await sha256(payload)).slice(0, 4))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const keyNumber = (key: string): number => {
  const m = key.match(/^C(\d+)/i);
  return m ? parseInt(m[1], 10) : Number.MAX_SAFE_INTEGER;
};

/** Codice della versione 1 (OTCG2…): il gioco non lo scrive più, resta per i test e per leggere i codici vecchi. */
export async function encodeGameCodeV1(keys: string[]): Promise<string> {
  const norm = keys.map((k) => (k.includes("_V") ? k : `${k}_V00000`));
  const sorted = [...norm].sort((a, b) => keyNumber(a) - keyNumber(b)).map((k) => (k.endsWith("_V00000") ? k.split("_V")[0] : k));
  const payload = `v1|${sorted.join("|")}`;
  return `${GAME_PREFIX}${utf8ToBase64(payload)}:${await checksumV1(payload)}`;
}

/* ---------- versione 2 ---------- */

const B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const SUFFIXES = ["MB", "MC", "SB", "SC"] as const;
const CARD_KEY = /^C([0-9]{5})_(MB|MC|SB|SC)$/;
const SUM_BITS = 30;
const ORDER = 5;
const MAX_ZEROS = 14;
const MAX_VALUE = 99999 * 4 + 3;
const MAX_BODY = 512;

function cardValue(key: string): number | null {
  const m = CARD_KEY.exec(key);
  return m ? Number(m[1]) * 4 + SUFFIXES.indexOf(m[2] as (typeof SUFFIXES)[number]) : null;
}

function valueKey(v: number): string {
  return `C${String(Math.floor(v / 4)).padStart(5, "0")}_${SUFFIXES[v % 4]}`;
}

async function checksumV2(sortedKeys: string[]): Promise<number> {
  const h = await sha256(`2|${sortedKeys.join("|")}`);
  return (((h[0] << 24) | (h[1] << 16) | (h[2] << 8) | h[3]) >>> 0) >>> (32 - SUM_BITS);
}

/**
 * Codice del gioco della versione 2 (OTCG2…) da una lista di chiavi ufficiali, nell'ordine che si vuole (lo stesso mazzo
 * dà sempre lo stesso codice). Le varianti (_V…) si tolgono. Lancia un errore se una chiave non ha la forma
 * C + cinque cifre + _MB/_MC/_SB/_SC o se la lista è vuota: meglio nessun codice che uno sbagliato.
 */
export async function encodeGameCode(keys: string[]): Promise<string> {
  if (!keys.length) throw new Error("deckcode: mazzo vuoto");
  const values = keys.map((k) => cardValue(baseKey(k)));
  if (values.some((v) => v === null)) throw new Error("deckcode: chiave non valida");
  const sorted = (values as number[]).sort((a, b) => a - b);
  const bits: number[] = [];
  const write = (value: number, count: number) => {
    for (let i = count - 1; i >= 0; i--) bits.push(Math.floor(value / 2 ** i) % 2);
  };
  write(await checksumV2(sorted.map(valueKey)), SUM_BITS);
  let prev = 0;
  for (const v of sorted) {
    const n = v - prev + 2 ** ORDER;
    const len = n.toString(2).length;
    write(0, len - ORDER - 1);
    write(n, len);
    prev = v;
  }
  while (bits.length % 5) bits.push(0);
  let body = "";
  for (let i = 0; i < bits.length; i += 5) body += B32[bits[i] * 16 + bits[i + 1] * 8 + bits[i + 2] * 4 + bits[i + 3] * 2 + bits[i + 4]];
  if (body.length > MAX_BODY) throw new Error("deckcode: mazzo troppo grande");
  return GAME_PREFIX_V2 + body;
}

function symbol(ch: string): number {
  let c = ch.toUpperCase();
  if (c === "O") c = "0";
  else if (c === "I" || c === "L") c = "1";
  return B32.indexOf(c);
}

type V2Error = "version" | "length" | "decode" | "checksum";

/** Un candidato trovato nel testo: carte in ordine di valore, o il motivo per cui non si legge. */
async function decodeV2(version: string, body: string): Promise<{ keys: string[] } | { error: V2Error }> {
  if (version !== "2") return { error: "version" };
  if (!body.length || body.length > MAX_BODY) return { error: "length" };
  const bits: number[] = [];
  for (const ch of body) {
    const v = symbol(ch);
    if (v < 0) return { error: "decode" };
    for (let b = 4; b >= 0; b--) bits.push((v >> b) & 1);
  }
  let pos = 0;
  const read = (count: number): number | null => {
    if (pos + count > bits.length) return null;
    let x = 0;
    for (let i = 0; i < count; i++) x = x * 2 + bits[pos++];
    return x;
  };
  const given = read(SUM_BITS);
  if (given === null) return { error: "length" };
  const values: number[] = [];
  let value = 0;
  while (bits.length - pos >= ORDER + 1) {
    let zeros = 0;
    let bit: number | null;
    while ((bit = read(1)) === 0) if (++zeros > MAX_ZEROS) return { error: "decode" };
    const low = bit === null ? null : read(zeros + ORDER);
    if (low === null) return { error: "decode" };
    value += 2 ** (zeros + ORDER) + low - 2 ** ORDER;
    if (value > MAX_VALUE) return { error: "decode" };
    values.push(value);
  }
  const rest = bits.slice(pos);
  if (!values.length || rest.length >= 5 || rest.includes(1)) return { error: "decode" };
  const keys = values.map(valueKey);
  if (given !== (await checksumV2(keys))) return { error: "checksum" };
  return { keys };
}

export type GameDecode = { keys: string[]; version: 1 | 2 } | { error: "empty" | "prefix" | "separator" | "checksum" | "version" | "length" | "decode" };

/**
 * Trova un codice del gioco (v1 o v2) anche dentro altro testo ("My deck: OTCG2… GL!") e lo decodifica in chiavi
 * ufficiali con il suffisso _V00000 esplicito (i codici della versione 2 non hanno varianti). Prima la versione 1, poi
 * ogni candidato della 2 finché uno si legge (un'etichetta "OTCG2:" può stare davanti al codice vero); se nessuno si
 * legge, l'errore del primo.
 */
export async function decodeGameCode(input: string): Promise<GameDecode> {
  const t = input ?? "";
  if (!t.trim()) return { error: "empty" };
  const v1 = V1_CODE.exec(t);
  if (v1) {
    try {
      const payload = base64ToUtf8(v1[1].replace(/[\r\n]/g, ""));
      if (v1[2] !== (await checksumV1(payload))) return { error: "checksum" };
      const parts = payload.split("|");
      if (parts.length < 2 || parts[0] !== "v1") return { error: "version" };
      return { keys: parts.slice(1).map((k) => (k.includes("_V") ? k : `${k}_V00000`)), version: 1 };
    } catch {
      return { error: "decode" };
    }
  }
  let first: V2Error | null = null;
  for (const m of t.matchAll(V2_CODE)) {
    const res = await decodeV2(m[1], m[2]);
    if ("keys" in res) return { keys: res.keys.map((k) => `${k}_V00000`), version: 2 };
    first ??= res.error;
  }
  if (first) return { error: first };
  return { error: t.includes(GAME_PREFIX) ? "separator" : "prefix" };
}

/** Chiave "base" senza variante cosmetica, per confrontarla con il campo `key` delle carte. */
export function baseKey(key: string): string {
  return key.replace(/_V\d+$/, "");
}

/* ---------- formato OriginsMeta ---------- */

function toBase64Url(s: string): string {
  return utf8ToBase64(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromBase64Url(s: string): string {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  return base64ToUtf8(b64);
}

export function encodeOmCode(deck: DeckState): string {
  const payload = JSON.stringify({ n: deck.name, l: deck.legendary, c: deck.cards, x: deck.customCards });
  return `${OM_PREFIX}${toBase64Url(payload)}`;
}

export function decodeOmCode(input: string): DeckState | null {
  const t = (input ?? "").trim();
  const at = t.indexOf(OM_PREFIX);
  if (at < 0) return null;
  try {
    const raw = JSON.parse(fromBase64Url(t.substring(at + OM_PREFIX.length))) as { n?: unknown; l?: unknown; c?: unknown; x?: unknown };
    const cards = Array.isArray(raw.c) ? raw.c.filter((s): s is string => typeof s === "string").slice(0, 40) : [];
    const custom = Array.isArray(raw.x)
      ? (raw.x as unknown[]).filter((c): c is BuilderCard => typeof c === "object" && c !== null && typeof (c as BuilderCard).slug === "string" && typeof (c as BuilderCard).name === "string").slice(0, 40)
      : [];
    return {
      name: typeof raw.n === "string" ? raw.n.slice(0, 60) : "",
      legendary: typeof raw.l === "string" ? raw.l : null,
      cards,
      customCards: custom.map((c) => ({ ...c, custom: true, name: String(c.name).slice(0, 60) })),
    };
  } catch {
    return null;
  }
}

/** Lista testuale "1x Legendary / 2x Card" per copia, invio e import da altri siti. */
export function toTextList(deck: DeckState, lookup: (slug: string) => BuilderCard | undefined): string {
  const lines: string[] = [];
  if (deck.name) lines.push(`# ${deck.name}`);
  if (deck.legendary) lines.push(`1x ${lookup(deck.legendary)?.name ?? deck.legendary} (Legendary)`);
  for (const s of deck.cards) lines.push(`2x ${lookup(s)?.name ?? s}`);
  return lines.join("\n");
}

/** Riconosce righe "2x Nome", "Nome x2", "Nome" e restituisce i nomi trovati. */
export function parseTextList(text: string): { name: string; copies: number }[] {
  const out: { name: string; copies: number }[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    let m = line.match(/^(\d+)\s*[xX×]\s*(.+?)(?:\s*\((?:legendary|leggendaria)\))?$/i);
    if (m) {
      out.push({ name: m[2].trim(), copies: parseInt(m[1], 10) });
      continue;
    }
    m = line.match(/^(.+?)\s*[xX×]\s*(\d+)$/);
    if (m) {
      out.push({ name: m[1].trim(), copies: parseInt(m[2], 10) });
      continue;
    }
    out.push({ name: line.replace(/\s*\((?:legendary|leggendaria)\)$/i, ""), copies: 1 });
  }
  return out;
}
