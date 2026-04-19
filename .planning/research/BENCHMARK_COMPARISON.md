# Benchmark Comparison: What Wonow Should Reuse from Linkana, Zip, and Pivot

**Status:** derived benchmark interpretation, aligned to canonical planning docs
**Updated:** 2026-04-12
**Source set:** `docs/benchmarks/Linkana/LINKANA-SRM-WORKFLOW-ANALYSIS.md` + `docs/benchmarks/Zip/ZIP-WORKFLOW-ANALYSIS.md` + `docs/benchmarks/Pivot/PIVOT-S2P-WORKFLOW-ANALYSIS.md`
**Canonical parity tracking:** `.planning/research/BENCHMARK_PARITY.md`

---

## How to Read This

This document is not the parity ledger. It is the **reuse guide** for planning and product design.

- Use **Linkana** as the primary reference for the current build scope
- Use **Pivot** as the primary reference for vendor information architecture and later workflow-builder patterns
- Use **Zip** as a secondary reference for onboarding task orchestration and later buyer-side intake/orchestration

If a pattern belongs to a LATER-tagged product or add-on, this file now says so explicitly and names the target catalog entry.

## Benchmark Roles

| Benchmark | Role in Wonow planning |
|------|------|
| Linkana | Current-scope benchmark for supplier management, homologation, document control, monitoring |
| Pivot | Best benchmark for vendor record structure, settings separation, sync states, filters, and later workflow-builder UX |
| Zip | Best benchmark for later intake/orchestration UX and strong supplier-onboarding task surfaces |

## Current NOW Scope: Supplier-First Wedge (Suppliers & Risk product + CLM slim + Platform)

### 1. Supplier Management

| Pattern | Best source | Wonow action | Scope |
|------|------|------|------|
| Rich supplier list with search, filters, badges, and useful columns | Pivot vendor list (`P-S2P 085-104`) | Reuse Pivot's list density and status clarity; add Wonow risk score and compliance status | now |
| Supplier detail tabs | Pivot vendor detail (`P-S2P 109-116`) | Reuse tabbed detail view; adapt tabs to `Dados`, `Compliance`, `Documentos`, `Historico`, `Contratos` | now |
| Sync-status visibility | Pivot vendor sync states (`P-S2P 109`, `P-S2P 156-157`) | Show `Sincronizado`, `Sincronizando`, `Erro` for supplier sync and future ERP handoff | now |
| Supplier profile centralization | Linkana supplier-management benchmark | Keep a single supplier record as the operational truth for onboarding, compliance, and status history | now |

### 2. Homologation Workflow

| Pattern | Best source | Wonow action | Scope |
|------|------|------|------|
| Internal qualification flow | Linkana homologation workflow | Build the internal homologation workspace first: checklist, findings, documents, status, reviewer actions | now |
| Task/status visibility during onboarding | Zip internal onboarding tracking (`Z-I2P 023-024`) | Reuse task-table clarity for internal progress tracking | now |
| Invitation/contact pattern for later external flow | Pivot vendor invitation (`P-S2P 117-120`) | Keep this as the preferred modal pattern when supplier self-service is introduced later | later |

### 3. Document Collection and Expiry Control

| Pattern | Best source | Wonow action | Scope |
|------|------|------|------|
| Document-driven supplier qualification | Linkana document and certidao posture | Make certidoes, licenses, and insurance part of the current supplier workflow | now |
| File upload UX and file visibility | Pivot document fields (`P-S2P 176-182`) | Reuse the upload/edit pattern for document records and previews | now |
| Progress-oriented supplier task surface | Zip vendor portal (`Z-I2P 021-022`) | Reuse later for supplier self-service depth, not for the first internal-only slice | later |

### 4. Compliance and Risk Surfaces

| Pattern | Best source | Wonow action | Scope |
|------|------|------|------|
| Risk visibility on supplier record | Pivot vendor badges and custom fields | Reuse badge placement and inline visibility; Wonow risk is automatic, not manual | now |
| Continuous monitoring posture | Linkana compliance monitoring | Keep monitoring and alerting attached to the supplier record, not isolated in a report-only flow | now |
| Audit visibility | Zip audit trail (`Z-I2P 027`) | Reuse clear chronological activity presentation; back it with immutable audit storage | now |

### 5. Platform and Admin Patterns

| Pattern | Best source | Wonow action | Scope |
|------|------|------|------|
| Persistent sidebar + separate settings area | Pivot (`P-S2P 013`, `P-S2P 249-257`) | Reuse this split: daily operations vs admin configuration | now |
| Saveable filters | Pivot quick filters (`P-S2P 078-079`) | Add named supplier filters for compliance teams and procurement reviewers | now |
| Role model | Pivot permissions pattern | Keep Wonow MVP roles at `Admin / Reviewer / Viewer`; leave granular permissions for later | now |

## LATER — Intake-to-Procure Product (buyer-side intake and approval)

