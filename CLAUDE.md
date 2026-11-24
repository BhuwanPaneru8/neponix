# CLAUDE.md

Guidance for Claude Code working in this repository.

## Project

A Nepal-focused e-learning platform: curriculum-aligned lessons, verified practice, progress tracking. It is free at its core, Android-first, and built for low-end phones and weak connections. Launch segment (provisional): practice-first SEE (Grade 10) preparation for community-school and Nepali-medium students.

The founder is technical and acts as tech lead. Claude Code is the main engineering team. Optimise for correctness, simplicity and long-term maintainability over speed.

## Current phase

**Planning (Stage 1 of 7). There is no application code yet.**
- Do not scaffold apps, choose frameworks, or add dependencies until the Stage 4 stack decision is recorded in the decision log.
- Stages run in order: 1 vision/research → 2 product → 3 product architecture → 4 tech/data → 5 UX/UI → 6 operations → 7 roadmap/standards.

## Sources of truth

- **Decisions:** `docs/decisions/decision-log.md`. It is the only place decisions live. Read it before proposing anything significant. Never change an Accepted decision without stating why, and record the change there.
- **Strategy and research:** `docs/strategy/`.
- **Engineering rules:** `docs/engineering/standards.md`. Follow it for every code change once code exists.
- `docs/strategy/03-stage1-plan-review-upgrades.md` is **Parked**: the founder chose not to adopt it for now. Don't treat it as a decision.

## Working rules

- **Push back.** Challenge assumptions and recommend against features that don't clearly improve learning, accessibility, operations or sustainability. The founder values sound judgement over agreement.
- **Prefer the smallest complete solution.** Buy commodity components (video, payments gateways, support, accounting); build only the core: content model, assessment, progress, entitlements, studio.
- **Label facts.** In docs, separate verified facts (with sources) from assumptions. Never invent statistics about Nepal.
- **Commits** use Conventional Commits (`feat(scope): …`). Commit or push only when asked.
- **Sensitive areas** (auth, permissions, entitlements, payments, personal and minors' data, destructive migrations) need tests, a security review, and a note that senior human review is required.
- **Never commit secrets.** `.env*` files are ignored.

## Document conventions

- Stage docs: `docs/<area>/NN-stageX-topic.md`. Each starts with status, date, and the docs it builds on.
- New areas (`product/`, `architecture/`, `design/`, `operations/`) are created when their stage starts.
- ADRs: `docs/decisions/ADR-NNNN-title.md` from `docs/templates/adr-template.md`.
