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
| `wonow/AGENTS.md` | Global Makerkit/Next.js/Supabase implementation rules |
| `wonow/apps/web/AGENTS.md` | Route organization, app-level patterns, config touchpoints |
| `wonow/packages/supabase/AGENTS.md` | Supabase clients, auth, RLS, type usage |
| `wonow/packages/next/AGENTS.md` | Server Actions, route handlers, Next.js utilities |
| `wonow/packages/ui/AGENTS.md` | UI conventions, Base UI patterns, form rules |
| `wonow/docs/installation/common-commands.mdoc` | Daily commands and verification flow |
| `wonow/docs/installation/ai-agents.mdoc` | Makerkit guidance for AGENTS/CLAUDE hierarchy |

---

## Current Product Priority

**Current build = supplier-first slice inside `Layer 1: I2P + Compliance`.**

Priority scope:

| Module | Layer | Current-build surface |
|--------|-------|-----------------------|
| `MODULE 1: Compliance Intelligence (Layer 1 — current priority)` | Layer 1 | Rules engine, BigDataCorp + CEIS/CNEP + Receita, batch scan, HITL, audit, Risk Report |
| `MODULE 2: Supplier Management (Layer 1 — current priority)` | Layer 1 | Supplier CRUD, CSV import, timeline, filters, alerts, source badges, ZIP download |
| `MODULE 3: Supplier Onboarding & Homologation (Layer 1 — current priority)` | Layer 1 | Internal workspace, expiring documents, qualification workflow, continuous monitoring |
| `MODULE 7 (slim): Contract Expiry Control (Layer 1 — added to current priority on 2026-04-12)` | Layer 1 | Manual contract upload, expiry cron, status badge |
| `Platform (foundation, not a sellable module) — Shared Kernel` | Shared | Multi-tenant/RLS, auth/RBAC, onboarding, dashboard, billing, retention, observability, flags |

Out of current priority:

- `MODULE 5: Intake & Approval` remains Layer 1, but later.
- `MODULES 4, 6, 7-full, 8, 9, 10` remain Layer 2/3 context, not current-build priority.

**Hard rule:** do not reframe the current build toward buyer-side intake. The current build is supplier-first.

---

## Engineering Foundation

### Stack Baseline

| Concern | Current foundation |
|---------|--------------------|
| Frontend + deploy | Makerkit + Next.js App Router + shadcn/ui + Tailwind + Vercel Pro |
| DB + auth + storage | Supabase (Postgres + RLS + Storage + Vault + pgvector), region `sa-east-1` |
| ORM | Drizzle |
| Background execution | Vercel Cron + Queues + Fluid Compute, with migration triggers documented in `.planning/research/ARCHITECTURE.md` |
| Cache + rate limit | Upstash Redis |
| Email | Resend + React Email |
| Observability | PostHog (product) + Vercel Observability (infra) |
| Testing baseline | Vitest + Playwright + MSW + local Supabase stack |

### Tenant Mapping

Wonow planning often speaks in business terms such as **organization** and **workspace**. The current implementation foundation in Makerkit models shared B2B tenancy as a **team account**.

- Use Makerkit team accounts as the implementation base.
- Treat Makerkit `account` / `account_id` as the current application tenancy primitive.
- If a planning artifact uses `organization_id` or `workspace`, map it explicitly instead of silently renaming framework primitives.
- If that mapping becomes a canonical product decision, record it in `.planning/PROJECT.md` rather than normalizing it ad hoc in code.

### Default Implementation Conventions

When working in `wonow/`, assume these defaults unless a nearer scoped file says otherwise:

- Teams-only product posture via `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true`
- Mutations via `authActionClient`
- Reads via Server Components + Supabase client
- Drizzle only when its query ergonomics add value and the RLS model remains explicit
- User-facing text via `Trans`
- Verification baseline:
  - `pnpm typecheck`
  - `pnpm lint:fix`
  - `pnpm format:fix`

### Agent Workflow Enforcement

For multi-step implementation work in this repository:

- Lock scope before editing. If the task grows materially, return to planning/review instead of expanding silently.
- Treat failing tests as signals. Do not rewrite assertions, fixtures, or snapshots just to fit the implementation before classifying why they failed.
- For migrations and refactors, run residual searches with `rg` for the old pattern. Unexpected coexistence of old and new patterns means the task is not complete.
- Prefer new focused files when adding a new responsibility. Extending a large file or adding helper sprawl requires explicit justification grounded in local structure.
- Close each meaningful phase with `Done`, `Not done`, `Blocked`, and `Evidence`.

