# Benchmark Parity: Linkana, Zip, Pivot, Wonow

**Status:** canonical benchmark source
**As of:** 2026-04-12
**Canonical owner:** `.planning`
**Purpose:** centralize benchmark facts, official evidence, and Wonow parity status to avoid narrative drift across decks, research docs, and roadmap material, especially for the current supplier-first build scope.

---

## Rules

- `.planning/PROJECT.md` is the canonical source for thesis, wedge, ICP, and pricing.
- `.planning/REQUIREMENTS.md` is the canonical source for modules, layers, and current vs later scope.
- This file is the canonical source for benchmark parity against Linkana, Zip, and Pivot.
- `docs/` files may summarize or reframe this material, but they must not override it.
- When benchmark evidence is ambiguous, prefer conservative wording:
  - `site lists capability/presence`
  - `local operational depth not independently verified`
  - `not enough evidence to claim parity`

## Row Schema

Each feature row should answer:

| Field | Meaning |
|---|---|
| `feature_key` | Stable benchmark feature id |
| `category` | Product area / module group |
| `competitor` | `Linkana`, `Zip`, or `Pivot` |
| `what_it_does` | Plain-language capability summary |
| `evidence` | Official source URL |
| `evidence_confidence` | `high`, `medium`, or `low` |
| `wonow_status` | `now`, `planned`, `gap`, or `not_target` |
| `wonow_module` | Matching Wonow module or platform area |
| `notes` | Relevance, localization caveat, or parity nuance |

## Canonical Positioning Notes

- **Linkana** is the strongest benchmark for the current build scope: supplier management, homologation, document workflows, and supplier compliance operations in Brazil.
- **Zip** is the strongest benchmark for buyer-side intake/orchestration (Intake-to-Procure product, LATER tag) and for longer-term full-suite packaging.
- **Pivot** is the strongest benchmark for modular S2P structure, vendor management information architecture, and full-suite product packaging.
- **Wonow** is organized as a catalog of five core products (Suppliers & Risk, Intake-to-Procure, Contract Lifecycle Management, Procure-to-Pay, Source-to-Pay), three Add-Ons (Spend Insights, AI Agents, Integrations Ecosystem), and a shared Platform (Identity & Tenancy, Core Operations, Data Governance, Observability & Flags, AI Platform). Every catalog entry carries an orthogonal priority tag (NOW / NEXT / LATER / OUT-OF-SCOPE).
- **Current Wonow build priority (NOW tag):** Suppliers & Risk family (MODULE 1, 2, 3) + Contract Lifecycle Management slim slice (MODULE 7-slim) + Platform foundations (PLAT-01..08). Supplier-first wedge remains the GTM entry; Intake-to-Procure, Procure-to-Pay, Source-to-Pay, and the three Add-Ons carry LATER tag and can shift to NOW/NEXT on validated customer pull.
- **Pivot Brazil claim:** the official Pivot site currently lists `Sao Paulo, Brazil` in site chrome/footer on product pages. That is enough to say the site signals Brazil presence. It is **not** enough to claim local customers, local team depth, or meaningful Brazil localization without further evidence.

---

## Linkana Feature Map

