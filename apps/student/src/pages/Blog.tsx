import "../lib/strings/load-pages.js";
import "katex/dist/katex.min.css";
import type { BlogCategory, BlogPostSummary } from "@elearning/contracts";
import { blogPath } from "@elearning/contracts/paths";
import { BlocksView } from "@elearning/renderer";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { Logo } from "../components/Logo.js";
import { Breadcrumbs, ErrorState, NotFound, Skeleton } from "../components/ui.js";
import { api, HttpError } from "../lib/api.js";
import { useT } from "../lib/i18n.js";
import { usePageMeta } from "../lib/title.js";

/** Each category keeps one plain tint, so a post is recognisable at a glance (D-162). */
const TONE: Record<BlogCategory, string> = {
  SEE: "blue",
  NEB: "teal",
  "Study skills": "amber",
  Careers: "violet",
};

const dayLabel = (isoDay: string) =>
  new Date(`${isoDay}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function useBlogIndex() {
  return useQuery({
    queryKey: ["blog"],
    queryFn: ({ signal }) => api.blog(signal),
    staleTime: 10 * 60_000,
  });
}

const CATEGORIES: readonly BlogCategory[] = ["SEE", "NEB", "Study skills", "Careers"];

/** A post's card: a typographic cover (category tint, badge, kicker, title, Neponix mark), then its summary. */
function PostCard({ post, headingLevel = 2 }: { post: BlogPostSummary; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="blog-card">
      <Link to={blogPath(post.slug)} className="blog-card__link">
        <div className={`blog-cover blog-cover--${TONE[post.category]}`} aria-hidden>
          <div className="blog-cover__top">
            <span className="blog-cover__kicker">{post.kicker}</span>
            <span className="blog-cover__badge">{post.category}</span>
          </div>
          <span className="blog-cover__title">{post.title}</span>
          <span className="blog-cover__mark">
            <Logo size={22} />
          </span>
        </div>
        <div className="blog-card__body">
          <Heading className="blog-card__title">{post.title}</Heading>
          <p className="blog-card__text">{post.description}</p>
          <p className="blog-card__meta">
            <time dateTime={post.publishedAt}>{dayLabel(post.publishedAt)}</time>
            <span>{post.readingMinutes} min read</span>
          </p>
        </div>
      </Link>
    </article>
  );
}

/** `/blog` (D-162, D-166): every study guide, newest first, with category filter pills. */
export function BlogIndex() {
  const { t } = useT();
  const index = useBlogIndex();
  const [category, setCategory] = useState<"all" | BlogCategory>("all");
  usePageMeta({ title: t("blogTitle"), description: t("blogLead") });
  const posts = index.data?.posts ?? [];
  const visible = category === "all" ? posts : posts.filter((p) => p.category === category);
  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("navBlog") }]} />
          <p className="page-head__eyebrow">{t("blogEyebrow")}</p>
          <h1 className="page-head__title">{t("blogTitle")}</h1>
          <p className="page-head__lead">{t("blogLead")}</p>
        </div>
      </div>
      <div className="container page-body">
        {index.error ? (
          <ErrorState onRetry={() => void index.refetch()} />
        ) : !index.data ? (
          <div className="blog-loading">
            <Skeleton lines={8} />
          </div>
        ) : posts.length === 0 ? (
          <p className="muted">{t("blogEmpty")}</p>
        ) : (
          <>
            <div className="blog-filters" role="tablist" aria-label={t("blogTitle")}>
              <button
                type="button"
                role="tab"
                aria-selected={category === "all"}
                className={`blog-filter${category === "all" ? " is-active" : ""}`}
                onClick={() => setCategory("all")}
              >
                {t("blogFilterAll")} ({posts.length})
              </button>
              {CATEGORIES.map((cat) => {
                const n = posts.filter((p) => p.category === cat).length;
                if (n === 0) return null;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    className={`blog-filter${category === cat ? " is-active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat} ({n})
                  </button>
                );
              })}
            </div>
            <div className="blog-grid">
              {visible.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

/** `/blog/:slug` (D-162): one study guide, its quicklinks into Neponix, sources and more guides. */
export function BlogArticle() {
  const { slug = "" } = useParams();
  const { t } = useT();
  const post = useQuery({
    queryKey: ["blog", slug],
    queryFn: ({ signal }) => api.blogPost(slug, signal),
    staleTime: 10 * 60_000,
    retry: (count, error) => !(error instanceof HttpError && error.status === 404) && count < 2,
  });
  const index = useBlogIndex();
  const data = post.data;
  usePageMeta({ title: data?.title ?? null, description: data?.description ?? null });

  if (post.error instanceof HttpError && post.error.status === 404) return <NotFound />;
  if (post.error)
    return (
      <div className="container">
        <ErrorState onRetry={() => void post.refetch()} />
      </div>
    );
  // While the post loads it holds a screen's height, so the footer never jumps down when it arrives.
  if (!data)
    return (
      <div className="container page-head blog-loading">
        <Skeleton lines={10} />
      </div>
    );

  const more = (index.data?.posts ?? []).filter((p) => p.slug !== data.slug).slice(0, 3);
  return (
    <article className="blog-post">
      <div className="container blog-post__container">
        <Breadcrumbs
          items={[
            { label: t("navHome"), to: "/" },
            { label: t("navBlog"), to: "/blog" },
            { label: data.title },
          ]}
        />
        <header className={`blog-cover blog-cover--hero blog-cover--${TONE[data.category]}`}>
          <p className="blog-cover__kicker">{data.kicker}</p>
          <h1 className="blog-cover__title">{data.title}</h1>
          <p className="blog-cover__lead">{data.description}</p>
          <p className="blog-cover__byline">
            {t("blogByline", { reviewer: data.reviewedBy })} ·{" "}
            <time dateTime={data.publishedAt}>{dayLabel(data.publishedAt)}</time>
            {data.updatedAt !== data.publishedAt ? (
              <>
                {" · "}
                {t("blogUpdated")} <time dateTime={data.updatedAt}>{dayLabel(data.updatedAt)}</time>
              </>
            ) : null}
            {" · "}
            {t("blogMinutes", { n: data.readingMinutes })}
          </p>
        </header>

        <div className="blog-post__body">
          <BlocksView locale="en" blocks={data.body} />
        </div>

        {data.links.length > 0 ? (
          <section className="blog-post__section" aria-labelledby="blog-links-title">
            <h2 id="blog-links-title" className="h3">
              {t("blogContinue")}
            </h2>
            <div className="blog-links">
              {data.links.map((link) => (
                <Link key={link.href} to={link.href} className="tile tile--outline blog-links__tile">
                  <span className="tile__title tile__title--sm">{link.title}</span>
                  <span className="tile__text">{link.text}</span>
                  <ArrowRight size={18} aria-hidden className="blog-links__go" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {data.sources.length > 0 ? (
          <section className="blog-post__section" aria-labelledby="blog-sources-title">
            <h2 id="blog-sources-title" className="h3">
              {t("blogSources")}
            </h2>
            <ul className="blog-sources">
              {data.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer nofollow">
                    {source.title}
                    <ExternalLink size={14} aria-label={t("blogOpensNewTab")} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      {more.length > 0 ? (
        <section className="blog-post__more" aria-labelledby="blog-more-title">
          <div className="container">
            <h2 id="blog-more-title" className="h2">
              {t("blogMore")}
            </h2>
            <div className="blog-grid">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} headingLevel={3} />
              ))}
            </div>
            <p className="section-more">
              <Link to="/blog" className="text-link">
                {t("blogAll")} →
              </Link>
            </p>
          </div>
        </section>
      ) : null}
    </article>
  );
}
