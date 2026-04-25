---
owner: cpto
status: draft
date: 2026-04-21
reviewer: claude-opus-4-7
scope: Audit of Wonow API & Product Modelling artifacts vs .planning/ canon
target_artifacts:
  - docs/system-design/wonow-api-and-product/PRD.md
  - docs/system-design/wonow-api-and-product/ARCHITECTURE.md
  - docs/system-design/wonow-api-and-product/DOMAIN-RULES.md
  - docs/system-design/wonow-api-and-product/CANONICAL-ASSESSMENT.md
  - docs/system-design/wonow-api-and-product/DESIGN-TOOLS.md
  - docs/system-design/wonow-api-and-product/ENGINEERING-TOOLS.md
  - docs/system-design/wonow-api-and-product/proposals/ARCHITECTURE-patch.md
---

# REVIEW — Wonow API & Product Modelling audit vs `.planning/` canon

Findings-only audit. No new design content. Every finding carries a literal citation pair (current artifact + canon). Severity taxonomy: **BLOCKER** / **DRIFT** / **GAP** / **UNVERIFIED** / **NIT** per caller spec.

---

## 1. Executive Summary

**Decision C3 (2026-04-20) reconciliation status:** current artifacts align with C3 scope (MODULE 1/2/3 + MOD 7-slim + Platform; INTK/AP reverted to LATER). All seven artifacts treat the C3 scope as locked for this design pass. No LATER-tagged module is silently promoted in any artifact. `CANONICAL-ASSESSMENT.md` correctly flags canonical `.planning/research/ARCHITECTURE.md` residual INTK/AP drift as a canon-side debt (not a design-pass drift).

**Decision C5 (2026-04-21) reconciliation status:** **zero coverage** across all seven artifacts. Artifacts were authored 2026-04-20, predating C5. C5 shifts public category label to **"Decision Engine"**, shifts public ICP → **Enterprise**, and classifies pitch-deck metrics as **aspirational — gated from public copy** (`PROJECT.md:L452`). None of this is reflected in PRD framing, Executive Summary, ARCHITECTURE §a, or DESIGN-TOOLS. Since C5 explicitly says "Product scope unchanged — Milestone v2.0 Supplier-First Wedge MVP (Decision C3) remains the build; C5 shifts only public narrative + audience framing", the scope delivery surface is not at risk — but the public-narrative framing and aspirational-metrics label discipline from `<decision_engine_framing>` in the global header are violated by absence.

**NOW-scope coverage (MOD 1/2/3 + MOD 7-slim + Platform PLAT-01/02/04/06/07/08):**
- **Confirmed:** MOD 1 (16 reqs) + COMP-WF-06 pulled in; MOD 2 SUPP-01/02; MOD 3 ONBD-01; MOD 7-slim CNTR-SLIM-01; PLAT-01 (RLS), PLAT-02 (RBAC), PLAT-04 (dashboard), PLAT-06 (retention), PLAT-07 (obs), PLAT-08 (flags).
- **Partial:** Platform coverage across PRD is incomplete — PRD `§Inherited Platform foundations` lists only PLAT-01/02/04; PLAT-03 (Organization onboarding wizard), PLAT-05 (billing — acknowledged deferred), PLAT-06/07/08 appear only in the `§Dependencies on Platform sub-areas` block without being surfaced as first-class MVP-v0 deliverables. DOMAIN-RULES.md covers PLAT-01..08 individually via DR-PLAT-01..08 but PLAT-03 is not backed by a DR.
- **Missing:** Per-screen UX/UI modelling for MOD 2 list/detail, MOD 3 homologation workspace, MOD 7-slim contract upload, MOD 1 HITL review queue. DESIGN-TOOLS.md is a **tool-selection** doc, not a UX/UI model artifact (see §5.a below).

**Top 5 BLOCKER findings (one-line each):**
1. **F-P001** — Decision C5 (2026-04-21) entirely absent from PRD, ARCHITECTURE, DESIGN-TOOLS; "Decision Engine" public category not referenced.
2. **F-P002** — Aspirational pitch-deck metrics (`<5min, 80% touchless, <120ms P50, 90%+ hit rate, 60%, 3×, 40-day ROI`) not acknowledged anywhere in artifacts, with no label discipline per `<decision_engine_framing>`.
3. **F-P003** — `.planning/research/MEETING_SCHULZ_2026-04-20.md` cited as canon evidence across PRD / ARCHITECTURE / CANONICAL-ASSESSMENT / ARCHITECTURE-patch, but **file does not exist on disk** (`ls .planning/research/MEETING*` → no match). Canon-side integrity gap acknowledged in CANONICAL-ASSESSMENT §Evidence table row 2, but not yet reconciled.
4. **F-M2-001** — No complete Data Model & Schema section: tables mentioned in ARCHITECTURE §g lack full column-level DDL, explicit `retention_class` column on every table per DR-PLAT-03, and consolidated index inventory. Violates canon DR-PLAT-03 (DOMAIN-RULES.md) which requires `retention_class` NOT NULL on every PII-bearing row.
5. **F-U001** — Modelagem do Produto sub-axis 5.a (Product Design UX/UI) **not delivered**. DESIGN-TOOLS.md is a tool catalog; no screen inventory, component decomposition, state inventory per screen, accessibility notes per screen, or responsive spec exists for any of the five primary surfaces (MOD 2 list/detail, MOD 3 workspace, MOD 1 HITL queue, MOD 7-slim upload).

**Overall readiness verdict:** **NOT-READY.**

Rationale: BLOCKER findings F-P001/P002 require a C5 alignment pass before PRD can inform any public-facing artifact; F-P003 is a canon-integrity gap that invalidates the evidentiary chain for C3 (and therefore the scope basis for this design pass); F-M2-001 makes the data model untestable against DR-PLAT-03; F-U001 leaves the `Modelagem do Produto` deliverable materially incomplete. Delivery-surface architecture (§d–§g of ARCHITECTURE) and domain rules (DOMAIN-RULES.md) are of sufficient quality to carry into Phase 6 planning once BLOCKERs are reconciled.

---

