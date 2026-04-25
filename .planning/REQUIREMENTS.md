# Requirements: Wonow

**Defined:** 2026-04-06
**Core Value:** Mid-market companies lose ~R$2M/year on unstructured purchasing, fragmented supplier workflows, fiscal errors, and compliance exposure. Wonow starts by centralizing supplier intelligence, homologation, and compliance decisioning, then expands that foundation into broader procurement execution.

**Canonical note:** This file defines the official Wonow module map and scope. Benchmark parity, competitor features, and evidence tracking live in `.planning/research/BENCHMARK_PARITY.md`.

---

## Product Catalog

Wonow is organized as a catalog of five core products + modular add-ons + shared platform, with an orthogonal priority axis.

**Products (5 core families):**

1. **Suppliers & Risk** — supplier intelligence, compliance, homologation, document control. Covers MODULE 1, MODULE 2, MODULE 3.
2. **Intake-to-Procure** — buyer-side requisition, approval, compliance gate. Covers MODULE 5.
3. **Contract Lifecycle Management** — contract repository, expiry control, renewal tracking. Covers MODULE 7-slim (NOW) and MODULE 7-full (LATER).
4. **Procure-to-Pay** — PO, receiving, invoice, NF-e match, AP automation. Covers MODULE 8.
5. **Source-to-Pay** — RFQ, sourcing, supplier discovery. Covers MODULE 6.

**Add-Ons (modular, sellable independently):**

- **Spend Insights** — MODULE 4
- **AI Agents** — MODULE 10 (dual placement: also referenced as Platform > AI Platform shared kernel lens for AI-01/02/06)
- **Integrations Ecosystem** — MODULE 9

**Platform (shared kernel, not sellable) — 5 sub-areas:**

- Identity & Tenancy (PLAT-01, PLAT-02, PLAT-03)
- Core Operations (PLAT-04, PLAT-05 — billing deferred)
- Data Governance (PLAT-06)
- Observability & Flags (PLAT-07, PLAT-08)
- AI Platform (shared kernel lens over MODULE 10 AI-01, AI-02, AI-06)

**Priority axis (orthogonal, volatile):** every MODULE, Add-On, and Platform area carries exactly one priority tag — **NOW** / **NEXT** / **LATER** / **OUT-OF-SCOPE** — that moves with validated customer pull without changing catalog structure.

**Current NOW scope (rescoped 2026-04-20, Key Decision C3):**
- Suppliers & Risk (MODULE 1, MODULE 2, MODULE 3)
- Contract Lifecycle Management slim slice (MODULE 7-slim)
- Platform foundations (PLAT-01..08)

**Current LATER scope:** Intake-to-Procure (MODULE 5 — all reqs, including INTK-01/02/03/04/06 reverted NOW→LATER on 2026-04-20 per Key Decision C3), Procure-to-Pay (MODULE 8 — all reqs, including AP-01/02 reverted NOW→LATER on 2026-04-20 per Key Decision C3), MODULE 7-full, Source-to-Pay (MODULE 6), Spend Insights (MODULE 4), AI Agents (MODULE 10), Integrations Ecosystem (MODULE 9). Each can shift to NOW/NEXT on validated customer pull without rewriting the catalog; INTK-01/02/03/04/06 and AP-01/02 tracked as first-return candidates once 2nd/3rd customer evidence arrives.

---

## Shipped Milestones

- ✅ **Milestone v1.0 Go-Live Foundation** — Shipped 2026-04-17. 29/34 infrastructure requirements (SUPA / AUTH / ENV / DEPLOY / OBS) closed; 5/34 (LEGAL-01..05) deferred per Decision C2. Full record archived in [`milestones/v1.0-REQUIREMENTS.md`](./milestones/v1.0-REQUIREMENTS.md). Product-module coverage below is unchanged by v1.0 close.

---

## MODULE 1: Compliance Intelligence — Family: Suppliers & Risk (Product) — Tag: NOW — Bounded Context: `Compliance`

_"Esse fornecedor tem risco regulatorio?"_

### Data Sources

