# AGENTS.md — Wonow Engineering Guidebook

Entry point for humans and AI agents working in this repository.

**Principle:** link, don't repeat. Canonical planning lives in `.planning/`. Application implementation lives in `wonow/`. This file is the root router for scope, constraints, and engineering context.

**Current repo shape:** the root repo is still planning-heavy. The application foundation already exists in `wonow/` and should be treated as the implementation base when coding starts.

---

## Instruction Hierarchy

Read the nearest relevant instruction layer before working:

| Context | Read first | Then read |
|---------|------------|-----------|
| Repo-wide product, architecture, or scope questions | `AGENTS.md` | `CLAUDE.md` and the canonical `.planning/` docs |
| Canonical planning work in `.planning/` | `.planning/AGENTS.md` | `.planning/CLAUDE.md` and the specific canonical file you are touching |
| Application implementation in `wonow/` | `wonow/AGENTS.md` | The closest subtree AGENTS/CLAUDE file in `apps/web`, `packages/supabase`, `packages/next`, or `packages/ui` |

**Rule:** user instructions override everything. After that, prefer the nearest scoped instruction file over the root file.

---

## Quick Navigation

### Canonical Sources

| File | Purpose |
|------|---------|
| `.planning/PROJECT.md` | Thesis, ICP, pricing, layers, current build, stack, key decisions, evolution |
| `.planning/REQUIREMENTS.md` | Official modules, requirement IDs, current vs later scope |
| `.planning/config.json` | Operational profile for GSD workflow and review discipline |
| `.planning/research/SUMMARY.md` | Executive summary of the current build |
| `.planning/research/FEATURES.md` | Product structure, capability landscape, competitive read |
| `.planning/research/ARCHITECTURE.md` | Architecture patterns, state machines, anti-patterns, build order |
| `.planning/research/STACK.md` | Stack validation, caveats, dependency and vendor risks |
| `.planning/research/PITFALLS.md` | Known strategic, product, and implementation risks |
| `.planning/research/BENCHMARK_PARITY.md` | Canonical benchmark IDs and evidence mapping |
| `.planning/research/BENCHMARK_COMPARISON.md` | Interpretive benchmark re-use guide |

### Implementation Foundation

| Path / Doc | Purpose |
|------------|---------|
| `apps/web/AGENTS.md` | Route organization, app-level patterns, config touchpoints |
| `apps/web/supabase/AGENTS.md` | DB migrations + RLS policies + seeds |
| `apps/e2e/AGENTS.md` | Playwright E2E setup |
| `packages/supabase/AGENTS.md` | Supabase clients, auth, RLS, type usage |
| `packages/next/AGENTS.md` | Server Actions, route handlers, Next.js utilities |
| `packages/ui/AGENTS.md` | UI conventions, Base UI patterns, form rules |
| `docs/installation/common-commands.mdoc` | Daily commands and verification flow |
| `docs/installation/ai-agents.mdoc` | Makerkit guidance for AGENTS/CLAUDE hierarchy |

---

## Current Product Priority

**Current build = NOW tag on the supplier-first wedge: Suppliers & Risk product (MODULE 1/2/3) + Contract Lifecycle Management slim slice (MODULE 7-slim) + Platform foundations.**

Priority scope:

| Module | Catalog entry | Tag | Current-build surface |
|--------|---------------|-----|-----------------------|
| `MODULE 1: Compliance Intelligence` | Suppliers & Risk (Product) | NOW | Rules engine, BigDataCorp + CEIS/CNEP + Receita, batch scan, HITL, audit, Risk Report |
| `MODULE 2: Supplier Management` | Suppliers & Risk (Product) | NOW | Supplier CRUD, CSV import, timeline, filters, alerts, source badges, ZIP download |
| `MODULE 3: Supplier Onboarding & Homologation` | Suppliers & Risk (Product) | NOW | Internal workspace, expiring documents, qualification workflow, continuous monitoring |
| `MODULE 7 (slim): Contract Expiry Control` | Contract Lifecycle Management (Product) | NOW (added 2026-04-12) | Manual contract upload, expiry cron, status badge |
| `Platform (foundation, not a sellable module) — Shared Kernel` | Platform (5 sub-areas) | NOW | Identity & Tenancy, Core Operations, Data Governance, Observability & Flags, AI Platform |

