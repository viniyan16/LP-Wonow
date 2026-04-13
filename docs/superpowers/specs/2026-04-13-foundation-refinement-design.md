---
title: Foundation Refinement Design
date: 2026-04-13
owner: cpto
status: draft
project: wonow
related_planning:
  - .planning/PROJECT.md
  - .planning/REQUIREMENTS.md
  - .planning/research/ARCHITECTURE.md
  - .planning/research/SUMMARY.md
references:
  - skill:vercel-react-best-practices
  - skill:web-design-guidelines
  - skill:agent-browser
  - mcp:context7
---

# Foundation Refinement Design

## Problem

The current `AGENTS.md` + `CLAUDE.md` foundation is strong on governance (instruction hierarchy, planning canon, literal reference discipline) but thin on executable engineering patterns. Before the first line of application code is written, the foundation must cover:

- Commit and branch conventions with hook enforcement
- Logging and observability contract with LGPD PII rules
- Package catalog and named architectural patterns
- Test architecture reference (query priority, BDD naming, MSW, Supabase local)
- Data provider patterns (error registry, Zod validation, cache-aside, retry)
- RLS and multi-tenant security patterns
- Background jobs patterns (Vercel-native + HITL state machine)
- UI patterns anchored in `vercel-react-best-practices`
- Anti-pattern catalog
- Subtree coverage for all `wonow/` packages
- Linear traceability and audit-ready commits

The goal is **inferred anticipation** — document what is already decided in `.planning/` and what is expensive to retrofit, while leaving space for patterns that should emerge from the first implemented modules.

## Scope

**In scope (this spec):**

- Redesign root `AGENTS.md` as a thin router
- Redesign root `CLAUDE.md` as a Claude-specific overlay
- Create 11 engineering docs in `docs/engineering/`
- Create supporting docs in `docs/standards/`, `docs/reference/`, `docs/adr/`, `docs/solutions/`
- Expand 13 existing subtree `AGENTS.md` files under `wonow/`
- Wire commitlint + husky + PR template + GitHub Actions for commit/branch enforcement
- Governance: ownership, review cadence, planning sync, evolution triggers

**Out of scope (this spec):**

- Any application code
- Supabase migrations
- Drizzle schema
- Actual CI deploy pipeline
- Populating solution knowledge base (starts empty)
- ADRs beyond the 6 retroactive ones listed

## Decisions Already Locked In

| Decision | Value |
|----------|-------|
| Foundation scope | Full SQA-equivalent depth, adapted to Wonow stack |
| Commit format | `[WON-XYZ] - type(scope): description` (Conventional Commits v1.0.0 inside Linear prefix) |
| Linear team prefix | `WON` |
| Subtree coverage | All 13 existing `AGENTS.md` under `wonow/` |
| Browser tooling | `agent-browser` + `/browse` (gstack) coexist; documented use |
| Anti-pattern sources | `vercel-react-best-practices` (69 rules) + `web-design-guidelines` + Context7 + Wonow-specific hypotheses |
| Document shape | Hub + Spokes — root is router, docs specialized under `docs/engineering/` |

## Pending Decisions

| Decision | Default if no response |
|----------|------------------------|
| Commit signing (GPG/SSH) opt-in day 1 | **Proposed default:** opt-in day 1; revisitable pre-investor pitch |

## Deliverable Structure