- [ ] **COMP-DATA-01**: BigDataCorp integration for CNPJ lookup (R$0.02), KYC (R$0.05), processos judiciais (R$0.07-0.13)
- [ ] **COMP-DATA-02**: CEIS/CNEP scraper via Portal da Transparencia with Puppeteer + layout change detection
- [ ] **COMP-DATA-03**: Receita Federal situacao cadastral check (active/suspended/cancelled)
- [ ] **COMP-DATA-04**: TST processos trabalhistas check with configurable threshold per tenant
- [ ] **COMP-DATA-05**: OFAC/SDN international sanctions check with fuzzy name matching (free, weekly update)
- [ ] **COMP-DATA-06**: QSA PEP check (Pessoa Exposta Politicamente) via BigDataCorp
- [ ] **COMP-DATA-07**: Supplier tax regime identification (Simples Nacional/Lucro Real/Lucro Presumido/MEI)
- [ ] **COMP-DATA-08**: SERPRO integration as secondary official source for regulated clients (audit trail)
- [ ] **COMP-DATA-09**: Cache layer with per-source TTL (CNPJ: 24h, lawsuits: 2h, CEIS/CNEP: 6h, OFAC: 24h) via Upstash Redis
- [ ] **COMP-DATA-10**: Data sources abstracted behind DataProvider interface for future provider swap
- [ ] **COMP-DATA-11**: System distinguishes DATA_UNAVAILABLE from PASSED (scraper failure != clean result)
- [ ] **COMP-DATA-12**: QSA cross-reference against all suppliers in same organization — detect CNPJs sharing QSA members (partial/full overlap) with existing suppliers; generate finding `qsa_overlap_with_existing_supplier` with linked supplier IDs for reviewer context (resolves Schulz pain point: vendor creating new CNPJ to hide dirty record of related entity)

### Rules Engine

- [ ] **COMP-RULE-01**: Compliance Rules Engine executes 4 REJECT rules (short-circuit) + 7 FLAG rules (accumulate) deterministically
- [ ] **COMP-RULE-02**: REJECT rules: CNPJ inativo (R001), CEIS sancionado (R002), situacao cadastral irregular (R003), OFAC/SDN match (R004)
- [ ] **COMP-RULE-03**: FLAG rules: CNEP listado (F001), CND vencida (F002), debitos trabalhistas > threshold (F003), processos judiciais > threshold (F004), QSA com PEP (F005), empresa < 12 meses (F006), capital social incompativel (F007)
- [ ] **COMP-RULE-04**: Risk score computed as weighted sum of FLAG severities (0-100), configurable thresholds per tenant via tenant_rule_configs
- [ ] **COMP-RULE-05**: ComplianceDecision structured output: decision (APPROVED/REJECTED/REVIEW_REQUIRED), confidence (0-1), risk_score (0-100), findings[], reasoning, model_id, rag_chunks_used[]
- [ ] **COMP-RULE-06**: Rules versioned in git with rule_version hash in audit_log for reproducibility

### Workflow

- [ ] **COMP-WF-01**: Vercel-native batch scan orchestration (`/api/compliance/batch` + Fluid Compute + queue fan-out) processes 1 supplier check per unit of work with independent retry/resume semantics tracked in Supabase
- [ ] **COMP-WF-02**: Activity chain per supplier: BigDataCorp -> CEIS -> CNEP -> Receita -> TST -> aggregate -> apply rules -> decision
- [ ] **COMP-WF-03**: Rate limiting per data source via platform concurrency controls, queue fan-out limits, and Upstash-backed idempotency/rate-limit guards
- [ ] **COMP-WF-04**: Progress tracking visible to user during batch scan
- [ ] **COMP-WF-05**: Batch scan triggered by: CSV upload, scheduled re-check, manual bulk action
- [ ] **COMP-WF-06**: Human-in-the-loop: confidence < 0.7 or REJECT decision moves the check into review state, notifies the compliance reviewer, and resumes via reviewer API action with 48h timeout escalation

### Audit & Compliance

- [ ] **COMP-AUD-01**: Audit trail INSERT-only with 7-year retention (rule_version, decision, findings, timestamps, actor, data source responses)
- [ ] **COMP-AUD-02**: Every compliance decision traceable to: which rules ran, which data sources were consulted, what raw data was returned, who/what made the decision (engine/llm/human)

### Error Handling

