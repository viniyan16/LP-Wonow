---
owner: cpto
status: draft
date: 2026-04-20
scope: Product requirements for Milestone v2.0 Supplier-First Wedge MVP at enterprise tenant scale (20k–30k suppliers)
upstream_canon:
  - .planning/PROJECT.md
  - .planning/REQUIREMENTS.md
  - .planning/ROADMAP.md
  - .planning/research/PITFALLS.md
  - .planning/research/BENCHMARK_PARITY.md
---

# Product Requirements — Supplier-First Wedge at Enterprise Tenant Scale

## Problem

Brazilian mid-market and lower-enterprise manufacturing companies (`500–3,500+` employees, `R$200M–R$2.5B` revenue) centralize procurement across divisions and manage `20,000–30,000` active suppliers in their ERP. Supplier qualification, compliance evidence collection, and homologation decisions currently happen in (a) spreadsheets, (b) manual portal lookups across CEIS/CNEP/Receita/TST/OFAC, (c) point tools (e.g., Lincana) that the compliance teams report as underperforming, and (d) email chains for document requests and status changes. The result: expired certidões get through; QSA-overlap fraud (related entities recreating CNPJs to hide a dirty record — Schulz-identified pain point per `REQUIREMENTS.md` COMP-DATA-12) is invisible without cross-tenant search; contracts get paid past expiry; homologation cycle time is week-to-month class rather than hour class.

Wonow's supplier-first wedge is a single-tenant operating surface that replaces the spreadsheet + manual-portal loop with: CSV import → provider-agnostic compliance scan with rules-engine decision → HITL review queue → homologation workspace with document lifecycle → continuous monitoring → contract expiry alert — at a volume that holds up when the first customer's supplier base is `25k` rows, not `500`.

## ICP (Ideal Customer Profile) — enterprise-tier GTM anchor

This PRD is scoped to the enterprise-tier design partner: Schulz-class mid-to-upper mid-market manufacturing. This is **above** the canonical ICP ceiling (500–2,000 employees, 200–2,000 suppliers) per `PROJECT.md > ICP`; it is a deliberate design-partner exception governed by the 2026-04-12 enterprise-pull rule (`PROJECT.md > Key Decisions`).

| Axis | Design-partner profile | Canonical mid-market ICP (reference only) |
|------|------------------------|--------------------------------------------|
| Employees | `3,000–5,000` | `500–2,000` |
| Revenue | `R$2–3B` | `R$200M–R$2B` |
| Active suppliers | `20,000–30,000` | `200–2,000` |
| ERP | TOTVS Protheus centralized + parallel spreadsheets | TOTVS Protheus / SAP B1 |
| Compliance team | `2–4` people (Jurídico + Controladoria) | `0–2` (usually shared with procurement/legal) |
| Decision maker | CFO / Diretor de Compras / Diretor Jurídico | CFO / Diretor de Compras |
| Vertical | Industrial manufacturing (Schulz: compressors + automotive casting) | Construção / Pharma / Alimentos / Fornecedores de governo / Industrial PE-backed |
| Priority pain | Lincana underperforming on homologation; `MEETING_SCHULZ_2026-04-20.md > §2.4` | QSA fraud, expired docs, unverified compliance |

**Platform/API ICP (Milestone v2.1+, not this PRD):** horizontal — any Brazilian company needing compliance intelligence via API; deliberately outside Milestone v2.0 scope per `PROJECT.md > Key Decisions` (2026-04-17 RegTech+API row).

## Success metrics

**Gate 1 — Technical MVP (required for pilot acceptance):**

| Metric | Target | Source |
|--------|--------|--------|
| CSV import 25k rows, end-to-end | p95 < 120 s | `ARCHITECTURE.md > §f` |
| Initial batch scan of 25k suppliers | completes within 6 h overnight window | `ARCHITECTURE.md > §f` |
| Single-scan e2e (cache cold, 4 providers) | p95 < 15 s | `REQUIREMENTS.md` COMP-WF-02 + `§f` |
| HITL queue traversed for ≥ 5 low-confidence decisions with reviewer resumption | pass | `ROADMAP.md > Gate 1 #4` |
| Rules engine fires correctly on 50+ real supplier CNPJs (manual audit by Rhauane) | 100% expected rule-firing distribution | `ROADMAP.md > Gate 1 #3` |
| Compliance decision confidence < 0.7 → HITL routing rate | 100% | `REQUIREMENTS.md` COMP-WF-06 |
| Audit log writes (decision + findings) per scan | ≥ 1 per decision | `REQUIREMENTS.md` COMP-AUD-01 |
| Provider-call cost attribution per tenant visible in dashboard | pass | `ARCHITECTURE.md > §g.9` |
| Supplier list page at 25k rows | p95 < 500 ms | `§f` |