---

## Developer Router

Use these routes instead of bloating the root file with framework detail:

| Need | Primary reference |
|------|-------------------|
| Route and page structure | `wonow/apps/web/AGENTS.md` |
| RLS, Supabase clients, database types | `wonow/packages/supabase/AGENTS.md` |
| Server Actions and route handlers | `wonow/packages/next/AGENTS.md` |
| UI components and form rules | `wonow/packages/ui/AGENTS.md` |
| Makerkit command reference | `wonow/docs/installation/common-commands.mdoc` |
| Agent file hierarchy and Makerkit customization guidance | `wonow/docs/installation/ai-agents.mdoc` |
| Agent workflow enforcement | `docs/engineering/agent-workflow.md` |

**Next.js rule:** if a task is truly Next.js-specific, defer to the `wonow` instruction chain and docs before coding.

---

## GSD Governance

`/gsd-transition` and `/gsd-complete-milestone` are the only documented GSD commands that move project state in `.planning/PROJECT.md > Evolution`.

| When | Command | Meaning |
|------|---------|---------|
| Phase transition | `/gsd-transition` | Revalidate requirements, move items across states, log decisions |
| Milestone close | `/gsd-complete-milestone` | Full review, Out of Scope audit, context refresh |

Other `/gsd-*` commands are operational helpers. They do not change governance by themselves.

---

## System Design Reference

When writing or reviewing ADRs, RFCs, or architecture addenda, use this structure:

| Step | Section | Include |
|------|---------|---------|
| 1 | Requirements & Constraints | FRs, NFRs, scale assumptions, out of scope |
| 2 | High-Level Design | ASCII diagram, boundaries, feature boundaries |
| 3 | API Design | Endpoints, schemas, error model, auth model |
| 4 | Data Model & Schema | Tables, indexes, relations, lifecycle |
| 5 | Detailed Design | Algorithms, state machines, data flow, failure modes |
| 6 | Back-of-Envelope | QPS, storage, latency estimates |
| 7 | Observability | Metrics, structured logs, alerts, dashboards |
| 8 | Trade-offs & Alternatives | Decision matrix, pros/cons, recommendation |
| 9 | Scaling & Bottlenecks | Hotspots, degradation strategy, caching points |

Mandatory diagrams for substantial design work:

- High-level architecture
- State machine for new entities or workflows
- Data flow for key operations

---

## Hard Rules

1. Do not invent modules, requirement IDs, benchmark IDs, or architecture decisions.
2. Do not edit `.planning/` without explicit user approval.
3. Do not treat `docs/`, `Wonow.md`, or other derived material as superior to `.planning/`.
4. Do not promote Layer 2 or Layer 3 work as the current priority.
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

## Before You Start

1. Read this file and `CLAUDE.md`.
2. If the task touches canonical planning, read `.planning/AGENTS.md` plus the specific canonical files involved.
3. If the task touches application code, read `wonow/AGENTS.md` and the nearest subtree instruction file first.
4. Confirm the current build remains supplier-first Layer 1 work unless the user explicitly changes scope.
5. Check `.planning/research/PITFALLS.md` before making product or architecture decisions.

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Supabase** (Postgres, Auth, Storage)
- **Tailwind CSS 4** + Shadcn UI
- **Turborepo** monorepo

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

# Next.js: ALWAYS read docs before coding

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

## Key Patterns (Quick Reference)

| Pattern        | Import                                                       | Details                       |
| -------------- | ------------------------------------------------------------ | ----------------------------- |
| Server Actions | `authActionClient` from `@kit/next/safe-action`              | `packages/next/AGENTS.md`     |
| Route Handlers | `enhanceRouteHandler` from `@kit/next/routes`                | `packages/next/AGENTS.md`     |
| Server Client  | `getSupabaseServerClient` from `@kit/supabase/server-client` | `packages/supabase/AGENTS.md` |
| UI Components  | `@kit/ui/{component}`                                        | `packages/ui/AGENTS.md`       |
| Translations   | `Trans` from `@kit/ui/trans`                                 | `packages/ui/AGENTS.md`       |

## Authorization

- **RLS enforces access control** - no manual auth checks needed with standard client
- **Admin client** (`getSupabaseServerAdminClient`) bypasses RLS - use sparingly with manual validation

## Verification

After implementation, always run:

1. `pnpm typecheck`
2. `pnpm lint:fix`
3. `pnpm format:fix`
4. Run code quality reviewer agent

