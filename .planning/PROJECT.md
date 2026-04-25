# Wonow

## What This Is

Wonow is a modular supplier and procurement intelligence platform for Brazilian mid-market and enterprise companies (500-2000+ employees, R$200M-R$2B+ revenue). The product is organized as a **catalog of five core products, modular add-ons, and a shared platform**:

**Products:**
1. **Suppliers & Risk** — supplier intelligence, compliance, homologation, document control.
2. **Intake-to-Procure** — buyer-side requisition, approval, compliance gate.
3. **Contract Lifecycle Management** — contract repository, expiry control, renewal tracking.
4. **Procure-to-Pay** — PO, receiving, invoice, NF-e match, AP automation.
5. **Source-to-Pay** — RFQ, sourcing, supplier discovery.

**Add-Ons (modular, sellable independently):** Spend Insights, AI Agents, Integrations Ecosystem.

**Platform (shared kernel, not sellable):** Identity & Tenancy, Core Operations, Data Governance, Observability & Flags, AI Platform.

Every MODULE, Add-On, and Platform area carries an orthogonal priority tag: **NOW** / **NEXT** / **LATER** / **OUT-OF-SCOPE**. The catalog structure is stable; priority tags move as validated customer pull shifts what ships.

**Current NOW scope (Milestone v2.0, rescoped 2026-04-20):** Suppliers & Risk (MODULE 1/2/3) + Contract Expiry Control within CLM (MODULE 7-slim) + Platform foundations. Intake-to-Procure (MODULE 5 — INTK-01/02/03/04/06) and Procure-to-Pay partial (MODULE 8 — AP-01/02) reverted NOW → LATER on 2026-04-20 after first-party customer evidence (Schulz meeting — `.planning/research/MEETING_SCHULZ_2026-04-20.md`) confirmed supplier-first wedge and no appetite for Intake/AP replacement; Intake/AP return to NOW on validated 2nd/3rd customer pull. Supplier-first wedge is both the GTM entry **and** the v2.0 delivery surface. Source-to-Pay (MODULE 6), full CLM (MODULE 7-full), Spend Insights (MODULE 4), AI Agents (MODULE 10), and Integrations Ecosystem (MODULE 9) stay in the catalog with LATER tag until validated customer pull shifts them. Canonical scope detail in `REQUIREMENTS.md` and `ROADMAP.md > Milestone v2.0`.

## Core Value

Mid-market companies lose money on weak supplier qualification, expired compliance documents, preventable fiscal errors, and unstructured purchasing. Wonow starts by centralizing supplier intelligence, homologation, and compliance review, then expands that foundation into structured intake and procurement workflows.

## Current Milestone: v2.0 Supplier-First Wedge MVP (planning)

**Status:** Planning (opened 2026-04-17; rescoped 2026-04-20 post-first-customer evidence). Awaiting `/gsd-discuss-phase 6` for Phase 6 (Platform Integration Foundations). Phases renumbered 1..5 → 6..10 on 2026-04-19 per GSD convention. Depends on pre-MVP research task `.planning/research/DATA_PROVIDERS.md` (desk research complete; awaiting SERPRO commercial contact for final provider lock).

**Goal (rescoped 2026-04-20):** Ship a single-customer pilot of the **supplier-first wedge** — CSV import → Compliance Rules Engine firing on 50+ real CNPJs → human-in-the-loop review → supplier homologation workflow → continuous monitoring → contract expiry alert — with RegTech-first architecture (API-ready service layer) and provider-agnostic compliance data layer. Intake-to-Procure (MOD 5) and Procure-to-Pay 3-way match (MOD 8) return on validated 2nd/3rd customer pull.

**Scope (rescoped 2026-04-20):** **20 distinct module reqs** drawn from the 53 NOW product req set (16 MOD 1 + 2 MOD 2 + 1 MOD 3 + 1 MOD 7-slim), plus cross-cutting integration workstream GLUE-C (audit trail) and GLUE-B (cross-context event model); GLUE-A (PR lifecycle state machine) deferred with INTK/AP. Plus inherited Platform reqs (PLAT-01, PLAT-02, PLAT-04 from v1.0). Full mapping in `.planning/ROADMAP.md > Milestone v2.0`.

**Rescope driver (2026-04-20):** First-party customer evidence from the Schulz meeting (2026-04-20, `.planning/research/MEETING_SCHULZ_2026-04-20.md`) plus internal team sync same day confirmed (a) zero customer appetite for Intake/AP replacement given 3-year entrenched ABC procurement system, (b) active buying signal limited to MOD 3 supplier homologation (Lincana incumbent dissatisfaction), and (c) 1.75 FTE capacity cannot ship 27-req surface while supplier wedge itself is unvalidated. RegTech+API thesis preserved via Milestone v2.1. First exercise of GSD lightweight rescope path (Key Decision C4).

**Tenancy:** multi-tenant RLS day 1 (PLAT-01 inherited).
**Team capacity:** ~1.75 FTE (Luiz 1.0 full-time, Vinicius Yan 0.5 part-time, Rhauane 0.25 as compliance SME).
**Target timeline:** 16-24 weeks.

## Previous Milestone: v1.0 Go-Live Foundation — SHIPPED 2026-04-17

Shipped 29/34 infrastructure requirements (SUPA + AUTH + ENV + DEPLOY + OBS); LEGAL-01..05 (5 reqs) deferred to a future hardening milestone per Decision C2. Full record in `.planning/milestones/v1.0-ROADMAP.md` + `.planning/milestones/v1.0-REQUIREMENTS.md`. Shipped entry in `.planning/MILESTONES.md`. Phase 4 + 5.1 closure is user-attested (VERIFICATION.md evidence paste deferred as acknowledged gap).

**Original v1.0 goal (achieved):** Make the supplier-first slice deployable to production on Vercel + Supabase Cloud, with reliable authentication emails, Zod-validated environment variables, custom domain `wonow.company`, and baseline observability — following the canonical Makerkit checklist in `docs/going-to-production/`.

**Scope (6 categories, scoped for this milestone only):**

- **SUPA — Supabase Production**: validate the GitHub-integrated branch-based migration sync to project `oohqeuvglzsslflzkchr` (`sa-east-1`, Postgres 17.6), push the 10 existing migrations, confirm RLS policies land as expected, configure the `subscriptions DELETE` database webhook with a signed secret.
- **AUTH — Authentication & Emails**: set Site URL and Redirect URLs with the `**` wildcard, install the 6 `token_hash` email templates from `apps/web/supabase/templates/` into the Supabase Dashboard, wire Resend SMTP into Supabase Auth, configure SPF/DKIM/DMARC for `wonow.company`, restrict login to email+password for this milestone.
- **ENV — Environment Variables**: run `pnpm turbo gen env`, ensure every Zod-validated variable is present across Production and Preview environments in Vercel, mark secrets as sensitive, generate `SUPABASE_DB_WEBHOOK_SECRET`.
- **DEPLOY — Vercel Deploy**: create a Vercel project under team `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`) with root `apps/web`, pin region close to `sa-east-1` (`gru1`), enable preview deployments, connect `wonow.company` with DNS + SSL, pick and enforce canonical host (apex vs `www`).
- **LEGAL — Legal & Branding**: Privacy Policy and Terms of Service with Brazilian LGPD flavor under `apps/web/app/[locale]/(marketing)/(legal)/`, Wonow favicon and logo in `apps/web/public/`, replace or remove Makerkit placeholder blog/docs content, update FAQ.
- **OBS — Observability**: enable Vercel Observability dashboards, wire PostHog for product events and error tracking using `@kit/analytics`, configure alerts for build failures, 5xx spikes, and webhook signature errors.

