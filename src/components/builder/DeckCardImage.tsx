import type { LinkCard } from "@/lib/builderPatch";

/**
 * L'immagine di un mazzo con le carte vere (15/12/2026), per next/og: la rende /api/deck-card-image/<codice>. È quella che
 * Discord mostra sotto un link /m/<codice> e quella di "Copia immagine". Satori capisce solo flexbox: ogni blocco con più
 * figli dichiara `display: flex`, i colori sono quelli dei token di globals.css ripetuti qui.
 *
 * Le carte sono intere, con i crediti impressi (condizione di Koin): sopra ci vanno solo il costo, che le carte ufficiali
 * non stampano, e attacco/vita, nella fascia del nome e lontano dai crediti. Testi in inglese, una lingua sola: l'immagine
 * gira su server internazionali, e così ogni mazzo ha un'immagine invece di otto.
 */
const C = { felt: "#150c2c", night: "#121a2c", sky: "#3fc4e8", mint: "#31e3bd", gold: "#f2d23c", pale: "#c8d1dd", muted: "#96a3b9", chalk: "#d9dfe8", ink: "#16102a" };
const RATIO = 690 / 480;
export const DECK_IMAGE_SIZE = { width: 1200, height: 630 };

type ImageCard = LinkCard & { src?: string };

function CardFace({ c, w, k }: { c: ImageCard; w: number; k: number }) {
  const h = Math.round(w * RATIO);
  const big = w > 180 * k;
  const stats = c.type === "unit" ? `${c.power ?? "?"}/${c.health ?? "?"}` : null;
  /** giallo sul numero che cambia; una magia non ha numeri, e il cambiamento lo dice una parola */
  const hot = stats ? c.statsChanged : c.changed;
  const mana = (
    <div
      style={{
        position: "absolute",
        left: -2 * k,
        top: -2 * k,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: w * 0.25,
        height: w * 0.25,
        borderRadius: w * 0.07,
        border: `${(big ? 4 : 2.5) * k}px solid ${C.sky}`,
        backgroundColor: c.costChanged ? C.gold : C.night,
        color: c.costChanged ? C.ink : C.chalk,
        fontSize: w * 0.17,
      }}
    >
      {String(c.mana ?? "?")}
    </div>
  );
  if (!c.src)
    return (
      <div style={{ position: "relative", display: "flex", width: w, height: h }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: w,
            height: h,
            padding: `${w * 0.2}px ${w * 0.07}px`,
            backgroundColor: "#24154a",
            border: `${4 * k}px solid ${c.legendary ? C.gold : C.pale}`,
            borderRadius: 10 * k,
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", textAlign: "center", fontSize: w * 0.155, lineHeight: 1.05, color: C.chalk }}>{c.name}</div>
          <div style={{ display: "flex", marginTop: w * 0.1, fontSize: w * 0.15, color: C.pale }}>{stats ?? "Spell"}</div>
        </div>
        {mana}
      </div>
    );
  return (
    <div style={{ position: "relative", display: "flex", width: w, height: h }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- satori, non è una pagina */}
      <img src={c.src} width={w} height={h} alt="" style={{ width: w, height: h }} />
      {mana}
      {stats || hot ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: h * (big ? 0.125 : 0.11), display: "flex", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              padding: `0 ${(big ? 14 : 8) * k}px`,
              borderRadius: 6 * k,
              fontSize: w * 0.135,
              lineHeight: 1.25,
              backgroundColor: hot ? C.gold : "rgba(18,26,44,0.85)",
              color: hot ? C.ink : C.chalk,
            }}
          >
            {stats ?? "Changes"}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function DeckCardImage({ name, legendary, cards, note, logo, k }: { name: string; legendary: ImageCard | null; cards: ImageCard[]; note: string; logo: string; k: number }) {
  const all = [...(legendary ? [{ c: legendary, n: 1 }] : []), ...cards.map((c) => ({ c, n: 2 }))];
  const curve = Array<number>(11).fill(0);
  let copies = 0;
  let total = 0;
  for (const { c, n } of all) {
    const m = c.mana ?? 0;
    curve[Math.min(10, m)] += n;
    copies += n;
    total += n * m;
  }
  const max = Math.max(1, ...curve);
  const cw = 134 * k;
  const gap = 8 * k;
  const under = [legendary && legendary.name !== name ? legendary.name : "", `average cost ${(copies ? total / copies : 0).toFixed(1)}`, note].filter(Boolean).join(", ");
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: DECK_IMAGE_SIZE.width * k,
        height: DECK_IMAGE_SIZE.height * k,
        padding: `${24 * k}px ${36 * k}px ${20 * k}px`,
        backgroundColor: C.felt,
        backgroundImage: "radial-gradient(circle at 0% 0%, rgba(49,227,189,0.24), rgba(21,12,44,0) 50%), radial-gradient(circle at 100% 0%, rgba(200,30,122,0.26), rgba(21,12,44,0) 50%)",
        fontFamily: "Display",
        color: C.chalk,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 92 * k }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Title", fontSize: (name.length > 34 ? 42 : name.length > 26 ? 52 : 68) * k, lineHeight: 1, color: C.sky }}>{name}</div>
          <div style={{ display: "flex", marginTop: 4 * k, fontSize: 23 * k, color: C.pale }}>{under}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", height: 84 * k, gap: 4 * k }}>
          {curve.map((n, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 24 * k, fontSize: 15 * k, color: C.muted }}>
              <div style={{ display: "flex", width: 22 * k, height: Math.round((n / max) * 56) * k, backgroundColor: C.mint, borderRadius: 3 * k }} />
              <div style={{ display: "flex", marginTop: 2 * k }}>{i === 10 ? "10+" : String(i)}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {legendary ? <CardFace c={legendary} w={270 * k} k={k} /> : <div style={{ display: "flex", width: 270 * k }} />}
        <div style={{ display: "flex", flexDirection: "column", gap }}>
          {[cards.slice(0, 6), cards.slice(6, 12)].map((row, i) => (
            <div key={i} style={{ display: "flex", gap, width: cw * 6 + gap * 5, height: Math.round(cw * RATIO) }}>
              {row.map((c) => (
                <CardFace key={c.slug} c={c} w={cw} k={k} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 18 * k, color: C.muted }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- satori, non è una pagina */}
        <img src={logo} width={110 * k} height={Math.round(((110 * 197) / 640) * k)} alt="" />
        <div style={{ display: "flex" }}>Unofficial fan site, not affiliated with Koin Games. Cards © Koin Games</div>
      </div>
    </div>
  );
}
