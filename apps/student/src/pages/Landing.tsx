import type { CatalogProgram } from "@elearning/contracts";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  PencilLine,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router";
import { Mountains, SearchBox } from "../components/Shell.js";
import { useAllOutlines } from "../lib/data.js";
import { otherTitleOf, type StringKey, titleOf, useT } from "../lib/i18n.js";
import { hasLearning, topicsInOrder } from "../lib/outline.js";
import { subjectStyle } from "../lib/subjects.js";
import { useDocumentTitle } from "../lib/title.js";

const FEATURES: { icon: typeof PencilLine; title: StringKey; text: StringKey; tone: string }[] = [
  { icon: BookOpenCheck, title: "landingLearnTitle", text: "landingLearnText", tone: "blue" },
  { icon: PencilLine, title: "landingPracticeTitle", text: "landingPracticeText", tone: "green" },
  { icon: RefreshCw, title: "landingReviseTitle", text: "landingReviseText", tone: "violet" },
  { icon: FileCheck2, title: "landingMockTitle", text: "landingMockText", tone: "amber" },
];

const NEPAL: StringKey[] = [
  "landingNepalFree",
  "landingNepalLang",
  "landingNepalData",
  "landingNepalOffline",
];
const CLASS_TONES = ["blue", "violet", "teal", "amber", "rose", "green"];

/** "see-grade-10" → "10": a display badge only; programs without a number get an icon. */
function gradeOf(program: CatalogProgram): string | null {
  return /(\d{1,2})(?!.*\d)/.exec(program.code)?.[1] ?? null;
}

/**
 * Home for visitors (D-067): what Neponix is, where to start, and a way straight into the
 * lessons without any setup. Everything shown is real: classes and subjects come from the catalog.
 */
