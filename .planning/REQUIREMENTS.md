# Requirements: Wonow

**Defined:** 2026-04-06
**Core Value:** Mid-market companies lose ~R$2M/year on unstructured purchasing, fragmented supplier workflows, fiscal errors, and compliance exposure. Wonow starts by centralizing supplier intelligence, homologation, and compliance decisioning, then expands that foundation into broader procurement execution.

**Canonical note:** This file defines the official Wonow module map and scope. Benchmark parity, competitor features, and evidence tracking live in `.planning/research/BENCHMARK_PARITY.md`.

---

## Product Layers

Wonow is organized into three product layers:

1. **Layer 1: I2P + Compliance** — supplier intelligence, supplier management, homologation, document control, and later intake/approval flows with embedded compliance.
2. **Layer 2: P2P** — contract, operational spend visibility, invoice/AP, and ERP-connected execution.
3. **Layer 3: S2P** — sourcing, deeper intelligence, and broader suite expansion.

**Current build priority:** a supplier-first slice inside Layer 1:
- Compliance Intelligence
- Supplier Management
- Supplier Onboarding & Homologation
- Contract Expiry Control (slim)
- Platform foundations needed to operate those modules

**Later inside Layer 1:** buyer-side purchase intake and approval workflow.

---

## Milestone v1.0: Go-Live Foundation (Platform Readiness)

**Defined:** 2026-04-13
**Scope:** infrastructure and operational readiness required to deploy the supplier-first slice to production. These requirements are orthogonal to `MODULE 1-10` product requirements and block their shipping.
**Explicit exclusions:** billing (Stripe), OAuth providers, Cloudflare / Docker / VPS deploy paths (see `.planning/PROJECT.md > Current Milestone` for the full exclusion list).

### SUPA — Supabase Production

- [x] **SUPA-01**: Verify Supabase project `oohqeuvglzsslflzkchr` GitHub branch-based migration integration applies migrations on merge to `main` (or fall back to `pnpm --filter web supabase link` + `supabase db push` with the outcome recorded).
- [x] **SUPA-02**: All 10 migrations in `apps/web/supabase/migrations/` applied to production; `public` and `kit` schema tables and RLS policies verified via MCP `list_tables` and `get_advisors`.
- [ ] **SUPA-03**: `SUPABASE_DB_WEBHOOK_SECRET` generated with `openssl rand -base64 32` and stored as a sensitive Vercel env var (Production + Preview).
- [ ] **SUPA-04**: Database webhook configured for `public.subscriptions DELETE` → `https://<canonical-host>/api/db/webhook` with header `X-Supabase-Event-Signature` set to `SUPABASE_DB_WEBHOOK_SECRET` and 5000ms timeout.
- [x] **SUPA-05**: Post-migration Supabase security advisors (`get_advisors type=security`) return 0 lints; any lint is triaged before the milestone closes.

### AUTH — Authentication & Emails

- [ ] **AUTH-01**: Canonical host for `wonow.company` chosen (apex vs `www`) and configured as Supabase Auth Site URL.
- [ ] **AUTH-02**: Supabase Auth Redirect URLs include `https://<canonical-host>/auth/callback**` and a Vercel preview wildcard pattern (`https://*-<project-slug>.vercel.app/auth/callback**`).
- [ ] **AUTH-03**: All 6 `token_hash` email templates from `apps/web/supabase/templates/` (`confirm-email.html`, `magic-link.html`, `reset-password.html`, `change-email-address.html`, `invite-user.html`, `otp.html`) installed in the Supabase Dashboard with no residual `{{ .ConfirmationURL }}` PKCE usage.
- [ ] **AUTH-04**: Email templates' user-facing copy is PT-BR (subject lines and body) and matches Wonow tone.
- [ ] **AUTH-05**: Supabase Auth custom SMTP enabled with Resend credentials (`smtp.resend.com`, port 465, username `resend`, API key, `EMAIL_SENDER=noreply@wonow.company`).
- [ ] **AUTH-06**: DNS records for `wonow.company` include SPF, DKIM, and DMARC entries required by Resend domain verification; domain shows "Verified" in Resend.
- [ ] **AUTH-07**: `NEXT_PUBLIC_AUTH_PASSWORD=true` and `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` set in Vercel; no OAuth provider enabled in Supabase for this milestone.
- [ ] **AUTH-08**: Invite-only signup lockdown enforced (two layers). **Server**: Supabase Auth `disable_signup: true` set via Management API (`PATCH /v1/projects/{ref}/config/auth`) — `POST /auth/v1/signup` returns 422 for any caller without service-role key. Admin invite path (`auth.admin.inviteUserByEmail()` consumed by `createTeamAccountsApi`) remains functional because it uses the service-role admin endpoint, not the public signup endpoint. **UI**: `apps/web/app/[locale]/auth/sign-up/page.tsx` requires `invite_token` in `searchParams` and redirects to `pathsConfig.auth.signIn` when absent; `apps/web/app/[locale]/auth/sign-in/page.tsx` hides the "create account" CTA. **Verification**: curl `POST $NEXT_PUBLIC_SUPABASE_URL/auth/v1/signup` without an invite returns 422; navigating to `/auth/sign-up` without `invite_token` redirects to `/auth/sign-in`. Future self-serve trial flows (e.g., `COMP-RPT-03`) must explicitly re-evaluate this lockdown rather than assume open signup.

