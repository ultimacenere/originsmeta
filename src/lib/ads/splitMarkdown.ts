/**
 * Dove spezzare il testo di una news o di una guida per metterci gli annunci (11/12/2026): solo prima di un titolo `## `,
 * dopo almeno una schermata di testo (Nitro: al massimo uno spazio per altezza di schermo), mai con una coda corta in
 * fondo. I pezzi, rimessi in fila, sono il testo di partenza. Funzione pura, test in nitro.test.ts.
 */

/** Circa una schermata e mezza di testo (caratteri latini). */
export const AD_CHUNK_CHARS = 1800;
/** L'ultimo pezzo: sotto la metà si unisce a quello prima (l'annuncio dopo l'articolo arriva subito). */
const TAIL_CHARS = 900;

/** Un ideogramma occupa il posto di circa due lettere e mezzo. */
const weight = (s: string) => s.length + (s.match(/[\u3400-\u9fff]/g)?.length ?? 0) * 1.5;

export function splitForAds(md: string, maxAds: number): string[] {
  const lines = md.split(/(?<=\n)/);
  const chunks: string[] = [];
  let cur = "";
  let fence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (!fence && /^## /.test(line) && chunks.length < maxAds && weight(cur) >= AD_CHUNK_CHARS) {
      chunks.push(cur);
      cur = "";
    }
    cur += line;
  }
  if (cur) {
    if (chunks.length && weight(cur) < TAIL_CHARS) chunks[chunks.length - 1] += cur;
    else chunks.push(cur);
  }
  return chunks;
}
