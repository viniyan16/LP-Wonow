---
owner: cpto
status: draft
date: 2026-04-20
scope: Domain invariants at enterprise tenant scale (20k–30k suppliers) for Milestone v2.0 Supplier-First Wedge MVP
upstream_canon:
  - .planning/REQUIREMENTS.md
  - .planning/research/ARCHITECTURE.md
  - docs/engineering/architecture-patterns.md
  - docs/engineering/rls-security-patterns.md
  - docs/engineering/data-provider-patterns.md
  - docs/engineering/background-jobs-patterns.md
  - docs/engineering/logging-observability.md
---

# Domain Rules — Supplier-First Wedge at Enterprise Scale

Canonical domain invariants, grouped by module, for Milestone v2.0 MVP-v0. Every rule carries an ID, a one-line statement, rationale, enforcement layer (DB constraint / RLS / app / background job / infra), and a citation. State machines at the end of each module use Mermaid `stateDiagram-v2` per root `AGENTS.md > Diagrams & State Machines`.

Rule ID scheme: `DR-<SCOPE>-<NN>` where `<SCOPE>` is one of `SUPP`, `COMP`, `ONBD`, `CNTR`, `PLAT`. These are **design-layer** rule IDs for this document and do not compete with canonical `REQUIREMENTS.md` IDs like `COMP-RULE-*` or `SUPP-01`.

---

## MODULE 2 — Supplier Management

### DR-SUPP-01 — Tenancy isolation

**Statement:** every row in `public.suppliers` carries `account_id uuid not null references public.accounts(id)`; read and mutation policies go through `public.has_role_on_account(account_id)` and `public.has_permission(auth.uid(), account_id, '<permission>')` respectively.

**Rationale:** LGPD liability on compliance data requires hard tenant isolation; RLS is the primary enforcement boundary and app-layer checks are defense-in-depth only. Cross-tenant bleed on a supplier record containing CNPJ + findings + documents is up to `R$50M` exposure per Lei 12.846 / LGPD.

**Enforcement layer:** DB (FK + RLS policy) + Migration pgTap test.

**Citation:** `rls-security-patterns.md > Tenant mapping (critical)` + `rls-security-patterns.md > pgTap tests for RLS` + `REQUIREMENTS.md#PLAT-01`.

### DR-SUPP-02 — Per-tenant CNPJ uniqueness

**Statement:** unique constraint `(account_id, cnpj)` on `public.suppliers`. The same CNPJ may exist under different `account_id` values (two tenants may independently track the same supplier) — **this is intentional**; each tenant sees only its own record via RLS.

**Rationale:** a global unique constraint on `cnpj` would leak tenant existence (attempted insert gives predictable conflict). QSA cross-tenant fraud detection (canonical `COMP-DATA-12`, LATER in MVP-v0) is a separate feature routed through hashed matching, not via a shared supplier row.

**Enforcement layer:** DB (UNIQUE INDEX).

**Citation:** `REQUIREMENTS.md#SUPP-01` + `ARCHITECTURE.md > §11.2 QSA Cross-Referencing (COMP-DATA-12)` for the hashed-match pattern.

### DR-SUPP-03 — Supplier lifecycle gated by `ALLOWED_TRANSITIONS`

**Statement:** supplier `status` transitions are validated against a canonical `ALLOWED_TRANSITIONS` map (below) before the DB write. Invalid transitions raise an application error with typed cause; no implicit state coercion.

**Rationale:** partial transitions (e.g., REVIEW → CHECKING without going back through ACTIVE) corrupt audit trails and compliance evidence.

**Enforcement layer:** app (service layer in `packages/features/suppliers/*`) + DB (CHECK constraint on `status` enum) + audit_log row per transition.

**Citation:** `.planning/research/ARCHITECTURE.md > §3.1 Supplier Lifecycle State Machine`.

### DR-SUPP-04 — CSV import idempotency

**Statement:** CSV import dedupes on `(account_id, cnpj)` via `INSERT ... ON CONFLICT DO NOTHING` (new) or `DO UPDATE` (explicit caller-chosen update set). Re-running the same import produces the same end state.

**Rationale:** at 25k rows per import, operator re-runs after a partial failure must not double-insert or clobber existing rows. Enterprise onboarding CSV will be re-uploaded multiple times during pilot tuning.

**Enforcement layer:** app (staging table `supplier_import_staging` → SQL dedupe → upsert) + DB (UNIQUE INDEX per DR-SUPP-02) + `batch_imports` progress row.