```
wonow/
├── AGENTS.md                              (redesigned — router, ~350 lines)
├── CLAUDE.md                              (redesigned — Claude overlay, ~150 lines)
├── .planning/
│   ├── AGENTS.md                          (unchanged — canonical planning rules)
│   ├── CLAUDE.md                          (unchanged — planning overlay)
│   └── ...
├── docs/
│   ├── engineering/
│   │   ├── commit-conventions.md          (new)
│   │   ├── branch-strategy.md             (new)
│   │   ├── logging-observability.md       (new)
│   │   ├── test-architecture.md           (new)
│   │   ├── data-provider-patterns.md      (new)
│   │   ├── rls-security-patterns.md       (new)
│   │   ├── background-jobs-patterns.md    (new)
│   │   ├── ui-patterns.md                 (new)
│   │   ├── architecture-patterns.md       (new)
│   │   └── anti-patterns.md               (new)
│   ├── standards/
│   │   └── system-design-template.md      (new — 9-step ADR/RFC template)
│   ├── reference/
│   │   └── browser-tooling.md             (new — agent-browser vs /browse)
│   ├── adr/
│   │   ├── README.md                      (new — when to ADR)
│   │   ├── _template.md                   (new)
│   │   ├── 0001-vercel-native-background-infra.md    (retroactive)
│   │   ├── 0002-supabase-region-sa-east-1.md         (retroactive)
│   │   ├── 0003-posthog-vercel-observability-split.md (retroactive)
│   │   ├── 0004-feature-flag-hybrid.md               (retroactive)
│   │   ├── 0005-dataprovider-interface.md            (retroactive)
│   │   └── 0006-bigdatacorp-no-silent-fallback.md    (retroactive)
│   ├── solutions/
│   │   ├── README.md                      (new — categories + template)
│   │   └── _template.md                   (new)
│   └── superpowers/specs/
│       └── 2026-04-13-foundation-refinement-design.md (this file)
├── .github/
│   ├── pull_request_template.md           (new)
│   └── workflows/
│       ├── commitlint.yml                 (new)
│       └── quality.yml                    (new)
└── wonow/
    ├── AGENTS.md                          (expanded)
    ├── commitlint.config.cjs              (new)
    ├── .husky/
    │   ├── commit-msg                     (new — commitlint)
    │   ├── pre-commit                     (new — lint/format/typecheck)
    │   └── pre-push                       (new — test:affected + branch validation)
    ├── apps/
    │   ├── web/AGENTS.md                  (expanded)
    │   ├── web/supabase/AGENTS.md         (expanded)
    │   └── e2e/AGENTS.md                  (expanded)
    └── packages/
        ├── next/AGENTS.md                 (expanded)
        ├── supabase/AGENTS.md             (expanded)
        ├── ui/AGENTS.md                   (expanded)
        ├── mailers/AGENTS.md              (expanded)
        ├── email-templates/AGENTS.md      (expanded)
        ├── features/AGENTS.md             (expanded)
        ├── mcp-server/AGENTS.md           (expanded)
        ├── policies/AGENTS.md             (expanded)
        └── analytics/AGENTS.md            (expanded)
```

---

## Section 1 — Root `AGENTS.md` Redesign

**Target size:** ~350 lines. Acts as router, not content store.

**Keep (as-is or minor polish):**

- Instruction hierarchy table
- Quick navigation tables (canonical sources + implementation foundation)
- Current product priority (supplier-first Layer 1)
- Tenant mapping (planning `organization` ↔ Makerkit `account`)
- Hard rules 1-14
- Language section
- Before You Start

**Move to docs (replace with link):**

- "Default Implementation Conventions" → link to `docs/engineering/architecture-patterns.md`
- "Agent Workflow Enforcement" → link to `docs/engineering/agent-workflow.md`
- "System Design Reference" (9-step) → link to `docs/standards/system-design-template.md`
- "Developer Router" → expand with links to all 11 docs under `docs/engineering/`

**Add (new):**

- **Engineering Standards Catalog** — table listing all 11 docs with owner, purpose, when to read
- **Package Catalog** — table with package, path, responsibility, primary module, infra deps (SQA-style)
- **Named Architectural Patterns** — 6 canonical pattern names (Server Component Read; authActionClient Mutation; RLS-first Data Access; DataProvider Interface; HITL State Machine; Feature Flag Hybrid) with 1-line summary each + link to `architecture-patterns.md`
- **Commit & Branch Standards (summary)** — 1 line canonical format + link to `commit-conventions.md`
- **Anti-patterns Discovery Protocol** — ordered source chain: `vercel-react-best-practices` rules → `web-design-guidelines` → Context7 for specific lib → `docs/engineering/anti-patterns.md`

**Explicitly excluded from root:**

- Detailed logging schema
- Detailed RLS patterns
- Test query priority detail
- Anti-pattern catalog entries
- Solution knowledge base

