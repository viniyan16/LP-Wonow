# Roadmap: Wonow

This roadmap covers all defined milestones. Canonical truth for scope and phase-by-phase plan.

**Currently active:** Milestone v2.0 Supplier-First S2P MVP (planning — awaiting pre-MVP research + `/gsd-discuss-phase` for Phase 1).
**Teaser (not yet scoped):** Milestone v2.1 Public API Layer.

## Milestones

- ✅ **v1.0 Go-Live Foundation** — Phases 1-3 + 4 + 5.1 (shipped 2026-04-17; Phase 5 LEGAL + branding deferred). Archive: [`milestones/v1.0-ROADMAP.md`](./milestones/v1.0-ROADMAP.md). Shipped entry: [`MILESTONES.md`](./MILESTONES.md).
- 📋 **v2.0 Supplier-First S2P MVP** — 5 phases planned (27 module reqs + GLUE-A/B/C).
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

# Milestone v2.0: Supplier-First S2P MVP

**Defined:** 2026-04-17 (after /office-hours canon stress test + CPTO confirmation turn).
**Status:** Planning. Execution starts only when (a) Milestone v1.0 Phases 4 + 5.1 verification (4 human actions — see `.planning/STATE.md > Pending user inputs`) closes and (b) pre-MVP research task `.planning/research/DATA_PROVIDERS.md` lands with a selected provider.
**Milestone goal:** Ship a single-customer pilot of end-to-end S2P flow — Intake → Compliance Gate → Approval → PO → NF-e 3-way match → Payment approval → ERP handoff — with RegTech-first architecture (API-ready service layer), provider-agnostic compliance data layer, and Compliance Rules Engine firing on 50+ real CNPJs.

**Positioning anchor:** Wonow = RegTech with API layer. Compliance-depth + Brazilian tax-depth + mid-market TCO is the differentiator; the S2P flow is the enabler. Architecture must be API-ready (hexagonal service layer, typed schemas, domain events — `service-builder` skill discipline) but **public API is Milestone v2.1, not inside v2.0**.

**Granularity:** `coarse`.
**Discuss mode:** `discuss` (each phase starts with `/gsd-discuss-phase` before `/gsd-plan-phase`).
**Tenancy:** multi-tenant RLS day 1 (canon baseline, PLAT-01 inherited from v1.0).
**Team capacity assumption:** ~1.75 engineering FTE (Luiz 1.0 full-time, Vinicius Yan 0.5 part-time platform/DevOps, Rhauane 0.25 as compliance-rules SME — non-engineering). 16-24 weeks target.

**Coverage — 27 distinct module reqs drawn from the 60 NOW product req set:**
- Newly promoted LATER → NOW on 2026-04-17 Key Decision: 5 INTK (INTK-01, INTK-02, INTK-03, INTK-04, INTK-06) + 2 AP (AP-01, AP-02) = **7 reqs**
- Already-NOW scoped into MVP v0: 16 MOD 1 (COMP-DATA-01/02/03/09/10/11 + COMP-RULE-01/02/03/04/05 + COMP-WF-01/02/03 + COMP-AUD-01 + COMP-ERR-01) + 2 MOD 2 (SUPP-01, SUPP-02) + 1 MOD 3 (ONBD-01) + 1 MOD 7-slim (CNTR-SLIM-01) = **20 reqs**
- **MVP v0 module req total = 27**
- Plus 3 cross-cutting integration workstreams (not new requirement IDs):
  - **GLUE-A PR lifecycle state machine** — spans INTK-02, COMP-WF-01..03, AP-02. Owner: Luiz.
  - **GLUE-B Cross-context event model** — domain events (SupplierRiskChanged, PRApproved, NFeMatched, PaymentApproved) for loose coupling between bounded contexts. Owner: Vinicius Yan.
  - **GLUE-C Audit trail cross-join** — shared `audit_log` with `event_type` + `context` columns consumed by COMP-AUD-01 + AP-02 + INTK-02. Owner: Vinicius Yan.
- Inherits Platform reqs PLAT-01 (multi-tenant RLS), PLAT-02 (Auth + RBAC), PLAT-04 (dashboard) from Milestone v1.0.

**Explicitly out of scope for MVP v0:**
- MODULE 6 Sourcing (RFQ) — stays LATER
- MODULE 4 Spend Insights — stays LATER
- MODULE 9 Integration Ecosystem — stays LATER. Consequence: **AP-01 NF-e XML source = customer manual upload via UI / email-to-parse** (see AP-01 req note). Automated Sefaz/ERP pull depends on INTG-02 and is deferred. If Schulz refuses manual upload, this triggers INTG-02 LATER → NOW shift with a documented canon diff.
- MODULE 10 AI Agents — stays LATER
- Self-serve trial (COMP-RPT-03), supplier self-service portal (ONBD-05), full CLM (MOD 7-full), Risk Report PDF (COMP-RPT-01/02) — stay LATER
- Payment execution (AP-05 PIX/Boleto), tax verification (AP-03), full payment approval workflow (AP-04), budget control (INTK-05) — stay LATER
- Other MOD 1 reqs (COMP-DATA-04..08/12, COMP-RULE-06, COMP-WF-04..06, COMP-AUD-02, COMP-RPT-01..03) — stay NOW but defer to later product milestones
- Other MOD 2 reqs (SUPP-03..08), MOD 3 reqs (ONBD-02..04), MOD 7-slim reqs (CNTR-SLIM-02/03) — stay NOW but defer to later product milestones