export function Landing() {
  const { t } = useT();
  useDocumentTitle(null);
  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="landing-hero__inner">
          <div className="landing-hero__copy">
            <p className="landing-hero__eyebrow">{t("landingEyebrow")}</p>
            <h1 className="landing-hero__title">
              {t("landingTitleA")} <span className="landing-hero__accent">{t("landingTitleB")}</span>
            </h1>
            <p className="landing-hero__sub">{t("landingSub")}</p>
            <SearchBox className="landing-hero__search" />
            <div className="landing-hero__actions">
              <Link to="/welcome" className="button button--primary button--lg">
                {t("landingStart")} <ArrowRight size={18} aria-hidden />
              </Link>
              <Link to="/subjects" className="button button--lg">
                {t("landingBrowse")}
              </Link>
            </div>
            <p className="landing-hero__note">{t("landingNoAccount")}</p>
          </div>
          <ClassPicker />
        </div>
      </section>

      <SubjectsPreview />

      <section className="landing-section" aria-labelledby="how-title">
        <h2 id="how-title" className="landing-section__title">
          {t("landingHowTitle")}
        </h2>
        <ol className="feature-grid">
          {FEATURES.map(({ icon: Icon, title, text, tone }, i) => (
            <li key={title} className={`feature tone--${tone}`}>
              <div className="feature__head">
                <span className="feature__icon" aria-hidden>
                  <Icon size={22} strokeWidth={1.9} />
                </span>
                <span className="feature__step">{t("landingStep", { n: i + 1 })}</span>
              </div>
              <h3 className="feature__title">{t(title)}</h3>
              <p className="feature__text">{t(text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="landing-section" aria-labelledby="nepal-title">
        <div className="landing-nepal">
          <div className="landing-nepal__body">
            <h2 id="nepal-title" className="landing-section__title">
              {t("landingNepalTitle")}
            </h2>
            <ul className="check-list">
              {NEPAL.map((key) => (
                <li key={key}>
                  <span className="check-list__mark" aria-hidden>
                    <Check size={16} strokeWidth={2.5} />
                  </span>
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>
          <Mountains className="landing-nepal__mountains" />
        </div>
      </section>

      <section className="landing-section" aria-labelledby="cta-title">
        <div className="landing-cta">
          <h2 id="cta-title" className="landing-cta__title">
            {t("landingCtaTitle")}
          </h2>
          <p className="landing-cta__text">{t("landingCtaText")}</p>
          <Link to="/welcome" className="button button--lg landing-cta__button">
            {t("landingStart")} <ArrowRight size={18} aria-hidden />
          </Link>
          <Mountains className="landing-cta__mountains" />
        </div>
      </section>
    </div>
  );
}

/** Classes from the live catalog, each opening its subjects. */
function ClassPicker() {
  const { t, locale } = useT();
  const { entries, catalog } = useAllOutlines();
  return (
    <section className="class-picker" aria-labelledby="classes-title">
      <h2 id="classes-title" className="class-picker__title">
        <GraduationCap size={20} aria-hidden /> {t("landingClassesTitle")}
      </h2>
      {catalog.isPending ? (
        <div aria-busy="true">
          <div className="skeleton skeleton--row" />
          <div className="skeleton skeleton--row" />
          <div className="skeleton skeleton--row" />
        </div>
      ) : (
        <ul className="class-picker__list">
          {entries.map(({ program, outline }, i) => {
            const count = outline?.subjects.length;
            const grade = gradeOf(program);
            return (
              <li key={program.id}>
                <Link
                  to={`/subjects?class=${encodeURIComponent(program.code)}`}
                  className={`class-card tone--${CLASS_TONES[i % CLASS_TONES.length]}`}
                >
                  <span className="class-card__badge" aria-hidden>
                    {grade ?? <GraduationCap size={20} />}
                  </span>
                  <span className="class-card__text">
                    <span className="class-card__name">
                      {locale === "ne" ? program.nameNe : program.nameEn}
                    </span>
                    <span className="class-card__meta" lang={locale === "ne" ? "en" : "ne"}>
                      {locale === "ne" ? program.nameEn : program.nameNe}
                      {count !== undefined
                        ? ` · ${t(count === 1 ? "landingSubjectsCount1" : "landingSubjectsCount", { n: count })}`
                        : ""}
                    </span>
                  </span>
                  <ChevronRight size={20} aria-hidden className="class-card__chevron" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/** The first class's subjects, so visitors can start reading in one tap. */
function SubjectsPreview() {
  const { t, locale } = useT();
  const { entries } = useAllOutlines();
  const first = entries[0];
  const subjects = (first?.outline?.subjects ?? []).slice(0, 6);
  if (!first || subjects.length === 0) return null;
  const className = locale === "ne" ? first.program.nameNe : first.program.nameEn;
  return (
    <section className="landing-section" aria-labelledby="subjects-title">
      <div className="landing-section__head">
        <div>
          <h2 id="subjects-title" className="landing-section__title">
            {t("landingSubjectsTitle")}
          </h2>
          <p className="landing-section__sub">{t("landingSubjectsIn", { class: className })}</p>
        </div>
        <Link to={`/subjects?class=${encodeURIComponent(first.program.code)}`} className="section__link">
          {t("seeAll")} <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
      <ul className="subject-tiles">
        {subjects.map((subject) => {
          const { icon: Icon, tone } = subjectStyle(subject.code);
          const topics = topicsInOrder([subject]).filter(({ topic }) => hasLearning(topic)).length;
          return (
            <li key={subject.id}>
              <Link to={`/subjects/${subject.id}`} className={`subject-tile tone--${tone}`}>
                <span className="subject-tile__icon" aria-hidden>
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <span className="subject-tile__name">{titleOf(subject, locale)}</span>
                <span className="subject-tile__other" lang={locale === "ne" ? "en" : "ne"}>
                  {otherTitleOf(subject, locale)}
                </span>
                <span className="subject-tile__meta">
                  {topics > 0 ? t("landingTopicsCount", { n: topics }) : t("comingSoon")}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
