# ADR-0001: Technology stack

- **Status:** Accepted (delegated, D-022)
- **Date:** 2026-11-25
- **Decision log IDs:** D-023 – D-031
- **Deciders:** Claude (delegated technical lead), founder may override

## Context

The forces that decide the stack:

- **Clients:** Android-first, on low-end phones and slow, intermittent networks. Offline study is required. The app must stay at or under ~20 MB.
- **Content:** heavy on **maths and science notation mixed with Devanagari**.
- **Two front ends:** a student app (web and Android) and an internal Studio (web).
- **Team:** the founder plus Claude Code as the main engineering team. The stack must be mainstream, strongly typed, and well represented in Claude's training, so that generated code is reliable.
- **Architecture:** a modular monolith with one PostgreSQL database (D-004). Commodity parts are bought.

## Options considered

### Student client

| Option                                             | Pros                                                                                                                                                                                                                | Cons                                                                                                                                   |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **A. React web app → PWA + Android via Capacitor** | One codebase for web and Android. Maths and Devanagari rendering is native to the web (KaTeX). Small app (WebView shell). Native filesystem for offline video through Capacitor plugins. Same skills as the Studio. | WebView performance must be watched on low-end devices. Mitigated with a small bundle, no heavy animation, and budgets enforced in CI. |
| B. React Native (Expo)                             | Native UI performance                                                                                                                                                                                               | Maths rendering needs a WebView anyway. A second UI codebase apart from the web. Larger app.                                           |
| C. Flutter                                         | Good performance, one codebase                                                                                                                                                                                      | Maths and Devanagari rendering is weaker. Dart is a separate language from the backend and Studio. Larger app.                         |
| D. Native Kotlin                                   | Best performance                                                                                                                                                                                                    | A separate codebase per platform. No web. Most expensive.                                                                              |

### Backend

| Option                                 | Pros                                                                                                                 | Cons                                                                               |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **TypeScript on Node.js with Fastify** | One language end to end. Shared validation schemas between client and server. Fast and lightweight. Very well known. | Module boundaries must be enforced by structure and lint rules, not the framework. |
| NestJS                                 | Built-in module system                                                                                               | Heavy decorators and dependency injection; more framework than we need             |
| Python (Django) or Go                  | Mature                                                                                                               | A second language, and no shared types with the front end                          |

### Data access

| Option                           | Pros                                                                                              | Cons                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| **Drizzle ORM + SQL migrations** | SQL-first, full PostgreSQL features (constraints, jsonb, partial indexes), lightweight, type-safe | Younger than Prisma                                       |
| Prisma                           | Popular                                                                                           | Heavier runtime; awkward for advanced PostgreSQL features |

## Decision

| ID    | Area             | Choice                                                                                                                                                                                                                                                                                |
| ----- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-023 | Student client   | **One React + TypeScript web app** (Vite), delivered as an installable **PWA** and as an **Android app via Capacitor**, which adds native filesystem access for offline downloads. iOS is not targeted.                                                                               |
| D-024 | Backend          | **TypeScript, Node.js (current LTS line or newer), Fastify**, as a modular monolith. REST/JSON API with an **OpenAPI spec generated from Zod schemas**, which are shared with the clients in `packages/contracts`.                                                                    |
| D-025 | Database         | **PostgreSQL 16+**, accessed through **Drizzle ORM**. Versioned SQL migrations are kept in the repository.                                                                                                                                                                            |
| D-026 | Authentication   | **Better Auth** (self-hosted library on our own PostgreSQL). **Anonymous guest accounts** link later to **phone OTP** (through a Nepali SMS gateway) or **Google** sign-in. Sessions use httpOnly cookies on the web and secure token storage in Android.                             |
| D-027 | Offline and sync | Content is shipped as **versioned per-chapter content packs**. Activity (responses, progress) is recorded on the device with **client-generated UUIDs** and uploaded in **idempotent batches**. The server is the source of truth. The client store is **IndexedDB (Dexie)**.         |
| D-028 | Media            | **Bunny Stream** (HLS, adaptive, low-res renditions) behind a `media` adapter interface. A latency test from Nepali networks is required before production; Cloudflare Stream is the fallback. Images are served from object storage plus a CDN.                                      |
| D-029 | Tooling          | **npm workspaces** monorepo; **TypeScript strict**; **Biome** for lint and format; **Vitest** for unit and integration tests; **Playwright** for end-to-end tests (from milestone M2); **GitHub Actions** CI.                                                                         |
| D-030 | Hosting          | **Containerised (Docker)** API and static front ends; region close to Nepal (Mumbai or Singapore); **managed PostgreSQL** with point-in-time recovery. The provider is chosen in ADR-0002 before the first staging deploy, because the code doesn't depend on that choice.            |
| D-031 | Content format   | Content bodies are stored as **structured JSON blocks** (paragraph, heading, math, image, video, list, callout, worked-example step, …), **not raw HTML**. They are rendered by one shared renderer used by both the student app and the Studio preview. **KaTeX** renders the maths. |

## Why

- **The content decides the client.** Maths mixed with Devanagari is easiest and most correct on the web, and every native option would still need a WebView for it. Capacitor gives Android distribution (Play Store trust, file storage for offline video) without a second UI codebase.
- **One language and shared contracts** remove a whole class of client–server mismatches, and keep a small, AI-assisted team fast.
- **Structured content blocks** make content portable (web, Android, offline packs, future print/PDF), safe (no stored HTML injection) and reviewable (diffs per block).
- **A self-hosted auth library** keeps user data in our database, supports guest-first linking natively, and avoids paying per-user vendor fees.
- **Every choice is mainstream and replaceable at its boundary:** the media adapter, the SMS adapter, the container hosting.

## Consequences

- WebView performance budgets must be enforced in CI from the first student screen.
- Each module's boundaries are enforced by the folder layout and lint import rules.
- Content authoring needs a block editor in the Studio (milestone M1).
- Payments, when added, plug into `access` (entitlements) through a `payments` module (D-005).

## Revisit when

- Low-end device tests show WebView performance can't meet the PRD §7 budgets after optimisation.
- More than ~100k weekly practising learners, or a second engineering team (revisit the monolith boundaries).
- iOS becomes a meaningful share of target students.
