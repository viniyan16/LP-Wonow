# Roadmap: Wonow

This roadmap covers all defined milestones. Canonical truth for scope and phase-by-phase plan.

**Currently active:** Milestone v2.0 Supplier-First Wedge MVP (planning — awaiting `/gsd-discuss-phase` for Phase 6). Rescoped 2026-04-20 per Key Decision C3.
**Teaser (not yet scoped):** Milestone v2.1 Public API Layer.

## Milestones

- ✅ **v1.0 Go-Live Foundation** — Phases 1-3 + 4 + 5.1 (shipped 2026-04-17; Phase 5 LEGAL + branding deferred). Archive: [`milestones/v1.0-ROADMAP.md`](./milestones/v1.0-ROADMAP.md). Shipped entry: [`MILESTONES.md`](./MILESTONES.md).
- 📋 **v2.0 Supplier-First Wedge MVP** — 4 phases planned (20 module reqs + GLUE-B/C). Rescoped 2026-04-20 from prior "Supplier-First S2P MVP" (5 phases / 27 reqs / GLUE-A/B/C) per Key Decision C3 — INTK/AP reverted NOW→LATER after first-party customer evidence.
- 📋 **v2.1 Public API Layer** — teaser, not yet scoped.

---

<details>
<summary>✅ <b>Milestone v1.0: Go-Live Foundation</b> — Phases 1-3 + 4 + 5.1 shipped 2026-04-17; Phase 5 LEGAL deferred (Decision C2). Full archive: <a href="./milestones/v1.0-ROADMAP.md"><code>milestones/v1.0-ROADMAP.md</code></a></summary>

**Status at close:** 29/34 active requirements shipped, 5/34 (LEGAL-01..05) deferred. 5 active phases complete. Phase 4 + 5.1 closure is user-attested (2026-04-17) with known evidence-paste gap recorded in `MILESTONES.md` and STATE.md.

**Phases (final):**
- [x] Phase 1: Supabase Production Schema — 5/5 plans — Complete 2026-04-14
- [x] Phase 2: Local Env Baseline + Vercel Project + Preview Pipeline — 6/6 plans — Complete 2026-04-14
- [x] Phase 3: Custom Domain + Canonical Host + Resend DNS — 1/1 plan — Complete 2026-04-14 (retroactive)
- [x] Phase 4: Auth URLs + Email Templates + Resend SMTP + DB Webhook + AUTH-08 — runbook-driven — Complete 2026-04-17 (user-attested)
- [x] Phase 5.1: Observability + Alerts (OBS-only) — runbook-driven — Complete 2026-04-17 (user-attested)
- [⏸] Phase 5: Legal + Branding — DEFERRED per Decision C2 (2026-04-14). Moves to a follow-up hardening milestone.

**Key divergences preserved:** HTTP 307 canonical redirect (vs ROADMAP 301/308), `kit` schema function-only in current Makerkit version, hand-crafted env baseline path, Management-API webhook install path, Option-A `change-email-address.html` patch, Makerkit `user.signedUp`/`user.signedIn` event names (vs ROADMAP `auth.signed_in`), PostHog instrumentation no-op register patch, `_test-error` → `test-error` rename.

For full phase details, success criteria, coverage map, traceability, and decision trail see the archive file linked above + `MILESTONES.md`.

</details>

---

# Milestone v2.0: Supplier-First Wedge MVP

**Defined:** 2026-04-17 (after /office-hours canon stress test + CPTO confirmation turn).
**Rescoped:** 2026-04-20 (Key Decision C3 — INTK/AP reverted NOW→LATER after first-party customer evidence). First exercise of Key Decision C4 (GSD lightweight rescope path).
**Status:** Planning. Execution starts only when (a) Milestone v1.0 Phases 4 + 5.1 verification (4 human actions — see `.planning/STATE.md > Pending user inputs`) closes and (b) `.planning/research/DATA_PROVIDERS.md` provider lock confirmed.
**Milestone goal:** Ship a single-customer pilot of the **supplier-first wedge** — CSV import → Compliance Rules Engine firing on 50+ real CNPJs → human-in-the-loop review → supplier homologation workspace → continuous monitoring → contract expiry alert. RegTech-first architecture (API-ready service layer) + provider-agnostic compliance data layer remain the foundation.

