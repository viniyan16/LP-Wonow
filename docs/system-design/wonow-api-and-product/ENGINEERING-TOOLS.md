---
owner: cpto
status: proposed (nothing installed by this doc)
date: 2026-04-20
scope: tooling selection to SUSTAIN enterprise-tier load (20k–30k suppliers/tenant) for Milestone v2.0 Supplier-First Wedge MVP
upstream_canon:
  - docs/engineering/test-architecture.md
  - docs/engineering/background-jobs-patterns.md
  - docs/engineering/data-provider-patterns.md
  - docs/engineering/rls-security-patterns.md
  - docs/engineering/logging-observability.md
  - .planning/research/STACK.md
---

# Engineering Tools — Sustain Enterprise Load

Tool selections for the enterprise-tier Supplier-First Wedge. **Nothing in this document is installed.** Every entry is one of three statuses:

- **proposed** — recommended for Milestone v2.0 execution; needs user acceptance before any install PR.
- **accepted** — already canonical in `AGENTS.md > Stack Baseline` or `STACK.md`; repeated here for traceability.
- **rejected** — evaluated and explicitly not selected, with rationale.

Canonical stack (from `AGENTS.md > Stack Baseline`) is locked: any tool below is additive and sits alongside the locked stack, not in place of it.

## Tool-selection flow

```mermaid
graph LR
    A["Bottleneck identified<br/>(ARCHITECTURE.md §e)"] --> B{"Covered by<br/>canonical stack?"}
    B -->|yes| C["accepted<br/>(canonical)"]
    B -->|no| D{"Option has cited<br/>evaluation?"}
    D -->|yes| E{"Cost + fit OK?"}
    D -->|no| F["reject (insufficient evidence)"]
    E -->|yes| G["proposed"]
    E -->|no| H["reject (cost/fit)"]
    G --> I["User acceptance<br/>+ ADR if crosses canon"]
    I --> J["install PR in later commit"]
```

---

## 1. Load testing — model enterprise-scale traffic before pilot

### Option: `k6` (Grafana Labs)

- **Why:** TypeScript-native scripting (matches team language); protocol-agnostic (HTTP + gRPC + WebSocket if we ever need it); scenario DSL fits batch-scan flows; can replay CSV of 25k CNPJs as input array.
- **Fit with Wonow:** can drive `/api/compliance/batch` at scale, simulate chunked queue consumption, assert p95/p99 targets from `ARCHITECTURE.md > §f`.
- **Alternative:** `Artillery` (JS-native, similar scope), `Gatling` (JVM — language mismatch for team), `Locust` (Python — language mismatch).
- **Cost:** OSS free; Grafana Cloud k6 paid tier starts `$29/mo` per user (not needed for MVP — local runner sufficient).
- **Decision status:** **proposed**.

### Option: supplier-scan custom harness in Vitest

- **Why:** a single Vitest script can simulate a 25k-row scan by mocking all four providers (MSW fixtures per `data-provider-patterns.md > Integration test harness`) and exercising the real chunking path; measures real wall-clock and Active CPU.
- **Fit with Wonow:** same repo, same types, same coverage measurement; runs in CI for regression.
- **Alternative:** JMeter, Gatling — heavier, external JVM.
- **Cost:** $0 (already in stack, `STACK.md`).
- **Decision status:** **proposed** (complements k6 for internal runs).

---

## 2. Query analysis — verify RLS plan on 25k-row supplier tables

### Option: `supabase-cli` + `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` + `pg_stat_statements`

- **Why:** captures real plans under RLS session; `pg_stat_statements` surfaces top-N slow queries per tenant; both are already enabled on Supabase Pro.
- **Fit with Wonow:** essential for verifying `ARCHITECTURE.md > §g.6 Keyset pagination + targeted supplier-list indexes` deltas, and for catching the `has_role_on_account` subplan regression at 25k rows.
- **Alternative:** pganalyze ($99/mo starter), Percona PMM (self-host).
- **Cost:** $0 (Supabase Pro default).
- **Decision status:** **accepted** (already available).

### Option: `pganalyze` (hosted)