**Citation:** `ARCHITECTURE.md > §g.8 CSV import via staging + COPY FROM STDIN` + `REQUIREMENTS.md#SUPP-02`.

### DR-SUPP-05 — Timeline / event log is append-only

**Statement:** supplier timeline rows (`public.supplier_events`, to be materialized as part of the canonical `GLUE-B` workstream in `ROADMAP.md`) are INSERT-only. No UPDATE, no DELETE paths exposed via RLS to `authenticated`.

**Rationale:** timeline is evidence. Edits would undermine homologation audit trail for LGPD and supplier-compliance disputes.

**Enforcement layer:** DB (no UPDATE/DELETE RLS policy; REVOKE on authenticated) + canonical audit pattern per `rls-security-patterns.md > Audit log`.

**Citation:** `ROADMAP.md > Milestone v2.0 > Coverage` (GLUE-B) + `rls-security-patterns.md > Audit log`.

### DR-SUPP-06 — Soft-delete only; ARCHIVED is terminal

**Statement:** suppliers are never hard-deleted by application flows. `ARCHIVED` is a terminal state with no transitions out; data retained for 7 years per LGPD retention class `document` + `audit` scope.

**Rationale:** historical compliance evidence must survive supplier-relationship termination for Lei 12.846 audit windows.

**Enforcement layer:** app (no DELETE route) + DB (soft-delete policy: `archived_at timestamptz null` column, filter predicate everywhere) + retention cron (PLAT-06).

**Citation:** `rls-security-patterns.md > PII retention` + `REQUIREMENTS.md#PLAT-06`.

### Supplier lifecycle state machine

```mermaid
stateDiagram-v2
    [*] --> PENDING: CSV import<br/>or manual create
    PENDING --> CHECKING: first compliance scan<br/>triggered
    CHECKING --> ACTIVE: decision APPROVED<br/>+ confidence ≥ 0.7
    CHECKING --> REVIEW: decision REVIEW_REQUIRED<br/>or confidence < 0.7
    CHECKING --> BLOCKED: decision REJECTED<br/>finalized
    REVIEW --> ACTIVE: human reviewer approves
    REVIEW --> BLOCKED: human reviewer rejects
    ACTIVE --> CHECKING: scheduled re-check<br/>(DR-COMP-08 cadence)
    ACTIVE --> BLOCKED: re-check finds critical
    BLOCKED --> CHECKING: re-check or admin override
    BLOCKED --> ACTIVE: re-check clears all issues
    ACTIVE --> ARCHIVED: admin archives<br/>(terminal, 7y retention)
    BLOCKED --> ARCHIVED: admin archives<br/>(terminal, 7y retention)
    REVIEW --> ARCHIVED: admin archives<br/>(terminal, 7y retention)
    ARCHIVED --> [*]
    note right of ARCHIVED
        Soft-delete only.
        Historical rows preserved
        for Lei 12.846 / LGPD audit.
    end note
```

`ALLOWED_TRANSITIONS` canonical source: `.planning/research/ARCHITECTURE.md > §3.1` — this diagram is a visual restatement with the terminal-ARCHIVED emphasis added.

---

## MODULE 1 — Compliance Intelligence

### DR-COMP-01 — Rule evaluation is deterministic

**Statement:** given identical `SupplierProfile` inputs, tenant rule configs, and rule version, the Compliance Rules Engine produces identical `ComplianceDecision` output (decision, confidence, risk_score, findings). No wall-clock, no UUID-in-output, no non-deterministic LLM path inside Level 1 rules.

**Rationale:** legal reproducibility — an auditor must be able to re-run a decision with archived inputs and land on the same output three years later.

**Enforcement layer:** app (pure-function rule modules in `packages/compliance/rules/*`) + CI (property-based tests that re-run cached inputs).

**Citation:** `REQUIREMENTS.md#COMP-RULE-01` + `ARCHITECTURE.md > §4 Pattern 4 INSERT-only audit` + `architecture-patterns.md > Anti-Pattern 5: Storing Rule Logic in the Database`.

### DR-COMP-02 — Rules versioned in git; `rule_version` hash in every decision

**Statement:** every `compliance_decision` row carries `rule_version text not null` equal to the hash of the rule module at evaluation time. Rule changes ship via git commits with a new version hash; historical decisions re-evaluate against their original version.

**Rationale:** rule changes are legally consequential — an auditor must know which rule set fired, not just that a decision was made.

**Enforcement layer:** CI (rule version computed at build time and injected via env) + DB (NOT NULL constraint) + audit_log (`payload.rule_version`).