**Explicitly out of scope for this milestone:**

- Billing / Stripe — deferred (see `## Key Decisions` and the existing stack posture).
- OAuth providers (Google, Microsoft, etc.) — deferred; email+password only at launch.
- Cloudflare Pages, Docker, or VPS deployment paths — the stack is Vercel Pro.
- Product features inside `MODULE 1-10` — delivered in later milestones after the platform is production-grade.

**Confirmed environment inputs (2026-04-13):**

- Supabase cloud: project `Wonow Project` (`oohqeuvglzsslflzkchr`, `sa-east-1`, Postgres 17.6), GitHub branch-based migration integration reported as configured; current state: 0 migrations applied, 0 tables in `public`/`kit` — first push still pending.
- Vercel: team `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`), 0 projects.
- Domain: `wonow.company` purchased; DNS configuration pending.
- Resend: account created with API key.
- PostHog: account created.

**Target features for this milestone:**

- Production-grade deploy pipeline (GitHub → Vercel → Supabase) with preview URLs and Zod-validated env vars.
- Reliable cross-device authentication emails (`token_hash` flow, Resend SMTP, correct DNS).
- `https://wonow.company` serving `apps/web` with SSL and canonical host.
- Baseline observability: dashboards up, errors captured, alerts configured on the highest-risk failure modes.
- Legal + branding ready for first external user.

## Documentation Governance

- `.planning/PROJECT.md` is the canonical source for thesis, wedge, ICP, pricing hypotheses, product catalog (families + add-ons + platform), and current priority tags.
- `.planning/REQUIREMENTS.md` is the canonical source for modules, add-ons, platform areas, scope boundaries, and priority tag (NOW/NEXT/LATER/OUT-OF-SCOPE) assignments.
- `.planning/research/BENCHMARK_PARITY.md` is the canonical source for Linkana/Zip/Pivot feature parity, evidence links, and Wonow gap tracking.
- Any file under `docs/` is derived material unless explicitly promoted into `.planning`.
- When benchmark evidence is ambiguous, use conservative wording. Example: if a site lists `Sao Paulo`, that supports `site signals Brazil presence`; it does not support `has deep Brazil operation` without independent evidence.

## Requirements

### Validated

(None yet -- ship to validate)

### Active

---

#### MODULE 1: Compliance Intelligence — Family: Suppliers & Risk (Product) — Tag: NOW — Bounded Context: `Compliance`
_"Esse fornecedor tem risco regulatorio?"_

- [ ] Batch supplier compliance scan via CSV upload
- [ ] Compliance Rules Engine with 4 REJECT + 7 FLAG deterministic rules
- [ ] Risk scoring (0-100) with configurable thresholds per tenant
- [ ] ComplianceDecision structured output (APPROVED/REJECTED/REVIEW_REQUIRED)
- [ ] BigDataCorp integration (CNPJ, KYC, processos judiciais)
- [ ] CEIS/CNEP scraper (Portal da Transparencia)
- [ ] Receita Federal situacao cadastral check
- [ ] TST processos trabalhistas check
- [ ] SERPRO integration (audit trail for regulated clients)
- [ ] OFAC/SDN international sanctions check
- [ ] Risk Report PDF/HTML generation (portfolio-level risk summary)
- [ ] Audit trail INSERT-only with 7-year retention
- [ ] Human-in-the-loop for confidence < 0.7 and REJECT decisions (review queue + durable resumption)
- [ ] QSA cross-reference against existing suppliers (detect CNPJ-swap fraud — Schulz pain point)
- [ ] Error registry with explicit exception classes per data source (no silent fallback to PASSED)

#### MODULE 2: Supplier Management — Family: Suppliers & Risk (Product) — Tag: NOW — Bounded Context: `Supplier`
_"Qual o status de cada fornecedor?"_

- [ ] Supplier database with CNPJ, risk score, status, findings
- [ ] Import suppliers via CSV upload
- [ ] Supplier detail view with compliance history
- [ ] Search and filter by risk level, status, industry
- [ ] Supplier status lifecycle (active/blocked/review/archived)
- [ ] Alerts on supplier status changes (email)
- [ ] Source transparency badges ("Consulta automática" per data point, Linkana-style)
- [ ] Batch "Baixar informações públicas" (ZIP with all fetched certidões)

#### MODULE 3: Supplier Onboarding & Homologation — Family: Suppliers & Risk (Product) — Tag: NOW — Bounded Context: `Onboarding`
_"Como qualificar e homologar um fornecedor novo?"_

- [ ] Internal homologation workflow (review required docs, findings, and supplier status)
- [ ] Supplier qualification checklist configurable por tenant
- [ ] Document tracking with expiry alerts (certidoes, seguros, licencas)
- [ ] Continuous monitoring post-onboarding (re-check periodico)
- [ ] Later: supplier self-service portal (upload docs, fill qualification form)

#### MODULE 4: Spend Insights — Add-On — Tag: LATER — Bounded Context: `Spend`
_"Onde estamos gastando e quanto podemos economizar?"_

- [ ] Spend visibility by category, supplier, and cost center (via ERP data import)
- [ ] Spend dashboard with trends and anomalies
- [ ] Supplier switching simulation (compare alternatives by price, risk, location, delivery time)
- [ ] Basic price benchmarking from aggregated data

#### MODULE 5: Intake & Approval — Family: Intake-to-Procure (Product) — Tag: LATER — Bounded Context: `Procurement`
_"Como estruturar e aprovar uma compra?"_

- [ ] Purchase requisition creation and submission
- [ ] Approval workflow engine (multi-level, configurable per tenant)
- [ ] Intake-first flow (a la Zip) with compliance checks embedded
- [ ] Budget control per cost center _(later, after supplier-first scope)_
- [ ] Block purchases from non-compliant suppliers automatically

#### MODULE 6: Sourcing — Family: Source-to-Pay (Product) — Tag: LATER — Bounded Context: `Sourcing`
_"Quem pode fornecer e a que preco?"_

- [ ] RFQ (Request for Quotation) creation and distribution
- [ ] Supplier response collection and comparison
- [ ] Scoring matrix (price, risk, delivery, location, compliance status)
- [ ] Supplier discovery from enriched database

#### MODULE 7 (slim): Contract Expiry Control — Family: Contract Lifecycle Management (Product) — Tag: NOW — Bounded Context: `Contract`
_"O contrato com esse fornecedor está vencido?"_

Slim slice pulled to current build after CEO review on 2026-04-12 to close Schulz pain point 6 (notas fiscais historicamente pagas em contratos vencidos). Full CLM (MODULE 7-full) is the same product family but carries LATER tag.

- [ ] Contract upload with manual field entry (PDF + vigência start/end + valor + supplier link)
- [ ] Contract expiry alert via daily cron (configurable defaults: 30/14/7 days before expiry)
- [ ] Contract status badge in supplier detail (active/expiring/expired) with block flag visibility

#### MODULE 7 (full): Contract Management — Family: Contract Lifecycle Management (Product) — Tag: LATER — Bounded Context: `Contract`
_"O que foi acordado esta sendo cumprido?"_

- [ ] Contract upload with AI extraction (vigencia, entregaveis, valores, clausulas)
- [ ] Contract lifecycle monitoring (renewal tracking, amendments — builds on slim expiry alerts)
- [ ] Compliance cross-check (contract terms vs supplier status)
- [ ] Integration with PO/NF-e for delivery verification