**Positioning anchor (unchanged from 2026-04-17):** Wonow = RegTech with API layer. Compliance-depth + Brazilian tax-depth + mid-market TCO is the differentiator. Architecture must stay API-ready (hexagonal service layer, typed schemas, domain events — `service-builder` skill discipline) so the Milestone v2.1 public API ships as a packaging decision, not a rewrite. **Public API is Milestone v2.1, not inside v2.0.** Intake/AP return to NOW on validated 2nd/3rd customer pull.

**Granularity:** `coarse`.
**Discuss mode:** `discuss` (each phase starts with `/gsd-discuss-phase` before `/gsd-plan-phase`).
**Tenancy:** multi-tenant RLS day 1 (canon baseline, PLAT-01 inherited from v1.0).
**Team capacity assumption:** ~1.75 engineering FTE (Luiz 1.0 full-time, Vinicius Yan 0.5 part-time platform/DevOps, Rhauane 0.25 as compliance-rules SME — non-engineering). 12-16 weeks target (reduced from 16-24 weeks pre-rescope — smaller surface).

**Coverage — 20 distinct module reqs drawn from the 53 NOW product req set (rescoped 2026-04-20, Key Decision C3):**
- 16 MOD 1: COMP-DATA-01/02/03/09/10/11 + COMP-RULE-01/02/03/04/05 + COMP-WF-01/02/03 + COMP-AUD-01 + COMP-ERR-01
- 2 MOD 2: SUPP-01 (supplier database), SUPP-02 (CSV import)
- 1 MOD 3: ONBD-01 (internal homologation workspace)
- 1 MOD 7-slim: CNTR-SLIM-01 (contract upload with manual field entry)
- **MVP v0 module req total = 20** (was 27 pre-rescope)
- Plus 2 cross-cutting integration workstreams (not new requirement IDs — GLUE-A deferred with INTK/AP):
  - **GLUE-B Cross-context event model** — domain events (SupplierRiskChanged, HomologationStateChanged, ContractExpiryApproaching) for loose coupling between Compliance, Supplier, Onboarding, Contract bounded contexts. Owner: Vinicius Yan.
  - **GLUE-C Audit trail cross-join** — shared `audit_log` with `event_type` + `context` columns consumed by COMP-AUD-01 + ONBD-01 + CNTR-SLIM-01. Owner: Vinicius Yan.
- **GLUE-A PR lifecycle state machine** — **deferred** with INTK/AP; returns with the first newly-NOW Intake req.
- Inherits Platform reqs PLAT-01 (multi-tenant RLS), PLAT-02 (Auth + RBAC), PLAT-04 (dashboard) from Milestone v1.0.

**Explicitly out of scope for MVP v0 (rescoped 2026-04-20):**
- **Intake-to-Procure (MODULE 5) — all reqs LATER** (reverted NOW→LATER on 2026-04-20 Key Decision C3). INTK-01/02/03/04/06 are first-return candidates on 2nd/3rd customer pull.
- **Procure-to-Pay (MODULE 8) — all reqs LATER** (AP-01/02 reverted NOW→LATER on 2026-04-20 Key Decision C3; AP-03/04/05 stay LATER). AP-01/02 are first-return candidates on 2nd/3rd customer pull.
- MODULE 6 Sourcing (RFQ) — stays LATER
- MODULE 4 Spend Insights — stays LATER
- MODULE 9 Integration Ecosystem — stays LATER (INTG-02 TOTVS supplier sync still flagged as potential NEXT after first paid customer signal)
- MODULE 10 AI Agents — stays LATER
- Self-serve trial (COMP-RPT-03), supplier self-service portal (ONBD-05), full CLM (MOD 7-full), Risk Report PDF (COMP-RPT-01/02) — stay LATER
- Other MOD 1 reqs (COMP-DATA-04..08/12, COMP-RULE-06, COMP-WF-04..06, COMP-AUD-02, COMP-RPT-01..03) — stay NOW but defer to later product milestones
- Other MOD 2 reqs (SUPP-03..08), MOD 3 reqs (ONBD-02..04), MOD 7-slim reqs (CNTR-SLIM-02/03) — stay NOW but defer to later product milestones

