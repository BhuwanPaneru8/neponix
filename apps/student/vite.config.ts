/// <reference types="node" />
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import csp from "../../deploy/csp.json" with { type: "json" };

// The API the dev and preview servers forward /v1 to. End-to-end tests point it at their own API.
const api = process.env.API_PROXY_TARGET ?? "http://localhost:4010";
// The public site address for link-preview tags in index.html (D-068); set it when building for a server.
process.env.VITE_SITE_URL ||= "http://localhost:5183";
const rootDir = dirname(fileURLToPath(import.meta.url));
const LEGACY_KATEX_FONT_RE = /,?\s*url\([^)]+\.(?:woff|ttf)\)\s*format\(["'](?:woff|truetype)["']\)/g;

/** Drops legacy `.woff`/`.ttf` KaTeX fallbacks so low-end Android phones fetch `.woff2` only. */
function pruneLegacyKatexFonts(): Plugin {
  return {
    name: "prune-legacy-katex-fonts",
    enforce: "pre",
    transform(code, id) {
      if (!/katex(?:\.min)?\.css(?:$|\?)/.test(id)) return null;
      return { code: code.replace(LEGACY_KATEX_FONT_RE, ""), map: null };
    },
  };
}

/** Emits `dist/sw-precache.json` with the app shell, route chunks, styles, and `.woff2` maths fonts for full offline readiness. */
function generateSwPrecacheManifest(): Plugin {
  return {
    name: "generate-sw-precache-manifest",
    apply: "build",
    closeBundle() {
      const distDir = join(rootDir, "dist");
      const indexPath = join(distDir, "index.html");
      if (!existsSync(indexPath)) return;

      const html = readFileSync(indexPath, "utf8");
      const entryAssets = Array.from(
        html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g),
        (m) => m[1],
      );
      const assetsDir = join(distDir, "assets");
      const builtAssets = existsSync(assetsDir)
        ? readdirSync(assetsDir)
            .filter((name) => /\.(?:js|css|woff2)$/.test(name))
            .sort()
            .map((name) => `/assets/${name}`)
        : [];
      const urls = Array.from(
        new Set(["/", "/manifest.webmanifest", "/favicon.svg", ...entryAssets, ...builtAssets]),
      );
      const version = createHash("sha256").update(urls.join("\n")).digest("hex").slice(0, 12);

      writeFileSync(join(distDir, "sw-precache.json"), `${JSON.stringify({ version, urls }, null, 2)}\n`);
    },
  };
}

export default defineConfig({
  plugins: [pruneLegacyKatexFonts(), react(), generateSwPrecacheManifest()],
  server: { proxy: { "/v1": api } },
  // The preview server (end-to-end tests) sends the same policy as production (D-079).
  preview: { proxy: { "/v1": api }, headers: { "Content-Security-Policy": csp.policy } },
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"], setupFiles: ["src/test-setup.ts"] },
});
