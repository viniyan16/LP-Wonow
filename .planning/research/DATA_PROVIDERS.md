# Data Providers — Research Stub (Pre-MVP v2.0)

**Created:** 2026-04-17 (as a pre-MVP research task gating Milestone v2.0 execution).
**Status:** TO FILL. This file blocks Milestone v2.0 Phase 2 (Compliance Rules Engine v0).
**Owner:** Rhauane (compliance SME) + Luiz (technical validation).
**Target turnaround:** 2-3 days.

---

## Purpose

Milestone v2.0 Compliance Rules Engine (MOD 1) runs on top of external Brazilian data providers. BigDataCorp — the 2026-04-12 canonical primary — was moved to **ON STANDBY** on 2026-04-17 because commercial contact could not be reached. This file evaluates candidate alternatives so Milestone v2.0 does not depend on an unreachable supplier.

All candidates plug into the canonical `DataProvider<TRequest, TResponse>` interface (`docs/engineering/architecture-patterns.md#dataprovider-interface`). Provider choice is configuration, not architecture — so this decision swaps cleanly if a provider falls short in production.

## Scope of coverage needed (aligned to MOD 1 NOW reqs)

The chosen provider (or combination) must cover:

| Capability | Wonow requirement | Notes |
|---|---|---|
| CNPJ lookup (razão social, nome fantasia, situação cadastral, QSA) | COMP-DATA-01, COMP-DATA-03 | Receita Federal data, daily freshness acceptable |
| CEIS / CNEP sanctions lookup | COMP-DATA-02 | Portal da Transparência is the authority; API or scrape |
| OFAC / SDN international sanctions | COMP-DATA-05 | Weekly update acceptable; often bundled in KYB providers |
| Processos judiciais | COMP-DATA-04 | Trabalhista + federal + estadual coverage |
| QSA / PEP check | COMP-DATA-06 | Politically Exposed Person cross-reference |
| Regime tributário | COMP-DATA-07 | Simples Nacional / Lucro Real / Presumido / MEI |
| Rate-limit tolerance | COMP-DATA-09 | Cache-aside TTLs 2-24h; provider must not cap below batch-scan volume (~500 CNPJs/run) |
| Error semantics | COMP-DATA-11, COMP-ERR-01 | Provider must distinguish "no data" from "transport failure" |

No single provider covers every capability. Expected outcome: primary provider + one or two fallbacks + free public sources (CEIS/CNEP scrape, Portal da Transparência direct).

---

## Candidates

### 1. SERPRO — Receita API family

- **Scope covered (expected):** CNPJ, situação cadastral, QSA, regime tributário (Receita data authoritative).
- **Auth model:** OAuth2, contract-bound.
- **Cost model:** per-query, contract-based; negotiable for audit-posture clients.
- **Access path:** `api.serpro.gov.br` catalog → Receita products (DatavalidPJ, Infoconv, etc.).
- **Prior canon note:** listed as "SECONDARY (official audit trail for regulated clients)" in 2026-04-12 stack decision.
- **Strengths (hypothesized):** government-authoritative, audit-posture credible for Schulz (B3-listed), LGPD-friendly (data-at-rest in Brazil).
- **Risks (hypothesized):** contract negotiation overhead; pricing opaque pre-contract; API ergonomics may be legacy SOAP/XML in places.

**To verify:**
- [ ] Signup / contact path and realistic time-to-first-query.
- [ ] Published SLA or best-effort? Get it in writing.
- [ ] Cost per query at 500-CNPJ batch volume; cost at 5,000 CNPJs/month sustained.
- [ ] p50 / p95 latency on Receita endpoints.
- [ ] Payload schema stability (versioning posture).
- [ ] Rate limits (per second, per day).

### 2. Portal TCU — CEIS / CNEP public API

- **Scope covered (expected):** CEIS (inidôneos) + CNEP (punidos) sanctions lists.
- **Auth model:** public / no-auth or token-based free.
- **Cost model:** free (government service).
- **Access path:** `portaldatransparencia.gov.br` public API endpoints; some listings via CSV download.
- **Strengths (hypothesized):** free, authoritative, no commercial dependency.
- **Risks (hypothesized):** rate limit low; uptime/SLA not guaranteed; payload format may change without notice (the existing canon note about CEIS/CNEP scraping already flags this).