## Section 2 — Root `CLAUDE.md` Redesign

**Target size:** ~150 lines. Claude-specific overlay.

**Keep:**

- `@AGENTS.md` include at top
- Operational Profile (derived from `.planning/config.json`)
- Routing (instruction hierarchy + precedence)
- Workflow Discipline (minimum mapping table)
- Execution Gates
- Literal Reference Discipline
- Risky Actions
- Communication (PT-BR)
- Quick Checklist

**Replace:**

- Generic "Browser Automation" → **Browser Tooling Canon** table

**Add:**

- **Browser Tooling Canon** table:
  | Scenario | Tool | When |
  |----------|------|------|
  | Programmatic automation, headless, CI, skill-invoked, accessibility-tree | `agent-browser` | Default for any automation; QA testing via skill |
  | Interactive human QA workflow | `/browse` (gstack) | Dogfooding, manual exploration, visual debug |
  | Visual design review | `/design-review` (gstack) | UI QA with iterative screenshots |
  | Chrome MCP direct | **never** | Forbidden; always via `agent-browser` or `/browse` |

- **Skills Canon** — mandatory skills by work type:
  - React/Next.js code → consult relevant `vercel-react-best-practices` rules
  - UI review → `web-design-guidelines`
  - Library docs → Context7 before assuming
  - Multi-step planning → `superpowers:writing-plans`
  - Bug/test failure → `superpowers:systematic-debugging`

- **Traceability Protocol**:
  - Every PR references Linear issue (WON-XYZ)
  - Every commit references Linear issue in prefix
  - Every architectural decision diverging from canonical pattern becomes ADR in `docs/adr/` and is linked in the PR

**Remove:**

- Duplicate "Session-specific guidance"
- Generic tips already in system prompt

## Section 3 — `docs/engineering/` Content Outlines

Every doc starts with: `Purpose`, `When to read`, `Canonical anchors`, `Anti-patterns`, `References`.

### 3.2 `commit-conventions.md` (new)

- Canonical format: `[WON-XYZ] - type(scope): description`
- Conventional Commits v1.0.0 types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `build`, `ci`, `revert`
- Canonical scopes mapped to bounded contexts: `compliance`, `supplier`, `onboarding`, `contract`, `platform`, `providers`, `ui`, `db`, `infra`, `auth`, `i18n`, `deps`
- Body convention: PT-BR for *why*, EN for technical literals
- Footer: `Linear: WON-XYZ` + `Co-Authored-By` when applicable
- 5 valid + 5 invalid examples
- commitlint config snippet
- Husky wiring

### 3.3 `branch-strategy.md` (new)

- Model: trunk-based with short-lived feature branches
- Naming: `feat/won-123-compliance-rules-engine`, `fix/won-456-cnpj-lookup-timeout`, `refactor/won-789-provider-interface`, `chore/won-012-commitlint-setup`
- Short-lived (< 3 days) → PR → squash merge → `main`
- Forbidden: long-lived branches, force push to `main`, amend on pushed commits
- PR flow: DRAFT during dev → READY when tests pass + QA smoke → merge after review

### 3.4 `logging-observability.md` (new) — LGPD-critical

- Transport split: PostHog (product/error/session) + Vercel Observability (infra/function/cron)
- Structured log format: `{ level, context, trace_id, tenant_id, event, metadata, timestamp }`
- Canonical wrapper service: `@wonow/observability` with `logger.info/warn/error/debug/audit`
- **LGPD PII rules:**
  - Never log full CNPJ in prod (mask last 4)
  - Never log full name of pessoa física
  - Never log raw BigDataCorp payload (metadata reference only)
  - Never log document content, only document metadata (id, type, expiry, tenant)
- Audit trail separate via `audit_log` table (INSERT-only, 7y retention, ref COMP-AUD-01)
- Forbidden: `console.log` in production code (tests only)
- Alert routing: PostHog → oncall email for P1, Vercel → dashboard for infra

### 3.5 `test-architecture.md` (new)

