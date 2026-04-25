# Feature Landscape

**Domain:** Brazilian B2B supplier and procurement intelligence platform
**Current canonical framing:** Product Catalog (5 Products + 3 Add-Ons + Platform) with an orthogonal NOW/NEXT/LATER priority axis
**Updated:** 2026-04-17; scope realigned 2026-04-20 to reflect v2.0 NOW promotion
**Overall Confidence:** HIGH
**Status note:** this file will be merged into upcoming `.planning/research/PRODUCT_SUITE.md` (CPTO decision 2026-04-17). Kept in sync with the new catalog structure in the meantime.

> **Scope update (2026-04-20):** the "current NOW scope" framing below now reflects the v2.0 promotion on 2026-04-17, which extended NOW downstream from the supplier-first wedge into a minimal S2P loop. Canonical detail in `.planning/PROJECT.md` and `.planning/REQUIREMENTS.md`. If this file and canonical planning disagree, canonical wins.

---

## Product Structure

Wonow is organized as a catalog:

**Products (5 core families):**

1. **Suppliers & Risk** — MODULE 1, MODULE 2, MODULE 3
2. **Intake-to-Procure** — MODULE 5
3. **Contract Lifecycle Management** — MODULE 7-slim (NOW) + MODULE 7-full (LATER)
4. **Procure-to-Pay** — MODULE 8
5. **Source-to-Pay** — MODULE 6

**Add-Ons (modular, sellable independently):** Spend Insights (MODULE 4) · AI Agents (MODULE 10) · Integrations Ecosystem (MODULE 9)

**Platform (5 sub-areas):** Identity & Tenancy (PLAT-01..03) · Core Operations (PLAT-04..05) · Data Governance (PLAT-06) · Observability & Flags (PLAT-07..08) · AI Platform (shared kernel lens over MODULE 10 AI-01/02/06)

The **current NOW scope (Milestone v2.0, promoted 2026-04-17)** is the supplier-first wedge extended downstream to close the minimal S2P loop:

- Suppliers & Risk product (Supplier Management, Compliance Intelligence, Supplier Onboarding & Homologation)
- Contract Lifecycle Management slim slice (manual upload + expiry cron + status badge)
- Intake-to-Procure partial slice (MODULE 5 — INTK-01/02/03/04/06: requisition form, approval workflow, intake-first routing, embedded compliance check, block non-compliant purchases)
- Procure-to-Pay partial slice (MODULE 8 — AP-01/02: NF-e XML ingestion and 3-way PO/NF-e/goods-receipt match)
- BigDataCorp-backed enrichment
- Required-document collection and expiry control
- Monitoring, alerts, and review operations
- Platform foundations (PLAT-01..08)

Source-to-Pay, the remaining MODULE 5 requirement (INTK-05 budget control), the remaining MODULE 8 requirements (AP-03 tax, AP-04 payment approval, AP-05 PIX/Boleto), full Contract Lifecycle Management (MODULE 7-full), and the three Add-Ons are in the catalog with **LATER tag** — they are committed products, just not the immediate NOW scope. Any can shift tag on validated customer pull.

## Current Build Priority

### Compliance Intelligence

| Feature | Why it matters now | Benchmark posture | Notes |
|------|------|------|------|
| CNPJ validation and cadastral status | Foundational trust signal for any supplier workflow | Table stakes across compliance tools | Drives REJECT/FLAG rules |
| CEIS/CNEP screening | Core anti-corruption due diligence for Brazilian suppliers | Table stakes for serious compliance operations | Must never silently fail as "clean" |
| Risk score and structured decision | Makes supplier review operational, not just descriptive | Expected by buyers; Wonow adds stronger logic | Output must be visible in supplier records |
| Deterministic rules engine | Core moat and automation backbone | Strong differentiator vs manual risk steps | 4 REJECT + 7 FLAG remains the core model |
| Audit trail | Required for regulated and accountability-heavy workflows | Expected by serious buyers | Immutable decision history |
| HITL review queue | Required for ambiguous or blocked supplier cases | Differentiator when structured well | Default policy covers low-confidence and REJECT decisions |

### Supplier Management

