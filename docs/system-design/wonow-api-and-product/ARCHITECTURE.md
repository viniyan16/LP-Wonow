---
owner: cpto
status: draft
date: 2026-04-20
scope: Scalability system design for Milestone v2.0 Supplier-First Wedge MVP at enterprise tenant scale (20k–30k suppliers)
template: docs/standards/system-design-template.md
upstream_canon:
  - .planning/research/ARCHITECTURE.md
  - docs/engineering/architecture-patterns.md
  - docs/engineering/background-jobs-patterns.md
  - docs/engineering/data-provider-patterns.md
  - docs/engineering/rls-security-patterns.md
  - docs/engineering/logging-observability.md
  - docs/adr/0001-vercel-native-background-infra.md
---

# Scalability System Design — Supplier-First Wedge at Enterprise Tenant Scale

## a. Executive Summary

Milestone v2.0 Supplier-First Wedge MVP (MODULE 1 + MODULE 2 + MODULE 3 + MODULE 7-slim + Platform foundations — post-Key Decision C3 on 2026-04-20, `PROJECT.md` line 450) must absorb a single enterprise design partner managing `20,000–30,000` suppliers on one Makerkit team account (`account_id` primitive per `packages/supabase/AGENTS.md` Non-Negotiable and `docs/engineering/rls-security-patterns.md#tenant-mapping-critical`). Current canonical architecture (`.planning/research/ARCHITECTURE.md`) encodes correct patterns but is sized for the canonical ICP (200–2,000 suppliers per tenant, `PROJECT.md > ICP`) and carries residual post-rescope scope drift (see `CANONICAL-ASSESSMENT.md`). This document extends canon with: a per-module load model, a ranked bottleneck inventory with proposed mitigations, proposed SLOs per surface, cost envelope [flagged `[UNVERIFIED]` end-to-end], and a set of targeted deltas (schema indexes, queue-chunking patterns, HITL pagination, RLS/optimizer notes, audit-log partitioning and archival, storage lifecycle). Every out-of-scope module promotion (`INTK-*`, `AP-*`, MOD 4/6/9/10, full MOD 7) is deliberately kept out — it remains LATER-tagged in canon and must re-enter via the full GSD rail or the lightweight rescope path per `docs/engineering/gsd-lightweight-rescope.md`.

### Architecture snapshot

High-level component map at enterprise tenant scale (one `account_id = E`, 25k suppliers). Every request crosses RLS; every provider call goes through the canonical `DataProvider<>` interface.

```mermaid
graph TD
    subgraph BR["Browser (PT-BR operator UI)"]
        UI["Next.js App Router pages<br/>home/[account]/{compliance,suppliers,onboarding,contracts}"]
    end

    subgraph VER["Vercel Pro · Fluid Compute · Region close to sa-east-1"]
        SC["Server Components<br/>(RLS-scoped reads)"]
        SA["authActionClient<br/>(Zod-validated mutations)"]
        RH["Route handlers<br/>/api/compliance/batch · /api/cron/*"]
        CRON["Vercel Cron<br/>contract-expiry · retention · flag-sync · dead-man"]
        Q["Vercel Queues<br/>fan-out · alert-fanout · pdf-bundle"]
        FC["Fluid Compute chunk workers<br/>scan chunks · ZIP · archive"]
    end

    subgraph SUP["Supabase sa-east-1"]
        PG[("Postgres + RLS<br/>suppliers · compliance_checks · findings<br/>review_queue · contracts · documents<br/>audit_log (partitioned) · batch_scans<br/>dead_letter_queue · tenant_api_costs<br/>feature_flags_cache")]
        STOR[("Storage<br/>homologation docs (account_id/)<br/>contract PDFs · audit parquet archives")]
        VAULT[("Vault<br/>provider API keys · QSA pepper")]
    end

    subgraph UPS["Upstash Redis"]
        CACHE[("Cache-aside<br/>provider:{id}:{cnpj}:{date}")]
        RL[("Rate-limit tokens<br/>per provider · per tenant")]
        IDEMP[("Idempotency keys<br/>batch:{id}:chunk:{id}")]
    end

    subgraph PROV["External data providers (DataProvider interface)"]
        SERPRO["SERPRO CNPJ<br/>(primary, contracted)"]
        PORTAL["Portal da Transparência<br/>CEIS · CNEP · CEPIM<br/>(90 rpm day / 300 rpm night)"]
        DATAJUD["CNJ DataJud<br/>(processos)"]
        OFAC["OFAC SDN<br/>(file sync)"]
        SCRAPER["CEIS/CNEP scraper<br/>(fallback on portal outage)"]
    end

    subgraph OBS["Observability split"]
        POSTHOG["PostHog<br/>product events · errors · flags SoT · session replay"]
        VOBS["Vercel Observability<br/>runtime logs · function metrics · cron history"]
    end

    RESEND["Resend<br/>(transactional email via React Email)"]

    UI --> SC
    UI --> SA
    SC --> PG
    SA --> PG
    SA --> Q
    RH --> Q
    RH --> FC
    CRON --> Q
    CRON --> FC
    CRON --> PG
    FC --> CACHE
    FC --> RL
    FC --> IDEMP
    FC --> VAULT
    FC --> PG
    FC -->|"HTTP + cache-aside + error registry"| SERPRO
    FC -->|"HTTP"| PORTAL
    FC -->|"HTTP"| DATAJUD
    FC -->|"file import"| OFAC
    FC -.->|"fallback"| SCRAPER
    Q --> RESEND
    PG --> STOR
    SC --> POSTHOG
    SA --> POSTHOG
    FC --> POSTHOG
    FC --> VOBS
```