- [ ] **COMP-ERR-01**: Error registry with explicit exception classes per data source (TimeoutError, RateLimitError, PaymentRequired for BigDataCorp 402, JSONParseError, ScraperLayoutChange, CaptchaEncountered, UpstreamSchemaDrift), each with defined rescue action and user-facing treatment. No silent fallback to PASSED on any unhandled error — all unknown errors route to DATA_UNAVAILABLE. Zod schema validation on every external response before persisting.

### Risk Report

- [ ] **COMP-RPT-01**: Portfolio-level Risk Report (all suppliers) as PDF/HTML with risk cards per supplier, aggregated risk summary, actionable recommendations
- [ ] **COMP-RPT-02**: MVP: sales team imports prospect CSV and generates report internally for CFO presentations
- [ ] **COMP-RPT-03**: Later: self-serve trial where prospects upload CSV and receive report with supplier cap (e.g., 50 suppliers free)

---

## MODULE 2: Supplier Management — Family: Suppliers & Risk (Product) — Tag: NOW — Bounded Context: `Supplier`

_"Qual o status de cada fornecedor?"_

- [ ] **SUPP-01**: Supplier database stores CNPJ, razao social, nome fantasia, risk score, status, findings, compliance history, metadata per organization
- [ ] **SUPP-02**: User can import suppliers via CSV upload with CNPJ validation, format detection, and deduplication
- [ ] **SUPP-03**: User can view supplier detail with compliance history timeline, current status, findings by source, and risk trend
- [ ] **SUPP-04**: User can search and filter suppliers by risk level, status, industry (CNAE), UF, and last check date
- [ ] **SUPP-05**: Supplier lifecycle state machine: PENDING -> CHECKING -> ACTIVE/REVIEW/BLOCKED -> ARCHIVED with audit trail on every transition
- [ ] **SUPP-06**: System sends email alerts when supplier compliance status changes (new findings, status change, risk score movement)
- [ ] **SUPP-07**: Each finding and external data point tagged with source type (automatic_fetch/manual_upload/supplier_provided/scraper) and fetched_at timestamp; supplier detail view renders "Consulta automática" / "Upload manual" / "Portal do fornecedor" / "Scraper" badges per data source (Linkana-style transparency pattern)
- [ ] **SUPP-08**: "Baixar informações públicas" batch action in supplier detail — on-demand Vercel Queue job bundles all fetched public certidões/reports as timestamped PDFs in a downloadable ZIP for offline audit

---

## MODULE 3: Supplier Onboarding & Homologation — Family: Suppliers & Risk (Product) — Tag: NOW — Bounded Context: `Onboarding`

_"Como qualificar e homologar um fornecedor novo?"_

- [ ] **ONBD-01**: Internal homologation workspace where the buyer team reviews supplier status, findings, required documents, and pending actions
- [ ] **ONBD-02**: Document tracking with expiry alerts (certidoes: CND Trabalhista, CND Federal, CRF FGTS, seguros, licencas ANVISA/NR/MAPA)
- [ ] **ONBD-03**: Qualification workflow configurable per tenant (steps, required docs, reviewer flow, approval outcome)
- [ ] **ONBD-04**: Continuous monitoring post-homologation: scheduled re-checks (configurable frequency), alert on status change
- [ ] **ONBD-05**: Later: supplier self-service portal where suppliers upload documents, fill qualification forms, and track onboarding status

---

## MODULE 4: Spend Insights — Add-On — Tag: LATER — Bounded Context: `Spend`

_"Onde estamos gastando e quanto podemos economizar?"_

- [ ] **SPND-01**: Spend visibility by category, supplier, and cost center via ERP data import (CSV or ERP connector)
- [ ] **SPND-02**: Spend dashboard with trends, anomalies, top suppliers by volume, and category breakdown
- [ ] **SPND-03**: Supplier switching simulation: compare alternatives by price, risk score, location, delivery time
- [ ] **SPND-04**: Basic price benchmarking from aggregated anonymized data across Wonow clients

---

## MODULE 5: Intake & Approval — Family: Intake-to-Procure (Product) — Tag: LATER (all reqs — INTK-01/02/03/04/06 reverted NOW→LATER on 2026-04-20 per Key Decision C3; INTK-05 stays LATER) — Bounded Context: `Procurement`

_"Como estruturar e aprovar uma compra?"_