These patterns remain useful references, but they belong to the LATER-tagged Intake-to-Procure product.

| Pattern | Best source | Wonow action | Scope |
|------|------|------|------|
| Request type cards | Pivot (`P-S2P 389`) | Start narrow when intake begins: `Compra regular`, `Servico`, `Contrato` | Intake-to-Procure — LATER |
| Multi-step intake wizard | Pivot (`P-S2P 397-416`) | Reuse Pivot's page structure and auto-save behavior | Intake-to-Procure — LATER |
| Visual approval DAG | Pivot (`P-S2P 427-432`, `P-S2P 306-380`) | Reuse card-based workflow canvas when approval orchestration becomes active | Intake-to-Procure — LATER |
| Approval subtasks | Pivot (`P-S2P 427`, `P-S2P 433-434`) | Reuse embedded task model for approvals and procurement checks | Intake-to-Procure — LATER |
| Onboarding task orchestration | Zip (`Z-I2P 015-017`) | Reuse where workflow steps need explicit task completion and auditability | Intake-to-Procure — LATER |

## LATER — Other Products and Add-Ons

### Procure-to-Pay Product (MODULE 8) + Contract Lifecycle Management full slice (MODULE 7-full) + Spend Insights Add-On (MODULE 4)

| Pattern | Best source | Wonow action |
|------|------|------|
| Budget dashboard and over-budget warnings | Pivot (`P-S2P 205-240`, `P-S2P 423-426`) | Strong reference once Intake-to-Procure is NOW and Spend Insights Add-On becomes active |
| PO and ERP workflow nodes | Pivot (`P-S2P 298-305`) | Reuse visible ERP node pattern for Procure-to-Pay operational flows |
| Receipt and invoice handling | Pivot (`P-S2P 512-584`) | Reuse line-level matching and receipt confirmation patterns when Procure-to-Pay AP scope begins |
| Contract map and repository | Pivot (`P-S2P 185-199`) | Reuse for the full Contract Lifecycle Management slice (MODULE 7-full) |
| Executive summary and spend visibility | Zip (`Z-I2P 043-044`) | Reuse high-level CFO dashboard framing for Spend Insights Add-On |

### Source-to-Pay Product (MODULE 6) + cross-catalog suite packaging

| Pattern | Best source | Wonow action |
|------|------|------|
| Suite packaging | Pivot product packaging | Reuse modular suite storytelling when multiple catalog entries shift from LATER to NOW |

## Adoption Matrix

| Capability | Best source | Wonow priority | Notes |
|------|------|------|------|
| Supplier record + filters + tabs | Pivot | current | Add Brazil-native risk and document semantics |
| Homologation workflow | Linkana | current | Primary current-scope benchmark |
| Document validity and expiry control | Linkana + Pivot | current | Current priority, not deferred |
| Monitoring and alerts | Linkana | current | Keep supplier-centric |
| Audit trail UX | Zip | current | Pair with immutable storage |
| Supplier sync status | Pivot | current | Important even before deep ERP parity |
| External supplier portal | Zip + Pivot | next | After internal homologation flow is solid |
| Intake wizard | Pivot | Intake-to-Procure — LATER | Not current NOW priority |
| Approval DAG | Pivot | Intake-to-Procure — LATER | Use only when Intake-to-Procure shifts to NOW |
| Budget routing | Pivot | Spend Insights Add-On — LATER | Depends on intake and ERP-linked structure |
| Contract map | Pivot | Contract Lifecycle Management (MODULE 7-full) — LATER | Useful once contract repository work becomes active |
| AP matching | Pivot | Procure-to-Pay (MODULE 8) — LATER | Relevant once PO and invoice surfaces exist |

## What Wonow Still Adds That Benchmarks Do Not

These remain the clearest Wonow differentiators against the observed benchmark set:

1. **Brazil-native deterministic compliance rules** instead of generic manual vendor-risk steps
2. **BigDataCorp-backed enrichment** as a low-cost operational data layer
3. **REJECT and review policy built into supplier decisions**
4. **LGPD-aware data minimization posture** for supplier due diligence
5. **Fiscal-health extension path for Reforma Tributaria**
6. **TOTVS-first integration posture** instead of NetSuite-first assumptions

## Practical Guidance

### Copy aggressively

- Linkana homologation and supplier-monitoring logic
- Pivot supplier list/detail information architecture
- Zip audit visibility and task-oriented onboarding tracking

### Adapt deeply

- Compliance findings taxonomy
- Certidao and document checklist structure
- Supplier statuses and reviewer actions
- ERP sync semantics for TOTVS environments
- Payment and fiscal assumptions for Brazil

### Do not pull forward

- Full buyer-side orchestration before the supplier-first slice works
- Deep AP automation
- Virtual cards and global payments
- Full supplier self-service surface before internal homologation is stable

---
*Derived planning interpretation synced to the Product Catalog + priority-tag canon on 2026-04-17.*