### ENV — Environment Variables

- [x] **ENV-01**: `pnpm turbo gen env` executed locally; generated `.env.local` reviewed against `docs/going-to-production/production-environment-variables.mdoc` with all Zod-required variables accounted for. _(DIVERGENCIA-REFERENCIA: `pnpm turbo gen env` generator not registered — hand-crafted reconciliation path used per D-01; evidence in `02-VERIFICATION.md`.)_
- [x] **ENV-02**: Every Zod-required variable is present in the Vercel Production environment; a production build succeeds with no Zod validation error in the build log.
- [x] **ENV-03**: Vercel Preview environment has its own env var set, including a preview-safe `NEXT_PUBLIC_SITE_URL` and the matching Supabase Redirect URL wildcard.
- [ ] **ENV-04**: All secret variables (`SUPABASE_SECRET_KEY`, `SUPABASE_DB_WEBHOOK_SECRET`, `RESEND_API_KEY`) marked as sensitive in Vercel; none are tracked in Git.
- [x] **ENV-05**: No secret variable carries a `NEXT_PUBLIC_` prefix; `NEXT_PUBLIC_SITE_URL` matches the canonical host chosen in AUTH-01 with no trailing slash.

### DEPLOY — Vercel Deploy

- [x] **DEPLOY-01**: Vercel project created under team `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`) with framework preset `Next.js` and root directory `apps/web`.
- [x] **DEPLOY-02**: Install command `pnpm i` and build command `pnpm run build` confirmed working in the Vercel build log (first successful build on `main`).
- [x] **DEPLOY-03**: Deployment region pinned to `gru1` (or nearest available region to `sa-east-1`) via `vercel.json`.
- [ ] **DEPLOY-04**: Custom domain `wonow.company` connected to the Vercel project with SSL issued and propagated.
- [ ] **DEPLOY-05**: Canonical host redirect enforced at the edge (apex→www or www→apex — matching AUTH-01).
- [x] **DEPLOY-06**: Preview deployments functional: at least one PR produces a preview URL that serves the app, authenticates via Supabase preview Redirect URL, and does not receive DB or billing webhooks.

### LEGAL — Legal & Branding

- [ ] **LEGAL-01**: Privacy Policy published under `apps/web/app/[locale]/(marketing)/(legal)/privacy` reflecting LGPD requirements (controller identification, legal bases, data subject rights, DPO contact, retention periods consistent with PLAT-07 retention).
- [ ] **LEGAL-02**: Terms of Service published under `apps/web/app/[locale]/(marketing)/(legal)/terms` with Brazilian jurisdiction and PT-BR primary.
- [ ] **LEGAL-03**: Wonow favicon and logo replace Makerkit defaults in `apps/web/public/`; visual check on both light and dark theme.
- [ ] **LEGAL-04**: Marketing page FAQ content replaced or removed; no leftover Makerkit placeholder text.
- [ ] **LEGAL-05**: Makerkit placeholder blog posts and docs in `apps/web/content/` replaced or removed; navigation paths that no longer have content return 404 or are hidden.

### OBS — Observability

- [ ] **OBS-01**: Vercel Observability enabled on the production project; runtime logs and function metrics visible in the dashboard.
- [ ] **OBS-02**: PostHog wired via `@kit/analytics` with project API key stored in Vercel env vars; one canonical event (e.g., `auth.signed_in`) emits successfully from production.
- [ ] **OBS-03**: PostHog error tracking captures at least one test error thrown from a production serverless function and displays it in the PostHog dashboard.
- [ ] **OBS-04**: Alert configured for Vercel build failures on `main` (email or Slack channel).
- [ ] **OBS-05**: Alert configured for Supabase DB webhook signature failures (Vercel runtime log filter or PostHog error rule on `/api/db/webhook` 401s/500s).

