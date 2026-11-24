# Documentation

The docs are the project's memory. Every planning stage produces a document here, and every significant decision goes into the [decision log](decisions/decision-log.md).

## Layout

| Folder | Contents | Stage |
|---|---|---|
| [strategy/](strategy/) | Vision, research, strategic foundation | 1 |
| `product/` | PRD, users, journeys, information architecture | 2–3 (created when started) |
| `architecture/` | Technical architecture, data model, APIs, security, infrastructure | 4 (created when started) |
| `design/` | Design system, screen inventory, wireframe specs | 5 (created when started) |
| `operations/` | Content workflow, SOPs, metrics definitions, internal tools | 6 (created when started) |
| [engineering/](engineering/) | Engineering standards, workflow, release process | 7, started early |
| [decisions/](decisions/) | Decision log and ADRs | All |
| [templates/](templates/) | ADR and document templates | All |

Folders are created when their stage begins. No empty placeholders.

## Current documents

| Doc | Status |
|---|---|
| [strategy/01 – Strategic foundation](strategy/01-stage1-strategic-foundation.md) | Draft v0.2 |
| [strategy/02 – Desk research findings](strategy/02-stage1-research-findings.md) | v0.1 |
| [strategy/03 – Plan review upgrades](strategy/03-stage1-plan-review-upgrades.md) | **Parked**, not adopted |
| [engineering/standards.md](engineering/standards.md) | v0.1 |
| [decisions/decision-log.md](decisions/decision-log.md) | Living |

## Writing rules

1. **One source of truth.** Never copy a decision into another document; link to the decision log.
2. **Label facts by confidence.** Separate verified facts (with sources), unverified claims, and working assumptions.
3. **Each document starts with:** status, date, and which documents it builds on.
4. **Write only detail that changes a decision or guides implementation.**
5. **Number stage documents in order** (`NN-stageX-topic.md`) within their folder.
