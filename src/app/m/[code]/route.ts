import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";
import { LANGUAGE_ALIASES, preferredLocale } from "@/app/t/locale";
import { encodeOmCode } from "@/lib/deckcode";
import { deckCardImagePath, deckLinkPath } from "@/lib/deckLink";
import { deckImageData, readDeckLink } from "@/lib/deckLinkServer";

/**
 * Link corto di un mazzo del deck builder (15/12/2026): originsmeta.com/m/<codice>?n=<nome>. Discord, X e gli altri ne
 * leggono i meta Open Graph e mostrano l'immagine con le carte; una persona arriva subito nel deck builder della sua
 * lingua (`preferredLocale`, come /t/<tag> e /d/<slug>) con il mazzo nell'hash `#OM1…`, che il builder legge da sempre.
 *
 * Una pagina minuscola e non un redirect: chi legge le anteprime segue i redirect e finirebbe sui meta generici del deck
 * builder (l'hash non arriva al server). Niente riconoscimento dei bot: la risposta è la stessa per tutti. Nessun
 * database: il mazzo sta tutto nel codice. Fuori da [locale] perché non ha la lingua nel percorso.
 */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const HEADERS = { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store", "x-robots-tag": "noindex", "referrer-policy": "strict-origin-when-cross-origin" };

export async function GET(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const locale = preferredLocale(req.headers.get("accept-language"), locales, defaultLocale, LANGUAGE_ALIASES);
  const deck = readDeckLink(code, req.nextUrl.searchParams.get("n"));
  if (!deck) return Response.redirect(new URL(`/${locale}/deck-builder`, req.url), 302);

  const om = encodeOmCode({ name: deck.name, legendary: deck.legendary?.slug ?? null, cards: deck.cards.map((c) => c.slug), customCards: [] });
  const target = `/${locale}/deck-builder${deck.next ? "?patch=next" : ""}#${om}`;
  const title = `${deck.name || deck.legendary?.name || "Deck"} | Origins TCG deck`;
  const list = [deck.legendary?.name, ...deck.cards.map((c) => c.name)].filter(Boolean).join(", ");
  const image = new URL(deckCardImagePath(deck.code, deck.name, "jpg", deckImageData), req.url).href;
  const url = new URL(deckLinkPath(deck.code, deck.name), req.url).href;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)}</title>
<meta name="description" content="${esc(list)}">
<meta name="theme-color" content="#31e3bd">
<meta property="og:type" content="website">
<meta property="og:site_name" content="OriginsMeta">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(list)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(list)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(image)}">
<script>location.replace(${JSON.stringify(target).replace(/</g, "\\u003c")})</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#150c2c;color:#d9dfe8;font:18px/1.4 "Segoe UI",sans-serif}a{color:#31e3bd}</style>
</head>
<body><noscript><a href="${esc(target)}">${esc(title)}</a></noscript></body>
</html>`;
  return new Response(html, { headers: HEADERS });
}