**Coverage:** 34 requirements across 6 categories (SUPA: 5, AUTH: 8, ENV: 5, DEPLOY: 6, LEGAL: 5, OBS: 5).

---

## MODULE 1: Compliance Intelligence (Layer 1 — current priority) — Bounded Context: `Compliance`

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

## MODULE 2: Supplier Management (Layer 1 — current priority) — Bounded Context: `Supplier`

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

## MODULE 3: Supplier Onboarding & Homologation (Layer 1 — current priority) — Bounded Context: `Onboarding`

_"Como qualificar e homologar um fornecedor novo?"_

- [ ] **ONBD-01**: Internal homologation workspace where the buyer team reviews supplier status, findings, required documents, and pending actions
- [ ] **ONBD-02**: Document tracking with expiry alerts (certidoes: CND Trabalhista, CND Federal, CRF FGTS, seguros, licencas ANVISA/NR/MAPA)
- [ ] **ONBD-03**: Qualification workflow configurable per tenant (steps, required docs, reviewer flow, approval outcome)
- [ ] **ONBD-04**: Continuous monitoring post-homologation: scheduled re-checks (configurable frequency), alert on status change
- [ ] **ONBD-05**: Later: supplier self-service portal where suppliers upload documents, fill qualification forms, and track onboarding status

---

## MODULE 4: Spend Insights (Layer 2 — later visibility layer) — Bounded Context: `Spend`

_"Onde estamos gastando e quanto podemos economizar?"_

- [ ] **SPND-01**: Spend visibility by category, supplier, and cost center via ERP data import (CSV or ERP connector)
- [ ] **SPND-02**: Spend dashboard with trends, anomalies, top suppliers by volume, and category breakdown
- [ ] **SPND-03**: Supplier switching simulation: compare alternatives by price, risk score, location, delivery time
- [ ] **SPND-04**: Basic price benchmarking from aggregated anonymized data across Wonow clients

---

## MODULE 5: Intake & Approval (Layer 1 — later inside the same layer) — Bounded Context: `Procurement`

_"Como estruturar e aprovar uma compra?"_

- [ ] **INTK-01**: Purchase requisition creation with configurable intake form (fields, categories, mandatory fields per tenant)
- [ ] **INTK-02**: Approval workflow engine: multi-level, configurable per tenant (by amount, category, department, supplier risk)
- [ ] **INTK-03**: Intake-first flow (a la Zip): any employee submits request, system routes to right approvers
- [ ] **INTK-04**: Compliance check embedded in approval flow: supplier auto-checked when named in requisition, approver sees risk score
- [ ] **INTK-05**: Budget control per cost center with alerts on overspend _(later, after supplier-first Layer 1 scope)_
- [ ] **INTK-06**: Block purchases from non-compliant suppliers automatically (REJECTED status = purchase blocked)

---

## MODULE 6: Sourcing (Layer 3) — Bounded Context: `Sourcing`

_"Quem pode fornecer e a que preco?"_

- [ ] **SRCE-01**: RFQ (Request for Quotation) creation with item specs, quantities, delivery requirements, and compliance criteria
- [ ] **SRCE-02**: RFQ distribution to selected suppliers with response collection and deadline management
- [ ] **SRCE-03**: Supplier response comparison with scoring matrix (price, risk score, delivery, location, compliance status)
- [ ] **SRCE-04**: Supplier discovery from enriched database: find new suppliers by CNAE, UF, porte, risk level

---

## MODULE 7 (slim): Contract Expiry Control (Layer 1 — added to current priority on 2026-04-12) — Bounded Context: `Contract`

_"O contrato com esse fornecedor está vencido?"_

Slim slice added to current build after CEO review decision on 2026-04-12 to close Schulz pain point 6 (invoices historically paid on expired contracts). Full Module 7 CLM (AI extraction, PO/NF-e cross-check, renewal workflow) remains Layer 2.