#### MODULE 8: AP Automation — Family: Procure-to-Pay (Product) — Tag: LATER — Bounded Context: `AccountsPayable`
_"A nota bate com o pedido e o recebimento?"_

- [ ] NF-e XML ingestion and parsing (per-state schemas)
- [ ] 3-way match: PO vs NF-e vs goods receipt
- [ ] Tax calculation verification (ICMS/ISS/PIS/COFINS, IBS/CBS)
- [ ] Payment approval workflow
- [ ] PIX/Boleto payment integration

#### MODULE 9: Integration Ecosystem — Add-On — Tag: LATER (partial: TOTVS supplier sync may shift to NEXT after Milestone v1.0) — Bounded Context: `Integration`
_"Como conecta com os sistemas que ja usamos?"_

- [ ] ERPAdapter interface for clean integration boundaries
- [ ] TOTVS Protheus supplier sync (initial target: read-only or CSV-backed)
- [ ] Later: TOTVS Protheus bidirectional sync for deeper operational flows
- [ ] SAP Business One connector (later ERP expansion)
- [ ] SEFAZ NF-e XML feed for later fiscal and AP flows
- [ ] REST API for third-party integrations
- [ ] Webhooks for event-driven automation
- [ ] Future: open connector framework for customer-built integrations

#### MODULE 10: AI Agents — Add-On — Tag: LATER — Bounded Context: `Intelligence`
_"Decisoes inteligentes alem das regras deterministicas"_

Dual placement: this MODULE powers the user-facing **AI Agents Add-On** (sellable) while AI-01 (Mastra kernel), AI-02 (RAG pipeline), and AI-06 (Promptfoo evals) are also referenced as the **AI Platform** shared kernel inside the Platform area. One canonical bucket of IDs, two complementary catalog lenses (product vs. platform).

- [ ] Mastra AI framework integration (routing, agents, RAG, evals, guardrails) _(also referenced as Platform > AI Platform kernel)_
- [ ] RAG with regulatory documents (pgvector) _(also referenced as Platform > AI Platform kernel)_
- [ ] DOU/Receita crawler for regulatory updates
- [ ] Supplier fiscal health scoring (Reforma Tributaria IBS/CBS)
- [ ] OCR for scanned certificates and contracts (Mistral OCR 3)
- [ ] Promptfoo evals in CI/CD _(also referenced as Platform > AI Platform kernel)_
- [ ] Future: marketplace of specialized agents per vertical/use case

#### Platform (foundation, not a sellable module) — Shared Kernel

Grouped in five sub-areas:

**Identity & Tenancy**
- [ ] Multi-tenant with RLS (`account_id` on all tables — Makerkit primitive; see `docs/engineering/rls-security-patterns.md#tenant-mapping-critical`) _(PLAT-01)_
- [ ] Auth + RBAC (admin/reviewer/viewer roles) _(PLAT-02)_
- [ ] Organization onboarding flow _(PLAT-03)_

**Core Operations**
- [ ] Dashboard with portfolio risk overview _(PLAT-04)_
- [ ] Billing via Makerkit + Stripe _(PLAT-05 — deferred out of current build)_

**Data Governance**
- [ ] LGPD retention policy enforced at ingestion (raw payloads 30d, findings/decisions 7y, docs 7y post-archive) _(PLAT-06)_

**Observability & Flags**
- [ ] Observability baseline from day 1 — structured logs + metrics + alerts + runbooks _(PLAT-07)_
- [ ] Feature flags hybrid — PostHog source of truth + Supabase backup cache _(PLAT-08)_

**AI Platform** _(shared kernel lens of MODULE 10)_
- Mastra AI framework integration _(AI-01, referenced from MODULE 10)_
- RAG pipeline with pgvector _(AI-02, referenced from MODULE 10)_
- Promptfoo evals in CI/CD _(AI-06, referenced from MODULE 10)_

**Ops support (cross-cutting):**
- [ ] Cache layer with TTL per data source (2h-24h)

---

### Product Catalog

Two orthogonal axes: **catalog** (stable) and **priority tag** (volatile).

```
Products (5 core families):
  Suppliers & Risk                    — MODULE 1, 2, 3
  Intake-to-Procure                   — MODULE 5
  Contract Lifecycle Management       — MODULE 7-slim, MODULE 7-full
  Procure-to-Pay                      — MODULE 8
  Source-to-Pay                       — MODULE 6

Add-Ons (modular, sellable independently):
  Spend Insights                      — MODULE 4
  AI Agents                           — MODULE 10 (also referenced as Platform > AI Platform)
  Integrations Ecosystem              — MODULE 9

Platform (shared kernel, not sellable):
  Identity & Tenancy                  — PLAT-01, PLAT-02, PLAT-03
  Core Operations                     — PLAT-04, PLAT-05
  Data Governance                     — PLAT-06
  Observability & Flags               — PLAT-07, PLAT-08
  AI Platform                         — lens over MODULE 10 AI-01, AI-02, AI-06
```

```
Priority tags (orthogonal, moves with validated customer pull; Milestone v2.0, updated 2026-04-17):
  NOW:   MODULE 1, 2, 3, 7-slim + MODULE 5 partial (INTK-01/02/03/04/06) + MODULE 8 partial (AP-01/02) + Platform (PLAT-01..08)
  NEXT:  (empty until next milestone names validated pull)
  LATER: MODULE 4, 6, 7-full, 9, 10 + MODULE 5 INTK-05 + MODULE 8 AP-03/04/05
  OUT:   Global Payments, Vendor Cards, Mobile, Multi-country, Custom ML
```

Produto modular: clientes podem contratar qualquer product family ou add-on independentemente. Catalog structure is stable; priority tags shift as validated customer pull decides what ships next. The supplier-first wedge is the current GTM entry for Wonow; the full catalog remains available for validated expansion paths.

---

### Out of Scope

- Mobile app -- web-first, responsive dashboard sufficient for procurement workflows
- Custom ML model training -- using LLM APIs via Mastra, not training models
- Multi-country compliance -- Brazil-only for seed stage
- Real-time supplier monitoring -- batch/scheduled checks sufficient for MVP
- Marketplace/supplier network -- Wonow is a buyer tool, not a marketplace
- Vendor Cards / Virtual Cards -- Brazil uses PIX/Boleto, not applicable
- Global Payments -- Brazil-only payment rails for seed stage

## Context

### Team (confirmed April 2026)
- Rhauane: Founder & CEO. 7 years compliance consultancy, domain expert, investor relations. Built Vigie Editais (42 features, public sector). Direct network with CFOs and procurement directors.
- Luiz: CPTO. Architecture, Product(UX/UI), Full Stack, Business Logic. Technical Architecture, Product Decisions, Integrations and Implementation.
- Vinicius Yan: Head of Engineering & DevOps. Platform Architecture, Infrastructure, Security, Compliance.
- Thiago: Business & Marketing / GTM Engineering. Client Relationships, Growth, Marketing, Sales. Note: CNPJ still pending.

Roles discussion (meeting 2026-04-06): team agreed on high-level responsibilities but formalization (contract, equity, vesting) still pending. Investor will ask about this structure. Priority: formalize before investor pitch.

