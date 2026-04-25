# Domain Pitfalls

**Domain:** Brazilian B2B supplier and procurement platform organized as a catalog of 5 Products + 3 Add-Ons + Platform
**Current NOW scope (Milestone v2.0, promoted 2026-04-17):** supplier-first wedge extended downstream — Suppliers & Risk product + Contract Lifecycle Management slim slice + Intake-to-Procure partial slice (INTK-01/02/03/04/06) + Procure-to-Pay partial slice (AP-01/02) + Platform
**Updated:** 2026-04-17; scope realigned 2026-04-20 to reflect v2.0 NOW promotion
**Overall Confidence:** MEDIUM-HIGH

> **Scope update (2026-04-20):** the "current NOW scope" above now reflects the v2.0 promotion on 2026-04-17. Canonical detail in `.planning/PROJECT.md` and `.planning/REQUIREMENTS.md`. If this file and canonical planning disagree, canonical wins.

---

## Critical Pitfalls

Mistakes here create legal exposure, bad product direction, or expensive rework.

### 1. Silent False Negatives from Government Data Sources

**What goes wrong:** CEIS/CNEP, Receita, or labor-court sources fail or return incomplete data, and the system treats that as "clean supplier."

**Why it matters now:** supplier compliance decisions are part of the current build, so source reliability is not a later concern.

**Prevention:**
1. Never treat empty/error results as clean.
2. Model `DATA_UNAVAILABLE` explicitly.
3. Add per-source health checks and visible staleness.
4. Prefer official APIs where viable and keep fallback paths when justified.

### 2. LGPD Over-Collection and Over-Retention

**What goes wrong:** raw BigDataCorp payloads, CPFs, or sensitive supplier-adjacent personal data are retained broadly in the product database.

**Why it matters now:** the current scope already touches due diligence, supplier docs, and historical review.

**Prevention:**
1. Store decisions and summarized findings, not raw payloads by default.
2. Use ephemeral processing for third-party data where possible.
3. Define retention by data type.
4. Keep RIPD/DPO ownership explicit.

### 3. Building for the Wrong Immediate Pain

**What goes wrong:** product decisions drift back toward full buyer-side intake/approval before the supplier-first slice proves value for the first customer.

**Why it matters now:** this is the main scope trap in the current planning set.

**Prevention:**
1. Treat supplier management + compliance + homologation as the current operating surface.
2. Keep intake and approval in planning, but not as the default first implementation center.
3. Evaluate new work against the first-customer pain before expanding scope.

### 4. Unsafe Compliance Automation

**What goes wrong:** the system auto-blocks or auto-clears suppliers without a safe review policy.

**Why it matters now:** the canon already resolves toward HITL for low-confidence and REJECT outcomes.

**Prevention:**
1. Pause low-confidence decisions.
2. Pause REJECT decisions for review by default.
3. Keep full auditability on reviewer actions.
4. Expose reasoning and findings clearly in the review workspace.

### 5. Underestimating Document Operations

**What goes wrong:** homologation is treated as just "run checks and assign a status," but real customer value depends on document collection, validity, and follow-up.

**Why it matters now:** document control is current build scope.

**Prevention:**
1. Treat document lifecycle as part of the core product, not an add-on.
2. Model required documents, review state, validity date, and alert windows.
3. Keep supplier status tied to document state where appropriate.

## Moderate Pitfalls

### 6. BigDataCorp as a Single Point of Failure

**What goes wrong:** pricing, uptime, or access changes break core enrichment flows.

**Prevention:**
1. Build a provider abstraction from day one.
2. Rate-limit and cache aggressively.
3. Preserve the ability to add official or alternative providers later.

### 7. Weak Supplier Record Architecture

**What goes wrong:** supplier data, compliance findings, documents, and review history are scattered across separate ad hoc views or tables without a coherent master record.

**Prevention:**
1. Keep the supplier record as the central operational entity.
2. Attach findings, statuses, documents, alerts, and review history to that entity.
3. Reuse Pivot-style IA patterns for clarity.