- Stack: Vitest (unit/integration) + Playwright (E2E) + MSW (external APIs) + Supabase local stack (CI)
- Test pyramid target: 70% unit + 20% integration + 10% E2E
- Query priority (Testing Library via `@testing-library/react`):
  1. `getByRole` with `{ name }`
  2. `getByLabelText`
  3. `getByText`
  4. `getByTestId` (last resort)
- BDD naming: `describe("when [context]")`, `it("should [observable behavior]")`
- Anti-patterns (examples side-by-side):
  - `expect(result.current.isLoading).toBe(true)` → `expect(screen.getByRole("progressbar")).toBeInTheDocument()`
  - `fireEvent.click` → `await userEvent.click`
  - Testing `createClient()` returns object → Testing query returns expected data
- Setup factory > shared `beforeEach`
- MSW: mock at fetch level, never mock own service
- Supabase local: deterministic seed in `packages/supabase/seed/test-fixtures.sql`
- Coverage: ≥ 80% in bounded contexts (compliance, supplier), ≥ 60% in UI

### 3.6 `data-provider-patterns.md` (new) — Module 1 core

- Canonical interface: `DataProvider<TRequest, TResponse>` with `fetch()`, `healthCheck()`, `errorMap`
- Error registry with typed classes per provider: `BigDataCorpTimeoutError`, `BigDataCorpPaymentRequiredError` (402), `BigDataCorpRateLimitError`, `ScraperLayoutChangeError`, `ScraperCaptchaEncounteredError`, `UpstreamSchemaDriftError`
- Rule: **no unclassified error falls back to PASSED**. Unknown → `DATA_UNAVAILABLE` (ref COMP-ERR-01)
- Zod schema validation on input (pre-persist)
- Cache-aside pattern with Upstash Redis, TTL per source (CNPJ 24h, lawsuits 2h, CEIS/CNEP 6h, OFAC 24h — ref COMP-DATA-09)
- Retry policy: exponential backoff 3 attempts, circuit breaker after 5 consecutive failures
- Idempotency key: `{provider}:{cnpj}:{date}:{version}` — dedup via Redis
- Integration test harness: MSW fixtures versioned in `packages/providers/__fixtures__/`

### 3.7 `rls-security-patterns.md` (new) — LGPD + multi-tenant

- RLS baseline: all tables have `organization_id` + RLS policy checked
- Explicit Makerkit `account` ↔ planning `organization` mapping reference
- `authActionClient` for all mutations; never direct service-role mutation from app code
- Service role allowed only in: cron jobs, migrations, backfill scripts — listed in `packages/supabase/service-role-usage.md`
- Secrets: Supabase Vault for everything; forbidden `.env` with prod secrets
- Audit log: every sensitive mutation (compliance decision, supplier status change, document expiry action) writes to `audit_log`
- PII retention: raw payloads 30d, findings/decisions 7y, docs 7y post-archive — enforced via cron `lgpd-retention-cleanup` (PLAT-06)

### 3.8 `background-jobs-patterns.md` (new)

- Stack: Vercel Cron (scheduled) + Vercel Queues (fan-out) + Fluid Compute (14min limit)
- Canonical pattern: **HITL State Machine**
  - States: `PENDING_DATA` → `PENDING_REVIEW` → `RESOLVED | ESCALATED | TIMEOUT`
  - Persistence in Supabase (`compliance_review_queue`)
  - Resumption via reviewer API action (idempotent)
  - Auto-escalation after 48h (ref COMP-WF-06)
- Idempotency on every queue job (ref COMP-WF-03)
- Retry: 3 attempts with backoff, then DLQ in Supabase table `dead_letter_queue`
- Migration triggers documented (Inngest when HITL >100 concurrent or batch >14min)
- Observability: cron history in Vercel + PostHog events (`job.started`, `job.completed`, `job.failed`, `job.retried`)

### 3.9 `ui-patterns.md` (new)

