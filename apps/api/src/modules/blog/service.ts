import {
  type BlogIndex,
  type BlogLink,
  BlogPost,
  type BlogPostSummary,
  type Outline,
} from "@elearning/contracts";
import { subjectPath } from "@elearning/contracts/paths";
import { notFound } from "../../lib/errors.js";
import type { LearnService } from "../learn/service.js";
import { type BlogLinkSource, type BlogPostSource, markdownBlocks, readingMinutes } from "./authoring.js";
import { POSTS } from "./posts/index.js";

type Learn = Pick<LearnService, "catalog" | "outline">;

/** Built once when the server starts; a malformed post stops the start, never a visitor's page. */
function build(sources: readonly BlogPostSource[]) {
  const seen = new Set<string>();
  return sources.map((src) => {
    if (seen.has(src.slug)) throw new Error(`Two blog posts use the slug ${src.slug}`);
    seen.add(src.slug);
    const { body, links, sources: refs, ...meta } = src;
    const post = BlogPost.parse({
      ...meta,
      author: "Neponix",
      readingMinutes: readingMinutes(body),
      body: markdownBlocks(body),
      links: [],
      sources: refs,
    });
    return { post, links };
  });
}

/** Newest first; posts of the same day keep the order they are listed in (posts/index.ts). */
const newestFirst = (a: BlogPostSummary, b: BlogPostSummary) => b.publishedAt.localeCompare(a.publishedAt);

/**
 * The blog (D-162). Posts come from the repository; their quicklinks to classes and subjects are
 * matched to the live syllabus on each request (outlines are cached for a minute, D-159), so a
 * renamed or removed subject never leaves a broken card.
 */
export function createBlogService(learn: Learn, sources: readonly BlogPostSource[] = POSTS) {
  const posts = build(sources);
  const summary = ({ body: _b, links: _l, sources: _s, author: _a, reviewedBy: _r, ...rest }: BlogPost) =>
    rest;

  async function resolve(links: readonly BlogLinkSource[]): Promise<BlogLink[]> {
    const { programs } = await learn.catalog();
    const outlines = new Map<string, Promise<Outline>>();
    const outlineOf = (curriculumId: string) => {
      let o = outlines.get(curriculumId);
      if (!o) {
        o = learn.outline(curriculumId);
        outlines.set(curriculumId, o);
      }
      return o;
    };
    const out: BlogLink[] = [];
    for (const link of links) {
      if (link.kind === "page") {
        out.push({ title: link.title, text: link.text, href: link.href });
        continue;
      }
      const program = programs.find((p) => p.code === link.program);
      if (!program) continue;
      if (link.kind === "class") {
        out.push({ title: link.title, text: link.text, href: `/classes/${program.code}` });
        continue;
      }
      const subject = (await outlineOf(program.curriculumId)).subjects.find((s) => s.code === link.subject);
      if (!subject) continue;
      out.push({
        title: link.title,
        text: link.text,
        href: `${subjectPath(subject)}${link.view ? `?view=${link.view}` : ""}`,
      });
    }
    return out;
  }

  return {
    list: (): BlogIndex => ({ posts: posts.map(({ post }) => summary(post)).sort(newestFirst) }),
    /** Every post's address and last change, for the sitemap. */
    entries: () => posts.map(({ post }) => ({ slug: post.slug, updatedAt: post.updatedAt })),
    post: async (slug: string): Promise<BlogPost> => {
      const found = posts.find(({ post }) => post.slug === slug);
      if (!found) throw notFound("Post");
      return { ...found.post, links: await resolve(found.links) };
    },
  };
}

export type BlogService = ReturnType<typeof createBlogService>;