| Feature | Why it matters now | Benchmark posture | Notes |
|------|------|------|------|
| Supplier database | Everything else depends on it | Table stakes | CNPJ-centered master record |
| CSV import | First-customer onboarding path | Table stakes | Essential for initial adoption |
| Supplier detail view | Central operating surface for supplier review | Pivot is strongest IA reference | Needs history, findings, docs, alerts |
| Search and filters | Core operator workflow | Expected | Saved filters useful from the start |
| Supplier statuses | Gives compliance operational consequence | Linkana-style management logic is relevant | `Active`, `Review`, `Blocked`, `Archived`, plus onboarding states |
| Alerts on status changes | Turns the system into ongoing monitoring | Important for recurring value | Email first, more channels later |

### Homologation and Documents

| Feature | Why it matters now | Benchmark posture | Notes |
|------|------|------|------|
| Internal homologation workspace | This is the current customer pain | Linkana is the primary benchmark | Current build, not deferred |
| Qualification checklist | Makes supplier review repeatable per tenant/vertical | Linkana-style flow | Configurable per tenant |
| Document collection | Core part of homologation in Brazil | Linkana + Zip patterns helpful | Certidoes, licenses, insurance, sector docs |
| Document validity and expiry alerts | Required for continuous compliance, not a later nice-to-have | Linkana core capability | Current build priority |
| Slim contract expiry control | Closes immediate supplier-linked contract-risk pain without pulling full CLM forward | Wonow-specific current-scope addition | Manual upload + expiry badge now; full CLM later |
| Post-homologation monitoring | Keeps supplier record alive after approval | Linkana-style ongoing monitoring | Re-check rules and alerts |

### Platform and Data Integrations

| Feature | Why it matters now | Benchmark posture | Notes |
|------|------|------|------|
| Multi-tenant with RLS | Non-negotiable for SaaS trust | Platform table stakes | Supabase remains correct choice |
| Auth + RBAC | Needed immediately for review workflows | Keep MVP simple | `Admin / Reviewer / Viewer` |
| Dashboard / work queue | Gives operators a control surface | Needed for adoption | Supplier-centric, not spend-centric |
| BigDataCorp integration | Primary enrichment layer | Strong cost/coverage advantage | Keep provider abstraction from day one |
| SERPRO support | Required by some regulated clients | Later within current layer, but architect now | Use as secondary/official source path |
| Cache layer | Prevents duplicated external checks | Operational necessity | TTL by source type |

## LATER — Intake-to-Procure Product

These features remain strategically important, but they are not the current implementation target.

| Feature | Why it comes next | Benchmark reference | Notes |
|------|------|------|------|
| Purchase intake | Becomes valuable after supplier base and compliance logic are stable | Pivot + Zip | Start narrow |
| Approval routing | Useful once requests become first-class objects | Pivot | Conditional routing and groups |
| Risk-aware procurement blocking | Natural extension of supplier statuses into request flow | Wonow-specific | Supplier REJECT should block flow |
| Budget-aware routing | Useful after intake exists | Pivot | Inside Intake-to-Procure product, LATER tag |
| Supplier self-service portal | Valuable after internal homologation flow is proven | Zip + Pivot | External portal depth is later |

## LATER — Procure-to-Pay Product (plus Contract Lifecycle Management full slice + Spend Insights Add-On)

| Feature | Why it is later | Benchmark reference | Notes |
|------|------|------|------|
| PO creation and sync | Depends on buyer-side request flow | Pivot | Requires ERP-connected execution model |
| Receipt tracking | Depends on PO operational surface | Pivot | Important for later matching |
| Invoice/AP workflows | Depends on P2P transaction flow | Pivot + Zip | Not current scope |
| NF-e matching | Needs PO + receipt + fiscal surface | Brazil-native future differentiator | Keep schema awareness early, implementation later |
| Contract repository and lifecycle control | Useful after supplier records and procurement flows mature | Pivot | Contract Lifecycle Management product, LATER tag for MODULE 7-full (MODULE 7-slim is already NOW) |
| Spend visibility and analytics | Depends on transaction data flowing through Wonow | Zip + Pivot | Spend Insights Add-On, LATER tag; deeper AI-driven intelligence reuses AI Agents Add-On |
| Budget dashboard and spend control | Most valuable when procurement flow is active | Pivot | Not a supplier-first starting point |

## LATER — Source-to-Pay Product (plus AI Agents Add-On)