### Funding
- Seed round: R$2.5M (target). Instrument TBD (SAFE / Conversivel / Priced round).
- Runway: ~18 months
- Equity/vesting: Rhauane majority, 4-year vesting with 1-year cliff (standard). 3-5% employee pool reserved. Distribution proportional among 4 cofounders. Details in progress.
- Lead investor: financial sector background, has regulatory companies in portfolio, values governance. Could enter as Angel (R$100-400K for MVP) or via Fund (full seed). Smart money — not just capital but network and guidance.
- Investor contact: responding very fast (accepted meeting invite same weekend). Meeting scheduled after 2026-04-10.
- Other investors: roadshow planned after first investor meeting. Vinicius has contacts (accelerators + individuals). Luiz has Brazilian investor map spreadsheet. Looking for smart money, avoiding high-equity-demand profiles.

### Product principles (from team alignment meeting 2026-04-06)
- Zero friction: don't require manual input from users. Aggregate existing data (ERP, spreadsheets) + public data sources to generate intelligence. Unlike Vigie Editais (public sector) which needed manual input.
- Intelligence layer: sit ON TOP of existing tools (TOTVS, SAP, spreadsheets). Don't try to replace ERPs. Nobody this size is switching ERP.
- Modular product: clients can buy individual products or add-ons, not forced to buy the full bundle. Pricing changes per catalog entry. Architecture must support building independent products per vertical.
- Corporate purchases first: administrative/operational purchases (office supplies, cleaning, maintenance, services) before industrial/production purchases. Easier entry, more data access, faster case studies. Industrial purchases (tooling, steel, raw materials) are complex and specialized -- phase 2.

### Financial impact analysis (from Thiago, meeting 2026-04-07)
Mid-market company losing ~R$2M/year across 9 pain categories. Conservative estimates used in SPIN selling conversations to justify ticket:

| Pain point | Annual loss (est.) | Persona who feels it |
|------------|-------------------|---------------------|
| Compra fora de contrato (maverick spend) | R$624K | Compras |
| Pagamento em duplicidade | R$518K | Contas a Pagar |
| Interrupcao operacional por atraso | R$504K | Gerente de Producao |
| Erro fiscal/contabil | R$216K | Fiscal/Controller |
| Perda de desconto por atraso | R$192K | Financeiro |
| Fornecedor embutindo risco no preco | R$120K | Compras |
| Retrabalho operacional | R$106K | Operacional |
| Multas e juros por atraso | R$98K | Contas a Pagar |
| Excesso de capital empatado (estoque) | R$72K | CFO/Tesoureiro |
| **Total** | **~R$2M** | |

Sales methodology: SPIN Selling (situacao, problema, implicacao, necessidade). Each persona gets questions tailored to their specific pain — not a generic pitch of all modules. Thiago building per-persona pitch decks.

Key sales insight (Rhauane): "o operacional nao vai acusar esse erro. O diretor nao vai descobrir porque nao tem dado centralizado." The product surfaces losses that are invisible without data integration.

### First prospect (from meetings 2026-04-06 and 2026-04-07)
- **Schulz S.A.** (Joinville/SC) — compressor and automotive casting manufacturer. B3: SHUL4. ~R$2.5B revenue, 3,500+ employees. Centralized purchasing across divisions.
- Above our ICP ceiling (enterprise, not mid-market) but good design partner: structured procurement, high supplier volume, industrial complexity.
- Contact: supervisor in technology area, knows all departments, previously admin, now leading digital transformation. Also involving a financial consultant (business consultant focused on finance).
- Current tools: ERP (centralized) + parallel spreadsheets + satellite systems for requisitions/POs
- Rhauane has existing relationship
- Goal: understand their process, validate pain points, not sell (Mom Test). Not a sales meeting.
- Meeting expected before investor meeting (after 3pm, Luiz availability). Rhauane sent email with material, awaiting date confirmation.

### Market
- **TAM (Brazil, combined):** US$542M (2024) — RegTech US$270M (CAGR 22.1%) + Procurement software US$272M (CAGR 9.6%). Projection US$1.14B+ by 2029-2032. Sources: Itau BBA, 6Wresearch, GlobeNewswire.
- **SAM:** Tens of thousands of companies with 100+ employees (IBGE). 70-80% have zero compliance tooling (FGV + competitive gap).
- **SOM:** 15,000 companies x R$96K/yr ACV = R$1.4B/yr addressable.
- Gap between local tools (R$5-15K/mo) and global tools (Zip $40K+/mo, Pivot EUR 50-200K/yr)
- Reforma Tributaria 2026-2033: IBS+CBS replace ICMS+ISS, split payment forces supplier fiscal health verification
- No mid-market tool in Brazil combines compliance + P2P workflow
- Pivot (France) officially signals Brazil presence on its site by listing `Sao Paulo, Brazil`, but local team depth, Brazil customer base, and true localization remain unverified in our current evidence set
- TOTVS Protheus = 33% mid-market, integration is existential
- Exit comp: Neoway acquired by B3 for R$1.8B (2021) — same space (compliance + data), Wonow adds procurement workflow

### ICP (Ideal Customer Profile)
- **Public landing + GTM target (2026-04-21 Decision C5):** **Enterprise-first** — large Brazilian companies with complex procurement + third-party risk surface. Mid-market remains the design-partner + warm-network layer beneath enterprise positioning. Company size ceiling unbounded for outbound + landing; floor remains 500 employees / R$200M revenue to preserve buyer sophistication fit.
- **Legacy anchor (product + sales internal):** 500-2,000 employees, R$200M-R$2B revenue (mid-market base). Enterprise design partners (e.g., Schulz R$2.5B / 3,500 employees) allowed case-by-case per 2026-04-12 governance rule. Retained for internal sales pricing + vertical-lock work; superseded for public narrative by Decision C5.
- **Supplier base:** 200-2,000 active suppliers
- **ERP:** TOTVS Protheus (33% of mid-market) or SAP B1
- **Compliance team:** 0-2 dedicated people (usually shared with procurement/legal)
- **Decision maker:** CFO or Diretor de Compras
- **Priority verticals (reference list, 2026-04-06):** (1) Construcao, (2) Pharma/Saude, (3) Alimentos, (4) Fornecedores de governo, (5) Industrial PE-backed. These remain indicative — they are not a hard filter.
- **Dual framing (2026-04-17 Key Decision — RegTech+API positioning):**
  - **Platform/API layer (Milestone v2.1+):** horizontal — any Brazilian company with procurement or supplier compliance needs, any vertical. Compliance APIs + tax APIs are vertical-agnostic.
  - **UI-S2P product (Milestone v2.0):** vertical lock is **evidence-driven**. Rhauane names top 3-5 warm-network contacts during Milestone v2.0 Phase 7 (Compliance Rules Engine). The predominant vertical among those contacts becomes the initial UI-product vertical lock. Schulz remains design-partner exception, not ICP anchor.

### GTM (go-to-market)
- Sales model: custom proposals per client, no public tiers. Cycle is 3-6 months B2B.
- Lead magnet: Diagnostico de Risco in two layers:
  - Product (MVP): automated Risk Report from supplier CSV. Costs ~R$25-50 per prospect.
  - Consultancy: manual spend analysis by Rhauane. Slower to scale but builds trust and proves savings.
- Channels by priority: P0 is Rhauane's network (7 years of CFO/procurement contacts) + referrals. P1 is INBRASC/Forum COMPRAR events + LinkedIn inbound. P2 is TOTVS ecosystem partnership after first-customer proof.
- Positioning depends on who is in the room: risk angle for CFO/Legal ("R$96K/yr contra multa de R$100M"), savings angle for Diretor de Compras ("40% do tempo de compras em burocracia").

