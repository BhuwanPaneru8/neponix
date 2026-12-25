import { createHash } from "node:crypto";
import type { Outline } from "@elearning/contracts";
import type { FastifyPluginAsync, FastifyReply } from "fastify";
import type { BlogService } from "../blog/service.js";
import type { LearnService } from "../learn/service.js";
import { llmsFullTxt, llmsTxt } from "./llms.js";
import {
  type OgCardSpec,
  ogImagePath,
  parseChallengeBeat,
  parseNodeList,
  renderOgPng,
  resolveOgCard,
} from "./og-image.js";
import { FAQS, injectPage, type RenderedPage, renderPage } from "./pages.js";
import {
  robotsTxt,
  type SitemapEntry,
  sitemapEntries,
  sitemapFiles,
  sitemapIndexXml,
  sitemapXml,
} from "./sitemap.js";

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
  options: {
    loadIndexHtml?: () => Promise<string>;
    indexNowKey?: string;
    pageCacheSize?: number;
    /** The blog (D-162): its posts are rendered here and listed in the sitemap. */
    blog?: BlogService;
  } = {},
): FastifyPluginAsync {
  return async (app) => {
    // Built from every outline, so it is kept for ten minutes: crawlers fetch it often (D-137).
    let built: { files: Map<string, SitemapEntry[]>; at: number } | undefined;
    const sitemaps = async () => {
      if (built && Date.now() - built.at < 10 * 60_000) return built.files;
      const { programs } = await learn.catalog();
      const outlines = new Map<string, Outline>();
      for (const program of programs)
        outlines.set(program.curriculumId, await learn.outline(program.curriculumId));
      const files = sitemapFiles(
        sitemapEntries(programs, outlines, await learn.publicFiles(), options.blog?.entries() ?? []),
      );
      built = { files, at: Date.now() };
      return files;
    };
    const xml = (reply: FastifyReply, body: string) =>
      reply.type("application/xml; charset=utf-8").header("cache-control", "public, max-age=3600").send(body);
    app.get("/seo/sitemap.xml", { schema: { hide: true } }, async (_req, reply) =>
      xml(reply, sitemapIndexXml(siteUrl, await sitemaps())),
    );
    // Compact memory-bounded cache (~2 MB max on 1 GB VM) for generated 1200x630 Open Graph PNGs.
    const ogCache = new PageCache<{ png: Buffer; etag: string }>(60, 30 * 60_000);
    app.get<{ Querystring: { path?: string; beat?: string; nodes?: string } }>(
      "/seo/og.png",
      { schema: { hide: true } },
      async (req, reply) => {
        const raw = typeof req.query.path === "string" ? req.query.path : "/";
        const path = raw.startsWith("/") && raw.length <= 300 ? raw.split(/[?#]/)[0] || "/" : "/";
        const beat = parseChallengeBeat(typeof req.query.beat === "string" ? req.query.beat : undefined);
        const nodes = parseNodeList(typeof req.query.nodes === "string" ? req.query.nodes : undefined);
        const beatStr = beat ? `${beat.score}/${beat.max}` : undefined;
        const nodesStr = nodes.length > 0 ? nodes.join(",") : undefined;
        const key = ogImagePath(path, {
          ...(nodesStr ? { nodes: nodesStr } : {}),
          ...(beatStr ? { beat: beatStr } : {}),
        });

        let entry = ogCache.get(key);
        if (!entry) {
          const query = new URLSearchParams();
          if (nodesStr) query.set("nodes", nodesStr);
          if (beatStr) query.set("beat", beatStr);
          const card = (await blogOgCard(options.blog, path)) ?? (await resolveOgCard(learn, path, query));
          if (!card) return reply.callNotFound();
          const png = await renderOgPng(card);
          const etag = `W/"${createHash("sha256").update(png).digest("hex").slice(0, 16)}"`;
          entry = { png, etag };
          ogCache.set(key, entry);
        }

        const cacheHeader = "public, max-age=86400, stale-while-revalidate=604800";
        const ifNoneMatch = req.headers["if-none-match"];
        if (
          typeof ifNoneMatch === "string" &&
          ifNoneMatch
            .split(",")
            .map((v) => v.trim())
            .includes(entry.etag)
        ) {
          return reply.code(304).header("etag", entry.etag).header("cache-control", cacheHeader).send();
        }
        return reply
          .type("image/png")
          .header("cache-control", cacheHeader)
          .header("etag", entry.etag)
          .header("x-content-type-options", "nosniff")
          .send(entry.png);
      },
    );
    app.get<{ Params: { name: string } }>("/seo/:name", { schema: { hide: true } }, async (req, reply) => {
      const list = (await sitemaps()).get(req.params.name);
      if (!list) return reply.callNotFound();
      return xml(reply, sitemapXml(siteUrl, list));
    });
    app.get("/seo/robots.txt", { schema: { hide: true } }, async (_req, reply) => {
      return reply
        .type("text/plain; charset=utf-8")
        .header("cache-control", "public, max-age=3600")
        .send(robotsTxt(siteUrl));
    });

    // A plain-text guide for AI assistants and answer engines (llmstxt.org), built from the catalog.
    app.get("/seo/llms.txt", { schema: { hide: true } }, async (_req, reply) => {
      const { programs } = await learn.catalog();
      const outlines = new Map<string, Outline>();
      for (const program of programs)
        outlines.set(program.curriculumId, await learn.outline(program.curriculumId));
      return reply
        .type("text/plain; charset=utf-8")
        .header("cache-control", "public, max-age=3600")
        .send(llmsTxt(siteUrl, programs, outlines, options.blog?.list().posts ?? []));
    });
    app.get("/seo/llms-full.txt", { schema: { hide: true } }, async (_req, reply) => {
      const { programs } = await learn.catalog();
      const outlines = new Map<string, Outline>();
      for (const program of programs)
        outlines.set(program.curriculumId, await learn.outline(program.curriculumId));
      return reply
        .type("text/plain; charset=utf-8")
        .header("cache-control", "public, max-age=3600")
        .send(llmsFullTxt(siteUrl, programs, outlines, options.blog?.list().posts ?? [], FAQS));
    });

    // IndexNow (Bing, Yandex, Seznam, Naver): the key file proves the site owns the key (D-137).
    if (options.indexNowKey) {
      const key = options.indexNowKey;
      app.get("/seo/indexnow.txt", { schema: { hide: true } }, async (_req, reply) =>
        reply.type("text/plain; charset=utf-8").header("cache-control", "public, max-age=86400").send(key),
      );
    }

    const { loadIndexHtml } = options;
    if (!loadIndexHtml) return;
    // Rendered pages are kept for five minutes, so a crawler reading thousands of pages does not
    // read the database for each one; at most a few hundred, to stay small on a 1 GB server.
    const cache = new PageCache(options.pageCacheSize ?? 300, 5 * 60_000);
    app.get<{ Querystring: { path?: string } }>(
      "/seo/page",
      { schema: { hide: true } },
      async (req, reply) => {
        const raw = typeof req.query.path === "string" ? req.query.path : "/";
        const path = raw.startsWith("/") && raw.length <= 300 ? raw.split(/[?#]/)[0] || "/" : "/";
        const isPractice = path.startsWith("/practice/");
        let page: RenderedPage | null = isPractice ? null : (cache.get(path) ?? null);
        try {
          if (!page) {
            if (isPractice) {
              const pageQuery = new URLSearchParams();
              for (const [k, v] of Object.entries(req.query as Record<string, unknown>)) {
                if (k !== "path" && typeof v === "string") pageQuery.set(k, v);
              }
              page = await renderPage(learn, path, siteUrl, pageQuery, options.blog);
            } else {
              page = await renderPage(learn, path, siteUrl, undefined, options.blog);
              cache.set(path, page);
            }
          }
        } catch (error) {
          // Content could not be read (database busy or down): the plain app still works.
          req.log.warn({ err: error, path }, "page render failed; sending the plain app");
        }
        if (page?.status === 301 && page.redirect) {
          // The web server passes the page's own query after `path` (?view=notes, ?read=…); keep it.
          const query = new URLSearchParams(req.query as Record<string, string>);
          query.delete("path");
          const rest = query.toString();
          return reply
            .code(301)
            .header("cache-control", "public, max-age=3600")
            .redirect(`${page.redirect}${rest ? `?${rest}` : ""}`, 301);
        }
        const template = await loadIndexHtml();
        let html = template;
        let status = 200;
        try {
          if (!page) throw new Error("no page");
          html = injectPage(template, page, siteUrl, path);
          status = page.status;
        } catch {
          // Already logged above; the plain app fetches its own content.
        }
        return reply
          .code(status)
          .type("text/html; charset=utf-8")
          .header("cache-control", "no-cache")
          .header("vary", "accept-encoding")
          .send(html);
      },
    );
  };
}

/** A small time-limited cache, oldest first out (Map keeps insertion order). */
/**
 * The share card of the blog and of each post (D-162): the post's title on the plain brand card,
 * which doubles as the post's cover wherever it is shared.
 */
export async function blogOgCard(blog: BlogService | undefined, path: string): Promise<OgCardSpec | null> {
  if (!blog) return null;
  if (path === "/blog")
    return {
      badge: "STUDY GUIDES",
      eyebrow: "SEE · Class 11 · Class 12",
      title: "Study guides and exam tips for SEE and NEB",
      subtitle: "Preparation plans, grading rules and revision guides",
      footer: "Free · neponix.com/blog",
    };
  const slug = path.startsWith("/blog/") ? path.slice(6) : "";
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  try {
    const post = await blog.post(slug);
    return {
      badge: "STUDY GUIDE",
      eyebrow: post.kicker,
      title: post.title,
      subtitle: post.description,
      footer: `${post.readingMinutes} min read · neponix.com/blog`,
    };
  } catch {
    return null;
  }
}

export class PageCache<T = RenderedPage> {
  private readonly entries = new Map<string, { value: T; at: number }>();
  constructor(
    private readonly max: number,
    private readonly ttlMs: number,
  ) {}
  get(key: string): T | undefined {
    const hit = this.entries.get(key);
    if (!hit) return undefined;
    if (Date.now() - hit.at > this.ttlMs) {
      this.entries.delete(key);
      return undefined;
    }
    return hit.value;
  }
  set(key: string, value: T): void {
    this.entries.delete(key);
    this.entries.set(key, { value, at: Date.now() });
    if (this.entries.size > this.max) {
      const oldest = this.entries.keys().next().value;
      if (oldest !== undefined) this.entries.delete(oldest);
    }
  }
}