- [ ] **CNTR-SLIM-01**: Contract upload with manual field entry — PDF/document upload, supplier link via CNPJ, vigência start/end dates, contract value, optional scope notes, attachment versioning. AI extraction of fields deferred to full CNTR-01.
- [ ] **CNTR-SLIM-02**: Contract expiry alert via Vercel Cron + Vercel Queue daily job — configurable thresholds per tenant (defaults: 30, 14, 7 days before expiry); email notification to designated reviewers and supplier owner; alert repeats daily once expired until contract is renewed or archived
- [ ] **CNTR-SLIM-03**: Contract status derived field (active/expiring/expired) visible as badge in supplier detail view and supplier list filter; reviewer sees block flag for expired contracts (real purchase enforcement via INTK-06 remains Layer 1 later)

---

## MODULE 7 (full): Contract Management (Layer 2 / Layer 3 expansion) — Bounded Context: `Contract`

_"O que foi acordado esta sendo cumprido?"_

- [ ] **CNTR-01**: Contract upload with AI extraction of key fields (vigencia, entregaveis, valores, clausulas de reajuste, penalidades)
- [ ] **CNTR-02**: Contract lifecycle monitoring: renewal tracking, milestone reminders, amendment tracking (builds on CNTR-SLIM-02 expiry alerts)
- [ ] **CNTR-03**: Compliance cross-check: contract terms validated against supplier current compliance status (block renewal if supplier now non-compliant)
- [ ] **CNTR-04**: Integration with PO/NF-e for delivery verification against contract terms

---

## MODULE 8: AP Automation (Layer 2) — Bounded Context: `AccountsPayable`

_"A nota bate com o pedido e o recebimento?"_

- [ ] **AP-01**: NF-e XML ingestion and parsing (national standard, per-state tax variations)
- [ ] **AP-02**: 3-way match: PO vs NF-e XML vs goods receipt (quantities, prices, taxes, CNPJ)
- [ ] **AP-03**: Tax calculation verification: ICMS, ISS, PIS, COFINS, IPI, and IBS/CBS (Reforma Tributaria)
- [ ] **AP-04**: Payment approval workflow integrated with compliance status (block payment if supplier now non-compliant)
- [ ] **AP-05**: PIX/Boleto payment integration or handoff to ERP payment module

---

## MODULE 9: Integration Ecosystem (Cross-layer) — Bounded Context: `Integration`

_"Como conecta com os sistemas que ja usamos?"_

- [ ] **INTG-01**: ERPAdapter interface defined in codebase for clean integration boundaries (even before first ERP connector)
- [ ] **INTG-02**: TOTVS Protheus connector: supplier master data sync (initial target: read-only or CSV-backed sync, expanding later if the client setup allows)
- [ ] **INTG-03**: TOTVS Protheus connector: PO creation/sync + receiving confirmation for later P2P flows
- [ ] **INTG-04**: SAP Business One connector: supplier + PO sync -- later ERP expansion
- [ ] **INTG-05**: SEFAZ NF-e XML feed integration for later fiscal and AP flows
- [ ] **INTG-06**: REST API publica (OpenAPI spec) for third-party integrations -- later ecosystem expansion
- [ ] **INTG-07**: Webhooks for event-driven automation (supplier status change, new finding, decision made)

---

## MODULE 10: AI Agents (Layer 3 / cross-layer intelligence) — Bounded Context: `Intelligence`

_"Decisoes inteligentes alem das regras deterministicas"_

- [ ] **AI-01**: Mastra AI framework integration: model routing (Mistral primary, Anthropic fallback), structured outputs, guardrails
- [ ] **AI-02**: RAG pipeline with regulatory documents via pgvector (Lei 12.846, Reforma Tributaria, industry regulations)
- [ ] **AI-03**: DOU/Receita crawler for automated regulatory update ingestion and re-embedding
- [ ] **AI-04**: Supplier fiscal health scoring for Reforma Tributaria (IBS/CBS tax readiness, split payment risk)
- [ ] **AI-05**: OCR for scanned certificates and contracts via Mistral OCR 3 (PDF upload -> extract -> interpret)
- [ ] **AI-06**: Promptfoo evals in CI/CD for Level 2-3 AI decisions (regression testing on prompt changes)

---

## Platform (foundation, not a sellable module) — Shared Kernel

