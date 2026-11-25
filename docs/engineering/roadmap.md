# Build Roadmap

**Status:** v1.0, Accepted (delegated, D-022)
**Date:** 2026-11-25
**Builds on:** [PRD](../product/01-stage2-prd.md), [product architecture](../product/02-stage3-product-architecture.md), [technical architecture](../architecture/01-stage4-technical-architecture.md)

The roadmap builds the MVP (all **E** requirements, D-020) in vertical milestones. Each milestone ends with working, tested, deployable software. Durations are estimates [A] for the founder plus Claude Code.

| Milestone                                    | Outcome                                                                                                                                                                                                             | Main requirements                 | Estimate               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ---------------------- |
| **M0 Foundation**                            | Monorepo, API skeleton with health check, both apps booting, shared contracts, database migrations wired up, CI                                                                                                     | Engineering standards             | **Done in this setup** |
| **M1 Academic and content core + Studio v1** | Staff can build the SEE maths tree, author lessons and questions in a block editor with maths, run the review workflow, publish, and bulk import                                                                    | C-01–C-06, C-08, C-11, O-03, O-04 | 3–4 weeks              |
| **M2 Student learning v1 + design system**   | Guest access, onboarding, browse the syllabus, read lessons (shared block renderer, KaTeX, bilingual), video playback. Design tokens and core components. Playwright end-to-end tests and the bundle budget in CI.  | S-01, S-05, L-01–L-06, H-01, H-02 | 3 weeks                |
| **M3 Practice engine**                       | Practice sets, auto-marking, written self-marking against schemes, results, mistakes, retry                                                                                                                         | P-01–P-05                         | 2–3 weeks              |
| **M4 Progress, revision and mocks**          | Topic mastery, weak topics, spaced revision, mock builder (spec-grid validation) and timed mocks, Home "what next", progress screen                                                                                 | P-06–P-08, C-07, G-01, G-02       | 3 weeks                |
| **M5 Offline + Android**                     | Content packs, IndexedDB store, sync endpoint, Capacitor Android app with offline video downloads, Downloads screen                                                                                                 | L-07, L-08                        | 3 weeks                |
| **M6 Accounts, ops and hardening**           | Phone OTP and Google sign-in with guest merge, parental consent, account switching, admin user lookup, metrics view, error-report queue, security review, performance on the reference device, staging → production | S-02–S-04, S-06, O-01, O-02, C-10 | 3 weeks                |
| **Beta**                                     | Public beta with Compulsory Maths fully published; Science and English content filling in                                                                                                                           | –                                 | –                      |

**Order rationale:**

- **M1 comes first** because content production is the critical path: the academic team needs the Studio as early as possible.
- **Practice (M3) comes before offline (M5)** because offline only matters once there is something worth downloading.
- **Accounts (M6) come late** because guest-first (D-018) means students can use everything before sign-in exists.

**Running in parallel, outside the software:**

- the Jan–Mar 2027 maths pilot (minimal code, D-008);
- hiring the academic lead (D-011);
- the content audit (D-012);
- a lawyer for privacy, contributor IP and past papers.

If M1–M3 are ready by February 2027, the pilot may use the real platform instead of forms. That is a bonus, not a dependency.

**Before the first staging deploy (M2):** ADR-0002, choosing the hosting provider, error tracking and the SMS gateway.
