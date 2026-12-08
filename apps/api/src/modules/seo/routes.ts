import type { Outline } from "@elearning/contracts";
import type { FastifyPluginAsync } from "fastify";
import type { LearnService } from "../learn/service.js";
import { injectPage, renderPage } from "./pages.js";
import { robotsTxt, sitemapEntries, sitemapXml } from "./sitemap.js";

/**
 * Reads the built app's index.html over HTTP, keeping it for a minute so a new deploy is picked up
 * quickly without fetching it on every page (D-084).
 */
export function indexHtmlFromUrl(url: string, ttlMs = 60_000): () => Promise<string> {
  let cached: { html: string; at: number } | undefined;
  return async () => {
    if (cached && Date.now() - cached.at < ttlMs) return cached.html;
    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`index.html: HTTP ${res.status}`);
    cached = { html: await res.text(), at: Date.now() };
    return cached.html;
  };
}

/**
 * `GET /v1/seo/sitemap.xml` and `/v1/seo/robots.txt` (D-068). The web server serves them at the
 * site root (`/sitemap.xml`, `/robots.txt`); search engines may cache them for an hour.
 *
 * `GET /v1/seo/page?path=/chapters/…` (D-084): the app's index.html with that page's title,
 * description, canonical link, structured data and readable content already in it. The web server
 * sends every page address here; when it fails, the web server falls back to the plain file.
 */
export function seoRoutes(
  learn: Pick<
    LearnService,
    "catalog" | "outline" | "nodePage" | "chapterResources" | "filePage" | "publicFiles" | "modelPapers"
  >,
  siteUrl: string,
  options: { loadIndexHtml?: () => Promise<string> } = {},
): FastifyPluginAsync {
  return async (app) => {
    app.get("/seo/sitemap.xml", { schema: { hide: true } }, async (_req, reply) => {
      const { programs } = await learn.catalog();
      const outlines = new Map<string, Outline>();
      for (const program of programs)
        outlines.set(program.curriculumId, await learn.outline(program.curriculumId));
      reply
        .type("application/xml; charset=utf-8")
        .header("cache-control", "public, max-age=3600")
        .send(sitemapXml(siteUrl, sitemapEntries(programs, outlines, await learn.publicFiles())));
    });
    app.get("/seo/robots.txt", { schema: { hide: true } }, async (_req, reply) => {
      reply
        .type("text/plain; charset=utf-8")
        .header("cache-control", "public, max-age=3600")
        .send(robotsTxt(siteUrl));
    });

    const { loadIndexHtml } = options;
    if (!loadIndexHtml) return;
    app.get<{ Querystring: { path?: string } }>(
      "/seo/page",
      { schema: { hide: true } },
      async (req, reply) => {
        const template = await loadIndexHtml();
        const raw = typeof req.query.path === "string" ? req.query.path : "/";
        const path = raw.startsWith("/") && raw.length <= 300 ? raw.split(/[?#]/)[0] || "/" : "/";
        let html = template;
        let status = 200;
        try {
          const page = await renderPage(learn, path, siteUrl);
          html = injectPage(template, page, siteUrl);
          status = page.status;
        } catch (error) {
          // Content could not be read (database busy or down): the plain app still works.
          req.log.warn({ err: error, path }, "page render failed; sending the plain app");
        }
        reply
          .code(status)
          .type("text/html; charset=utf-8")
          .header("cache-control", "no-cache")
          .header("vary", "accept-encoding")
          .send(html);
      },
    );
  };
}
