// Generates the student and studio app icons from the brand SVGs (pure monochrome black/white, no blue).
// Run: node packages/design/brand/build-icons.mjs
import { copyFile, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../../..");
const pub = join(root, "apps/student/public");
const studioPub = join(root, "apps/studio/public");
const out = join(pub, "icons");
const tile = await readFile(join(here, "tile.svg"));
const maskable = await readFile(join(here, "maskable.svg"));
const png = (svg, size) =>
  sharp(svg, { density: (72 * size) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

// Search results, tabs and PWA tiles: solid white background with black mark, sizes in multiples of 48.
const jobs = [
  [tile, 48, "favicon-48.png"],
  [tile, 96, "favicon-96.png"],
  [tile, 192, "favicon-192.png"],
  [tile, 192, "icon-192.png"],
  [tile, 512, "icon-512.png"],
  [maskable, 192, "maskable-192.png"],
  [maskable, 512, "maskable-512.png"],
  [tile, 180, "apple-touch-icon.png"],
];
for (const [svg, size, name] of jobs) {
  await writeFile(join(out, name), await png(svg, size));
  console.log(name);
}

// favicon.ico at the site root (some crawlers look only there): PNG images inside an ICO container.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(tile, s)));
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
await copyFile(join(here, "favicon.svg"), join(studioPub, "favicon.svg"));
console.log("favicon.ico, favicon.svg (student + studio)");
