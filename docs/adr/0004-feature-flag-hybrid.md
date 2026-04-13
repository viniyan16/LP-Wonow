---
number: 0004
title: Feature flag hybrid (PostHog + Supabase cache)
status: accepted
date: 2026-04-12
deciders: cpto, head-eng
related_planning: .planning/REQUIREMENTS.md#PLAT-08
---

# ADR 0004 — Feature flag hybrid (PostHog + Supabase cache)

## Context

Some Wonow flags are critical to compliance behavior: `rule_version_override`, `provider_enable_disable`, `hitl_auto_escalation`. A PostHog outage that silently changes flag evaluation would misroute compliance decisions — unacceptable risk.

At the same time, PostHog gives us targeting, experiments, and a clean admin UX we do not want to rebuild.

## Decision

**Source of truth**: PostHog.
**Local resilience**: a `public.feature_flags_cache` table in Supabase, kept in sync by a 10-minute Vercel Cron.

**Read path**: runtime reads cache first; falls back to PostHog live only on cache miss or stale-beyond-ttl. If PostHog is unreachable, cache serves the last-known values until the next successful sync. Critical flags have safe defaults pinned in code for the first request after a cold start.

## Consequences

- **Positive**
  - Survives PostHog outage (bounded by 10-min cache staleness)
  - Keeps PostHog targeting + experiment features for non-critical flags
  - Cache table also enables audit queries (what was the flag state at time T?)
- **Negative**
  - Two surfaces to reason about (cache + live)
  - 10-min lag on flag changes for critical flags — acceptable for current scope
- **Neutral**
  - Cache sync is one of the first real uses of the HITL/job patterns, so hardens that infrastructure

## Alternatives considered

- **PostHog only** — rejected: outage surface on critical compliance flags
- **Supabase only** — rejected: loses PostHog targeting and experiment features; rebuilding admin UX is wasted work
- **Unleash / LaunchDarkly** — rejected: adds a vendor; no proportional benefit over PostHog for current scale

## References

- `.planning/REQUIREMENTS.md#PLAT-08`
- `docs/engineering/architecture-patterns.md#feature-flag-hybrid`
- `docs/engineering/background-jobs-patterns.md` (sync cron)
- ADR 0003
