// Writes .br and .gz copies of the built web apps' text files (D-157), so Caddy serves them with
// `precompressed` instead of compressing on every request. Brotli at its highest level is about a
// fifth smaller than on-the-fly gzip for scripts and styles, and costs the server no CPU per visit.
// Usage: node deploy/precompress.mjs <dist dir> [<dist dir> ...]
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";

const TEXT = /\.(?:js|mjs|css|html|svg|json|webmanifest|txt|xml)$/;
const MIN_BYTES = 1024;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (TEXT.test(name)) yield path;
  }
}

let raw = 0;
let br = 0;
for (const dir of process.argv.slice(2)) {
  for (const path of files(dir)) {
    const body = readFileSync(path);
    if (body.length < MIN_BYTES) continue;
    const brotli = brotliCompressSync(body, {
      params: {
        [constants.BROTLI_PARAM_QUALITY]: 11,
        [constants.BROTLI_PARAM_SIZE_HINT]: body.length,
        [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_TEXT,
      },
    });
    const gzip = gzipSync(body, { level: 9 });
    // Only keep a copy that actually saves bytes.
    if (brotli.length < body.length * 0.95) writeFileSync(`${path}.br`, brotli);
    if (gzip.length < body.length * 0.95) writeFileSync(`${path}.gz`, gzip);
    raw += body.length;
    br += Math.min(brotli.length, body.length);
  }
}
console.log(`Precompressed ${(raw / 1024).toFixed(0)} KB of text to ${(br / 1024).toFixed(0)} KB brotli.`);
