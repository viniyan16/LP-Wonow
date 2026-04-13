---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: quarterly
linked_planning: .planning/AGENTS.md#system-design-structure
---

# System Design Template (ADR / RFC)

## Purpose

Canonical structure for any substantial design doc in Wonow: ADRs, RFCs, architecture addenda, new bounded context proposals. Ensures every major design decision covers the same nine axes and produces comparable artifacts over time.

## When to use

- Writing an ADR in `docs/adr/` (follow template + this structure in `## Context` and onward)
- Writing an RFC for a new module or cross-cutting concern
- Designing a new bounded context
- Proposing a significant refactor that changes module boundaries

If the decision is small, local, and reversible (< 1 week to undo), a commit body note is sufficient — skip this template.

## Template

Copy the nine sections below into your document and fill each:

```markdown
## 1. Requirements & Constraints
- Functional requirements (what the system must do)
- Non-functional requirements (latency, throughput, availability, cost, security, LGPD)
- Scale assumptions (tenants, users, QPS, data volume, growth horizon)
- Out of scope (explicit exclusions)

## 2. High-Level Design
- ASCII architecture diagram
- Boundaries (bounded contexts, services, shared kernel)
- Feature boundaries (what lives where and why)

## 3. API Design
- Endpoints or Server Action signatures
- Request/response schemas (Zod)
- Error model (typed errors, HTTP codes)
- Auth model (`authActionClient`, `enhanceRouteHandler`, service role)

## 4. Data Model & Schema
- Tables (Postgres DDL)
- Indexes and their rationale
- Relations and cardinalities
- Lifecycle (`retention_class`, `audit_log` entries)
- RLS policies (link pgTap test path)

## 5. Detailed Design
- Algorithms
- State machines (ASCII)
- Data flow (ASCII)
- Failure modes + handling

## 6. Back-of-Envelope Estimation
- QPS estimate
- Storage growth
- Latency budget per operation
- Cost per tenant (at projected volume)

## 7. Observability
- Metrics (PostHog events + Vercel Observability)
- Structured logs (`docs/engineering/logging-observability.md`)
- Alerts (routing + severity)
- Dashboards

## 8. Trade-offs & Alternatives
- Decision matrix
- Pros/cons per alternative
- Recommendation + rationale

## 9. Scaling & Bottlenecks
- Hotspots
- Degradation strategy
- Caching points (Upstash TTLs per source)
```

## Mandatory diagrams

Every substantial design doc includes:

- **High-level architecture** (ASCII)
- **State machine** for any new entity or workflow
- **Data flow** for the key operation(s)

## ASCII vs external tooling

Prefer ASCII. Rationale: survives version control cleanly, diffable, no external dependency. Use external tooling (Excalidraw, Miro) only for discussion artifacts not checked in.

## References

- `.planning/AGENTS.md` — system-design context in planning workflow
- `docs/adr/_template.md` — ADR-specific frontmatter
- `docs/engineering/architecture-patterns.md` — named patterns to reference in design docs