**Citation:** `REQUIREMENTS.md#COMP-RULE-06` (rule versioning) + `ARCHITECTURE.md > §11.5 Error Registry`.

### DR-COMP-03 — REJECT short-circuit, FLAG accumulate

**Statement:** `evaluateCompliance()` runs REJECT rules first; first match returns `decision = REJECTED` with `confidence = 1.0` and no further rule evaluation. If no REJECT fires, all FLAG rules run and accumulate findings; `risk_score = weighted_sum(findings)`.

**Rationale:** mirrors how human compliance analysts triage (hard-stop signals short-circuit; nuanced signals aggregate). Also keeps rule cost bounded at REJECT-hit paths.

**Enforcement layer:** app (rule engine orchestrator).

**Citation:** `ARCHITECTURE.md > §4 Pattern 3: REJECT Short-Circuit, FLAG Accumulate` + `REQUIREMENTS.md#COMP-RULE-01..04`.

### DR-COMP-04 — HITL routing for low confidence or REJECT

**Statement:** `confidence < 0.7 OR decision = REJECTED` routes the check into `public.compliance_review_queue` as `PENDING_REVIEW`. No auto-resolution of REJECT outcomes without human sign-off; no auto-APPROVE at low confidence.

**Rationale:** unsafe compliance automation is canonical PITFALL #4. Low-confidence auto-decisions create legal and operational liability.

**Enforcement layer:** app (compliance orchestrator) + DB (trigger on compliance_decisions row insert routing to review_queue based on decision+confidence) + pgTap regression tests.

**Citation:** `REQUIREMENTS.md#COMP-WF-06` + `PITFALLS.md > #4 Unsafe Compliance Automation` + `background-jobs-patterns.md > HITL State Machine`.

### DR-COMP-05 — No silent fallback to PASSED

**Statement:** an unhandled provider error, timeout, schema drift, or scraper layout change MUST route to `DATA_UNAVAILABLE`. No `catch { return PASSED; }` or equivalent pattern anywhere in the provider path.

**Rationale:** canonical PITFALL #1 — silent false negatives are the single highest liability class. CEIS scraper outage must not produce "clean supplier" decisions.

**Enforcement layer:** app (`DataProvider<>.errorMap` routes unknown errors to `DataProviderError` tagged `DATA_UNAVAILABLE`) + code review + typed failure tests.

**Citation:** `REQUIREMENTS.md#COMP-ERR-01` + `data-provider-patterns.md > No silent fallback rule` + `docs/adr/0006-bigdatacorp-no-silent-fallback.md` (referenced) + `PITFALLS.md > #1`.

### DR-COMP-06 — Cache miss + provider error ≠ PASSED

**Statement:** on a cache miss for provider X and a subsequent `DataProviderError` from X, the finding emits `source_type=automatic_fetch, source_status=UNAVAILABLE` and does NOT populate the FLAG/REJECT inputs that X would have influenced. The decision considers this supplier **underspecified** and biases toward HITL review, never toward PASS.

**Rationale:** defense-in-depth for DR-COMP-05. An incomplete evidence set is not a clean evidence set.

**Enforcement layer:** app (rule engine inspects finding list for `source_status=UNAVAILABLE`; if any critical source is unavailable, reduce confidence to force HITL).

**Citation:** `REQUIREMENTS.md#COMP-DATA-11` + `data-provider-patterns.md > Error registry`.

### DR-COMP-07 — Audit log per scan

**Statement:** every `compliance_check` completion produces at least one `audit_log` row with columns `action, actor_user_id (nullable for system), tenant_id = account_id, resource_type = 'compliance_check', resource_id, payload (decision + rule_version + findings digest + source responses digest), created_at`. HITL resolution produces an additional row with `actor_user_id != null`.

**Rationale:** Lei 12.846 requires traceable evidence of how a decision was made, who made it, and what was considered. Digest of source responses (not raw payload — DR-PLAT-06) preserves auditability without LGPD over-retention.

**Enforcement layer:** app (compliance orchestrator writes row) + DB (INSERT-only per DR-PLAT-02).

**Citation:** `REQUIREMENTS.md#COMP-AUD-01` + `rls-security-patterns.md > Audit log`.

### DR-COMP-08 — Re-check cadence per risk tier

**Statement:** scheduled re-check cadence by current supplier `risk_score`:

| Risk tier | `risk_score` range | Cadence |
|-----------|-------------------|---------|
| LOW | 0–30 | every 30 days |
| MEDIUM | 31–60 | every 14 days |
| HIGH | 61–80 | every 7 days |
| CRITICAL | 81–100 | every 3 days |