**Vertical ICP lock (evidence-driven):** The UI-S2P product vertical is **not pre-locked**. Decision is made at end of Phase 2 (Compliance Rules Engine) based on Rhauane's top 3-5 warm-network contacts at that moment; the predominant vertical among those contacts becomes the initial UI-product lock. Platform/API layer (v2.1+) stays horizontal. See PROJECT.md > Key Decisions (2026-04-17 ICP dual framing row).

**Dependencies (hard blockers before Phase 1 opens):**
1. Milestone v1.0 Phase 4 verification PASS (cross-browser PKCE test + webhook 2xx + AUTH-08 lockdown applied). See STATE.md > Pending user inputs.
2. Milestone v1.0 Phase 5.1 verification PASS (test error surface + build-failure alert + webhook-failure PostHog insight).
3. `.planning/research/DATA_PROVIDERS.md` lands with a selected provider (Serpro / TCU / idwall / Jusbrasil / other) covering CNPJ + Receita + sanctions + processos; DataProvider Interface implementation unblocked.

**Rollback trigger:** If provider research finds no viable alternative with acceptable cost/SLA/coverage, MVP v2.0 re-scopes to Approach D (skateboard + services bridge from /office-hours 2026-04-17 design doc): rules engine runs on best-available data + manual compliance override path by Rhauane. Canon revert logged explicitly in PROJECT.md > Key Decisions.

## Phases (draft — 5 phases, coarse; subject to `/gsd-discuss-phase` refinement)

- [ ] **Phase 1 (v2.0): Platform Integration Foundations** — Auth + RBAC hardening beyond v1.0 baseline; PR lifecycle state machine skeleton (GLUE-A); cross-context event bus (GLUE-B); shared audit_log join (GLUE-C); provider-agnostic DataProvider interface package scaffolding. **Depends on:** Milestone v1.0 Phases 4 + 5.1 closed.
- [ ] **Phase 2 (v2.0): Compliance Rules Engine v0** — 16 MOD 1 reqs (COMP-DATA-01/02/03/09/10/11, COMP-RULE-01/02/03/04/05, COMP-WF-01/02/03, COMP-AUD-01, COMP-ERR-01). Data provider package built on selection from `DATA_PROVIDERS.md`. HITL review queue (COMP-WF-06). **Vertical ICP lock decision closes at end of this phase.** **Depends on:** Phase 1.
- [ ] **Phase 3 (v2.0): Intake + Approval Workflow** — 5 MOD 5 reqs (INTK-01, INTK-02, INTK-03, INTK-04, INTK-06) + compliance gate wiring (INTK-04 integrates Phase 2 output); supplier upload CSV (SUPP-01, SUPP-02); internal homologation workspace (ONBD-01). **Depends on:** Phase 2.
- [ ] **Phase 4 (v2.0): AP + NF-e 3-way Match** — 2 MOD 8 reqs (AP-01 manual NF-e XML upload UI + optional email-to-parse inbox; AP-02 3-way match PR vs NF-e vs receipt). Contract upload (CNTR-SLIM-01). **Depends on:** Phase 3.
- [ ] **Phase 5 (v2.0): Schulz Pilot Onboarding + Commercial Validation Gate** — Single-customer production deploy, Rhauane onboarding, first 5 real PRs through the flow end-to-end, customer renewal / LOI target. **Depends on:** Phase 4.

## Open questions (track during execution)

- Schulz quote on P2P/AP priority (Open Question #2 from /office-hours 2026-04-17) — capture during Mom Test WON-6 execution; log in Phase 5 phase log.
- Vertical lock decision — captured in Phase 2 phase log.
- NF-e ingestion: if Schulz refuses manual upload ("we already have NF-e in our TOTVS inbox"), INTG-02 LATER → NOW shift required; blocks AP-02 delivery by 4-8 weeks; log as canon diff in PROJECT.md > Key Decisions.

## Success Criteria

Two gates — technical MVP and commercial validation. Collapsing them masks the gap.

### Gate 1 — Technical MVP acceptance (build-complete)
1. End-to-end flow executable on seed data: PR created → compliance check fires → approval workflow routes → PO generated → NF-e XML ingested → 3-way match runs → payment-approval state reached → ERP-handoff file written. Reproducible via Playwright E2E test on CI.
2. Data provider unit economics documented: actual billed R$/query at 200+ call volume, p50/p95 latency, error rate, coverage completeness. Published in `.planning/research/DATA_PROVIDERS.md` (updated with measured results, not just candidate evaluation).
3. Compliance Rules Engine fires correctly on 50+ real supplier CNPJs (Rhauane manual audit of rule firing distribution attached to closure evidence).
4. 3-way match passes on 20+ sample NF-e XMLs (real if obtainable from Schulz; synthetic otherwise, documented as such).
5. Platform readiness inherited from v1.0: AUTH-02..08 complete, PostHog capturing canonical events, webhook signature failures alerted.

### Gate 2 — Commercial validation (product-market signal)
Conditional on Gate 1 passing. Not part of the build milestone itself.
- One paying customer (Schulz or substitute mid-market) runs the full flow end-to-end for at least 5 real purchase requests through to payment approval within the billing month following MVP ship.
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
