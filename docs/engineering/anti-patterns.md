---
owner: shared
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/research/PITFALLS.md
---

# Anti-patterns

## Purpose

Catalog of patterns to avoid. Living document — evolves as code is written and hypotheses are confirmed or revoked.

## When to read

During code review, when a PR touches sensitive areas (RLS, providers, audit trail, PII), when uncertain whether an approach is accepted.

## Canonical anchors

- `.agents/skills/vercel-react-best-practices/` — 69 rules for React/Next.js
- `web-design-guidelines` skill — UI heuristics
- Context7 MCP — library-specific docs (Makerkit, Supabase, Drizzle, Next.js, Resend)
- `.planning/research/PITFALLS.md` — strategic/product pitfalls

## Structure

Every entry has: **pattern** / **why wrong** / **correct approach** / **reference** / **status**.

Status values: `hipótese` (unvalidated), `confirmed in PR #N`, `revoked in PR #N`.

---

## 1. React / Next.js

For React/Next.js anti-patterns, consult `.agents/skills/vercel-react-best-practices/` (69 rules across 8 categories). The subset below is the slice most relevant to Wonow modules.

| Rule | Why wrong | Correct approach | status |
|------|-----------|------------------|--------|
| `bundle-barrel-imports` | Imports the whole package; kills tree-shaking | Deep-import: `import { Icon } from '@radix-ui/react-icons/Icon'` | hipótese |
| `rerender-no-inline-components` | New reference every render → child tree remount | Declare component at module scope | hipótese |
| `server-serialization` | Non-serializable prop from Server to Client breaks RSC boundary | Pass primitives / plain objects only | hipótese |
| `client-swr-dedup` | Duplicate cache keys → double fetches | Dedup via shared key; or Server Component | hipótese |
| `async-client-components` | `async` in a `"use client"` file is silently broken | Use Server Component or `useEffect` | hipótese |
| `image-optimization` | Raw `<img>` loses Next.js optimization + layout shift | `next/image` | hipótese |

## 2. Supabase / Drizzle

| Pattern | Why wrong | Correct approach | status |
|---------|-----------|------------------|--------|
| `createClient` inside a Client Component that performs privileged reads | Drops RLS-session clarity; easy to ship a leak | Server Component + `getSupabaseServerClient` | hipótese |
| Drizzle query with service-role client bypassing RLS | Security hole | Use authenticated client; service-role only in allowlisted call sites (`docs/engineering/rls-security-patterns.md`) | hipótese |
| Raw SQL embedded in Server Component | Hard to audit, no RLS check at compile time | Drizzle or Supabase client with explicit RLS policy | hipótese |

## 3. Makerkit

| Pattern | Why wrong | Correct approach | status |
|---------|-----------|------------------|--------|
| Mutation without `authActionClient` | Skips Zod validation + auth chain | `authActionClient` from `@kit/next/safe-action` | hipótese |
| User-facing string hard-coded in JSX | No i18n, PT-BR default breaks | `Trans` from `@kit/ui/trans` | hipótese |
| `@kit/*` barrel import in a Client Component leaking server code | Ships server-only modules to browser | Deep-import the client-safe path | hipótese |

## 4. LGPD / Audit

| Pattern | Why wrong | Correct approach | status |
|---------|-----------|------------------|--------|
| Logging full CNPJ, pessoa física name, or raw provider payload | PII leak, LGPD violation | Mask per `docs/engineering/logging-observability.md` | confirmed — `.planning/research/PITFALLS.md` |
| Silent fallback to `PASSED` on unknown provider error | Creates false negatives in compliance decisions | Route to `DATA_UNAVAILABLE`; see ADR 0006 | confirmed — `.planning/REQUIREMENTS.md#COMP-ERR-01` |
| `audit_log` row written via UPDATE | Breaks audit integrity | INSERT-only; see `docs/engineering/rls-security-patterns.md` | confirmed — `.planning/REQUIREMENTS.md#COMP-AUD-01` |
| Deleting PII past retention without checking `retention_class` | Breaks audit retention or violates LGPD cleanup | `lgpd-retention-cleanup` cron honors class | hipótese |

## Evolution

- New hypothesis → PR adds an entry with `status: hipótese` and a rationale
- First PR that validates a hypothesis updates `status:` to `confirmed in PR #N`
- First PR that disproves a hypothesis updates `status:` to `revoked in PR #N` and records the evidence
- `/retro` weekly pass reviews new entries

## References

- `.agents/skills/vercel-react-best-practices/`
- `.planning/research/PITFALLS.md`
- `docs/engineering/rls-security-patterns.md`
- `docs/engineering/logging-observability.md`
- `docs/engineering/data-provider-patterns.md`
