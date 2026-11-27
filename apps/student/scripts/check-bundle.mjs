// Fails the build when the student app's initial JavaScript exceeds the budget (architecture §8:
// ≤150 KB gzipped). "Initial" = the entry script plus every chunk index.html preloads.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const BUDGET_KB = 150;
const dist = new URL("../dist/", import.meta.url).pathname;
const html = readFileSync(join(dist, "index.html"), "utf8");
const files = [...html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map((m) => m[1]);
let total = 0;
for (const file of new Set(files)) {
  const kb = gzipSync(readFileSync(join(dist, file)), { level: 9 }).length / 1024;
  total += kb;
  console.log(`  ${file}  ${kb.toFixed(1)} KB gzip`);
}
console.log(`Initial JS: ${total.toFixed(1)} KB gzip (budget ${BUDGET_KB} KB)`);
if (files.length === 0) {
  console.error("No entry script found in dist/index.html");
  process.exit(1);
}
if (total > BUDGET_KB) {
  console.error(`Over budget by ${(total - BUDGET_KB).toFixed(1)} KB. Lazy-load something before merging.`);
  process.exit(1);
}
