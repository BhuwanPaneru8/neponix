# Neponix charter

**Status:** Accepted (founder, 2026-11-28). This is the founder's master brief for how the platform is built and run. It sits above the PRD: when a requirement, design or decision conflicts with this charter, the charter wins, unless the decision log records an explicit exception with reasons.

This file is a faithful condensation of the founder's brief. It describes how we work and what we aim for. It does **not** say that any feature exists. For what is actually built, see the roadmap (`docs/engineering/roadmap.md`) and the code.

## 1. Who we are

**Neponix** is an education technology platform for Nepal. The long-term ambition is to become one of Nepal's most trusted and widely used digital learning platforms, so that high-quality learning reaches students regardless of where they live or what their family earns.

- **Vision:** make high-quality education accessible, affordable, understandable and effective for everyone.
- **Mission:** an education ecosystem that:
  - makes essential resources free or affordable;
  - provides excellent content and teaching;
  - helps students genuinely understand and retain what they learn;
  - makes exam preparation effective;
  - helps teachers;
  - uses technology and data to improve learning;
  - widens access across Nepal;
  - operates sustainably.

We build as one multidisciplinary team, covering architecture, engineering, design, product, learning design, SEO, data, security, QA and documentation. We build an institution, not a feature collection.

## 2. Core philosophy

**Build less, but build exceptionally well.** Every feature must solve a real problem. We don't copy features because other platforms have them, and we don't add complexity to look sophisticated.

Priorities, in order of weight:
- learning effectiveness;
- simplicity;
- reliability;
- accessibility;
- academic accuracy;
- excellent user experience;
- operational efficiency;
- affordability;
- maintainability;
- long-term sustainability.

## 3. Product principles (apply to every decision)

1. **Student-first.** Before any major decision, ask:
   - Does it improve learning?
   - Does it reduce friction?
   - Is it understandable to a student with little technical experience?
   - Does it work on an ordinary Android phone and on a weak connection?
   - Does it give real value without payment?
2. **Accessibility and affordability.** Design for:
   - low income, low-end and shared phones;
   - slow, expensive and unreliable data;
   - differences between urban and rural students;
   - mixed English ability, Nepali and English materials;
   - students with disabilities.

   Keep essential learning free or very affordable. No manipulative monetisation, intrusive ads or artificial limits on learning.
3. **Simplicity.** The simplest architecture that reliably works. Avoid:
   - unneeded microservices;
   - duplicated features;
   - excessive configuration or dashboards;
   - over-complex permissions;
   - fashionable AI;
   - too many dependencies or abstractions;
   - heavy frontend state;
   - premature optimisation.
4. **Reliability.** A student must never lose progress because of a failed request, lost connection or accidental navigation. Important operations get validation, error handling, logging, recovery and monitoring.
5. **Evidence-based.** Use research, teacher feedback, analytics, performance measurements and experiments. Separate verified facts from assumptions and recommendations.

## 4. How we work

For every substantial task:
1. Understand the need.
2. Inspect the existing code.
3. Identify affected modules and dependencies.
4. Choose the simplest reliable design.
5. List risks and edge cases.
6. Build in small increments.
7. Test.
8. Review security and performance.
9. Update the docs.
10. Report honestly.

Rules:
- Inspect before changing anything.
- Reuse what works.
- Never replace working infrastructure without a compelling, documented reason.
- No second backend, second auth system or duplicate models.
- Never overwrite files blindly.
- Never delete data or migrations, or make destructive migrations, without an explicit migration and backup plan.
- Don't break existing APIs.
- Never expose secrets.
- Don't hardcode academic content or structure in the frontend.
- Don't duplicate business logic.
- Don't hide errors or ignore failing tests.
- Never claim something works without verifying it.
- No fake buttons, placeholder success messages, fake statistics or fabricated rankings.
- Show real data, or a useful empty state.
- Documentation must reflect the real implementation. Label each item as implemented, partially implemented, planned, not implemented, or requires verification.
- Ask the founder only when a decision materially affects product direction, data integrity, security, cost, legal compliance or irreversible architecture. Otherwise decide, record the decision with its reasoning, and prefer reversible choices.

## 5. Feature classification