**Priority-tag note (2026-04-20):** MODULE 5 was temporarily promoted partial (INTK-01/02/03/04/06) NOW on 2026-04-17 for a broader "Supplier-First S2P MVP" framing. After the Schulz meeting 2026-04-20 (`.planning/research/MEETING_SCHULZ_2026-04-20.md`) surfaced zero customer appetite for Intake replacement (3-year-entrenched ABC procurement system at the design-partner account) and internal team sync converged on supplier-first-only focus, Key Decision C3 reverted the whole module to LATER. INTK-01/02/03/04/06 are first-return candidates to NOW on validated 2nd/3rd customer pull.

- [ ] **INTK-01** _(LATER — reverted 2026-04-20 C3)_: Purchase requisition creation with configurable intake form (fields, categories, mandatory fields per tenant)
- [ ] **INTK-02** _(LATER — reverted 2026-04-20 C3)_: Approval workflow engine: multi-level, configurable per tenant (by amount, category, department, supplier risk)
- [ ] **INTK-03** _(LATER — reverted 2026-04-20 C3)_: Intake-first flow (a la Zip): any employee submits request, system routes to right approvers
- [ ] **INTK-04** _(LATER — reverted 2026-04-20 C3)_: Compliance check embedded in approval flow: supplier auto-checked when named in requisition, approver sees risk score
- [ ] **INTK-05** _(LATER)_: Budget control per cost center with alerts on overspend
- [ ] **INTK-06** _(LATER — reverted 2026-04-20 C3)_: Block purchases from non-compliant suppliers automatically (REJECTED status = purchase blocked)

---

## MODULE 6: Sourcing — Family: Source-to-Pay (Product) — Tag: LATER — Bounded Context: `Sourcing`

_"Quem pode fornecer e a que preco?"_

- [ ] **SRCE-01**: RFQ (Request for Quotation) creation with item specs, quantities, delivery requirements, and compliance criteria
- [ ] **SRCE-02**: RFQ distribution to selected suppliers with response collection and deadline management
- [ ] **SRCE-03**: Supplier response comparison with scoring matrix (price, risk score, delivery, location, compliance status)
- [ ] **SRCE-04**: Supplier discovery from enriched database: find new suppliers by CNAE, UF, porte, risk level

---

## MODULE 7 (slim): Contract Expiry Control — Family: Contract Lifecycle Management (Product) — Tag: NOW — Bounded Context: `Contract`

_"O contrato com esse fornecedor está vencido?"_

Slim slice added to current build after CEO review decision on 2026-04-12 to close Schulz pain point 6 (invoices historically paid on expired contracts). Full MODULE 7 CLM (AI extraction, PO/NF-e cross-check, renewal workflow) belongs to the same Contract Lifecycle Management product family but carries LATER tag until validated customer pull shifts it.

- [ ] **CNTR-SLIM-01**: Contract upload with manual field entry — PDF/document upload, supplier link via CNPJ, vigência start/end dates, contract value, optional scope notes, attachment versioning. AI extraction of fields deferred to full CNTR-01.
- [ ] **CNTR-SLIM-02**: Contract expiry alert via Vercel Cron + Vercel Queue daily job — configurable thresholds per tenant (defaults: 30, 14, 7 days before expiry); email notification to designated reviewers and supplier owner; alert repeats daily once expired until contract is renewed or archived
- [ ] **CNTR-SLIM-03**: Contract status derived field (active/expiring/expired) visible as badge in supplier detail view and supplier list filter; reviewer sees block flag for expired contracts (real purchase enforcement via INTK-06 lives in the Intake-to-Procure product, LATER tag)

---

## MODULE 7 (full): Contract Management — Family: Contract Lifecycle Management (Product) — Tag: LATER — Bounded Context: `Contract`

_"O que foi acordado esta sendo cumprido?"_

- [ ] **CNTR-01**: Contract upload with AI extraction of key fields (vigencia, entregaveis, valores, clausulas de reajuste, penalidades)
- [ ] **CNTR-02**: Contract lifecycle monitoring: renewal tracking, milestone reminders, amendment tracking (builds on CNTR-SLIM-02 expiry alerts)
- [ ] **CNTR-03**: Compliance cross-check: contract terms validated against supplier current compliance status (block renewal if supplier now non-compliant)
- [ ] **CNTR-04**: Integration with PO/NF-e for delivery verification against contract terms

