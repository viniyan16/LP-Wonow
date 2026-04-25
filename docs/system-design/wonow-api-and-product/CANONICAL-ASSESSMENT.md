---
owner: cpto
status: draft
date: 2026-04-20
scope: scalability design for Milestone v2.0 Supplier-First Wedge at enterprise tenant scale (20k–30k suppliers)
canonical_anchor: .planning/research/ARCHITECTURE.md
---

# Canonical Assessment — `.planning/research/ARCHITECTURE.md` vs. Supplier-First Wedge MVP at Enterprise Scale

## Branch decision

**Branch 2 — NEEDS ENRICHMENT.** Confidence: **HIGH**.

`.planning/research/ARCHITECTURE.md` captures the right architectural bones (named patterns, state machines, data flow, TOTVS notes, Vercel-native V1 addendum §11). It is **not sufficient** for the enterprise-scale Supplier-First Wedge scope defined in the user scenario, and it carries residual scope language from the 2026-04-17 INTK/AP promotion that Key Decision C3 (2026-04-20) reverted. A patch proposal is produced under `proposals/ARCHITECTURE-patch.md`; **no `.planning/` file is modified** by this system-design pass per `AGENTS.md` Hard Rule #2 and the lightweight rescope path documented in `docs/engineering/gsd-lightweight-rescope.md`.

The remaining five artifacts in this pass (`ARCHITECTURE.md`, `PRD.md`, `DOMAIN-RULES.md`, `ENGINEERING-TOOLS.md`, `DESIGN-TOOLS.md`) live under `docs/system-design/wonow-api-and-product/` and treat canonical ARCHITECTURE.md as upstream context — they extend, never supersede.

## Evidence table: scenario requirement → canonical coverage → gap

| Scenario requirement | Where canonical ARCHITECTURE.md covers it | Gap for enterprise 20k–30k/tenant | Severity |
|---------------------|-------------------------------------------|-----------------------------------|----------|
| Supplier-First Wedge scope (MOD 1/2/3 + MOD 7-slim + Platform, post-C3) | §Executive Summary + §1 + §10 | Executive Summary + Scope Addendum §11 still frame NOW scope as "supplier-first wedge extended downstream" including `INTK-01/02/03/04/06` (`ARCHITECTURE.md` lines 11, 13, 1457) — reverted by Key Decision C3 on 2026-04-20 (`PROJECT.md` line 450; `REQUIREMENTS.md` line 38). Residual hits: 3 `INTK-/AP-0` references in ARCHITECTURE.md (grep confirmed). | HIGH |
| Evidence artifact backing Key Decision C3 | Cited across canon as `.planning/research/MEETING_SCHULZ_2026-04-20.md` | File **does not exist on disk** (`Glob .planning/research/MEETING*` returned no match). `PROJECT.md` line 450, `REQUIREMENTS.md` line 149, `ROADMAP.md` line 94, `AGENTS.md` > Current Product Priority, `docs/engineering/gsd-lightweight-rescope.md` line 151 all cite it as if committed. Per `AGENTS.md` Hard Rule #10, this is a literal-reference divergence. | HIGH |
| Enterprise tenant load model (20k–30k suppliers in a single `account_id`) | §9 Scalability Considerations (lines 962–980) presents only three aggregate bands: initial ~15K / growth ~100K / large 500K+ suppliers — no per-tenant sizing. ARCHITECTURE.md implicitly assumes mid-market tenants (~200–2,000 suppliers each per `PROJECT.md > ICP`). | Enterprise-tier per-tenant load is not modeled. Supplier QPS, scan cadence × rule × provider fan-out, HITL arrival rate, homologation document volume, audit-log write rate, and ZIP/bulk-action cost per tenant are all undefined. | HIGH |
| Provider-agnostic data layer (post-2026-04-17 BigDataCorp standby + `DATA_PROVIDERS.md` provisional selection SERPRO + Portal da Transparência + DataJud) | §1 High-Level Component Map + §2.4 Cache-Aside | §2.4 TTL table and §11.5 Error Registry still encode BigDataCorp as the primary provider. Portal da Transparência published rate caps (90 rpm day / 300 rpm night, `DATA_PROVIDERS.md` lines 159–173) are not in ARCHITECTURE.md. SERPRO cost-per-query remains unverified. | MEDIUM |
| HITL concurrency threshold at enterprise scale | §11 addendum, ADR 0001 | ADR 0001 migration trigger is >100 concurrent HITL. An enterprise tenant with 20k–30k suppliers scanning on risk-tier cadence and a 10–15% review rate will routinely sustain 200–600 HITL queue depth — the migration trigger fires on day one, but ARCHITECTURE.md does not state this. | HIGH |
| 14-min Fluid Compute ceiling under enterprise batch | §11.0 (rationale mentions trigger) | An initial 30k-supplier scan × 4–5 sources exceeds the 14-min ceiling by orders of magnitude. Chunking strategy (Queue-based fan-out, idempotency, resume) is discussed in principle (`background-jobs-patterns.md`) but not sized for enterprise load. | HIGH |
| RLS plan regression on 30k-row supplier / audit tables | §11 + `rls-security-patterns.md` | RLS correctness is documented; plan-optimizer behavior at scale (supplier list queries joining findings with `has_role_on_account` in the policy, or keyset pagination vs. offset) is not covered. Known Supabase pattern risk, not flagged. | MEDIUM |
| Audit log growth (7-year retention, 20k writes/day/tenant projected) | §4 Pattern 4 (monthly partition) | Partition mechanics documented; storage growth envelope (e.g., ~51M rows/tenant over 7 years at projected write rate) not stated, archival/cold-storage path not sized. | MEDIUM |
| Homologation document storage lifecycle at 20k–30k suppliers × 5–10 docs each | `REQUIREMENTS.md` ONBD-02, `rls-security-patterns.md` retention class `document` (7y post-archive), `ARCHITECTURE.md` §10 | No volume envelope, no upload/download p95 target, no expiry cron cost at ~225k documents/tenant, no Supabase Storage cost projection. | MEDIUM |
| CSV import at 30k rows | `REQUIREMENTS.md` SUPP-02 | ARCHITECTURE.md mentions CSV flow in data-flow section but does not size a 30k-row import (dedupe on CNPJ, chunked INSERT vs. COPY, progress feedback, partial failure handling). | MEDIUM |
| Module-by-module bottleneck inventory | §11.9 build order + §9 aggregate bands | No per-module bottleneck ranking by blast radius × probability. No SLO targets (proposed) per surface. Cost attribution per tenant not defined. | HIGH |
| Tenancy primitive canon (`account_id`, not `organization_id`) | §11 uses `account_id` in DDL; §1–§10 mostly use `orgId` informally | §3.3 approval-chain config (`orgId` in TS interface, line 552) and §2.1 (`orgId` variable) carry legacy `organization_id`/`orgId` naming. `rls-security-patterns.md` canon says always `account_id`. Not a design error, but makes enterprise sizing discussions mix naming. | LOW |