- **Why:** automated slow-query capture + index suggestions + plan regressions across releases.
- **Fit with Wonow:** useful post-pilot when multi-tenant traffic creates long-tail regressions.
- **Alternative:** manual `pg_stat_statements` + ad-hoc EXPLAIN (free).
- **Cost:** `$99/mo` starter tier.
- **Decision status:** **rejected for MVP** (complexity not justified pre-PMF; free tooling covers enterprise pilot).

---

## 3. RLS profiling — two-tenant isolation at scale

### Option: pgTap in `apps/web/supabase/tests/database/`

- **Why:** canonical per `rls-security-patterns.md > pgTap tests for RLS` and `apps/web/supabase/AGENTS.md > Testing`. Tests authenticate as two synthetic users under different `account_id` and assert isolation.
- **Fit with Wonow:** mandatory per DR-PLAT-08 (domain rule).
- **Alternative:** hand-rolled Vitest integration tests against Supabase local — lacks the SQL-in-assertion ergonomics of pgTap.
- **Cost:** $0.
- **Decision status:** **accepted** (canonical).

### Option: `supabase db lint` / rules-engine for RLS audit (proposed custom CI script)

- **Why:** static assertion that every table in `public` has RLS enabled and at least one policy. Guards against DR-PLAT-01 drift (table ships without RLS).
- **Fit with Wonow:** catches the Hard Rule #13 class of regression before merge.
- **Alternative:** code review only (error-prone at the rate v2.0 will ship tables).
- **Cost:** $0 (internal script).
- **Decision status:** **proposed** (scaffold during Phase 6).

---

## 4. Queue observability — Vercel Queues + HITL queue depth

### Option: Vercel Observability runtime logs + PostHog events (`background-jobs-patterns.md > Observability`)

- **Why:** canonical transport split; `job.started`, `job.completed`, `job.failed`, `job.retried`, `hitl.review.assigned`, `hitl.review.resolved`, `hitl.review.escalated` already enumerated.
- **Fit with Wonow:** drives bottleneck #1 HITL queue depth dashboard + ADR 0001 migration trigger metrics.
- **Alternative:** OpenTelemetry export to Grafana Cloud, Honeycomb. Adds vendor sprawl; not justified at pilot scale.
- **Cost:** within Vercel Pro + PostHog tiers (per `STACK.md`).
- **Decision status:** **accepted** (canonical).

### Option: HITL queue depth dashboard tile (proposed custom Server Component)

- **Why:** `hitl.queue_depth{tenant}` and `hitl.oldest_seconds{tenant}` metrics are canonical per `ARCHITECTURE.md > §11.7`; surfacing them on the admin dashboard per tenant lets operators watch migration-trigger distance.
- **Fit with Wonow:** direct read against `public.compliance_review_queue` + materialized rollup.
- **Alternative:** read-only PostHog dashboard (loses tenant-scoped filtering).
- **Cost:** $0 (internal).
- **Decision status:** **proposed**.

---

## 5. Cost attribution per tenant — provider spend governance

### Option: `public.tenant_api_costs` table + nightly rollup cron

- **Why:** canonical per `.planning/research/ARCHITECTURE.md > §11.7`. Every `DataProvider<>.fetch` emits cost metadata; rollup aggregates per `(account_id, provider, period_date)`; dashboard tile surfaces spend vs budget per tenant.
- **Fit with Wonow:** directly addresses bottleneck #8 (SERPRO unit cost unknown → budget surprise). `ARCHITECTURE.md > §g.9`.
- **Alternative:** PostHog custom property aggregation (loses SQL query flexibility), Grafana (vendor sprawl).
- **Cost:** $0 (internal table + cron).
- **Decision status:** **proposed** (materialize during Phase 7 alongside DataProvider work).

### Option: Infracost or similar deploy-time cost insight

- **Why:** projects Terraform / infra cost per PR.
- **Fit with Wonow:** Vercel + Supabase infra is not Terraform-managed; Infracost does not cover managed SaaS billing.
- **Alternative:** `vercel env` + Supabase billing dashboard manual review.
- **Cost:** Infracost OSS free, Infracost Cloud paid.
- **Decision status:** **rejected** (no Terraform surface to evaluate).

---

## 6. Data-provider mocking + contract tests