---

## MODULE 8: AP Automation — Family: Procure-to-Pay (Product) — Tag: LATER (all reqs — AP-01/02 reverted NOW→LATER on 2026-04-20 per Key Decision C3; AP-03/04/05 stay LATER) — Bounded Context: `AccountsPayable`

_"A nota bate com o pedido e o recebimento?"_

**Priority-tag note (2026-04-20):** MODULE 8 was temporarily promoted partial (AP-01, AP-02) NOW on 2026-04-17 for a broader "Supplier-First S2P MVP" framing. After the Schulz meeting 2026-04-20 (`.planning/research/MEETING_SCHULZ_2026-04-20.md`) confirmed that the design-partner account has already mitigated duplicate-payment and late-payment pains via ERP-level approval alçadas (Ricardo Reis: *"Hoje em dia é muito difícil, muito difícil mesmo"*), Key Decision C3 reverted AP-01/02 to LATER. AP-01/02 are first-return candidates to NOW on validated 2nd/3rd customer pull where AP pain is active.

- [ ] **AP-01** _(LATER — reverted 2026-04-20 C3)_: NF-e XML ingestion and parsing (national standard, per-state tax variations). Customer-uploaded XML via drag-drop UI or email-to-parse inbox envisioned. Automated pull from Sefaz/ERP depends on INTG-02 (LATER).
- [ ] **AP-02** _(LATER — reverted 2026-04-20 C3)_: 3-way match: PO vs NF-e XML vs goods receipt (quantities, prices, taxes, CNPJ)
- [ ] **AP-03** _(LATER)_: Tax calculation verification: ICMS, ISS, PIS, COFINS, IPI, and IBS/CBS (Reforma Tributaria)
- [ ] **AP-04** _(LATER)_: Payment approval workflow integrated with compliance status
- [ ] **AP-05** _(LATER)_: PIX/Boleto payment integration or handoff to ERP payment module

---

## MODULE 9: Integration Ecosystem — Add-On — Tag: LATER (partial: TOTVS supplier sync INTG-02 may shift to NEXT after Milestone v1.0) — Bounded Context: `Integration`

_"Como conecta com os sistemas que ja usamos?"_

- [ ] **INTG-01**: ERPAdapter interface defined in codebase for clean integration boundaries (even before first ERP connector)
- [ ] **INTG-02**: TOTVS Protheus connector: supplier master data sync (initial target: read-only or CSV-backed sync, expanding later if the client setup allows)
- [ ] **INTG-03**: TOTVS Protheus connector: PO creation/sync + receiving confirmation for later P2P flows
- [ ] **INTG-04**: SAP Business One connector: supplier + PO sync -- later ERP expansion
- [ ] **INTG-05**: SEFAZ NF-e XML feed integration for later fiscal and AP flows
- [ ] **INTG-06**: REST API publica (OpenAPI spec) for third-party integrations -- later ecosystem expansion
- [ ] **INTG-07**: Webhooks for event-driven automation (supplier status change, new finding, decision made)

---

## MODULE 10: AI Agents — Add-On — Tag: LATER — Bounded Context: `Intelligence`

_"Decisoes inteligentes alem das regras deterministicas"_

**Dual placement:** this MODULE hosts the sellable **AI Agents Add-On** in the catalog while AI-01 (Mastra kernel), AI-02 (RAG pipeline), and AI-06 (Promptfoo evals) are simultaneously referenced as the **AI Platform** shared kernel sub-area inside Platform. Requirement IDs remain canonical here; the Platform entry is a lens, not a separate bucket.

- [ ] **AI-01**: Mastra AI framework integration: model routing (Mistral primary, Anthropic fallback), structured outputs, guardrails
- [ ] **AI-02**: RAG pipeline with regulatory documents via pgvector (Lei 12.846, Reforma Tributaria, industry regulations)
- [ ] **AI-03**: DOU/Receita crawler for automated regulatory update ingestion and re-embedding
- [ ] **AI-04**: Supplier fiscal health scoring for Reforma Tributaria (IBS/CBS tax readiness, split payment risk)
- [ ] **AI-05**: OCR for scanned certificates and contracts via Mistral OCR 3 (PDF upload -> extract -> interpret)
- [ ] **AI-06**: Promptfoo evals in CI/CD for Level 2-3 AI decisions (regression testing on prompt changes)