**Vertical ICP lock (evidence-driven):** The UI-product vertical is **not pre-locked**. Decision is made at end of Phase 7 (Compliance Rules Engine) based on Rhauane's top 3-5 warm-network contacts at that moment; the predominant vertical among those contacts becomes the initial UI-product lock. Platform/API layer (v2.1+) stays horizontal. See PROJECT.md > Key Decisions (2026-04-17 ICP dual framing row).

**Dependencies (hard blockers before Phase 6 opens):**
1. Milestone v1.0 Phase 4 verification PASS (cross-browser PKCE test + webhook 2xx + AUTH-08 lockdown applied). See STATE.md > Pending user inputs.
2. Milestone v1.0 Phase 5.1 verification PASS (test error surface + build-failure alert + webhook-failure PostHog insight).
3. `.planning/research/DATA_PROVIDERS.md` provider lock confirmed (Serpro / TCU / idwall / Jusbrasil / other) covering CNPJ + Receita + sanctions + processos; DataProvider Interface implementation unblocked.

**Rollback trigger:** If provider research finds no viable alternative with acceptable cost/SLA/coverage, MVP v2.0 re-scopes further to Approach D (skateboard + services bridge from /office-hours 2026-04-17 design doc): rules engine runs on best-available data + manual compliance override path by Rhauane. Canon revert logged explicitly in PROJECT.md > Key Decisions.

## Phases (draft — 4 phases, coarse; subject to `/gsd-discuss-phase` refinement — rescoped 2026-04-20)

Phase numbering continues from Milestone v1.0 per GSD convention (never restart at 01). v1.0 closed at Phase 5.1; v2.0 opens at Phase 6. Post-rescope 2026-04-20: 4 phases (6, 7, 8, 9) — down from 5 (former Phase 8 Intake + Phase 9 AP collapsed into Intake/AP LATER; former Phase 10 Schulz Pilot renumbered to Phase 9).