### Option: MSW (Mock Service Worker) fixtures under `packages/providers/__fixtures__/`

- **Why:** canonical per `data-provider-patterns.md > Integration test harness`. One fixture per canonical scenario (`success`, `402`, `429`, `timeout`, `schema drift`, `captcha`). Versioned by upstream schema version.
- **Fit with Wonow:** direct match with `DataProvider<>` contract; enables CI contract tests against the error registry (DR-COMP-05, DR-COMP-09).
- **Alternative:** Nock (HTTP-only, less flexible), WireMock (JVM).
- **Cost:** $0 (OSS, already in MVP stack per `STACK.md`).
- **Decision status:** **accepted** (canonical).

### Option: Contract test suite in CI driven by Zod schema fixtures

- **Why:** every provider's upstream payload has a versioned Zod schema; CI parses golden fixtures and runtime payloads against the schema; drift fires `UpstreamSchemaDriftError` before deploy.
- **Fit with Wonow:** defense-in-depth for DR-COMP-09.
- **Alternative:** Pact-based consumer-driven contract tests (overkill for HTTP REST APIs at this stage).
- **Cost:** $0 (internal, Zod already in stack).
- **Decision status:** **proposed**.

---

## 7. Synthetic tenant seeding — 25k-supplier factory

### Option: custom Vitest-driven seeder under `apps/web/supabase/seed/enterprise-tenant.ts`

- **Why:** deterministic factory that writes one synthetic `account_id`, 25k supplier rows with realistic CNPJ distribution (valid + random + duplicates + edge cases), 125k+ homologation document stubs, 7k+ contract rows, canonical findings distribution. Seeds into Supabase local stack for load / perf / UX testing.
- **Fit with Wonow:** required for running the k6 and Vitest-harness scenarios in §1; required for `g.5` audit-log partition tests; required for §3 RLS regression at scale.
- **Alternative:** `faker-js` only (no Wonow-shaped schema knowledge), `snaplet` ($49/mo; overkill for seed-only use case).
- **Cost:** $0 (internal).
- **Decision status:** **proposed** (Phase 6 deliverable).

### Option: `@brazilian-utils/brazilian-utils` for CNPJ generation

- **Why:** canonical per `STACK.md > Brazil-Specific Libraries`. Handles CNPJ/CPF/CEP validation + formatting + valid-sample generation for seed data.
- **Fit with Wonow:** direct match.
- **Alternative:** none better in the Brazilian-utils space.
- **Cost:** $0 (OSS).
- **Decision status:** **accepted** (already selected in `STACK.md`).

---

## 8. LGPD data-subject replay — end-to-end subject-access tests

### Option: custom Playwright E2E under `apps/e2e/lgpd/`

- **Why:** PLAT-06 requires data-subject request flow end-to-end. Playwright test exercises admin UI → queue processing → export / deletion package → audit_log row → retention-class enforcement. Canonical per `ARCHITECTURE.md > §11.6 Data subject rights`.
- **Fit with Wonow:** required for Release Criterion #7 (`PRD.md > Release criteria`).
- **Alternative:** manual test checklist (error-prone for 4-stage DSR flow), Cypress (duplicate of Playwright in stack).
- **Cost:** $0 (Playwright canonical per `STACK.md`).
- **Decision status:** **proposed**.

### Option: `dsr_requests` table state-machine fixture suite (Vitest)

- **Why:** unit-level assertion that the DSR state machine (`pending → collecting → ready → delivered/deleted`) transitions correctly under every permutation of retention-class obligations (audit_log stays 7y even when subject requests deletion).
- **Fit with Wonow:** complements E2E with fast unit coverage.
- **Alternative:** none — this is a Wonow-specific concern.
- **Cost:** $0.
- **Decision status:** **proposed**.

---

## 9. Homologation document fixture generator

### Option: custom fixture generator under `apps/web/supabase/seed/homologation-docs.ts`