| Feature | Why it is later | Benchmark reference | Notes |
|------|------|------|------|
| RFx / sourcing | Requires a broader procurement suite story | Zip + Pivot | Valid later module |
| Pricing intelligence | Requires data gravity | Wonow differentiator later | Not current priority |
| Supplier discovery / broader suite packaging | Requires broader category expansion | Pivot | Source-to-Pay product, LATER tag; broader suite packaging is a go-to-market concern across the full catalog |

## Differentiators

### Current or Near-Current Differentiators

| Feature | Why it matters | Notes |
|------|------|------|
| Deterministic compliance engine | Converts raw data into operational supplier decisions | Core moat |
| BigDataCorp-based cost structure | Makes continuous monitoring economically viable | Structural advantage |
| Supplier-first compliance workflow | Strong fit for first-customer pain | Better match than forcing intake first |
| Document expiry control tied to supplier status | Turns homologation into an operating system, not a checklist | Current build priority |
| Configurable review logic per tenant | Makes the product adaptable by vertical and policy | Can begin with simple configuration |

### Later Differentiators

| Feature | Why it matters | Notes |
|------|------|------|
| Fiscal health scoring for Reforma Tributaria | Brazil-native differentiator | Strong later extension of compliance logic |
| Embedded compliance inside purchase workflow | Convergence point between Suppliers & Risk and Intake-to-Procure products | Important, but activates once Intake-to-Procure shifts from LATER to NOW |
| TOTVS-first integration posture | Strong market fit for Brazil mid-market | Start narrow, then deepen |
| Spend and pricing intelligence | Long-term moat via data gravity | Requires operational data flow |

## Anti-Features

These should remain explicitly out of the current build:

- Full supplier marketplace or network
- Generic BPM / horizontal workflow builder
- Full mobile app strategy
- Global payments or virtual cards
- Deep AP automation before buyer-side flow exists
- Full CLM parity
- Broad multi-country compliance
- Forcing a full supplier portal before the internal homologation loop is working

## Competitive Read

| Area | Wonow current posture | Main benchmark |
|------|------|------|
| Supplier management | Current build priority | Linkana + Pivot |
| Homologation and documents | Current build priority | Linkana |
| Continuous supplier monitoring | Current build priority | Linkana |
| Vendor record UX | Current build priority | Pivot |
| Buyer-side intake / approval | Intake-to-Procure product, LATER tag | Pivot + Zip |
| Budget and spend controls | Spend Insights Add-On, LATER tag | Pivot |
| AP automation | Procure-to-Pay product (MODULE 8), LATER tag | Pivot + Zip |
| Suite packaging | Cross-catalog packaging concern, LATER as GTM motion | Pivot |

## Priority Recommendation

### Build Now

1. Supplier database + CSV import
2. BigDataCorp integration and compliance data acquisition
3. Rules engine, risk score, and compliance decision
4. Supplier detail view, statuses, and alerts
5. Internal homologation workflow
6. Document collection and expiry tracking
7. Contract expiry control tied to supplier status
8. Review queue and audit trail
9. Multi-tenant auth and `Admin / Reviewer / Viewer` access model

### Build Next

1. Configurable homologation and rules thresholds
2. Supplier self-service portal depth
3. Initial TOTVS supplier sync
4. Fiscal-health extensions
5. Buyer-side intake and approval shell

### Build Later

1. Budget routing and spend controls
2. PO / receipt / invoice execution
3. NF-e matching
4. Spend analytics and pricing intelligence
5. Sourcing and broader S2P modules

## Sources

### Primary
- `.planning/PROJECT.md`
- `.planning/REQUIREMENTS.md`
- `.planning/research/BENCHMARK_PARITY.md`
- `docs/customers/SCHULZ-CONTROLADORIA-PROCESS-ANALYSIS.md`
- `docs/benchmarks/Linkana/LINKANA-SRM-WORKFLOW-ANALYSIS.md`
- `docs/benchmarks/Zip/ZIP-WORKFLOW-ANALYSIS.md`
- `docs/benchmarks/Pivot/PIVOT-S2P-WORKFLOW-ANALYSIS.md`

### Supporting
- `docs/research/mid-market-procurement-brazil.md`
- `docs/benchmarks/competitive-landscape.md`

---
*Feature landscape realigned to the Product Catalog + priority-tag canon on 2026-04-17. Will be absorbed into `PRODUCT_SUITE.md` in a follow-up commit.*