Out of current priority (LATER tag — catalog-visible, not NOW):

- `MODULE 5: Intake & Approval` — Intake-to-Procure (Product) — LATER
- `MODULE 7 (full): Contract Management` — Contract Lifecycle Management (Product) — LATER
- `MODULE 8: AP Automation` — Procure-to-Pay (Product) — LATER
- `MODULE 6: Sourcing` — Source-to-Pay (Product) — LATER
- `MODULE 4: Spend Insights` — Add-On — LATER
- `MODULE 10: AI Agents` — Add-On (dual: Platform > AI Platform lens) — LATER
- `MODULE 9: Integration Ecosystem` — Add-On — LATER (TOTVS supplier sync INTG-02 may shift to NEXT after Milestone v1.0)

**Hard rule:** do not reframe the current build toward buyer-side intake. The current build is supplier-first.

---

## Stack Baseline

| Concern | Current foundation |
|---------|--------------------|
| Frontend + deploy | Makerkit + Next.js 16 App Router + React 19 + shadcn/ui + Tailwind v4 + Vercel Pro |
| DB + auth + storage | Supabase (Postgres + RLS + Storage + Vault + pgvector), region `sa-east-1` |
| ORM | Drizzle (selective) |
| Background execution | Vercel Cron + Queues + Fluid Compute (Inngest as migration target; see `docs/adr/0001-vercel-native-background-infra.md`) |
| Cache + rate limit | Upstash Redis |
| Email | Resend + React Email |
| Observability | PostHog (product) + Vercel Observability (infra) |
| Testing baseline | Vitest + Playwright + MSW + local Supabase stack |

## Tenant Mapping

Wonow planning often speaks in business terms such as **organization** and **workspace**. The current implementation foundation in Makerkit models shared B2B tenancy as a **team account**.

- Use Makerkit team accounts as the implementation base.
- Treat Makerkit `account` / `account_id` as the current application tenancy primitive.
- If a planning artifact uses `organization_id` or `workspace`, map it explicitly instead of silently renaming framework primitives.
- If that mapping becomes a canonical product decision, record it in `.planning/PROJECT.md` rather than normalizing it ad hoc in code.

Full delta: `docs/engineering/rls-security-patterns.md`.

---

## Engineering Standards Catalog

| Doc | Owner | Purpose | When to read |
|-----|-------|---------|--------------|
| `docs/engineering/commit-conventions.md` | cpto | Linear-prefixed Conventional Commits format | Before every commit |
| `docs/engineering/branch-strategy.md` | cpto | Trunk-based branch naming | Before branching |
| `docs/engineering/logging-observability.md` | head-eng | Log schema, LGPD PII rules, PostHog/Vercel split | Before adding a log, creating a metric, or routing an alert |
| `docs/engineering/test-architecture.md` | head-eng | Vitest + Playwright + MSW + Supabase local; query priority | Before writing tests |
| `docs/engineering/data-provider-patterns.md` | head-eng | DataProvider interface, error registry, cache-aside | Before adding or modifying an external data integration |
| `docs/engineering/rls-security-patterns.md` | head-eng | RLS baseline + Wonow additions (audit_log, LGPD retention) | Before writing a migration or RLS policy |
| `docs/engineering/background-jobs-patterns.md` | head-eng | Vercel Cron + Queues + Fluid Compute + HITL state machine | Before adding a job, cron, or HITL workflow |
| `docs/engineering/ui-patterns.md` | cpto | shadcn + Base UI + Makerkit Trans + vercel-react-best-practices | Before adding UI |
| `docs/engineering/architecture-patterns.md` | cpto | 6 canonical patterns (Server Component Read, authActionClient Mutation, RLS-first, DataProvider, HITL, Feature Flag Hybrid) | Before implementing any non-trivial module |
| `docs/engineering/anti-patterns.md` | shared | Wonow-specific + vercel-react-best-practices cross-reference | During code review |
| `docs/engineering/agent-workflow.md` | cpto | Agent workflow enforcement (scope lock, test classification, residual search, phase closure) | When executing multi-step work |

System design template: `docs/standards/system-design-template.md`.
Browser tooling reference: `docs/reference/browser-tooling.md`.

---

## Package Catalog

