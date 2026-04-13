---
number: 0002
title: Supabase region `sa-east-1`
status: accepted
date: 2026-04-12
deciders: cpto, head-eng
related_planning: .planning/PROJECT.md#key-decisions
---

# ADR 0002 — Supabase region `sa-east-1`

## Context

Wonow's target customers are Brazilian enterprises with LGPD obligations. Schulz is B3-listed and treats data residency as an explicit compliance input. Network latency between São Paulo customers and `us-east-1` round-trips measurably slows compliance batch operations that chain 5–10 provider calls per supplier.

## Decision

Host the production Supabase project in `sa-east-1` (São Paulo).

## Consequences

- **Positive**
  - LGPD defense is simpler when raw data, audit trail, and document storage all reside in Brazil
  - ~8× latency improvement on p50 round-trip from customer → app → DB vs `us-east-1`
  - No cost premium over other regions on Supabase Pro
- **Negative**
  - `sa-east-1` has historically had slightly lower service diversity for adjacent AWS products (irrelevant for current stack)
- **Neutral**
  - Backup and point-in-time recovery behavior identical across regions at Pro tier

## Alternatives considered

- **`us-east-1`** — rejected: LGPD risk profile and ~8× worse latency for Brazilian customers
- **`eu-west-1`** — rejected: no meaningful benefit over `us-east-1` for Brazilian customers; also under GDPR which we do not need to optimize for in current build

## References

- `.planning/PROJECT.md > Key Decisions`
- `docs/engineering/rls-security-patterns.md` (LGPD retention)
- `.planning/REQUIREMENTS.md#PLAT-06`