- Stack: shadcn/ui + Base UI (via Makerkit) + Tailwind + Next.js App Router
- `Trans` (Makerkit i18n) mandatory for user-facing text — i18n keys in `apps/web/public/locales/pt-BR/`
- Form patterns: `react-hook-form` + Zod resolver + `FormProvider` (Makerkit convention)
- Server Component by default; client component only when interactivity/state/effect required
- Prefetch strategy: Next.js default + preload on hover for critical routes (ref `vercel-react-best-practices > bundle-preload`)
- Loading states via `loading.tsx` boundaries + `<Suspense>`
- Error boundaries via `error.tsx` per route
- Anti-patterns linked to `vercel-react-best-practices` rules: `bundle-barrel-imports`, `rerender-no-inline-components`, `server-serialization`, `client-swr-dedup`, etc.

### 3.10 `architecture-patterns.md` (new)

- **Server Component Read** — queries via Supabase SSR client in Server Components; implicit RLS via session
- **authActionClient Mutation** — all mutations in Server Actions with Zod validation + RLS; returns `ActionResult<T>`
- **RLS-first Data Access** — query always with tenant context; `organization_id` check redundant at app layer as defense in depth
- **DataProvider Interface** — canonical name for external data access, detail in `data-provider-patterns.md`
- **HITL State Machine** — canonical name for human review workflow, detail in `background-jobs-patterns.md`
- **Feature Flag Hybrid** — PostHog source of truth + Supabase 10min cache; cache-first read with PostHog live fallback (ref PLAT-08)
- Per pattern: `when to use`, `when NOT to use`, `alternative considered and rejected`, `example file path` (populated when code exists)

### 3.11 `anti-patterns.md` (new)

- Structure: table of `pattern / why wrong / correct approach / reference`
- 4 categories:
  - React/Next.js → direct link to 69 `vercel-react-best-practices` rules
  - Supabase/Drizzle → expected anti-patterns marked as **hypothesis** (e.g., `createClient` in Client Component without RLS context, Drizzle query bypassing RLS via service role)
  - Makerkit → mutation without `authActionClient`, user-facing text without `Trans`
  - LGPD/Audit → logging PII, silent fallback to PASSED, `audit_log` via UPDATE (must be INSERT-only)
- Each hypothesis has status: `hipótese` / `confirmed in PR #N` / `revoked`
- Evolves with code

### 3.12 `docs/standards/system-design-template.md` (new)

- 9-step ADR/RFC template extracted from current root `AGENTS.md`
- Mandatory diagrams section (ASCII): high-level architecture, state machine, data flow

### 3.13 `docs/reference/browser-tooling.md` (new)

- `agent-browser` — commands, skills (`agent-browser skills get <name>`), sessions, auth vault, video recording
- `/browse` (gstack) — workflow QA, dogfooding
- Decision table: which tool for which scenario
- Integration examples for both

### 3.14 `docs/adr/` (new)

- `README.md` — when to create ADR (arch decision contradicting existing pattern; external lib/service choice; decision with >1 week reversal cost)
- `_template.md` — Context / Decision / Consequences / Alternatives / Status
- Sequential numbering
- 6 retroactive ADRs extracted from `.planning/PROJECT.md > Key Decisions`:
  1. `0001-vercel-native-background-infra.md`
  2. `0002-supabase-region-sa-east-1.md`
  3. `0003-posthog-vercel-observability-split.md`
  4. `0004-feature-flag-hybrid.md`
  5. `0005-dataprovider-interface.md`
  6. `0006-bigdatacorp-no-silent-fallback.md`

### 3.15 `docs/solutions/` (new)

- `README.md` — categories (`build-errors`, `test-failures`, `runtime-errors`, `performance-issues`, `database-issues`, `security-issues`, `integration-issues`, `configuration-issues`) + template explanation
- `_template.md` — frontmatter YAML: `title`, `category`, `tags`, `module`, `symptom`, `root_cause`, `fix`, `related_commits`
- Starts empty — populated when a bug fix P1/P2 takes >2h to diagnose
- `/investigate` and `/gsd-debug` MUST grep `docs/solutions/` before new bug

## Section 4 — Subtree AGENTS.md Expansion

**Canonical template per subtree (6 sections):**