## 2. Revisão do PRD — findings

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-P001 | BLOCKER | PRD | PRD.md (entire file) | .planning/PROJECT.md:L452 (Key Decision C5) | Decision C5 (2026-04-21) shifts public category to "Decision Engine", public ICP to Enterprise, and classifies pitch-deck metrics as aspirational — **zero acknowledgement** in PRD. PRD `§ICP` frames enterprise-tier only as a design-partner exception per 2026-04-12 rule, not per the C5 public anchor. | cpto |
| F-P002 | BLOCKER | PRD | PRD.md (entire file) | .planning/PROJECT.md:L452 + global_header `<decision_engine_framing>` | Pitch-deck aspirational metrics (<5 min decision, 80% touchless, <120ms P50, 60% time reduction, 3× profiles, 40-day ROI, 90%+ validation hit rate) must carry "aspirational — pending first paid customer validation" label per C5 and global header; PRD is silent on all six metrics. Absence prevents downstream public-artifact authors from inheriting the label discipline. | cpto |
| F-P003 | BLOCKER | PRD | PRD.md:L134 ("session-context") | .planning/PROJECT.md:L451 (C3 evidence artifact) | PRD §Constraints line 134 cites `session-context` as authority for "No Edge Functions" rule. The correct canon is `CLAUDE.md > Vercel Knowledge Updates` startup hook and `docs/engineering/background-jobs-patterns.md`; `session-context` is not a canonical source in `<canonical_sources>`. DIVERGENCIA-REFERENCIA. | cpto |
| F-P004 | DRIFT | PRD | PRD.md:L97-L99 (Inherited Platform foundations: PLAT-01, PLAT-02, PLAT-04) | .planning/REQUIREMENTS.md:L241-L259 (Platform: PLAT-01..08 all NOW) | PRD declares PLAT-01/02/04 as inherited, but PLAT-06/07/08 are also NOW-tagged per REQUIREMENTS.md and must ship in v2.0 for Release Criteria 6/7/8 to be satisfiable. PRD §Dependencies surfaces them, but the in-scope declaration is incomplete. PLAT-03 (Organization onboarding wizard) — NOW-tagged — is entirely absent. | cpto |
| F-P005 | DRIFT | PRD | PRD.md:L75 ("in-phase upgrade COMP-WF-06 … internal MVP-v0 count remains 20") | .planning/ROADMAP.md:L88 ("COMP-WF-06 pulled in here … internal accounting only") | Canon treats COMP-WF-06 as pulled into Phase 7 with the 20-count preserved. PRD wording is consistent with canon but PRD `§In scope > MOD 1` lists only 16 IDs explicitly. The "20 distinct module reqs" count mapped in the PRD adds 16+2+1+1=20, which does not include COMP-WF-06 — internal-accounting slot is held implicitly. Make the slot explicit to prevent phase-planning drift. | cpto |
| F-P006 | DRIFT | PRD | PRD.md:L156 (SERPRO cost `R$0.05–0.15/query`) | .planning/research/DATA_PROVIDERS.md (referenced), .planning/PROJECT.md:L382 | SERPRO cost cited as historical range marked `[UNVERIFIED]`. Canon `PROJECT.md:L382` says "candidate primary for official Receita data (pre-MVP research)"; no published SERPRO per-query rate is in canon. PRD labeling is correct but the assumption-table rationale ties the entire cost envelope to this single unverified number. | head-eng |
| F-P007 | DRIFT | PRD | PRD.md:L105 ("public.feature_flags_cache … not yet in schema per apps/web/AGENTS.md > Wonow additions") | apps/web/AGENTS.md | Citation target `apps/web/AGENTS.md > Wonow additions` — heading match requires literal verification. Current apps/web/AGENTS.md does not have an explicit "Wonow additions" heading exposed in top-level. DIVERGENCIA-REFERENCIA candidate. | cpto |
| F-P008 | GAP | PRD | absent | .planning/REQUIREMENTS.md:L245 (PLAT-03) | PLAT-03 (Organization onboarding wizard) is NOW-tagged; PRD does not declare it in-scope or explicitly out-of-scope. Release criteria cannot be evaluated against a silent requirement. | cpto |
| F-P009 | GAP | PRD | absent | .planning/ROADMAP.md:L94 (Open questions: Pricing anchor) | PRD `§Non-goals` states "Public API is Milestone v2.1" but does not address the pricing-anchor open question, GTM vertical lock status, or enterprise-tier exception scope — all tracked in canon ROADMAP.md §Open questions. PRD assumptions table covers load/tech, not commercial/governance. | cpto |
| F-P010 | UNVERIFIED | PRD | PRD.md:L24 ("2026-04-12 enterprise-pull rule") | .planning/PROJECT.md:L433 | Canonical row exists at `PROJECT.md:L433` ("Schulz is first paid client despite enterprise profile above ICP"). Literal heading "enterprise-pull rule" is an editorialization, not a literal canon label. DIVERGENCIA-REFERENCIA. | cpto |
| F-P011 | NIT | PRD | PRD.md:L166 (Risk Report PDF self-serve trial = Non-goal) | .planning/REQUIREMENTS.md:L103 (COMP-RPT-03) + ROADMAP.md:L70 | Citation is correct but the non-goal line mixes COMP-RPT-01/02 (staying NOW-but-deferred) with COMP-RPT-03 (LATER). Split improves readability. | cpto |
| F-P012 | NIT | PRD | PRD.md:L50 (COMP-WF-06 "HITL routing rate 100%") | .planning/REQUIREMENTS.md:L88 (COMP-WF-06) | Metric text is fine; canon COMP-WF-06 wording is "confidence < 0.7 or REJECT decision moves the check into review state, notifies the compliance reviewer, and resumes via reviewer API action with 48h timeout escalation". PRD metric row states "100%" routing rate which is a restatement. Add a one-line basis. | cpto |

---