| feature_key | category | what_it_does | evidence | evidence_confidence | wonow_status | wonow_module | notes |
|---|---|---|---|---|---|---|---|
| LNK-SRM-01 | Supplier management | SRM platform for supplier onboarding, document verification, and compliance monitoring | [linkana.com/en/](https://www.linkana.com/en/) | high | now | Modules 1-3 — Suppliers & Risk family | Closest current benchmark for the NOW-tagged Suppliers & Risk product. |
| LNK-ONB-01 | Homologation | Supplier qualification and onboarding workflow | [linkana.com/en/](https://www.linkana.com/en/) | high | now | Module 3 `Onboarding` | Strong benchmark for internal homologation flow and later supplier portal depth. |
| LNK-PROF-01 | Supplier records | Universal supplier profiles / supplier data centralization | [linkana.com/en/](https://www.linkana.com/en/) | medium | now | Module 2 `Supplier` | Relevant to centralized supplier record, status, and review history. |
| LNK-COMP-01 | Compliance monitoring | Compliance checks and ongoing supplier monitoring | [linkana.com/en/](https://www.linkana.com/en/) | high | now | Modules 1-3 | Strong current-scope benchmark; Wonow should localize with its own data and rules engine. |
| LNK-LGPD-01 | Supplier data governance | Supplier and LGPD-related governance content for vendor flows | [linkana.com/en/blog/lgpd-fornecedores](https://www.linkana.com/en/blog/lgpd-fornecedores) | medium | planned | Modules 1-3 + Platform | Useful reference for supplier-data handling and document flows; not product-depth parity evidence. |

## Zip Feature Map

| feature_key | category | what_it_does | evidence | evidence_confidence | wonow_status | wonow_module | notes |
|---|---|---|---|---|---|---|---|
| ZIP-INTAKE-01 | Intake / orchestration | Intake-to-pay front door for purchase requests, upstream capture, approvals, sourcing, PO, AP flow | [ziphq.com/solutions/intake-to-pay](https://ziphq.com/solutions/intake-to-pay) | high | planned | Module 5 `Procurement` — Intake-to-Procure family | LATER tag; shifts from LATER to NOW/NEXT on validated customer pull, not on supplier-first slice completion alone. |
| ZIP-PROC-01 | Intake / orchestration | Early spend visibility through intuitive intake and AI-assisted approvals | [ziphq.com/solutions/procurement](https://ziphq.com/solutions/procurement) | high | planned | Module 5 `Procurement` — Intake-to-Procure family | LATER tag; reuses the Intake-to-Procure product family benchmark. |
| ZIP-SRC-01 | Sourcing | RFx management, supplier response comparison, weighted scoring, audit trail | [ziphq.com/products/sourcing](https://ziphq.com/products/sourcing) | high | planned | Module 6 `Sourcing` | Direct parity target for V2 sourcing. |
| ZIP-SUP-01 | Supplier onboarding | AI-powered supplier portal, automated risk checks, centralized supplier records, ERP supplier creation | [ziphq.com/products/supplier-onboarding](https://ziphq.com/products/supplier-onboarding) | high | planned | Module 3 `Onboarding` | Strong portal-depth benchmark, but broader than the current internal homologation-first scope. |
| ZIP-RISK-01 | Supplier risk | Vendor due diligence, centralized risk repository, automated third-party risk workflows | [ziphq.com/blog/introducing-risk-orchestration](https://ziphq.com/blog/introducing-risk-orchestration) | high | now | Modules 1-3 | Current-scope benchmark for risk workflow patterns; Wonow differentiates with Brazil-native compliance and fiscal rules. |
| ZIP-PTP-01 | AP / finance ops | AI-enabled PO and invoice automation under procure-to-pay | [ziphq.com](https://ziphq.com/) | high | planned | Module 8 `AccountsPayable` | Good benchmark for downstream AP expansion, not MVP. |
| ZIP-GPAY-01 | Global payments | Orchestrated global payouts with tracking, bank verification, AI risk checks, ERP reconciliation | [ziphq.com/products/global-payments](https://ziphq.com/products/global-payments) | high | not_target | Module 8 `AccountsPayable` | Brazil-first Wonow should not target global payments in seed stage. |
| ZIP-CARD-01 | Vendor cards | Virtual cards embedded in approval workflows, limits, ERP sync, rebates | [ziphq.com/products/vendor-cards](https://ziphq.com/products/vendor-cards) | high | not_target | Out of scope | Explicitly out of scope for Wonow because Brazil payment rails differ. |
| ZIP-AI-01 | AI platform | Procurement AI platform spanning intake, P2P, sourcing, payments, cards | [ziphq.com](https://ziphq.com/) | high | planned | Module 10 `Intelligence` | Useful benchmark for cross-module AI packaging. |
| ZIP-AI-02 | AI agents | Purpose-built agents for validation, renewals, risk, and procurement operations | [ziphq.com/ai](https://ziphq.com/ai) | high | planned | Module 10 `Intelligence` | Wonow should reuse the pattern, but anchored in Brazilian datasets and rules. |
| ZIP-APP-01 | Integration platform | Low-code custom integrations, triggers/actions, logs, bidirectional sync | [ziphq.com/products/app-studio](https://ziphq.com/products/app-studio) | high | gap | Module 9 `Integration` | Not a near-term parity goal, but relevant as long-term connector framework reference. |
| ZIP-OBS-01 | Audit / visibility | Track approvals, payments, routing, exceptions, and audit history across workflows | [ziphq.com/products/global-payments](https://ziphq.com/products/global-payments) | high | planned | Platform + Modules 1/5/8 | Reinforces Wonow audit trail and workflow transparency principles. |

## Pivot Feature Map

| feature_key | category | what_it_does | evidence | evidence_confidence | wonow_status | wonow_module | notes |
|---|---|---|---|---|---|---|---|
| PIV-INTAKE-01 | Intake / orchestration | Intake-to-procure flow for requests from anywhere, centralized communication, high adoption | [pivotapp.ai/product/intake-to-procure](https://www.pivotapp.ai/product/intake-to-procure) | high | planned | Module 5 `Procurement` — Intake-to-Procure family | LATER tag; direct benchmark for the Intake-to-Procure product once NOW-tagged. |
| PIV-APPROVAL-01 | Approval workflow | Configurable approvals with delegation, mobile usage, Slack/Teams visibility, stack integrations | [pivotapp.ai/product/approval-workflows](https://www.pivotapp.ai/product/approval-workflows) | high | planned | Module 5 `Procurement` | Later buyer-side workflow reference, not current build scope. |
| PIV-VENDOR-01 | Vendor portal | Self-service onboarding, vendor repository, invoice upload, contract hub | [pivotapp.ai/product/vendor-portal](https://www.pivotapp.ai/product/vendor-portal) | high | planned | Module 3 `Onboarding` | Strong benchmark for later supplier-facing depth; current scope is more internal-first. |
| PIV-RISK-01 | Vendor risk | Custom risk scoring with third-party database integrations and onboarding workflows | [pivotapp.ai/product/vendor-risk-assessment](https://www.pivotapp.ai/product/vendor-risk-assessment) | high | now | Modules 1-3 | Current-scope benchmark for supplier record + risk patterns. Wonow localizes with Brazil-native signals. |
| PIV-RFX-01 | Sourcing | RFX workflows, centralized sourcing docs, vendor risk-aware selection | [pivotapp.ai/product/rfx-management](https://www.pivotapp.ai/product/rfx-management) | high | planned | Module 6 `Sourcing` | Direct sourcing reference. |
| PIV-CONTRACT-01 | Contract repository | OCR/AI extraction, approval workflows, versioning, e-signature integrations | [pivotapp.ai/product/contract-repository](https://www.pivotapp.ai/product/contract-repository) | high | planned | Module 7 `Contract` | Strong contract management benchmark. |
| PIV-RENEW-01 | Renewals | Renewal visibility, alerts, centralized renewal control | [pivotapp.ai/product/renewal-management](https://www.pivotapp.ai/product/renewal-management) | high | planned | Module 7 `Contract` | Useful for contract lifecycle and recurring spend controls. |
| PIV-BUDGET-01 | Budgets | Real-time budgets, over-budget workflows, stack integration | [pivotapp.ai/product/real-time-budgets](https://www.pivotapp.ai/product/real-time-budgets) | high | planned | Module 5 `Procurement` + Module 4 `Spend` | Useful parity target for budget controls once intake exists. |
| PIV-ANALYTICS-01 | Analytics | AI-powered natural-language spend insights and automated reporting | [pivotapp.ai/product/ai-powered-analytics](https://www.pivotapp.ai/product/ai-powered-analytics) | high | planned | Module 4 `Spend` + Module 10 `Intelligence` | Strong reference for spend insights packaging. |
| PIV-PERF-01 | Procurement performance | Procurement value tracking, savings reporting, onboarding tied to performance | [pivotapp.ai/product/procurement-performance](https://www.pivotapp.ai/product/procurement-performance) | high | planned | Module 4 `Spend` | Useful for CFO-facing ROI layer. |
| PIV-AP-01 | AP automation | OCR-driven invoice processing, validation, compliance controls, audit-readiness | [pivotapp.ai/product/ap-automation](https://www.pivotapp.ai/product/ap-automation) | high | planned | Module 8 `AccountsPayable` | Downstream parity target. |
| PIV-3WM-01 | AP automation | 3-way match across invoices, receipts, and POs, discrepancy workflows, anomaly alerts | [pivotapp.ai/product/3-way-match](https://www.pivotapp.ai/product/3-way-match) | high | planned | Module 8 `AccountsPayable` | Strong benchmark for NF-e/PO/receipt matching in Brazil-native form. |
| PIV-CARD-01 | Payments | Virtual cards inside request approval flow with controls and automatic matching | [pivotapp.ai/product/virtual-cards](https://www.pivotapp.ai/product/virtual-cards) | high | not_target | Out of scope | Not a seed-stage Wonow target. |
| PIV-BANK-01 | Payments | Direct bank payments with scheduling and ERP sync | [pivotapp.ai/product/pay-with-your-bank](https://www.pivotapp.ai/product/pay-with-your-bank) | high | planned | Module 8 `AccountsPayable` | Conceptually relevant to Brazil rails, but implementation must be PIX/Boleto/ERP-native. |
| PIV-AI-01 | AI platform | Native AI layer for intake, contract extraction, and analytics | [pivotapp.ai/product/pivot-ai](https://www.pivotapp.ai/product/pivot-ai) | high | planned | Module 10 `Intelligence` | Good packaging reference for Wonow AI layer. |
| PIV-SUITE-01 | Suite packaging | Full-suite S2P with modular add-ons and integrations ecosystem | [pivotapp.ai](https://www.pivotapp.ai/) | high | planned | Multi-module | Best current benchmark for modular packaging and suite storytelling. |
| PIV-BR-01 | Market presence signal | Official site chrome/product pages list `Sao Paulo, Brazil` among locations | [pivotapp.ai/product/rfx-management](https://www.pivotapp.ai/product/rfx-management) | high | n/a | n/a | Safe claim: site signals Brazil presence. Unsafe claim: local office depth, Brazil customer base, or meaningful localization without new evidence. |

---

## Wonow Reuse Guidance

### Copy aggressively

- Linkana supplier management and homologation patterns
- Supplier onboarding workflow design
- Vendor profile structure and risk visibility
- Modular suite packaging
- Later: intake/orchestration UX patterns
- Later: configurable approval logic

### Localize deeply

- Compliance data model
- Supplier homologation checklist structure
- Supplier fiscal health logic
- NF-e, SEFAZ, IBS/CBS, ICMS/ISS/PIS/COFINS realities
- PIX/Boleto/TED payment handoff
- TOTVS/SAP B1 ecosystem constraints
- CEIS/CNEP/Receita/TST/SERPRO evidence chains

### Do not chase for seed stage parity

- Global payments
- Vendor cards / virtual cards as core wedge
- International supplier network assumptions
- Multi-country compliance
- Enterprise-wide low-code integration studio
- Full buyer-side orchestration before the NOW-tagged Suppliers & Risk slice is proven

## Sync Checklist

When updating benchmark content anywhere else:

1. Update this file first.
2. Update any reused claim in `.planning/PROJECT.md` only if thesis or positioning changes.
3. Mark derived docs in `docs/` with `derived_from`, `last_synced_at`, and `staleness_status`.
4. Re-run repo search for `Pivot`, `Zip`, `Sao Paulo`, `office`, `clients`, `Cial brasileira`, and `footer-only`.
