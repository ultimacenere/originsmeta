import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import { DeckCardImage, DECK_IMAGE_SIZE } from "@/components/builder/DeckCardImage";
import { deckCardImagePath, type DeckCardImageFormat } from "@/lib/deckLink";
import { deckImageData, readDeckLink } from "@/lib/deckLinkServer";
import type { LinkCard } from "@/lib/builderPatch";

/**
 * L'immagine con le carte di un mazzo del deck builder (15/12/2026):
 *
 *   /api/deck-card-image/<codice>?n=<nome>            1200×630 JPEG, l'anteprima dei link /m/<codice> (circa 0,15 MB)
 *   /api/deck-card-image/<codice>?n=<nome>&f=png      la stessa in PNG, per "Copia immagine": gli appunti vogliono il PNG
 *   /api/deck-card-image/<codice>?n=<nome>&f=big      1920×1008 JPEG, scaricata col nome del mazzo
 *
 * Si disegna dal solo codice, senza database. Le carte sono i WebP di public/cards (portati nella funzione da
 * `outputFileTracingIncludes` di next.config.ts), ridotti e convertiti da sharp perché satori non legge il WebP. Come
 * /api/deck-image si disegna solo all'indirizzo canonico: ogni altra forma riceve un 307, così parametri a caso non fanno
 * ridisegnare la stessa immagine, e il canonico resta un anno nella cache di Vercel (la versione cambia con la patch).
 */
const FORMATS: readonly DeckCardImageFormat[] = ["jpg", "png", "big"];
const CANON: Record<string, string> = { "x-robots-tag": "noindex" };
/** I caratteri dei due font (Sofia Sans, latino e cirillico): gli altri farebbero scaricare un font a ogni disegno. */
const OUTSIDE = /[^ -~\u00a0-\u0107\u010a-\u0113\u0116-\u011b\u011e-\u0123\u012a\u012b\u012e-\u0133\u0136-\u013e\u0141-\u0148\u014c\u014d\u0150-\u015b\u015e-\u0167\u016a\u016b\u016e-\u017e\u0218-\u021b\u0400-\u045f\u0490\u0491\u2013\u2014\u2018\u2019\u201c\u201d\u2026]/gu;

const plain = (body: string, status: number, cache: string) => new Response(body, { status, headers: { ...CANON, "content-type": "text/plain; charset=utf-8", "cache-control": cache } });

const asset = (file: string) => readFile(path.join(process.cwd(), "src/assets/share", file));
let assets: Promise<{ title: Buffer; display: Buffer; logo: string }> | null = null;
function loadAssets() {
  assets ??= Promise.all([asset("sofia-extra-condensed-bold.ttf"), asset("sofia-condensed-bold.ttf"), asset("logo.png")]).then(([title, display, logo]) => ({ title, display, logo: `data:image/png;base64,${logo.toString("base64")}` }));
  assets.catch(() => {
    assets = null;
  });
  return assets;
}

/** La carta in JPEG piccolo quanto serve, come data URI; senza illustrazione resta il riquadro di testo. */
async function withArt(card: LinkCard, width: number): Promise<LinkCard & { src?: string }> {
  if (!card.image) return card;
  try {
    const file = await readFile(path.join(process.cwd(), "public/cards", path.basename(card.image)));
    const png = await sharp(file).resize({ width: Math.round(width) }).png({ compressionLevel: 3 }).toBuffer();
    return { ...card, src: `data:image/png;base64,${png.toString("base64")}` };
  } catch (e) {
    console.error("[deck-card-image]", card.slug, e instanceof Error ? e.message : e);
    return card;
  }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const sp = req.nextUrl.searchParams;
  const deck = readDeckLink(code, sp.get("n"));
  if (!deck) return plain("Unknown deck", 400, "public, max-age=3600");
  const asked = sp.get("f") as DeckCardImageFormat | null;
  const format = asked && FORMATS.includes(asked) ? asked : "jpg";
  const canonical = deckCardImagePath(deck.code, deck.name, format, deckImageData);
  // il confronto è sui parametri letti, non sul testo: un client può scrivere gli spazi in un altro modo
  const want = new URL(canonical, req.url);
  if (code !== deck.code || [...sp.keys()].length !== [...want.searchParams.keys()].length || [...want.searchParams].some(([k, v]) => sp.get(k) !== v)) {
    return NextResponse.redirect(want, { status: 307, headers: { ...CANON, "cache-control": "public, max-age=60, s-maxage=3600" } });
  }

  const k = format === "big" ? 1.6 : 1;
  const [{ title, display, logo }, legendary, cards] = await Promise.all([loadAssets(), deck.legendary ? withArt(deck.legendary, 270 * k) : null, Promise.all(deck.cards.map((c) => withArt(c, 134 * k)))]);
  const typed = deck.name.replace(OUTSIDE, " ").replace(/\s+/g, " ").trim();
  const name = /[\p{L}\p{N}]/u.test(typed) ? typed : (deck.legendary?.name ?? "Origins TCG deck");
  const png = Buffer.from(
    await new ImageResponse(<DeckCardImage name={name} legendary={legendary} cards={cards} note={deck.next ? "with the values of the next patch" : ""} logo={logo} k={k} />, {
      width: DECK_IMAGE_SIZE.width * k,
      height: DECK_IMAGE_SIZE.height * k,
      fonts: [
        { name: "Title", data: new Uint8Array(title).buffer, weight: 700 },
        { name: "Display", data: new Uint8Array(display).buffer, weight: 700 },
      ],
    }).arrayBuffer(),
  );
  const body = format === "png" ? png : await sharp(png).jpeg({ quality: format === "big" ? 90 : 88, chromaSubsampling: "4:4:4", mozjpeg: true }).toBuffer();
  const headers: Record<string, string> = { ...CANON, "content-type": format === "png" ? "image/png" : "image/jpeg", "cache-control": "public, max-age=86400, s-maxage=31536000" };
  if (format === "big") {
    const file = name.normalize("NFD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "deck";
    headers["content-disposition"] = `attachment; filename="originsmeta-${file}.jpg"`;
  }
  return new Response(new Uint8Array(body), { headers });
}