## Residual search (post-rescope, per `AGENTS.md` Hard Rule #12)

Grep counts for `INTK-` and `AP-0` in research files:

| File | Hits | Treatment |
|------|------|-----------|
| `.planning/research/ARCHITECTURE.md` | 3 | Residual from 2026-04-17 promotion, stale post-C3. Patch addresses in `proposals/ARCHITECTURE-patch.md`. |
| `.planning/research/SUMMARY.md` | 9 | Same residual class. Out of scope for this pass (single-architecture-file patch); logged here so future canon pass can close. |
| `.planning/research/PITFALLS.md` | 2 | Same residual class. Logged for future canon pass. |

Residual cleanup for SUMMARY.md and PITFALLS.md is **not** bundled into the architecture patch because the lightweight rescope path canonically requires a three-file diff (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`); cleanups to research files are orthogonal and should ride with the next planning-maintenance commit — **owner decision**, not imposed by this design pass.

## Branch 2 patch proposal

See `proposals/ARCHITECTURE-patch.md` for the proposed additions to `.planning/research/ARCHITECTURE.md`. The patch is additive (new section 12 + footer realignment) and does not rewrite existing sections 1–11. It **is a proposal only** — merge is user-owned.

## Risk if Branch 2 patch is not applied

- Future readers following the current `ARCHITECTURE.md` Executive Summary will size v2.0 around INTK/AP partial scope and overbuild.
- Enterprise tenant load (20k–30k suppliers) will continue to be invisible in canon, so phase plans for MOD 1/2/3 will be written against mid-market assumptions and break when the first enterprise design partner onboards.
- `MEETING_SCHULZ_2026-04-20.md` stays missing, weakening the audit trail for Key Decision C3 (per `gsd-lightweight-rescope.md > Audit posture`, the evidence artifact is one of four required paper-trail pieces).

## Consumed inputs

Read during this investigation pass (all paths relative to repo root):

- `.planning/AGENTS.md`, `.planning/CLAUDE.md`
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`
- `.planning/research/ARCHITECTURE.md` (full, via chunked reads)
- `.planning/research/SUMMARY.md`, `.planning/research/STACK.md`, `.planning/research/PITFALLS.md`, `.planning/research/BENCHMARK_PARITY.md`
- `.planning/research/DATA_PROVIDERS.md`
- `docs/engineering/architecture-patterns.md`
- `docs/engineering/data-provider-patterns.md`
- `docs/engineering/rls-security-patterns.md`
- `docs/engineering/background-jobs-patterns.md`
- `docs/engineering/logging-observability.md`
- `docs/engineering/gsd-lightweight-rescope.md`
- `docs/standards/system-design-template.md`
- `docs/adr/0001-vercel-native-background-infra.md`
- `AGENTS.md`, `CLAUDE.md` (root)
- `apps/web/AGENTS.md`, `apps/web/supabase/AGENTS.md`
- `packages/supabase/AGENTS.md`, `packages/next/AGENTS.md`
- Glob: `apps/web/supabase/migrations/*.sql` (Makerkit baseline only — 12 migrations, zero supplier/compliance/homologation/contract/audit_log tables exist yet)
- Glob: `packages/providers/**/*` (empty — provider-agnostic DataProvider canon has no implementation yet)
- Glob: `apps/web/app/api/**/*` (5 routes: billing webhook, db webhook, healthcheck, version, test-error — zero compliance/cron routes exist yet)
- Glob: `.planning/research/MEETING*` (no match — `MEETING_SCHULZ_2026-04-20.md` cited in canon does not exist on disk)

## Confidence

**HIGH** on the Branch 2 call. Every gap is cited with a file path and line reference or a grep count. The single LOW-severity finding (`orgId` naming in §2–§3) is cosmetic; the HIGH-severity findings are load-model, literal-reference, and enterprise-scale bottleneck gaps that materially affect design direction.
