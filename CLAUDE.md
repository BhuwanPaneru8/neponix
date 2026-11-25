# CLAUDE.md

Guidance for Claude Code working in this repository.

## Project

A Nepal-focused e-learning platform: curriculum-aligned lessons, verified practice, progress tracking. It is free at its core, Android-first, and built for low-end phones and weak connections. Launch segment: practice-first SEE (Grade 10) preparation for community-school and Nepali-medium students. Pilot subject: Compulsory Maths. MVP subjects: Maths, Science & Technology, English.

The founder is technical and has **delegated product and technical decisions to Claude** (D-022). Record each decision in the decision log with its reasoning; the founder can override. Optimise for correctness, simplicity and long-term maintainability over speed.

## Current phase

**Development. M0 Foundation is done; next is M1 (academic and content core + Studio v1).** See `docs/engineering/roadmap.md`.

## Sources of truth (read before significant work)

- **Decisions:** `docs/decisions/decision-log.md`, plus ADRs in the same folder. It is the only place decisions live. Never change an Accepted decision without stating why, and record the change there.
- **Requirements:** `docs/product/01-stage2-prd.md` (requirement IDs such as P-03 are referenced in code, PRs and tests).
- **Product architecture:** `docs/product/02-stage3-product-architecture.md` (modules, roles, journeys, screens).
- **Technical architecture and data model:** `docs/architecture/01-stage4-technical-architecture.md`.
- **Engineering rules:** `docs/engineering/standards.md`. Follow it for every change.
- `docs/strategy/03-stage1-plan-review-upgrades.md` is **Parked**. Don't treat it as a decision.

## Stack (ADR-0001)

npm workspaces · TypeScript strict · Fastify API (`apps/api`) · Drizzle + PostgreSQL · Zod contracts shared in `packages/contracts` · React + Vite (`apps/student`, `apps/studio`) · Vitest · Biome · GitHub Actions.

## Commands

```bash
npm install                 # install all workspaces
npm run check               # lint + typecheck + test + build (run before every commit)
npm run dev:api             # API on :4000 (needs apps/api/.env, see .env.example)
npm run dev:student         # student app on :5173 (proxies /v1 to the API)
npm run dev:studio          # Studio on :5174
npm run db:up               # Postgres via Docker Compose (or use a local Postgres)
npm run db:generate         # create a migration from schema changes
npm run db:migrate          # apply migrations
```

`packages/contracts` is built to `dist/`. The root scripts build it first. Rebuild it after changing contracts.

## Code rules

- **Module boundaries** (`apps/api/src/modules/<module>/`): a module's tables are touched only by its own repo. Other modules call its service. Routes stay thin and validate with contracts.
- **API contracts** live in `packages/contracts` as Zod schemas. Errors use RFC 9457 problem details with stable `code` strings.
- **Content** is structured JSON blocks, never raw HTML (D-031). Responses reference `item_version_id`. Client-created records use client UUIDv7s for idempotent sync (D-027).
- **Money** is stored as integer paisa. **Times** are UTC `timestamptz`. Bikram Sambat dates are for display only.
- **Imports:** in the API and contracts packages, relative imports use `.js` extensions (NodeNext).
- **Tests** come with every change. A bug fix starts with a failing test.
- **Sensitive areas** (auth, permissions, entitlements, payments, personal and minors' data, destructive migrations) need tests, a security review, and a note in the PR that senior human review is required.
- **Commits:** Conventional Commits (`feat(content): …`). Commit or push only when asked. Never commit secrets (`.env*` is ignored).
- **Push back** on features that don't clearly improve learning, accessibility, operations or sustainability.