- [ ] **Phase 6 (v2.0): Platform Integration Foundations** — Auth + RBAC hardening beyond v1.0 baseline; cross-context event bus scaffold (GLUE-B); shared audit_log join (GLUE-C); provider-agnostic DataProvider interface package scaffolding. **Depends on:** Milestone v1.0 Phases 4 + 5.1 closed. **Scope change from pre-rescope:** GLUE-A PR lifecycle state machine deferred with INTK/AP.
- [ ] **Phase 7 (v2.0): Compliance Rules Engine v0** — 16 MOD 1 reqs (COMP-DATA-01/02/03/09/10/11, COMP-RULE-01/02/03/04/05, COMP-WF-01/02/03, COMP-AUD-01, COMP-ERR-01). Data provider package built on selection from `DATA_PROVIDERS.md`. HITL review queue (COMP-WF-06 pulled in here since supplier-first wedge needs it from day one — upgrade from previous "stay-NOW-but-defer" status; treat as scope add inside the MVP v0 20-req count remaining at 20 — internal accounting only). **Vertical ICP lock decision closes at end of this phase.** **Depends on:** Phase 6.
- [ ] **Phase 8 (v2.0): Supplier Management + Homologation Workspace + Contract Upload** — SUPP-01 (supplier database), SUPP-02 (CSV import), ONBD-01 (internal homologation workspace with review states + findings + document tracking), CNTR-SLIM-01 (contract upload with manual field entry, supplier link, vigência dates, attachment versioning). Phase 7 compliance output renders inline in supplier detail view. **Depends on:** Phase 7. **Scope change from pre-rescope:** replaces former "Phase 8 Intake + Approval Workflow"; former "Phase 9 AP + NF-e 3-way Match" dissolved (AP reverted LATER).
- [ ] **Phase 9 (v2.0): Schulz Pilot Onboarding + Commercial Validation Gate** — Single-customer production deploy, Rhauane onboarding, first 200+ real supplier CNPJs loaded via CSV, compliance rules firing end-to-end, homologation workflow used in anger by Jurídico + Controladoria (Schulz's Lincana replacement target), customer renewal / LOI target. **Depends on:** Phase 8. **Renumbered from Phase 10 (pre-rescope).**

## Open questions (track during execution)

- **Pricing anchor** — Is R$2.5–5K/mo the floor for enterprise design partner tier, or is the canon R$5–35K/mo range held? Raise at 2026-04-21 investor meeting; log outcome as Key Decision or keep as Open Question. Evidence: `MEETING_SCHULZ_2026-04-20.md` §3.3.
- **Vertical lock decision** — captured in Phase 7 phase log.
- **INTK/AP return candidates** — surface 2nd/3rd customer evidence on Intake/AP pain during Phase 8-9; if consistent, trigger Key Decision C-next (INTK-01/02/03/04/06 and/or AP-01/02 LATER→NOW) via the GSD lightweight rescope path.
- **ESG / 2nd-3rd-tier supply-chain traceability** — surface at Phase 7 Compliance Rules Engine discuss gate: configurable weights per axis (fiscal / financial / environmental / labor). Evidence: `MEETING_SCHULZ_2026-04-20.md` §2.6.
- **Lincana competitive depth** — qualitative signal that Lincana is underdelivering at Schulz (Jurídico/Controladoria unsatisfied); capture specifics via Rhauane's sondagem without upgrading to canon claim. Log as research only; do NOT promote to `BENCHMARK_PARITY.md` competitive canon without specifics. Evidence: `MEETING_SCHULZ_2026-04-20.md` §2.4.
- **Discovery protocol** — pre-meeting SPIN checklist acknowledged as process gap by CPTO 2026-04-20; defer formalization until n≥3 more meetings expose the pattern. Evidence: `MEETING_SCHULZ_2026-04-20.md` §3.2.

## Success Criteria

Two gates — technical MVP and commercial validation. Collapsing them masks the gap.

### Gate 1 — Technical MVP acceptance (build-complete)
1. End-to-end supplier-first flow executable on seed data: CSV import → rules engine fires → HITL review routes → homologation workspace renders → continuous-monitoring re-check scheduled → contract expiry alert lands. Reproducible via Playwright E2E test on CI.
2. Data provider unit economics documented: actual billed R$/query at 200+ call volume, p50/p95 latency, error rate, coverage completeness. Published in `.planning/research/DATA_PROVIDERS.md` (updated with measured results, not just candidate evaluation).
3. Compliance Rules Engine fires correctly on 50+ real supplier CNPJs (Rhauane manual audit of rule firing distribution attached to closure evidence).
4. HITL review queue traversed for ≥5 low-confidence decisions during the pilot with reviewer resumption working (COMP-WF-06 acceptance).
5. Platform readiness inherited from v1.0: AUTH-02..08 complete, PostHog capturing canonical events, webhook signature failures alerted.

### Gate 2 — Commercial validation (product-market signal)
Conditional on Gate 1 passing. Not part of the build milestone itself.
- One paying customer (Schulz or substitute mid-market) runs the supplier-first wedge end-to-end for ≥ 200 supplier CNPJs during the billing month following MVP ship, with at least 20% touching HITL review.
- Customer signs renewal or expansion LOI before end of pilot.
- Rhauane confirms customer is using system without manual intervention on rules tuning for 2 consecutive weeks.

---

# Milestone v2.1: Public API Layer (teaser)

**Defined:** 2026-04-17 (as follow-on to v2.0 RegTech positioning).
**Status:** Teaser — not yet scoped or discussed. Opens after Milestone v2.0 closes.
**Goal:** Expose Wonow compliance / risk / tax as a public API product — rate-limited endpoints, API keys, OpenAPI spec, developer portal. Consumers = other Brazilian software companies needing compliance intelligence embedded.
**Depends on:** Milestone v2.0 closed (architecture API-ready but not yet publicly exposed).
**Scope (rough, to be refined):** estimated 8-12 new module reqs — promoting INTG-06 (REST API OpenAPI) and INTG-07 (webhooks) from MODULE 9, plus new API governance reqs (rate limit policy, API key lifecycle, developer portal, usage metering, SDK generation strategy).
**Out of scope (indicative):** SDKs as a supported product (optional v2.2+), vertical-specific API extensions, marketplace integrations.
**Rationale for teaser-only entry:** canon records the positioning commitment (RegTech + API) now so Milestone v2.0 architecture can honor it (API-ready hexagonal layer, typed schemas, domain events); concrete scope is decided after v2.0 customer feedback surfaces real API consumer demand.
