---
title: Wonow — Enterprise Outbound + CRM + Sales Notes (draft)
status: draft — founder review required
generated: 2026-04-21
owner: Rhauane (CEO) + Thiago (Business)
canonical_source: .planning/PROJECT.md > Key Decisions > C5 (GTM narrative + ICP pivot)
scope: Enterprise-first outbound motion derived from C5. Mid-market warm network remains P0 channel per PROJECT.md > GTM; enterprise outbound is the new P0.5 surface opened by the landing-page narrative pivot.
---

# Enterprise Outbound + CRM + Sales Notes

This document sketches the outbound motion implied by Decision C5 (landing page + GTM pivot to Decision Engine + Enterprise). It is **not** a locked plan — it is a starting frame for Rhauane + Thiago to stress-test before committing budget or headcount.

---

## 1. Target account profile (outbound ICP)

Derived from Decision C5 and `.planning/PROJECT.md > ICP`.

| Axis | Enterprise outbound anchor | Notes |
|------|----------------------------|-------|
| Revenue | R$1B+ | Above the 500–2K employee mid-market ceiling; mid-market stays warm-network P0 |
| Supplier base | 1,000+ active suppliers | Compliance load justifies Decision Engine ACV |
| ERP | TOTVS Protheus, SAP ECC, SAP S/4HANA, Oracle EBS | Priority on TOTVS/SAP per stack + 33% mid-market overlap |
| Compliance team | 1–5 dedicated, usually inside Jurídico/Controladoria | Enterprise typically carries named Compliance Officer / DPO |
| Regulatory exposure | B3-listed, banking, insurance, pharma, food, government suppliers | Higher Reforma Tributária / LGPD / CVM urgency |
| Trigger events | Reforma Tributária readiness gap, ERP migration, CEIS/CNEP incident, audit finding, ESG program launch | See PROJECT.md > ICP > Trigger events for full list |
| Geographic | Brazil HQ; multi-entity groups acceptable | Keep scope PT-BR; global matrix companies are secondary |

**Hard exclude** (for now): fully regulated financial (COMPE/SPB treasury integration), public sector bidders-only, and pure logistics/transport (supplier mix too narrow).

---

## 2. Account tiers + target lists (to be built)

| Tier | Count | Source | Why |
|------|-------|--------|-----|
| Tier 0 — Design partner shortlist | 3–5 | Rhauane's warm list (7-year consultancy) + Schulz lineage | Paid pilot, hands-on, Rhauane direct ownership |
| Tier 1 — Enterprise outbound | 40–60 | Built from Tier 0 adjacencies (same vertical, same ERP, same regulator, same pain) + INBRASC directory + B3 small/mid-caps with high supplier count | Warm-cold, named-account pursuit |
| Tier 2 — Community + content reach | 500+ | LinkedIn, Substack `Comprador` / `Procurement Garage` audience, INBRASC / Fórum COMPRAR members | Inbound catcher; feeds Tier 1 over time |

**Blocked until Tier 0 closes a paid customer**: any public naming (case studies, logos, press). Decision C5 mandate.

---

## 3. Outbound channels (priority)

| P# | Channel | Owner | Cadence | Notes |
|----|---------|-------|---------|-------|
| P0 | Rhauane warm network + referrals | Rhauane | Weekly touch; SPIN discovery by persona | Already documented as P0 in PROJECT.md — carries over |
| P0.5 | Named-account outbound on Tier 1 | Thiago + Rhauane | 20–30 touches / week | NEW per C5 — opens with the enterprise landing narrative |
| P1 | LinkedIn thought leadership | Rhauane + Luiz | 2–3 posts / week | Existing P1 — amplifies Tier 1 touches; use Substack cross-post |
| P2 | TOTVS / SAP ecosystem + Reforma Tributária co-marketing | Post first paid customer | — | Unchanged from PROJECT.md GTM |
| Out of scope (seed stage) | Paid ads, Gartner analyst briefings, international events | — | — | High CAC / low fit for enterprise BR 3–6 month cycle |

