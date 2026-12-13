import "../lib/strings/load-pages.js";
import { CONTACT_EMAIL } from "@elearning/contracts/site";
import {
  Check,
  Cloud,
  Cookie,
  Copy,
  Flag,
  KeyRound,
  Lightbulb,
  LogIn,
  Mail,
  School,
  Server,
  Smartphone,
  UserRound,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Breadcrumbs } from "../components/ui.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { useDocumentTitle, usePageMeta } from "../lib/title.js";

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
 * Privacy in plain language (S-06, D-049, D-057, D-066, D-160). It describes only what the platform
 * actually does, each statement checked against the code and deployment; the full legal notice follows a lawyer's review before public launch (SR-6).
 */
export function Privacy() {
  const { t } = useT();
  useDocumentTitle(t("privacyTitle"));
  const sections: { icon: typeof Cloud; title: StringKey; text: StringKey }[] = [
    { icon: Smartphone, title: "privacyDeviceTitle", text: "privacyDeviceText" },
    { icon: Cloud, title: "privacyAccountTitle", text: "privacyAccountText" },
    { icon: LogIn, title: "privacyGoogleTitle", text: "privacyGoogleText" },
    { icon: KeyRound, title: "privacyControlTitle", text: "privacyControlText" },
    { icon: Users, title: "privacyTeachersTitle", text: "privacyTeachersText" },
    { icon: Server, title: "privacyServicesTitle", text: "privacyServicesText" },
    { icon: Cookie, title: "privacyCookiesTitle", text: "privacyCookiesText" },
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
      <section className="info-item">
        <span className="info-item__icon" aria-hidden>
          <Mail size={20} />
        </span>
        <div>
          <h2 className="info-item__title">{t("privacyContactTitle")}</h2>
          <p className="info-item__text">
            {t("privacyContactText")} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </section>
      <p className="muted">{t("privacyUpdated")}</p>
    </article>
  );
}

/** Contact (D-140): one email address, what people write about, and how to get a quick answer. */
export function Contact() {
  const { t } = useT();
  usePageMeta({ title: t("contactTitle"), description: t("contactMeta") });
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard (old browser or not allowed): the address is on screen to copy by hand.
    }
  };
  const topics: { icon: typeof Mail; title: StringKey; text: StringKey }[] = [
    { icon: Flag, title: "contactMistakeTitle", text: "contactMistakeText" },
    { icon: School, title: "contactSchoolsTitle", text: "contactSchoolsText" },
    { icon: Lightbulb, title: "contactIdeasTitle", text: "contactIdeasText" },
    { icon: UserRound, title: "contactAccountTitle", text: "contactAccountText" },
  ];
  return (
    <article className="page prose-page">
      <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("contactTitle") }]} />
      <h1 className="page-title">{t("contactTitle")}</h1>
      <p className="prose-page__lead">{t("contactLead")}</p>

      <section className="contact-card" aria-labelledby="contact-email">
        <span className="contact-card__icon" aria-hidden>
          <Mail size={22} />
        </span>
        <div className="contact-card__body">
          <h2 id="contact-email" className="contact-card__label">
            {t("contactEmailLabel")}
          </h2>
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-card__email">
            {/* On narrow screens the address may wrap, but only after the "@". */}
            {CONTACT_EMAIL.split("@")[0]}@<wbr />
            {CONTACT_EMAIL.split("@")[1]}
          </a>
        </div>
        <div className="contact-card__actions">
          <a href={`mailto:${CONTACT_EMAIL}`} className="button button--primary">
            <Mail size={18} aria-hidden /> {t("contactWrite")}
          </a>
          <button type="button" className="button" onClick={() => void copy()}>
            {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            <span aria-live="polite">{copied ? t("contactCopied") : t("contactCopy")}</span>
          </button>
        </div>
      </section>

      <h2 className="prose-page__h2">{t("contactTopics")}</h2>
      <div className="info-list">
        {topics.map(({ icon: Icon, title, text }) => (
          <section key={title} className="info-item">
            <span className="info-item__icon" aria-hidden>
              <Icon size={20} />
            </span>
            <div>
              <h3 className="info-item__title">{t(title)}</h3>
              <p className="info-item__text">{t(text)}</p>
            </div>
          </section>
        ))}
      </div>
      <p className="notice">{t("contactTip")}</p>
    </article>
  );
}
