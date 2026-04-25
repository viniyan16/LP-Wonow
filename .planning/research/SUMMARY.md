# Project Research Summary

**Project:** Wonow -- Brazilian B2B Supplier and Procurement Intelligence SaaS
**Domain:** Product catalog (5 Products + 3 Add-Ons + Platform) for Brazilian mid-market procurement
**Researched:** 2026-04-06
**Updated:** 2026-04-17; scope realigned 2026-04-20 to reflect v2.0 NOW promotion
**Confidence:** MEDIUM-HIGH

> **Scope update (2026-04-20):** The "current NOW scope" framing below reflects the v2.0 promotion on 2026-04-17, which extended NOW downstream from the supplier-first wedge into the minimal S2P loop. Canonical detail in `.planning/PROJECT.md` and `.planning/REQUIREMENTS.md`. If this file and canonical planning disagree, canonical wins.

## Executive Summary

Wonow is organized as a catalog of five core products, three modular add-ons, and a shared platform, with an orthogonal priority axis (NOW / NEXT / LATER / OUT-OF-SCOPE):

**Products (5):** Suppliers & Risk · Intake-to-Procure · Contract Lifecycle Management · Procure-to-Pay · Source-to-Pay
**Add-Ons (3):** Spend Insights · AI Agents · Integrations Ecosystem
**Platform (5 sub-areas):** Identity & Tenancy · Core Operations · Data Governance · Observability & Flags · AI Platform

The immediate NOW scope (Milestone v2.0, promoted 2026-04-17) is the **supplier-first wedge extended downstream to close the minimal S2P loop**: Suppliers & Risk product (MODULE 1, 2, 3) + Contract Lifecycle Management slim slice (MODULE 7-slim) + Intake-to-Procure partial slice (MODULE 5 — INTK-01/02/03/04/06) + Procure-to-Pay partial slice (MODULE 8 — AP-01/02) + Platform foundations (PLAT-01..08). Source-to-Pay (MODULE 6), full MODULE 7, the remaining INTK-05 and AP-03/04/05 requirements, and the three Add-Ons stay in the catalog with LATER tag until validated customer pull shifts them. For the first customer, the current value loop extends from supplier intelligence into intake and NF-e match:

1. Import or create supplier
2. Enrich supplier with BigDataCorp and official/public sources
3. Run compliance checks and produce findings, score, and status
4. Execute internal homologation review
5. Collect and track required documents
6. Approve, block, review, or keep supplier incomplete
7. Track linked supplier contract expiry and surface block visibility where relevant
8. Monitor status and document expiry over time

This keeps Wonow aligned with the actual customer pain while preserving the broader thesis that compliance should eventually live inside procurement workflows rather than as a standalone report. The catalog structure exposes that full range of procurement capability today; the NOW tag simply reflects which slice we are shipping first.

The benchmark hierarchy is now clear:

- **Linkana** is the primary benchmark for the current build: supplier management, homologation, document control, and supplier monitoring.
- **Pivot** is the strongest benchmark for vendor information architecture, settings patterns, and later workflow-builder behavior.
- **Zip** is the strongest benchmark for later buyer-side intake/orchestration patterns and task-driven onboarding depth.

The stack remains validated: Next.js + Makerkit + Supabase + Drizzle on a Vercel-native execution model for the current build is still sound. The key risks are unchanged, but their framing is now cleaner: data reliability, LGPD-safe storage, and safe external integrations matter more than any single framework choice.

## Key Findings

### Product Framing

The canonical framing is no longer a dated roadmap. It is a layered product model with a current build priority:

- **NOW tag (Milestone v2.0, promoted 2026-04-17):** Suppliers & Risk product + Contract Lifecycle Management slim slice + Intake-to-Procure partial slice (INTK-01/02/03/04/06) + Procure-to-Pay partial slice (AP-01/02) + Platform
- **Candidate NEXT:** full Intake-to-Procure (INTK-05), full Procure-to-Pay (AP-03/04/05), Source-to-Pay — shift when validated customer pull confirms
- **LATER (catalog-visible):** Spend Insights, AI Agents, Integrations Ecosystem, full Contract Lifecycle Management (MODULE 7-full)