---

## Platform (foundation, not a sellable module) — Shared Kernel — Tag: NOW

Grouped in five sub-areas. Every PLAT-* requirement ID remains canonical.

### Identity & Tenancy

- [ ] **PLAT-01**: Multi-tenant with RLS (`account_id` on every table — Makerkit primitive; see `docs/engineering/rls-security-patterns.md#tenant-mapping-critical`; Supabase policies enforce isolation)
- [ ] **PLAT-02**: Auth + RBAC: admin (configure rules, manage users, view all data), reviewer (operate homologation/compliance queues), and viewer (read reports, view suppliers)
- [ ] **PLAT-03**: Organization onboarding wizard: company info -> invite team -> upload CSV -> first batch scan -> first risk report

### Core Operations

- [ ] **PLAT-04**: Dashboard with portfolio risk overview: total suppliers by risk level, pending reviews, recent status changes, risk distribution chart, trend over time
- [ ] **PLAT-05**: Billing via Makerkit + Stripe for subscription management. Pricing is custom proposal per client (no public tiers). Stripe handles invoicing for the agreed contract value. Modules and supplier count determine the proposal, not self-serve tier selection. _(Deferred out of Milestone v1.0 per PROJECT.md > Key Decisions.)_

### Data Governance

- [ ] **PLAT-06**: LGPD retention policy enforced at ingestion — raw third-party payloads retained 30 days maximum (purged by nightly job); summarized findings + decisions retained 7 years (Lei 12.846 alignment); document PDFs retained 7 years after supplier archived; every record tagged with `retention_class` at write; data subject request procedure defined and actionable via admin UI

### Observability & Flags

- [ ] **PLAT-07**: Observability baseline from day 1 — **split across PostHog (product layer) + Vercel Observability (infra layer)**. PostHog: product analytics funnels, feature flags (source of truth), error tracking via `captureException`, session replay on review workspace; Vercel Observability: runtime logs (pino-structured) tagged with account_id + workflow_id + cnpj + actor, function metrics (duration, invocations, errors), cron job history. Metrics emitted: cache hit ratio per source, BigDataCorp call count + cost per tenant, REJECT/FLAG/APPROVE decision distribution, HITL queue depth, scraper success rate. Alerts wired through both: BigDataCorp 402/payment_required triggers paging, scraper consecutive failures >5, HITL queue backlog >24h, retention job failure. Runbook required per alert.
- [ ] **PLAT-08**: Feature flags hybrid — PostHog is source of truth for flag definitions and targeting; `feature_flags_cache` table in Supabase is synced every 10 minutes via Vercel Cron and serves as fallback when PostHog is unavailable. Runtime reads hit the cache first for latency and resilience. Critical flags (rule_version_override, provider_enable_disable) must never silently default to off because of a PostHog outage.

### AI Platform _(shared kernel lens over MODULE 10)_

- AI-01 (Mastra kernel), AI-02 (RAG pipeline), AI-06 (Promptfoo evals) are referenced here as the shared AI kernel. Their canonical IDs live inside MODULE 10 (AI Agents Add-On); this entry is a lens, not a separate bucket. When a product or add-on needs AI capability, it consumes the AI Platform kernel rather than owning it.

---

## Out of Scope

| Feature | Reason |
|---------|--------|
| Supplier Marketplace / Network | Wonow is a buyer tool, not a two-sided marketplace. ME has 30 years and 1M+ suppliers. |
| Mobile App | Procurement is desktop-first. Responsive web dashboard sufficient. Team can't maintain web + iOS + Android. |
| Custom ML Model Training | Using LLM APIs via Mastra. Rules Engine handles 60-70% deterministically. No ML expertise on team. |
| Multi-Country Compliance | Brazil-only until later expansion. Reforma Tributaria provides 7 years of demand growth. |
| Real-Time Supplier Monitoring | Batch/scheduled checks (daily/weekly/monthly) cover 99%+ of use cases at 1% engineering cost. |
| OCR for NF-e | NF-e is structured XML, not PDF. OCR is for scanned certificates only (MODULE 10, AI-05). |
| Generic BPM/Workflow Builder | Build procurement-specific workflows only. Pipefy already does generic BPM. |
| Virtual Cards / Payment Processing | Brazil uses PIX/Boleto. Payment processing requires banking licenses. Wonow orchestrates decisions, not payments. |
| Global Payments | Brazil-only payment rails for seed stage. |

