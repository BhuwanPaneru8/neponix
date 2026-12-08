# CLAUDE.md

Guidance for Claude Code working in this repository.

## Project

**Neponix**, a Nepal-focused e-learning platform: curriculum-aligned lessons, verified practice, progress tracking. It is free at its core, Android-first, and built for low-end phones and weak connections. Launch segment: practice-first SEE (Grade 10) preparation for community-school and Nepali-medium students. Pilot subject: Compulsory Maths. MVP subjects: Maths, Science & Technology, English.

The founder is technical and has **delegated product and technical decisions to Claude** (D-022). Record each decision in the decision log with its reasoning; the founder can override. Optimise for correctness, simplicity and long-term maintainability over speed.

## Current phase

**Development. M0–M4 are done and stabilised (2026-11-28); see the roadmap's "Stabilisation" section for what is next (ship-readiness, public website and SEO, real content, Android).**

## Sources of truth (read before significant work)

- **Charter (product name Neponix):** `docs/product/00-neponix-charter.md`. It ranks above the PRD. Classify every feature P0–P3 before building it.

- **Decisions:** `docs/decisions/decision-log.md`, plus ADRs in the same folder. It is the only place decisions live. Never change an Accepted decision without stating why, and record the change there.
- **Requirements:** `docs/product/01-stage2-prd.md` (requirement IDs such as P-03 are referenced in code, PRs and tests).
- **Product architecture:** `docs/product/02-stage3-product-architecture.md` (modules, roles, journeys, screens).
- **Technical architecture and data model:** `docs/architecture/01-stage4-technical-architecture.md`.
- **Engineering rules:** `docs/engineering/standards.md`. Follow it for every change.
- `docs/strategy/03-stage1-plan-review-upgrades.md` is **Parked**. Don't treat it as a decision.

## Stack (ADR-0001)

npm workspaces · TypeScript strict · Fastify API (`apps/api`) · Drizzle + PostgreSQL · Zod contracts shared in `packages/contracts` · block renderer in `packages/renderer` · design tokens and content styles in `packages/design` (D-040) · React + Vite + React Router + TanStack Query (`apps/student`, `apps/studio`) · Vitest · Biome · GitHub Actions.

## Commands

```bash
npm install                 # install all workspaces
npm run check               # lint + typecheck + test + build (run before every commit)
npm run e2e                 # end-to-end + accessibility tests (needs TEST_DATABASE_URL; first: npx playwright install chromium)
npm run dev:api             # API on :4010 (needs apps/api/.env, see .env.example)
npm run dev:student         # student app on :5183 (proxies /v1 to the API)
npm run dev:studio          # Studio on :5184
npm run db:up               # Postgres via Docker Compose (or use a local Postgres)
npm run db:generate         # create a migration from schema changes
npm run db:migrate          # apply migrations
npm run staff:create -w apps/api -- --email you@example.com --name "Name" --role owner   # create a staff account
npm run seed:dev -w apps/api   # local only: admin/author/reviewer accounts (passwords in src/scripts/seed-dev.ts)
npm run seed:demo -w apps/api  # local only: a published bilingual SEE maths Sets chapter for the student app
npm run documents:plan -w apps/api -- "<folder>" --out plan.csv   # bulk PDFs, step 1: propose places (docs/content/importing-documents.md)
npm run documents:import -w apps/api -- plan.csv --root "<folder>" --as <staff email> [--apply] [--submit]   # step 2: drafts
```

`packages/contracts` and `packages/renderer` are built to `dist/`. The root scripts build them first. Rebuild after changing them (`npm run build:packages`).

## Code rules

- **Module boundaries** (`apps/api/src/modules/<module>/`): a module's tables are touched only by its own repo. Other modules call its service. Routes stay thin and validate with contracts.
- **API contracts** live in `packages/contracts` as Zod schemas. Errors use RFC 9457 problem details with stable `code` strings.
- **Content** is structured JSON blocks, never raw HTML (D-031). Responses reference `item_version_id`. Client-created records use client UUIDv7s for idempotent sync (D-027).
- **Money** is stored as integer paisa. **Times** are UTC `timestamptz`. Bikram Sambat dates are for display only.
- **Imports:** in the API and contracts packages, relative imports use `.js` extensions (NodeNext).
- **Student app strings** are English only (D-130). Put a string in `apps/student/src/lib/strings/en.ts` only if the first download shows it (header, menus, Home, class and subject lists); every other screen's strings go in `en-pages.ts`, and each such screen imports `../lib/strings/load-pages.js` (D-139; `lib/strings.test.ts` enforces both). The first download must stay under 150 KB (`npm run check` fails above it).
- **Tests** come with every change. A bug fix starts with a failing test.
- **Sensitive areas** (auth, permissions, entitlements, payments, personal and minors' data, destructive migrations) need tests, a security review, and an entry in `docs/engineering/security-reviews.md` marking that senior human review is required.
- **Commits:** Conventional Commits (`feat(content): …`). Commit or push only when asked. Never commit secrets (`.env*` is ignored).
- **Push back** on features that don't clearly improve learning, accessibility, operations or sustainability.