---

## 4. Outbound messaging framework

Aligned with Decision C5 (Decision Engine category, Enterprise audience, no performance numbers, no customer claims).

### Opening email (cold — 3-touch sequence)

**Touch 1 — Pain + category hook (PT-BR):**
> Assunto: Compras enterprise + Reforma Tributária — como [EMPRESA] está tratando split payment?
>
> [NOME], tudo bem?
>
> Trabalho com [EMPRESA] enterprise brasileiras no problema de compliance de fornecedor + fluxo de compras. Com IBS/CBS + split payment chegando, empresas de porte como a [EMPRESA] estão tendo que provar saúde fiscal do fornecedor antes do pagamento — sob LGPD.
>
> Wonow é a infraestrutura RegTech que une decisão de fornecedor + risco de terceiros + fluxo de compras em uma decisão justificada, com trilha de auditoria.
>
> Vale 20 minutos pra entender como [EMPRESA] está estruturando isso hoje?
>
> Rhauane / Thiago

**Touch 2 — Regulatory angle (5 days later):**
> CEIS/CNEP automation, QSA cross-reference — exemplo concreto de como outras empresas estão usando pra fechar o gap.

**Touch 3 — Break-up (10 days later):**
> Se o timing não é agora, tudo bem. Posso mandar o diagnóstico que usamos com outras empresas — útil mesmo se não fizermos nada juntos.

**What the copy must NOT say** (C5 mandate):
- "Decisão em <5 min"
- "80% touchless"
- "<120ms P50"
- "ROI em 40 dias"
- Any named customer, Schulz included
- Any specific infra (Neo4j, node counts)

### Discovery call (SPIN-aligned — 30 min)

Persona-specific SPIN pitches live in sales playbook, not public landing (Decision C5 B4 resolution). Thiago owns the 5 persona pitches:
- CFO / Diretor Financeiro — multa fiscal R$314K framing
- Diretor de Compras — maverick spend R$624K framing
- Contas a Pagar — duplicidade R$518K framing
- Fiscal / Controller — Reforma Tributária framing
- Jurídico / Compliance — CEIS/CNEP + LGPD framing

---

## 5. CRM / Pipeline shape

Single-pipeline B2B enterprise, stage names aligned with 3–6 month B2B cycle.

| Stage | Criteria to enter | Typical duration |
|-------|------------------|------------------|
| 1. Target identified | Tier 0/1 account matches ICP filters | — |
| 2. Meeting booked | Response to outreach or referral | 2–4 weeks |
| 3. Discovery done | SPIN pain validated; ≥1 quantified loss line | 1–2 weeks |
| 4. Solution scoped | Scope + modules + integration depth agreed | 2–4 weeks |
| 5. Proposal sent | Commercial proposal + setup plan delivered | 1–2 weeks |
| 6. Legal + security review | LGPD / DPO review, security questionnaire | 4–8 weeks |
| 7. Contract signed | SOW + MSA signed | 1–2 weeks |
| 8. Onboarding | CSV import + compliance baseline + reviewer onboarding | 4–8 weeks |
| 9. Paid + active | Invoice paid, usage active | ongoing |

**CRM tool recommendation (to decide):** HubSpot Starter at seed stage (free-ish, founder-friendly, integrates with LinkedIn). Pipedrive or Attio are alternatives. Salesforce is overkill pre-Series A. **Decision required from founders.**

**Data minimum per account** (LGPD / PROJECT.md posture):
- Company name + CNPJ + revenue bracket + supplier base size + ERP + industry
- Persona names + titles + LinkedIn (no personal data beyond business context)
- Trigger event (why now) — mandatory before stage 2
- Next-step commitment — mandatory to advance a stage

---

## 6. Sales enablement assets (gap list)

Needed to execute outbound but not yet produced:

