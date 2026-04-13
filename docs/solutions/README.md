---
owner: shared
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/research/PITFALLS.md
---

# Solutions Knowledge Base

## Purpose

Capture P1/P2 bug fixes that took > 2 hours to diagnose. Before debugging a new bug, grep `docs/solutions/` to check whether it has been seen and solved.

## When to contribute

Mandatory entry when **all** are true:

- Bug is P1 or P2 severity
- Diagnosis took > 2 hours from first "why is this happening" to root cause
- Fix is non-obvious (not "typo in Z" or "missing import")

Optional entry for noteworthy P3 fixes if reusable.

## Categories

| Category | Scope |
|----------|-------|
| `build-errors` | Turborepo, tsc, pnpm, webpack, oxlint, oxfmt |
| `test-failures` | Vitest, Playwright, MSW, Supabase local, pgTap flakes |
| `runtime-errors` | Next.js runtime, Server Action failures, Vercel function errors |
| `performance-issues` | Slow queries, bundle bloat, render-loop regressions |
| `database-issues` | RLS, migrations, Drizzle, pgvector |
| `security-issues` | RLS holes, PII leaks, secret exposure |
| `integration-issues` | BigDataCorp, CEIS/CNEP, Receita, TST, OFAC, Resend, Stripe, PostHog |
| `configuration-issues` | env vars, feature flags, Vercel config, Supabase project settings |

## File naming

`<category>-<kebab-slug>.md`

Examples:

- `database-issues-rls-infinite-recursion.md`
- `integration-issues-bigdatacorp-402-quota.md`

## Activation rules

- `/investigate` skill must grep `docs/solutions/` before starting a new bug
- `/gsd-debug` skill must grep `docs/solutions/` before starting a new bug
- Enforcement reminder lives in `docs/engineering/agent-workflow.md`

## Template

See `_template.md`.

## References

- `.planning/research/PITFALLS.md` — strategic and product pitfalls (different scope)
- `docs/engineering/agent-workflow.md` — debug skill integration
