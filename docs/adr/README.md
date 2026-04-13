---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/PROJECT.md#key-decisions
---

# Architecture Decision Records (ADRs)

## When to create an ADR

Create an ADR when **any** of these is true:

1. The decision contradicts an existing canonical pattern in `docs/engineering/architecture-patterns.md`
2. The decision introduces or removes an external library, service, or vendor
3. The decision has > 1 week reversal cost if later disproved

If a decision is small, local, and reversible, a commit body note is sufficient.

## How to create an ADR

1. Copy `_template.md` to `NNNN-<slug>.md` (sequential numbering; next number = highest existing + 1)
2. Fill the template
3. Set `status: proposed`
4. Open a PR labeled `adr`
5. After merge: update `status: accepted`
6. If superseded later: update `status: superseded by NNNN` and link the successor

## Sequential index

| # | Title | Status |
|---|-------|--------|
| 0001 | Vercel-native background infrastructure | accepted |
| 0002 | Supabase region `sa-east-1` | accepted |
| 0003 | PostHog + Vercel Observability split | accepted |
| 0004 | Feature flag hybrid (PostHog + Supabase cache) | accepted |
| 0005 | DataProvider interface for external data | accepted |
| 0006 | BigDataCorp no silent fallback to `PASSED` | accepted |

## References

- Canonical decisions log: `.planning/PROJECT.md > Key Decisions`
- Template: `docs/adr/_template.md`
- System design structure: `docs/standards/system-design-template.md`
