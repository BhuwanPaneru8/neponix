# Engineering Standards

**Status:** v0.2. Tooling filled in per ADR-0001 (D-029).
**Date:** 2026-11-25
**Applies to:** everyone writing code for this project, human or AI.

These standards exist so that a small team, with Claude Code doing most of the implementation, produces software that is correct, secure, and easy to change for years. They are deliberately short. Add rules only when a real problem shows they are needed.

---

## 1. Principles

1. **Simple beats clever.** Choose the boring, well-known solution unless there is a measured reason not to.
2. **One modular monolith** until a real constraint forces otherwise (D-004). Modules have clear boundaries and talk through explicit interfaces, never through each other's tables.
3. **Correctness first in money, access and data.** Payments, entitlements, progress records and personal data are never "good enough".
4. **Performance is a feature.** Target a low-end Android phone on a slow, unreliable connection (D-006).
5. **Every change is small, tested, reviewed, and reversible.**
6. **Code that isn't needed doesn't get written.** No speculative abstractions, no features "for later".

## 2. Repository and branching

- **One repository**, holding all apps, modules and docs.
- **Trunk-based development.** `main` is always deployable. Work happens on short-lived branches (`feat/…`, `fix/…`, `chore/…`, `docs/…`) that merge within days.
- **Merge into `main` only through a pull request** that passes CI. No direct pushes once CI exists.
- **Squash-merge.** The PR title becomes the commit message.

## 3. Commits: Conventional Commits

```
<type>(<scope>): <summary in imperative, ≤72 chars>

<why this change, if not obvious>
```

| Type                     | Use for                              |
| ------------------------ | ------------------------------------ |
| `feat`                   | New user-facing capability           |
| `fix`                    | Bug fix                              |
| `refactor`               | Code change with no behaviour change |
| `perf`                   | Performance improvement              |
| `test`                   | Tests only                           |
| `docs`                   | Documentation only                   |
| `chore` / `build` / `ci` | Tooling, dependencies, pipelines     |

The scope is the module name (e.g. `content`, `assessment`, `auth`).

## 4. Pull requests

Every PR:

- does **one thing**, ideally under ~400 changed lines (excluding generated files);
- links the decision, ADR or requirement it implements;
- includes tests for the behaviour it adds or changes;
- updates the relevant docs in the same PR;
- passes CI: lint, type check, tests, build.

**Review requirements:**

| Change touches                                                                                                                       | Required review                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Ordinary code                                                                                                                        | Automated checks + founder review (AI review encouraged)            |
| **Auth, permissions, entitlements, payments, personal or minors' data, security config, data migrations that change or delete data** | All of the above **plus review by a senior human engineer** (D-011) |

## 5. Definition of Done

A change is done when:

- [ ] Its behaviour matches the requirement, including error, empty and loading states.
- [ ] Automated tests cover it and pass.
- [ ] It works on the low-end device and network profile, for any student-facing change.
- [ ] It meets accessibility basics: labels, contrast, keyboard and screen-reader paths.
- [ ] Logs and errors are meaningful, with **no personal data in logs**.
- [ ] Docs, and the decision log or ADRs if a decision changed, are updated.
- [ ] It is deployed to staging and checked there.

## 6. Testing

| Level       | What it covers                                                                           | Requirement                                           |
| ----------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Unit        | Domain logic (scoring, entitlements, progress rules)                                     | Required for all domain logic                         |
| Integration | Module + database, external adapters (payments, video) against sandboxes                 | Required for every module boundary and adapter        |
| End-to-end  | Critical journeys: sign up → study a lesson → practise → see progress; purchase → access | A small, stable suite. Runs on every merge to `main`. |
| Payment     | Duplicate callbacks, out-of-order webhooks, timeouts, refunds, reconciliation            | Mandatory before any payment goes live                |
| Performance | Page weight, time to interactive, API latency budgets                                    | Enforced in CI from M2 (initial JS ≤150 KB gzip)                |
| Security    | Dependency scanning, secret scanning, permission tests, pre-launch review                | Continuous, plus a manual review before launch        |

**Rules:**

- **A bug fix starts with a failing test** that reproduces the bug.
- **No flaky tests on `main`:** fix them or delete them.
- **Test data is synthetic.** Never use real student data outside production.

## 7. Code quality