- [ ] **PLAT-01**: Multi-tenant with RLS (organization_id on every table, Supabase policies enforce isolation)
- [ ] **PLAT-02**: Auth + RBAC: admin (configure rules, manage users, view all data), reviewer (operate homologation/compliance queues), and viewer (read reports, view suppliers)
- [ ] **PLAT-03**: Organization onboarding wizard: company info -> invite team -> upload CSV -> first batch scan -> first risk report
- [ ] **PLAT-04**: Dashboard with portfolio risk overview: total suppliers by risk level, pending reviews, recent status changes, risk distribution chart, trend over time
- [ ] **PLAT-05**: Billing via Makerkit + Stripe for subscription management. Pricing is custom proposal per client (no public tiers). Stripe handles invoicing for the agreed contract value. Modules and supplier count determine the proposal, not self-serve tier selection.
- [ ] **PLAT-06**: LGPD retention policy enforced at ingestion — raw third-party payloads retained 30 days maximum (purged by nightly job); summarized findings + decisions retained 7 years (Lei 12.846 alignment); document PDFs retained 7 years after supplier archived; every record tagged with `retention_class` at write; data subject request procedure defined and actionable via admin UI
- [ ] **PLAT-07**: Observability baseline from day 1 — **split across PostHog (product layer) + Vercel Observability (infra layer)**. PostHog: product analytics funnels, feature flags (source of truth), error tracking via `captureException`, session replay on review workspace; Vercel Observability: runtime logs (pino-structured) tagged with organization_id + workflow_id + cnpj + actor, function metrics (duration, invocations, errors), cron job history. Metrics emitted: cache hit ratio per source, BigDataCorp call count + cost per tenant, REJECT/FLAG/APPROVE decision distribution, HITL queue depth, scraper success rate. Alerts wired through both: BigDataCorp 402/payment_required triggers paging, scraper consecutive failures >5, HITL queue backlog >24h, retention job failure. Runbook required per alert.
- [ ] **PLAT-08**: Feature flags hybrid — PostHog is source of truth for flag definitions and targeting; `feature_flags_cache` table in Supabase is synced every 10 minutes via Vercel Cron and serves as fallback when PostHog is unavailable. Runtime reads hit the cache first for latency and resilience. Critical flags (rule_version_override, provider_enable_disable) must never silently default to off because of a PostHog outage.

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

## Layer Summary

```
Layer 1 — I2P + Compliance
  Current build priority:
    1. Compliance Intelligence
    2. Supplier Management
    3. Supplier Onboarding & Homologation
    7. Contract Expiry Control (slim) — added 2026-04-12
    Platform
  Later inside Layer 1:
    5. Intake & Approval

Layer 2 — P2P
    4. Spend Insights
    7. Contract Management (full)
    8. AP Automation
    9. Integration Ecosystem

Layer 3 — S2P
    6. Sourcing
   10. AI Agents / Intelligence layer
```

Modules and layers are modular. The current customer scope can adopt the supplier-first Layer 1 slice without adopting buyer-side intake, P2P, or broader S2P capabilities.

---

## Traceability

Each Milestone v1.0 requirement maps to exactly one phase in `.planning/ROADMAP.md`. Product module requirements (`MODULE 1-10`, Platform) remain unmapped at this milestone — they will be mapped during their own milestone roadmaps.

### Milestone v1.0 Go-Live Foundation — Phase Mapping

