---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/PROJECT.md#key-decisions
---

# Architecture Patterns

## Purpose

Six named architectural patterns referenced across the codebase, root `AGENTS.md`, and ADRs. Each pattern has a one-line summary, a usage rule, a when-NOT-to-use, and a rejected alternative.

## When to read

Before implementing any non-trivial module. Before an ADR. During code review when a pattern's applicability is unclear.

## Canonical anchors

- Makerkit: `docs/data-fetching/server-components.mdoc`, `docs/data-fetching/server-actions.mdoc`, `docs/data-fetching/supabase-clients.mdoc`
- Makerkit: `docs/security/data-validation.mdoc`, `docs/security/row-level-security.mdoc`
- Wonow ADRs: `docs/adr/0001-*`, `docs/adr/0004-*`, `docs/adr/0005-*`, `docs/adr/0006-*`

## Server Component Read

All reads happen in Server Components via `getSupabaseServerClient` from `@kit/supabase/server-client`. RLS enforces tenant isolation via the authenticated session.

- **When to use**: every read path not gated by client interactivity
- **When NOT to use**: reads that depend on client-side state (user filters applied before submit); in that case hydrate the initial data from a Server Component and let the client refine
- **Rejected alternative**: fetching in Client Components with SWR/React Query as the primary pattern — adds round-trips, loses RLS-session clarity, duplicates loading logic
- **Example**: `_TBD — first implementation under WON-xxx_`

## authActionClient Mutation

All mutations go through `authActionClient` from `@kit/next/safe-action` with Zod validation. No direct `fetch` to internal endpoints; no service-role client in app code.

- **When to use**: every write path triggered by a user action
- **When NOT to use**: background jobs / cron (those run as service role with explicit tenant context; see `docs/engineering/rls-security-patterns.md`)
- **Rejected alternative**: raw Route Handlers for internal forms — bypasses typed action chain, complicates error propagation
- **Example**: `_TBD — first implementation under WON-xxx_`

## RLS-first Data Access

Tenant enforcement is the **RLS policy**. Application-layer `if (row.account_id !== ctx.account_id)` checks are defense-in-depth, never primary enforcement.

- **When to use**: always
- **When NOT to use**: never (service-role bypass is permitted only in the allowlisted call sites in `docs/engineering/rls-security-patterns.md`)
- **Rejected alternative**: primary enforcement in the application layer — couples security to every query path, easy to miss one
- **Example**: `_TBD — first implementation under WON-xxx_`

## DataProvider Interface

External data sources (BigDataCorp, CEIS/CNEP, Receita, TST, OFAC) implement `DataProvider<TRequest, TResponse>` with `fetch`, `healthCheck`, `errorMap`, and a typed error registry.

- **When to use**: every external integration that can fail or change schema
- **When NOT to use**: pure internal calls (Supabase, our own API)
- **Rejected alternative**: ad-hoc clients per module — loses swap path, impossible to share cache/circuit breaker, silent-fallback risk
- **Detail**: `docs/engineering/data-provider-patterns.md`
- **ADR**: `docs/adr/0005-dataprovider-interface.md`

## HITL State Machine

Human-In-The-Loop review queue persisted in Supabase (`compliance_review_queue`) with durable state transitions, idempotent reviewer actions, and 48h auto-escalation cron.

- **When to use**: any workflow where an algorithm must defer to human judgment (compliance findings, ambiguous provider data)
- **When NOT to use**: purely synchronous decisions
- **Rejected alternative**: in-memory or Redis-only queue — loses state on restart, cannot power audit trail
- **Detail**: `docs/engineering/background-jobs-patterns.md`

## Feature Flag Hybrid

PostHog is the source of truth for feature flags. `public.feature_flags_cache` in Supabase is synced by a 10-minute Vercel Cron. Runtime reads check cache first; PostHog live fallback only on cache miss or stale-beyond-ttl.

- **When to use**: any flag whose behavior must survive a PostHog outage (rule version overrides, provider enable/disable)
- **When NOT to use**: UI experiments with no resilience requirement — read directly from PostHog
- **Rejected alternative**: PostHog-only (outage surface); Supabase-only (loses PostHog targeting and experiment features); Unleash or LaunchDarkly (additional vendor)
- **ADR**: `docs/adr/0004-feature-flag-hybrid.md`

## References

- Makerkit baseline docs (Canonical anchors)
- `docs/engineering/data-provider-patterns.md`
- `docs/engineering/background-jobs-patterns.md`
- `docs/engineering/rls-security-patterns.md`
- `docs/adr/`
