---
owner: head-eng
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/PROJECT.md#key-decisions
---

# Background Jobs Patterns

## Purpose

Canonical patterns for scheduled jobs, queue fan-out, long-running batch, and Human-In-The-Loop workflows on Wonow's Vercel-native infrastructure. Zero Makerkit coverage — Wonow-first concern. See `docs/adr/0001-vercel-native-background-infra.md` for the decision rationale.

## When to read

Before adding a cron, a queue job, a HITL workflow, or any async job that outlives a request.

## Canonical anchors

- ADR: `docs/adr/0001-vercel-native-background-infra.md`
- `.planning/PROJECT.md > Key Decisions` — Vercel-native background infra
- `.planning/REQUIREMENTS.md` — COMP-WF-01 (batch scan), COMP-WF-03 (idempotency), COMP-WF-06 (HITL auto-escalation), CNTR-SLIM-02 (contract expiry cron), PLAT-07 (observability)

## Stack

| Concern | Tool |
|---------|------|
| Scheduled jobs | Vercel Cron |
| Fan-out / fire-and-forget | Vercel Queues |
| Long-running batch (> 60s) | Fluid Compute (14-min function limit) |
| HITL state | Supabase table (`compliance_review_queue`) |
| Deduplication + rate limit | Upstash Redis |
| Migration target | Inngest (triggers: HITL > 100 concurrent OR batch > 14 min sustained) |

## Canonical pattern: HITL State Machine

States:

```
         ┌─────────────┐
         │ PENDING_DATA│
         └──────┬──────┘
                │ provider returns
                ▼
         ┌──────────────┐
         │PENDING_REVIEW│◄──────────── reviewer claims
         └──────┬───────┘
                │
    ┌───────────┼────────────┐
    ▼           ▼            ▼
┌────────┐ ┌────────────┐ ┌──────────┐
│RESOLVED│ │ ESCALATED  │ │ TIMEOUT  │ (48h auto)
└────────┘ └────────────┘ └──────────┘
```

Persistence: `compliance_review_queue(id, tenant_id, state, payload, assignee_user_id, created_at, state_changed_at)`.
Resumption: reviewer action is idempotent (state transitions guarded by current-state check).
Auto-escalation: cron reads rows in `PENDING_REVIEW` with `state_changed_at < now() - 48h` → transitions to `ESCALATED` (COMP-WF-06).

## Idempotency

Every queue job carries an idempotency key (COMP-WF-03). Worker checks Redis `SETNX` before side effects; if key exists → skip. Key TTL ≥ job max retry window.

## Retry

- 3 attempts
- Exponential backoff
- After 3 failures → write to `public.dead_letter_queue` with `tenant_id`, `job_type`, `payload`, `error`, `created_at`

## Migration triggers to Inngest

Observed SLOs that force migration:

- HITL concurrent review count sustained > 100
- Any batch scan regularly hitting the 14-min function limit
- Retry semantics become non-trivial (multi-step workflows with conditional branches)

## Observability

- Cron history: Vercel dashboard
- Queue metrics: Vercel Observability
- Product events: PostHog — `job.started`, `job.completed`, `job.failed`, `job.retried`, `hitl.review.assigned`, `hitl.review.resolved`, `hitl.review.escalated`
- See `docs/engineering/logging-observability.md`

## Anti-patterns

- Non-idempotent job (retry duplicates side effects)
- In-memory state machine (loses state on function restart)
- Swallowing retry exhaustion without DLQ
- HITL state stored in Redis only (loses durability)
- Cron that mutates without writing `audit_log`

## References

- ADR 0001 (Vercel-native decision)
- `docs/engineering/logging-observability.md`
- `docs/engineering/rls-security-patterns.md` (audit_log + retention cron)
- `.planning/REQUIREMENTS.md` COMP-WF-*, CNTR-SLIM-02, PLAT-07
