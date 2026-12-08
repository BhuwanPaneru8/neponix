import "../lib/strings/load-pages.js";
import { Check, Cloud, KeyRound, Smartphone, Users } from "lucide-react";
import { Link } from "react-router";
import { Breadcrumbs } from "../components/ui.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { useDocumentTitle } from "../lib/title.js";

/** About Neponix: the mission and how content is made (charter §1). */
export function About() {
  const { t } = useT();
  useDocumentTitle(t("aboutTitle"));
  const how: StringKey[] = ["aboutHow1", "aboutHow2", "aboutHow3", "aboutHow4"];
  return (
    <article className="page prose-page">
      <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("aboutTitle") }]} />
      <h1 className="page-title">{t("aboutTitle")}</h1>
      <p className="prose-page__lead">{t("aboutLead")}</p>
      <h2 className="prose-page__h2">{t("aboutHowTitle")}</h2>
      <ul className="check-list">
        {how.map((key) => (
          <li key={key}>
            <span className="check-list__mark" aria-hidden>
              <Check size={16} strokeWidth={2.5} />
            </span>
            {t(key)}
          </li>
        ))}
      </ul>
      <p className="prose-page__links">
        <Link to="/subjects" className="button button--primary">
          {t("landingBrowse")}
        </Link>
        <Link to="/privacy" className="button">
          {t("footerPrivacy")}
        </Link>
      </p>
    </article>
  );
}

/**
 * Privacy in plain language (S-06, D-049, D-057, D-066). It describes only what the platform
 * actually does; the full legal notice follows a lawyer's review before public launch (SR-6).
 */
export function Privacy() {
  const { t } = useT();
  useDocumentTitle(t("privacyTitle"));
  const sections: { icon: typeof Cloud; title: StringKey; text: StringKey }[] = [
    { icon: Smartphone, title: "privacyDeviceTitle", text: "privacyDeviceText" },
    { icon: Cloud, title: "privacyAccountTitle", text: "privacyAccountText" },
    { icon: KeyRound, title: "privacyControlTitle", text: "privacyControlText" },
    { icon: Users, title: "privacyTeachersTitle", text: "privacyTeachersText" },
  ];
  return (
    <article className="page prose-page">
      <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("privacyTitle") }]} />
      <h1 className="page-title">{t("privacyTitle")}</h1>
      <p className="prose-page__lead">{t("privacyLead")}</p>
      <div className="info-list">
        {sections.map(({ icon: Icon, title, text }) => (
          <section key={title} className="info-item">
            <span className="info-item__icon" aria-hidden>
              <Icon size={20} />
            </span>
            <div>
              <h2 className="info-item__title">{t(title)}</h2>
              <p className="info-item__text">{t(text)}</p>
            </div>
          </section>
        ))}
      </div>
      <p className="notice notice--success">
        <Check size={18} aria-hidden />
        <span>{t("privacyNoSale")}</span>
      </p>
    </article>
  );
}