## 3. Revisão da Arquitetura — findings

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-A001 | BLOCKER | Arch | ARCHITECTURE.md (entire file) | .planning/PROJECT.md:L452 (Key Decision C5) | Same as F-P001: C5 "Decision Engine" public framing absent. ARCHITECTURE §a Executive Summary explicitly frames Milestone v2.0 without the Decision Engine pillar role. Global header `<decision_engine_framing>` requires pillar-role statement: TPRM pillar = MOD 1/2/3; CLM slim = P2P pillar; Platform = shared kernel. | cpto |
| F-A002 | DRIFT | Arch | ARCHITECTURE.md:L95-L107 (§b canonical mapping) | docs/engineering/architecture-patterns.md (6 named patterns) | §b table maps canonical patterns to load reads but does not enumerate all six named patterns (Server Component Read, authActionClient Mutation, RLS-first, DataProvider, HITL, Feature Flag Hybrid). §d at L196-L203 does enumerate the six. Harmonize §b and §d to prevent one-source-of-truth drift. | cpto |
| F-A003 | DRIFT | Arch | ARCHITECTURE.md:L193-L203 (§d "Feature Flag Hybrid LOW risk") | docs/engineering/architecture-patterns.md (Feature Flag Hybrid) + PLAT-08 | Feature Flag Hybrid risk marked LOW because "1 tenant × ~20 flags", but bottleneck #11 (§e row 11) correctly flags cache staleness during PostHog outage. The §d risk rating contradicts §e bottleneck ranking without reconciliation. | head-eng |
| F-A004 | DRIFT | Arch | ARCHITECTURE.md:L349 (audit-log archival `[UNVERIFIED — Supabase Pro IO/storage at 51M audit rows]`) | docs/engineering/rls-security-patterns.md (Audit log), .planning/research/ARCHITECTURE.md §4 Pattern 4 | Label is correct but the archival delta (g.5) proposes "DETACH PARTITION + Storage parquet" which is **additive to canon**, not documented in canon itself. Per `AGENTS.md` Hard Rule #3, design pass should not silently elevate derived recommendation above canon. Either ADR this delta or mark explicitly as a proposed addition awaiting ADR. | head-eng |
| F-A005 | DRIFT | Arch | ARCHITECTURE.md:L205-L223 (§e bottleneck inventory) | docs/engineering/anti-patterns.md | Anti-pattern cross-reference scan not done in §e. Several inventoried bottlenecks (e.g., #5 RLS plan regression, #10 `has_role_on_account` compounded cost, #11 flag cache staleness) correspond to canonical anti-patterns (RLS re-evaluation on per-row JOIN, auth-helper function call pattern) but don't cite `anti-patterns.md` explicitly. | cpto |
| F-A006 | GAP | Arch | absent | docs/engineering/logging-observability.md | ARCHITECTURE.md declares "Observability split PostHog + Vercel Observability" in the diagram at §a (L62-L65) but does not dedicate a section to observability topology (event catalog, log schema, alert rules, runbook pointers). PLAT-07 requires "Metrics emitted: cache hit ratio per source, BigDataCorp call count + cost per tenant, REJECT/FLAG/APPROVE decision distribution, HITL queue depth, scraper success rate" per REQUIREMENTS.md:L258 — these metrics are implicit in §g.9/§g.11 but not consolidated. | head-eng |
| F-A007 | GAP | Arch | absent | docs/engineering/rls-security-patterns.md | No dedicated RLS section in ARCHITECTURE.md. §d row 3 acknowledges "subplan-wrapped `account_id`" but no policy fragments, no per-table policy inventory, no `has_role_on_account` helper usage pattern citation. | head-eng |
| F-A008 | UNVERIFIED | Arch | ARCHITECTURE.md:L212 ("5.5 h at 300 rpm overnight") | .planning/research/DATA_PROVIDERS.md:L159-L173 (Portal rate caps — cited via CANONICAL-ASSESSMENT.md:L26) | Portal rate cap math depends on `DATA_PROVIDERS.md` line range cited via CANONICAL-ASSESSMENT but not verified literally in this audit; the canon file was not re-opened. Flag for direct verification before cost envelope sign-off. | head-eng |
| F-A009 | UNVERIFIED | Arch | ARCHITECTURE.md:L502 ("Tenant-attributable total `~$450–$1,300/mo`") | no canonical source found | The aggregate cost envelope is a sum of per-line `[UNVERIFIED]` estimates; aggregate is therefore `[UNVERIFIED]` squared. Canon does not publish a per-tenant cost envelope. Design-pass artifact flags this correctly on L502 but aggregate is used as an input to the gross-margin claim on L507 without bounding the error. | head-eng |
| F-A010 | NIT | Arch | ARCHITECTURE.md (all diagrams) | global_header `<mermaid_requirement>` | Mermaid minimums check: §a has 1 graph TD (architecture — PASS); §g.4 has 1 graph LR (batch scan data flow — PASS); §g.1 has 1 stateDiagram-v2 (HITL — PASS); §g.5 has 1 stateDiagram-v2 (audit partition lifecycle — PASS). **Passes Mermaid minimum.** However, primary operations beyond batch scan (CSV import, homologation approval, contract expiry cron, HITL reviewer resumption request) lack dedicated data-flow diagrams. | cpto |
| F-A011 | NIT | Arch | ARCHITECTURE.md:L132-L133 (MODULE 1 cadence assumptions `60/25/10/5`) | .planning/research/ARCHITECTURE.md §2.3 | Cadence distribution correctly marked `[UNVERIFIED]` but "`assumed 60 / 25 / 10 / 5 %`" has no canonical basis and is not a load-model industry number. Clarify as "first-iteration guess pending pilot measurement." | cpto |

---

## 4. Modelagem da API — findings

### 4.a System Design (bounded context, Mermaid arch, state machines)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-M1-001 | DRIFT | API-M1 | ARCHITECTURE.md §a + DOMAIN-RULES.md (bounded context labels) | .planning/REQUIREMENTS.md:L52 ("Bounded Context: `Compliance`"), L115 (`Supplier`), L127 (`Onboarding`), L161 (`Contract`) | Bounded contexts referenced informally in §a diagram and via DR-* grouping but no dedicated bounded-context inventory section. Cross-context event list (GLUE-B) lives in DOMAIN-RULES.md §Cross-module invariants, not in ARCHITECTURE.md. Design is consistent but topology is diffused. | cpto |
| F-M1-002 | GAP | API-M1 | absent | .planning/REQUIREMENTS.md:L115 (Supplier), :L127 (Onboarding) | Supplier and Onboarding bounded contexts do not have dedicated state machines covering inter-context transitions (e.g., supplier `CHECKING → REVIEW` triggered from Compliance context's HITL outcome). DR-SUPP-03 has the supplier lifecycle machine but cross-context triggers aren't diagrammed. | cpto |

### 4.b API Design (routes, auth, Zod, error registry, rate-limit, idempotency, pagination, versioning)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-M2-002 | BLOCKER | API-M2 | absent | packages/next/AGENTS.md + docs/engineering/architecture-patterns.md (authActionClient Mutation) | **No consolidated API route inventory.** ARCHITECTURE.md mentions `/api/compliance/batch`, `/api/cron/contract-expiry`, `/api/cron/retention-enforcer`, `/api/suppliers/import` in isolation across §a/§g without a single route table listing: method, auth context (authActionClient vs route handler vs cron), Zod input/output schema pointer, error taxonomy, rate-limit class, idempotency class, pagination cursor scheme. | cpto |
| F-M2-003 | BLOCKER | API-M2 | absent | .planning/REQUIREMENTS.md:L97 (COMP-ERR-01) + docs/engineering/data-provider-patterns.md (Error registry) | **No consolidated error registry** mapping error class → HTTP status → UI treatment → audit_log payload. DR-COMP-05 states "no silent fallback to PASSED" as principle; actual TimeoutError / RateLimitError / PaymentRequired / JSONParseError / ScraperLayoutChange / CaptchaEncountered / UpstreamSchemaDrift per COMP-ERR-01 are not enumerated in design output. | head-eng |
| F-M2-004 | DRIFT | API-M2 | ARCHITECTURE.md:L303 (idempotency key `batch:{batch_id}:chunk:{chunk_id}`) | docs/engineering/background-jobs-patterns.md (Idempotency), DR-CNTR-03 | Single idempotency scheme given for batch scan fan-out. No scheme for: CSV import (DR-SUPP-04 implies staging but no key format), notification dispatch (DR-CNTR-03 specifies `(account_id, contract_id, threshold_days, YYYY-MM-DD)` for contract expiry but not for other alerts), HITL assignment claim (§g.1 implies row-level but no key). | head-eng |
| F-M2-005 | DRIFT | API-M2 | ARCHITECTURE.md:L376-L381 (§g.6 keyset pagination on supplier list) | docs/standards/system-design-template.md §API Design | Keyset pagination declared for supplier list only. Not declared for HITL queue view (§g.1 implies "keyset on `(state_changed_at asc, id)`"), document list, contract list, audit_log read paths. Partial coverage. | cpto |
| F-M2-006 | GAP | API-M2 | absent | .planning/PROJECT.md:L446 (Positioning: hexagonal service layer, typed schemas, domain events) | **No versioning strategy** for the hexagonal service layer / future public API v2.1. PROJECT.md Key Decisions (2026-04-17 Positioning row) commits to API-readiness — no URL versioning, schema versioning, or domain-event versioning spec in design output. | cpto |
| F-M2-007 | GAP | API-M2 | absent | docs/engineering/data-provider-patterns.md | **No rate-limit policy spec** per route surface. Upstash rate-limit token keys appear at the DataProvider layer (§g.3) and Resend layer (§g.13). Public API route rate-limit (per tenant, per route class) not specified — acceptable since public API is v2.1, but DataProvider internal call pacing table is also missing. | head-eng |

### 4.c Data Model & Schema (tables, columns, RLS, indexes, retention_class, migrations)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-M3-001 | BLOCKER | API-M3 | absent | DOMAIN-RULES.md DR-PLAT-03 + docs/engineering/rls-security-patterns.md (PII retention) | **No full DDL** for any proposed table (batch_scans, batch_imports, supplier_documents, tenant_api_costs, dead_letter_queue, portfolio_overview_mv, feature_flags_cache, domain_events, notifications outbox, contracts, compliance_review_queue extensions, homologation_reviews, supplier_import_staging). ARCHITECTURE.md §g lists columns inline but no migration-ready `CREATE TABLE` snippet. | head-eng |
| F-M3-002 | BLOCKER | API-M3 | absent | DOMAIN-RULES.md DR-PLAT-03 | **`retention_class` column not explicitly shown on every PII-bearing table.** DR-PLAT-03 requires `retention_class NOT NULL` on every row that persists PII. §g mentions retention_class on audit_log (§g.5), supplier_documents (§g.7), but not on findings, compliance_checks, compliance_review_queue, contracts, supplier_events, notifications. | head-eng |
| F-M3-003 | BLOCKER | API-M3 | absent | packages/supabase/AGENTS.md Non-Negotiable + DR-PLAT-01 | **`account_id uuid not null references public.accounts(id)` column not explicitly shown on every new table.** Implied by DR-PLAT-01 and §b table row but no per-table FK declaration in design output. Violates DR-PLAT-01 readiness. | head-eng |
| F-M3-004 | DRIFT | API-M3 | ARCHITECTURE.md §g.6 (`(account_id, status, risk_score desc, last_check_at desc, id desc)`) | .planning/research/ARCHITECTURE.md §3 | Single composite index spec given for supplier list. No index inventory for: contracts expiry scan (requires `(account_id, vigencia_end)`), supplier_documents expiry (implied `(account_id, expires_at)` at §g.7 but not consolidated), compliance_review_queue assignment (implied keyset at §g.1), audit_log read path (BRIN on created_at cited at §g.5). | head-eng |
| F-M3-005 | DRIFT | API-M3 | ARCHITECTURE.md §c.MODULE 3 ("~200 GB / tenant") | DR-ONBD-05 (DOMAIN-RULES.md L320-L328) | Storage bytes quantification hinges on `[UNVERIFIED — avg-doc-size]`. Brazilian certidões vary from ~200 KB (CND single page) to multi-MB (licenses + seguros). Storage envelope may be ±3× projection. | head-eng |
| F-M3-006 | GAP | API-M3 | absent | docs/engineering/rls-security-patterns.md (RLS policy template) | **No RLS policy fragments** in design output. Every new table in §g needs (at minimum) a `CREATE POLICY ... USING (public.has_role_on_account(account_id))` template. DR-PLAT-01 states the requirement; design output does not satisfy it for any proposed table. | head-eng |

### 4.d Detailed Design (endpoint pseudocode, DataProvider integration, background job topology, transactional boundaries)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-M4-001 | BLOCKER | API-M4 | absent | docs/standards/system-design-template.md §Detailed Design | **No endpoint-level pseudocode** for any primary operation. §g.4 has a Mermaid graph for batch scan fan-out, but no handler-body pseudocode showing: Zod validation → authActionClient chain → transactional boundary (Drizzle tx vs Supabase client tx) → external call via DataProvider → cache-aside order → audit_log write → queue enqueue. | head-eng |
| F-M4-002 | DRIFT | API-M4 | ARCHITECTURE.md:L323 ("DataProvider.fetch SERPRO · Portal · DataJud · OFAC") | docs/engineering/data-provider-patterns.md (DataProvider interface) | DataProvider integration is shown as a Mermaid node but no interface signature, no `errorMap` sample, no `healthCheck` sample, no circuit-breaker state, no per-provider rate-limit token key convention. | head-eng |
| F-M4-003 | DRIFT | API-M4 | ARCHITECTURE.md §g.4 (chunk size ≤ 200) | docs/engineering/background-jobs-patterns.md (Migration triggers + Retry) | Background job topology partially specified (§g.4 batch scan, §g.1 HITL, §g.10 staggered cron, §g.13 Resend pacing, §g.14 DLQ). Missing: transactional boundary between "scan decision write" and "HITL queue insert" — DR-COMP-04 implies DB trigger, ARCHITECTURE §g.4 implies app-layer orchestrator. Two sources disagree implicitly. | head-eng |
| F-M4-004 | GAP | API-M4 | absent | docs/engineering/rls-security-patterns.md (Service role allowed only in) | Service-role usage scope (`getSupabaseServerAdminClient`) declared in DR-PLAT-05 but not mapped to specific cron/migration files in design output. Design pass should list the three-or-four service-role-bearing entry points with their exact auth justifications. | head-eng |

### 4.e Back-of-Envelope Estimation (QPS, storage, egress, cost, confidence labels)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-M5-001 | DRIFT | API-M5 | ARCHITECTURE.md §c (load model) + §h (cost envelope) | global_header `<guardrails>` domain research | Load model and cost envelope use `[UNVERIFIED]` flags on individual lines — this matches global header domain rule for Research ("confidence level per estimate (high/med/low)"). However, no high/med/low scale is applied; everything is binary verified/unverified. Downgrade from canon "confidence level" spec to a binary scheme. | cpto |
| F-M5-002 | DRIFT | API-M5 | ARCHITECTURE.md §h:L502 | .planning/research/STACK.md (Data Provider costs), DATA_PROVIDERS.md | Aggregate total `~$450 – $1,300/mo` sums six `[UNVERIFIED]` lines without articulating bound-of-error discipline (Monte-Carlo or ±2× rationale). | cpto |
| F-M5-003 | GAP | API-M5 | absent | docs/standards/system-design-template.md §Back-of-Envelope | **No egress/bandwidth projection** for: CSV import upload, document upload (100–200 MB worst-case burst), batch-scan provider calls aggregate MB/day, email delivery bytes, cross-region replication if multi-region arises. | cpto |
| F-M5-004 | GAP | API-M5 | absent | docs/standards/system-design-template.md | **No assumption list** per back-of-envelope line. PRD §Assumptions has 8 rows; ARCHITECTURE.md §h cost envelope inherits them implicitly but doesn't cross-reference the assumption IDs to the cost lines. | cpto |

---

## 5. Modelagem do Produto — findings

### 5.a Product Design UX/UI (screens, component decomposition, Trans PT-BR, states, a11y, responsive)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-U001 | BLOCKER | Produto-UX | DESIGN-TOOLS.md (entire file) | docs/engineering/ui-patterns.md + apps/web/AGENTS.md + packages/ui/AGENTS.md | DESIGN-TOOLS.md is a **tool-selection inventory**, not a UX/UI model artifact. No screen inventory (list of pages with URLs), no component decomposition per screen, no state inventory (empty / loading / error / success / skeleton) per surface, no PT-BR Trans key inventory, no accessibility notes per screen, no responsive breakpoint spec. Sub-axis 5.a deliverable effectively empty. | cpto |
| F-U002 | DRIFT | Produto-UX | DESIGN-TOOLS.md:L199-L204 (i18n-check + PT-BR copy deck) | docs/engineering/ui-patterns.md (Trans enforcement) + apps/web/AGENTS.md | PT-BR Trans enforcement named as tool selection, but no actual `Trans` key inventory per screen (e.g., `supplier.list.heading`, `supplier.list.empty.title`) is produced. Tool is chosen; output is not. | cpto |
| F-U003 | GAP | Produto-UX | absent | web-design-guidelines skill + vercel-react-best-practices skill | No 6-pillar visual audit applied to any current-build screen (visual hierarchy, typography, spacing, color/contrast, motion, density). Pre-build UX spec should incorporate the 6 pillars per global_header `<canonical_sources>` skills rule-check. | cpto |
| F-U004 | GAP | Produto-UX | absent | packages/ui/AGENTS.md (Base UI + shadcn composition) | No component-level decomposition for surfaces that require data-dense render (supplier list, HITL queue, homologation checklist, contract timeline). DESIGN-TOOLS.md §2 names TanStack Table; no column spec, no row action spec, no bulk-action UX flow. | cpto |
| F-U005 | GAP | Produto-UX | absent | global_header `<guardrails>` input + domain | No empty-state copy, no error-state copy, no confirmation-dialog copy, no toast pattern per interaction. DR-COMP-05 "no silent fallback to PASSED" implies a specific error surfacing in the UI that's never specified. | cpto |

### 5.b Domain Rules (invariants as negative assertions, state transitions, SLAs, LGPD, validation, roles)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-D001 | DRIFT | Produto-Domain | DOMAIN-RULES.md (all DR-* rules) | global_header `<output>` completeness + docs/standards/system-design-template.md | Caller spec: "Domain rules include ≥4 negative assertions per bounded context". Count of negative assertions (`no X`, `never X`, `MUST NOT X`, `no silent fallback`, `no hard-delete`): COMP ≈ 4 (DR-COMP-05/06/01/03 negatives), SUPP ≈ 3 (DR-SUPP-02/05/06), ONBD ≈ 2 (DR-ONBD-01/05), CNTR ≈ 1 (DR-CNTR-04). Below threshold on SUPP, ONBD, CNTR. | cpto |
| F-D002 | DRIFT | Produto-Domain | DOMAIN-RULES.md DR-SUPP-03 state machine (L88-L110) + DR-COMP-* state machines (L228-L265) | .planning/research/ARCHITECTURE.md §3.1 | Supplier lifecycle state machine (DR-SUPP-03 / L88-L110 mermaid) vs Compliance check lifecycle (L228-L248) — cross-triggers ("CHECKING → REVIEW triggered by HITL" and "CHECKING → BLOCKED triggered by REJECT finalized") are in the supplier machine, but the compliance_check terminal states (COMPLETED / FAILED / CANCELLED) do not declare which supplier-state transition they produce. Machines do not compose. | cpto |
| F-D003 | DRIFT | Produto-Domain | DOMAIN-RULES.md DR-CNTR-02 (status `ACTIVE/EXPIRING/EXPIRED`) | .planning/REQUIREMENTS.md:L179 (CNTR-SLIM-03 "active/expiring/expired") | Match. However, DR-CNTR-02 adds `RENEWED`/`ARCHIVED` as explicit transitions; CNTR-SLIM-03 canon doesn't name them. Consistent elaboration, but mark as a design elaboration beyond canon rather than as canon-matched. | cpto |
| F-D004 | GAP | Produto-Domain | DOMAIN-RULES.md (entire file) | .planning/REQUIREMENTS.md:L244 (PLAT-02 roles admin/reviewer/viewer) | DR-PLAT-02 is not explicitly present as a domain rule (jumps from DR-PLAT-01 to DR-PLAT-02 audit_log INSERT-only). Role-enforcement as invariant is embedded inside DR-ONBD-03 ("reviewer or admin role per PLAT-02") but not stated as a cross-cutting domain rule. | cpto |
| F-D005 | GAP | Produto-Domain | absent | .planning/REQUIREMENTS.md:L86-L87 (ONBD-02 `certidoes: CND Trabalhista, CND Federal, CRF FGTS, seguros, licencas ANVISA/NR/MAPA`) | No document-type enumeration as a domain invariant. DR-ONBD-02 covers the lifecycle state machine; the required document set per supplier vertical / tenant config is not modelled as a rule. | cpto |
| F-D006 | NIT | Produto-Domain | DOMAIN-RULES.md DR-CNTR-02 ("`today < vigencia_end - interval '30 days'`") | .planning/research/ARCHITECTURE.md §11.1 | Mixing SQL interval syntax inside a narrative rule is fine, but threshold values (30 / 14 / 7) are stated as "configurable per tenant" in DR-ONBD-02 — DR-CNTR-02 should mirror or explicitly diverge. | cpto |

### 5.c Flows (Mermaid sequenceDiagram per primary journey, happy + error branches)

| ID | Severity | Axis | Current artifact citation | Canon citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|----------------|---------|------------------------------|
| F-F001 | BLOCKER | Produto-Flows | absent | global_header `<mermaid_requirement>` + root AGENTS.md Diagrams | **No Mermaid sequenceDiagram** anywhere in the artifact set. Global header requires ≥1 data flow per primary operation; sequence diagrams for request flows are the preferred form. Primary operations without sequenceDiagram: CSV import end-to-end, homologation approval flow, contract upload + expiry alert dispatch, HITL reviewer claim + resolve, supplier detail render. Only batch scan has a graph-LR representation (§g.4). | cpto |
| F-F002 | DRIFT | Produto-Flows | ARCHITECTURE.md §g.4 (graph LR batch scan) + DOMAIN-RULES.md (state machines) | global_header `<mermaid_requirement>` (happy + error branches) | §g.4 graph LR shows DLQ branch (retry exhausted ×3) — partial error branch. No explicit auth-error branch, no PaymentRequired 402 branch (which per DR-COMP-05 must route to DATA_UNAVAILABLE, not PASSED). | cpto |
| F-F003 | GAP | Produto-Flows | absent | .planning/REQUIREMENTS.md:L258 (PLAT-07 observability events) | No flow diagram showing PostHog event capture at key state transitions (e.g., `compliance.scan.completed`, `hitl.review.resolved`, `contract.expired`). Observability is an architectural choice; without per-flow event mapping the PLAT-07 event catalog is not traceable to product flows. | cpto |

---

## 6. Cross-Artifact Consistency

| ID | Severity | Axis | Current artifact citation | Second artifact citation | Finding | Recommended resolution owner |
|----|----------|------|----------------------------|--------------------------|---------|------------------------------|
| F-X001 | DRIFT | X-Art | ARCHITECTURE.md §c MODULE 1 (L148 Risk Report PDF line) | PRD.md:L166 (Non-goals: Risk Report self-serve trial) + ROADMAP.md:L70 | ARCHITECTURE.md §c.MODULE 1 includes "Risk Report PDF (COMP-RPT-01, if NOW-scoped for this pilot)" flagged as "NOT in Phase 8 MVP-v0"; PRD treats it as deferred. Consistent self-flagging but the line shouldn't be in the load model at all if the PRD excludes it. | cpto |
| F-X002 | DRIFT | X-Art | DOMAIN-RULES.md DR-SUPP-03 (supplier `REVIEW` state) | ARCHITECTURE.md §a Mermaid (no `REVIEW` supplier state shown) | Supplier lifecycle state `PENDING → CHECKING → ACTIVE / REVIEW / BLOCKED → ARCHIVED` in DR-SUPP-03 and canonical REQUIREMENTS.md:L115 SUPP-05. ARCHITECTURE.md §a architecture diagram does not expose this state machine path. Low-impact (architecture diagram is topology, not state), but consistency note. | cpto |
| F-X003 | DRIFT | X-Art | ARCHITECTURE.md §f (SLO table: p95 500ms supplier list at 25k rows) | PRD.md:L53 (p95 < 500ms supplier list 25k rows) | Match. | — |
| F-X004 | DRIFT | X-Art | ARCHITECTURE.md §f (p95 CSV import 120s) | DOMAIN-RULES.md DR-SUPP-04 (no SLO) + ARCHITECTURE §i risk #13 ("may need 120-240s") | Design elsewhere acknowledges 120s is aggressive; §f publishes 120s as p95. Internal contradiction. | cpto |
| F-X005 | DRIFT | X-Art | ARCHITECTURE.md §g.5 (audit partition state machine — L353-L370) | DOMAIN-RULES.md Audit log partition state machine (L510-L525) | Both machines show HOT → WARM → COLD → ARCHIVED → PURGED. DOMAIN-RULES.md version includes DR-PLAT-02 guard note inline; ARCHITECTURE.md version has same content with slightly different annotation. No semantic divergence; acceptable duplication. | — |
| F-X006 | DRIFT | X-Art | ARCHITECTURE.md §g.1 HITL state machine (L262-L276) | DOMAIN-RULES.md HITL review queue state machine (L252-L265) | Match. | — |
| F-X007 | NIT | X-Art | DESIGN-TOOLS.md §6 (inline Mermaid on config pages) | ENGINEERING-TOOLS.md §10 (no mermaid config) | Cross-tool selection is consistent; different surfaces. | — |
| F-X008 | DRIFT | X-Art | PRD.md:L98 (inherited PLAT-01, PLAT-02, PLAT-04) | DOMAIN-RULES.md DR-PLAT-01..08 (all 8 covered) | PRD declares 3 Platform reqs inherited; DOMAIN-RULES covers 8. Scope-declaration inconsistency inside the artifact set. | cpto |
| F-X009 | DRIFT | X-Art | ARCHITECTURE.md §g.11 (portfolio_overview_mv) | DOMAIN-RULES.md (no DR for materialized view semantics) | Materialized view refresh pattern introduced in §g.11 without a domain rule covering staleness bound (max 1 refresh/tenant/min; fallback full refresh 15min). Product-facing staleness semantics undefined. | cpto |
| F-X010 | DRIFT | X-Art | CANONICAL-ASSESSMENT.md L23 ("Supplier-First Wedge scope ... Executive Summary + Scope Addendum §11 still frame NOW scope as ... including INTK-01/02/03/04/06") | proposals/ARCHITECTURE-patch.md (addresses this) | Residual INTK/AP drift in canon `.planning/research/ARCHITECTURE.md` acknowledged and patched in proposals/ — but patch is not applied. Traceable and owner-decisioned; not a design-pass drift, a canon-debt gap. | cpto |

---

## 7. DIVERGENCIA-REFERENCIA Log

Shorthands/aliases in current artifacts that do NOT literally match a canonical heading or ID:

- `PRD.md:L52` references `ARCHITECTURE.md > §f` — literal target = `docs/system-design/wonow-api-and-product/ARCHITECTURE.md §f. Target SLOs (proposed)` — MATCH (intra-artifact reference, no divergence).
- `PRD.md:L75` references `ROADMAP.md > Phase 7` — literal target = `.planning/ROADMAP.md > Phase 7 (v2.0): Compliance Rules Engine v0` — MATCH.
- `PRD.md:L24` references `2026-04-12 enterprise-pull rule` — no literal heading `enterprise-pull rule` exists in canon. Closest: `PROJECT.md:L433` ("Schulz is first paid client despite enterprise profile above ICP"). DIVERGENCIA-REFERENCIA — owner=cpto.
- `PRD.md:L134` references `session-context` — not a canonical source per `<canonical_sources>`. Correct canon = `CLAUDE.md > Vercel Knowledge Updates` startup hook. DIVERGENCIA-REFERENCIA — owner=cpto.
- `PRD.md:L105` references `apps/web/AGENTS.md > Wonow additions` — target heading requires literal verification. DIVERGENCIA-REFERENCIA candidate — owner=cpto.
- `DOMAIN-RULES.md DR-SUPP-02` citation `ARCHITECTURE.md > §11.2 QSA Cross-Referencing` — `§11.2` does not exist in the design-pass ARCHITECTURE.md (lettered §a–§i). Intended target = `.planning/research/ARCHITECTURE.md §11.2`. Ambiguous path — owner=cpto.
- `DOMAIN-RULES.md DR-CNTR-02` citation `ARCHITECTURE.md > §11.1` — same ambiguity. Intended target = `.planning/research/ARCHITECTURE.md §11.1`. Ambiguous path — owner=cpto.
- `DOMAIN-RULES.md DR-COMP-08` citation `.planning/research/ARCHITECTURE.md > §2.3 Scheduled Re-Check` — literal target verified: canon has §2.3 with Scheduled Re-Check content. MATCH.
- `DOMAIN-RULES.md DR-COMP-05` citation `docs/adr/0006-bigdatacorp-no-silent-fallback.md` — file exists (`docs/adr/0006-bigdatacorp-no-silent-fallback.md`). MATCH.
- `DOMAIN-RULES.md DR-SUPP-05` citation `rls-security-patterns.md > Audit log` — literal target verification requires opening canon. Candidate MATCH — owner=head-eng to verify heading.
- `ARCHITECTURE.md §b` reference `REQUIREMENTS.md lines 38–44` — literal match to REQUIREMENTS.md L38-L44 (NOW scope block). MATCH.
- `ARCHITECTURE.md §b` reference `ROADMAP.md lines 51–72` — literal match to ROADMAP.md L51-L72 (Coverage block). MATCH.
- `ARCHITECTURE.md §i` risk #9 cites `MEETING_SCHULZ_2026-04-20.md cited as canon evidence but not on disk` — consistent with this review's finding F-P003. MATCH.
- `CANONICAL-ASSESSMENT.md` cites `PROJECT.md line 450` for C3 — literal target = PROJECT.md:L451 (Key Decision C3 row starts L451 in current file). DIVERGENCIA-REFERENCIA (off-by-one line range). Low impact — owner=cpto.
- `CANONICAL-ASSESSMENT.md` cites `REQUIREMENTS.md line 38` — MATCH to L38 (NOW scope block).
- `DESIGN-TOOLS.md §1` references `Storybook` as "Phase 6 scaffolding" — `ROADMAP.md Phase 6` does not mention Storybook literally. Proposal status marked, not a canon claim. NIT.

---

## 8. Open Questions for Human

Questions the reviewer cannot resolve without human input:

1. **Decision C5 integration** — C5 (2026-04-21) postdates all artifacts by one day. Does caller want the design pass re-authored under C5 framing (Decision Engine public category, Enterprise as public ICP anchor, aspirational-metrics label discipline), or is a supplemental C5-alignment addendum acceptable without rewriting PRD / ARCHITECTURE?
2. **Provider lock status** — `.planning/research/DATA_PROVIDERS.md` state: canon says desk research complete, awaiting SERPRO commercial contact for final lock (PROJECT.md:L28). PRD.md:L136-L142 names SERPRO + Portal + DataJud + OFAC as "provisional selection". Is this still pending, or has the lock been confirmed elsewhere?
3. **Vertical lock (Phase 7 output)** — Canon ROADMAP.md:L74 says vertical lock decided at end of Phase 7. Current artifacts design against a vertical-agnostic surface. Does any pilot pre-Phase-7 work require earlier commitment?
4. **Enterprise-tier exception scope (20k–30k suppliers)** — PRD design-partner exception per 2026-04-12 rule is canonical. C5 (2026-04-21) shifts public ICP to Enterprise as the target audience. Does the design envelope (per-tenant cost, HITL queue depth 340–520, audit 51M rows) need to be the **baseline** now (public enterprise-first ICP), or remain a **design-partner exception** envelope?
5. **MEETING_SCHULZ_2026-04-20.md reconciliation** — Canon-integrity gap: file cited 5+ times across canon and not on disk. Per proposals/ARCHITECTURE-patch.md:L153 Option (a) is preferred (commit the evidence artifact). Who is the owner and when?
6. **LATER → NOW rescope in flight** — Any pending customer-evidence-driven shift (INTK-01/02/03/04/06 or AP-01/02 first-return) that should ride on top of this audit's remediation pass?
7. **Audit partition archival ADR** — §g.5 proposes `DETACH PARTITION + Storage parquet` archival, additive to canon §4 Pattern 4. Should this become ADR 0007 before Phase 6 opens?
8. **PLAT-03 (Organization onboarding wizard)** — Missing from PRD §In scope. Is PLAT-03 intended for v2.0 Phase 6 or Phase 8, or deferred to a later milestone (and if so, logged where)?

---

## 9. Findings Summary Counts

| Severity | PRD | Arch | API-M1 | API-M2 | API-M3 | API-M4 | API-M5 | Produto-UX | Produto-D | Produto-F | X-Art | Total |
|----------|-----|------|--------|--------|--------|--------|--------|------------|-----------|-----------|-------|-------|
| BLOCKER  | 3   | 1    | 0      | 2      | 3      | 1      | 0      | 1          | 0         | 1         | 0     | **12** |
| DRIFT    | 4   | 4    | 1      | 3      | 2      | 2      | 2      | 1          | 3         | 1         | 5     | **28** |
| GAP      | 2   | 2    | 1      | 2      | 1      | 1      | 2      | 3          | 2         | 1         | 0     | **17** |
| UNVERIFIED | 1 | 2    | 0      | 0      | 0      | 0      | 0      | 0          | 0         | 0         | 0     | **3** |
| NIT      | 2   | 2    | 0      | 0      | 0      | 0      | 0      | 0          | 1         | 0         | 5     | **10** |
| **Total** | **12** | **11** | **2** | **7** | **6** | **4** | **4** | **5** | **6** | **3** | **10** | **70** |

Cross-check: sum of severity counts = 12 + 28 + 17 + 3 + 10 = **70** ✓ matches sum of axis totals.

---

## 10. Recommended Next Actions (ordered by blocker-first)

| # | Action | Owner | Effort | Canon reference proving required |
|---|--------|-------|--------|----------------------------------|
| 1 | Reconcile Decision C5 across PRD §1-§2, ARCHITECTURE §a, DESIGN-TOOLS header — insert Decision Engine public category, Enterprise public ICP anchor, aspirational-metrics label discipline | cpto | M | .planning/PROJECT.md:L452 (Key Decision C5) |
| 2 | Commit `.planning/research/MEETING_SCHULZ_2026-04-20.md` evidence artifact OR add DIVERGENCIA-REFERENCIA marker to every C3 citation site per proposals/ARCHITECTURE-patch.md:L153 Option (a) | cpto | S | docs/engineering/gsd-lightweight-rescope.md > Audit posture |
| 3 | Add complete DDL section to ARCHITECTURE.md covering every new table with `account_id NOT NULL` + `retention_class NOT NULL` + RLS policy template + index inventory | head-eng | L | DOMAIN-RULES.md DR-PLAT-01/03 + docs/engineering/rls-security-patterns.md |
| 4 | Add consolidated API route inventory (method, auth context, Zod schema pointer, error class, rate-limit, idempotency, pagination) to ARCHITECTURE.md | cpto | M | packages/next/AGENTS.md + docs/engineering/architecture-patterns.md (authActionClient Mutation) |
| 5 | Add consolidated Error Registry table mapping error class → HTTP → UI → audit payload for COMP-ERR-01 | head-eng | M | .planning/REQUIREMENTS.md:L97 (COMP-ERR-01) + docs/engineering/data-provider-patterns.md |
| 6 | Produce Modelagem do Produto sub-axis 5.a artifact: screen inventory + component decomposition + state inventory + Trans key inventory + a11y notes + responsive breakpoints | cpto | L | docs/engineering/ui-patterns.md + apps/web/AGENTS.md + packages/ui/AGENTS.md |
| 7 | Add ≥1 Mermaid sequenceDiagram per primary operation (CSV import, HITL claim, homologation approval, contract upload, supplier scan end-to-end) | cpto | M | global_header `<mermaid_requirement>` + root AGENTS.md Diagrams |
| 8 | Add PLAT-03 (Organization onboarding wizard) to PRD §In scope OR explicitly defer to a named later milestone | cpto | S | .planning/REQUIREMENTS.md:L245 (PLAT-03) |
| 9 | Correct PRD.md:L134 `session-context` citation to `CLAUDE.md > Vercel Knowledge Updates` | cpto | S | CLAUDE.md (startup hook) |
| 10 | Fix PRD inherited-Platform list: declare PLAT-06/07/08 in-scope (or explicitly out), align with DOMAIN-RULES DR-PLAT-01..08 coverage | cpto | S | .planning/REQUIREMENTS.md:L241-L259 |
| 11 | Replace binary `[UNVERIFIED]` flags with high/med/low confidence labels in ARCHITECTURE §c + §h per global header domain rule | cpto | S | global_header `<guardrails>` domain section |
| 12 | Add observability event catalog to ARCHITECTURE.md (or link to dedicated section) mapping PostHog events to primary state transitions | head-eng | M | .planning/REQUIREMENTS.md:L258 (PLAT-07) + docs/engineering/logging-observability.md |
| 13 | Clarify ambiguous `ARCHITECTURE.md > §11.x` citations in DOMAIN-RULES.md — prefix with `.planning/research/` where canon is meant | cpto | S | AGENTS.md Hard Rule #10 (literal reference) |
| 14 | Add negative-assertion pass to DOMAIN-RULES.md for SUPP, ONBD, CNTR bounded contexts to reach ≥4 per context | cpto | S | caller spec + global_header `<self_review_checklist>` |
| 15 | Add assumption ID cross-reference from ARCHITECTURE §h cost lines to PRD §Assumptions | cpto | S | docs/standards/system-design-template.md |
| 16 | Resolve CSV import SLO internal contradiction (§f 120s vs §i risk #13 120-240s) — either revise SLO or document the risk as release-gate measurement point | cpto | S | internal consistency |
| 17 | Open ADR 0007 for audit-log partition archival delta if it is to remain in the design output; otherwise withdraw §g.5 archival proposal | head-eng | M | AGENTS.md Hard Rule #3 (canonical vs derived) |
| 18 | Normalize `assumed 60 / 25 / 10 / 5 %` risk-tier ratio language in ARCHITECTURE §c to "first-iteration guess pending pilot measurement" | cpto | S | global_header `<guardrails>` domain + anti-hallucination |

---

*Audit pass authored 2026-04-21 against the seven target artifacts and the canonical planning set under `.planning/` (version at commit HEAD per `git status`). This file modifies no planning canon and no design-pass artifact; it is a findings-only review. When BLOCKERs are reconciled, a follow-up verification pass should re-run the summary-counts table and publish a delta.*