| Asset | Owner | Status | Priority |
|-------|-------|--------|----------|
| SPIN pitch per persona (5 pieces) | Thiago | TODO | P0 |
| Discovery call script (30 min) | Rhauane + Thiago | TODO | P0 |
| Objection handling sheet (LGPD, data sources, TOTVS integration, pricing, timeline, no customers) | Thiago | TODO | P0 |
| "Diagnóstico de Risco" lead magnet (hidden per C5 B10 — sales-led v1) | Rhauane | Scoped in PROJECT.md > GTM | P1 |
| Commercial proposal template (scope + modules + setup + ACV) | Rhauane + legal | TODO | P0 |
| Security questionnaire response kit (SOC 2 not ready; LGPD + sa-east-1 + retention policy answers) | Luiz | TODO | P1 |
| Pilot pricing playbook (design-partner discount + scope carve) | Rhauane | TODO | P0 |
| Case study template (zero paid customers — activates post first close) | Thiago | TODO | P2 |

---

## 7. Risks specific to enterprise outbound (C5 implied)

| # | Risk | Mitigation |
|---|------|------------|
| 1 | Enterprise buyer rejects "no customer case studies" | Lean on Rhauane's consultancy credibility + founder-led sales signal; offer pilot pricing + reference check post-sign |
| 2 | Enterprise cycle (3–6mo) vs 1.75 FTE capacity | Cap pipeline at 10 active discovery-stage accounts; everything else queued |
| 3 | Security questionnaire gap (SOC 2 not yet) | LEGAL-01..05 hardening path exists in PROJECT.md; answer with sa-east-1 + LGPD retention + audit trail posture |
| 4 | Enterprise expects feature-parity with Zip/Coupa/Ariba | Decision C5 resolves by framing Wonow as Decision Engine (RegTech infra), not S2P suite competitor; feature-parity disavowal is explicit |
| 5 | Scope creep during discovery (ambitious RFP-style asks) | Lock Milestone v2.0 Supplier-First Wedge MVP as delivery scope; Intake/AP/full P2P require separate commercial discussion |

---

## 8. Open decisions (founder input required)

| # | Decision | Recommendation | Owner |
|---|----------|---------------|-------|
| O1 | CRM tool (HubSpot / Pipedrive / Attio / other) | HubSpot Starter at seed | Rhauane |
| O2 | Outbound tooling (Apollo / Lemlist / manual LinkedIn) | Manual Tier 0 + LinkedIn Sales Navigator for Tier 1; no mass-email tooling at seed (protects deliverability + LGPD posture) | Thiago |
| O3 | Pilot pricing posture (discount vs full ACV with success credit) | Full ACV + 90-day success credit clause; preserves price anchor | Rhauane |
| O4 | When does "Diagnóstico de Risco" lead magnet go public | Post first paid customer OR post-Phase 7 Compliance Rules Engine validation — whichever comes first | Rhauane |
| O5 | Does Wonow run a monthly "Compliance + Reforma Tributária" webinar pre-customer? | Yes — P1 content engine amplifies outbound and earns email list for retargeting | Rhauane + Thiago |

---

## 9. First 30 days — suggested execution plan

1. **Week 1** — Founders lock decisions O1–O5. Rhauane builds Tier 0 list (3–5 accounts).
2. **Week 1–2** — Thiago builds 5 SPIN pitches + discovery script + objection sheet. Luiz preps security questionnaire kit.
3. **Week 2** — CRM stood up. Tier 0 outreach begins.
4. **Week 3** — Thiago builds Tier 1 list (40–60 accounts) from Tier 0 adjacencies + INBRASC.
5. **Week 3–4** — Tier 1 outbound begins. Rhauane maintains LinkedIn cadence 2–3 posts/week.
6. **End of Week 4** — Review: meetings booked, discoveries done, pain validated. Decide whether to scale Tier 1 or tighten ICP filters.

---

**Canonical anchor:** all public messaging derived from this doc must respect Decision C5 constraints (no performance numbers, no customer claims, no technical architecture detail, Decision Engine category, Enterprise audience, Supplier-First wedge as proof surface). Violations of C5 in outbound copy must be corrected and the divergence logged in `.planning/PROJECT.md` rather than silently shipped.