| Package | Path | Responsibility | Primary Wonow module(s) | Infra deps |
|---------|------|----------------|-------------------------|------------|
| (web) | `apps/web` | Main Next.js app | All UI-facing (MOD 1,2,3,7-slim, Platform) | Vercel, Supabase, Upstash |
| (web-supabase) | `apps/web/supabase` | DB migrations + RLS policies + seeds | Platform (PLAT-01) + module schemas | Supabase local CLI |
| (e2e) | `apps/e2e` | Playwright E2E | All | Supabase local, Vercel preview |
| `@kit/next` | `packages/next` | Server Actions (authActionClient) + route handlers (enhanceRouteHandler) + Zod schemas | All | — |
| `@kit/supabase` | `packages/supabase` | Supabase clients (server/client/admin/service-role) | Platform, all modules | Supabase |
| `@kit/ui` | `packages/ui` | shadcn + Base UI components + form helpers + Trans | All UI-facing | — |
| `@kit/mailers` | `packages/mailers` | Email transport wrappers (Resend) | Alerts (COMP, SUPP, ONBD, CNTR-SLIM) | Resend |
| `@kit/email-templates` | `packages/email-templates` | React Email templates, PT-BR default | Same as mailers | Resend preview |
| `@kit/features` | `packages/features` | Makerkit features (auth, teams, billing) | Platform | Supabase, Stripe (deferred) |
| `@kit/mcp-server` | `packages/mcp-server` | Wonow MCP exposure (later) | MOD 10 (later) | — |
| `@kit/policies` | `packages/policies` | Role/permission policies | Platform (PLAT-02) | — |
| `@kit/analytics` | `packages/analytics` | PostHog wrapper + canonical event schema | Platform (PLAT-07) | PostHog |

---

## Named Architectural Patterns

| Pattern | One-line summary | Detail |
|---------|------------------|--------|
| Server Component Read | All reads happen in Server Components via `getSupabaseServerClient`; RLS enforced by session | `docs/engineering/architecture-patterns.md#server-component-read` |
| authActionClient Mutation | All mutations via `authActionClient` from `@kit/next/safe-action` with Zod validation | `docs/engineering/architecture-patterns.md#authactionclient-mutation` |
| RLS-first Data Access | Query with tenant context; app-layer `organization_id` check is defense-in-depth, not primary enforcement | `docs/engineering/architecture-patterns.md#rls-first-data-access` |
| DataProvider Interface | External data sources implement `DataProvider<TRequest, TResponse>` with fetch/healthCheck/errorMap | `docs/engineering/architecture-patterns.md#dataprovider-interface` |
| HITL State Machine | Human review queue persisted in Supabase with durable resumption + 48h auto-escalation | `docs/engineering/architecture-patterns.md#hitl-state-machine` |
| Feature Flag Hybrid | PostHog is source of truth; `feature_flags_cache` in Supabase with 10-min sync as fallback | `docs/engineering/architecture-patterns.md#feature-flag-hybrid` |

---

## Commit & Branch Standards (summary)

- Commits: `[WON-XYZ] - type(scope): description` — enforced by commitlint. Full spec: `docs/engineering/commit-conventions.md`
- Branches: `<type>/won-<number>-<kebab>` — enforced by `.husky/pre-push`. Full spec: `docs/engineering/branch-strategy.md`

---

## Anti-patterns Discovery Protocol

When uncertain whether an approach is a known anti-pattern, consult in this order:

1. `.agents/skills/vercel-react-best-practices/` — 69 rules for React/Next.js
2. `web-design-guidelines` skill (Vercel Web Interface Guidelines) — UI heuristics
3. Context7 MCP — up-to-date library docs for the specific lib (Makerkit, Supabase, Drizzle, Next.js, React, Resend)
4. `docs/engineering/anti-patterns.md` — Wonow-specific anti-patterns + hypotheses

---

## Default Implementation Conventions

See `docs/engineering/architecture-patterns.md` for the canonical set. Summary:

- Teams-only product posture via `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true`
- Mutations via `authActionClient` (Makerkit `docs/data-fetching/server-actions.mdoc`)
- Reads via Server Components + Supabase client (Makerkit `docs/data-fetching/server-components.mdoc`)
- Drizzle only when its query ergonomics add value and the RLS model remains explicit
- User-facing text via `Trans` (Makerkit `docs/translations/using-translations.mdoc`)
- Verification baseline: `pnpm typecheck`, `pnpm lint:fix`, `pnpm format:fix`

