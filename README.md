# E-Learning Platform (Nepal)

A trusted, curriculum-aligned study platform that gives every student in Nepal clear explanations, the right practice, honest feedback, and a plan for what to study next. It is free at its core and built to work on low-end phones and weak connections.

> **Status:** development. **M0 (foundation) and M1 (content core + Studio) are done; M2 (student learning) is next.** See the [roadmap](docs/engineering/roadmap.md).

## Quick start

Requirements: Node.js 24+ (see `.nvmrc`) and PostgreSQL 16+ (local, or `npm run db:up` with Docker).

```bash
npm install
cp .env.example apps/api/.env      # then adjust DATABASE_URL
npm run check                      # lint, typecheck, test, build
npm run dev:api                    # http://localhost:4010/v1/health
npm run dev:student                # http://localhost:5183
npm run dev:studio                 # http://localhost:5184
npm run seed:dev -w apps/api       # local only: admin, author and reviewer accounts
```

## Repository

```
apps/api             Fastify API (modular monolith)
apps/student         Student app (web/PWA; Android via Capacitor from M5)
apps/studio          Internal content Studio
packages/contracts   Zod schemas and shared logic used by API and apps
packages/renderer    Renders content blocks (maths, images) for Studio and students
packages/design      Design tokens, base styles and content typography
docs/                Strategy, product, architecture, decisions, engineering
```

## Start here

| If you want to… | Read |
|---|---|
| Understand the mission | [Strategic foundation](docs/strategy/01-stage1-strategic-foundation.md) |
| Read the product requirements | [PRD](docs/product/01-stage2-prd.md) |
| See the product architecture | [Product architecture](docs/product/02-stage3-product-architecture.md) |
| See the technical architecture | [Technical architecture](docs/architecture/01-stage4-technical-architecture.md) |
| See what has been decided, and why | [Decision log](docs/decisions/decision-log.md) |
| Learn how we build software | [Engineering standards](docs/engineering/standards.md) |

## Principles

Education first. Students first. Simplicity first. Build less, but build it exceptionally well.