---

## Catalog + Priority Summary

```
Products (5 core families):
  Suppliers & Risk                    — MODULE 1, 2, 3
  Intake-to-Procure                   — MODULE 5
  Contract Lifecycle Management       — MODULE 7-slim, MODULE 7-full
  Procure-to-Pay                      — MODULE 8
  Source-to-Pay                       — MODULE 6

Add-Ons (sellable independently):
  Spend Insights                      — MODULE 4
  AI Agents                           — MODULE 10 (also lens: Platform > AI Platform)
  Integrations Ecosystem              — MODULE 9

Platform (shared kernel, not sellable, 5 sub-areas):
  Identity & Tenancy                  — PLAT-01, PLAT-02, PLAT-03
  Core Operations                     — PLAT-04, PLAT-05
  Data Governance                     — PLAT-06
  Observability & Flags               — PLAT-07, PLAT-08
  AI Platform                         — lens over MODULE 10 AI-01, AI-02, AI-06
```

```
Priority tags (orthogonal, move with validated pull — rescoped 2026-04-20, Key Decision C3):
  NOW:   MODULE 1, 2, 3, 7-slim + Platform PLAT-01..08
  NEXT:  (empty until next milestone names validated pull)
  LATER: MODULE 4, 5 (all, INTK-01..06), 6, 7-full, 8 (all, AP-01..05), 9, 10
  OUT:   Global Payments, Vendor Cards, Mobile, Multi-country, Custom ML, Virtual Cards
```

Catalog is modular: customer scope can adopt any single product or add-on independently. Catalog structure is stable; priority tags shift as validated customer pull decides what ships next. The current NOW scope **is** the supplier-first wedge — both the GTM entry and the v2.0 delivery surface. INTK-01/02/03/04/06 and AP-01/02 are first-return candidates on 2nd/3rd customer pull; the catalog keeps their IDs visible.

---

## Traceability

Milestone v1.0 Go-Live Foundation requirements are archived — full traceability in [`milestones/v1.0-REQUIREMENTS.md`](./milestones/v1.0-REQUIREMENTS.md). Product module requirements (`MODULE 1-10`, Platform) are scoped to Milestone v2.0+ — phase mapping lives in `.planning/ROADMAP.md > Milestone v2.0` (currently draft, pending `/gsd-discuss-phase` + `/gsd-plan-phase`).

### Product Module Requirements (to be mapped in Milestone v2.0 planning)

Mapping of product module requirements (`MODULE 1-10`, Platform) to phases is produced during Milestone v2.0 phase planning. Milestone v2.0 scopes **20 distinct module reqs** for MVP v0 (rescoped 2026-04-20, Key Decision C3 — see `ROADMAP.md > Milestone v2.0 > Coverage`).

**Coverage (rescoped 2026-04-20, Key Decision C3):**
- Product requirements total: 90 (unchanged — only priority tags moved)
- NOW (Suppliers & Risk product + Contract Lifecycle Management slim slice + Platform):
  - MODULE 1 (30: 28 + COMP-DATA-12 + COMP-ERR-01)
  - MODULE 2 (8: 6 + SUPP-07 + SUPP-08)
  - MODULE 3 current scope (4: ONBD-01..04)
  - MODULE 7-slim (3: CNTR-SLIM-01..03)
  - Platform (8: PLAT-01..08)
  - **NOW subtotal = 53** (was 60 on 2026-04-17 → 53 on 2026-04-20 Key Decision C3 — returns to pre-2026-04-17 state)
