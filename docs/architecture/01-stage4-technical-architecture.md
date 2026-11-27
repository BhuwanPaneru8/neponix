# Stage 4: Technical Architecture and Data Model

**Status:** v1.0, Accepted (delegated, D-022)
**Date:** 2026-11-25
**Builds on:** [ADR-0001 technology stack](../decisions/ADR-0001-technology-stack.md), [product architecture](../product/02-stage3-product-architecture.md), [PRD](../product/01-stage2-prd.md)

---

## 1. System overview

```
 ┌──────────────────────────┐   ┌──────────────────────────┐
 │ Student app (React/Vite) │   │ Studio (React/Vite)      │
 │ PWA  +  Android/Capacitor│   │ internal web app         │
 │ IndexedDB: packs, queue  │   │                          │
 └────────────┬─────────────┘   └────────────┬─────────────┘
              │ HTTPS JSON (OpenAPI)         │
              ▼                              ▼
 ┌──────────────────────────────────────────────────────────┐
 │ API: Fastify modular monolith (apps/api)                 │
 │ identity · academics · content · assessment · learning   │
 │ access · sync · ops        (+ classes, payments later)   │
 └───────┬───────────────────────┬──────────────────┬───────┘
         ▼                       ▼                  ▼
   PostgreSQL 16+          Object storage + CDN   Bunny Stream (video)
   (managed, PITR)         (images, packs)        SMS gateway (OTP)
```

**Repository layout:**

```
apps/api        Fastify server: src/modules/<module>/{routes,service,repo,schema}.ts
apps/student    Student app (web/PWA; Capacitor Android added in M5)
apps/studio     Studio app
packages/contracts   Zod schemas + types shared by API and clients (the API contract)
docs/           Planning, architecture, decisions
```

**Module rules (enforced in code review and, later, lint import rules):**

- A module's tables are read and written only by that module's `repo`.
- Other modules call its `service` interface.
- Routes are thin: they validate with Zod contracts, call a service, and shape the response.

## 2. Data model (core, MVP)

Notes:

- All primary keys are UUIDs. Client-created records (responses, sessions) use client-generated **UUIDv7**, so retries are idempotent.
- Every table has `created_at` and `updated_at` (UTC, `timestamptz`).
- Soft deletion is used only where history matters (content). Personal data is deleted for real when an account is deleted.

```mermaid
erDiagram
  USER ||--o| PROFILE : has
  USER ||--o{ CONSENT : gives
  USER ||--o{ STAFF_ROLE : holds
  USER ||--o{ ENTITLEMENT : granted

  PROGRAM ||--o{ CURRICULUM : versions
  CURRICULUM ||--o{ NODE : contains
  NODE ||--o{ NODE : parent_of
  PROGRAM ||--o{ EXAM : assessed_by
  EXAM ||--o{ EXAM_SPEC_ROW : defines

  ITEM ||--o{ ITEM_VERSION : versions
  ITEM_VERSION ||--o{ REVIEW : reviewed_in
  NODE ||--o{ PLACEMENT : shows
  ITEM ||--o{ PLACEMENT : placed_in
  ITEM ||--o{ CONTENT_REPORT : reported_in

  EXAM ||--o{ MOCK_PAPER : has
  MOCK_PAPER ||--o{ MOCK_PAPER_ITEM : contains
  ITEM ||--o{ MOCK_PAPER_ITEM : used_in

  USER ||--o{ ATTEMPT_SESSION : starts
  ATTEMPT_SESSION ||--o{ RESPONSE : records
  ITEM_VERSION ||--o{ RESPONSE : answered
  USER ||--o{ LESSON_PROGRESS : tracks
  USER ||--o{ TOPIC_MASTERY : derives
  NODE ||--o{ TOPIC_MASTERY : for
```

### 2.1 Tables by module

**Naming:** in SQL, tables are plural snake_case (`users`, `item_versions`, `exam_spec_rows`). The names below are the conceptual entities.

**identity**

| Table                                                       | Key columns                                                                                         | Notes                                                               |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `user` (+ Better Auth `session`, `account`, `verification`) | id, is_anonymous, phone, email, name, status                                                        | Guests are anonymous users that get linked to phone or Google later |
| `profile`                                                   | user_id, preferred_locale (`ne`/`en`), grade, school_name?, district_code?, birth_year?             | Optional fields stay optional                                       |
| `consent`                                                   | user_id, kind (terms/privacy/parental), version, granted_by (self/guardian), granted_at, revoked_at | Append-only                                                         |
| `staff_role`                                                | user_id, role (author/reviewer/academic_admin/support/owner)                                        | Additive roles                                                      |

