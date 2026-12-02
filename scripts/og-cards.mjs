// Renders the social cards (1200x630) for one docs site, in English and Arabic.
//   node scripts/og-cards.mjs . scripts/og-cards.json   (from the repo root)
// Needs a font with Arabic (Segoe UI on Windows); the cards are committed, so
// this runs only when their wording changes.
// Writes <site-dir>/public/og.png and og-ar.png.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [siteArg, configJson] = process.argv.slice(2);
const siteDir = resolve(siteArg);
const cfg = JSON.parse(readFileSync(configJson, 'utf8'));
const sharp = createRequire(join(siteDir, 'package.json'))('sharp');

const W = 1200, H = 630;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function logoDataUri() {
  const file = join(siteDir, cfg.logo);
  // Rasterise the logo to a PNG at the size it is drawn, so SVG and PNG logos behave alike.
  const png = await sharp(file, { density: 300 }).resize({ height: cfg.logoHeight }).png().toBuffer();
  const { width } = await sharp(png).metadata();
  return { uri: `data:image/png;base64,${png.toString('base64')}`, width };
}

async function card(lang, out) {
  const t = cfg[lang];
  const rtl = lang === 'ar';
  const logo = await logoDataUri();
  const x = rtl ? W - 80 : 80;
  // In an RTL text run librsvg measures "start" from the right edge, so the
  // Arabic lines anchor at "start" too; only the LTR URL line uses "end".
  const anchor = 'start';
  const urlAnchor = rtl ? 'end' : 'start';
  const logoX = rtl ? W - 80 - logo.width : 80;
  const font = "'Segoe UI', Tahoma, Arial, sans-serif";
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${cfg.bg}"/>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="${cfg.accent}"/>
  <image href="${logo.uri}" x="${logoX}" y="70" width="${logo.width}" height="${cfg.logoHeight}"/>
  <text x="${x}" y="${rtl ? 300 : 295}" text-anchor="${anchor}" direction="${rtl ? 'rtl' : 'ltr'}"
        font-family="${font}" font-weight="700" font-size="${t.titleSize}" fill="#ffffff">${esc(t.title)}</text>
  <text x="${x}" y="375" text-anchor="${anchor}" direction="${rtl ? 'rtl' : 'ltr'}"
        font-family="${font}" font-size="36" fill="${cfg.text}">${esc(t.line1)}</text>
  <text x="${x}" y="425" text-anchor="${anchor}" direction="${rtl ? 'rtl' : 'ltr'}"
        font-family="${font}" font-size="36" fill="${cfg.text}">${esc(t.line2)}</text>
  <text x="${rtl ? W - 80 : 80}" y="545" text-anchor="${urlAnchor}" direction="ltr"
        font-family="${font}" font-size="28" fill="${cfg.accent}">${esc(cfg.url)}</text>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(join(siteDir, 'public', out));
  console.log('wrote', out);
}

await card('en', 'og.png');
await card('ar', 'og-ar.png');
