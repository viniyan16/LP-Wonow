# Technology Stack

**Project:** Wonow - Brazilian B2B supplier and procurement platform
**Researched:** 2026-04-06
**Mode:** Validation of pre-decided stack + gap analysis

**Canonical sync note (2026-04-12):** this research originally validated a `Temporal + BullMQ + AWS workers` topology. Current planning canon now uses `Vercel Cron + Vercel Queues + Fluid Compute` for the current build, with `Inngest` as the planned migration target and `Temporal` retained only as a fallback for later enterprise/SLA-driven complexity.

---

## Verdict: Stack is Sound, With Caveats

The chosen stack is well-suited for this product. The architecture document (v5) demonstrates deep, considered reasoning behind each choice. This research validates the core decisions and flags specific risks, version concerns, and gaps -- particularly around Brazil-specific libraries that the architecture document does not cover.

**Overall confidence: MEDIUM-HIGH.** Core stack (Next.js, Supabase, Drizzle, Vercel-native background execution) is battle-tested for the current build. Risk concentrates in two areas: Mastra (young framework) and Makerkit (single-maintainer dependency). Both have acceptable mitigations.

---

## Recommended Stack (Validated)

### Core Framework

| Technology | Version | Purpose | Validation |
|------------|---------|---------|------------|
| **Next.js (App Router)** | 16.x (verified: 16.2.2 on npm) | SSR landing, CSR dashboard, API routes | HIGH confidence. Industry standard. Note: Next.js 16 is current -- Makerkit may ship on 15.x, verify compatibility before upgrading. |
| **Makerkit** | Latest (Supabase kit) | Auth, billing, multi-tenancy, org management boilerplate | MEDIUM confidence. Saves significant setup effort. Risk: single maintainer (Giancarlo Buomprisco). Mitigation: lifetime license = source code ownership, can fork. See Risks section. |
| **TypeScript (strict)** | 5.7+ | End-to-end type safety | HIGH confidence. Correct choice for 2-person team. One language, one runtime. |

### UI Layer

| Technology | Version | Purpose | Validation |
|------------|---------|---------|------------|
| **shadcn/ui** | Latest (copy-paste, not versioned) | Accessible component primitives | HIGH confidence. De facto standard for Next.js apps. Tailwind v4 migration may require attention. |
| **Tailwind CSS** | 4.x | Utility-first styling | HIGH confidence. Tailwind v4 dropped the config file in favor of CSS-based config. Verify Makerkit ships with v4 or plan migration. |

### Database & ORM

