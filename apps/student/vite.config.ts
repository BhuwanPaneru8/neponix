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

/**
 * Preloads the interface font (D-155). The stylesheet names it, but the browser only finds it after
 * downloading and parsing that stylesheet; a preload starts it at once, so text swaps to Inter
 * sooner and moves less.
 */
function preloadInterfaceFont(): Plugin {
  return {
    name: "preload-interface-font",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        const font = Object.keys(ctx.bundle ?? {}).find((f) =>
          /inter-latin-wght-normal-[^/]+\.woff2$/.test(f),
        );
        if (!font) return [];
        return [
          {
            tag: "link",
            attrs: { rel: "preload", href: `/${font}`, as: "font", type: "font/woff2", crossorigin: "" },
            injectTo: "head",
          },
        ];
      },
    },
  };
}

/**
 * Emits `dist/sw-precache.json` for the service worker (D-156): `core` is the shell plus what
 * index.html loads (entry script, preloaded chunks, styles, interface font), which every visit
 * downloads anyway; `full` adds every route chunk and the `.woff2` maths fonts, fetched only when
 * a learner saves a chapter for offline use. It also stamps the build into `dist/sw.js`, so each
 * deploy installs a new worker.
 */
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
        html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css|woff2))"/g),
        (m) => m[1] as string,
      );
      const assetsDir = join(distDir, "assets");
      const builtAssets = existsSync(assetsDir)
        ? readdirSync(assetsDir)
            .filter((name) => /\.(?:js|css|woff2)$/.test(name))
            .sort()
            .map((name) => `/assets/${name}`)
        : [];
      const shell = ["/", "/manifest.webmanifest", "/favicon.svg"];
      const core = Array.from(new Set([...shell, ...entryAssets]));
      const full = Array.from(new Set([...core, ...builtAssets]));
      const version = createHash("sha256").update(full.join("\n")).digest("hex").slice(0, 12);

      writeFileSync(
        join(distDir, "sw-precache.json"),
        `${JSON.stringify({ version, core, full, urls: core }, null, 2)}\n`,
      );
      const swPath = join(distDir, "sw.js");
      if (existsSync(swPath)) {
        const sw = readFileSync(swPath, "utf8");
        if (!sw.includes('const BUILD = "dev";')) throw new Error("sw.js lost its BUILD stamp line");
        writeFileSync(swPath, sw.replace('const BUILD = "dev";', `const BUILD = "${version}";`));
      }
    },
  };
}

export default defineConfig({
  plugins: [pruneLegacyKatexFonts(), react(), preloadInterfaceFont(), generateSwPrecacheManifest()],
  server: { proxy: { "/v1": api } },
  // The preview server (end-to-end tests) sends the same policy as production (D-079).
  preview: { proxy: { "/v1": api }, headers: { "Content-Security-Policy": csp.policy } },
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"], setupFiles: ["src/test-setup.ts"] },
});