**To verify:**
- [ ] Live API endpoints (not just HTML portal).
- [ ] Rate limit per IP or per API key.
- [ ] Uptime history (is there a public status page or recent outages?).
- [ ] Payload schema stability.
- [ ] Fallback plan: if API drops, scraper (COMP-DATA-02) continues; document the transition.

### 3. idwall — KYB / KYC compliance API

- **Scope covered (expected):** CNPJ + KYB + PEP + sanctions + processos judiciais + background check.
- **Auth model:** API key, commercial contract.
- **Cost model:** per-query, tiered; commercial signup.
- **Access path:** `idwall.co` → Developer portal.
- **Strengths (hypothesized):** full-stack KYB provider, TypeScript-friendly docs, high SLA, PT-BR market leader.
- **Risks (hypothesized):** cost likely higher than Serpro per query; vendor-lockin risk; they're closer to the competitive set than BigDataCorp was (evaluate positioning carefully).

**To verify:**
- [ ] Published price sheet or sales call for quote at 500-5,000 CNPJ/month volume.
- [ ] SLA (p50/p95 latency, uptime).
- [ ] Coverage completeness for CEIS/CNEP + processos.
- [ ] Payload schema + Zod-compatibility.
- [ ] Terms re-selling / embedding (does their ToS allow Wonow to consume them under our customer contract?).

### 4. Jusbrasil — Judicial / processos API

- **Scope covered (expected):** processos federais + estaduais + trabalhistas; jurisprudence search (not primary for MVP).
- **Auth model:** API key, commercial contract.
- **Cost model:** tiered / per-query.
- **Access path:** `jusbrasil.com.br` → Developer offering (status TBD).
- **Strengths (hypothesized):** deep judicial data; bundled with OFAC/sanctions possibly; established in Brazilian legal tech.
- **Risks (hypothesized):** processos-only focus means it's a complement, not a primary; coverage for CEIS/CNEP may be absent.

**To verify:**
- [ ] Does a formal developer / API product exist (vs. legal research subscription only)?
- [ ] Scope: does it return structured processos data with actor CNPJs tagged?
- [ ] Cost per query.
- [ ] SLA.

### 5. BigDataCorp — On standby (re-evaluate if contact resumes)

- **Status:** ON STANDBY as of 2026-04-17. No commercial contact. Canon reference: PROJECT.md > Key Decisions (2026-04-17 BigDataCorp standby row).
- **If contact resumes during research window:** re-evaluate as secondary / fallback, not primary. Prior canonical numbers (R$0.02/CNPJ, 300x cheaper than Kronoos) remain **unvalidated** — do not cite them as facts until measured.

---

## Evaluation rubric

For each candidate, fill the table below. No decision lands until the table is complete for at least the top 2 candidates.

| Criterion | Weight | Pass / Borderline / Fail threshold |
|---|---|---|
| Coverage completeness for MVP v2.0 MOD 1 scope | HIGH | PASS = ≥ 80% of capability table; BORDERLINE = 60-79%; FAIL < 60% |
| Access path reachable within 3 business days | HIGH | PASS = signup or contact returns usable credentials within 3 days; FAIL = no response or > 1 week |
| p95 latency on single-CNPJ query | HIGH | PASS ≤ 3s; BORDERLINE 3-8s; FAIL > 8s |
| Cost per CNPJ at 5,000 queries/month sustained | HIGH | PASS ≤ 1.5x BigDataCorp-quoted R$0.02 baseline (i.e., ≤ R$0.03); BORDERLINE R$0.03-0.08; FAIL > R$0.08 |
| Rate limit at batch-scan volume | MEDIUM | PASS = supports 500-CNPJ batch without throttling; BORDERLINE = throttles but documented; FAIL = blocks silently |
| Payload schema stability | MEDIUM | PASS = versioned + deprecation policy; BORDERLINE = documented but unversioned; FAIL = can change without notice |
| Error semantics quality | MEDIUM | PASS = distinguishes "no data" from "error"; FAIL = silent fallback to empty payload |
| SLA / uptime | MEDIUM | PASS = ≥ 99.5% documented; BORDERLINE = best-effort; FAIL = no commitment |
| Commercial terms for embedding in Wonow product | HIGH | PASS = ToS allows re-sale / bundled consumption; FAIL = restricted |
| LGPD / data-residency posture | MEDIUM | PASS = data-at-rest in Brazil; BORDERLINE = transit through BR; FAIL = data exported |