**academics**

| Table           | Key columns                                                                                         | Notes                                                              |
| --------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `program`       | id, code (`see-grade-10`), name_ne, name_en                                                         |                                                                    |
| `curriculum`    | id, program_id, version_label (`CDC-2078`), status (draft/active/retired)                           | Curriculum changes create a new version                            |
| `node`          | id, curriculum_id, parent_id, kind (subject/unit/chapter/topic), code, title_ne, title_en, position | One flexible tree; `kind` lets other programs use different depths |
| `exam`          | id, program_id, body (`NEB`, `PROVINCE-3`, …), name, valid_from, valid_to                           | **Separate from curriculum** (D-007)                               |
| `exam_spec_row` | id, exam_id, subject_node_id, area_node_id?, item_type, item_count, marks_each                      | The specification grid                                             |

**content**

| Table            | Key columns                                                                                                                                                                                                                                                                 | Notes                                                        |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `item`           | id, kind (lesson/question/note), item_type (for questions: mcq/numeric/short_exact/written_vsaq/written_saq/written_laq), owner_id, published_version_id?, status_summary                                                                                                   | Stable identity of a reusable item                           |
| `item_version`   | id, item_id, version_no, state (draft/in_review/changes_requested/approved/published/archived), body jsonb `{ ne?: Blocks, en?: Blocks }`, answer jsonb (key, tolerance, marking scheme steps), meta jsonb (difficulty, marks, past-paper ref, tags), author_id, created_at | **Immutable once submitted.** Edits create a new version.    |
| `review`         | id, item_version_id, reviewer_id, decision (approve/changes_requested), checklist jsonb, comment                                                                                                                                                                            | Database check that the reviewer is not the version's author |
| `placement`      | node_id, item_id, position, role (lesson/practice/example)                                                                                                                                                                                                                  | Reuse without copying (C-05)                                 |
| `media_asset`    | id, provider (`bunny`), provider_ref, kind, status, duration, renditions jsonb                                                                                                                                                                                              |                                                              |
| `content_report` | id, item_id, item_version_id, reporter_user_id?, reason, note, status, resolved_by, resolved_at                                                                                                                                                                             |                                                              |

**assessment**

| Table             | Key columns                                                                                                                                                           | Notes                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `mock_paper`      | id, exam_id, subject_node_id, title, duration_min, total_marks, state                                                                                                 | Validated against `exam_spec_row`           |
| `mock_paper_item` | mock_paper_id, item_id, section, position                                                                                                                             |                                             |
| `attempt_session` | id (client UUIDv7), user_id, kind (practice/revision/mock/lesson_check), scope_node_id?, mock_paper_id?, started_at, submitted_at?, score_auto, score_self, max_score |                                             |
| `response`        | id (client UUIDv7), session_id, item_version_id, answer jsonb, score, max_score, marking (auto/self), answered_at                                                     | Unique on id, so a repeated sync is a no-op |

**learning**

| Table             | Key columns                                                                                 | Notes                                              |
| ----------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `lesson_progress` | user_id, item_id, position_sec?, completed_at?                                              | Last write wins, using the client timestamp        |
| `topic_mastery`   | user_id, node_id, score (0–1, recent-weighted), attempts, last_practiced_at, next_review_at | Derived from responses by the service; rebuildable |

**access and ops**

| Table         | Key columns                                                                                                         | Notes                                                                                |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `entitlement` | id, user_id? / org_id?, scope (program/subject node), source (free/purchase/licence/sponsor), valid_from, valid_to? | All MVP content is covered by a default "free" scope rule; no row is needed per user |
| `audit_log`   | id, actor_user_id, action, target_type, target_id, metadata jsonb, ip_hash, at                                      | Append-only                                                                          |

## 3. Content blocks (D-031)

A content body is an ordered array of typed blocks, validated by a Zod schema in `packages/contracts`:

```jsonc
[
  { "type": "heading", "text": "बल र गति" },
  { "type": "paragraph", "inlines": [ { "t": "text", "v": "न्युटनको दोस्रो नियम: " }, { "t": "math", "v": "F = ma" } ] },
  { "type": "math", "latex": "a = \\frac{v-u}{t}" },
  { "type": "image", "assetId": "…", "alt": "…" },
  { "type": "workedStep", "n": 1, "blocks": [ … ] },
  { "type": "callout", "variant": "commonMistake", "blocks": [ … ] }
]
```