**Gate 2 — Commercial validation (product-market signal, post-Gate 1):**

| Metric | Target | Source |
|--------|--------|--------|
| Paying customer runs end-to-end on ≥ 200 supplier CNPJs in first billing month (≥ 20% touching HITL) | pass | `ROADMAP.md > Gate 2` |
| Customer signs renewal or expansion LOI before end of pilot | pass | `ROADMAP.md > Gate 2` |
| Rhauane confirms no manual rules-tuning intervention for 2 consecutive weeks | pass | `ROADMAP.md > Gate 2` |

## In scope (Milestone v2.0 MVP v0, per `ROADMAP.md > Coverage` post-C3)

Exactly the 20 distinct module requirements named in canon — no additions, no substitutions.

**MOD 1 — Compliance Intelligence (16 reqs):**

- `COMP-DATA-01`, `COMP-DATA-02`, `COMP-DATA-03`, `COMP-DATA-09`, `COMP-DATA-10`, `COMP-DATA-11`
- `COMP-RULE-01`, `COMP-RULE-02`, `COMP-RULE-03`, `COMP-RULE-04`, `COMP-RULE-05`
- `COMP-WF-01`, `COMP-WF-02`, `COMP-WF-03`
- `COMP-AUD-01`
- `COMP-ERR-01`

Plus in-phase upgrade per `ROADMAP.md > Phase 7`: `COMP-WF-06` (HITL routing + 48h escalation) pulled into Phase 7 — internal MVP-v0 count remains 20 per canon.

**MOD 2 — Supplier Management (2 reqs):**

- `SUPP-01` (supplier database)
- `SUPP-02` (CSV import)

**MOD 3 — Supplier Onboarding & Homologation (1 req):**

- `ONBD-01` (internal homologation workspace)

**MOD 7-slim — Contract Expiry Control (1 req):**

- `CNTR-SLIM-01` (contract upload with manual field entry)

**Cross-cutting integration workstreams:**

- `GLUE-B` — cross-context event model (SupplierRiskChanged, HomologationStateChanged, ContractExpiryApproaching)
- `GLUE-C` — audit trail cross-join (shared `public.audit_log` consumed by COMP-AUD-01 + ONBD-01 + CNTR-SLIM-01)

**Inherited Platform foundations (from Milestone v1.0):**

- `PLAT-01` (multi-tenant RLS, `account_id` primitive)
- `PLAT-02` (Auth + RBAC: admin / reviewer / viewer)
- `PLAT-04` (portfolio dashboard)

**Platform deltas required by enterprise scale but not new reqs (implementation under Phase 6):**

- Materialize `public.audit_log` with monthly RANGE partitioning (`ARCHITECTURE.md > §g.5`).
- Materialize `public.feature_flags_cache` (canonical per `PLAT-08` but table not yet in schema per `apps/web/AGENTS.md > Wonow additions`).
- Materialize `public.dead_letter_queue` (canonical per `background-jobs-patterns.md > Retry`).
- Materialize `public.tenant_api_costs` (called out in `.planning/research/ARCHITECTURE.md > §11.7`).
- Materialize `public.batch_scans` and `public.batch_imports` progress tables (proposed per `ARCHITECTURE.md > §g.4, §g.8`).

## Out of scope (stays LATER per canon)

These do NOT appear in any flow, SLO, cost line, or test case in Milestone v2.0.

