/**
 * Readable addresses for public pages (D-137): the words students search for, then the id.
 *
 *   /subjects/compulsory-mathematics-f6f2aede-6df1-4aa6-9671-141b34f49d1d
 *   /chapters/sets-c35d3e51-006a-466d-9320-bbd076ed4b98
 *   /learn/problems-with-three-sets-3c7ed22a-fbc3-4320-8776-37a57e747394
 *   /files/compound-interest-formulas-and-key-points-6f08e826-b2e2-4288-8052-0c2dd0801a8d
 *
 * Only the id finds the page, so a renamed topic keeps working: its old address answers with a
 * permanent redirect to the new one, and so do the old id-only addresses. Shared by the API (which
 * renders and redirects) and the student app (which links), so both always agree. No schema
 * library here: the student's first download imports it.
 */

const UUID_AT_END = /(?:^|-)([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;
const MAX_SLUG = 70;

/**
 * "Problems with Three Sets (Class 10)" → "problems-with-three-sets-class-10". Latin letters and
 * digits only, so links stay readable when shared; a title with none (Nepali only) gives "".
 */
export function slugify(text: string): string {
  const words = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
  let slug = "";
  for (const word of words) {
    const next = slug ? `${slug}-${word}` : word;
    if (next.length > MAX_SLUG) break;
    slug = next;
  }
  return slug;
}

/** The id at the end of an address segment ("sets-<uuid>" or a bare "<uuid>"), or null. */
export function idFromSegment(segment: string): string | null {
  return UUID_AT_END.exec(segment)?.[1]?.toLowerCase() ?? null;
}

const segment = (title: string, id: string) => {
  const slug = slugify(title);
  return slug ? `${slug}-${id}` : id;
};

interface Titled {
  id: string;
  titleEn: string;
  titleNe: string;
}

/** English title first: addresses are in Latin letters (Nepali titles are kept in the page). */
const titleFor = (n: Titled) => n.titleEn || n.titleNe;

export const subjectPath = (n: Titled) => `/subjects/${segment(titleFor(n), n.id)}`;
export const chapterPath = (n: Titled) => `/chapters/${segment(titleFor(n), n.id)}`;
export const topicPath = (n: Titled) => `/learn/${segment(titleFor(n), n.id)}`;
export const filePath = (file: { itemId: string; title?: string | null | undefined }) =>
  `/files/${segment(file.title ?? "", file.itemId)}`;

/** A node's page by its kind: subjects, topics, and everything else as a chapter page. */
export function nodePath(n: Titled & { kind: string }): string {
  if (n.kind === "subject") return subjectPath(n);
  if (n.kind === "topic") return topicPath(n);
  return chapterPath(n);
}

/** A blog post's address (D-162). */
export const blogPath = (slug: string) => `/blog/${slug}`;
