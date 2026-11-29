import type { CatalogProgram, Outline, OutlineNode } from "@elearning/contracts";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { Link } from "react-router";
import { SearchBox } from "../components/Shell.js";
import { api } from "../lib/api.js";
import { useAllOutlines } from "../lib/data.js";
import { otherTitleOf, type StringKey, titleOf, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { useDocumentTitle, useJsonLd } from "../lib/title.js";

/** Real screens of the app (scripts/showcase.mjs), never mock-ups (D-070). */
const FEATURES: {
  image: string;
  eyebrow: StringKey;
  title: StringKey;
  points: StringKey[];
  alt: StringKey;
}[] = [
  {
    image: "lesson",
    eyebrow: "homeLearnEyebrow",
    title: "homeLearnTitle",
    points: ["homeLearnB1", "homeLearnB2", "homeLearnB3"],
    alt: "showcaseLessonAlt",
  },
  {
    image: "practice",
    eyebrow: "homePracticeEyebrow",
    title: "homePracticeTitle",
    points: ["homePracticeB1", "homePracticeB2", "homePracticeB3"],
    alt: "showcasePracticeAlt",
  },
  {
    image: "home",
    eyebrow: "homeReviseEyebrow",
    title: "homeReviseTitle",
    points: ["homeReviseB1", "homeReviseB2", "homeReviseB3"],
    alt: "showcaseHomeAlt",
  },
];

const PRINCIPLES: [StringKey, StringKey][] = [
  ["homeFreeTitle", "homeFreeText"],
  ["homeLangTitle", "homeLangText"],
  ["homeDataTitle", "homeDataText"],
  ["homeOfflineTitle", "homeOfflineText"],
];

const FAQ: [StringKey, StringKey][] = [
  ["faq1q", "faq1a"],
  ["faqAccountQ", "faqAccountA"],
  ["faqClassesQ", "faqClassesA"],
  ["faq4q", "faq4a"],
  ["faq2q", "faq2a"],
  ["faq3q", "faq3a"],
];

/**
 * Home for visitors (D-067, D-071): an editorial page built only from real things — the live
 * catalog, real screenshots, real counts and real answers. No invented art or numbers.
 */
export function Landing() {
  const { t, locale } = useT();
  useDocumentTitle(null);
  useJsonLd("site", {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: "Neponix",
        url: `${window.location.origin}/`,
        logo: `${window.location.origin}/icons/icon-512.png`,
        description: t("footerTagline"),
        areaServed: { "@type": "Country", name: "Nepal" },
      },
      {
        "@type": "WebSite",
        name: "Neponix",
        url: `${window.location.origin}/`,
        inLanguage: ["ne", "en"],
        potentialAction: {
          "@type": "SearchAction",
          target: `${window.location.origin}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  });
  const { entries } = useAllOutlines();
  const classNames = entries.map(({ program }) => (locale === "ne" ? program.nameNe : program.nameEn));

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">{t("homeEyebrow")}</p>
            <h1 className="hero__title">
              {t("landingTitleA")} <span className="hero__accent">{t("landingTitleB")}</span>
            </h1>
            <p className="hero__lede">{t("landingSub")}</p>
            <SearchBox className="hero__search" />
            <div className="hero__actions">
              <Link to="/welcome" className="button button--primary button--lg">
                {t("landingStart")} <ArrowRight size={18} aria-hidden />
              </Link>
              <Link to="/subjects" className="link-arrow">
                {t("landingBrowse")} <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            {classNames.length > 0 ? (
              <p className="hero__meta">
                {[...classNames, locale === "ne" ? "नेपाली र English" : "English & नेपाली"].join(" · ")}
              </p>
            ) : null}
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="device device--back">
              <img
                src={`/showcase/lesson-${locale}.webp`}
                width={640}
                height={1385}
                alt=""
                decoding="async"
              />
            </div>
            <div className="device device--front">
              <img
                src={`/showcase/practice-${locale}.webp`}
                width={640}
                height={1385}
                alt=""
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <ClassDirectory entries={entries} />

      <section className="band" aria-label={t("landingHowTitle")}>
        <div className="band__inner features">
          {FEATURES.map(({ image, eyebrow, title, points, alt }, i) => (
            <article key={image} className={`feature-row${i % 2 === 1 ? " feature-row--flip" : ""}`}>
              <div className="feature-row__copy">
                <p className="eyebrow">
                  <span className="feature-row__num">{String(i + 1).padStart(2, "0")}</span> {t(eyebrow)}
                </p>
                <h2 className="display-2">{t(title)}</h2>
                <ul className="tick-list">
                  {points.map((point) => (
                    <li key={point}>
                      <Check size={18} aria-hidden strokeWidth={2.5} />
                      {t(point)}
                    </li>
                  ))}
                </ul>
              </div>
              <figure className="feature-row__media">
                <div className="device">
                  <img
                    src={`/showcase/${image}-${locale}.webp`}
                    width={640}
                    height={1385}
                    alt={t(alt)}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
            </article>
          ))}
        </div>
      </section>

      <ExamBand />

      <section className="band" aria-labelledby="principles-title">
        <div className="band__inner">
          <h2 id="principles-title" className="display-2">
            {t("landingNepalTitle")}
          </h2>
          <dl className="principles">
            {PRINCIPLES.map(([title, text]) => (
              <div key={title} className="principles__item">
                <dt>{t(title)}</dt>
                <dd>{t(text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band band--muted" aria-labelledby="faq-title">
        <div className="band__inner faq-block">
          <h2 id="faq-title" className="display-2">
            {t("homeFaqTitle")}
          </h2>
          <div className="faq-list">
            {FAQ.map(([q, a]) => (
              <details key={q} className="faq-list__item">
                <summary>
                  <span>{t(q)}</span>
                  <ChevronDown size={20} aria-hidden className="faq-list__chevron" />
                </summary>
                <p>{t(a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band closing" aria-labelledby="closing-title">
        <div className="band__inner closing__inner">
          <h2 id="closing-title" className="display-2">
            {t("landingCtaTitle")}
          </h2>
          <p className="closing__text">{t("landingCtaText")}</p>
          <Link to="/welcome" className="button button--primary button--lg">
            {t("landingStart")} <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}

function subjectStats(subject: OutlineNode) {
  const topics = topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic)).length;
  return { chapters: subject.children.length, topics };
}

/** Classes as accessible tabs (WAI-ARIA tabs pattern), each listing its subjects as plain rows. */
function ClassDirectory({
  entries,
}: {
  entries: { program: CatalogProgram; outline: Outline | undefined }[];
}) {
  const { t, locale } = useT();
  const base = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (entries.length === 0) return null;
  const index = Math.min(active, entries.length - 1);
  const current = entries[index];
  if (!current) return null;
  const name = (p: CatalogProgram) => (locale === "ne" ? p.nameNe : p.nameEn);
  const onKey = (e: KeyboardEvent) => {
    const last = entries.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = moves[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <section className="band" aria-labelledby={`${base}-title`}>
      <div className="band__inner">
        <h2 id={`${base}-title`} className="display-2">
          {t("landingClassesTitle")}
        </h2>
        <p className="band__lede">{t("homeClassesSub")}</p>
        <div
          className="directory-tabs"
          role="tablist"
          aria-label={t("classPicker")}
          onKeyDown={onKey}
          tabIndex={-1}
        >
          {entries.map(({ program }, i) => (
            <button
              key={program.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={i === index}
              aria-controls={`${base}-panel`}
              tabIndex={i === index ? 0 : -1}
              className="directory-tabs__tab"
              onClick={() => setActive(i)}
            >
              {name(program)}
            </button>
          ))}
        </div>
        <div
          id={`${base}-panel`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${index}`}
          className="directory"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: WAI-ARIA tabs: the panel takes focus after the tabs.
          tabIndex={0}
        >
          {current.outline ? (
            <ul className="directory__list">
              {current.outline.subjects.map((subject) => {
                const { chapters, topics } = subjectStats(subject);
                return (
                  <li key={subject.id}>
                    <Link to={`/subjects/${subject.id}`} className="directory__row">
                      <span className="directory__text">
                        <span className="directory__name">{titleOf(subject, locale)}</span>
                        <span className="directory__other" lang={locale === "ne" ? "en" : "ne"}>
                          {otherTitleOf(subject, locale)}
                        </span>
                      </span>
                      <span className="directory__meta">
                        {topics > 0 ? t("homeSubjectMeta", { chapters, topics }) : t("comingSoon")}
                      </span>
                      <ArrowRight size={18} aria-hidden className="directory__go" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div aria-busy="true">
              <div className="skeleton skeleton--row" />
              <div className="skeleton skeleton--row" />
            </div>
          )}
          <Link
            to={`/classes/${encodeURIComponent(current.program.code)}`}
            className="link-arrow directory__all"
          >
            {t("homeAllSubjectsIn", { class: name(current.program) })} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Mock exams, with the real number of papers available. */
function ExamBand() {
  const { t } = useT();
  const mocks = useQuery({
    queryKey: ["mocks"],
    queryFn: ({ signal }) => api.mocks(undefined, signal),
    staleTime: 5 * 60_000,
    retry: false,
  });
  const count = mocks.data?.length ?? 0;
  return (
    <section className="band band--ink" aria-labelledby="exam-title">
      <div className="band__inner exam-band">
        <div className="exam-band__copy">
          <p className="eyebrow eyebrow--on-ink">{t("homeExamEyebrow")}</p>
          <h2 id="exam-title" className="display-2">
            {t("homeExamTitle")}
          </h2>
          <p className="exam-band__text">{t("homeExamText")}</p>
        </div>
        <div className="exam-band__aside">
          {count > 0 ? <p className="exam-band__count">{t("homeExamCount", { n: count })}</p> : null}
          <Link to="/exams" className="button button--lg exam-band__button">
            {t("homeExamCta")} <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