| Module / req | Tag | Canon reference |
|--------------|-----|-----------------|
| `INTK-01/02/03/04/06` (MOD 5 Intake-to-Procure partials) | LATER (reverted 2026-04-20 C3) | `REQUIREMENTS.md` lines 145–157, `PROJECT.md` line 450 |
| `INTK-05` (budget control) | LATER | `REQUIREMENTS.md` line 155 |
| `AP-01/02` (MOD 8 AP partials) | LATER (reverted 2026-04-20 C3) | `REQUIREMENTS.md` line 200–201 |
| `AP-03/04/05` (tax verification, payment approval, PIX/Boleto) | LATER | `REQUIREMENTS.md` lines 202–204 |
| MOD 6 Sourcing (all SRCE-* reqs) | LATER | `REQUIREMENTS.md` lines 160–167 |
| MOD 7-full Contract Management (all CNTR-01..04) | LATER | `REQUIREMENTS.md` lines 183–190 |
| MOD 4 Spend Insights Add-On (all SPND-*) | LATER | `REQUIREMENTS.md` lines 134–141 |
| MOD 9 Integration Ecosystem Add-On (all INTG-*) | LATER (INTG-02 flagged as potential NEXT post-pilot) | `REQUIREMENTS.md` lines 208–218 |
| MOD 10 AI Agents Add-On (all AI-*) | LATER | `REQUIREMENTS.md` lines 222–233 |
| Remaining MOD 1 reqs past MVP-v0 (COMP-DATA-04/05/06/07/08/12, COMP-RULE-06, COMP-WF-04/05, COMP-AUD-02, COMP-RPT-01/02/03) | NOW tag, but deferred to later product milestones | `REQUIREMENTS.md > Coverage` |
| Remaining MOD 2 reqs (SUPP-03..08) | NOW tag, deferred past MVP-v0 | same |
| Remaining MOD 3 reqs (ONBD-02/03/04; ONBD-05 is LATER) | NOW tag, deferred past MVP-v0 | same |
| Remaining MOD 7-slim reqs (CNTR-SLIM-02/03) | NOW tag, deferred past MVP-v0 | same |
| Global Payments, Vendor Cards, Mobile, Multi-country, Custom ML, Virtual Cards | OUT-OF-SCOPE permanent | `REQUIREMENTS.md > Out of Scope` |

## Constraints

- **Stack is locked to canon:** Next.js 16 App Router + Makerkit + Supabase `sa-east-1` + Drizzle (selective) + Vercel Pro + Upstash Redis + Resend + PostHog + Vercel Observability (`AGENTS.md > Stack Baseline`, `STACK.md`). No alternative stacks proposed.
- **Background infra is Vercel-native** (Cron + Queues + Fluid Compute) with Inngest as the **documented migration target** (`ADR 0001`). Migration is not pre-executed; trigger is CPTO judgment post-2026-04-17 (`PROJECT.md > Key Decisions`).
- **No Edge Functions** in this design (per `session-context` knowledge update — Fluid Compute is the default).
- **Tenancy primitive is `account_id`** everywhere (Makerkit team account). Planning terms `organization_id` / `workspace_id` map to `account_id` in implementation — `packages/supabase/AGENTS.md`, `rls-security-patterns.md#tenant-mapping-critical`.
- **Data provider layer is provider-agnostic** (`DataProvider<TRequest, TResponse>` interface per `data-provider-patterns.md`). No single-vendor lock-in in design or copy. `DATA_PROVIDERS.md` provisional selection: SERPRO CNPJ + Portal da Transparência (CEIS/CNEP) + CNJ DataJud + OFAC file sync.
- **Team capacity is `~1.75 FTE`** (Luiz 1.0, Vinicius Yan 0.5, Rhauane 0.25 SME — `ROADMAP.md` line 49).
- **Target pilot timeline 12–16 weeks** post Phase 6 start (`ROADMAP.md` line 49).
- **LGPD retention classes enforced at ingestion** (`rls-security-patterns.md > PII retention`): raw provider payloads 30 days, findings/decisions 7 years, documents 7 years post-archive, audit 7 years.
- **RLS is primary enforcement; app-layer checks are defense-in-depth** (`architecture-patterns.md#rls-first-data-access`).
- **User-facing strings PT-BR via `Trans`** (`apps/web/AGENTS.md > Wonow additions`, `docs/engineering/ui-patterns.md`).
- **Dependency hard blockers before Phase 6 opens:** (1) Milestone v1.0 Phase 4 + 5.1 verification closed; (2) `DATA_PROVIDERS.md` provider lock confirmed (Phase 7 cannot start without this).

## Assumptions (flagged — do not treat as canon)

Every assumption below is an input to the load model in `ARCHITECTURE.md > §c`. All are subject to measurement during the pilot.