### Competitive moats
1. **Domain Rules Engine** — Rhauane's 7 years of practice produced the rules: which certidoes to check per sector, how to read QSA structures, which tribunals matter, how to weight risk by vertical. A competitor starting from scratch needs 3-5 years and a domain expert to get here.
2. **Data gravity** — Every supplier check feeds the database. Over time, historical scores and cross-client patterns make the product harder to leave.
3. **ERP lock-in** — Once supplier data flows both ways between Wonow and TOTVS/SAP, switching means months of re-integration. Nobody does that voluntarily.
4. **Reforma Tributaria timing** — The IBS/CBS framework is being written now. Whoever builds compliance tooling during the 2026-2033 transition window owns the installed base when the new system goes permanent.
5. **RegTech positioning + API layer (2026-04-17)** — Wonow is not an S2P tool that builds compliance as a feature; it is a RegTech platform with an S2P product surface and (from Milestone v2.1) a public API. Competitive set therefore extends beyond S2P (Zip, Pivot, Linkana) to include RegTech peers: idwall (KYB/KYC APIs, R$120M+ funded), Serasa Experian Data APIs (incumbent Brazilian data), Jusbrasil (judicial data APIs), Truora / Belvo (LatAm adjacent). No peer currently combines compliance-depth + PT-BR tax-depth + mid-market-affordable S2P product surface under a single brand. Architecture is API-ready from Milestone v2.0 (hexagonal service layer, typed schemas, domain events) so that the public API in v2.1 is a packaging decision, not a rewrite.

### Data Providers
- **BigDataCorp:** ON STANDBY (as of 2026-04-17) — commercial contact not available; no SLA/unit-economics validation run. Not primary for Milestone v2.0. Re-evaluate as secondary/fallback when contact resumes.
- **SERPRO Receita API:** candidate primary for official Receita data (pre-MVP research — see `.planning/research/DATA_PROVIDERS.md`).
- **Portal TCU CEIS/CNEP API:** candidate primary for sanctions layer (pre-MVP research).
- **idwall:** candidate primary for KYB/KYC compliance (pre-MVP research).
- **Jusbrasil:** candidate for judicial / processos data (pre-MVP research).
- **CEIS/CNEP scraper:** fallback (free, scrape-based, layout-change risk; retain as secondary).
- **Kronoos / CIAL:** competitors, not suppliers.
- All providers consumed via the **DataProvider Interface** canon pattern (`docs/engineering/architecture-patterns.md#dataprovider-interface`). Provider swap is configuration, not refactor.

### Tech Stack (Decided 2026-04-12)
- **Frontend + deploy:** Makerkit + Next.js (App Router) + shadcn/ui + Tailwind + Vercel Pro
- **Database + auth + storage:** Supabase (PostgreSQL + RLS + Storage + Vault + pgvector), region `sa-east-1` for LGPD compliance
- **ORM:** Drizzle
- **Background infra (V1 — Vercel-native, Full Vercel stance per 2026-04-17 Key Decision):** Vercel Cron (scheduled jobs: contract expiry, retention, scheduled re-check), Vercel Queues (emails, PDFs, batch public data ZIP), Fluid Compute (long-running batch scans + scrapers), workflow state machine via Supabase tables (HITL reviewer resumption).
- **Background infra (migration target — trigger = CPTO judgment, not quantitative thresholds):** Inngest remains the designated migration target **if and when the CPTO judges that Vercel-native is bottlenecking on cost or throughput**. The 2026-04-12 quantitative trigger list (">100 HITL concurrent, batch >14min, retry complexity") was superseded on 2026-04-17. Temporal remains fallback only if multi-service / enterprise SLA requires (unlikely at seed stage).
- **Cache + ephemeral state:** Upstash Redis (cache-aside for external providers + rate limiting + idempotency keys)
- **Email:** Resend (React Email templates)
- **Secrets:** Supabase Vault (consumed by API routes + cron functions + Vercel env injection)
- **Observability split:** PostHog (product analytics, feature flags source-of-truth, error tracking, session replay) + Vercel Observability (runtime logs, function metrics, cron history). `feature_flags_cache` in Supabase mirrors PostHog with 10min sync for resilience
- **AI layer (later):** Mastra for routing, agents, RAG, evals, guardrails; Mistral primary + Anthropic fallback
- **External data:** Provider selection pending pre-MVP research (`.planning/research/DATA_PROVIDERS.md`); BigDataCorp on standby. Fallback layer: CEIS/CNEP scrapers + Receita/TST/OFAC. DataProvider Interface abstracts provider (swap via config).
- **Testing:** Vitest (unit + integration) + Playwright (E2E) + MSW (external API mocks) + Supabase local stack (CI)

## Constraints

