import type { Outline } from "@elearning/contracts";
import type { FastifyPluginAsync } from "fastify";
import type { LearnService } from "../learn/service.js";
import { robotsTxt, sitemapEntries, sitemapXml } from "./sitemap.js";

/**
 * `GET /v1/seo/sitemap.xml` and `/v1/seo/robots.txt` (D-068). The web server serves them at the
 * site root (`/sitemap.xml`, `/robots.txt`); search engines may cache them for an hour.
 */
export function seoRoutes(
  learn: Pick<LearnService, "catalog" | "outline">,
  siteUrl: string,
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
        .send(sitemapXml(siteUrl, sitemapEntries(programs, outlines)));
    });
    app.get("/seo/robots.txt", { schema: { hide: true } }, async (_req, reply) => {
      reply
        .type("text/plain; charset=utf-8")
        .header("cache-control", "public, max-age=3600")
        .send(robotsTxt(siteUrl));
    });
  };
}