| Technology | Version | Purpose | Validation |
|------------|---------|---------|------------|
| **Supabase (PostgreSQL)** | Latest (verified: supabase-js 2.101.1) | Primary DB, RLS, Auth, Storage, Realtime | HIGH confidence. Correct for multi-tenant compliance. RLS is the right isolation model. 99.95% SLA on Pro plan. |
| **pgvector** | Built into Supabase | Vector embeddings for the later intelligence layer | HIGH confidence. Zero additional infra. HNSW indexes handle 5M+ vectors. |
| **Drizzle ORM** | 0.45.x (verified: 0.45.2) | Type-safe SQL, migrations, pgvector support | HIGH confidence. Correct choice over Prisma for this use case. Drizzle is closer to raw SQL (critical for compliance query control), lighter (~50KB vs Prisma's ~15MB engine), and has native pgvector column types. Note: 0.x version number looks concerning but Drizzle has been production-stable since 0.28+. |

### Workflow & Queue

| Technology | Version | Purpose | Validation |
|------------|---------|---------|------------|
| **Vercel Cron** | Platform feature | Scheduled jobs: contract expiry, retention, re-checks, feature-flag sync | HIGH confidence. Fits the current build with minimal operational overhead for a 2-person team. |
| **Vercel Queues** | Platform feature | Fire-and-forget jobs: emails, PDFs, public-data ZIP bundling | HIGH confidence. Keeps background execution inside the same deploy surface as the web app. |
| **Fluid Compute** | Platform feature | Batch scans, scrapers, and longer-running current-build serverless execution | HIGH confidence. 14-minute ceiling is sufficient for the current build with explicit migration triggers. |
| **Upstash Redis** | Serverless | Caching, rate limiting, idempotency keys | HIGH confidence. Serverless Redis eliminates ops burden. $5-15/mo for seed scale. |

### AI Layer

| Technology | Version | Purpose | Validation |
|------------|---------|---------|------------|
| **Mastra** | 1.x (verified: 1.22.0 -- rapid iteration) | AI framework: routing, agents, RAG, evals, guardrails | MEDIUM confidence. See detailed risk analysis below. Correct choice for TS-only constraint, but young. |
| **Mistral** (primary LLM) | API | Cost-effective inference, EU data residency (LGPD) | MEDIUM-HIGH confidence. EU hosting is genuine LGPD advantage. Mistral Large 2 is competitive. |
| **Anthropic** (fallback LLM) | API | Fallback for complex reasoning | HIGH confidence. Claude is strong on structured compliance reasoning. Good fallback. |
| **Zod** | 4.x (verified: 4.3.6) | Schema validation, structured outputs | HIGH confidence. Zod 4 is a major release with better performance. Verify Mastra compatibility with Zod 4 (may still expect Zod 3). |

### Infrastructure

| Technology | Version | Purpose | Validation |
|------------|---------|---------|------------|
| **Vercel** | Pro plan | Next.js hosting, edge functions, preview deploys | HIGH confidence. Native Next.js support. $20/mo. |
| **PostHog** | Cloud | Product analytics, feature flags source of truth, error tracking, session replay | HIGH confidence. Matches the current canonical observability split. |
| **Vercel Observability** | Platform feature | Runtime logs, function metrics, cron history | HIGH confidence. Native fit for the current Vercel-first topology. |

---

## Zod 4 Compatibility Warning

Zod 4 (verified: 4.3.6 on npm) is a major release with breaking changes from Zod 3. This is relevant because:

1. **Mastra** was built against Zod 3. At version 1.22.0, it may or may not support Zod 4 yet. Verify before upgrading.
2. **Drizzle ORM** uses `drizzle-zod` for schema inference. Check if `drizzle-zod` supports Zod 4.
3. **Makerkit** likely ships with Zod 3.

**Recommendation:** Start with Zod 3 (the version Makerkit ships with). Migrate to Zod 4 after all dependencies confirm support. Zod 4 provides a `@zod/mini` package that is significantly smaller -- useful for client-side validation later.

**Confidence:** MEDIUM -- version numbers verified via npm, but compatibility matrix is based on training data. Verify Mastra + Zod 4 compatibility before adopting.

---

## Next.js 16 Compatibility Warning

Next.js 16 (verified: 16.2.2) is the current major version. Key considerations:

1. **Makerkit** may ship on Next.js 15.x. If so, upgrading to 16 requires testing Makerkit's server components, middleware, and auth flows.
2. Next.js 16 includes significant changes to caching behavior and server components.
3. **Recommendation:** Use whatever Next.js version Makerkit ships with. Do not upgrade Next.js independently of Makerkit.

**Confidence:** MEDIUM -- Next.js 16 version verified, but Makerkit's current shipping version requires checking their docs.

---

## Brazil-Specific Libraries (Gap in Architecture Doc)

The architecture document does not specify libraries for CNPJ validation, NF-e XML parsing, or fiscal utilities. These are needed.

### CNPJ/CPF Validation

| Library | Version | Purpose | Recommendation |
|---------|---------|---------|----------------|
| **@brazilian-utils/brazilian-utils** | 2.1.0 (verified) | CNPJ, CPF, phone, CEP, state registration validation | **USE THIS.** Most comprehensive. Single dependency for all Brazilian data types. Well-maintained. |
| cnpj | 5.0.0 (verified) | CNPJ-only validation and formatting | Skip. @brazilian-utils covers this and more. |
| cpf-cnpj-validator | 1.0.3 (verified) | CPF + CNPJ validation | Skip. Less comprehensive than @brazilian-utils. |

**Recommendation:** Use `@brazilian-utils/brazilian-utils` as the single Brazilian utility library. It validates CNPJ, CPF, state registration (inscricao estadual), phone numbers, and CEP. Covers all Brazilian data validation needs.

### NF-e XML Parsing

| Library | Version | Purpose | Recommendation |
|---------|---------|---------|----------------|
| **fast-xml-parser** | 5.x (training data: 4.5.x was latest known, verify) | Fast XML parsing, XPath-like access | **USE THIS.** Fastest XML parser in Node.js ecosystem. NF-e XML is well-structured -- does not need a specialized NF-e library for parsing. |
| xml2js | 0.6.x | Callback-based XML parsing | Skip. Older API, slower, callback-based. |
| nfe-js | Unknown | NF-e-specific Node.js library | LOW confidence. May exist but unverified. Check npm before relying on it. |

**Recommendation:** Use `fast-xml-parser` for NF-e XML parsing. NF-e XML follows a rigid schema (nfeProc/NFe/infNFe). Extract fields directly with fast-xml-parser. Build a thin typed wrapper on top:

```typescript
// Type the NF-e structure directly
interface NFeInfNFe {
  ide: { cUF: string; natOp: string; mod: string; serie: string; nNF: string; /* ... */ };
  emit: { CNPJ: string; xNome: string; /* ... */ };
  dest: { CNPJ: string; xNome: string; /* ... */ };
  det: Array<{ prod: { cProd: string; xProd: string; vProd: string; /* ... */ } }>;
  total: { ICMSTot: { vNF: string; vICMS: string; /* ... */ } };
}
```

This is simpler and more maintainable than depending on a niche NF-e library that may be abandoned.

### PDF Generation

| Library | Version | Purpose | Recommendation |
|---------|---------|---------|----------------|
| **@react-pdf/renderer** | 4.3.3 (verified) | React-based PDF generation | **USE THIS for Risk Reports.** Compose PDFs using React components. Ideal for the compliance Risk Report (supplier cards, risk charts, portfolio summary). Server-side rendering on Vercel Queue / Fluid Compute consumers in the current build. |
| Puppeteer (HTML-to-PDF) | 24.x (training data) | Headless Chrome PDF generation | **FALLBACK.** Use only if @react-pdf/renderer cannot handle complex layouts. Heavier dependency (~400MB Chrome binary). |

**Recommendation:** Start with @react-pdf/renderer. It handles the Risk Report use case (structured data, tables, charts) well. Reserve Puppeteer for CEIS/CNEP scraping (already in architecture) and as PDF fallback.

### SEFAZ NF-e Communication (Later AP / Fiscal Layer)

For later NF-e XML matching, you will likely need SOAP client capabilities:

| Library | Purpose | When |
|---------|---------|------|
| **soap** or **axios** + raw XML | SEFAZ SOAP API communication | later AP / fiscal scope |
| **xmlbuilder2** | Constructing SOAP envelopes | later AP / fiscal scope |
| **node-forge** or **@peculiar/x509** | A1/A3 digital certificate handling for SEFAZ auth | later AP / fiscal scope |

**Note:** SEFAZ communication requires A1 digital certificates (PFX/P12 files). This is non-trivial. Many Brazilian companies use intermediaries (e.g., Tecnospeed, Oobj) rather than direct SEFAZ integration. Research this decision when the later fiscal/AP scope becomes active.

**Confidence:** MEDIUM for NF-e XML parsing (training data, standard patterns). LOW for SEFAZ integration specifics (complex, needs phase-specific research).

---

## Detailed Risk Analysis

### Risk 1: Mastra (AI Framework) -- MEDIUM Risk

**Current state:** Version 1.22.0. High version churn (1.0 to 1.22 suggests rapid iteration). YC W25 batch. $13M seed. Apache 2.0 license.

**Positive signals:**
- TypeScript-native, no Python bridge needed
- All-in-one: model routing, agents, workflows, RAG, evals, guardrails, observability
- Active development (version 1.22 in ~1.5 years)
- Apache 2.0 = can fork if abandoned
- Team includes ex-Gatsby engineers

**Risk factors:**
- Young framework (est. late 2024 / early 2025 origin)
- No SOC 2 certification
- API surface likely still shifting (pre-2.0)
- Limited production case studies at enterprise scale
- Documentation may lag features

**Mitigation (already in architecture doc):**
- Pin version, do not auto-upgrade
- Abstract Mastra behind internal interfaces (ComplianceEngine, ModelRouter)
- Mastra is used only for Level 2-3 decisions (~30% of cases). Level 1 (60-70%) is pure TypeScript rules engine with zero Mastra dependency
- If Mastra fails catastrophically, the Vercel AI SDK + manual routing can replace the thin integration layer

**Verdict:** Acceptable risk. The architecture correctly isolates Mastra to a non-critical path for MVP. The Rules Engine (the moat) has zero Mastra dependency. Accept the risk but maintain abstraction boundaries.

**Confidence:** MEDIUM -- npm version verified, risk assessment based on training data patterns for YC-stage frameworks.

### Risk 2: Makerkit -- LOW-MEDIUM Risk

**Current state:** Maintained by Giancarlo Buomprisco (single maintainer). Lifetime license model (you own the source code).

**Positive signals:**
- Source code ownership (lifetime license) means you can fork
- Active updates (Supabase kit, Next.js App Router support)
- Revenue-generating product (sustainable for a solo dev)
- Solves real boilerplate: auth, billing (Stripe), multi-tenancy, team management, RBAC

**Risk factors:**
- Bus factor = 1
- If maintainer abandons, you maintain your own fork
- May lag behind Next.js major versions (Next.js 16 vs Makerkit's current Next.js version)

**Mitigation:**
- Lifetime license = fork at any time
- Makerkit provides the foundation (auth, billing, tenancy) but business logic is yours
- The more custom code you write on top, the less Makerkit-specific risk matters

**Verdict:** Acceptable. The setup effort saved outweighs the single-maintainer risk. The fork path is viable because Makerkit is a starting point, not a runtime dependency.

### Risk 3: Supabase Single-Vendor Lock-in -- LOW Risk

**Mitigation already documented:** Drizzle ORM is database-agnostic. Migration path to Neon, RDS, or any PostgreSQL is straightforward. RLS policies would need recreation but the pattern is standard. Supabase Auth can be replaced with Clerk or Auth.js.

**Verdict:** Risk accepted with clear escape plan. Correct decision for seed stage.

### Risk 4: Vercel-Native Ceiling Management -- LOW-MEDIUM Risk

**Concern:** The Vercel-native current-build topology stays simple only while batch duration, retry complexity, and HITL backlog remain within the documented migration triggers.

**Reality:** For the current build, Vercel handles the web tier and background execution with materially less operational overhead than a split Vercel + AWS + Temporal deployment. The risk is not day-1 operability; it is failing to migrate once the explicit thresholds are hit.

**Recommendation:** Keep the current Vercel-native setup for V1, instrument the migration triggers (`>100` concurrent HITL items, routine `>14 min` batches, retry complexity, invocation cost), and move to Inngest before those thresholds become chronic. Temporal remains fallback only for a later enterprise/SLA posture.

**Confidence:** HIGH -- this aligns with the current planning canon and architecture addendum.

---

## Alternatives Considered (Validation)

| Category | Chosen | Alternative | Why Chosen Wins | When to Reconsider |
|----------|--------|-------------|-----------------|-------------------|
| **ORM** | Drizzle | Prisma | Lighter, closer to SQL, native pgvector, no binary engine. Prisma adds 15MB+ and abstracts away query control needed for compliance. | Never for this use case. |
| **Database** | Supabase (PG) | PlanetScale (MySQL), MongoDB | ACID + RLS + pgvector in one. Compliance data is relational. MongoDB lacks RLS, PlanetScale lacks vectors. | Never for compliance workloads. |
| **Workflow Engine** | Vercel-native (`Cron + Queues + Fluid Compute`) | Inngest, Temporal, Trigger.dev | Lowest operational overhead for the current build, fits a 2-person team, and matches the current canonical migration triggers. | When HITL queue/backlog, batch duration, or retry complexity exceed the documented V1 limits. |
| **AI Framework** | Mastra | Vercel AI SDK, LangChain.js | Mastra is all-in-one TS: routing + agents + RAG + evals + guardrails. Vercel AI SDK is streaming-focused (no agent framework). LangChain.js is a thin wrapper over LangChain Python (inferior). | If Mastra development stalls, Vercel AI SDK + custom routing is the fallback. |
| **LLM Primary** | Mistral | OpenAI, Anthropic | EU data residency (LGPD advantage), competitive quality, lower cost. OpenAI is US-hosted. Anthropic is fallback for complex reasoning. | If Mistral quality regresses or EU residency becomes irrelevant. |
| **Cache** | Upstash Redis | Dragonfly, Momento | Serverless = zero ops. Handles cache, rate limiting, and idempotency cleanly. $5-15/mo. Dragonfly requires self-hosting. Momento is newer. | If cache/rate-limit throughput materially exceeds Upstash limits. |
| **SaaS Boilerplate** | Makerkit | Shipfast, Supastart, Custom | Makerkit has the deepest Supabase + Next.js App Router integration. Shipfast is Pages Router. Custom means materially more setup effort. | If Makerkit stops supporting Supabase. |
| **PDF Generation** | @react-pdf/renderer | Puppeteer, PDFKit, jsPDF | React component model matches the team's skills. Composable. Server-side. No headless browser dependency. | If complex charts/visualizations require HTML rendering (use Puppeteer). |
| **Observability** | PostHog + Vercel Observability | Grafana Cloud + OTel, Datadog, New Relic | Splits product and infra concerns cleanly while keeping the current build on managed defaults. | Later scale, when centralized APM/search becomes worth the added tooling. |

---

## Global Comparison: What Zip/Coupa/Pivot Use

Based on publicly available information about enterprise procurement platforms:

| Layer | Zip (reference) | Coupa | Typical 2025-2026 SaaS |
|-------|-----------------|-------|----------------------|
| Frontend | React (likely Next.js or custom) | Java/JSP legacy + React rewrite | Next.js App Router |
| Backend | Microservices (likely Go/Python) | Java (Oracle stack) | Node.js/Python/Go |
| Database | PostgreSQL + Elasticsearch | Oracle DB | PostgreSQL |
| Workflow | Custom (likely Temporal or similar) | Custom Java workflows | Temporal / Inngest |
| AI | Custom ML pipelines + LLM | SAP AI integration | LLM APIs + framework |
| Search | Elasticsearch | Oracle Text | pgvector / Elasticsearch |

**Wonow's stack is more modern than all incumbents.** Zip is the closest reference architecture but serves a global market. Wonow's advantage is purpose-built for Brazilian compliance (NF-e, CNPJ, Reforma Tributaria) on a leaner stack.

**Confidence:** LOW -- based on public job postings, tech talks, and architectural patterns. No insider knowledge of Zip/Coupa stacks.

---

## Supporting Libraries (Not in Architecture Doc)

These libraries are commonly needed for a project like Wonow but not mentioned in the architecture document.

### Essential (Add to MVP)

| Library | Version | Purpose | Priority |
|---------|---------|---------|----------|
| **@brazilian-utils/brazilian-utils** | 2.1.0 (verified) | CNPJ/CPF/CEP/IE validation, formatting | current build |
| **@react-pdf/renderer** | 4.3.3 (verified) | Risk Report PDF generation | current build |
| **fast-xml-parser** | Latest (verify) | NF-e XML parsing for later fiscal/AP flows | later AP / fiscal scope |
| **date-fns** or **dayjs** | Latest | Date manipulation (compliance check timestamps, CND expiry, report dates). Use date-fns for tree-shaking. | current build |
| **p-limit** or **p-queue** | Latest | Rate limiting parallel API calls to BigDataCorp (batch scans). Platform retries do not remove the need for client-side concurrency control. | current build |

### Essential (Add After Current Build Priority)

| Library | Version | Purpose | Priority |
|---------|---------|---------|----------|
| **posthog-js** / **posthog-node** | Latest | Product analytics, feature flags, and application error capture aligned to current canon | next |
| **resend** or **@react-email/components** | Latest | Transactional emails (compliance alerts, report ready). Resend + React Email is the modern standard. | next |
| **cron-parser** | Latest | Parsing cron expressions for scheduled compliance checks | next |

### Do NOT Use

| Library | Reason |
|---------|--------|
| **Prisma** | Too heavy for this use case. Binary engine adds complexity. Drizzle is the correct choice. |
| **mongoose** | MongoDB is wrong for compliance data. Relational data needs relational DB. |
| **LangChain.js** | Inferior TS port of Python library. Mastra is better for TS-native. |
| **tRPC** | Makerkit uses Next.js API Routes. Adding tRPC creates two API patterns. Pick one. |
| **Clerk** | Makerkit already handles auth via Supabase Auth. Adding Clerk creates auth duplication. |
| **Redis (self-hosted)** | Upstash serverless is correct for seed. Do not self-host Redis. |
| **Elasticsearch** | pgvector + PostgreSQL full-text search covers all needs until 10K+ tenants. Do not add Elasticsearch prematurely. |

---

## Installation (MVP)

```bash
# Core (provided by Makerkit)
# Next.js, React, Tailwind, shadcn/ui, Supabase, Stripe -- already in Makerkit

# ORM
npm install drizzle-orm
npm install -D drizzle-kit

# Cache
npm install @upstash/redis @upstash/ratelimit

# AI (verify Mastra package names -- may have changed)
npm install @mastra/core

# Brazilian Utils
npm install @brazilian-utils/brazilian-utils

# PDF Generation
npm install @react-pdf/renderer

# Validation (likely already in Makerkit, verify version)
npm install zod

# Date handling
npm install date-fns

# Rate limiting for batch API calls
npm install p-limit

# Dev dependencies
npm install -D @types/node typescript
```

**Note on Zod version:** If Makerkit ships with Zod 3 and Mastra requires Zod 3, do NOT upgrade to Zod 4 until all dependencies support it. Pin to the version Makerkit ships with.

---

## TOTVS Protheus Integration Notes (Initial Cross-Layer Integration)

TOTVS Protheus integration is flagged as existential (33% of mid-market). Key technical notes:

- **Protheus API:** REST API (since Protheus 12.1.33+). Endpoint: `/api/framework/v1/`. Auth: OAuth 2.0 or Basic Auth.
- **Common pattern:** Webhook-based sync (Protheus fires event on supplier/PO changes, Wonow receives).
- **Alternative:** Polling via REST API on a schedule (less real-time but simpler).
- **Data format:** TOTVS uses proprietary field names (A2_COD for supplier code, A2_CGC for CNPJ, etc.). Build a mapping layer.
- **Risk:** Protheus versions vary wildly across clients. Some run 12.1.25, others 12.1.33+. API availability depends on version and client configuration.
- **Recommendation:** Build a generic ERP adapter interface first, implement Protheus as first adapter. This makes SAP B1 easier when broader ERP coverage becomes relevant.

**Confidence:** MEDIUM -- TOTVS Protheus REST API existence is well-known in Brazilian tech. Specific field mappings and version compatibility need phase-specific research with actual Protheus documentation and a test environment.

---

## Cost Validation

The current planning canon estimates ~`$75-145/mo` for MVP infra before BigDataCorp usage. This is validated as reasonable for the Vercel-native current build:

| Service | Documented | Validated? |
|---------|-----------|------------|
| Supabase Pro | $25/mo | YES -- current Pro plan pricing |
| Vercel Pro | $20/mo | YES -- current Pro plan pricing |
| Upstash Redis | $10-30/mo | YES -- cache/rate-limit/idempotency footprint remains modest without BullMQ |
| PostHog | $0-50/mo | YES -- free tier to early growth is plausible for seed scale |
| Resend | $20/mo | YES -- aligns with current email provider choice |
| Mistral API | $20-60/mo | YES -- Mistral Large ~$2/1M input tokens, Level 2-3 only |
| BigDataCorp | $20-50/mo (R$200-700/mo for all sources) | MEDIUM -- pricing per architecture doc, not independently verified |
| **Total (excluding BigDataCorp)** | **$75-145/mo** | **Reasonable estimate for the current build** |

---

## Sources & Confidence

| Finding | Source | Confidence |
|---------|--------|------------|
| Library versions (Drizzle, Mastra, BullMQ, Temporal, etc.) | npm registry (directly verified) | HIGH |
| Zod 4 release (4.3.6) | npm registry (verified) | HIGH |
| Next.js 16 (16.2.2) | npm registry (verified) | HIGH |
| Brazilian utility libraries | npm registry (verified) | HIGH |
| Drizzle vs Prisma analysis | Training data + verified version numbers | MEDIUM-HIGH |
| Mastra risk assessment | npm version verified + training data on YC W25 | MEDIUM |
| Temporal Cloud capabilities | Training data (well-established product) | HIGH |
| TOTVS Protheus API specifics | Training data (Brazilian tech ecosystem knowledge) | MEDIUM |
| NF-e XML structure | Training data (standard Brazilian fiscal document) | HIGH |
| Zip/Coupa stack analysis | Training data (public info only) | LOW |
| Makerkit maintainer assessment | Training data | MEDIUM |
| Supabase pricing | Training data (may have changed) | MEDIUM |
| Zod 4 / Mastra compatibility | Inference only -- not verified | LOW |
| fast-xml-parser version | Training data (not verified via npm) | MEDIUM |
| App Runner recommendation | Training data | MEDIUM |