**Decision rule:** any FAIL on a HIGH criterion disqualifies the provider from primary role (secondary or fallback still possible).

---

## Results — Desk Research Pass (2026-04-17)

**Method note:** this pass is **desk research only** (Firecrawl-assisted scrape of public docs/sales pages). It is sufficient for a provisional selection but does **not** replace the hands-on validation described in the rubric — actual latency, measured cost at volume, schema stability in practice, and SLA numbers require either (a) signup and 50-100 real calls or (b) a direct sales response. Every row marked `DESK-ONLY` needs hands-on confirmation before Milestone v2.0 Phase 2 can commit.

### SERPRO — CNPJ API Query (primary candidate for CNPJ + Receita)

Canonical URL: https://store.serpro.gov.br/cnpj-api-query/product/cnpjapi

| Criterion | Measurement | Verdict |
|---|---|---|
| Coverage completeness | CNPJ lookup authoritative (Receita Federal source). Covers razão social, nome fantasia, situação cadastral, QSA, regime tributário via this product. Adjacent products in SERPRO catalog: CPF API Query, NF-e Query, Datavalid (identity validation), Vio (document authenticity). Does **not** cover CEIS/CNEP sanctions directly — combine with Portal da Transparência. | PASS for COMP-DATA-01/03/06/07 coverage; complement needed for COMP-DATA-02 (sanctions) and COMP-DATA-04 (processos) |
| Access path timing | Contact form only (`Contact Us` at store.serpro.gov.br/form?productName=cnpjquery). No public self-service signup. Government vendor onboarding typically spans days-to-weeks. DESK-ONLY: needs direct test | BORDERLINE — confirm time-to-first-query by submitting the form this week |
| p95 latency | Not published. DESK-ONLY | TBD — must measure after credentials land |
| Cost per CNPJ at 5,000/mo | Not published. Historical SERPRO CNPJ pricing (public references, unverified for current year): ~R$0.05-0.15/query in tiered contracts. DESK-ONLY — confirm via sales | TBD — high risk zone; likely BORDERLINE on the ≤R$0.03 target |
| Rate limit | Not published pre-contract. SERPRO contracts typically cap per-second throughput; batch processing supported via off-peak tokens. DESK-ONLY | TBD |
| Schema stability | SERPRO Store APIs are documented per product; REST/JSON; versioned via path (`/v1/...`). Deprecation policy not publicly stated. DESK-ONLY | PASS (provisional) |
| Error semantics | REST APIs return HTTP status + structured body; no evidence of silent fallback. DESK-ONLY | PASS (provisional) |
| SLA | Not published. SERPRO enterprise contracts customarily carry SLA; numbers negotiated. DESK-ONLY | TBD — BORDERLINE until commercial quote in hand |
| Commercial terms | Government-commercial vendor; contracts routinely permit embedded consumption for buyer's own product. DESK-ONLY | PASS (provisional) |
| LGPD posture | Government entity, data processed in Brazil (sa-east presence), fully LGPD-native. Strongest posture of all four candidates. | PASS |

**Provisional standing:** Strong candidate for PRIMARY on CNPJ/Receita/QSA/regime tributário. Gating variable = cost and access timing; both require direct contact. If cost comes back at ≤R$0.03/query and access within 3 business days, lock as primary.

### Portal da Transparência — CEIS/CNEP API (primary candidate for sanctions, free)

Canonical URLs:
- API landing: https://portaldatransparencia.gov.br/api-de-dados
- Swagger / spec: https://api.portaldatransparencia.gov.br/
- Auth registration: http://portaldatransparencia.gov.br/api-de-dados/cadastrar-email
- Legal basis: Decreto 8.777/2016 (free public-interest data re-use)

