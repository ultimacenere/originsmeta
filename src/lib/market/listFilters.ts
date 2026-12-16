// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import (lo carica listFilters.test.ts)
import { GRADE_RE, gradeRank } from "./market.ts";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { OFFER_BANDS, OFFER_SORTS, type OfferSort } from "./offers.ts";

/**
 * I filtri di «In vendita» e «Vendite» nell'indirizzo (16/12/2026, Pierluigi: "quando si refresha la pagina, i filtri
 * dovrebbero rimanere"), funzioni pure. Come nel Tabellone (filters.ts) stanno solo lì: restano dopo un ricaricamento e un
 * elenco filtrato si condivide con un link. I valori di partenza non si scrivono, quelli sconosciuti non contano, gli altri
 * parametri (la vista, quelli di una campagna) restano come sono. Parametri: q, type, grade=10E,10, max, sort, since=1|6|24, deal=1.
 */
export type ListFilters = {
  q: string;
  type: string | null;
  /** più gradi insieme (16/12/2026), dal più alto; vuoto = tutti */
  grades: string[];
  /** prezzo massimo com'è scritto nella casella, nella valuta di chi guarda */
  max: string;
  sort: OfferSort;
  /** quante fasce di tempo si vedono: 1 = ultima ora, 2 = 6 ore, 3 = 24 ore, 0 = tutte */
  since: number;
  /** solo gli annunci sotto la media */
  deal: boolean;
};
const KEYS = ["q", "type", "grade", "max", "sort", "since", "deal"];

const inOrder = (grades: readonly string[]) => [...new Set(grades)].filter((g) => GRADE_RE.test(g) && g !== "-").sort((a, b) => gradeRank(b) - gradeRank(a));

/** Il grado toccato entra o esce dalla scelta. */
export const toggleGrade = (grades: readonly string[], grade: string) => inOrder(grades.includes(grade) ? grades.filter((g) => g !== grade) : [...grades, grade]);

/** `types`: i tipi che la pagina ha adesso. */
export function parseListFilters(search: string, types: readonly string[]): ListFilters {
  const p = new URLSearchParams(search);
  const type = p.get("type");
  const sort = p.get("sort") as OfferSort;
  return {
    q: (p.get("q") ?? "").slice(0, 80),
    type: type !== null && types.includes(type) ? type : null,
    grades: inOrder((p.get("grade") ?? "").split(",")),
    max: (p.get("max") ?? "").slice(0, 12),
    sort: OFFER_SORTS.includes(sort) ? sort : "new",
    since: (OFFER_BANDS as readonly number[]).indexOf(Number(p.get("since"))) + 1,
    deal: p.get("deal") === "1",
  };
}

/** La stessa query string con questi filtri, senza "?". */
export function withListFilters(search: string, f: ListFilters): string {
  const p = new URLSearchParams(search);
  for (const k of KEYS) p.delete(k);
  const rest = [...p];
  const mine: [string, string][] = [
    ["q", f.q],
    ["type", f.type ?? ""],
    ["grade", f.grades.join(",")],
    ["max", f.max],
    ["sort", f.sort === "new" ? "" : f.sort],
    ["since", f.since ? String(OFFER_BANDS[f.since - 1]) : ""],
    ["deal", f.deal ? "1" : ""],
  ];
  // le virgole dei gradi restano leggibili
  return new URLSearchParams([...mine.filter(([, v]) => v !== ""), ...rest]).toString().replace(/%2C/g, ",");
}