Cadence configurable per tenant via `tenant_rule_configs`; defaults above.

**Rationale:** compliance evidence decays at different rates per risk tier — a `critical` supplier's CND expiry or new CEIS listing matters in days, not a month.

**Enforcement layer:** Vercel Cron (daily 02:00 BRT) + query `suppliers WHERE last_check_at < now() - interval_for(risk_score)`.

**Citation:** `.planning/research/ARCHITECTURE.md > §2.3 Scheduled Re-Check` + `REQUIREMENTS.md#ONBD-04`.

### DR-COMP-09 — Zod validation on every external response

**Statement:** every `DataProvider<>.fetch()` response is validated with a versioned Zod schema before the app acts on it. Validation failure raises `UpstreamSchemaDriftError` and routes to `DATA_UNAVAILABLE` per DR-COMP-05.

**Rationale:** provider schema drift without validation produces silent data-quality bugs that compound into silent false negatives.

**Enforcement layer:** app (`DataProvider<>.fetch` wrapper runs Zod parse before returning) + CI (schema fixture suite per provider per scenario).

**Citation:** `data-provider-patterns.md > Zod validation` + `REQUIREMENTS.md#COMP-ERR-01`.

### DR-COMP-10 — HITL auto-escalation after 48h

**Statement:** rows in `public.compliance_review_queue` with `state = PENDING_REVIEW` (or `PENDING_REVIEW` + `assigned_to_user_id != null`) whose `state_changed_at < now() - interval '48 hours'` transition to `ESCALATED` by a cron pass every 5 minutes. Escalation fires a PostHog event and an email notification to the tenant's admin role.

**Rationale:** unreviewed supplier decisions at enterprise scale (steady depth 340–520/tenant, `ARCHITECTURE.md > §c`) create exposure that a timed escalation mitigates.

**Enforcement layer:** Vercel Cron (every 5 min) + DB (state transition guarded by current-state check for idempotency).

**Citation:** `REQUIREMENTS.md#COMP-WF-06` + `background-jobs-patterns.md > HITL State Machine`.

### Compliance check lifecycle state machine

```mermaid
stateDiagram-v2
    [*] --> PENDING: check requested<br/>(CSV · schedule · manual)
    PENDING --> RUNNING: Fluid Compute worker<br/>acquires rate-limit token
    RUNNING --> COMPLETED: decision confidence ≥ 0.7<br/>AND decision ≠ REJECTED<br/>(auto-decided)
    RUNNING --> AWAITING_REVIEW: confidence < 0.7<br/>OR decision = REJECTED<br/>→ HITL route (DR-COMP-04)
    RUNNING --> FAILED: retry policy exhausted<br/>(all 3 attempts)
    RUNNING --> CANCELLED: admin cancels<br/>before completion
    AWAITING_REVIEW --> COMPLETED: reviewer decides<br/>(decided_by=human)
    AWAITING_REVIEW --> ESCALATED: 48h SLA breach (DR-COMP-10)
    ESCALATED --> COMPLETED: escalation reviewer decides
    FAILED --> [*]: admin may re-trigger
    COMPLETED --> [*]: audit_log row per DR-COMP-07
    CANCELLED --> [*]
    note right of COMPLETED
        Terminal.
        Re-check creates a new row,
        never updates an old one.
    end note
```

### HITL review queue row state machine

```mermaid
stateDiagram-v2
    [*] --> PENDING_DATA: scan starts
    PENDING_DATA --> PENDING_REVIEW: provider data ready<br/>rules engine routed
    PENDING_REVIEW --> PENDING_REVIEW_ASSIGNED: reviewer claims row<br/>(ARCHITECTURE.md g.1)
    PENDING_REVIEW_ASSIGNED --> PENDING_REVIEW: 2h stale release<br/>(idempotent)
    PENDING_REVIEW_ASSIGNED --> RESOLVED: reviewer decides
    PENDING_REVIEW --> ESCALATED: state_changed_at<br/>< now() − 48h
    PENDING_REVIEW_ASSIGNED --> ESCALATED: same
    ESCALATED --> RESOLVED: escalation reviewer decides
    PENDING_REVIEW --> TIMEOUT: 14d no action<br/>(hard cap)
    RESOLVED --> [*]
    TIMEOUT --> [*]
```

---

## MODULE 3 — Supplier Onboarding & Homologation

### DR-ONBD-01 — Workspace scoping