| Criterion | Measurement | Verdict |
|---|---|---|
| Coverage completeness | Multiple datasets published via REST: Bolsa Família, transfers, servidores, licitações, sanctions (CEIS, CNEP, CEPIM), among others. CEIS + CNEP exposure via API confirmed by published swagger. Does **not** cover CNPJ/QSA/situação cadastral (that's SERPRO/Receita) or processos judiciais (that's CNJ/Jusbrasil). | PASS for COMP-DATA-02 (sanctions); does not replace SERPRO for Receita scope |
| Access path timing | Register an email at the cadastro form, token delivered to inbox — typically minutes to hours. No sales process. DESK-ONLY: confirm with a live registration | PASS (provisional — zero-friction by design) |
| p95 latency | Not SLA-published, but government REST service. DESK-ONLY: must measure with 50+ live calls | TBD — treat as BORDERLINE until measured |
| Cost per CNPJ at 5,000/mo | **Free** (Decreto 8.777/2016). Zero marginal cost regardless of volume. | PASS |
| Rate limit | **Published literal:** 90 req/min between 06:00-23:59; 300 req/min between 00:00-05:59. At 90 rpm a 500-CNPJ batch completes in ~6 minutes; 5,000 CNPJ/month trivially fits. | PASS |
| Schema stability | REST endpoints documented in swagger. Historical changes have occurred (e.g., Bolsa Família renamed to Auxílio Brasil and back) — treat as BORDERLINE until a versioning policy is confirmed. | BORDERLINE |
| Error semantics | HTTP status + body; no evidence of silent PASSED fallback. DESK-ONLY | PASS (provisional) |
| SLA | Not published. Government service — best-effort uptime. | BORDERLINE |
| Commercial terms | Decreto 8.777/2016 establishes free re-use of public data, including embedded/resale scenarios. | PASS |
| LGPD posture | Government service, Brazil-hosted, public-interest data. | PASS |

**Provisional standing:** PRIMARY for sanctions layer (CEIS / CNEP / CEPIM). Keep the existing CEIS/CNEP scraper (COMP-DATA-02) as fallback for when this API is down (government best-effort SLA). The combination "Portal API primary + scraper fallback" is more robust than either alone.

### idwall — KYB/KYC (skip for MVP v2.0)

Canonical URL: https://idwall.co/pt-BR/ (marketing) — no public developer portal found

| Criterion | Measurement | Verdict |
|---|---|---|
| Coverage completeness | KYB/KYC Brazilian focus, strong for onboarding and background checks (PEP, sanctions, bureau). Homepage claims "+400 empresas são clientes". Likely covers most MOD 1 scope. DESK-ONLY | PASS (coverage) but gated by cost |
| Access path timing | Sales-led. Requires "Email Corporativo" form + discovery call. Enterprise procurement cycle measured in weeks. | FAIL — incompatible with 2-3 day research window and pre-seed purchase velocity |
| p95 latency | Not published. DESK-ONLY | TBD |
| Cost per CNPJ at 5,000/mo | **Third-party signal (unverified):** competitor comparison (Didit, March 2026) states idwall pricing is "Custom (~$14K+/yr)" with annual commitment and no free tier. At $14K/yr ≈ R$75K/yr, a 5,000/mo (60,000/yr) workload implies ~R$1.25/CNPJ baseline — **≫ R$0.03 target** even if scale discounts cut that in half. Flag: the $14K reference is a competitor's marketing claim, not idwall's official rate card. | FAIL (provisional, pending direct quote) |
| Rate limit | Not published. | TBD |
| Schema stability | No public developer docs found; integration gated by contract. | BORDERLINE |
| Error semantics | Not publicly documented. | TBD |
| SLA | Not publicly documented; enterprise SLA negotiated. | TBD |
| Commercial terms | Enterprise contract required; re-sale / embedding terms are contract-specific (common in the space but not confirmed here). | TBD |
| LGPD posture | Brazilian company; data processed in Brazil; LGPD-native. | PASS |