- **Why:** realistic document fixture set per vertical (CND Federal, CRF FGTS, CND Trabalhista, seguros, ANVISA / NR / MAPA licenses), with synthetic PDFs `500 KB – 5 MB` and realistic `expires_at` distribution across `VALID / EXPIRING_SOON / EXPIRED / RENEWED` buckets. Seeds Supabase Storage with `account_id/` path prefix.
- **Fit with Wonow:** required for k6 + Vitest harness to exercise bottleneck #6 (storage-metadata scan) and DR-ONBD-02 lifecycle transitions.
- **Alternative:** `faker-js` + hand-written PDF generators per certidão type (more upfront work), public-sample PDFs (legal risk around bundling real scans).
- **Cost:** $0 (internal).
- **Decision status:** **proposed**.

### Option: `@react-pdf/renderer` for synthetic PDF generation

- **Why:** already canonical for Risk Report generation (`STACK.md`); component-based PDF generation fits synthetic fixture generation (each certidão type → one React component).
- **Fit with Wonow:** exact match.
- **Alternative:** Puppeteer HTML → PDF (heavy), PDFKit low-level (more code).
- **Cost:** $0 (canonical).
- **Decision status:** **accepted** (reuse).

---

## 10. Miscellaneous — tools already locked

Canonical from `AGENTS.md > Stack Baseline` + `STACK.md`; repeated for traceability:

| Concern | Tool | Status | Source |
|---------|------|--------|--------|
| Unit + integration testing | Vitest | accepted | `STACK.md > Testing baseline` |
| E2E testing | Playwright | accepted | `STACK.md` |
| External API mocking | MSW | accepted | `data-provider-patterns.md` |
| ORM (selective) | Drizzle | accepted | `AGENTS.md > Stack Baseline` |
| DB + auth + storage | Supabase sa-east-1 | accepted | canon |
| Schedules | Vercel Cron | accepted | ADR 0001 |
| Fan-out | Vercel Queues | accepted | ADR 0001 |
| Long-running batch | Fluid Compute | accepted | ADR 0001 |
| Cache + rate-limit + idempotency | Upstash Redis | accepted | canon |
| Email | Resend + React Email | accepted | canon |
| Product analytics + errors + flags | PostHog | accepted | canon |
| Infra obs | Vercel Observability | accepted | canon |

## Tools explicitly rejected for MVP v2.0

| Tool | Category | Reason |
|------|----------|--------|
| pganalyze | Query analysis | `$99/mo`; free tooling covers pilot |
| Infracost | Cost attribution | no Terraform surface |
| Snaplet | Tenant seeding | `$49/mo`; custom factory is fit-for-purpose |
| Datadog / New Relic | APM | vendor sprawl; PostHog + Vercel Obs cover MVP |
| Elasticsearch | Search | canonical deny per `STACK.md > Do NOT Use` |
| Clerk | Auth | canonical deny per `STACK.md > Do NOT Use` |
| LangChain.js | AI | canonical deny per `STACK.md > Do NOT Use` |
| Prisma | ORM | canonical deny per `STACK.md > Do NOT Use` |

## Proposed-tool summary (for user acceptance)

| # | Tool / script | Purpose | Status | Cost |
|---|---------------|---------|--------|------|
| 1 | `k6` load testing | model enterprise-scale traffic | proposed | $0 (local) |
| 2 | Vitest supplier-scan harness | internal load + regression | proposed | $0 |
| 3 | RLS static audit script (CI) | catch DR-PLAT-01 drift | proposed | $0 |
| 4 | HITL queue depth dashboard tile | bottleneck #1 visibility | proposed | $0 |
| 5 | `tenant_api_costs` table + rollup | provider spend governance | proposed | $0 |
| 6 | Zod contract-test suite | DR-COMP-09 enforcement | proposed | $0 |
| 7 | Enterprise-tenant seeder (25k suppliers) | load + RLS + partition tests | proposed | $0 |
| 8 | LGPD DSR Playwright E2E | Release Criterion #7 | proposed | $0 |
| 9 | DSR state-machine fixture suite | DSR unit coverage | proposed | $0 |
| 10 | Homologation doc fixture generator | bottleneck #6 + DR-ONBD-02 coverage | proposed | $0 |

All proposed-tool work fits inside Phase 6 (Platform Integration Foundations — `ROADMAP.md`) and Phase 7 (Compliance Rules Engine v0) delivery surface; none require net-new vendor contracts.

---

*Engineering tooling selection authored 2026-04-20. Nothing installed. User acceptance required before install PR.*
