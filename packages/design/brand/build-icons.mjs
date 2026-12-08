// Generates the student app's icons from the brand SVGs (D-073, D-130: no blue background).
// Run: node packages/design/brand/build-icons.mjs
import { copyFile, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const pub = join(here, "../../../apps/student/public");
const out = join(pub, "icons");
const mark = await readFile(join(here, "mark.svg"));
const tile = await readFile(join(here, "tile.svg"));
const maskable = await readFile(join(here, "maskable.svg"));
const png = (svg, size) =>
  sharp(svg, { density: (72 * size) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

// Search results and tabs: clear background, sizes in multiples of 48 (Google's favicon rule).
const jobs = [
  [mark, 48, "favicon-48.png"],
  [mark, 96, "favicon-96.png"],
  [mark, 192, "favicon-192.png"],
  [tile, 192, "icon-192.png"],
  [tile, 512, "icon-512.png"],
  [maskable, 192, "maskable-192.png"],
  [maskable, 512, "maskable-512.png"],
  // iOS rounds the corners itself, so the touch icon is full-bleed.
  [tile, 180, "apple-touch-icon.png"],
];
for (const [svg, size, name] of jobs) {
  await writeFile(join(out, name), await png(svg, size));
  console.log(name);
}

// favicon.ico at the site root (some crawlers look only there): PNG images inside an ICO container.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(mark, s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(size, e);
  header.writeUInt8(size, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
await writeFile(join(pub, "favicon.ico"), Buffer.concat([header, ...images]));
await copyFile(join(here, "favicon.svg"), join(pub, "favicon.svg"));
console.log("favicon.ico, favicon.svg");