This resolves the previous confusion where some research docs treated intake as the immediate wedge while customer context now clearly centers supplier management + compliance + homologation.

### Current Build Scope

The research supports the following current-scope package:

- Supplier database and import
- BigDataCorp-backed enrichment
- Deterministic compliance rules engine
- Risk score and structured decision output
- Internal homologation workflow
- Required-document collection and expiry tracking
- Slim contract expiry control tied to supplier status
- Supplier detail view with history and alerts
- Review queue, audit trail, and monitoring

This is the first-client value loop and the correct current reading of `.planning`.

### Benchmark Posture

The benchmark posture is now role-based instead of product-name-based:

| Benchmark | Primary use in planning |
|------|------|
| Linkana | Supplier management, homologation, document lifecycle, supplier monitoring |
| Pivot | Vendor IA, settings design, sync-status UI, later workflow-builder patterns |
| Zip | Later intake/orchestration UX, onboarding task orchestration, audit visibility |

The important correction is that Wonow should not use Zip or Pivot procurement workflows to redefine the NOW scope. Those are benchmark references for LATER-tagged products (Intake-to-Procure, Procure-to-Pay, Source-to-Pay) in the same catalog.

### Stack Recommendation

The stack research still stands:

- **Next.js + Makerkit** for product shell, auth, and multi-tenancy
- **Supabase + Drizzle** for transactional data, RLS, and auditability
- **Vercel Cron + Vercel Queues + Fluid Compute** for current-build background execution and reviewer resumption
- **Upstash Redis** for cache, rate limiting, and idempotency
- **PostHog + Vercel Observability** for the current observability split
- **Mastra** later for RAG/AI workflows, not for the deterministic rules core

What changes is the product emphasis, not the technology recommendation.

### Risk Posture

The main risks remain:

1. **False-clearing a risky supplier** because a data source silently fails
2. **LGPD over-collection** by storing raw third-party payloads unnecessarily
3. **BigDataCorp concentration risk** without a provider abstraction
4. **TOTVS integration underestimation** if treated as full bidirectional parity too early
5. **Scope drift** into buyer-side procurement before the supplier-first slice is proven

## Cross-Research Agreements

| Topic | Current aligned position |
|------|------|
| Product structure | Wonow is organized as a catalog of 5 Products (Suppliers & Risk, Intake-to-Procure, Contract Lifecycle Management, Procure-to-Pay, Source-to-Pay), 3 Add-Ons (Spend Insights, AI Agents, Integrations Ecosystem), and a Platform in 5 sub-areas (Identity & Tenancy, Core Operations, Data Governance, Observability & Flags, AI Platform), with an orthogonal NOW/NEXT/LATER/OUT-OF-SCOPE priority axis |
| Current implementation target | Supplier-first wedge: Suppliers & Risk product (NOW) + Contract Lifecycle Management slim slice (NOW) + Platform foundations |
| Benchmark priority | Linkana now leads the current-scope benchmark set |
| Compliance engine | Deterministic rules remain the moat and architectural core |
| HITL | Default policy should cover low-confidence decisions and REJECT decisions |
| TOTVS | Start with supplier sync / read-only or CSV-backed motion before deeper operational parity |
| Supplier onboarding | Internal homologation and document control are current priority; full supplier self-service depth is later |

## Open Tensions and Resolutions

