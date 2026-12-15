// Builds the default link-preview image (Facebook, Viber, WhatsApp): public/og-image.png, 1200×630.
// Run once after a brand change: node apps/student/scripts/og-image.mjs  (needs Noto Sans Devanagari).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const mark = readFileSync(`${root}packages/design/brand/mark.svg`, "utf8")
  .replace(/<svg[^>]*>/, "")
  .replace(/<!--[\s\S]*?-->/, "")
  .replace("</svg>", "");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect width="1200" height="12" fill="#111111"/>
  <g transform="translate(80 68) scale(1.25)">${mark}</g>
  <text x="176" y="120" font-family="Inter, Helvetica, Arial, sans-serif" font-size="44" font-weight="800" fill="#111111" letter-spacing="-1">Neponix</text>
  <rect x="920" y="76" width="200" height="44" rx="22" fill="#f5f5f7" stroke="#e2e2e7" stroke-width="1.5"/>
  <text x="1020" y="105" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-size="17" font-weight="700" fill="#111111" letter-spacing="0.8">FREE STUDY HUB</text>
  <line x1="80" y1="164" x2="1120" y2="164" stroke="#e2e2e7" stroke-width="2"/>
  <text x="80" y="276" font-family="Inter, Helvetica, Arial, sans-serif" font-size="72" font-weight="800" fill="#111111" letter-spacing="-2">Learn better.</text>
  <text x="80" y="362" font-family="Inter, Helvetica, Arial, sans-serif" font-size="72" font-weight="800" fill="#50505a" letter-spacing="-2">Achieve more.</text>
  <text x="80" y="436" font-family="Noto Sans Devanagari, Lohit Devanagari, sans-serif" font-size="32" font-weight="600" fill="#50505a">राम्रोसँग सिक्नुहोस्। अझ धेरै हासिल गर्नुहोस्।</text>
  <line x1="80" y1="510" x2="1120" y2="510" stroke="#e2e2e7" stroke-width="2"/>
  <text x="80" y="564" font-family="Inter, Helvetica, Arial, sans-serif" font-size="25" font-weight="600" fill="#50505a">SEE · Class 11 · Class 12 · Free Notes, Papers &amp; Mock Tests</text>
  <text x="1120" y="564" text-anchor="end" font-family="Inter, Helvetica, Arial, sans-serif" font-size="26" font-weight="800" fill="#111111">neponix.com</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`${root}apps/student/public/og-image.png`);
console.log("wrote apps/student/public/og-image.png");