**Provisional standing:** **SKIP for MVP v2.0.** Cost and access cadence do not match pre-seed constraints. Revisit post Series A or if a specific capability (e.g., complex KYB beyond what SERPRO + Portal da Transparência cover) becomes a blocker. Do not block Phase 2 on this one.

### Jusbrasil — Jusbrasil Soluções (niche secondary for processos judiciais)

Canonical URL: https://insight.jusbrasil.com.br/

| Criterion | Measurement | Verdict |
|---|---|---|
| Coverage completeness | Two products: "API Jusbrasil Soluções" (structured legal data via API) and "Informações Processuais" (interface for monitoring processos). Claimed scale: "+280MM processos coletados, +10MM processos atualizados diariamente" from all Brazilian tribunals. Covers COMP-DATA-04 (processos judiciais, including trabalhistas) at depth; does **not** cover CNPJ/Receita/CEIS/CNEP/PEP directly. | PASS for COMP-DATA-04 scope; does NOT replace SERPRO or Portal da Transparência |
| Access path timing | Sales-led. Commercial form at /formulario, "Converse com um especialista". Historical references indicate tiered pricing (lawyer tiers ~R$20-50/mo, enterprise custom — treat as hearsay until quoted). DESK-ONLY | BORDERLINE |
| p95 latency | Not published. DESK-ONLY | TBD |
| Cost per CNPJ at 5,000/mo | Not published. Sales-quoted. DESK-ONLY | TBD |
| Rate limit | Not published. | TBD |
| Schema stability | Not publicly documented. | TBD |
| Error semantics | Not publicly documented. | TBD |
| SLA | Not publicly documented. | TBD |
| Commercial terms | Sold explicitly to "Lawtechs, Software Jurídico, Escritórios, Órgãos Jurídicos" — embedded consumption is part of the pitched use case (Wonow = Lawtech/Software Jurídico fits). Re-sale terms to confirm in contract. | PASS (provisional) |
| LGPD posture | Brazilian company, public-domain data (processos are public by default in Brazil), LGPD-compatible. | PASS |

**Provisional standing:** SECONDARY candidate for COMP-DATA-04 (processos judiciais, especially trabalhistas). Only worth onboarding in Milestone v2.0 if processos coverage emerges as a real customer need during the Schulz pilot. Cheaper and equally-useful fallback for v2.0: CNJ DataJud (free public API for processos) — evaluate before paying Jusbrasil.

### Supplementary free sources (fold into architecture regardless of primary selection)