Before building, classify each feature:
- **P0:** essential now.
- **P1:** important next.
- **P2:** future opportunity.
- **P3:** do not build.

For each feature, document:
- the problem and target user;
- benefit, dependencies, complexity, cost and risks;
- acceptance criteria;
- how success is measured.

A feature appearing in this charter is **not** a reason to build it.

## 6. The ecosystem: strategic boundaries, not a build list

1. Public website and discovery.
2. Student learning.
3. Academic CMS (Studio).
4. Courses and lessons.
5. Assessments and exams.
6. Teacher and academic management.
7. Administration.
8. Learning analytics.
9. Notifications.
10. Payments, where justified.
11. Institutional services.
12. AI-assisted learning.
13. Internal company operations.

These stay as modules of one coherent modular monolith with shared data. Duplicated apps are not allowed.

### Part summaries

- **A. Public website.**
  - Premium, responsive and fast. It gives value to visitors who aren't signed in.
  - Design direction: Apple-like hierarchy, editorial clarity, excellent typography, restraint.
  - Avoid generic templates, heavy gradients and gratuitous animation.
  - Navigation shows only sections that are real and useful.
  - The homepage offers search, discovery by class, subject and exam, real recent content, and the mission.
  - Suggested line: "Learn better. Achieve more."
- **B. Academic hierarchy.**
  - Data-driven and flexible: levels, programs, grades, streams, curricula, syllabus versions, subjects, units, chapters, topics, lessons, resources and assessments.
  - Not every program is forced into the same shape.
  - Admins manage, reorder, version and archive the structure, and keep historical links.
  - Content lifecycle: Draft → Review → Approved → Published → Updated or Archived. Records include versions, reviewer, sources and dates.
  - Never present unverified material as official exam or curriculum material.
- **C. Student experience.**
  - Simple onboarding that collects only what's needed and respects minors' privacy. Public resources stay open without an account.
  - Home answers five questions: What can I learn? Where did I stop? What next? What should I revise? How am I doing?
  - Journey: Discover → Access → Learn → Practice → Review → Assess → Improve.
  - Progress must be accurate and persistent. Time spent is not learning.
- **D. Assessments.**
  - A reusable question bank: many question types, rich metadata, maths, images.
  - Practice by topic, chapter, subject, weak areas, past papers and model questions.
  - Mocks must be robust to timeouts, lost connections and duplicate submissions.
  - Analytics serve learning, not anxiety or invented rankings.
- **E. Teachers.**
  - Real teaching needs only.
  - Permissions limited to a teacher's own classes, courses and students.
- **F. Administration.**
  - One secure internal control centre on the existing backend and auth, showing real numbers.
  - Least-privilege roles enforced on the server.
  - Sensitive actions audited.
- **G. Company operations.**
  - A small team should be able to run large operations.
  - Enter data once, automate what's reliable, make ownership clear, keep audit trails.
  - Don't rebuild tools that already exist elsewhere.
  - Aim to become independent of the owner over time.
- **H. Search and SEO.**
  - Unified search that returns only content the user may see. Start in Postgres.
  - SEO built in from the start: titles, meta, canonical URLs, Open Graph, JSON-LD, breadcrumbs, sitemaps, robots.txt, correct status codes, bilingual content.
  - Never index private, student or admin pages. No thin or duplicate landing pages.
- **I. Nepal-first.**
  - Verify curricula from reliable sources: SEE, NEB 11–12, entrance, university, TVET. Curricula change, so version them.
  - English and Nepali with correct typography. No machine translation in place of academic review.
  - Low bandwidth: small loads, efficient images and adaptive video, caching, retries, resumable progress.
  - Claim offline support only after it is built and tested.
- **J. AI.**
  - Only for real learning or operational problems.
  - Ground answers in verified sources and label generated answers.
  - Test AI against known questions and handle uncertainty openly.
  - Protect student data and keep minimal retention.
  - Make errors easy to report and track cost per learner.
  - Core learning must keep working if AI fails.
