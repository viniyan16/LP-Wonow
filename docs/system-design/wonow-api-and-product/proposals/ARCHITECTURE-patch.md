---
owner: cpto
status: proposal (not applied)
date: 2026-04-20
target_file: .planning/research/ARCHITECTURE.md
intent: enrich canonical architecture doc for post-C3 scope and enterprise-tier tenant sizing
---

# Proposal — `.planning/research/ARCHITECTURE.md` patch

**Proposal only.** No file under `.planning/` is modified by the system-design pass that produced this document. Merge is user-owned per `AGENTS.md` Hard Rule #2 and the lightweight rescope path (`docs/engineering/gsd-lightweight-rescope.md`). This patch is additive — it does not rewrite sections 1–11 of the target file.

## Why this patch

Two problem classes identified in `CANONICAL-ASSESSMENT.md`:

1. **Scope drift post-Key Decision C3 (2026-04-20).** `ARCHITECTURE.md` Executive Summary and Scope Addendum §11 still encode the 2026-04-17 promotion (INTK-01/02/03/04/06 + AP-01/02 as NOW). Key Decision C3 reverted these to LATER. Canon reference for the revert: `PROJECT.md` line 450, `REQUIREMENTS.md` line 38, `ROADMAP.md` line 5.
2. **No enterprise-tier tenant sizing.** §9 Scalability Considerations presents aggregate bands (15K / 100K / 500K suppliers across the platform) but no per-tenant model. Post-C3 GTM targets a single enterprise design partner (Schulz, 20k–30k suppliers) via the Supplier-First Wedge.

## Patch contents

### Patch 1 — Executive Summary realignment (sections 1–2 of the file header)

**Current (ARCHITECTURE.md lines 9–13):**

> B2B procurement platforms still follow a layered architecture … The **NOW-tagged slice (Milestone v2.0, promoted 2026-04-17)** is the supplier-first wedge extended downstream to close the minimal S2P loop: Suppliers & Risk product (MODULE 1, 2, 3) + Contract Lifecycle Management slim slice (MODULE 7-slim) + Intake-to-Procure partial slice (MODULE 5 — INTK-01/02/03/04/06) + Procure-to-Pay partial slice (MODULE 8 — AP-01/02) + Platform foundations.

**Proposed replacement:**

> B2B procurement platforms still follow a layered architecture in the software-systems sense (service tiers, data flows, bounded contexts), but Wonow's product catalog is flat (5 Products + 3 Add-Ons + Platform) and the implementation target is governed by priority tags. The **NOW-tagged slice (Milestone v2.0 — Supplier-First Wedge MVP, rescoped 2026-04-20 per Key Decision C3)** is the Suppliers & Risk product (MODULE 1, 2, 3) + Contract Lifecycle Management slim slice (MODULE 7-slim) + Platform foundations. Intake-to-Procure (MODULE 5) and Procure-to-Pay (MODULE 8) were reverted NOW → LATER on 2026-04-20 after first-party customer evidence (`.planning/research/MEETING_SCHULZ_2026-04-20.md`); INTK-01/02/03/04/06 and AP-01/02 are first-return candidates on validated 2nd/3rd customer pull.
>
> **Key validation:** the compliance engine remains the architectural core for the supplier-first wedge. It attaches to supplier qualification (MOD 1 ↔ MOD 2), internal homologation review (MOD 1 ↔ MOD 3), and contract-expiry status surfacing (MOD 7-slim) inside a single bounded context family. The buyer-side intake/approval gate (INTK-04 embed) is documented here for future reference but is **not** part of Milestone v2.0. Source-to-Pay (MODULE 6), full MODULE 7, remaining INTK-05 and AP-03/04/05, and the three Add-Ons remain committed in the catalog with LATER tag.
>
> **Scope update (2026-04-20):** this Executive Summary and Section 11 below were realigned after Key Decision C3 reverted the 2026-04-17 INTK/AP promotion. If this file and canonical planning (`.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`) disagree, canonical wins. Cross-reference: `REQUIREMENTS.md` lines 38–44.

