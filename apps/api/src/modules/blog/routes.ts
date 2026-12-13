import { BlogIndex, BlogPost, BlogSlug } from "@elearning/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { registerPublicEtagCache } from "../../lib/http-cache.js";
import type { BlogService } from "./service.js";

const tags = ["blog"];

/** `GET /v1/blog` and `GET /v1/blog/:slug` (D-162): public, cached like other public reads. */
export function blogRoutes(service: BlogService): FastifyPluginAsyncZod {
  return async (app) => {
    registerPublicEtagCache(app);
    app.get("/blog", { schema: { tags, response: { 200: BlogIndex } } }, () => service.list());
    app.get(
      "/blog/:slug",
      { schema: { tags, params: z.object({ slug: BlogSlug }), response: { 200: BlogPost } } },
      (req) => service.post(req.params.slug),
    );
  };
}
