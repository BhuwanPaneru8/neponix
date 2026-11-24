# Decision Log

This file is the **single source of truth** for every significant product, technical, business and operational decision.

## How it works

- **One row per decision.** IDs are permanent and never reused. A changed decision keeps its ID: the change is recorded in the row, and the reason is written down.
- **Status values:**
  - **Proposed:** recommended, not yet confirmed by the founder.
  - **Provisional:** working assumption, pending evidence.
  - **Accepted:** approved; later work builds on it.
  - **Superseded:** replaced; points to its replacement.
  - **Parked:** deliberately not adopted for now.
- **When a decision needs a full write-up,** for example a technology choice or a data-model rule, create an ADR in this folder (`ADR-NNNN-short-title.md`) from [the template](../templates/adr-template.md) and link it from the row.
- **Earlier decisions cannot be changed silently.** Any change to an Accepted decision must state why.

## Decisions

| ID | Decision | Status | Source |
|---|---|---|---|
| D-001 | Launch with a single academic segment: **SEE (Grade 10), practice-first, for community-school and Nepali-medium students** (narrowed after desk research) | Provisional, pending interviews | [01 §9](../strategy/01-stage1-strategic-foundation.md), [02 §8](../strategy/02-stage1-research-findings.md) |
| D-002 | Free core for students; revenue from schools, premium exam prep and sponsorship; no ads | Provisional | 01 §5 |
| D-003 | Validate the content format with a no-code pilot before building the platform | Proposed | 01 §9 |
| D-004 | Modular monolith + PostgreSQL; buy video hosting, auth primitives and payments | Proposed (finalised in Stage 4) | 01 §4, §8 |
| D-005 | Entitlements decoupled from payments | Proposed | 01 §8 |
| D-006 | Android-first, low-end-first, offline-capable; assume shared family phones | Proposed (mobile tech choice in Stage 4) | 01 §8, 02 §5 |
| D-007 | Model `Exam` (exam body/format) separately from `Curriculum`, to absorb a possible move to provincial SEE | Proposed | 02 §3 |
| D-008 | Direct-to-student, single-subject content pilot (Jan–Mar 2027) → MVP build (Apr–Sep 2027) → launch for the SEE 2084 season; quality decides the date. *Revised from a school-partner pilot after the founder's answers.* | Proposed | 01 §11.4 |
| D-009 | Deprioritise entrance prep and bridge courses (small market, regulatory risk, strong incumbent); Grade 12 re-take students are the first expansion candidate | Proposed | 02 §1, §3 |
| D-010 | "World-class" means one segment done exceptionally well: quality is fixed, scope is flexible | Accepted | 01 §11.1 |
| D-011 | The founder is technical and acts as tech lead, building with Claude Code as the engineering team (plus senior engineers as needed). First hire is the **SEE academic lead**, then a designer (contract). Human senior review is required for security, payments and minors' data. | Accepted | 01 §11.1 |
| D-012 | Audit existing content (rights, syllabus fit, quality, format) before reuse | Proposed | 01 §11.2 |
| D-013 | Private limited company with the mission in its charter; sponsored licences instead of grants; non-profit arm only if a grant requires it | Proposed, pending legal advice | 01 §11.3 |
| D-014 | Repository foundations: docs-first structure, one decision log, engineering standards, Conventional Commits, trunk-based workflow with PR review. Application code is scaffolded only after the Stage 4 stack decision. | Accepted | [engineering standards](../engineering/standards.md) |

**Parked:** the proposals in [03-stage1-plan-review-upgrades.md](../strategy/03-stage1-plan-review-upgrades.md) are not adopted. They become decisions here only if they are explicitly approved.