### Patch 2 — Scope Addendum §11 coverage-delta table realignment

**Current (ARCHITECTURE.md lines 1457–1461):**

> | Current build requirements | 43 | 53 |
> | Total requirements | 80 | 90 |

**Proposed replacement:**

> | Attribute | Pre-2026-04-17 (v1.0) | Mid-2026-04-17 (post-promotion, superseded) | Post-2026-04-20 (C3, current) |
> |-----------|-----------------------|----------------------------------------------|-------------------------------|
> | Current build reqs (all NOW) | 43 | 60 | **53** |
> | Milestone v2.0 MVP v0 module reqs | n/a | 27 | **20** |
> | Total reqs (NOW + LATER) | 80 | 90 | **90** (unchanged — tags moved only) |
> | Milestone name | Go-Live Foundation | Supplier-First S2P MVP | **Supplier-First Wedge MVP** |
> | Phases in v2.0 | n/a | 5 | **4** |
>
> Canonical rows: `PROJECT.md > Key Decisions` rows C3 + C4; `REQUIREMENTS.md > Coverage`; `ROADMAP.md > Milestone v2.0 > Coverage`.

### Patch 3 — New Section 12: Enterprise-Tier Tenant Sizing (additive)

Proposed to be appended after §11 closure, before `Sources` footer. Full text:

---

## 12. Enterprise-Tier Tenant Sizing (2026-04-20 — post-C3 GTM target)

The 2026-04-20 GTM target for Milestone v2.0 is a single enterprise design partner (Schulz-class: B3-listed mid-to-upper mid-market, `~R$2.5B` revenue, `20k–30k` active suppliers in the centralized procurement system — `PROJECT.md > First prospect`). This is above the canonical ICP ceiling (500–2,000 employees, 200–2,000 suppliers per tenant) and is governed by the 2026-04-12 enterprise-pull rule: **enterprise-only features enter the roadmap only via mid-market customer-pull**, not via this partner's requests. Sizing below is the load envelope the supplier-first wedge must absorb **without** expanding the product surface.

Conservative mental model, one enterprise tenant (`account_id = E`) managing `25k` suppliers mid-band:

| Module surface | Conservative volume at 25k suppliers (one tenant) | Source |
|----------------|--------------------------------------------------|--------|
| MOD 2 supplier rows | `25,000` | scenario input |
| MOD 2 supplier documents (homologation) | `~5–10/supplier` → `125k–250k` | `REQUIREMENTS.md` ONBD-02 |
| MOD 1 scheduled scans per day (risk-tier cadence 3/7/14/30 days mixed) | `~1,700/day` sustained after initial scan | `ARCHITECTURE.md` §2.3 cadence × risk distribution — [UNVERIFIED: ratio of LOW/MED/HIGH/CRIT at steady state] |
| MOD 1 external provider calls per day (after cache at 60–70% hit rate at steady state) | `~2,500–4,000/day` [UNVERIFIED: hit rate] | derived |
| MOD 1 HITL queue arrivals per day (10–15% of scans) | `~170–260/day` [UNVERIFIED: rate] | `REQUIREMENTS.md` COMP-WF-06 + assumption |
| MOD 1 HITL queue steady-state depth at 48h SLA | `~340–520` | arrival × SLA |
| MOD 1 audit_log rows per day (decision + findings + state transitions) | `~15k–25k/day` per tenant | derived from scan volume |
| MOD 7-slim contracts | `~7,000–10,000` (subset of suppliers under active contract) | [UNVERIFIED: contracted-supplier ratio] |
| CSV import (initial / periodic delta) | `25k` on onboarding; `500–2,000/week` delta [UNVERIFIED] | `REQUIREMENTS.md` SUPP-02 |

**Capacity implications vs. current canon:**

