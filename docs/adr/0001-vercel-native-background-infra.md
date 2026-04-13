---
number: 0001
title: Vercel-native background infrastructure
status: accepted
date: 2026-04-12
deciders: cpto, head-eng
related_planning: .planning/PROJECT.md#key-decisions
---

# ADR 0001 — Vercel-native background infrastructure

## Context

Wonow needs scheduled jobs (contract expiry, LGPD retention cleanup, re-checks), fan-out queues (alerts, PDFs, batch ZIPs), long-running batches (compliance scans against multiple providers, scrapers), and Human-In-The-Loop workflows (compliance review queue with 48h auto-escalation).

At seed stage with a 2-person engineering team, operational surface must be minimized. Options at the time of decision (2026-04-12): Vercel-native (Cron + Queues + Fluid Compute), Temporal Cloud + ECS workers, Inngest, BullMQ + Render workers.

## Decision

Adopt Vercel-native: Cron for schedules, Queues for fan-out, Fluid Compute for the 14-min per-function limit on batches. Inngest is the **planned migration target** when concrete triggers fire.

Migration triggers (observed, not speculative):

- HITL concurrent review count sustained > 100
- Batch scans regularly hitting the 14-min function limit
- Retry semantics turn into multi-step workflows with conditional branches

## Consequences

- **Positive**
  - Single-vendor deploy: zero extra infra surface
  - ~R$ 1.2–2.0k/mo savings vs ECS + Temporal Cloud + BullMQ stack
  - Faster onboarding for the 2-person team
- **Negative**
  - 14-min function limit forces careful batch chunking
  - HITL state lives in Supabase, not a workflow engine — durable state machine is our responsibility
  - Future migration to Inngest is a real engineering cost (bounded by our own abstraction)
- **Neutral**
  - Inngest is chosen over Temporal for eventual migration: TS-native DX, smaller-team fit, `step.waitForEvent` HITL ergonomics, lower cost at current scale. Temporal remains fallback for enterprise SLA / multi-language workers.

## Alternatives considered

- **Temporal Cloud + ECS workers** — rejected: operational overhead (cluster, IAM, CI/CD) too high for 2-person team at seed
- **BullMQ + Render workers** — rejected: vendor sprawl (Render + Upstash + Vercel); no workflow engine
- **Inngest from day 1** — rejected: Vercel-native is simpler until scale triggers hit; adopt only when the cost is justified
- **Supabase pg_cron + Edge Functions** — rejected: Edge Functions can't match Fluid Compute's batch ceiling, and pg_cron observability is thin

## References

- `.planning/PROJECT.md > Key Decisions` (eng review 2026-04-12)
- `docs/engineering/background-jobs-patterns.md`
- `.planning/REQUIREMENTS.md#COMP-WF-01`, `#COMP-WF-06`, `#CNTR-SLIM-02`
