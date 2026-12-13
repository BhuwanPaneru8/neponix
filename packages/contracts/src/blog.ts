import { z } from "zod";
import { Blocks } from "./blocks.js";

/**
 * The Neponix blog (D-162): study guides written for what students search for, each ending in
 * quicklinks to the matching notes, papers and tests. Posts are structured blocks (D-031), kept in
 * the repository and reviewed like code; the API serves them and renders them for search engines.
 */

/** A post's address part: lower-case words joined by hyphens. */
export const BlogSlug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(80);

export const BlogCategory = z.enum(["SEE", "NEB", "Study skills", "Careers"]);
export type BlogCategory = z.infer<typeof BlogCategory>;

/** One quicklink card at the end of a post, already resolved to a live address on the site. */
export const BlogLink = z.object({
  title: z.string().min(1).max(80),
  text: z.string().min(1).max(160),
  /** A path on this site, never another site. */
  href: z.string().regex(/^\/(?!\/)/),
});
export type BlogLink = z.infer<typeof BlogLink>;

/** A source a post's facts come from (exam rules, research). */
export const BlogSource = z.object({ title: z.string().min(1).max(200), url: z.url() });
export type BlogSource = z.infer<typeof BlogSource>;

export const BlogPostSummary = z.object({
  slug: BlogSlug,
  /** The page's title and h1: what a student would type into Google. Under 70 characters. */
  title: z.string().min(10).max(70),
  /** The search-result description: 120–160 characters. */
  description: z.string().min(110).max(160),
  category: BlogCategory,
  /** Shown on the cover above the title, e.g. "Class 10 · SEE". */
  kicker: z.string().min(1).max(40),
  readingMinutes: z.number().int().min(1).max(60),
  /** YYYY-MM-DD. */
  publishedAt: z.iso.date(),
  updatedAt: z.iso.date(),
});
export type BlogPostSummary = z.infer<typeof BlogPostSummary>;

export const BlogPost = BlogPostSummary.extend({
  /** Who wrote it and who checked it, shown on the page and in structured data. */
  author: z.literal("Neponix"),
  reviewedBy: z.string().min(1).max(80),
  body: Blocks,
  links: z.array(BlogLink).max(8),
  sources: z.array(BlogSource).max(10),
});
export type BlogPost = z.infer<typeof BlogPost>;

export const BlogIndex = z.object({ posts: z.array(BlogPostSummary) });
export type BlogIndex = z.infer<typeof BlogIndex>;