- **CNJ DataJud Público** (https://datajud-wiki.cnj.jus.br/): free REST API for processos judiciais across all tribunals. Fills COMP-DATA-04 without paid Jusbrasil contract. Rate limits published. Should be evaluated alongside Jusbrasil before committing to paid tier.
- **Receita Federal CNPJ public endpoints** (unofficial mirrors: `receitaws.com.br`, `brasilapi.com.br`): free CNPJ lookup with rate limits and best-effort SLA. Useful as dev-environment fallback and cost-zero mode while SERPRO contract is negotiated.
- **OFAC SDN list** (US Treasury, free download): consumed as nightly file sync, not per-query. Fills COMP-DATA-05 at zero cost.
- **Existing CEIS/CNEP scraper** (canon COMP-DATA-02): retained as fallback for Portal da Transparência API downtime, per the "two paths" principle.

---

## Decision (provisional — 2026-04-17)

> **Primary providers for Milestone v2.0 MVP:**
> - **SERPRO CNPJ API Query** — primary for CNPJ + QSA + situação cadastral + regime tributário (COMP-DATA-01/03/06/07). **Contingent on**: (a) commercial contact returns a quote at ≤ R$0.03/query within 5 business days, (b) access credentials within 10 business days. If either fails, escalate.
> - **Portal da Transparência API (CEIS/CNEP/CEPIM)** — primary for sanctions (COMP-DATA-02). Zero cost, published rate limits (90 rpm day / 300 rpm night), email-based self-service auth. No gating contingency.
>
> **Secondary / situational:**
> - **CNJ DataJud Público** (free) — primary for processos judiciais (COMP-DATA-04), evaluated before paid Jusbrasil.
> - **Jusbrasil Soluções** — secondary for processos only if Schulz pilot exposes a coverage gap DataJud cannot fill; otherwise defer.
> - **OFAC SDN file sync** — for COMP-DATA-05 (free, nightly batch, not per-query).
>
> **Deferred / skipped for MVP v2.0:**
> - **idwall** — skip for now; cost and sales-cycle do not fit pre-seed capacity. Revisit post Series A or if a specific KYB capability becomes a blocker.
> - **BigDataCorp** — remains ON STANDBY per 2026-04-17 Key Decision; re-evaluate as secondary/fallback if commercial contact resumes.
>
> **Development fallback (no contract required):**
> - `brasilapi.com.br` / `receitaws.com.br` for CNPJ during dev/testing; swap to SERPRO once credentials land.
> - Existing CEIS/CNEP scraper (COMP-DATA-02) as availability fallback for Portal da Transparência API.
>
> **Rationale:** this combination keeps Milestone v2.0 Phase 2 unblocked without waiting on a single sales cycle to complete. Portal da Transparência + CNJ DataJud + free CNPJ fallback = a fully functional (if slower/rate-limited) data layer that can ship Day 1. SERPRO CNPJ API is the upgrade path once contracted. Cost exposure is near-zero pre-SERPRO and capped-by-contract after. Competitive risk (losing to a provider Wonow did not evaluate) is mitigated by the DataProvider Interface canon pattern — any provider can be swapped in later without refactor.
>
> **Risks accepted:**
> 1. SERPRO commercial terms may not arrive within research window. **Mitigation:** start Phase 2 on brasilapi.com.br for CNPJ + Portal da Transparência for sanctions; swap to SERPRO when contract signs.
> 2. Portal da Transparência is best-effort SLA; downtime will happen. **Mitigation:** cache-aside in Upstash (COMP-DATA-09) + scraper fallback (COMP-DATA-02).
> 3. Free CNPJ mirrors (brasilapi, receitaws) are rate-limited and not authoritative; using them in production beyond a short bridge window risks "discovered at prod" data quality bugs. **Mitigation:** hard cutover to SERPRO at contract signing; do not ship to first paying customer on free CNPJ mirror.
>
> **Rollback trigger (per rubric decision rule):** if both SERPRO returns a cost > R$0.10/query AND no alternate private CNPJ provider surfaces within 3 weeks, MVP v2.0 reverts to Approach D (skateboard + services bridge), canon edit logged explicitly.

This decision will be logged as a new `Key Decisions` row in `PROJECT.md` once the SERPRO commercial contact either (a) confirms pricing inside the target band or (b) triggers the rollback. Until then, the row in PROJECT.md remains "BigDataCorp standby + provider research" and this file carries the current provisional selection.

---

## Rollback path (if all candidates fail)

If fewer than 2 candidates pass the rubric with HIGH criteria all green, Milestone v2.0 is re-scoped to **Approach D (skateboard + services bridge)** per the 2026-04-17 /office-hours design doc:

- Milestone v2.0 MOD 1 scope shrinks from 16 reqs to 6-8 reqs (no full rules engine; Rhauane manual override path).
- Revenue path shifts from product-first to consultancy + skateboard while provider market is revisited.
- Canon logs the revert explicitly in `PROJECT.md > Key Decisions`.
- Roadmap adds a "Milestone v2.0.5 — Data Provider Validation" between v2.0 (reduced) and v2.1 (API layer).

---

## References

- Canon decision: `PROJECT.md > Key Decisions` (2026-04-17 BigDataCorp standby row)
- Architecture pattern: `docs/engineering/architecture-patterns.md#dataprovider-interface`
- Pitfall context: `.planning/research/PITFALLS.md` (silent fallback anti-pattern)
- Office-hours stress-test source: `/Users/macos/.gstack/projects/luiz-m-affonso-wonow/luizaffonso-main-design-20260417-183249.md`

---

*Created 2026-04-17 as blocker artifact for Milestone v2.0 execution. Status: pending research.*