**Statement:** homologation workspace rows (`public.homologation_reviews`, to be materialized under Phase 8) carry `account_id uuid not null + supplier_id uuid not null`. No row without a supplier anchor; no cross-supplier workflow surface in MVP-v0.

**Rationale:** MVP-v0 scope is one supplier at a time (`REQUIREMENTS.md#ONBD-01`); multi-supplier workflow-builder patterns are in the LATER tag (Pivot/Zip territory).

**Enforcement layer:** DB (FK + NOT NULL).

**Citation:** `REQUIREMENTS.md#ONBD-01` + `ROADMAP.md > Phase 8`.

### DR-ONBD-02 — Document expiry lifecycle

**Statement:** document lifecycle transitions:

- `UPLOADED` → `VALID` (post-virus-scan + metadata extraction, immediate in MVP)
- `VALID` → `EXPIRING_SOON` (`30` days before `expires_at`, automatic via cron)
- `VALID` → `EXPIRED` (after `expires_at`, automatic via cron)
- `EXPIRING_SOON` → `EXPIRED` (after `expires_at`)
- `EXPIRING_SOON | EXPIRED` → `RENEWED` (new document uploaded for same type; old row ARCHIVED)
- `VALID | EXPIRING_SOON | EXPIRED` → `ARCHIVED` (explicit admin action)

Notification thresholds at 30 / 14 / 7 days before expiry, configurable per tenant.

**Rationale:** PITFALL #5 — document lifecycle is core product value, not cosmetic. Schulz pain point 6 (invoices paid against expired contracts) has the same shape here.

**Enforcement layer:** DB (CHECK on status enum) + cron (`/api/cron/document-expiry`) + email dispatch via `notifications` outbox (DR-PLAT-07).

**Citation:** `REQUIREMENTS.md#ONBD-02` + `PITFALLS.md > #5`.

### DR-ONBD-03 — Qualification step gated by role

**Statement:** transitions in the homologation qualification workflow that change supplier status (approve / reject / request-changes) require reviewer or admin role per `PLAT-02`. Viewer role sees state but cannot mutate.

**Rationale:** legal accountability for homologation approval must anchor to a named user with the reviewer or admin permission.

**Enforcement layer:** RLS mutation policy via `public.has_permission(auth.uid(), account_id, 'homologation.decide')` + `authActionClient` chain.

**Citation:** `REQUIREMENTS.md#ONBD-03` + `rls-security-patterns.md > RLS baseline`.

### DR-ONBD-04 — Scheduled re-check inherits DR-COMP-08 cadence

**Statement:** continuous monitoring (`ONBD-04`) reuses the risk-tier cadence from DR-COMP-08. No independent cadence config for MVP-v0.

**Rationale:** one cadence knob is simpler; divergent cadences confuse operators and complicate reasoning about staleness.

**Enforcement layer:** reuse the same Vercel Cron job that drives DR-COMP-08 re-checks.

**Citation:** `REQUIREMENTS.md#ONBD-04`.

### DR-ONBD-05 — Document metadata mirrors Storage

**Statement:** `public.supplier_documents` row is authoritative for lifecycle (status, expires_at, type, retention_class). Supabase Storage object is authoritative for bytes. Storage paths MUST start with `account_id/` prefix.