### 8. Treating the Supplier Portal as Mandatory Up Front

**What goes wrong:** the team tries to ship full external supplier self-service before the internal homologation loop is working.

**Prevention:**
1. Build the internal homologation workspace first.
2. Add supplier self-service only after internal review, checklist, and document flows are coherent.
3. Use Zip/Pivot portal patterns later, not as the first implementation dependency.

### 9. TOTVS Overreach

**What goes wrong:** planning assumes early deep bidirectional parity with Protheus instead of a narrow initial supplier-sync motion.

**Prevention:**
1. Define the ERP adapter early.
2. Start with supplier sync and pragmatic read-only or CSV-backed options.
3. Defer deeper PO/AP behavior until the product layer actually needs it.

### 10. Scope Drift into Full P2P / S2P Too Early

**What goes wrong:** LATER-tagged catalog entries (Intake-to-Procure, Procure-to-Pay, Source-to-Pay, or Add-Ons) contaminate the NOW-tagged supplier-first slice and make everything slower.

**Prevention:**
1. Keep LATER-tagged products visible in the catalog for sales/investor storytelling, but do not let them redefine NOW priorities.
2. Require a clear dependency or validated customer pull before shifting a tag from LATER to NEXT/NOW.

## Lower-Order Pitfalls

### 11. Makerkit Coupling

Useful, but only if treated as owned source code rather than an always-upstream dependency.

### 12. Mastra Churn

Fine for later AI layers, but not a reason to make the current deterministic rules engine more fragile.

### 13. Multi-Tenant RLS Gaps

Still critical operationally; every new table in current scope must inherit the same tenancy rigor.

### 14. CSV Import Messiness

Encoding, duplicate CNPJ handling, and column normalization still matter because import is a first-contact workflow.

### 15. Split Deployment Drift

Vercel + worker infrastructure is still viable, but env/config discipline matters.

## Priority Warnings

| Priority band | Main risks | Mitigation focus |
|------|------|------|
| current build | source reliability, LGPD, unsafe automation, weak supplier record model, underbuilt document lifecycle | data modeling, review policy, supplier-centric IA, document controls |
| next | ERP overreach, portal overreach, config complexity | narrow interfaces, staged rollout, clear scope boundaries |
| later | premature P2P/S2P expansion, analytics without data gravity | dependency discipline and product-sequencing rigor |

## Risk Heat Map

| Pitfall | Likelihood | Impact | Priority |
|------|------|------|------|
| Silent false negatives from compliance sources | high | critical | current build |
| LGPD over-collection | medium | critical | current build |
| Wrong immediate product focus | high | high | current build |
| Unsafe compliance automation | medium | critical | current build |
| Weak document lifecycle support | high | high | current build |
| BigDataCorp concentration risk | medium | high | current build |
| TOTVS overreach | medium | high | next |
| Portal overreach | medium | medium | next |
| Premature full-suite expansion | medium | high | later |

## Sources

- `.planning/PROJECT.md`
- `.planning/REQUIREMENTS.md`
- `.planning/research/SUMMARY.md`
- `.planning/research/FEATURES.md`
- `.planning/research/ARCHITECTURE.md`
- `.planning/research/BENCHMARK_PARITY.md`
- `docs/customers/SCHULZ-CONTROLADORIA-PROCESS-ANALYSIS.md`
- `docs/benchmarks/Linkana/LINKANA-SRM-WORKFLOW-ANALYSIS.md`
- `docs/benchmarks/Zip/ZIP-WORKFLOW-ANALYSIS.md`
- `docs/benchmarks/Pivot/PIVOT-S2P-WORKFLOW-ANALYSIS.md`

---
*Pitfalls realigned to the Product Catalog + priority-tag canon on 2026-04-17 (initial supplier-first wedge NOW); scope realigned 2026-04-20 after v2.0 promotion extended NOW downstream into MODULE 5 partial (INTK-01/02/03/04/06) and MODULE 8 partial (AP-01/02).*