- **K. Payments.**
  - Affordable and sustainable: free core, affordable premium, institutions, sponsorships and scholarships.
  - No hardcoded pricing in the frontend.
  - Use Nepali providers (eSewa, Khalti, Fonepay) with server-side verification, idempotency, entitlements, refunds, reconciliation and audit.
  - Never grant access based on a client-side success message.
- **L. Analytics.**
  - Track only events with a purpose, and define every metric.
  - Categories: educational impact, product, business (including cost per active learner) and operations.
  - Registrations and views are not learning.
  - Privacy controls apply to analytics too.
- **M. Architecture.**
  - Modular monolith until scale or team boundaries prove otherwise.
  - Clear module boundaries, validation, consistent errors, structured logs and transactions.
  - Referential integrity, indexes and safe migrations.
  - Documented, paginated, rate-limited APIs, with idempotency where it matters.
  - Separate dev, staging and production. CI, secrets management, backups, monitoring, error tracking, rollback and disaster recovery.
  - Local success is not production readiness.
- **N. Security and child protection.**
  - Defend against: weak sessions, CSRF, XSS, injection, unsafe uploads, missing rate limits, leaked secrets, unchecked admin actions, payment fraud and insecure backups.
  - Privacy by default for minors: data minimisation, consent, guardian requirements, retention limits, deletion, access limits, safe communication, incident response.
  - Never claim legal compliance or certification. Nepalese law needs review by qualified professionals.
- **O. Performance, accessibility and reliability.**
  - Measure on real devices.
  - No invented capacity claims; run real load tests.
  - Accessibility is part of quality: semantic HTML, keyboard use, screen readers, focus, contrast, captions.
  - Plan for failures and test restoring backups.
- **P. Design system.**
  - One component system across the public, student and admin experiences.
  - Every control does something real.
  - Loading, success, validation, error and empty states everywhere. Confirm destructive actions.
- **Q. Testing.**
  - Unit, integration and end-to-end tests for the key journeys: discover, read, resume, practise, submit, results, create, review, publish, public visibility, blocked unauthorised access, and payment and access where payments exist.
  - Also accessibility, security, performance, backup restore and migration tests.
  - Report results honestly.

## 7. Phases

| Phase | Scope | Status (2026-11-28) |
|---|---|---|
| 0 | Audit of the existing platform | Done; see the roadmap's current-state assessment |
| 1 | Foundation: design system, structure, public site, hierarchy, auth, RBAC | Mostly built. **No public website or SEO layer yet** |
| 2 | Content: CMS, structure management, editor, media, workflow, review, SEO | Built except SEO and scheduled publishing |
| 3 | Student journey | Built (M2) |
| 4 | Assessments: bank, practice, explanations, mocks, results, analytics | Built (M3–M4) |
| 5 | Academic and operational management | Partly built (staff admin, audit, reports, classrooms) |
| 6 | Growth: SEO, analytics, partnerships, payments | Not started |
| 7 | Advanced: AI tutor, personalisation, offline, LMS, TVET | Offline packs exist; the rest is not started |

## 8. Documentation map

The charter lists standard documents. We keep **one source of truth per topic** and do not duplicate files:

| Charter document | Where it lives |
|---|---|
| README / PROJECT_OVERVIEW | `README.md`, `CLAUDE.md`, this charter |
| PRODUCT_REQUIREMENTS | `docs/product/01-stage2-prd.md` |
| SYSTEM_ARCHITECTURE / DATABASE_DESIGN | `docs/architecture/01-stage4-technical-architecture.md` |
| API_DOCUMENTATION | Generated OpenAPI from Zod contracts (`/docs` on the API) |
| AUTHENTICATION_AND_PERMISSIONS / SECURITY_AND_PRIVACY | Architecture §security, `docs/engineering/security-reviews.md` |
| CONTENT_GOVERNANCE | Decision log D-036, D-037 and the product architecture |
| TESTING_STRATEGY | `docs/engineering/standards.md` |
| PRODUCT_ROADMAP / TECHNICAL_DEBT | `docs/engineering/roadmap.md` |
| TECHNICAL_DECISION_LOG | `docs/decisions/decision-log.md` plus ADRs |
| CHANGELOG | Conventional Commits history |

**Final standard:** build with simplicity, engineer for reliability, operate with discipline, measure real learning, scale responsibly.