Agent workflow enforcement: `docs/engineering/agent-workflow.md`.

---

## GSD Governance

`/gsd-transition` and `/gsd-complete-milestone` are the only documented GSD commands that move project state in `.planning/PROJECT.md > Evolution`.

| When | Command | Meaning |
|------|---------|---------|
| Phase transition | `/gsd-transition` | Revalidate requirements, move items across states, log decisions |
| Milestone close | `/gsd-complete-milestone` | Full review, Out of Scope audit, context refresh |

Other `/gsd-*` commands are operational helpers. They do not change governance by themselves.

---

## Hard Rules

1. Do not invent modules, requirement IDs, benchmark IDs, or architecture decisions.
2. Do not edit `.planning/` without explicit user approval.
3. Do not treat `docs/`, `Wonow.md`, or other derived material as superior to `.planning/`.
4. Do not promote LATER-tagged catalog entries (Intake-to-Procure, Procure-to-Pay, Source-to-Pay, or any Add-On) as NOW without an explicit priority-tag shift logged in `Key Decisions`.
5. When benchmark evidence is ambiguous, use conservative wording.
6. Prefer literal headings and literal IDs when citing canonical sources.
7. Treat `wonow/` as the implementation base when coding, not as a side note.
8. Do not silently normalize naming mismatches between planning language and Makerkit primitives; map them explicitly.
9. Do not run destructive commands (`rm -rf`, force-push, hard reset, table drop) without explicit confirmation.
10. If a shorthand does not match a literal heading or ID, mark `DIVERGENCIA-REFERENCIA` instead of smoothing it over.
11. Do not change tests just to make the implementation pass; classify the failure first.
12. Do not claim a migration or refactor is complete without residual search evidence for the old pattern.
13. Do not leave partially migrated suites, routes, or modules without explicitly calling out what remains.
14. Do not add a new responsibility to a large existing file by default when a focused new file would keep boundaries clearer.

---

## Language

User-facing communication stays in **PT-BR**.

Keep technical literals exactly as they appear in the source material:

- heading names
- requirement IDs
- benchmark IDs
- file paths
- table names
- command names

---

## Monorepo Structure

| Directory           | Purpose                       | Details                           |
| ------------------- | ----------------------------- | --------------------------------- |
| `apps/web`          | Main Next.js app              | See `apps/web/AGENTS.md`          |
| `apps/web/supabase` | Database schemas & migrations | See `apps/web/supabase/AGENTS.md` |
| `apps/e2e`          | Playwright E2E tests          | See `apps/e2e/AGENTS.md`          |
| `packages/ui`       | UI components (@kit/ui)       | See `packages/ui/AGENTS.md`       |
| `packages/supabase` | Supabase clients              | See `packages/supabase/AGENTS.md` |
| `packages/next`     | Next.js utilities             | See `packages/next/AGENTS.md`     |
| `packages/features` | Feature packages              | See `packages/features/AGENTS.md` |

<!-- BEGIN:nextjs-agent-rules -->

## Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `apps/web/node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

## Multi-Tenant Architecture

- **Personal Accounts**: `auth.users.id = accounts.id`
- **Team Accounts**: Shared workspaces with members, roles, permissions
- Data links to accounts via `account_id` foreign key

## Essential Commands

```bash
pnpm dev                          # Start development
pnpm supabase:web:start           # Start local Supabase
pnpm supabase:web:reset           # Reset database
pnpm supabase:web:typegen         # Generate TypeScript types
pnpm typecheck                    # Type check
pnpm lint:fix                     # Fix linting
pnpm format:fix                   # Format code
```

## Before You Start

1. Read this file and `CLAUDE.md`.
2. If the task touches canonical planning, read `.planning/AGENTS.md` plus the specific canonical files involved.
3. If the task touches application code, read `apps/web/AGENTS.md` or the nearest subtree instruction file first.
4. Confirm the current build remains the NOW-tagged supplier-first wedge (Suppliers & Risk + CLM slim + Platform) unless the user explicitly shifts a priority tag.
5. Check `.planning/research/PITFALLS.md` before making product or architecture decisions.