| Requirement | Layer / Scope | Phase | Status |
|-------------|---------------|-------|--------|
| SUPA-01 | Milestone v1.0 / SUPA | Phase 1 | Done (2026-04-14) |
| SUPA-02 | Milestone v1.0 / SUPA | Phase 1 | Done (2026-04-14) |
| SUPA-03 | Milestone v1.0 / SUPA | Phase 4 | Pending |
| SUPA-04 | Milestone v1.0 / SUPA | Phase 4 | Pending |
| SUPA-05 | Milestone v1.0 / SUPA | Phase 1 | Done (2026-04-14) |
| AUTH-01 | Milestone v1.0 / AUTH | Phase 3 | Pending |
| AUTH-02 | Milestone v1.0 / AUTH | Phase 4 | Pending |
| AUTH-03 | Milestone v1.0 / AUTH | Phase 4 | Pending |
| AUTH-04 | Milestone v1.0 / AUTH | Phase 4 | Pending |
| AUTH-05 | Milestone v1.0 / AUTH | Phase 4 | Pending |
| AUTH-06 | Milestone v1.0 / AUTH | Phase 3 | Pending |
| AUTH-07 | Milestone v1.0 / AUTH | Phase 4 | Pending |
| AUTH-08 | Milestone v1.0 / AUTH | Phase 4 | Pending |
| ENV-01 | Milestone v1.0 / ENV | Phase 2 | Done (2026-04-14) |
| ENV-02 | Milestone v1.0 / ENV | Phase 2 | Done (2026-04-14) |
| ENV-03 | Milestone v1.0 / ENV | Phase 2 | Done (2026-04-14) |
| ENV-04 | Milestone v1.0 / ENV | Phase 4 | Pending |
| ENV-05 | Milestone v1.0 / ENV | Phase 2 | Done (2026-04-14) |
| DEPLOY-01 | Milestone v1.0 / DEPLOY | Phase 2 | Done (2026-04-14) |
| DEPLOY-02 | Milestone v1.0 / DEPLOY | Phase 2 | Done (2026-04-14) |
| DEPLOY-03 | Milestone v1.0 / DEPLOY | Phase 2 | Done (2026-04-14) |
| DEPLOY-04 | Milestone v1.0 / DEPLOY | Phase 3 | Pending |
| DEPLOY-05 | Milestone v1.0 / DEPLOY | Phase 3 | Pending |
| DEPLOY-06 | Milestone v1.0 / DEPLOY | Phase 2 | Done (2026-04-14) |
| LEGAL-01 | Milestone v1.0 / LEGAL | Phase 5 | Pending |
| LEGAL-02 | Milestone v1.0 / LEGAL | Phase 5 | Pending |
| LEGAL-03 | Milestone v1.0 / LEGAL | Phase 5 | Pending |
| LEGAL-04 | Milestone v1.0 / LEGAL | Phase 5 | Pending |
| LEGAL-05 | Milestone v1.0 / LEGAL | Phase 5 | Pending |
| OBS-01 | Milestone v1.0 / OBS | Phase 5 | Pending |
| OBS-02 | Milestone v1.0 / OBS | Phase 5 | Pending |
| OBS-03 | Milestone v1.0 / OBS | Phase 5 | Pending |
| OBS-04 | Milestone v1.0 / OBS | Phase 5 | Pending |
| OBS-05 | Milestone v1.0 / OBS | Phase 5 | Pending |

### Product Module Requirements (unmapped at this milestone)

Mapping of product module requirements (`MODULE 1-10`, Platform) to phases is deferred. v1.0 Go-Live Foundation is platform readiness, orthogonal to product features.

**Coverage:**
- Product requirements total: 90 (was 80; +1 COMP-DATA-12, +1 COMP-ERR-01, +2 SUPP-07/08, +3 CNTR-SLIM-01/02/03, +3 PLAT-06/07/08)
- Layer 1 current priority: MODULE 1 (30: 28 + COMP-DATA-12 + COMP-ERR-01) + MODULE 2 (8: 6 + SUPP-07 + SUPP-08) + MODULE 3 current scope (4: ONBD-01..04) + MODULE 7 slim (3: CNTR-SLIM-01..03) + Platform (8: 5 + PLAT-06 + PLAT-07 + PLAT-08) = 53
- Layer 1 later: MODULE 3 later scope (1: ONBD-05) + MODULE 5 (6) = 7
- Layer 2: MODULE 4 (4) + MODULE 7 full (4) + MODULE 8 (5) + MODULE 9 operational items (4: INTG-02, INTG-03, INTG-05, INTG-07) = 17
- Layer 3 / cross-layer expansion: MODULE 6 (4) + MODULE 9 strategic items (3: INTG-01, INTG-04, INTG-06) + MODULE 10 (6) = 13
- Cross-check: 53 + 7 + 17 + 13 = 90
- Milestone v1.0 Go-Live Foundation (platform readiness, orthogonal to product modules): 34 (SUPA 5 + AUTH 8 + ENV 5 + DEPLOY 6 + LEGAL 5 + OBS 5)
- Mapped to implementation priority: 34 (all Milestone v1.0 reqs mapped to phases in `.planning/ROADMAP.md`)
- Unmapped: 90 product (deferred to product milestones)

---
*Requirements defined: 2026-04-06*
*Last updated: 2026-04-14 — Phase 1 (SUPA-01, SUPA-02, SUPA-05) and Phase 2 (ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06) marked Done against `01-VERIFICATION.md` and `02-VERIFICATION.md`. AUTH-08 (invite-only signup lockdown) added during 2026-04-14 brainstorming surfacing the gap that Makerkit's public `/auth/sign-up` route is reachable without an invite token. 11/34 Milestone v1.0 reqs closed. Remaining 23 reqs split across Phase 3 (4), Phase 4 (9), Phase 5 (10). ENV-01 carries a documented `DIVERGENCIA-REFERENCIA` (hand-crafted reconciliation per D-01).*