**Rationale:** daily document-expiry cron at 200k docs/tenant cannot scan Storage metadata (bottleneck #6 in `ARCHITECTURE.md > §e`); indexed DB mirror is the only pattern that hits p95 targets.

**Enforcement layer:** app (upload handler writes both; never writes to Storage without row) + DB (NOT NULL on metadata columns) + convention in `packages/supabase/AGENTS.md` Non-Negotiable #6.

**Citation:** `ARCHITECTURE.md > §g.7 Storage-metadata mirror` + `packages/supabase/AGENTS.md`.

### Homologation document lifecycle state machine

```mermaid
stateDiagram-v2
    [*] --> UPLOADED: upload event<br/>(Storage + mirror row)
    UPLOADED --> VALID: post virus-scan<br/>+ metadata extraction
    VALID --> EXPIRING_SOON: 30d before expires_at<br/>(daily cron)
    VALID --> EXPIRED: expires_at passed<br/>(daily cron)
    EXPIRING_SOON --> EXPIRED: expires_at passed
    EXPIRING_SOON --> RENEWED: new doc uploaded<br/>same type · supplier
    EXPIRED --> RENEWED: new doc uploaded
    VALID --> ARCHIVED: admin archives
    EXPIRING_SOON --> ARCHIVED: admin archives
    EXPIRED --> ARCHIVED: admin archives
    RENEWED --> [*]: old row transitions to ARCHIVED
    ARCHIVED --> [*]: retention_class=document<br/>7y post-archive
```

### Homologation qualification workflow state machine

```mermaid
stateDiagram-v2
    [*] --> INITIATED: supplier entered workspace<br/>(from PENDING · SUPP-05 upstream)
    INITIATED --> DOCS_REQUIRED: checklist rendered<br/>reviewer assigns docs
    DOCS_REQUIRED --> UNDER_REVIEW: all required docs VALID
    UNDER_REVIEW --> APPROVED: reviewer or admin<br/>decides approve
    UNDER_REVIEW --> REJECTED: reviewer or admin<br/>decides reject
    UNDER_REVIEW --> PENDING_REMEDIATION: reviewer flags issues<br/>asks for corrections
    PENDING_REMEDIATION --> DOCS_REQUIRED: remediation docs needed
    PENDING_REMEDIATION --> UNDER_REVIEW: remediation provided
    APPROVED --> [*]: supplier status → ACTIVE<br/>(DR-SUPP-03)
    REJECTED --> [*]: supplier status → BLOCKED
```

---

## MODULE 7-slim — Contract Expiry Control

### DR-CNTR-01 — Contract-supplier linkage

**Statement:** every `public.contracts` row carries `(account_id, supplier_id)` with both non-null. No orphan contracts; no cross-tenant linkage.

**Enforcement layer:** DB (FK + NOT NULL + RLS).

**Citation:** `.planning/research/ARCHITECTURE.md > §11.1` + `REQUIREMENTS.md#CNTR-SLIM-01`.

### DR-CNTR-02 — Deterministic status derivation

**Statement:** contract `status` is derived deterministically from today's date vs. `vigencia_end`:

- `ACTIVE`: `today < vigencia_end - interval '30 days'`
- `EXPIRING`: `today >= vigencia_end - interval '30 days' AND today <= vigencia_end`
- `EXPIRED`: `today > vigencia_end`
- `RENEWED` and `ARCHIVED` are explicit transitions set by admin action.

Status computed by daily cron; supplier-detail view renders current value via view aggregation.

**Enforcement layer:** cron (`contractExpiryChecker`, canonical `ARCHITECTURE.md > §11.1`) + view / materialized view for supplier-detail aggregation.

**Citation:** `REQUIREMENTS.md#CNTR-SLIM-02, #CNTR-SLIM-03` + `ARCHITECTURE.md > §11.1`.

### DR-CNTR-03 — Cron idempotency

**Statement:** `contractExpiryChecker` cron is idempotent per `(account_id, contract_id, threshold_days, YYYY-MM-DD)` tuple. Email notifications dedupe on that tuple via Upstash `SETNX` with TTL ≥ 48h.

**Rationale:** cron retries, redeploys, multiple invocations in quick succession must not spam the reviewer with duplicate expiry emails.

**Enforcement layer:** infra (Upstash idempotency) + app (cron handler check before enqueue).

**Citation:** `background-jobs-patterns.md > Idempotency` + `ARCHITECTURE.md > §11.1`.

### DR-CNTR-04 — Block flag is UI visibility, not enforcement

**Statement:** the block flag surfaced in supplier detail on `EXPIRED` contract status is read-only UI signal in MVP-v0. Real purchase-flow enforcement (blocking non-compliant POs) is canonical `INTK-06` and belongs to Intake-to-Procure (LATER tag). This rule exists to prevent premature scope creep.

**Enforcement layer:** product — explicit non-goal in `PRD.md > Non-goals`.

**Citation:** `REQUIREMENTS.md#CNTR-SLIM-03` + `REQUIREMENTS.md#INTK-06` + `PRD.md > Non-goals`.

### Contract slim lifecycle state machine

```mermaid
stateDiagram-v2
    [*] --> ACTIVE: upload + manual field entry<br/>(CNTR-SLIM-01)
    ACTIVE --> EXPIRING: today ≥ vigencia_end − 30d<br/>(daily cron)
    ACTIVE --> EXPIRED: vigencia_end passed
    EXPIRING --> EXPIRED: vigencia_end passed
    EXPIRING --> RENEWED: new contract uploaded<br/>same supplier
    EXPIRED --> RENEWED: new contract uploaded
    ACTIVE --> ARCHIVED: admin archives
    EXPIRING --> ARCHIVED: admin archives
    EXPIRED --> ARCHIVED: admin archives
    RENEWED --> [*]: prior contract row → ARCHIVED
    ARCHIVED --> [*]: retention 7y post-archive
```

---

## Platform — Shared Kernel

### DR-PLAT-01 — `account_id` primitive; RLS mandatory

**Statement:** every new Wonow table carries `account_id uuid not null references public.accounts(id)` with RLS enabled and at least one select policy using `public.has_role_on_account(account_id)` before the migration merges. Tables without RLS are not permitted to ship.

**Rationale:** PITFALL #13 (Multi-Tenant RLS Gaps) compounds fast; a single missing policy on a new table leaks cross-tenant data.

**Enforcement layer:** DB (FK + RLS policy on CREATE TABLE) + CI (schema-audit test asserts RLS enabled on every table in `public`) + pgTap per policy.

**Citation:** `REQUIREMENTS.md#PLAT-01` + `apps/web/supabase/AGENTS.md > Security Rules` + `rls-security-patterns.md > RLS baseline`.

### DR-PLAT-02 — `audit_log` INSERT-only

**Statement:** `public.audit_log` allows INSERT only. No UPDATE policy, no DELETE policy for `authenticated` or any non-retention role. Deletes occur exclusively via the `lgpd-retention-cleanup` cron using service role after 7 years.

**Enforcement layer:** DB (REVOKE UPDATE, DELETE ON audit_log FROM authenticated) + migration guard (retention cron refuses to delete audit_log rows regardless of age) + pgTap regression test.

**Citation:** `REQUIREMENTS.md#COMP-AUD-01` + `rls-security-patterns.md > Audit log` + `ARCHITECTURE.md > §g.5`.

### DR-PLAT-03 — LGPD retention classes at ingestion

**Statement:** every row that persists PII or PII-adjacent data carries `retention_class` column with one of `{raw_provider_payload, finding, decision, document, audit, user_profile}`. Retention TTLs:

| `retention_class` | TTL |
|-------------------|-----|
| `raw_provider_payload` | 30 days |
| `finding` | 7 years |
| `decision` | 7 years |
| `document` | 7 years post-archive |
| `audit` | 7 years |
| `user_profile` | indefinite (active) / 2 years post-delete |

Retention cron `/api/cron/retention-enforcer` runs nightly and enforces class-specific deletion; every deletion writes to `audit_log` with `actor_type='system:retention'`.

**Enforcement layer:** DB (NOT NULL on `retention_class`) + cron + audit row per deletion.

**Citation:** `REQUIREMENTS.md#PLAT-06` + `rls-security-patterns.md > PII retention` + `ARCHITECTURE.md > §11.6`.

### DR-PLAT-04 — Feature-flag hybrid with hard-coded defaults for critical flags

**Statement:** runtime reads hit `public.feature_flags_cache` first; on cache miss or stale > 10 min, fall through to PostHog SDK. For critical flags (`rule_version_override`, `provider_enabled_*`, `module_7_slim_enabled`, `hitl_required_threshold`), wrapper falls through to code constants on both failures. Critical flags never silently default to off.

**Enforcement layer:** app (`@kit/analytics` wrapper per `feature-flag-hybrid` canonical pattern) + ci regression test on wrapper behavior.

**Citation:** `REQUIREMENTS.md#PLAT-08` + `architecture-patterns.md > Feature Flag Hybrid` + `ARCHITECTURE.md > §g.12`.

### DR-PLAT-05 — Service-role client allowlist

**Statement:** `getSupabaseServerAdminClient()` is allowed only in: (1) `apps/web/app/api/cron/*`, (2) `apps/web/supabase/migrations/*`, (3) backfill scripts registered in `packages/supabase/service-role-usage.md`. Any other call site is a security issue.

**Enforcement layer:** code review (canonical checklist in `packages/supabase/AGENTS.md`) + grep-based CI lint.

**Citation:** `rls-security-patterns.md > Service role allowed only in` + `packages/supabase/AGENTS.md > Wonow additions`.

### DR-PLAT-06 — PII masking in logs

**Statement:** log entries never include full CNPJ (mask last 4 digits: `12.345.678/0001-**`), never include pessoa física names, never include raw provider payloads (metadata only: provider, request_id, duration_ms, status), never include full email address (log domain only: `user@***.com`).

**Enforcement layer:** `@kit/analytics` logger wrapper enforces masking; `console.*` calls forbidden outside tests.

**Citation:** `logging-observability.md > LGPD PII rules`.

### DR-PLAT-07 — Email dispatch via rate-paced queue

**Statement:** notification emails (status-change alerts, HITL escalation, document expiry, contract expiry) route through a `notifications` outbox table + Vercel Queue consumer with Resend rate-limit pacing. Direct `resend.emails.send()` calls from app code are forbidden.

**Rationale:** `ARCHITECTURE.md > §e bottleneck #12` — alert bursts during batch scan completion can spike Resend throttle.

**Enforcement layer:** app (mailer wrapper in `@kit/mailers`) + grep-based CI lint.

**Citation:** `ARCHITECTURE.md > §g.13` + `AGENTS.md > Package Catalog` (@kit/mailers).

### DR-PLAT-08 — pgTap RLS test per policy

**Statement:** every new RLS policy ships with a pgTap test in `apps/web/supabase/tests/database/` that authenticates as two synthetic users on different `account_id` and asserts (a) user A reads / writes only its own rows, (b) user B cannot read user A's rows, (c) unauthenticated access denied.

**Enforcement layer:** CI blocks merge without corresponding pgTap test.

**Citation:** `rls-security-patterns.md > pgTap tests for RLS` + `apps/web/supabase/AGENTS.md > Testing`.

### Audit log row / partition lifecycle state machine

```mermaid
stateDiagram-v2
    [*] --> HOT: INSERT into audit_log_YYYY_MM<br/>(current month partition)
    HOT --> WARM: month rolls over<br/>new HOT partition created
    WARM --> COLD: age > 12 months<br/>(configurable)
    COLD --> ARCHIVED: nightly archive cron<br/>export to Storage parquet<br/>DETACH PARTITION<br/>retention_class=audit preserved
    ARCHIVED --> PURGED: age > 7 years<br/>(Lei 12.846 legal)
    PURGED --> [*]: Storage object deleted<br/>audit_log(action=retention_purge)
    note right of COLD
        DR-PLAT-02 guard:
        retention cron refuses
        to DELETE audit_log rows.
        Only DETACH + archive.
    end note
```

### Batch scan progress state machine

```mermaid
stateDiagram-v2
    [*] --> INITIATED: /api/compliance/batch<br/>INSERT batch_scans row
    INITIATED --> IN_PROGRESS: first chunk worker starts
    IN_PROGRESS --> COMPLETED: completed_cnpjs = total_cnpjs<br/>failed_cnpjs = 0
    IN_PROGRESS --> PARTIAL: completed + failed = total<br/>failed_cnpjs > 0
    IN_PROGRESS --> FAILED: fatal error<br/>(e.g., provider payment_required)
    PARTIAL --> IN_PROGRESS: admin retries failed chunks
    FAILED --> [*]: admin may re-trigger
    COMPLETED --> [*]: audit_log + notification
    note right of PARTIAL
        Per-chunk DLQ rows
        remain inspectable in
        public.dead_letter_queue.
    end note
```

---

## Cross-module invariants (cross-cutting workstreams per `ROADMAP.md > Coverage`)

### GLUE-B — Cross-context event model

**Statement:** domain events (`SupplierRiskChanged`, `HomologationStateChanged`, `ContractExpiryApproaching`) are the only permitted cross-context communication between bounded contexts (`Compliance`, `Supplier`, `Onboarding`, `Contract`). No direct cross-context DB reads; no direct cross-context function imports. Events are persisted to `public.domain_events` (Platform table) + optionally dispatched via `Vercel Queues` for consumer handlers.

**Enforcement layer:** app (per-context export boundary enforced via `package.json` `exports` and folder layout) + code review.

**Citation:** `ROADMAP.md > Milestone v2.0 > Coverage > GLUE-B` + `PROJECT.md > Key Decisions` (RegTech + API thesis row, 2026-04-17 — hexagonal service layer).

### GLUE-C — Audit trail cross-join

**Statement:** `public.audit_log` is the single shared audit trail consumed by `COMP-AUD-01 + ONBD-01 + CNTR-SLIM-01`. Per-context audit tables are explicitly forbidden (violates LGPD single-source-of-truth for retention + Lei 12.846 audit posture).

**Enforcement layer:** review — new audit tables require explicit ADR under `docs/adr/`.

**Citation:** `ROADMAP.md > Milestone v2.0 > Coverage > GLUE-C`.

---

*Domain rules authored 2026-04-20 as part of system-design pass under `docs/system-design/wonow-api-and-product/`. All rules traceable to canonical `.planning/REQUIREMENTS.md`, `.planning/research/ARCHITECTURE.md`, or `docs/engineering/*.md`. State machines per `AGENTS.md > Diagrams & State Machines`.*