- **Execution model**: current customer pain first, then expand by validated pull instead of a dated roadmap
- **Team size**: 2 people (Luiz + Rhauane) -- architecture must be buildable by a small team
- **Budget**: R$2.5M seed, infra must stay under $500/mo for first 15 clients
- **Compliance**: LGPD compliance required, SOC 2 prep for later scale
- **Data**: NF-e is XML (not PDF), OCR deferred to later AP scope
- **Stack**: TypeScript end-to-end (decided), Makerkit boilerplate (decided)

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| ~~Product organized in 3 layers: I2P + Compliance, P2P, S2P~~ | ~~Keeps long-term suite structure explicit without forcing date-based roadmap language into every planning decision.~~ | Superseded 2026-04-17 by Product Families + priority tag decision (see row below) |
| First client build is supplier-first inside Suppliers & Risk family (NOW tag) | Immediate value comes from supplier management, compliance intelligence, BigDataCorp enrichment, homologation, and document workflows. Intake-to-Procure product carries LATER tag. | Decided |
| Intake-to-Procure + Compliance Gate remains a committed product in the catalog (LATER tag) | Compliance without workflow = report, not platform. But the current entry slice for the first client starts on the supplier side; Intake-to-Procure product shifts from LATER to NOW/NEXT on validated customer pull. | Decided |
| ~~Compliance-first MVP~~ | ~~60-70% of decisions are deterministic rules, fastest path to value~~ | Superseded 2026-04-10 by Intake-to-Procure decision |
| BigDataCorp as primary data source | 300x cheaper than Kronoos, pay-per-use, no contract | -- Pending |
| ~~Temporal for all compliance workflows~~ | ~~Durable execution, retry per supplier, fan-out for batch scans~~ | Superseded 2026-04-12 by Vercel-native background infra decision; retained only as fallback context if current build outgrows Vercel-native execution |
| ~~BullMQ for non-critical jobs only~~ | ~~Clean separation: Temporal = compliance, BullMQ = emails/webhooks~~ | Superseded 2026-04-12 by Vercel-native background infra decision |
| OCR deferred to later AP scope | NF-e is XML structured, compliance-first doesn't need scanned docs | -- Pending |
| RAG deferred to later intelligence layer | Rules Engine handles 60-70% of decisions, RAG for ambiguous cases later | -- Pending |
| TOTVS starts with supplier-sync pragmatism | 33% of mid-market, but first implementation should not assume full bidirectional parity. Read-only / CSV-backed sync is acceptable first motion. | Decided |
| Risk Report as sales entry point | Current build: sales-generated PDF. Later: self-serve trial with supplier cap | -- Pending |
| Pricing: proposta comercial por cliente (sem tiers publicos). Range interno R$5-35K/mo + Setup R$30-100K. ACV target R$96K (mid-market R$8K/mo). | 20-30% do preco global (Zip $34-185K/yr avg $84K, Pivot EUR 50-200K/yr). Cada deal customizado por fornecedores, modulos, ERP, prazo. Ciclo B2B 3-6 meses. Platform fee (nao per-seat). BRL pricing = vantagem vs USD/EUR. Substituicao de custo: cliente ja gasta R$300-600K/ano em consultoria + ferramentas fragmentadas. | Working hypothesis (team meeting 2026-04-07: "nao fechamos o ticket ainda"). Ranges are directional. SPIN discovery + first clients will validate. |
| New CNPJ for Wonow (not reusing Rhauane's consultancy CNPJ) | Clean governance for investor. Existing Wonow trademark registered, transfers to new entity. Consultancy CNPJ has mixed service history. Investor values transparency. | Leaning yes (team meeting 2026-04-07). Final confirmation with investor. |
| Module 7 slim (Contract Expiry Control) added to current build | Schulz pain point 6 (notas pagas em contrato vencido) cannot be closed with supplier-only scope. Adding CNTR-SLIM-01/02/03 (manual contract upload + expiry cron + status badge) closes the loop without pulling the full Contract Lifecycle Management product (MODULE 7-full, LATER tag) forward. CEO review 2026-04-12. | Decided |
| Cherry-picks added to current build (QSA cross-ref, source transparency badge, batch public-data download) | QSA cross-reference (COMP-DATA-12) resolves Schulz pain point 3 and is a diferentiator vs Linkana/Pivot/Zip. SUPP-07/08 are low-effort UX wins aligned with Linkana transparency patterns. CEO review 2026-04-12. | Decided |
| Critical infrastructure added to current build (COMP-ERR-01, PLAT-06, PLAT-07) | Error registry prevents silent false negatives (PITFALL #1). LGPD retention policy prevents over-retention (PITFALL #2). Observability baseline prevents "discovered at prod" operational debt. CEO review 2026-04-12. | Decided |
| Schulz is first paid client despite enterprise profile above ICP | Rhauane has existing relationship; Schulz provides design partner depth. Governance rule: enterprise-only features (SERPRO deeper, multi-entity, DDI vertical-specific) only enter via customer-pull from mid-market, not Schulz pull. CEO review 2026-04-12. | Decided |
| Supabase region = `sa-east-1` (São Paulo) | LGPD defense is simpler with data-at-rest in Brazil. Latency 8x better vs us-east-1. Same Pro plan cost. Enterprise audit posture (Schulz is B3-listed) benefits. Eng review 2026-04-12. | Decided |
| Background infra = Vercel-native (Cron + Queues + Fluid Compute) with Inngest as planned migration target | Simplifies deploy to a single vendor for 2-person team at seed. Eliminates ECS + Temporal Cloud + BullMQ operational overhead (~$250-400/mo saving). Vercel ecosystem handles current build scope comfortably; migration triggers are concrete (HITL queue >100 concurrent, batch >14min, retry complexity). Inngest chosen over Temporal for eventual migration due to TS-native DX, smaller team fit, `step.waitForEvent` HITL ergonomics, and lower cost at current scale. Temporal remains fallback only for enterprise SLA / multi-language workers. Eng review 2026-04-12. | Decided |
| Observability split: PostHog (product) + Vercel Observability (infra) | PostHog is best-in-class for product analytics, feature flags, error tracking, session replay. Vercel Observability covers infra-layer logs + function metrics natively. Division keeps each tool in its lane. Log drain Vercel → PostHog optional for unified search. Eng review 2026-04-12. | Decided |
| Feature flags = PostHog source of truth + Supabase backup cache (10min sync) | Resilience against PostHog outage on critical flags (rule_version_override, provider_enable_disable). Runtime reads cache first for latency. PLAT-08. Eng review 2026-04-12. | Decided |
| Email provider = Resend with React Email templates | TS-native DX, templates as TSX components, deliverability sufficient at current volume (~15k emails/mo), trivial cost. Postmark is upgrade path if deliverability becomes an issue. Eng review 2026-04-12. | Decided |
| Secret storage = Supabase Vault | Simpler than hybrid SM+Vault; all secrets accessible via Supabase client; fits single-vendor posture. Eng review 2026-04-12. | Decided |
| Test framework = Vitest + Playwright + MSW + Supabase local in CI | TS-native, fast, industry standard 2026. No Jest legacy. Eng review 2026-04-12. | Decided |
| BigDataCorp SLA validation blocks provider implementation start | Retry policies, concurrency, Zod schemas depend on real numbers. Rhauane to create dev account and run 50-100 calls before `packages/providers/bigdatacorp/` implementation lands. Eng review 2026-04-12. | Decided |
| Milestone v1.0 = Go-Live Foundation (platform readiness), not product features | Supplier-first product work (MOD 1/2/3/7-slim) cannot ship without a production deploy pipeline. v1.0 scope is Vercel + Supabase prod + Resend SMTP + `wonow.company` + observability. Billing and OAuth deferred. Decided 2026-04-13. | Decided |
| Decision C2: Phase 5 split — OBS-01..05 promoted to Phase 5.1 (ships inside v1.0); LEGAL-01..05 + branding deferred to follow-up hardening milestone | LEGAL + branding do not gate go-live (no external users yet; Makerkit defaults are functional placeholders). OBS is critical for safe go-live (no production telemetry without it). Keeps v1.0 focused on infrastructure + auth + observability. Decided 2026-04-14. | Decided |
| AUTH-08 invite-only signup lockdown added to Phase 4 | Makerkit's public `/auth/sign-up` route is reachable without an invite token. Two-layer enforcement (Supabase `disable_signup=true` via Management API + UI redirect on `/auth/sign-up` when `invite_token` absent) closes the gap. Admin invite path (`auth.admin.inviteUserByEmail()`) remains functional via service-role endpoint. Future self-serve flows must explicitly re-evaluate this lockdown. Decided 2026-04-14. | Decided |
| Product organization shifted from Layers (L1/L2/L3) to Product Families + orthogonal NOW/NEXT/LATER priority axis | Layer concept conflated product architecture with build sequencing, creating friction when validated features could have shipped earlier. Catalog now has 5 Products (Suppliers & Risk, Intake-to-Procure, Contract Lifecycle Management, Procure-to-Pay, Source-to-Pay), 3 Add-Ons (Spend Insights, AI Agents, Integrations Ecosystem), and a Platform grouped into 5 sub-areas (Identity & Tenancy, Core Operations, Data Governance, Observability & Flags, AI Platform). Priority tags (NOW/NEXT/LATER/OUT-OF-SCOPE) move with validated customer pull. AI dual-placed: user-facing Add-On + shared kernel lens inside Platform, without splitting MODULE 10 requirement IDs. Current NOW scope preserves supplier-first wedge narrative (MOD 1/2/3 + MOD 7-slim + Platform). CPTO decision 2026-04-17 (brainstorm session, superseded 3-layer canon). | Decided |
| Positioning: Wonow = RegTech with API layer. Compliance + Brazilian tax + mid-market TCO is the differentiator; S2P flow is the enabler. Internal architecture in Milestone v2.0 must be API-ready (hexagonal service layer, typed schemas, domain events, service-builder skill discipline). Public API product ships as Milestone v2.1, NOT inside v2.0. | User decision 2026-04-17 (CPTO confirmation turn after /office-hours canon stress test). Driver: clarifies why feature-parity with Zip (100 eng) or Pivot (60 eng) is the wrong benchmark for a 1.75 FTE team — the thesis is compliance-depth + PT-BR tax-depth + mid-market TCO, not S2P novelty. Public API deferred to v2.1 to prevent MVP scope balloon (estimated +8-12 reqs, +6-10 weeks if shipped in v2.0). Competitive set expands from S2P (Zip/Pivot/Linkana) to include RegTech peers (idwall, Serasa Experian Data, Jusbrasil, Truora, Belvo) — see Context > Competitive moats #5. | Decided |
| Milestone v2.0 "Supplier-First S2P MVP" opens; MODULE 5 Intake-to-Procure promotes 5 reqs (INTK-01/02/03/04/06) LATER → NOW; MODULE 8 AP Automation promotes 2 reqs (AP-01, AP-02) LATER → NOW. INTK-05 stays LATER. AP-03/04/05 stay LATER. MODULE 6 Sourcing and MODULE 4 Spend Insights stay LATER. Total NOW 53 → 60. Total LATER 37 → 30. Catalog structure unchanged. | User decision 2026-04-17 during /office-hours canon stress test (Approach E chosen). Driver: commit to shipping end-to-end S2P flow (Intake → Compliance Gate → PO → NF-e 3-way match → Payment approval → ERP handoff) as customer-facing MVP instead of supplier-only wedge. Trade-off accepted: 27-req scope is wider than Claude and subagent stress-test recommendations (both favored Approach D = skateboard + services bridge). Scale mismatch vs Zip/Pivot (35-60x engineering) mitigated by (a) RegTech framing in pitch, (b) Schulz-exclusive v0 pilot, (c) Rhauane rules exclusivity as moat artifact, (d) feature-parity disavowal in deck. | Decided |
| BigDataCorp moves from PRIMARY to ON STANDBY. Not primary provider for Milestone v2.0 start. Pre-MVP research task (2-3 days) produces `.planning/research/DATA_PROVIDERS.md` evaluating Serpro Receita API, portal TCU CEIS/CNEP API, idwall API, Jusbrasil API (SLA, cost, coverage, auth model, rate limits, error semantics). Selected provider(s) wire through the canonical DataProvider Interface (`docs/engineering/architecture-patterns.md#dataprovider-interface`). If BigDataCorp commercial contact resumes during the MVP build, re-evaluate it as secondary / fallback. Supersedes the 2026-04-12 "BigDataCorp SLA validation blocks provider implementation start" decision. | User decision 2026-04-17. Driver: commercial contact with BigDataCorp not available; the /office-hours subagent flagged unvalidated unit economics as existential ("if BigDataCorp's CEIS/CNEP coverage is incomplete, latency is 8s p95, or R$0.02/query is actually R$0.08 at volume, the moat and the pricing both collapse"). Rather than block MVP on a provider we cannot reach, pivot to provider-agnostic architecture and research alternatives up front. Risk accepted and recorded: 16 MOD 1 compliance reqs run on the provider(s) chosen from the alternatives research; unit economics will be measured at first paid customer rather than pre-build. Rollback path: if no viable alternative emerges from `DATA_PROVIDERS.md`, MVP v2.0 re-scopes to Approach D (skateboard + services). | Decided |
| Background infra = Full Vercel-native; Inngest migration trigger = CPTO judgment (no quantitative thresholds). Supersedes the 2026-04-12 concrete trigger list (">100 HITL concurrent, batch >14min, retry complexity"). Stack stays single-vendor (Vercel + Supabase) until the CPTO recognizes a cost or throughput signal that warrants migration. | User decision 2026-04-17. Driver: operational simplicity for a 1.75 FTE team beats pre-optimized migration triggers; the canon should not pretend to predict the breaking point. Trade-off accepted: risk of discovering the migration need reactively rather than proactively. Mitigation: PLAT-07 observability baseline already surfaces cost + latency signals; the CPTO carries the watch. | Decided |
| ICP dual framing for Milestone v2.0+. **Platform/API layer (v2.1+):** horizontal — any Brazilian company with procurement or supplier compliance needs, any vertical. **UI-S2P product (v2.0):** vertical lock is evidence-driven, decided at end of Phase 7 (Compliance Rules Engine) based on Rhauane's top 3-5 warm-network contacts at that moment. ICP size ceiling flexes from mid-market (500-2,000 employees, R$200M-R$2B) to include enterprise design partners (e.g., Schulz R$2.5B / 3,500 employees) on a case-by-case basis; enterprise-only features only enter the roadmap via mid-market customer-pull (preserves 2026-04-12 Schulz enterprise-pull governance rule). | User decision 2026-04-17. Driver: RegTech-with-API positioning makes a horizontal ICP coherent at the platform layer, but the UI product still needs a vertical to ship and sell. Evidence-driven vertical lock (waiting for Phase 7 readiness before Rhauane commits) avoids premature lock on a vertical that does not match real warm-network strength. Open Question preserved: capture Schulz quote on P2P/AP priority during Mom Test WON-6 execution. | Decided |
| **Decision C3 — Milestone v2.0 rescope (Supplier-First Wedge MVP).** Revert MODULE 5 Intake-to-Procure (INTK-01/02/03/04/06) and MODULE 8 AP Automation (AP-01, AP-02) from NOW → LATER. Milestone v2.0 narrows to Suppliers & Risk (MOD 1/2/3) + Contract Expiry Control (MOD 7-slim) + Platform foundations. Total NOW 60 → 53; LATER 30 → 37 (returns to pre-2026-04-17 state). MVP v2.0 scope count 27 → 20 distinct module reqs. Supersedes the 2026-04-17 Milestone v2.0 opening decision (supplier-first S2P MVP → supplier-first wedge MVP). INTK/AP eligible to return to NOW on validated 2nd/3rd customer pull, tracked as open question in `ROADMAP.md > Milestone v2.0 > Open questions`. RegTech+API thesis preserved via Milestone v2.1 (unchanged). Milestone name changes from "Supplier-First S2P MVP" to "Supplier-First Wedge MVP". | User decision 2026-04-20 (CPTO). Driver: first-party customer evidence from the Schulz meeting 2026-04-20 (`.planning/research/MEETING_SCHULZ_2026-04-20.md`) + Wonow internal team sync same day. Schulz has a 3-year-entrenched ABC procurement platform and explicit zero appetite for Intake replacement; AP duplicate-payment and late-payment pains reportedly mitigated via ERP-level approval alçadas; active buying signal limited to MOD 3 supplier homologation (Lincana incumbent underperforming). Internal team sync independently converged on same narrowing (Luiz: "gestão de fornecedores, fechou nisso, vamos nisso"). 1.75 FTE capacity cannot ship 27-req surface while supplier wedge itself is unvalidated (n=1 design partner). First exercise of Key Decision C4 (GSD lightweight rescope path). | Decided |
| **Decision C5 — GTM narrative pivot + public category/ICP shift for landing page (2026-04-21).** Public category label shifts from "RegTech de Procurement" (2026-04-17 Positioning row) to **"Orquestração de Compliance e Procurement com IA"** — positioned as the RegTech infrastructure that unifies P2P + TPRM via an AI decision layer. Public ICP target shifts from mid-market to **Enterprise** as the primary landing + outbound audience; mid-market retained as design-partner + warm-network layer (see ICP section). Landing page exposes the broader pitch-deck vision (Orquestração de Compliance e Procurement com IA + P2P + TPRM + 3-layer AI architecture) while the GTM narrative entry preserves **Supplier-First wedge emphasis** — supplier homologation + compliance is the proof surface; P2P/TPRM are the category frame. Performance metrics from the pitch deck (<5 min decision, 80% touchless, <120ms P50, 60% time reduction, 3× profiles, ROI 40 days, 90%+ validation hit rate) classified as **aspirational** and MUST NOT appear on public landing copy, outbound, or press until validated with first paid customer. No customer logos, named case studies, or testimonials on landing until first paid customer signs written sign-off (Schulz design-partner work remains internal per Decision C3 governance). Technical implementation detail (Neo4j, 16M+ nodes, specific infra names) stays off public landing — reserved for investor deck. **Product scope unchanged** — Milestone v2.0 Supplier-First Wedge MVP (Decision C3) remains the build; C5 shifts only public narrative + audience framing. Supersedes: 2026-04-17 Positioning row ("RegTech de Procurement" public label) — "Orquestração de Compliance e Procurement com IA" is the public superset, RegTech+API thesis preserved architecturally for v2.1. Supersedes: ICP mid-market anchor in landing copy only — product-level ICP dual framing (Platform horizontal, UI product vertical-locked at Phase 7) unchanged. | User decision 2026-04-21 (CPTO). Driver: founder review of `docs/gtm/2026-04-20-gtm-landing-copy-deepdive.md` Appendix B open decisions against pitch deck 2026-04-21. Resolves Appendix B items B1 (HERO variant), B2 (pricing gated), B3 (no supplier portal v1), B4 (SPIN sales-only), B5 (vertical-agnostic until Phase 7), B6 (no Schulz public), B7 (Trust Center deferred), B8 (provider-agnostic), B9 (both CTAs), B10 (lead magnet hidden v1). Trade-off accepted: enterprise framing on a 1.75 FTE team with no paid customers yet is aspirational positioning — mitigated by (a) gating all numeric performance claims, (b) gating customer proof, (c) supplier-first wedge as concrete proof surface, (d) lightweight rescope path available if enterprise outreach fails to convert. | Decided |
| **Decision C4 — GSD lightweight rescope path formalized.** Priority-tag shifts (NOW ↔ NEXT ↔ LATER) triggered by first-party customer evidence may be applied via a short path: single commit touching `PROJECT.md > Key Decisions` + `REQUIREMENTS.md` priority lines + `ROADMAP.md` scope block, citing a named evidence artifact (meeting research file, customer quote, signed LOI, pricing conversation) with CPTO sign-off recorded in the Key Decision row. **Does not bypass** `/gsd-discuss-phase` → `/gsd-plan-phase` → `/gsd-execute-phase` for implementation of any rescoped req — full GSD rail engages the moment a newly-NOW req enters a phase plan. **Not allowed via lightweight path:** stack or architecture changes, Platform-req (PLAT-*) modifications, retroactive rewrites that break phase traceability, removal or reframing of canonical language (ICP, positioning thesis, pricing model). Full canon path documented in `docs/engineering/gsd-lightweight-rescope.md`. | User decision 2026-04-20 (CPTO). Driver: startup pre-PMF stage requires scope elasticity in response to weekly customer signals. Full discuss→plan→check→execute cycle fits implementation discipline but overfits for market-driven rescope where weekly pivots are normal. Trade-off accepted: formal path creates a short-circuit that could be misused — mitigated by requiring named evidence artifact + CPTO sign-off + explicit Key Decision row (auditability preserved). First application: Key Decision C3 (v2.0 supplier-first rescope) executed via this path same day. | Decided |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check -- still the right priority?
3. Audit Out of Scope -- reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-21 — **Key Decision C5: GTM narrative + public ICP pivot for landing page.** Public category label shifts "RegTech de Procurement" → **"Orquestração de Compliance e Procurement com IA"** (RegTech unifying P2P + TPRM via AI decision layer). Public ICP target shifts mid-market → **Enterprise** for landing + outbound; mid-market retained as design-partner layer. Landing exposes pitch-deck vision (Orquestração de Compliance e Procurement com IA + P2P + TPRM + 3-layer AI) with **Supplier-First wedge emphasis** as proof surface. Pitch-deck performance metrics classified aspirational — gated from public copy until first paid customer validates. No customer logos/testimonials/case studies on landing until written sign-off. Technical architecture detail (Neo4j, node counts, infra names) reserved for investor deck. Resolves `docs/gtm/2026-04-20-gtm-landing-copy-deepdive.md` Appendix B items B1–B10. Product scope (Supplier-First Wedge MVP per C3) unchanged; C5 shifts only public narrative + audience framing.*

*Previous update: 2026-04-20 — **Milestone v2.0 rescoped to Supplier-First Wedge MVP (Key Decision C3).** MODULE 5 Intake-to-Procure (INTK-01/02/03/04/06) and MODULE 8 AP Automation partial (AP-01, AP-02) reverted NOW → LATER after first-party customer evidence (Schulz meeting `.planning/research/MEETING_SCHULZ_2026-04-20.md`) and internal team sync converged on supplier-first-only focus. NOW 60 → 53; LATER 30 → 37 (returns to pre-2026-04-17 state); MVP v2.0 count 27 → 20 distinct module reqs; grand total 90 unchanged. Milestone renamed "Supplier-First S2P MVP" → "Supplier-First Wedge MVP". **Key Decision C4 introduced:** GSD lightweight rescope path formalized (customer-evidence-driven NOW↔NEXT↔LATER tag shifts via single commit + CPTO sign-off, without bypassing full GSD rail for implementation). C3 is the first exercise of that path. RegTech+API thesis (Milestone v2.1 public API) preserved.*

*Previous update: 2026-04-19 — Milestone v1.0 formally archived (phase dirs moved, tag v1.0 local); v2.0 phases renumbered 1..5 → 6..10 per GSD convention (never restart at 01); tenancy primitive normalization sweep (`organization_id` → `account_id`) across canon + Pass 1 specs. ICP vertical lock now decided at end of Phase 7 (was Phase 2).*

*Previous update: 2026-04-17 (PM) — RegTech+API positioning locked + Milestone v2.0 Supplier-First S2P MVP opened. MODULE 5 promotes 5 reqs (INTK-01/02/03/04/06) LATER→NOW; MODULE 8 promotes 2 reqs (AP-01, AP-02) LATER→NOW; INTK-05, AP-03/04/05, MOD 4, MOD 6 stay LATER. Total NOW 53→60; LATER 37→30; grand total 90 unchanged. BigDataCorp moved PRIMARY → ON STANDBY (no contact); pre-MVP research task `.planning/research/DATA_PROVIDERS.md` evaluates Serpro / TCU / idwall / Jusbrasil. Background infra = Full Vercel-native; Inngest migration trigger = CPTO judgment (not quantitative). ICP dual framing: horizontal at Platform/API (v2.1+), evidence-driven vertical lock at UI-S2P product. Milestone v1.0 Phases 4 + 5.1 verification (4 human actions) user-attested on 2026-04-17. Previous context preserved: `sa-east-1`; PostHog + Vercel Observability split; Resend + React Email; Supabase Vault; Vitest + Playwright; PLAT-08 feature flag hybrid; Product Families catalog + orthogonal priority axis (AM entry); AI dual-placed (Add-On + Platform lens on MODULE 10 AI-01/02/06). Note 2026-04-20: Key Decisions C3 + C4 supersede the 2026-04-17 Milestone v2.0 scope promotion; the RegTech+API positioning row stays in effect.*