## b. Relationship to canonical

`.planning/research/ARCHITECTURE.md` is the single canonical architecture source. This document **extends** canon; where the two disagree, canon wins (per `AGENTS.md > Hard Rules` #3 and `.planning/AGENTS.md > Canonicality Rules` #1–3). Specifically:

| Coverage area | Canonical source | This document |
|---------------|------------------|---------------|
| Named architecture patterns (6) | `docs/engineering/architecture-patterns.md` | cites + reads current capacity per pattern at 25k-supplier tenant (§d) |
| Vercel-native background infra | ADR 0001 + `background-jobs-patterns.md` | sizes batch scan / HITL queue / contract expiry cron against enterprise load; proposes chunking pattern (§g) |
| DataProvider interface + error registry + cache-aside | `data-provider-patterns.md` + `.planning/research/DATA_PROVIDERS.md` | sizes provider call volume per tenant, flags Portal da Transparência rate cap impact, proposes provider-agnostic budget line (§c, §h) |
| RLS + audit + LGPD retention | `rls-security-patterns.md` | proposes 30k-row RLS plan optimization + audit-log partition/archival pattern (§g) |
| Tenancy primitive | `packages/supabase/AGENTS.md` + `rls-security-patterns.md` | `account_id` used consistently; any planning reference to `organization_id` / `workspace_id` is mapped inline |
| Milestone v2.0 scope (post-C3) | `REQUIREMENTS.md` lines 38–44, `ROADMAP.md` lines 51–72 | treated as locked for this design pass; no INTK-/AP- surface in any load model, bottleneck, or SLO |

## c. Load model per module surface

Scenario input: one enterprise tenant `account_id = E` with `25,000` suppliers mid-band (`20k–30k` envelope). All numbers below are **conservative projections**; any figure not backed by a published rate card or canonical source is flagged `[UNVERIFIED]` with the reason.

### MODULE 2 — Supplier Management

| Surface | Conservative value | Basis |
|---------|-------------------|-------|
| Supplier rows | `25,000` | scenario input |
| Supplier list page reads (active users × sessions × pages/session) | `~200–500/day` | `[UNVERIFIED — active-user-ratio-per-tenant]` — assumes 5–10 active operators × 5–10 list interactions each |
| Supplier detail page reads | `~100–300/day` | derived — subset of list actions drill to detail |
| Filter / search interactions (text match on razão social, CNAE, UF, risk tier) | `~300–800/day` | `[UNVERIFIED]` |
| Saved-view reads (SUPP-04) | `~20/day` | `[UNVERIFIED]` |
| CSV import (initial) | `25,000 rows` one-time | scenario input |
| CSV import (delta) | `~500–2,000/week` | `[UNVERIFIED — ingestion cadence-per-tenant]` |
| Status change events → email alert fanout (SUPP-06) | `~50–200/day` | derived from scan outcome distribution |
| Timeline / event-log reads per supplier (SUPP-03) | `~0.5–2/week/active-supplier` | `[UNVERIFIED]` |
| ZIP download (SUPP-08) | `~0–10/day` | bursty user-initiated |

Implementation entry points (canonical): Server Component Read (`architecture-patterns.md#server-component-read`), `authActionClient` mutation (§authactionclient-mutation).

### MODULE 1 — Compliance Intelligence

Risk-tier cadence per `ARCHITECTURE.md` §2.3: LOW 30d / MED 14d / HIGH 7d / CRIT 3d. Assumed steady-state distribution **`[UNVERIFIED]`** at `60 / 25 / 10 / 5 %`.

| Surface | Conservative value | Basis |
|---------|-------------------|-------|
| Scheduled re-check scans (per day per tenant) | `~1,700/day` | `25,000 × (0.6/30 + 0.25/14 + 0.1/7 + 0.05/3)` |
| Initial full-portfolio scan (one-time, at onboarding) | `25,000 scans` | scenario input |
| Manual single checks (COMP-WF-05 trigger = manual) | `~20–100/day` | `[UNVERIFIED]` |
| External provider call fan-out per scan (before cache) | `4–5 calls` | `REQUIREMENTS.md` COMP-DATA-01/02/03/04 + OFAC file sync |
| Cache hit ratio at steady state | `60–70%` | `[UNVERIFIED]` |
| Net upstream API calls per day (steady-state) | `~2,500–4,000/day` | `1,700 scans × 4.5 calls × (1 − 0.65)` |
| Rules engine evaluations per day | equal to scan count `~1,700` | one per scan |
| HITL arrivals (confidence < 0.7 or REJECT) | `~170–260/day` | assume `10–15%` HITL rate `[UNVERIFIED]` |
| HITL queue steady-state depth (48h SLA, COMP-WF-06) | `~340–520` | `arrivals × 2 days` |
| Audit log rows per scan | `~8–12` | decision + findings + state transitions |
| Audit log writes per day per tenant | `~15k–25k` | `scans × 8–12` |
| Risk Report PDF generation (COMP-RPT-01, if NOW-scoped for this pilot — see §b) | portfolio-level, ~`1–5/week/tenant` | `[UNVERIFIED — Risk Report PDF generation is NOT in Phase 8 MVP-v0 per ROADMAP.md; treat as post-MVP]` |

Implementation entry points: `/api/compliance/batch` (COMP-WF-01, Fluid Compute + Vercel Queues), DataProvider interface (`data-provider-patterns.md`), HITL state machine on `public.compliance_review_queue` (`background-jobs-patterns.md`).

### MODULE 3 — Supplier Onboarding & Homologation

| Surface | Conservative value | Basis |
|---------|-------------------|-------|
| Suppliers under active homologation workflow | `~500–2,000` at steady state | `[UNVERIFIED — homologation-active-ratio]`, typical 5–15% of base |
| Document uploads per tenant per day | `~50–200/day` | `[UNVERIFIED]` |
| Document rows per supplier (ONBD-02 checklist) | `5–10` | certidões + seguros + licenças |
| Total document rows per tenant | `~125,000–250,000` | derived `25k × 5–10` |
| Supabase Storage footprint at `~1 MB` avg | `~125–250 GB / tenant` | `[UNVERIFIED — avg-doc-size]` |
| Document expiry cron scans (daily) | reads all document metadata rows | `background-jobs-patterns.md` pattern |
| Document expiry email alerts per day | `~10–50/day` | bursty around renewal cycles `[UNVERIFIED]` |
| Continuous monitoring re-check overlap (ONBD-04) | same queue as MOD 1 re-check | no additional fan-out |
| Qualification state transitions per day (ONBD-03) | `~10–100/day` | `[UNVERIFIED]` |

Implementation entry points: homologation workspace under `apps/web/app/[locale]/home/[account]/onboarding/` (planned, `apps/web/AGENTS.md > Wonow additions`), document upload via Supabase Storage with RLS-scoped path prefix `account_id/`.

### MODULE 7-slim — Contract Expiry Control

| Surface | Conservative value | Basis |
|---------|-------------------|-------|
| Contract rows per tenant | `~7,000–10,000` (`28–40%` of suppliers under active contract) | `[UNVERIFIED]` |
| Contract uploads per day | `~5–20/day` | `[UNVERIFIED]` |
| Daily expiry cron (CNTR-SLIM-02) | reads all contract rows `1×/day` | `ARCHITECTURE.md` §11.1 |
| Expiry alert emails per day | `~10–50/day` | thresholds 30 / 14 / 7 days + daily post-expiry |
| Contract status query (supplier detail) | joined in MOD 2 detail; no separate QPS | view aggregation |

Implementation entry points: `contracts` table (`ARCHITECTURE.md` §11.1 DDL), `/api/cron/contract-expiry` (not yet implemented — `apps/web/app/api/` Glob).

### Platform — Shared Kernel surfaces

| Surface | Conservative value | Basis |
|---------|-------------------|-------|
| `audit_log` writes per day (all modules, per tenant) | `~20k–30k/day` | sum of MOD 1 + MOD 2 + MOD 3 + MOD 7-slim audit rows |
| `audit_log` row growth over 7y retention (single tenant) | `~51M rows` | `20k × 365 × 7` |
| `feature_flags_cache` reads per request | `~1–5` | PLAT-08 hybrid; Supabase-first read |
| `feature_flags_cache` sync cron (PLAT-08) | every 10 min | `ARCHITECTURE.md` §11.8 |
| LGPD retention enforcer cron (PLAT-06) | nightly | `ARCHITECTURE.md` §11.6 |
| Session replay (PostHog, scoped to review workspace only) | reviewer sessions only | `logging-observability.md` |
| pgvector surfaces in use today (AI Platform lens, AI-02) | **none in NOW scope** | `REQUIREMENTS.md` MOD 10 AI-02 is LATER |

## d. Current capacity read per named pattern

Per-pattern assessment at the enterprise tenant scale defined in §c. Source: `docs/engineering/architecture-patterns.md`.

| Pattern | Enterprise-tenant behavior | Risk |
|---------|---------------------------|------|
| **Server Component Read** | RLS-enforced reads through `getSupabaseServerClient`. At 25k supplier rows + homologation joins + findings summaries, list queries must use keyset pagination; offset pagination at page 500+ will regress under `has_role_on_account` JOINs. | MED — optimizer behavior at 25k × findings JOIN |
| **`authActionClient` Mutation** | Every write path runs Zod-validated action chain. At 50–200 alerts/day and 10–100 qualification transitions/day per tenant, write volume is low; action chain is not a bottleneck. | LOW |
| **RLS-first Data Access** | Canonical policy pattern via `public.has_role_on_account(account_id)`. At 25k supplier rows, planner must use subplan-wrapped `account_id` (Supabase recommended `(select auth.uid())` pattern per Makerkit RLS docs) to avoid per-row re-evaluation. | MED — known Supabase optimization; must be verified on the enterprise tenant's real plan |
| **DataProvider Interface** | Provider-agnostic. At `2,500–4,000` upstream calls/day/tenant and Portal da Transparência rate cap 90 rpm day / 300 rpm night, provider concurrency control and circuit-breaker must be per-provider AND per-tenant (already implied by canonical `DataProvider<>` + Upstash rate-limit wrapper). | MED — rate-cap bursts |
| **HITL State Machine** | `compliance_review_queue` rows in `PENDING_REVIEW` at steady depth `340–520` per tenant. ADR 0001 migration trigger (`>100 concurrent`) fires immediately on the first enterprise tenant. V1 Supabase state machine still correct, but reviewer-pool assignment + pagination of queue view becomes a product requirement. | HIGH — migration trigger fires |
| **Feature Flag Hybrid** | `feature_flags_cache` already sized for global + per-tenant flags; at 1 tenant × ~20 flags the cache is trivial. | LOW |

## e. Bottleneck inventory (ranked by blast radius × probability)

Probability (P) and Blast Radius (BR) scored 1–5. Rank = P × BR.

| # | Bottleneck | Module tag | P | BR | Rank | Mitigation target (§g) |
|---|------------|------------|---|----|------|------------------------|
| 1 | HITL queue depth exceeds ADR 0001 migration trigger (`>100 concurrent`) on day one of enterprise tenant | MOD 1 + Platform | 5 | 4 | 20 | §g.1 reviewer-pool + paginated queue view; §g.2 migration-path readiness (Inngest step.waitForEvent not yet scaffolded) |
| 2 | Portal da Transparência rate cap during initial `25k × 2` CEIS/CNEP calls blocks onboarding | MOD 1 | 4 | 5 | 20 | §g.3 overnight chunking schedule + scraper fallback + per-tenant pacing token |
| 3 | 14-min Fluid Compute ceiling on chunked batch scans (initial + overnight re-check waves) | MOD 1 | 4 | 4 | 16 | §g.4 Queue fan-out chunk size; per-chunk idempotency; batch-progress table |
| 4 | `public.audit_log` partition growth and write throughput on 20k–30k rows/day/tenant | Platform (Data Governance) | 4 | 4 | 16 | §g.5 monthly RANGE partitions + BRIN index on `created_at` + archival tier |
| 5 | RLS plan regression on supplier list at 25k rows with JOINs against findings / homologation | MOD 2 + Platform (Identity & Tenancy) | 3 | 4 | 12 | §g.6 keyset pagination + (account_id, status, risk_score, last_check_at) index + subplan-wrapped helpers |
| 6 | Supabase Storage egress + metadata scan during daily document-expiry cron at `~200k` docs/tenant | MOD 3 + Platform (Data Governance) | 3 | 3 | 9 | §g.7 storage-metadata table mirror indexed on `(account_id, expires_at)` — do not scan Storage directly |
| 7 | CSV-import idempotency + dedupe on CNPJ at 25k-row payload | MOD 2 | 3 | 3 | 9 | §g.8 staging table + `COPY FROM STDIN` + dedupe via partial index |
| 8 | SERPRO CNPJ cost-per-query unverified; budget line can 3–5× without warning | MOD 1 (cost) | 3 | 4 | 12 | §g.9 per-tenant call quota + nightly `tenant_api_costs` rollup + PostHog alert on budget breach |
| 9 | Contract expiry cron at `~10k` contracts/tenant — per-tenant linear scan acceptable but concurrent multi-tenant pileup at the same cron slot | MOD 7-slim + Platform | 2 | 3 | 6 | §g.10 staggered cron slots per tenant band |
| 10 | `has_role_on_account` evaluation cost compounded across supplier + findings + documents in one dashboard render (PLAT-04) | Platform (Core Operations) | 3 | 2 | 6 | §g.11 materialized view for portfolio overview + refresh via Vercel Queue |
| 11 | Feature-flag Supabase cache fallback stale > 10min during PostHog outage on `rule_version_override` flag | Platform (Observability & Flags) | 2 | 4 | 8 | §g.12 hard code defaults + cache TTL warning metric |
| 12 | Resend per-domain throttle during alert bursts (e.g., 200+ status-change emails in minutes) | MOD 2 | 2 | 2 | 4 | §g.13 Vercel Queue dispatch with rate-limit wrapper |
| 13 | `public.dead_letter_queue` (canonical in `background-jobs-patterns.md`) not yet scaffolded | Platform | 3 | 3 | 9 | §g.14 DLQ table + observability event + admin UI row viewer |

## f. Target SLOs (proposed — labeled until user confirms)

| Surface | p50 | p95 | Availability | Notes |
|---------|-----|-----|--------------|-------|
| Supplier list page (25 rows filtered) | 200 ms | 500 ms | 99.5% / mo | keyset paginated |
| Supplier detail page | 300 ms | 800 ms | 99.5% / mo | includes findings + timeline + contract status |
| Timeline render per supplier (50 events) | 150 ms | 400 ms | 99.5% / mo | materialized join or server-component paginated |
| CSV import 25k rows end-to-end | 60 s | 120 s | — | chunked, dedupe on CNPJ |
| Single scan (cache cold, 4 providers parallel) | 8 s | 15 s | 99.0% / mo | per `REQUIREMENTS.md` COMP-WF-02 |
| Initial batch scan 25k suppliers | 4 h | 6 h | — | overnight BRT window |
| Daily re-check batch at steady state (`~1,700/day`) | 30 min | 90 min | 99.0% / mo | paced to respect Portal rate cap |
| HITL auto-escalation lag past 48h | 30 s | 60 s | 99.5% / mo | cron pass cadence every 5 min |
| Document upload p95 | 2 s | 5 s | 99.5% / mo | for docs ≤ 10 MB |
| Document expiry cron at 200k docs/tenant | 2 min | 5 min | — | single-tenant run |
| Contract expiry cron at 10k contracts/tenant | 30 s | 90 s | — | daily |
| Alert email delivery (Resend handoff) | 1 min | 5 min | 99.0% / mo | best-effort |
| RPO / RTO (Supabase PITR + Vercel rollback) | — | 1 h / 4 h | — | proposed |
| Error budget overall v2.0 pilot | — | 99.5% / mo | — | proposed |

## g. Proposed architecture deltas

Each delta is scoped to preserve canonical patterns (§b) and to fit Milestone v2.0 delivery surface (`ROADMAP.md` Phases 6–9). No delta promotes a LATER-tagged module into the design.

### g.1 — Reviewer-pool + paginated HITL queue view

**Why:** bottleneck #1. Steady-state `340–520` open HITL rows per enterprise tenant is unreviewable by a single reviewer and will overflow any unpaginated admin UI.

**Delta:**

- Extend `compliance_review_queue` with `assigned_to_user_id uuid null` and `assigned_at timestamptz null` columns.
- Add assignment policy: reviewer "claims" next N rows via `authActionClient` action; row state transition `PENDING_REVIEW → PENDING_REVIEW + assigned_to_user_id` is idempotent; automatic release on 2h staleness.
- Queue view paginates with keyset on `(state_changed_at asc, id)`; filters by `assigned_to_user_id = me`, `unassigned`, `escalated`, and `severity`.
- No code removal; additive columns; policy enforced via RLS same as MOD 1 read surfaces.

**Migration path readiness:** even with pooling, 340–520 open rows per tenant remains above ADR 0001 trigger. The pool pattern buys time; Inngest migration (`step.waitForEvent` for reviewer action) is still the documented path (`background-jobs-patterns.md > Migration triggers`).

**HITL state machine with reviewer pool (post-delta):**

```mermaid
stateDiagram-v2
    [*] --> PENDING_DATA: scan starts<br/>scheduled or manual
    PENDING_DATA --> PENDING_REVIEW: provider returns<br/>rules engine evaluates<br/>confidence < 0.7 OR REJECT
    PENDING_REVIEW --> PENDING_REVIEW_ASSIGNED: reviewer claims<br/>(g.1 delta)
    PENDING_REVIEW_ASSIGNED --> PENDING_REVIEW: 2h stale release<br/>(idempotent)
    PENDING_REVIEW_ASSIGNED --> RESOLVED: reviewer decides<br/>APPROVE · REJECT · ASK_INFO
    PENDING_REVIEW --> ESCALATED: state_changed_at < now() − 48h<br/>(COMP-WF-06)
    PENDING_REVIEW_ASSIGNED --> ESCALATED: state_changed_at < now() − 48h
    ESCALATED --> RESOLVED: escalation reviewer decides
    RESOLVED --> [*]: audit_log(action=hitl_resolved)
    PENDING_REVIEW --> TIMEOUT: 14d no action<br/>(hard cap)
    TIMEOUT --> [*]: audit_log(action=hitl_timeout)
```

### g.2 — Migration-readiness scaffolding for Inngest HITL

**Why:** same bottleneck #1. ADR 0001 says migrate when trigger fires; this prepares the boundary so migration is a packaging decision.

**Delta:**

- Introduce a `@kit/workflow` (or equivalent internal package) thin abstraction over `step.*` primitives so HITL state transitions can target either Supabase+API-call resumption or Inngest `waitForEvent` with no surface-level change.
- Do NOT adopt Inngest now; do scaffold the abstraction.

### g.3 — Overnight chunked portal scan + scraper fallback

**Why:** bottleneck #2. Portal da Transparência caps at 90 rpm day / 300 rpm night (`DATA_PROVIDERS.md` line 167). An initial `25k × 2` CEIS/CNEP scan = `50k` calls → `~5.5 h` at 300 rpm.

**Delta:**

- Schedule initial-portfolio scans via Vercel Cron to hit the night window (00:00–05:59 BRT).
- Per-provider + per-tenant pacing token in Upstash (`rate_limit:portal_transparencia:tenant:{account_id}` with token-bucket semantics).
- Scraper fallback (`COMP-DATA-02`) activates only on repeated portal errors > 5 consecutive failures per tenant; scraper carries its own rate pacing to avoid IP ban at the `50k` volume.
- Progress visible to operator via `batch_scans` table update every 500 completed CNPJs.

### g.4 — Queue fan-out chunk size + batch-progress table

**Why:** bottleneck #3. Single Fluid Compute invocation cannot process 25k suppliers.

**Delta:**

- Chunk size: `≤ 200 suppliers per chunk invocation`, each chunk idempotency key `batch:{batch_id}:chunk:{chunk_id}`.
- New table `batch_scans(id, account_id, initiated_by, total_cnpjs, completed_cnpjs, failed_cnpjs, state, created_at, completed_at)` — RLS-scoped, reads via Server Component, writes via cron/queue consumers.
- Progress is a server-rendered page with 10s auto-refresh (no websocket complexity for MVP).
- Per-chunk retry policy canonical `background-jobs-patterns.md > Retry` (3 attempts, exp backoff, DLQ on exhaustion).

**Batch scan fan-out data flow (25k-supplier initial onboard scan):**

```mermaid
graph LR
    Op(["Operator<br/>triggers scan"]) --> API["/api/compliance/batch"]
    API --> BS[("batch_scans row<br/>state=INITIATED<br/>total_cnpjs=25,000")]
    BS --> Plan["Chunk plan<br/>≤200 CNPJs/chunk<br/>≈125 chunks"]
    Plan --> Q[("Vercel Queues<br/>fan-out")]
    Q --> FC1["Fluid Compute<br/>chunk worker 1<br/>idempotency key"]
    Q --> FC2["Fluid Compute<br/>chunk worker 2"]
    Q --> FCn["... Fluid Compute<br/>chunk worker N"]
    FC1 --> R[("Upstash<br/>cache · rate-limit<br/>idempotency")]
    FC2 --> R
    FCn --> R
    FC1 --> PROV["DataProvider.fetch<br/>SERPRO · Portal · DataJud · OFAC"]
    FC2 --> PROV
    FCn --> PROV
    FC1 --> Rules["Rules engine<br/>4 REJECT + 7 FLAG"]
    FC2 --> Rules
    FCn --> Rules
    Rules --> Dec{{"decision confidence"}}
    Dec -->|"≥ 0.7 and not REJECT"| Auto[("compliance_checks<br/>+ findings<br/>+ audit_log")]
    Dec -->|"< 0.7 or REJECT"| HITL[("compliance_review_queue<br/>PENDING_REVIEW")]
    Auto --> BSP["UPDATE batch_scans<br/>completed += chunk size"]
    HITL --> BSP
    FC1 -.->|"retry exhausted ×3"| DLQ[("dead_letter_queue")]
    FC2 -.-> DLQ
    FCn -.-> DLQ
```

### g.5 — `public.audit_log` monthly RANGE partitions + archival tier

**Why:** bottleneck #4. `~51M rows/tenant over 7y` needs bounded partitions and cold-storage.

**Delta:**

- Partition `public.audit_log` by `RANGE (created_at)` monthly (canonical per `ARCHITECTURE.md` §4 Pattern 4).
- BRIN index on `created_at`, btree index on `(account_id, created_at desc)`, GIN on `payload jsonb` only where access patterns require it.
- Archival cron (monthly): for partitions older than `N` months (configurable, default 12), export to Supabase Storage parquet + verify + `DETACH PARTITION` (keep partition DDL retrievable). Legal 7y retention preserved via object-lifecycle policy on Storage.
- Retention class enforcement unchanged (`retention_class = 'audit'`, 7y — `rls-security-patterns.md > PII retention`).
- **Open question:** Supabase Pro tier capacity envelope for 51M-row audit partition set. Flag for `DATA_PROVIDERS.md`-style measurement before enterprise pilot commits. `[UNVERIFIED — Supabase Pro IO/storage at 51M audit rows]`.

**Audit log partition lifecycle:**

```mermaid
stateDiagram-v2
    [*] --> HOT: INSERT into<br/>audit_log_YYYY_MM<br/>(current month partition)
    HOT --> WARM: month rolls over<br/>new HOT partition created
    WARM --> COLD: age > 12 months<br/>(configurable)
    COLD --> ARCHIVED: nightly archive cron<br/>export to Storage parquet<br/>DETACH PARTITION<br/>retention_class=audit preserved
    ARCHIVED --> PURGED: age > 7 years<br/>(Lei 12.846 / LGPD legal)
    PURGED --> [*]: DELETE on Storage<br/>audit_log(action=retention_purge)
    note right of ARCHIVED
        Addressable via external
        table or DuckDB readback.
        Never via app runtime.
    end note
    note right of COLD
        Guard: retention cron refuses
        DELETE on audit_log itself.
    end note
```

### g.6 — Keyset pagination + targeted supplier-list indexes

**Why:** bottleneck #5.

**Delta:**

- Primary supplier-list composite index `(account_id, status, risk_score desc, last_check_at desc, id desc)`.
- Keyset pagination cursor in the query layer (`?after=<encoded cursor>`); no OFFSET > 0 for list pages.
- Supplier search (text on razão social, nome fantasia): `pg_trgm` GIN index on `(razao_social, nome_fantasia)` scoped by `account_id` predicate.
- All policies verified with pgTap (`apps/web/supabase/tests/database/` per `supabase/AGENTS.md`).

### g.7 — Storage-metadata mirror for document expiry

**Why:** bottleneck #6. Daily scan of `200k` Storage objects per tenant via Supabase Storage API is not the right pattern.

**Delta:**

- Every upload writes a row to `supplier_documents(id, account_id, supplier_id, storage_path, type, expires_at, uploaded_by, ...)`.
- Document expiry cron scans `supplier_documents WHERE expires_at BETWEEN now() AND now() + threshold` — indexed on `(account_id, expires_at)`.
- Storage is authoritative for bytes; table is authoritative for metadata + lifecycle.
- Retention class `document` (7y post-archive) enforced at `supplier_documents.retention_class`.

### g.8 — CSV import via staging + `COPY FROM STDIN`

**Why:** bottleneck #7.

**Delta:**

- Route handler (`/api/suppliers/import`) streams CSV into a temporary staging table `supplier_import_staging(import_id, row_idx, cnpj, razao_social, ...)` with a unique index `(import_id, cnpj)`.
- Dedupe + validation runs in SQL against staging; invalid/duplicate rows flagged.
- Upsert to `suppliers` via `INSERT ... ON CONFLICT(account_id, cnpj) DO NOTHING / UPDATE`.
- Progress surfaced via `batch_imports` table (mirrors `batch_scans` pattern from g.4).
- Per-row errors returned as a downloadable CSV for operator correction.

### g.9 — Per-tenant provider call quota + cost rollup

**Why:** bottleneck #8 + unverified provider cost.

**Delta:**

- `tenant_api_costs` table (already called out in `ARCHITECTURE.md` §11.7 but not yet materialized): `(account_id, provider, period_date, call_count, cost_brl_cents, cache_hit_count)`.
- Every `DataProvider<>.fetch` emits cost metadata; nightly rollup cron aggregates.
- Budget ceiling per tenant configurable (`feature_flags_cache` key `provider_budget_brl_cents_month:<provider>`); when exceeded, provider short-circuits to `DATA_UNAVAILABLE` and PostHog alerts fire.
- Dashboard tile on portfolio overview (PLAT-04) surfaces current-month cost per provider per tenant.

### g.10 — Staggered cron slots for multi-tenant expiry

**Why:** bottleneck #9. Even at n=1 enterprise tenant now, the pattern should be future-proof.

**Delta:**

- Contract expiry cron runs per-tenant slot derived from `hash(account_id) % N_SLOTS` mapping to 5-minute windows inside a 1h band.
- Vercel Cron entry invokes dispatcher; dispatcher selects tenants for current window.
- LGPD retention cron uses the same slot pattern.

### g.11 — Materialized portfolio overview view

**Why:** bottleneck #10. PLAT-04 dashboard joins `suppliers + findings + contracts + homologation_reviews` at render time; at 25k suppliers this regresses.

**Delta:**

- `portfolio_overview_mv` materialized view keyed `(account_id)` with aggregates (total suppliers, by risk level, pending HITL, recent status changes, contract expiries in 30d, document expiries in 30d).
- Refresh via Vercel Queue triggered on supplier/finding/contract state-change events (debounced, max 1 refresh per tenant per minute); fallback full refresh via Vercel Cron every 15 min.
- Read path is trivially fast; write cost amortized.

### g.12 — Hard-coded defaults for critical feature flags

**Why:** bottleneck #11. `PLAT-08` already guarantees cache fallback; defense-in-depth for flags with safety implications.

**Delta:**

- `rule_version_override`, `provider_enabled_*`, `module_7_slim_enabled`, `hitl_required_threshold` all read via a wrapper that falls back to code constants if both PostHog AND `feature_flags_cache` miss.
- Cache freshness metric `feature_flag_cache.age_seconds` — alert at `> 1200s` (sync job broken).

### g.13 — Resend dispatch via Vercel Queue with pacing

**Why:** bottleneck #12.

**Delta:**

- Alert fanout writes to a `notifications` outbox table; a Vercel Queue consumer drains at a rate respecting Resend per-domain throttle.
- Email deduplication via `(account_id, event_type, subject_hash)` within a 5-minute window.

### g.14 — `public.dead_letter_queue` materialization

**Why:** bottleneck #13. Canonical per `background-jobs-patterns.md > Retry` but not yet shipped.

**Delta:**

- DDL per canon: `(id, account_id, job_type, payload jsonb, error text, attempt_count, first_seen_at, last_seen_at)`.
- Admin UI row viewer for operator manual retry.
- PostHog event `job.dlq_landed` per row; alert at `> 10 / h / tenant`.

### Summary: impact map (delta → bottleneck)

| Delta | Addresses |
|-------|-----------|
| g.1 reviewer-pool HITL | #1 |
| g.2 workflow abstraction | #1 (migration readiness) |
| g.3 overnight chunking + scraper fallback | #2 |
| g.4 queue fan-out + progress table | #3 |
| g.5 audit-log partitions + archival | #4 |
| g.6 keyset pagination + indexes | #5 |
| g.7 storage-metadata mirror | #6 |
| g.8 CSV staging + COPY | #7 |
| g.9 per-tenant cost quota | #8 |
| g.10 staggered cron slots | #9 |
| g.11 materialized portfolio view | #10 |
| g.12 flag hard-coded defaults | #11 |
| g.13 Resend pacing queue | #12 |
| g.14 DLQ materialization | #13 |

## h. Cost envelope at 25k suppliers (per enterprise tenant / month)

Every line flagged `[UNVERIFIED]` is a projection; every `(cited)` line traces to a published rate card or canonical doc.

| Line | Estimate | Cited source / caveat |
|------|----------|-----------------------|
| Supabase Pro base | `$25 / mo` | STACK.md (cited) |
| Supabase Pro overage (IO + storage + compute at 25k-supplier tenant) | `$60–200` | `[UNVERIFIED — depends on real read/write profile]` |
| Vercel Pro base | `$20 / mo` | STACK.md (cited) |
| Vercel Fluid Compute Active CPU + invocations (this tenant) | `$40–150` | `[UNVERIFIED — depends on scan chunking, cron cadence]` |
| Upstash Redis (cache + rate-limit + idempotency) | `$10–30` | STACK.md (cited) |
| SERPRO CNPJ API | `R$1,250–R$3,750 (~$250–$750)` | `DATA_PROVIDERS.md` historical `R$0.05–0.15/query` — `[UNVERIFIED — pricing requires sales quote]` |
| Portal da Transparência (CEIS/CNEP/CEPIM) | `R$0` | Decreto 8.777/2016 (cited, `DATA_PROVIDERS.md`) |
| CNJ DataJud | `R$0` | Public API (cited, `DATA_PROVIDERS.md`) |
| OFAC SDN file sync | `R$0` | Free batch (cited, `DATA_PROVIDERS.md`) |
| Resend transactional email | `$20` | STACK.md (cited) |
| PostHog product analytics + error tracking | `$0–50` | STACK.md (cited) |
| Supabase Storage (homologation docs + contracts) | `$5–15` | `~200 GB × $0.021/GB/mo` `[UNVERIFIED — avg doc size]` |
| **Tenant-attributable total** | **`~$450–$1,300 / mo`** | End-to-end `[UNVERIFIED]` — dominated by provider spend |

Out of this envelope:

- **Multi-vendor lock-in on provider spend avoided** by canonical `DataProvider<>` interface (`data-provider-patterns.md`) — swap is configuration.
- **Single biggest unknown**: SERPRO per-query cost at 25k/mo sustained. If it lands at `R$0.10/query`, budget adds `R$1,250` to this line vs. `R$0.05`. Enterprise pilot ACV range per `PROJECT.md > Pricing` (`R$5–35K/mo platform fee`) still comfortably absorbs worst-case, but gross margin at MVP tightens.

## i. Risks and open questions

Logged here rather than guessed. Every item is a candidate for the `ROADMAP.md > Milestone v2.0 > Open questions` block.

| # | Risk / question | Impact | Mitigation / next step |
|---|------------------|--------|------------------------|
| 1 | SERPRO contracted `R$/query` unknown; historical `R$0.05–0.15/query` unverified (`DATA_PROVIDERS.md`) | Cost envelope (§h) moves ±2× | Rhauane to push SERPRO commercial response within Phase 7 window |
| 2 | Steady-state LOW/MED/HIGH/CRIT ratio per tenant unknown; cadence math in §c assumes `60/25/10/5` | Re-check volume ±50% | Measure at 30 days into enterprise pilot |
| 3 | HITL rate (confidence < 0.7 or REJECT) unknown; assumed 10–15% | HITL queue depth ±2× | Measure at 30 days; tune thresholds |
| 4 | Active-user-ratio per tenant unknown; UI QPS in §c Module 2 is a guess | UI SLO validity | Measure at pilot |
| 5 | Homologation document count/size distribution unknown | Storage envelope (§h Supabase Storage) and bottleneck #6 | Rhauane domain input + pilot measurement |
| 6 | Concurrent HITL reviewers per tenant (product decision on pooling) | §g.1 scope | User decision needed before Phase 7 plan |
| 7 | Supabase Pro IO / storage ceiling at 51M audit rows/tenant untested | §g.5 archival trigger timing | Load test on synthetic data before enterprise pilot |
| 8 | Portal da Transparência SLA best-effort; downtime during initial 5.5h onboarding window | Onboarding blocked | §g.3 scraper fallback — but scraper has IP-ban exposure at `50k` calls |
| 9 | `MEETING_SCHULZ_2026-04-20.md` cited as canon evidence but not on disk | Audit trail integrity (C3) | `CANONICAL-ASSESSMENT.md` + patch proposal — user merges |
| 10 | `packages/providers/` does not exist yet (`Glob` empty); provider-agnostic interface is canonical but code is zero | Phase 7 start delayed | Build scaffolding as part of Phase 6 (Platform Integration Foundations — `ROADMAP.md`) |
| 11 | PLAT-04 dashboard render cost at 25k suppliers; materialized view proposal in §g.11 not canonical | Dashboard p95 | Accept §g.11 or stay on direct queries and measure |
| 12 | Risk Report PDF generation (COMP-RPT-01) is NOW-scoped but NOT in Phase 8 MVP-v0 (`ROADMAP.md` Coverage); scenario input included it | Scope clarity | Treat as deferred to post-MVP in this document; escalate if user wants it in-pilot |
| 13 | 30k-row initial CSV import p95 of 120s is aggressive with dedupe + RLS inserts; may need `120–240s` | CSV SLO | Measure against real-shape Schulz CSV |
| 14 | Cost envelope `[UNVERIFIED]` on six lines — any one can shift total ±30% | Gross margin at pilot | Phase 9 commercial gate includes actual measured unit economics |
| 15 | ICP enterprise design partner is Schulz (B3-listed, `R$2.5B`, above mid-market ceiling); enterprise-pull governance rule (`PROJECT.md > Key Decisions` 2026-04-12) says enterprise-only features enter only via mid-market pull | Feature-request drift during pilot | Product governance gate during Phase 9 |

---

*System design authored 2026-04-20 against `.planning/research/ARCHITECTURE.md` (reviewed end-to-end, per `CANONICAL-ASSESSMENT.md`). Branch 2 canonical patch proposed separately under `proposals/ARCHITECTURE-patch.md`. No `.planning/` file was modified by this pass.*