1. **Purpose** — what the package does
2. **Primary modules** — which Wonow modules touch it (from `.planning/REQUIREMENTS.md`)
3. **Architectural pattern** — canonical name from `docs/engineering/architecture-patterns.md`
4. **Wonow-specific rules** — superposition on Makerkit baseline
5. **Anti-patterns** — link to `docs/engineering/anti-patterns.md` + specific `vercel-react-best-practices` rules
6. **Testing** — link to `docs/engineering/test-architecture.md` + package specifics

**Coverage (13 subtrees):**

| Subtree | Primary modules | Wonow-specific additions |
|---------|-----------------|--------------------------|
| `wonow/AGENTS.md` | All | Makerkit router + mapping Wonow module ↔ package; `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true` mandatory |
| `apps/web/AGENTS.md` | All UI-facing (MOD 1,2,3,7-slim) | Route groups per bounded context (`/compliance`, `/suppliers`, `/onboarding`, `/contracts`), PT-BR i18n mandatory, `Trans` enforcement, feature flag hybrid cache read |
| `apps/web/supabase/AGENTS.md` | Platform | Wonow migrations (RLS policies, `audit_log` INSERT-only, LGPD retention triggers, pgvector setup later, deterministic seed) |
| `apps/e2e/AGENTS.md` | All | Playwright canonical: test data via Supabase local seed, tenant isolation per test, agent-browser may run same tests headless in CI |
| `packages/next/AGENTS.md` | All | `authActionClient` canonical mutation pattern; route handlers `/api/compliance/batch` + Vercel Queue wiring; Zod validators in `packages/next/schemas/` |
| `packages/supabase/AGENTS.md` | All | Supabase clients (server/client/admin/service-role) with usage rules; Drizzle only where query ergonomics add value; types generated via `pnpm supabase:typegen` |
| `packages/ui/AGENTS.md` | All UI-facing | shadcn + Base UI Makerkit patterns, `Trans` enforcement, form via `react-hook-form` + Zod resolver, Testing Library query priority |
| `packages/mailers/AGENTS.md` | Compliance alerts, supplier status changes, onboarding doc expiry, contract expiry alerts | Resend + React Email templates; MSW testing; per-tenant rate limit |
| `packages/email-templates/AGENTS.md` | Same as mailers | TSX templates, PT-BR default, EN fallback for enterprise multi-language path; preview via `pnpm email:dev` |
| `packages/features/AGENTS.md` | Platform (auth, onboarding, billing, teams) | Active Makerkit features in MVP (teams-only mandatory, billing via Stripe deferred to V1.5) |
| `packages/mcp-server/AGENTS.md` | Platform (later) | Possible exposure of Wonow MCP to external agents (Module 10); marked **later scope** |
| `packages/policies/AGENTS.md` | Platform | Permission policies (admin/reviewer/viewer roles); RLS ↔ app-layer policy double-check |
| `packages/analytics/AGENTS.md` | All (event tracking) | PostHog wrapper with canonical event schema (`compliance.scan.started`, `supplier.created`, `document.expired`, `contract.expiring_soon`, `hitl.review.assigned`); PII masking before send |

**Global rules for all subtrees:**

- Title starts with package name + 1-line purpose
- Link back to `wonow/AGENTS.md` + root `wonow/AGENTS.md`
- Conflict resolution: user instruction > subtree AGENTS.md > wonow/AGENTS.md > root AGENTS.md
- Section "Makerkit baseline" separate from "Wonow additions" — clarifies inherited vs customized
- EN in body; user-facing strings PT-BR

**Update strategy:**

- Read each existing AGENTS.md
- Preserve Makerkit baseline
- Add Wonow sections marked `## Wonow additions`
- Commit per subtree: `[WON-XYZ] - docs(subtree): expand AGENTS.md for [package]`

## Section 5 — Commit/Branch Enforcement

### 5.1 commitlint — `wonow/commitlint.config.cjs`

- Extends `@commitlint/config-conventional`
- Custom rule `linear-ticket-prefix`:
  - Regex: `^\[WON-\d+\] - (feat|fix|docs|style|refactor|perf|test|chore|build|ci|revert)(\([a-z-]+\))?: .+`
  - Error message points to `docs/engineering/commit-conventions.md`
