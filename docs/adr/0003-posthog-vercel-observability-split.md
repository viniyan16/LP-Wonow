---
number: 0003
title: PostHog + Vercel Observability split
status: accepted
date: 2026-04-12
deciders: cpto, head-eng
related_planning: .planning/REQUIREMENTS.md#PLAT-07
---

# ADR 0003 — PostHog + Vercel Observability split

## Context

Wonow needs product analytics, error tracking, session replay, and infrastructure-level logs/metrics. Stacking multiple vendors (Datadog + Mixpanel + Sentry + Vercel) at seed stage creates integration cost and observability sprawl without a clear payoff.

## Decision

Two-transport split:

- **PostHog** → product analytics + error tracking + session replay + feature flags
- **Vercel Observability** → infrastructure (function invocations, cron history, platform-level logs)

Audit trail lives in Supabase (`public.audit_log`), separate from both — LGPD retention must be under our direct control.

## Consequences

- **Positive**
  - One product-tier vendor instead of three (PostHog, Mixpanel, Sentry overlap heavily)
  - Vercel Observability is free with Pro plan — no marginal cost
  - Feature flags via PostHog align with ADR 0004
- **Negative**
  - Less polished error-stack-trace UX than Sentry for very complex server errors
  - Session replay ties us to PostHog's pricing as usage scales
- **Neutral**
  - Makerkit supports custom monitoring providers (`docs/monitoring/overview.mdoc`), so provider swap is possible later without rewiring the app

## Alternatives considered

- **Datadog** — rejected: cost + feature overlap with PostHog/Vercel
- **Sentry + Mixpanel** — rejected: two vendors for overlapping concerns
- **PostHog only** — rejected: infra-level signal (cron history, function timing) belongs to the platform vendor (Vercel)

## References

- `.planning/REQUIREMENTS.md#PLAT-07`
- `docs/engineering/logging-observability.md`
- Makerkit `docs/monitoring/*`
