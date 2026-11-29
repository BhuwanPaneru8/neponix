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
  <!-- Plain background for now; the founder's own graphics will replace it. -->
  <rect width="1200" height="630" fill="#1f2a86"/>
  <g transform="translate(80 78) scale(1.5)">${mark}</g>
  <text x="196" y="138" font-family="Inter, Helvetica, Arial, sans-serif" font-size="52" font-weight="700" fill="#ffffff" letter-spacing="-1">Neponix</text>
  <text x="80" y="290" font-family="Inter, Helvetica, Arial, sans-serif" font-size="76" font-weight="800" fill="#ffffff" letter-spacing="-2">Learn better.</text>
  <text x="80" y="376" font-family="Inter, Helvetica, Arial, sans-serif" font-size="76" font-weight="800" fill="#aebdff" letter-spacing="-2">Achieve more.</text>
  <text x="80" y="446" font-family="Noto Sans Devanagari" font-size="34" font-weight="600" fill="#ffffff" opacity="0.9">राम्रोसँग सिक्नुहोस्। अझ धेरै हासिल गर्नुहोस्।</text>
  <text x="80" y="512" font-family="Inter, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" fill="#ffffff" opacity="0.78">SEE · Class 11 · Class 12 · Free · नेपाली &amp; English</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`${root}apps/student/public/og-image.png`);
console.log("wrote apps/student/public/og-image.png");