- **ADR 0001 migration trigger (HITL > 100 concurrent) fires on day one of the first enterprise tenant.** The Supabase-backed state machine (`compliance_review_queue`) is the correct V1 primitive but will sustain 300–500 open rows. Inngest migration (or a pre-migration pagination / reviewer-pool pattern) is no longer hypothetical — it is on the critical path for the enterprise design partner.
- **14-min Fluid Compute ceiling:** an initial 25k-supplier scan with 4–5 providers × 12s worst-case per scan would take ~36h serial. Fan-out via Vercel Queues into chunks of ≤200 suppliers per invocation is mandatory, with idempotency keys per supplier and a batch-level progress table. This is codified in `background-jobs-patterns.md` but has not been sized for a 25k-row initial scan.
- **Portal da Transparência rate cap (90 rpm day / 300 rpm night — `DATA_PROVIDERS.md`):** 25k CEIS + 25k CNEP = 50k calls on initial scan → ~5.5h at 300 rpm overnight. Chunked overnight scheduling is workable but places the initial-scan window inside a single BRT night. Portal downtime during that window blocks the whole onboarding flow; canonical fallback is the existing CEIS/CNEP scraper (`REQUIREMENTS.md` COMP-DATA-02) but the scraper has its own rate-limit exposure to IP-ban at that volume.
- **Audit-log growth:** `~20k/day × 365 × 7 = ~51M rows over retention` for a single enterprise tenant. Monthly RANGE partitioning (`ARCHITECTURE.md` §4 Pattern 4) is mandatory; a cold-storage archival tier (e.g., nightly export to Supabase Storage parquet + DELETE on partitions older than a configurable window while preserving LGPD 7-year via external-but-addressable store) may be required before year 3. [UNVERIFIED: Supabase Pro row-count / IO envelope at 51M row audit partitions.]
- **Supplier list query at 25k rows:** keyset pagination (`(account_id, risk_score desc, id)` index) is mandatory. Offset pagination at page 500+ will regress under RLS JOINs.
- **Homologation document storage:** `~200k docs × ~1 MB avg = ~200 GB per tenant`. [UNVERIFIED: average document size; Brazilian certidões range widely.] Supabase Storage pricing is linear; budget implication stated in the enterprise cost envelope below.

**Enterprise tenant cost envelope (per month, proposed):**

| Line | Estimate | Source / caveat |
|------|----------|-----------------|
| Supabase Pro base | `$25` | STACK.md |
| Supabase Pro overage (compute + storage + IO at 25k-supplier tenant) | `$60–200` | [UNVERIFIED — depends on actual read/write profile] |
| Vercel Pro base | `$20` | STACK.md |
| Vercel Pro Fluid Compute Active CPU + invocations for this tenant | `$40–150` | [UNVERIFIED — scan chunking, cron cadence] |
| Upstash Redis (cache + rate-limit + idempotency) | `$10–30` | STACK.md |
| Data providers — SERPRO CNPJ at `~25k/month` | `R$1,250–R$3,750` (`~$250–$750`) | [UNVERIFIED — SERPRO per-query cost is not published; `DATA_PROVIDERS.md` references historical R$0.05–0.15/query unconfirmed] |
| Data providers — Portal da Transparência (CEIS/CNEP) | `R$0` | Decreto 8.777/2016 free |
| Data providers — CNJ DataJud | `R$0` | free public |
| Data providers — OFAC | `R$0` | free file sync |
| Resend (alerts) | `$20` | STACK.md |
| PostHog (product + errors) | `$0–50` | STACK.md |
| Supabase Storage (homologation docs, contracts) | `$5–15` | `200 GB × $0.021/GB/mo` projection |
| **Tenant-attributable total (provisional)** | **`~$450 – $1,300/mo`** | Per-enterprise-tenant; driven by provider spend |

**Cost envelope is flagged [UNVERIFIED] end-to-end.** Every line item beyond published rate cards is an estimate; `DATA_PROVIDERS.md` explicitly says SERPRO cost-per-query requires a sales quote before it can be treated as canon.

**Proposed SLOs at enterprise scale (labeled "proposed" until user confirms):**