- LATER — catalog-visible, volume by product/add-on:
  - Suppliers & Risk later (MODULE 3 later scope, 1: ONBD-05) = 1
  - Intake-to-Procure (MODULE 5, all reqs: INTK-01..06) = 6 (was 1 pre-2026-04-20 → 6 on 2026-04-20 C3)
  - Contract Lifecycle Management (MODULE 7-full, 4) = 4
  - Procure-to-Pay (MODULE 8, all reqs: AP-01..05) = 5 (was 3 pre-2026-04-20 → 5 on 2026-04-20 C3)
  - Source-to-Pay (MODULE 6, 4) = 4
  - Spend Insights Add-On (MODULE 4, 4) = 4
  - AI Agents Add-On (MODULE 10, 6) = 6
  - Integrations Ecosystem Add-On (MODULE 9, 7) = 7
  - **LATER subtotal = 37** (was 30 on 2026-04-17 → 37 on 2026-04-20 Key Decision C3 — returns to pre-2026-04-17 state)
- Cross-check: 53 (NOW) + 37 (LATER) = 90 ✓
- Milestone v1.0 Go-Live Foundation (platform readiness, orthogonal to product modules): 34 (SUPA 5 + AUTH 8 + ENV 5 + DEPLOY 6 + LEGAL 5 + OBS 5)
- Milestone v2.0 Supplier-First Wedge MVP (product scope, drawn from the 53 NOW set): **20 distinct module reqs** scoped into MVP v0 (16 MOD 1 + 2 MOD 2 + 1 MOD 3 + 1 MOD 7-slim) + 2 cross-cutting integration workstreams (GLUE-B cross-context event model, GLUE-C audit trail cross-join — GLUE-A PR lifecycle deferred with INTK/AP) + inherited Platform (PLAT-01, PLAT-02, PLAT-04 from v1.0). The remaining 33 NOW reqs stay NOW but defer to later product milestones. See `.planning/ROADMAP.md > Milestone v2.0` for phase mapping.
- Mapped to implementation priority: 34 (Milestone v1.0, all mapped) + 20 (Milestone v2.0, draft phase mapping in ROADMAP.md pending `/gsd-plan-phase`)
- Unmapped: 33 NOW product reqs past MVP v2.0 (deferred to later milestones) + 37 LATER product reqs

---
*Requirements defined: 2026-04-06*
*Last updated: 2026-04-20 — **Key Decision C3 rescope.** MODULE 5 Intake-to-Procure (INTK-01/02/03/04/06) and MODULE 8 AP Automation partial (AP-01, AP-02) reverted NOW → LATER after first-party customer evidence from the Schulz meeting (`.planning/research/MEETING_SCHULZ_2026-04-20.md`) confirmed zero appetite for Intake/AP replacement at the design-partner account and internal team sync converged on supplier-first-only focus. NOW 60 → 53; LATER 30 → 37 (returns to pre-2026-04-17 state). Total unchanged at 90. Milestone v2.0 MVP v0 count 27 → 20 distinct module reqs; cross-cutting workstreams reduced GLUE-A/B/C → GLUE-B/C (GLUE-A PR lifecycle state machine deferred with INTK/AP). Milestone renamed "Supplier-First S2P MVP" → "Supplier-First Wedge MVP". Key Decision C4 introduced same day (GSD lightweight rescope path formalized).*

*Previous update: 2026-04-17 (PM) — Milestone v2.0 Supplier-First S2P MVP opened. MODULE 5 promotes 5 reqs (INTK-01/02/03/04/06) LATER → NOW; MODULE 8 promotes 2 reqs (AP-01, AP-02) LATER → NOW. INTK-05 stays LATER. AP-03/04/05 stay LATER. NOW subtotal 53 → 60; LATER subtotal 37 → 30. Total product reqs unchanged at 90. MVP v2.0 scope = 27 distinct module reqs + 3 cross-cutting integration workstreams (GLUE-A/B/C) + inherited Platform. Superseded 2026-04-20 by Key Decision C3. Previous canonical rewrite preserved: Product Layers dropped in favor of Product Catalog + orthogonal priority axis; Contract Lifecycle Management family (MODULE 7-slim NOW + MODULE 7-full LATER); AI dual-placed (Add-On + Platform lens on MODULE 10 AI-01/02/06); Platform grouped into 5 sub-areas. Previous updates preserved: Phase 1/2/3 reqs Done (15/34 Milestone v1.0 complete); AUTH-08 added 2026-04-14; Phase 4 + 5.1 in verification (4 human actions pending). ENV-01 carries `DIVERGENCIA-REFERENCIA`.*