One renderer (a shared package, added in M2) renders blocks for the student app, the Studio preview and offline packs. HTML is never stored.

## 4. API conventions

- **Base path:** `/v1`. Resource-oriented REST, JSON bodies.
- **Contracts:** request and response schemas live in `packages/contracts` (Zod). The API validates both ways and serves the generated **OpenAPI** document at `/v1/openapi.json`.
- **Errors:** RFC 9457 problem details `{ type, title, status, detail, code }` with stable `code` strings.
- **Pagination:** cursor-based (`?cursor=…&limit=…`).
- **Idempotency:** the client supplies IDs for created records (sessions, responses, reports). Other mutating endpoints accept an `Idempotency-Key` header.
- **Caching:** published content and packs use ETags plus long `Cache-Control` with versioned URLs.
- **Time:** ISO 8601 UTC everywhere in the API.
- **Two route groups:** `/v1/…` for students and `/v1/studio/…` for staff, which requires a staff role and is audited.

## 5. Offline and sync (D-027)

1. **Content packs.** For each chapter, a JSON pack (published versions of its lessons, notes and questions, plus asset URLs) is built when content is published and stored on the CDN as `packs/<chapterId>/<hash>.json`. A manifest endpoint lists the current hash per chapter. The client downloads changed packs only.
2. **Local store.** The client keeps packs, attempt sessions, responses and lesson progress in IndexedDB.
3. **Upload.** Pending records upload in batches to `POST /v1/sync`. The server inserts them with `ON CONFLICT DO NOTHING` on the client UUIDs and returns accepted IDs, then the client marks them synced.
4. **Server-derived state.** After a sync, the server recomputes topic mastery for the affected topics. The client fetches `GET /v1/me/learning-state` to refresh Home.
5. **Content versions.** Responses reference `item_version_id`, so an answer remains interpretable even after the item is updated.

## 6. Security architecture

- **Auth:** Better Auth sessions (httpOnly, Secure, SameSite=Lax cookies on the web; secure storage in Android). OTP requests are rate-limited per phone number and IP.
- **Authorisation:** a central `requireRole()` / `requireUser()` guard, deny by default. Staff routes are audited automatically.
- **Database constraints** for core rules: unique `(item_id, version_no)`; a reviewer cannot be the author (checked through a trigger or the service layer plus tests); foreign keys everywhere.
- **Data protection:** TLS; managed-database encryption at rest; no personal data in logs (log redaction list); IPs are hashed in the audit log.
- **Minors:** parental consent recorded in `consent`; minimal profile data; account deletion removes personal data and keeps anonymised learning statistics.
- **Supply chain:** lockfile committed, `npm audit` and secret scanning in CI, minimal dependencies.
- **Headers:** Helmet defaults, strict CORS allow-list, CSP on the front ends.

## 7. Environments and delivery

|          | Local                                         | Staging                 | Production                                                  |
| -------- | --------------------------------------------- | ----------------------- | ----------------------------------------------------------- |
| Database | Local PostgreSQL (Docker Compose or Homebrew) | Managed PostgreSQL      | Managed PostgreSQL, point-in-time recovery, daily snapshots |
| Data     | Seed script (synthetic)                       | Synthetic               | Real                                                        |
| Deploy   | `npm run dev`                                 | Auto on merge to `main` | Promote a staging build                                     |

**CI on every pull request:** install → lint → typecheck → unit and integration tests (with a PostgreSQL service) → build.
Performance budgets and end-to-end tests are added from M2.

**Observability:** structured JSON logs (Fastify/pino), error tracking (SaaS, chosen in ADR-0002), uptime checks, and a playback-failure metric reported by the client.

## 8. Performance plan (PRD §7)

- **Student app bundle:** initial JS ≤ **150 KB gzipped**; routes lazy-loaded; KaTeX and its fonts loaded only on screens that need them; a subset Devanagari font.
- **API:** p95 ≤ 200 ms for reads, served from indexed queries. Packs are served from the CDN, not the API.
- **Images:** responsive WebP/AVIF; video defaults to the 240p/360p renditions.
- **Measurement:** budgets enforced in CI (bundle size), plus manual and automated runs on the reference device profile before each release.
