// Generates the student app's PNG icons from mark.svg and maskable.svg (D-073).
// Run: node packages/design/brand/build-icons.mjs
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "../../../apps/student/public/icons");
const mark = await readFile(join(here, "mark.svg"));
const maskable = await readFile(join(here, "maskable.svg"));
// iOS rounds the corners itself, so the touch icon is full-bleed too.
const jobs = [
  [mark, 192, "icon-192.png"],
  [mark, 512, "icon-512.png"],
  [maskable, 192, "maskable-192.png"],
  [maskable, 512, "maskable-512.png"],
  [maskable, 180, "apple-touch-icon.png"],
];
for (const [svg, size, name] of jobs) {
  await sharp(svg, { density: (72 * size) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(join(out, name));
  console.log(name);
}