| Surface | p50 | p95 | Notes |
|---------|-----|-----|-------|
| Supplier list page (25 rows, with filter) | 200 ms | 500 ms | server-component render, keyset paginated |
| Supplier detail page | 300 ms | 800 ms | includes findings + timeline aggregation |
| CSV import of 25k rows (end-to-end) | 60 s | 120 s | chunked INSERT, dedupe on CNPJ |
| Single scheduled scan per supplier (e2e, cache cold) | 8 s | 15 s | 4 providers parallel, worst-case one provider timeout |
| Batch scan 25k suppliers (completion window) | 4 h | 6 h | overnight BRT window |
| HITL auto-escalation after 48h threshold | 30 s | 60 s | cron lag |
| Alert email delivery | 1 min | 5 min | Resend best-effort + Vercel Queue handoff |
| Contract expiry cron completion at 10k contracts | 30 s | 90 s | daily job |
| Availability (error budget) | — | 99.5%/mo | proposed |
| RPO / RTO | — | 1h / 4h | Supabase PITR + re-deploy |

**Assumptions this section does not resolve (log as open questions, `ROADMAP.md > Open questions`):**

- Actual QPS distribution for UI reads on a 25k-supplier tenant (active users, time-of-day curve).
- Homologation document count and size distribution per supplier per vertical.
- Steady-state LOW/MED/HIGH/CRIT risk-tier ratio driving re-check cadence.
- SERPRO contracted R$/query at enterprise volume.
- Concurrent HITL reviewers per tenant (Jurídico + Controladoria at Schulz is 2–4 people based on context, but the reviewer-pool sizing is a product decision).

---

## Patch 4 — footer realignment

**Current (ARCHITECTURE.md lines 1479–1480):**

> *Addendum authored 2026-04-12 following /plan-ceo-review + /plan-eng-review. Supersedes deploy topology choices in Sections 1, 7, and 10 for the current build; later-phase sections remain valid.*

**Proposed replacement (append):**

> *Section 12 authored 2026-04-20 following Key Decision C3 (v2.0 Supplier-First Wedge rescope) and the enterprise-tier tenant sizing pass under `docs/system-design/wonow-api-and-product/`. Executive Summary + §11 coverage table realigned same day; Sections 1–11 algorithmic content unchanged. Evidence: `.planning/research/MEETING_SCHULZ_2026-04-20.md` (note: evidence artifact is cited across canon but has not yet been committed to disk as of this patch; reconciling that is part of merging this patch).*

---

## How to apply

1. Review `CANONICAL-ASSESSMENT.md` evidence table end-to-end.
2. Apply Patch 1 (Executive Summary).
3. Apply Patch 2 (§11 coverage-delta realignment).
4. Apply Patch 3 (new §12) before the footer.
5. Apply Patch 4 (footer realignment).
6. Commit with `[WON-XXX] - docs(planning): align ARCHITECTURE.md with C3 + add enterprise-tier sizing §12` following root `AGENTS.md > Commit & Branch Standards` + `docs/engineering/commit-conventions.md`.
7. **Reconcile `.planning/research/MEETING_SCHULZ_2026-04-20.md` gap separately** — the file is cited 5+ times as canon evidence but is not on disk. Either (a) commit the missing evidence artifact, or (b) add a `DIVERGENCIA-REFERENCIA` note in `PROJECT.md > Key Decisions` C3 row until the artifact lands. Option (a) is preferred per `gsd-lightweight-rescope.md > Audit posture`.

## What this patch does NOT touch

- Sections 1–10 of `.planning/research/ARCHITECTURE.md` (algorithmic content — still accurate).
- Section 11 sub-addenda 11.1–11.11 (Vercel-native stack design — still accurate).
- `SUMMARY.md`, `PITFALLS.md`, `FEATURES.md` — residual `INTK-/AP-0` references in those files are logged in `CANONICAL-ASSESSMENT.md > Residual search` but are out of scope for this architecture-file patch. A separate planning-maintenance commit should clean those up alongside the next canonical sync.