- Scopes allowlist (enforced): `compliance`, `supplier`, `onboarding`, `contract`, `platform`, `providers`, `ui`, `db`, `infra`, `auth`, `i18n`, `deps`
- Subject max length 80 chars
- Body mandatory when type is `feat` or `refactor`

### 5.2 Husky hooks — `wonow/.husky/`

- `commit-msg` — runs commitlint; blocks invalid commit
- `pre-commit` — `pnpm lint:fix` + `pnpm format:fix` + `pnpm typecheck` (staged only via lint-staged)
- `pre-push` — `pnpm test:affected` (Vitest changed-files mode)
- No `--no-verify` bypass — AGENTS.md rule 9

### 5.3 Branch naming — `wonow/.husky/pre-push`

- Validates: `^(feat|fix|refactor|chore|docs|test|perf)/won-\d+-[a-z0-9-]+$`
- Exception: `main`
- Error message points to `docs/engineering/branch-strategy.md`

### 5.4 PR template — `.github/pull_request_template.md`

Sections:

- `## Linear` — `Closes WON-XYZ` (mandatory)
- `## Summary` — 1-3 bullets on what changed and why
- `## Module(s) touched` — checkbox of all 10 modules + Platform
- `## Type` — checkbox feat/fix/refactor/etc.
- `## Canonical checklist`:
  - [ ] Tests added/updated (`test-architecture.md`)
  - [ ] Logs do not expose PII (`logging-observability.md`)
  - [ ] RLS covered if DB touched (`rls-security-patterns.md`)
  - [ ] Anti-patterns verified (`anti-patterns.md` + relevant `vercel-react-best-practices`)
  - [ ] Docs updated if pattern changed (`architecture-patterns.md`, `anti-patterns.md`)
  - [ ] ADR created if new architectural decision (`docs/adr/`)
- `## Screenshots` — mandatory for UI changes (generated via agent-browser or gstack)
- `## Audit trail impact` — confirms audit_log behavior change (mandatory if Module 1 touched)

### 5.5 CI — `.github/workflows/`

- `commitlint.yml` — runs on PRs validating all commits in range
- `quality.yml` — typecheck + lint + format + test (reusable)
- Deploy not covered yet (Vercel native integration)

### 5.6 Commit signing (pending decision)

- **Proposed default:** GPG/SSH signed commits opt-in day 1
- Config instructions in `wonow/AGENTS.md` as local setup requirement
- Rationale: investor audit + Schulz (B3-listed) enterprise posture
- Reversible if team friction > value

## Section 6 — Governance + Evolution

### 6.1 Ownership frontmatter

Every doc in `docs/engineering/` and `docs/standards/` gets YAML frontmatter:

```yaml
---
owner: cpto | head-eng | shared
status: active | draft | deprecated
last_reviewed: 2026-04-13
review_cadence: quarterly | on-change | milestone
linked_planning: .planning/PROJECT.md#key-decisions | .planning/REQUIREMENTS.md#COMP-DATA-01
---
```

- `owner` approves PRs changing the doc
- `last_reviewed` forces revision when `review_cadence` expires
- `linked_planning` is reverse anchor: `.planning/` change forces doc verification

### 6.2 Planning ↔ engineering sync

- `/gsd-transition` and `/gsd-complete-milestone` gain step: "Verify docs in `docs/engineering/` with `linked_planning` pointing to changed `.planning/` sections"
- Alert when requirement changes (e.g., COMP-ERR-01 updates error registry) and the pattern doc (`data-provider-patterns.md`) is out of sync

### 6.3 Anti-pattern evolution

- `anti-patterns.md` begins with hypotheses marked `status: hipótese`
- First PR that confirms/refutes a hypothesis updates status to `confirmed in PR #N` or `revoked in PR #N`
- New code-emerged anti-patterns become `confirmed in PR #N` entries
- `/retro` weekly checks for new anti-patterns to document

### 6.4 Solution knowledge base activation