- **Formatter and linter** run automatically, on commit and in CI. Style is not a review topic (Biome: `npm run lint`, `npm run format`). Two lint rules are off for CSS, by design: `noDescendingSpecificity`, because component styles go base → variant → state; and `noImportantStyles` in `packages/design/src/base.css` only, because reduced motion and screen-reader-only text must override everything.
- **Accessibility is tested, not hoped for:** the end-to-end suite runs axe on key screens in light and dark themes and fails on serious or critical issues (D-052). New screens are added to it.
- **Styles use design tokens** from `@elearning/design` (D-040): semantic colour tokens, never raw hex values, in app CSS. New text colour pairs are added to the contrast test in `packages/design/test`.
- **Strict typing everywhere** the language allows.
- **Names are descriptive.** No abbreviations beyond common ones (`id`, `url`).
- **Errors:** fail loudly at the boundary; never swallow exceptions; give users a helpful message, and send details to error tracking.
- **Comments explain _why_,** not _what_.
- **Dependencies:** every new dependency must justify itself (maintenance status, size, licence). Prefer the standard library.

## 8. Data and database

- **PostgreSQL** is the system of record (D-004, finalised in Stage 4).
- **All schema changes are versioned migrations** in the repository, reviewed like code. A migration that drops or rewrites data needs a written rollback or backup plan.
- **Migrations are generated, never hand-written** (D-058): `npm run db:generate`; for triggers or functions use `npx drizzle-kit generate --custom` and fill in the SQL. After any schema change, `db:generate` must report no drift.
- **Module tables:** a module writes only its own tables. Read-only reporting SQL may join other modules' tables (D-062).
- **Constraints in the database:** foreign keys, uniqueness, not-null and check constraints, not only in application code.
- **Money is stored as integer paisa** with a currency code. Never floats.
- **Timestamps are stored in UTC** and displayed in Nepal time (UTC+05:45). Bikram Sambat dates are a display concern, converted at the edge.
- **Personal data is minimised,** listed in a data inventory, and access to it is audited.

## 9. Security baseline

- **Secrets** never go in the repository, in logs, or in client code. Use environment variables or a secrets manager. `.env` files are git-ignored.
- **Least privilege** for people, services and database roles.
- **Authorisation is checked on the server for every request.** Hiding a button is not access control.
- **Validate input at every boundary** and encode output.
- **Payment callbacks are verified server-side** with the provider, and processed idempotently.
- **Encryption:** TLS everywhere; encryption at rest for databases and backups.
- **Audit log** for administrative actions and access to personal data.
- **Dependency and secret scanning** in CI.
- See [SECURITY.md](../../SECURITY.md) for vulnerability reporting.

## 10. Environments and releases

| Environment | Purpose                                         | Data                          |
| ----------- | ----------------------------------------------- | ----------------------------- |
| Local       | Development                                     | Synthetic seed data           |
| Staging     | Production-like verification, payment sandboxes | Synthetic                     |
| Production  | Real users                                      | Real; backed up and monitored |

- **Infrastructure and configuration are defined in code** (Docker images; hosting provider chosen in ADR-0002).
- **Releases deploy automatically from `main`** to staging, then promote to production. Rollback is one action.
- **Use feature flags only for risky or partial features.** Remove them once the feature is fully live.
- **Backups:** automated, encrypted, and **restore-tested regularly**. A backup that has never been restored doesn't count.
- **Monitoring:** uptime, error tracking, latency, and video playback failures, with alerts going to a person.

## 11. Working with Claude Code (AI-assisted development)

Claude Code is the main implementation team (D-011). To keep its output world-class:

1. **Plan before coding.** For any non-trivial change, write or approve a short plan: scope, affected modules, data changes, tests.
2. **Context comes from the repository, not memory.** Requirements, decisions and standards live in `docs/` and `CLAUDE.md`. Keep them current; a stale doc produces wrong code.
3. **Keep tasks small.** One PR-sized task per session or branch.
4. **Tests come with the code.** Claude writes tests alongside every change, and CI is the judge, not the session's own claims.
5. **Review everything.** Run an automated code review on each PR, read the diff yourself, and use a senior human reviewer for the sensitive areas in §4.
6. **Use security review** before merging changes to auth, payments, entitlements or personal data.
7. **No generated code you don't understand** goes into `main`.

## 12. Documentation

- Every module has a short `README`: purpose, public interface, owned tables, key decisions.
- **Architecture decisions** go in ADRs ([template](../templates/adr-template.md)) and are linked from the [decision log](../decisions/decision-log.md).
- APIs are described by a machine-readable spec (OpenAPI generated from Zod contracts, served at `/v1/openapi.json`), and the spec is checked in CI.
