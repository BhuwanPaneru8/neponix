import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../src/tokens.css", import.meta.url), "utf8");

/** Custom properties declared inside the first block that starts with `selector`. */
function block(selector: string): Map<string, string> {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`missing ${selector}`);
  let depth = 0;
  let i = css.indexOf("{", start);
  const open = i;
  for (; i < css.length; i++) {
    if (css[i] === "{") depth += 1;
    if (css[i] === "}" && --depth === 0) break;
  }
  const body = css.slice(open + 1, i);
  return new Map(
    [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1] as string, (m[2] as string).trim()]),
  );
}

const light = block(":root {");
const dark = block(':root[data-theme="dark"] {');
const darkSystem = block(':root:not([data-theme="light"]) {');

function resolve(theme: Map<string, string>, name: string): string {
  let value = theme.get(name) ?? light.get(name);
  for (let n = 0; value?.startsWith("var("); n++) {
    if (n > 10) throw new Error(`cycle at ${name}`);
    const ref = value.slice(4, -1);
    value = theme.get(ref) ?? light.get(ref);
  }
  if (!value) throw new Error(`unresolved ${name}`);
  return value;
}

/**
 * A token as a solid hex colour. Translucent tints (dark theme: `rgb(r g b / a)`) are laid over the
 * card surface they sit on, as the browser draws them.
 */
function solid(theme: Map<string, string>, name: string): string {
  const value = resolve(theme, name);
  const tint = /^rgb\((\d+)\s+(\d+)\s+(\d+)\s*\/\s*([\d.]+)\)$/.exec(value);
  if (!tint) return value;
  const base = resolve(theme, "--color-surface").replace("#", "");
  const alpha = Number(tint[4]);
  return `#${[1, 2, 3]
    .map((k, i) => {
      const under = Number.parseInt(base.slice(i * 2, i * 2 + 2), 16);
      const mixed = Math.round(Number(tint[k]) * alpha + under * (1 - alpha));
      return mixed.toString(16).padStart(2, "0");
    })
    .join("")}`;
}

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = Number.parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (r as number) + 0.7152 * (g as number) + 0.0722 * (b as number);
}
function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return ((x as number) + 0.05) / ((y as number) + 0.05);
}

/** Foreground/background pairs the apps rely on, with the WCAG 2.2 AA minimum for each. */
const PAIRS: [string, string, number][] = [
  ["--color-text", "--color-bg", 4.5],
  ["--color-text", "--color-surface", 4.5],
  ["--color-text-muted", "--color-surface", 4.5],
  ["--color-text-muted", "--color-bg", 4.5],
  ["--color-text-subtle", "--color-surface", 4.5],
  // Pills and chips sit on the sunken surface: use muted text there, not subtle.
  ["--color-text-muted", "--color-surface-sunken", 4.5],
  ["--color-on-primary", "--color-primary", 4.5],
  ["--color-on-success", "--color-success", 4.5],
  ["--color-on-danger", "--color-danger", 4.5],
  ["--color-primary-text", "--color-surface", 4.5],
  ["--color-danger-text", "--color-surface", 4.5],
  ["--color-success-text", "--color-surface", 4.5],
  ["--color-warning-text", "--color-surface", 4.5],
  ["--color-accent-text", "--color-surface", 4.5],
  ["--color-teal-text", "--color-surface", 4.5],
  // Note cards are tinted: their "Report a mistake" link and label must stay readable there.
  ["--color-text-muted", "--color-accent-soft", 4.5],
  ["--color-accent-text", "--color-accent-soft", 4.5],
  // Blog covers (D-162): title and meta text on each category's tint.
  ["--color-text", "--color-primary-soft", 4.5],
  ["--color-text-muted", "--color-primary-soft", 4.5],
  ["--color-text-muted", "--color-teal-soft", 4.5],
  ["--color-text-muted", "--color-violet-soft", 4.5],
  ["--color-border-strong", "--color-surface", 1.4],
];

describe("design tokens", () => {
  it("keeps the explicit and device-setting dark themes identical", () => {
    expect([...darkSystem.entries()]).toEqual([...dark.entries()]);
  });

  it("defines every dark override in the light theme too", () => {
    for (const name of dark.keys()) expect(light.has(name), name).toBe(true);
  });

  for (const [themeName, theme] of [
    ["light", light],
    ["dark", dark],
  ] as const) {
    it(`meets WCAG AA contrast for text pairs in the ${themeName} theme`, () => {
      for (const [fg, bg, min] of PAIRS) {
        const ratio = contrast(solid(theme, fg), solid(theme, bg));
        expect(ratio, `${fg} on ${bg}: ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(min);
      }
    });
  }
});