| Topic | Prior tension | Current resolution |
|------|------|------|
| Intake as immediate wedge | Older research elevated intake/approval into MVP framing | Resolved via Milestone v2.0 (promoted 2026-04-17): supplier-first wedge remains the GTM entry, but v2.0 NOW now includes an Intake-to-Procure partial slice (INTK-01/02/03/04/06) to close the minimal S2P loop. INTK-05 stays LATER. |
| Supplier portal scope | Some docs deferred onboarding too aggressively; others pulled portal depth too early | Internal homologation is current; supplier self-service portal depth is later |
| TOTVS scope | Canon and research mixed early parity language with conservative implementation notes | Treat early TOTVS motion as supplier-sync-first; reserve deeper bidirectional flows for later |
| HITL scope | Some docs only paused on low confidence | Canon now supports pause on low confidence and REJECT decisions |
| Benchmark canon | Linkana was missing from canonical parity framing | Linkana is now a first-class benchmark in `.planning` |

## Priority-Ordered Implications

### Current Build Priority

Build and document these first:

1. Supplier registry and CSV import
2. BigDataCorp and compliance data acquisition
3. Rules engine, risk score, and compliance decision
4. Supplier detail view, statuses, and alerts
5. Internal homologation review workflow
6. Document collection, validity tracking, and expiry alerts
7. Review queue, audit trail, and monitoring

### Candidate NEXT — remaining Intake-to-Procure + Procure-to-Pay depth

Milestone v2.0 (promoted 2026-04-17) already pulled INTK-01/02/03/04/06 and AP-01/02 into NOW. The remaining NEXT candidates expand once v2.0 ships and validated pull materializes:

1. INTK-05 — budget control per cost center with overspend alerts
2. AP-03 — tax calculation verification (ICMS, ISS, PIS, COFINS, IPI, IBS/CBS)
3. AP-04 — full payment approval workflow (beyond the v2.0 minimal state)
4. AP-05 — PIX/Boleto payment integration or ERP payment handoff
5. Deeper workflow-builder patterns informed by Pivot and Zip

### Later Expansion

These remain valid but later:

- ERP-connected P2P execution
- PO, receipt, and invoice flows
- NF-e matching
- Spend analytics built from transaction flow
- Sourcing and broader S2P suite capabilities

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Product framing | **HIGH** | Customer context, canon, and benchmark evidence now point to the same supplier-first reading |
| Benchmarks | **HIGH** | Linkana, Zip, and Pivot now have clearer roles instead of being blended into one wedge story |
| Stack | **HIGH** | Core technical choices remain sound |
| Risk analysis | **MEDIUM-HIGH** | Legal and integration risks are real but have pragmatic mitigations |

**Overall confidence:** MEDIUM-HIGH

## Gaps to Address

1. **BigDataCorp operational constraints:** validate rate limits and expected batch behavior early.
2. **Portal da Transparencia source strategy:** confirm current reliable paths for CEIS/CNEP evidence collection.
3. **TOTVS client variability:** validate actual supplier-sync surface against real client environments before promising anything broader.
4. **Document policy per vertical:** define the minimum homologation checklist by vertical and tenant.
5. **HITL governance:** decide whether tenants can override REJECT-review defaults or whether that remains a platform policy.

## Sources

### Primary
- `.planning/PROJECT.md`
- `.planning/REQUIREMENTS.md`
- `.planning/research/BENCHMARK_PARITY.md`
- `.planning/research/FEATURES.md`
- `.planning/research/ARCHITECTURE.md`
- `docs/customers/SCHULZ-CONTROLADORIA-PROCESS-ANALYSIS.md`
- `docs/benchmarks/Linkana/LINKANA-SRM-WORKFLOW-ANALYSIS.md`
- `docs/benchmarks/Zip/ZIP-WORKFLOW-ANALYSIS.md`
- `docs/benchmarks/Pivot/PIVOT-S2P-WORKFLOW-ANALYSIS.md`

### Supporting
- `docs/research/mid-market-procurement-brazil.md`
- `docs/benchmarks/competitive-landscape.md`
- existing stack validation notes and package-version verification

---
*Summary synced to current canonical planning direction on 2026-04-17 — catalog + priority-tag model (Layers dropped).*
