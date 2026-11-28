# Neponix

**Nepal's accessible, trusted digital learning platform.**

A trusted, curriculum-aligned study platform that gives every student in Nepal clear explanations, the right practice, honest feedback, and a plan for what to study next. It is free at its core and built to work on low-end phones and weak connections.

> **Status:** development. M0–M4 are done: Studio (content core), student learning, practice, progress, revision and mocks. Next: the first staging deploy on Oracle Cloud, a public website and SEO, and real content. See the [roadmap](docs/engineering/roadmap.md) and the [charter](docs/product/00-neponix-charter.md).

## Quick start

Requirements: Node.js 24+ (see `.nvmrc`) and PostgreSQL 16+ (local, or `npm run db:up` with Docker).

```bash
npm install
cp .env.example apps/api/.env      # then adjust DATABASE_URL
npm run check                      # lint, typecheck, test, build
npm run dev:api                    # http://localhost:4010/v1/health
npm run dev:student                # http://localhost:5183
npm run dev:studio                 # http://localhost:5184
npm run seed:dev -w apps/api       # local only: role-based dev accounts (public fixture passwords; refuses non-local databases)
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

## Licence

- **Code:** [GNU AGPL-3.0](LICENSE). You may use, study, change and share it. If you run a modified version as a service, you must publish your changes under the same licence.
- **Not covered:** the **Neponix name and logo** are reserved and may not be used for other products. Learning content (lessons, questions, explanations) lives in the platform's database, not in this repository, and is not licensed here.

## Security

Please report vulnerabilities privately; see [SECURITY.md](SECURITY.md). Never open a public issue for a security problem.
