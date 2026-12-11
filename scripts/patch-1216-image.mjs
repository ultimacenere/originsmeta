// Copertina della news `patch-notes-1216-phantom-cinderella` (12/12/2026): tre carte ufficiali intere fra quelle in arrivo
// (Sherlock e Jabberwock dal mazzo di Phantom of the Opera, Cinderella), affiancate senza sovrapporsi così i crediti
// stampati si leggono. Phantom of the Opera non c'è: Koin non ne ha ancora pubblicato l'illustrazione.
// `node scripts/patch-1216-image.mjs`
import sharp from "sharp";

const W = 1600;
const H = 900;
const background = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12304a"/><stop offset=".5" stop-color="#2a1050"/><stop offset="1" stop-color="#5a1470"/></linearGradient>
    <radialGradient id="g"><stop offset="0" stop-color="#d04bf0" stop-opacity=".55"/><stop offset="1" stop-color="#d04bf0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#b)"/>
  <path d="M0 620 L520 0 L680 0 L0 820 Z" fill="#3fc4e8" opacity=".14"/>
  <path d="M1600 260 L1060 900 L880 900 L1600 60 Z" fill="#f04bd0" opacity=".16"/>
  <ellipse cx="800" cy="450" rx="620" ry="470" fill="url(#g)"/>
</svg>`);

const card = async (slug, width, left) => {
  const height = Math.round((width * 690) / 480);
  const input = await sharp(`public/cards/${slug}.webp`).resize({ width, height }).png().toBuffer();
  return { input, left, top: Math.round((H - height) / 2) };
};

await sharp(background)
  .composite([await card("sherlock", 440, 70), await card("cinderella", 520, 540), await card("jabberwock", 440, 1090)])
  .webp({ quality: 86 })
  .toFile("public/media/news-patch-1216.webp");
