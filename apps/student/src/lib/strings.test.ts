import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, normalize, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { en } from "./strings/en.js";
import { enPages } from "./strings/en-pages.js";

const SRC = normalize(join(dirname(fileURLToPath(import.meta.url)), ".."));

/** A relative import's file, or null for packages. */
function resolve(from: string, spec: string): string | null {
  if (!spec.startsWith(".")) return null;
  const base = normalize(join(dirname(from), spec));
  for (const file of [base, base.replace(/\.js$/, ".tsx"), base.replace(/\.js$/, ".ts")])
    if (/\.tsx?$/.test(file) && existsSync(file)) return file;
  return null;
}

/** Files the first download contains: everything `main.tsx` imports without `import()`. */
function firstDownload(): string[] {
  const seen = new Set<string>();
  const stack = [join(SRC, "main.tsx")];
  while (stack.length > 0) {
    const file = stack.pop() as string;
    if (seen.has(file)) continue;
    seen.add(file);
    const src = readFileSync(file, "utf8");
    for (const m of src.matchAll(/^\s*(import|export)(\s+type)?\s[^;]*?from\s+"([^"]+)"/gms)) {
      if (m[2]) continue; // type-only: not in the bundle
      const dep = resolve(file, m[3] ?? "");
      if (dep) stack.push(dep);
    }
    for (const m of src.matchAll(/^\s*import\s+"([^"]+)"/gm)) {
      const dep = resolve(file, m[1] ?? "");
      if (dep) stack.push(dep);
    }
  }
  return [...seen].filter((f) => !f.includes(`${join("lib", "strings")}`));
}

const sourceFiles = (dir: string): string[] =>
  readdirSync(join(SRC, dir))
    .filter((f) => /\.tsx?$/.test(f) && !f.includes(".test."))
    .map((f) => join(SRC, dir, f));

describe("interface strings (D-130: English only)", () => {
  it("has no empty string and no placeholder left unnamed", () => {
    for (const [key, text] of Object.entries({ ...en, ...enPages })) {
      expect(text.trim(), key).not.toBe("");
      expect(text, key).not.toMatch(/\{\s*\}/);
    }
  });

  it("keeps each string in one file only", () => {
    const both = Object.keys(en).filter((k) => k in enPages);
    expect(both).toEqual([]);
  });
});

describe("strings load with their screens (D-139)", () => {
  const core = firstDownload();
  const coreText = core.map((f) => readFileSync(f, "utf8")).join("\n");

  it("never uses an on-demand screen's string in the first download", () => {
    expect(core.some((f) => f.endsWith(join("pages", "Home.tsx")))).toBe(true);
    const leaked = Object.keys(enPages).filter((k) => new RegExp(`["'\`]${k}["'\`]`).test(coreText));
    expect(leaked, "move these to strings/en.ts").toEqual([]);
    // Keys built from a prefix (t(`docType_${type}`)) must all be in the first download.
    for (const [, prefix] of coreText.matchAll(/`([A-Za-z0-9]+_)\$\{/g)) {
      const missing = Object.keys(enPages).filter((k) => k.startsWith(prefix ?? "~"));
      expect(missing, `prefix ${prefix}`).toEqual([]);
    }
  });

  it("has every on-demand screen load its strings before it shows", () => {
    const coreSet = new Set(core);
    const screens = [...sourceFiles("pages"), ...sourceFiles("components")].filter(
      (f) => !coreSet.has(f) && /\buseT\(|\btranslate\(/.test(readFileSync(f, "utf8")),
    );
    expect(screens.length).toBeGreaterThan(10);
    const without = screens
      .filter((f) => !readFileSync(f, "utf8").includes('import "../lib/strings/load-pages.js";'))
      .map((f) => relative(SRC, f));
    expect(without, 'add: import "../lib/strings/load-pages.js";').toEqual([]);
  });
});