| # | Assumption | Flag |
|---|------------|------|
| 1 | Supplier risk-tier distribution 60/25/10/5 (LOW/MED/HIGH/CRIT) | `[UNVERIFIED]` — measure 30 days into pilot |
| 2 | Cache hit ratio 60–70% at steady state (post initial scan) | `[UNVERIFIED]` — measure from Upstash hit metrics |
| 3 | HITL rate 10–15% of scans | `[UNVERIFIED]` — depends on rule sensitivity |
| 4 | Average homologation document size `~1 MB` | `[UNVERIFIED]` — Brazilian certidões vary widely |
| 5 | 5–10 active Wonow operators per enterprise tenant | `[UNVERIFIED]` — Schulz team sizing |
| 6 | Contract-covered supplier ratio 28–40% | `[UNVERIFIED]` |
| 7 | SERPRO CNPJ cost `R$0.05–0.15/query` at 25k/month sustained | `[UNVERIFIED]` — sales quote required |
| 8 | 2–4 concurrent HITL reviewers per tenant | `[UNVERIFIED]` — product decision on pooling |

## Non-goals

- Replacing the customer's ERP (`PROJECT.md > Product principles` — "nobody this size is switching ERP").
- Replacing the customer's intake / requisition flow (`PROJECT.md > Key Decisions` C3 — no customer appetite per Schulz evidence).
- Replacing AP / 3-way match or NF-e processing (same, C3).
- Public API (that is Milestone v2.1, not v2.0 — `ROADMAP.md` line 120).
- Supplier self-service portal (ONBD-05 is LATER).
- Risk Report PDF self-serve trial (COMP-RPT-03 is LATER).
- Multi-country compliance, mobile app, virtual cards, global payments (permanent OUT-OF-SCOPE).
- Generic BPM / workflow builder (permanent OUT-OF-SCOPE per `REQUIREMENTS.md > Out of Scope`).

## Release criteria (Phase 9 commercial gate)

Pilot is release-ready when **all** of the following hold, verified on the enterprise design partner's production environment.

1. Technical Gate 1 success metrics (§Success metrics) all met, measured for 30 days post-deploy.
2. Cost envelope (`ARCHITECTURE.md > §h`) validated against real billed amounts; deviation from projection explained in a written post-mortem (accept or re-scope).
3. All Platform deltas (`§In scope > Platform deltas`) shipped, with pgTap RLS tests on every new table (`supabase/AGENTS.md > Wonow additions`).
4. Audit-log partition + archival pattern (`ARCHITECTURE.md > §g.5`) operational.
5. HITL reviewer-pool pattern (`§g.1`) operational; queue depth monitored; ADR 0001 migration decision either deferred with written CPTO sign-off or migration work scheduled.
6. DataProvider error taxonomy (`COMP-ERR-01`) has zero "silent fallback to PASSED" paths (verified via code review + targeted failure tests).
7. LGPD retention enforcer cron runs nightly with zero incidents; `audit_log` never deleted by retention cron (guard in migration per `rls-security-patterns.md`).
8. Observability alerts from `docs/engineering/logging-observability.md` wired: BigDataCorp/SERPRO 402 / payment_required (if applicable), scraper consecutive failures, HITL backlog > 24h, retention job failure, upstream schema drift, cron missed (dead-man switch).
9. PT-BR strings verified end-to-end via `Trans` (`apps/web/AGENTS.md > Wonow additions`).
10. Documented rollback path per `ROADMAP.md > Rollback trigger` (if DATA_PROVIDERS selection fails, Approach D: skateboard + services bridge is ready).

## Dependencies on Platform sub-areas

| Sub-area | Dependency |
|----------|------------|
| Identity & Tenancy (PLAT-01, 02, 03) | `account_id` on every Wonow table + RLS policy + RBAC; mandatory from day one |
| Core Operations (PLAT-04, 05) | Portfolio dashboard materialized view (`ARCHITECTURE.md > §g.11`); Billing PLAT-05 remains deferred |
| Data Governance (PLAT-06) | LGPD retention classes enforced at ingestion + 7y audit; audit-log archival (`§g.5`) |
| Observability & Flags (PLAT-07, 08) | PostHog + Vercel Observability transport split; `feature_flags_cache` table materialized; critical flags hard-coded defaults (`§g.12`) |
| AI Platform (MOD 10 AI-01/02/06 lens) | **Not consumed in Milestone v2.0** — all AI-* reqs are LATER per `REQUIREMENTS.md` |

---

*PRD authored 2026-04-20 against `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md` as of that date. If this document conflicts with canon, canon wins.*