- `docs/solutions/` starts empty with README
- Rule: **every P1/P2 bug fix taking >2h for diagnosis** generates entry with frontmatter YAML
- Before debugging new bug: grep `docs/solutions/` mandatory
- `/investigate` and `/gsd-debug` gain step "check solutions KB first"

### 6.5 ADR protocol

- `docs/adr/README.md` defines when to create ADR:
  - Decision contradicting existing pattern
  - External library/service choice
  - Decision with >1 week reversal cost
- Template: Context / Decision / Consequences / Alternatives / Status
- Sequential numbering
- 6 retroactive ADRs populated from `.planning/PROJECT.md > Key Decisions`

### 6.6 Evolution triggers

| Doc | Trigger |
|-----|---------|
| `architecture-patterns.md` | on-change (new canonical pattern) |
| `data-provider-patterns.md` | milestone (new provider) |
| `anti-patterns.md` | on-change (new hypothesis or confirmation) |
| `commit-conventions.md` + `branch-strategy.md` | quarterly |
| `logging-observability.md` | on-change + pre-investor audit |
| `rls-security-patterns.md` | on-change + SOC 2 prep audit |
| `test-architecture.md` | milestone |

### 6.7 Diff visibility

- Any PR altering `docs/engineering/`, root `AGENTS.md`, or `CLAUDE.md` gets label `docs-foundation`
- PR template checklist adds: "owner approved engineering doc change"

---

## Success Criteria

**This foundation is "done" when:**

1. All 11 `docs/engineering/` docs exist with content scoped per outline
2. All 13 subtree `AGENTS.md` files expanded with Wonow additions section
3. Root `AGENTS.md` reduced to ~350 lines as router
4. Root `CLAUDE.md` reduced to ~150 lines as Claude overlay
5. commitlint + husky + PR template + GitHub Actions CI active
6. First dry-run commit with invalid format is blocked locally
7. First dry-run PR without Linear reference is flagged by template checklist
8. 6 retroactive ADRs committed
9. `docs/solutions/` README explaining activation criteria
10. `/gsd-transition` and `/gsd-complete-milestone` flow updated to verify `linked_planning` sync

**Explicitly NOT in success criteria:**

- Zero anti-patterns — foundation is framework, anti-patterns emerge from first code
- Fully populated solution knowledge base — starts empty
- ADRs beyond the 6 retroactive ones — emerge as decisions are made
- Next.js/Makerkit app running — code is out of scope for this spec

## Sequencing

Proposed execution order (detailed plan via `superpowers:writing-plans`):

1. Create `docs/` directory skeleton (empty docs with frontmatter)
2. Write `docs/engineering/commit-conventions.md` + `branch-strategy.md` first (unblocks every other commit)
3. Wire commitlint + husky + PR template (so subsequent commits are validated)
4. Redesign root `AGENTS.md` + `CLAUDE.md`
5. Write remaining `docs/engineering/` docs in parallel where independent
6. Write `docs/standards/system-design-template.md` + `docs/reference/browser-tooling.md`
7. Write 6 retroactive ADRs
8. Write `docs/solutions/` README + template
9. Expand 13 subtree `AGENTS.md` files
10. Add GitHub Actions CI workflows
11. Verify: dry-run commit, dry-run PR, grep sanity checks, link validation

## References

**Skills:**

- `vercel-react-best-practices` — 69 rules across 8 categories for React/Next.js
- `web-design-guidelines` — Vercel Web Interface Guidelines
- `agent-browser` — browser automation CLI
- `superpowers:writing-plans` — next skill after this spec

**MCP:**

- `context7` — library docs (Makerkit, Supabase, Drizzle, Next.js, React, Resend)

**Planning canon:**

- `.planning/PROJECT.md` — product identity, layers, key decisions
- `.planning/REQUIREMENTS.md` — module map, requirement IDs
- `.planning/research/ARCHITECTURE.md` — architecture patterns, state machines
- `.planning/research/SUMMARY.md` — current build reading

**SQA reference (for adaptation, not copying):**

- SQA root `AGENTS.md` — structure inspiration for service catalog, architectural pattern naming, testing toolchain table, commit standards
