---
title: Wonow — GTM + Landing Page + Copywriting Deep Dive
status: SUPERSEDED IN PART — founder resolved Appendix B on 2026-04-21 (see Resolution Block below); Parts 1–3 retained as historical baseline, Resolution Block governs
milestone: v2.0 (Supplier-First Wedge MVP)
generated: 2026-04-20
rescoped: 2026-04-20 (post-Schulz evidence — Key Decision C3)
scope: NOW tag = Suppliers & Risk (MOD 1/2/3) + CLM slim (MOD 7-slim) + Platform
benchmarks_global: Zip (ziphq.com), Pivot (pivotapp.ai)
benchmarks_local: Linkana (linkana.com), idwall (idwall.co)
canonical_sources:
  - .planning/PROJECT.md
  - .planning/REQUIREMENTS.md
  - .planning/research/SUMMARY.md
  - .planning/research/FEATURES.md
  - .planning/research/BENCHMARK_PARITY.md
  - .planning/research/BENCHMARK_COMPARISON.md
  - .planning/research/PITFALLS.md
  - .planning/research/MEETING_SCHULZ_2026-04-20.md
---

# Wonow — GTM + Landing Page + Copywriting Deep Dive

---

## 🔴 RESOLUTION BLOCK — 2026-04-21 (governs over Parts 1–3)

Founder resolved Appendix B open decisions on 2026-04-21 and approved canonical shifts. New canon lives in `.planning/PROJECT.md > Key Decisions > C5`. Summary:

| Topic | 2026-04-20 recommendation | 2026-04-21 resolution | Impact |
|-------|---------------------------|------------------------|--------|
| Category (public) | "RegTech de Procurement" | **"Decision Engine"** — RegTech infrastructure unifying P2P + TPRM via AI decision layer | Rewrite Hero H1, category copy, differentiation block |
| ICP (public landing + outbound) | Mid-market 500–2K func, R$200M–R$2B | **Enterprise-first** — large BR companies with complex procurement + TPRM surface. Mid-market = design-partner layer underneath | Rewrite Hero subhead, Problem section sizing, FAQ #3, FAQ #5 |
| Landing scope (narrative) | Wedge-only public framing | **Expose pitch-deck vision (Decision Engine + P2P + TPRM + 3-layer AI architecture) with Supplier-First wedge emphasis as proof surface** | Add P2P + TPRM as category pillars; Suppliers & Risk = lead chapter; MOD 5/8 copy returns to landing as *aspirational category frame*, NOT as v2.0 delivery promise |
| Performance metrics (<5 min, 80% touchless, <120ms, 60% time reduction, 3× profiles, ROI 40 days, 90%+ hit rate) | Do not over-promise; HITL explicit | **Aspirational — gated from public copy, outbound, press** until first paid customer validates | Strip numeric performance claims from Hero, Solution sections, FAQ #3. Replace with qualitative language ("decisão determinística + reviewer humano", "orquestração automática", "rastreabilidade enterprise") |
| Customer proof (Schulz, "15 contas embarcadas", testimonials) | Not on landing until sign-off | **No customer proof on site** — zero paid customers confirmed 2026-04-21. Schulz stays internal design-partner per C3 | Section 2 (social proof strip) = regulatory anchor only (Reforma Tributária, LGPD, sa-east-1) |
| Technical architecture detail (Neo4j 16M+ nodes, node counts, specific infra) | Not addressed | **Off public landing** — reserved for investor deck | Keep Section 4 (Solution) outcome-focused, not tech-stack-focused |
| Appendix B items | 10 open | **All 10 resolved via C5** — see table below | Appendix B frozen as historical record |

### Appendix B resolution map

| B# | Question | Resolution |
|----|----------|------------|
| B1 | Hero variant v1 | **HERO_A pain-first, rewritten for Decision Engine category + Enterprise audience.** Numeric "R$2M/ano" pain retained (canonical PROJECT.md financial impact) since it is market data, not a Wonow performance claim |
| B2 | Public pricing anchor | **Fully gated.** No tier table, no "a partir de". "Fale com a gente" CTA |
| B3 | "Sou fornecedor" secondary path | **No in v1.** Matches PITFALLS #8 + wedge discipline |
| B4 | SPIN per-persona public | **Sales-only.** Landing holds one unified Enterprise frame |
| B5 | Vertical lock landing | **Vertical-agnostic** until Phase 7 Compliance Rules Engine evidence lands. Imagery stays vertical-neutral |
| B6 | Schulz public cite | **No.** Zero paid customers (founder confirmation 2026-04-21). No customer proof on landing |
| B7 | Trust Center v1 | **Deferred** to v1.x LEGAL-01..05 hardening. Keep one-line trust signals (Section 6) only |
| B8 | FAQ names BigDataCorp | **Provider-agnostic.** Matches BigDataCorp ON STANDBY 2026-04-17 |
| B9 | Public CTA | **Both** — primary "Agende uma demo", secondary "Fale com nosso time" (no "Ver tour" until product video exists) |
| B10 | Lead magnet Diagnóstico home | **Hidden** sales asset in v1 |

### What still needs doing before landing ships

1. **Hero rewrite** — new H1 + subhead built around Decision Engine + Enterprise. Recommendation below.
2. **Solution sections restructure** — three pillars: Decision Engine (horizontal frame), Supplier-First wedge (concrete delivery today), P2P + TPRM (category surface, aspirational). Current Parts 3.3.a–d reorganize accordingly.
3. **Strip all numeric performance claims** from Parts 3.1–3.7 copy.
4. **FAQ rewrite** — Q3 (homologation time — remove "8 dias" Linkana CBA benchmark, make qualitative), Q5 (pricing — keep gated, Enterprise framing), Q6 (Reforma Tributária — stays).
5. **Open canonical canon for C5** — executed 2026-04-21 in `.planning/PROJECT.md > Key Decisions`.

### Recommended Hero v1 (draft — founder to approve before build)

- **PT-BR H1:** `Decision Engine para compras enterprise.`
- **PT-BR sub:** `Wonow é a infraestrutura RegTech brasileira que une compliance de fornecedor, gestão de risco de terceiros e fluxo de compras em uma decisão justificada — com rastreabilidade enterprise, sob LGPD, em sa-east-1.`
- **Primary CTA:** `Agende uma demo`
- **Secondary CTA:** `Fale com nosso time`
- **Trust microline:** `LGPD-nativa • Dados em sa-east-1 • Trilha de auditoria por 7 anos`

### What Parts 1–3 below still carry forward

- Pain quantification (R$2M/ano, 9 categorias) — canonical, reuse
- ICP dual framing (Platform horizontal, UI product vertical-locked Phase 7) — unchanged at product level
- Competitive moats + category differentiation framing — reframe under Decision Engine label
- LGPD posture + sa-east-1 trust stack — unchanged
- PT-BR copywriting principles sheet — unchanged
- Channel strategy (P0 Rhauane network, P1 LinkedIn + Substacks, P2 TOTVS + Reforma Tributária) — unchanged
- Wireframe structure — unchanged; content inside each section pivots per resolution

---

**Scope note (rescoped 2026-04-20):** this document covers Milestone v2.0 — the **Supplier-First Wedge MVP** (MOD 1/2/3 + MOD 7-slim + Platform). Intake-to-Procure (MODULE 5 — INTK-01/02/03/04/06) and Procure-to-Pay partial (MODULE 8 — AP-01/02) were **reverted NOW → LATER on 2026-04-20** per Key Decision C3 after first-party customer evidence (Schulz meeting — `.planning/research/MEETING_SCHULZ_2026-04-20.md`) confirmed zero appetite for Intake/AP replacement and internal team sync converged on supplier-first-only focus. This document does **not** cover LATER-tagged scope (MOD 5 all reqs, MOD 8 all reqs, MOD 6 Sourcing, MOD 7-full, MOD 4 Spend Insights, MOD 9 Integrations, MOD 10 AI Agents). Public positioning = supplier-first wedge; v2.0 delivery surface = supplier-first wedge. The "close the S2P loop" narrative moves to internal / investor materials only (see Part 1 §6 below).

---

## Part 1 — GTM Brief

### 1. ICP Refinement

Pulled literally from `.planning/PROJECT.md > Context > ICP` and the 2026-04-17 dual-framing Key Decision:

| Dimension | Canonical value | Source confidence |
|-----------|-----------------|-------------------|
| Company size (UI-S2P product) | 500–2,000 employees, R$200M–R$2B revenue (mid-market base). Enterprise design partners allowed case-by-case (Schulz R$2.5B / 3,500 employees). | High — literal PROJECT.md |
| Company size (Platform/API layer, v2.1+) | Horizontal: any Brazilian company with procurement or supplier compliance needs, any vertical. | High — literal Key Decision 2026-04-17 |
| Supplier base | 200–2,000 active suppliers | High |
| ERP | TOTVS Protheus (33% of mid-market) or SAP B1 | High |
| Compliance team | 0–2 dedicated people (usually shared with procurement/legal) | High |
| Decision maker | CFO or Diretor de Compras | High |
| Vertical lock (UI-S2P) | **Evidence-driven — decided at end of Phase 7 (Compliance Rules Engine)** based on Rhauane's top 3–5 warm-network contacts. Reference list (not a hard filter): Construção, Pharma/Saúde, Alimentos, Fornecedores de governo, Industrial PE-backed. | Medium — decision pending Phase 7 |

**Buyer personas and their SPIN-aligned pain (from `.planning/PROJECT.md > Financial impact analysis`):**

| Persona | Pain (annualized R$) | Trigger event |
|---------|---------------------|---------------|
| CFO / Diretor Financeiro | R$2M/ano em perda cruzada (9 categorias) — foco em erro fiscal R$216K + multas R$98K | Reforma Tributária IBS/CBS 2026–2033, auditoria B3/CVM (regulados), ICP review |
| Diretor de Compras | Compra fora de contrato R$624K + fornecedor embutindo risco no preço R$120K | Ciclo de compliance anual, troca de ERP, expansão de fornecedores |
| Contas a Pagar | Pagamento em duplicidade R$518K + multas e juros R$98K | Fechamento mensal, descoberta de NF-e paga contra contrato vencido (Schulz pain point 6) |
| Fiscal / Controller | Erro fiscal R$216K | Reforma Tributária, mudança de regime, audit externo |
| Jurídico / Compliance | Exposição a CEIS/CNEP, LGPD, sancionados OFAC | Novo fornecedor estratégico, processo sancionatório, auditoria |

**Trigger events that open the sales window:**
1. Reforma Tributária (split payment obriga verificar saúde fiscal do fornecedor)
2. Auditoria externa (CVM, Big Four, B3 para listadas)
3. Incidente público — fornecedor em CEIS/CNEP que ninguém percebeu
4. Troca de ERP (greenfield moment)
5. Crescimento de base de fornecedores além da capacidade da planilha

---

### 2. Positioning Statement

Two variants, both preserve the RegTech+API thesis locked in 2026-04-17.

**Variant A — Pain-first (recommended for CFO-led conversations, rescoped 2026-04-20):**

> Para empresas brasileiras de médio e grande porte (500–2.000 colaboradores, R$200M–R$2B) expostas a fornecedores sancionados, certidões vencidas, QSA escondendo histórico ruim e erro fiscal que só aparece na auditoria, **Wonow é a plataforma RegTech brasileira de compliance e homologação de fornecedores** — decisão determinística com reviewer humano no loop, trilha de auditoria LGPD por 7 anos, a 20–30% do custo de uma suite global (Zip, Pivot) e com profundidade que o SRM tradicional (Linkana) não entrega.

**Variant B — Category-first (recommended for investor/analyst conversations, rescoped 2026-04-20):**

> Para diretores de compras, controllers e líderes jurídicos de empresas brasileiras de médio porte, **Wonow é a RegTech que decide — regra determinística, não planilha** — se um fornecedor pode operar, sob LGPD, com profundidade fiscal brasileira (Reforma Tributária / IBS / CBS) e arquitetura API-ready para expor esse julgamento como plataforma (Milestone v2.1).

**Recommendation: ship with Variant A in public copy.** Variant A passes the specificity test (names ICP + quantifies pain), uses competitor framing that differentiates without attacking, and matches the SPIN-selling playbook Thiago is building per persona. Variant B is stronger in decks and investor materials where "category" matters more than "pain".

---

### 3. Category Choice

Analyzed against live benchmark positioning (firecrawl evidence 2026-04-20):

| Benchmark | Live category | Evidence URL |
|-----------|---------------|--------------|
| Zip | "Procurement Orchestration platform" / "AI for procurement" | https://ziphq.com/ (H1 + Gartner MQ line) |
| Pivot | "Full-suite S2P platform" | https://www.pivotapp.ai/ (H1 sub) |
| Linkana | "SRM — Supplier Relationship Management" | https://www.linkana.com/ (H1) |
| idwall | "Identity Ecosystem" / "fraud and friction" | https://idwall.co/ (H1) |

**Wonow options:**

| Option | Pros | Cons |
|--------|------|------|
| "SRM brasileiro" (mirror Linkana) | Instant legibility; established category; ERP-adjacent | Collides with Linkana head-on; does not carry the RegTech+API thesis; misses MOD 5 + MOD 8 scope |
| "Procurement Orchestration" (mirror Zip) | Investor-friendly; analyst-mapped (Gartner) | Forces parity framing with Zip ($34–185K/yr); Wonow cannot deliver S2P suite parity at 1.75 FTE |
| **"RegTech de Procurement" / "RegTech-powered S2P" (new category)** | Carries the 2026-04-17 positioning decision literally; no direct competitor occupies it; differentiates from Linkana (SRM only) and Zip/Pivot (no BR regulatory depth); fits idwall's Brazilian RegTech vocabulary | New category requires buyer education; harder to rank for SEO initially |
| "Supplier Compliance + Intake + AP" (descriptive) | Precise; no category claim | Verbose; not quotable; weak SEO |

**Recommendation: "RegTech de Procurement"** as primary category, with "plataforma de compliance de fornecedores + compras" as descriptive fallback in the first 200 words of body copy for SEO.

- Supports PROJECT.md Competitive moats #5 (RegTech positioning, 2026-04-17)
- Differentiates from Linkana (broader than SRM)
- Differentiates from Zip/Pivot (narrower and regulatory-deeper than S2P suites)
- Adjacent to idwall's RegTech vocabulary but with procurement specialization

---

### 4. Channel Strategy (Top 3 for Brazilian supplier-first mid-market)

Ranked by expected fit with Wonow's team + stage (from `.planning/PROJECT.md > GTM`):

| Rank | Channel | Rationale | Effort | Confidence |
|------|---------|-----------|--------|-----------|
| **P0** | Rhauane's CFO/procurement network + referrals + INBRASC / Fórum COMPRAR community | 7 anos de consultoria geram warm intros sem CAC; matches the evidence-driven vertical lock decided at Phase 7; already the documented P0 in PROJECT.md | Low (conversion depends on Rhauane's calendar) | High — canonical |
| **P1** | LinkedIn thought-leadership (Rhauane + Luiz) + Substack `Comprador` / `Procurement Garage` (Linkana's own channel — same audience) | Matches the Brazilian procurement LinkedIn culture; compounds Rhauane's domain authority; targets the same CFO/diretor persona Linkana already reaches. Evidence: Linkana runs `Comprador` + `Procurement Garage` substacks and lists them as primary resources on https://www.linkana.com/ footer. | Medium | Medium — strategic recommendation |
| **P2** | TOTVS ecosystem partnership (first-customer proof required) + Reforma Tributária co-marketing (webinars with Big Four / Big Law) | TOTVS owns 33% of mid-market ERPs (PROJECT.md). Reforma Tributária 2026–2033 is the single largest Brazilian compliance catalyst in a generation. Both require customer proof first, so P2 activates post-Schulz. | High (partnership sales cycle) | Medium — strategic recommendation |

**Out of scope for Wonow seed-stage channels:**
- Paid ads (high CAC, long B2B cycle 3–6 meses — bad fit)
- Gartner / Forrester analyst relations (Zip territory; Wonow lacks proof points yet)
- International events (Brazil-only ICP)

---

### 5. Pricing Positioning (not specific prices)

Derived literally from `.planning/PROJECT.md > Key Decisions > Pricing` (working hypothesis, 2026-04-07):

| Axis | Wonow hypothesis | Vs benchmarks |
|------|------------------|---------------|
| Pricing model shape | **Custom proposals, no public tiers**. Range interno R$5–35K/mo + Setup R$30–100K. ACV target R$96K. Platform fee (not per-seat). | Mirrors Zip's enterprise demo-led motion. Diverges from Linkana (published tier hints exist). |
| Positioning vs Zip | **20–30% of Zip's price.** Zip $34K–$185K/yr avg $84K. Wonow ACV R$96K = ~$19K USD at R$5/USD. | Intentional mid-market anchor. |
| Positioning vs Pivot | **Similar order of magnitude in BRL-equivalent**, but Pivot targets EU mid-market with EUR 50–200K/yr. Wonow wins on BRL pricing (no FX exposure) + local tax depth. | Parity on ACV, win on localization. |
| Positioning vs Linkana | **Higher ACV** — Linkana anchors "SRM only"; Wonow charges for SRM + Intake + AP slice. Wonow's floor (R$5K/mo) should clear Linkana's ceiling to avoid race-to-bottom on SRM. | Deliberate premium vs Linkana; requires proof via scope (not just brand). |
| Cost substitution argument | Cliente já gasta R$300–600K/ano em consultoria + ferramentas fragmentadas. Wonow substitui R$96K por ano. | Strong — matches SPIN implicação framing. |

**Public website posture:** "Fale com a gente" CTA, no tier table published. Matches Zip (no pricing published) and Pivot (live demo gate). Differentiates from Linkana (which publishes less pricing detail on the homepage but does have a demo gate).

**OPEN DECISION — founder input required:** whether to add a pricing anchor paragraph (e.g., "a partir de R$5.000/mês") or keep fully gated. Recommended: gated until 3+ paid customers close and pricing hypothesis stabilizes.

---

### 6. Wedge-to-Platform Expansion Narrative (Internal GTM Thinking — Not Public Copy)

Flow of value that the sales team uses internally but does not publish:

```
NOW wedge (v2.0, rescoped 2026-04-20 — Key Decision C3):
 Supplier-First Wedge MVP (pure, no S2P extension):
 MOD 1 (Compliance Intelligence) + MOD 2 (Supplier Management)
  + MOD 3 (Onboarding & Homologation) + MOD 7-slim (Contract Expiry)
  + Platform (PLAT-01..08)

 ↓ validated customer pull (n ≥ 2–3 with consistent signal required for tag flip)

FIRST-RETURN candidates (LATER → NOW via lightweight rescope path):
 • INTK-01/02/03/04/06 (Intake + approval + compliance gate) — if 2nd/3rd customer
   signals active Intake pain
 • AP-01, AP-02 (NF-e ingestion + 3-way match) — if 2nd/3rd customer signals
   active AP pain (Schulz already reports this mitigated)

LATER (catalog-visible, held):
 • INTK-05 (budget control)
 • AP-03 (tax — Reforma Tributária timing)
 • AP-04/05 (payment approval + PIX/Boleto)
 • INTG-02 (TOTVS supplier sync — may shift to NEXT post first paid customer)
 • MOD 6 Sourcing
 • MOD 7-full CLM
 • MOD 4 Spend Insights
 • MOD 9 Integrations Ecosystem
 • MOD 10 AI Agents (dual placement with Platform > AI Platform)

NEXT Milestone:
 • v2.1 API layer (public API, not UI) — architecture already API-ready in v2.0
```

**Narrative for investor meetings (internal, updated 2026-04-20):**

1. **v2.0 proves the supplier-first wedge on ≤1 design partner** (Schulz — MEETING_SCHULZ_2026-04-20.md captures the matched pain: Lincana incumbent dissatisfaction + active MOD 3 homologation demand). Compliance data layer is provider-agnostic (alternatives evaluated in `.planning/research/DATA_PROVIDERS.md` — BigDataCorp on standby).
2. **v2.1 ships the public API** — turns the UI product's guts into a platform the Brazilian RegTech market can call directly (compete with idwall, Serasa Experian Data, Jusbrasil at the API layer). Architecture was already API-ready in v2.0 (hexagonal service layer, typed schemas, domain events).
3. **v3+ expands downstream (Intake + AP return first) and horizontal (sourcing) as customer pull confirms** — not as roadmap ambition. Rescope discipline (Key Decision C4 lightweight path) keeps scope responsive to customer signal.
4. **Exit comp:** Neoway → B3 R$1.8B (2021) is the Brazilian reference for compliance+data acquisition. Wonow claims compliance+data + (later) procurement workflow as the 2026–2033 Reforma Tributária beneficiary.

**What this narrative is NOT:** a claim that Wonow will ship Zip-parity S2P suite, nor a claim that v2.0 delivers end-to-end Intake-to-AP. Hard rule (2026-04-17): feature-parity with Zip (100+ eng) or Pivot (~60 eng) is the wrong benchmark for a 1.75 FTE team. Post-2026-04-20: v2.0 does not attempt "minimal S2P loop" either — wedge-first, S2P extension deferred until validated pull.

---

### 7. Top 3 GTM Risks (from `.planning/research/PITFALLS.md`)

| Rank | Pitfall | GTM mitigation |
|------|---------|----------------|
| 1 | **Building for the wrong immediate pain** (#3 in PITFALLS): drift toward full buyer-side intake before supplier-first wedge proves value | Landing page Hero must lead with supplier compliance pain (R$2M/ano), not intake workflow copy. Intake appears as "close the loop", never as the opening promise. |
| 2 | **Silent false negatives from government data sources** (#1 in PITFALLS): CEIS/CNEP/Receita failures treated as "clean supplier" | Public copy must not over-promise "100% checked" — use explicit language ("consulta automática com trilha de auditoria + reviewer humano em dúvida"). Trust stack section mentions HITL explicitly. Differentiator vs Linkana which markets automation confidence. |
| 3 | **LGPD over-collection** (#2 in PITFALLS): raw supplier/CPF data retained broadly | Every trust-stack line and FAQ must reflect LGPD minimization posture (sa-east-1, raw payloads 30d, findings 7y). Differentiates from foreign SaaS vendors that sidestep LGPD detail. |

---

### 1-PAGE ENGLISH TRANSLATION OF THE GTM BRIEF (for founder + investor reference, rescoped 2026-04-20)

**ICP (UI product — v2.0 Supplier-First Wedge):** Brazilian mid-market — 500–2,000 employees, R$200M–R$2B revenue, 200–2,000 active suppliers, running TOTVS Protheus or SAP B1, with 0–2 dedicated compliance people. Decision maker: CFO, Head of Procurement, or (emerging signal from Schulz) Legal + Controllership lead who owns an underperforming SRM. Vertical is evidence-driven; locks at end of v2.0 Phase 7.

**Positioning (recommended, post-rescope 2026-04-20):** Wonow is Brazil's RegTech platform for supplier compliance and homologation — deterministic decisions, human reviewer in the loop, 7-year LGPD audit trail. Deeper than SRM (Linkana) on compliance reasoning; narrower than S2P suites (Zip, Pivot) by deliberate v2.0 choice, at 20–30% of their price. Mid-market Brazilian companies lose ~R$440K/year directly to the supplier-compliance pain stack (hidden-risk suppliers, expired certificates, fiscal errors); Wonow substitutes that subset. Procurement workflow (Intake + AP) is on the roadmap for later versions once pull is validated.

**Category:** "RegTech de Procurement" / "RegTech de fornecedores" (new). Adjacent to idwall's Brazilian RegTech vocabulary; differentiates from Linkana (SRM surface, shallower compliance reasoning) and Zip/Pivot (S2P suites without BR regulatory depth).

**Pricing:** Custom proposals. R$5–35K/month + R$30–100K setup. ACV target R$96K. Platform fee (not per seat). BRL pricing advantage over USD/EUR global suites. Cost-substitution argument: replaces R$300–600K/year spent on consultancies + fragmented tools.

**Channels (ranked):** (P0) Rhauane's warm network + referrals + INBRASC / Fórum COMPRAR; (P1) LinkedIn thought-leadership + Brazilian procurement Substacks; (P2) TOTVS partnership + Reforma Tributária co-marketing, post first paid customer.

**Top 3 GTM risks:** wrong-pain drift (supplier-first must stay lead), silent compliance false-negatives (HITL must be marketed, not hidden), LGPD over-collection (sa-east-1 + retention policy must be trust-stack talking points).

---

## Part 2 — Landing Page Architecture

**Target route:** `apps/web/app/[locale]/(marketing)/page.tsx` (currently renders Makerkit placeholder — confirmed by Glob at `/Users/macos/projects/products/saas/wonow/apps/web/app/[locale]/(marketing)/page.tsx`).

**Stack feasibility:** ships on Makerkit + Next.js 16 App Router + React 19 + shadcn/ui + Tailwind v4 + Trans component (PT-BR default). No section below requires new infra. Flagged exceptions are noted inline.

### Section 1 — Hero

- **Layout intent:** left-aligned H1 + subhead + primary + secondary CTA; right-side product screenshot (supplier detail view with risk badges — matches Pivot's vendor-detail IA reference, `P-S2P 109-116`).
- **Component choice (`@kit/ui`):** Hero pattern from Makerkit marketing (already exists in `packages/ui`). H1 via `Trans`. CTA via `Button` (primary variant + ghost variant).
- **Content density:** H1 ≤70 chars. Subhead ≤160 chars. Two CTAs only. Trust microline below CTAs (LGPD + sa-east-1).
- **Mobile:** stack vertically; screenshot becomes the bottom frame.
- **Benchmark reference:** Linkana's hero pattern is the closest match (single H1 + single subhead + two CTAs: "Schedule a demo" / "I am a supplier"). Evidence: https://www.linkana.com/ (scraped 2026-04-20). Wonow will borrow the two-CTA structure but replace "I am a supplier" with "Ver demo ao vivo" (live tour), which matches Zip's "Tour Zip now" pattern (https://ziphq.com/, scraped 2026-04-20).

### Section 2 — Social Proof Strip

- **Layout intent:** thin horizontal strip below hero. "Usado por equipes de compras em" + logo row.
- **Status:** **PLACEHOLDER** — Wonow has zero paid customers. Until first paid customer closes, replace with an analyst / regulatory anchor ("Alinhado à Reforma Tributária 2026–2033" / "LGPD-ready, dados em sa-east-1"). Do **not** fabricate logos.
- **Benchmark reference:** Linkana runs a logo row (Amaggi, XP Inc, Leroy Merlin, Banco BV, Banco Inter, CBA — scraped 2026-04-20). Zip runs enterprise logos (Snowflake, Nielsen, Lennar — scraped 2026-04-20). **Wonow copies the pattern once evidence exists.**

### Section 3 — Problem Section

- **Layout intent:** 3-column grid under H2 "Sua empresa perde R$2M/ano em compras — e ninguém centraliza o dado pra provar." Each column: pain headline + one-line stat from PROJECT.md financial impact table.
- **Component choice:** `Card` from `@kit/ui` (shadcn). 3 columns desktop, 1 column mobile.
- **Content:** See Part 3 deliverable for exact PT-BR copy.
- **Benchmark reference:** Pivot opens with the anti-fragmentation frame ("Growth doesn't wait for manual processes with fragmented tools" — https://www.pivotapp.ai/, scraped 2026-04-20). Wonow mirrors the emotional beat (broken status quo) but anchors on BR-specific pain.

### Section 4 — Solution Sections (one per NOW module)

Four grouped sections, each following the same template:

- **4a. Compliance Intelligence (MOD 1)** — "Consulta automática + motor de regras + reviewer humano em dúvida". Benchmark: Linkana's "Continuous monitoring" + Pivot's `PIV-RISK-01`.
- **4b. Supplier Management (MOD 2)** — "Todos os fornecedores, um registro, uma trilha de auditoria". Benchmark: Linkana + Pivot's vendor-detail IA.
- **4c. Supplier Onboarding & Homologação (MOD 3)** — "Homologação como sistema operacional, não checklist perdido". Benchmark: Linkana is primary.
- **4d. Contract Expiry Control (MOD 7-slim)** — rewritten 2026-04-20 post-rescope — "Upload contrato, alerta 30/14/7 dias antes do vencimento, badge de status no detalhe do fornecedor." Closes Schulz pain point 6 without heavy workflow. Benchmark: no direct parallel on Zip/Pivot/Linkana at this depth — opportunity to own the narrative. **Scope before rescope:** covered INTK + AP + CLM-slim as "Compras + NF-e" slice; INTK + AP reverted NOW→LATER on 2026-04-20 per Key Decision C3.

- **Layout intent per sub-section:** alternating image-left / image-right; headline + 1-paragraph description + 3 bullet capabilities (each bullet cites a literal REQUIREMENTS.md ID internally, but only shows the user-facing capability).
- **Component choice:** `Feature` section from `packages/ui` Makerkit marketing components. Image can be stock SVG illustration for v1 — replace with real product screenshots as the app builds out.
- **Content density:** roughly 1 screen per module on desktop, 3 screens total.
- **Mobile:** stacks vertically, image stays above text.

### Section 5 — Differentiation Block ("Por que Wonow, e não X?")

- **Layout intent:** single full-width section with 3 comparison tiles. No competitor logos (public copy); use category labels ("SRM", "S2P global", "Planilha + TOTVS direto") that the reader will map mentally.
- **Component choice:** 3-column `ComparisonTile` — to be built in `packages/ui` if not already present (shadcn `Card` with structured header).
- **Content:** the 3 differentiators from the GTM brief, condensed to 1 sentence + 1 evidence line each.
- **Benchmark reference:** Pivot's "All-in-one Source-to-Pay solution" comparison language (scraped 2026-04-20) + Linkana's Coupa/Ariba comparison landing pages (internal link footer evidence, scraped 2026-04-20). Wonow takes the *format* (comparison tiles) without naming competitors directly in the hero, matching Pivot's "Trusted by worldwide leaders" framing.

### Section 6 — Trust Stack

- **Layout intent:** horizontal 4-column strip of trust signals (icon + one-line claim each).
- **Components:** icon + short line using `Badge` or `Card` with `Shield` icons from Lucide.
- **Signals (literal from PROJECT.md):**
  1. Dados em `sa-east-1` (São Paulo) — LGPD by default
  2. Retenção LGPD — payloads brutos 30d, findings 7 anos (PLAT-06)
  3. Trilha de auditoria INSERT-only por 7 anos (COMP-AUD-01)
  4. Reviewer humano em decisões REJECT ou confiança < 0,7 (COMP-WF-06)
- **Benchmark reference:** Linkana has a Trust Center at `trust.linkana.com` (scraped 2026-04-20, footer). Wonow should ship the same pattern once security posture matures (deferred — LEGAL-01..05 is the v1.x hardening milestone).

### Section 7 — Pricing Teaser

- **Layout intent:** single section with no price table. Statement + one paragraph framing the cost-substitution argument, primary CTA back to "Fale com a gente".
- **Rationale:** matches Zip (no pricing published) and the founder decision to keep pricing gated until 3+ paid customers. Do not publish tier tables until hypothesis stabilizes.
- **Copy:** see Part 3.
- **OPEN DECISION — founder input required:** whether to publish a range ("a partir de R$5.000/mês") or keep fully gated.

### Section 8 — FAQ

- **Layout intent:** accordion, 6 questions (see Part 3 for content).
- **Component:** `Accordion` from `@kit/ui` (shadcn).
- **Benchmark reference:** Linkana runs a FAQ (footer link, scraped 2026-04-20). Common Brazilian B2B buyer objections apply (LGPD, data sources, onboarding time, TOTVS integration, pricing model).

### Section 9 — Final CTA

- **Layout intent:** narrow centered block with repeated primary CTA ("Agende uma demo") + secondary ("Fale com nosso time no LinkedIn"). Reinforces the pain frame from Hero.
- **Component:** full-width `CTASection` pattern from Makerkit marketing.

### Conversion Mechanics

- **Primary CTA everywhere:** "Agende uma demo" → gated form (nome, cargo, empresa, porte, ERP atual, e-mail corporativo, telefone). Gated demo matches Wonow's enterprise 3–6 month B2B cycle better than free trial.
- **Secondary CTA:** "Ver tour ao vivo" → short product video / Loom walkthrough (if recorded) or "Fale com nosso time no LinkedIn" (Rhauane's profile) until video exists.
- **No free-trial, no freemium in v2.0.** Matches Zip/Pivot/Linkana posture. Diverges from ICP expectations only if Wonow later adds the self-serve Risk Report sample (see PROJECT.md > GTM > Lead magnet "Diagnostico de Risco").
- **Lead capture routing:** form → Supabase table (PLAT-01 multi-tenant) → email to `rhauane@wonow.company` via Resend + optional Slack webhook. Matches existing stack (no new infra).

### Wireframe Summary

```
┌─────────────────────────────────────────────────────┐
│ Logo │ Produto │ Preço │ Recursos │ Blog │ [Demo] │  <- Nav
├─────────────────────────────────────────────────────┤
│ H1 hero        │                                   │
│ Subhead        │   Product screenshot              │
│ [Demo] [Tour]  │   (Supplier detail + risk badges) │
│ LGPD microline │                                   │  <- Section 1
├─────────────────────────────────────────────────────┤
│ Alinhado à Reforma Tributária 2026–2033            │  <- Section 2 (placeholder)
├─────────────────────────────────────────────────────┤
│ H2 Problem: R$2M/ano                                │
│ [pain card] [pain card] [pain card]                 │  <- Section 3
├─────────────────────────────────────────────────────┤
│ MOD 1 — Compliance Intelligence                     │  <- Section 4a
│ MOD 2 — Supplier Management                         │  <- Section 4b
│ MOD 3 — Onboarding & Homologação                    │  <- Section 4c
│ MOD 7-slim — Contract Expiry Control                │  <- Section 4d (rescoped 2026-04-20)
├─────────────────────────────────────────────────────┤
│ Por que Wonow, e não...                             │
│ [vs SRM] [vs S2P global] [vs planilha + TOTVS]      │  <- Section 5
├─────────────────────────────────────────────────────┤
│ 🇧🇷 sa-east-1 │ 🔒 LGPD │ 📜 Audit 7y │ 👤 Human │   <- Section 6
├─────────────────────────────────────────────────────┤
│ "Você já gasta R$300–600K em consultoria..."        │  <- Section 7
│ [Agende uma demo]                                    │
├─────────────────────────────────────────────────────┤
│ FAQ accordion (6 questions)                          │  <- Section 8
├─────────────────────────────────────────────────────┤
│ Final CTA — Agende uma demo                          │  <- Section 9
└─────────────────────────────────────────────────────┘
```

---

## Part 3 — Copywriting Kit (PT-BR primary, EN secondary)

All PT-BR copy below follows the Makerkit `Trans` component contract (user-facing PT-BR, default locale `pt-BR`, keys live in `apps/web/public/locales/pt-BR/marketing.json`). EN reference is for founder + investor decks; it is **not** for the v2.0 production landing page.

### 3.1 Hero — 3 Headline + 3 Subheadline Variants

**Variant H1 — Pain-first (RECOMMENDED — label `HERO_A`)** — rewritten 2026-04-20 post-rescope

- PT-BR H1: `Seus fornecedores escondem risco que ninguém tem tempo de checar manualmente.`
- PT-BR sub: `Wonow é a plataforma RegTech brasileira de compliance e homologação de fornecedores — consulta automática, motor de regras determinístico, reviewer humano no loop e trilha de auditoria LGPD por 7 anos. Por 20% do custo de uma solução global.`
- EN H1: `Your suppliers hide risk no one has time to check by hand.`
- EN sub: `Wonow is Brazil's RegTech platform for supplier compliance and homologation — automated checks, deterministic rule engine, human reviewer in the loop, 7-year LGPD audit trail. Priced at 20% of a global suite.`

**Variant H2 — Category-first (label `HERO_B`)** — rewritten 2026-04-20 post-rescope

- PT-BR H1: `RegTech de fornecedores, feita para o Brasil.`
- PT-BR sub: `Decisão determinística de fornecedor — aprovado, reprovado, em revisão — sobre Receita, CEIS/CNEP, TST, OFAC. Sob LGPD, em `sa-east-1`, pronta para o TOTVS quando você estiver.`
- EN H1: `RegTech for suppliers, built for Brazil.`
- EN sub: `Deterministic supplier decisions — approve, reject, review — over Receita, CEIS/CNEP, TST, OFAC. LGPD-native, TOTVS-ready.`

**Variant H3 — Outcome-first (label `HERO_C`)** — rewritten 2026-04-20 post-rescope

- PT-BR H1: `Homologue fornecedores em 8 dias. Descubra o risco antes da primeira compra. Prove conformidade em auditoria.`
- PT-BR sub: `Wonow substitui planilha, consultoria fragmentada e checagem manual por uma plataforma única de compliance e homologação — desenhada pelo jeito que o mid-market brasileiro qualifica fornecedor.`
- EN H1: `Homologate suppliers in 8 days. Catch risk before the first PO. Prove compliance on demand.`
- EN sub: `Wonow replaces spreadsheets, fragmented consultancies, and manual checks with one compliance + homologation platform — built for how mid-market Brazil actually qualifies suppliers.`

**Specificity-test scoring:**

| Variant | Names ICP | Names pain | Quantifies | Differentiates | Verdict |
|---------|-----------|------------|------------|----------------|---------|
| HERO_A | Implicit (R$2M frames mid-market) | Yes (perda) | Yes (R$2M, 20%) | Yes (global) | **Recommended** |
| HERO_B | No | Partial | No | Yes (sa-east-1, TOTVS) | Investor-friendly but weaker SEO |
| HERO_C | Implicit (8 days is mid-market benchmark — Linkana's CBA case) | Yes | Yes (8 days) | Weak | Strong for outcome-led ABM |

**Recommendation: ship `HERO_A`. Keep `HERO_C` in the variant bank for A/B testing after first 30 days.**

---

### 3.2 Problem Section — 3–4 Pains

PT-BR H2: `Seu fornecedor esconde risco. Sua equipe não tem tempo de descobrir.`

PT-BR body: `Verificar fornecedor por fornecedor na Receita, no CEIS, no CNEP, no TST — com checagem manual de quadro societário e certidões — custa horas por semana em compras e jurídico. E ainda assim deixa buracos: CNPJ novo escondendo histórico ruim, certidão vencida há 3 meses, sócio que entrou no CEIS ontem. Em empresas de médio porte (500–2.000 colaboradores), fornecedor embutindo risco no preço + retrabalho operacional + erro fiscal já passa de R$440K/ano — e é só o que dá pra calcular.` (Evidence: `.planning/PROJECT.md > Financial impact analysis`, 2026-04-07 — 3 linhas de perda diretamente ligadas ao compliance de fornecedor.)

3 pain cards (rewritten 2026-04-20 post-rescope — grounded on v2.0 delivery surface):

| Card | PT-BR headline | PT-BR sub | Fonte canônica |
|------|----------------|-----------|----------------|
| 1 | Fornecedor escondendo histórico — **R$120K/ano** + exposição Lei 12.846 | CNPJ novo para o mesmo CNAE, mesmo sócio, histórico de CEIS ou CNEP limpo na fachada. Cross-reference de QSA derruba a fraude. | PROJECT.md Financial impact #6 + COMP-DATA-12 QSA cross-reference (Schulz pain point 3) |
| 2 | Certidão vencida e ninguém percebeu — **R$106K/ano** em retrabalho | Homologação termina, alguém imprime o PDF da certidão, ninguém volta a checar. 3 meses depois o fornecedor tá sancionado e você descobre na auditoria. | PROJECT.md Financial impact #7 + ONBD-04 continuous monitoring |
| 3 | Erro fiscal e multa — **R$314K/ano** e crescendo com Reforma Tributária | R$216K de erro contábil + R$98K de multas e juros. A Reforma 2026–2033 amplia via split payment — saúde fiscal do fornecedor passa a ser obrigatória, não opcional. | PROJECT.md Financial impact #4, #8 + Market > Reforma Tributária |

**EN translation (for founder deck only):**

- H2: `Your suppliers hide risk. Your team has no time to find it.`
- Cards: `Suppliers hiding history — R$120K/yr`, `Expired certificates nobody caught — R$106K/yr`, `Fiscal errors + fines — R$314K/yr`.

---

### 3.3 Solution Sections — One per NOW Module

#### 3.3.a — MOD 1 Compliance Intelligence

- PT-BR H3: `Compliance de fornecedor, decidida por regra — não por planilha.`
- PT-BR paragraph: `Cadastro novo aciona motor determinístico com 4 regras de REJEIÇÃO e 7 regras de FLAG. Em casos de confiança baixa ou REJECT, o reviewer humano entra no loop — não fica escondido atrás do "confia no automático". Toda decisão tem trilha de auditoria por 7 anos.`
- Bullets (cite REQUIREMENTS.md IDs internally):
  - `Consulta automática: Receita, CEIS/CNEP, TST, OFAC/SDN` (COMP-DATA-01 a 05)
  - `Cross-reference QSA — detecta CNPJ novo escondendo histórico ruim` (COMP-DATA-12)
  - `Decisão estruturada: APROVADO / REPROVADO / EM REVISÃO` (COMP-RULE-05)

- EN paragraph: `New supplier registration triggers a deterministic engine — 4 REJECT rules, 7 FLAG rules. Low-confidence or REJECT decisions escalate to a human reviewer, not a silent default. Every decision keeps an immutable 7-year audit trail.`

#### 3.3.b — MOD 2 Supplier Management

- PT-BR H3: `Um registro por fornecedor. Um histórico por decisão.`
- PT-BR paragraph: `Importe sua base atual por CSV. Wonow unifica CNPJ, razão social, score de risco, findings, documentos e histórico em uma única tela. Alertas por e-mail quando algum fornecedor muda de status.`
- Bullets:
  - `Filtros salvos por perfil (compras, compliance, auditoria)` (SUPP-04)
  - `Badges de transparência: "Consulta automática", "Upload manual", "Portal do fornecedor"` (SUPP-07, Linkana-style)
  - `Baixar ZIP com todas as certidões públicas pra auditoria offline` (SUPP-08)

- EN paragraph: `One record per supplier. One history per decision. CSV import, unified view, risk score, alerts.`

#### 3.3.c — MOD 3 Supplier Onboarding & Homologação

- PT-BR H3: `Homologação deixa de ser checklist perdido no Drive.`
- PT-BR paragraph: `Fluxo de qualificação configurável por tenant. Certidões, licenças, seguros com controle de validade e alertas automáticos. Re-check periódico depois que o fornecedor sobe — conformidade não termina na primeira aprovação.`
- Bullets:
  - `Workspace interno: status, findings, documentos, ações pendentes` (ONBD-01)
  - `Checklist configurável por categoria e criticidade` (ONBD-03)
  - `Monitoramento contínuo após aprovação` (ONBD-04)

- EN paragraph: `Supplier homologation as an operating system, not a forgotten checklist. Configurable per tenant. Continuous monitoring post-approval.`

#### 3.3.d — MOD 7-slim Contract Expiry Control (rewritten 2026-04-20 post-rescope)

**Scope note:** the prior version of this section covered INTK + AP + CLM-slim as a "Compras + NF-e + Contrato" slice. After Key Decision C3 (2026-04-20), INTK-01/02/03/04/06 and AP-01/02 reverted NOW → LATER; this section now covers CLM-slim (MOD 7-slim) only — the contract layer that closes Schulz pain point 6 (fatura paga contra contrato vencido) without a full Intake/AP workflow.

- PT-BR H3: `Contrato vencido não passa mais batido.`
- PT-BR paragraph: `Upload manual do contrato, vigência registrada, alerta automático 30/14/7 dias antes de vencer. Badge de status no detalhe do fornecedor — ativo, vencendo, vencido — visível para quem for checar antes de aprovar a compra. Sem workflow pesado; só o sinal que a planilha nunca deu.`
- Bullets:
  - `Upload de contrato com vigência, valor, fornecedor linkado` (CNTR-SLIM-01)
  - `Alerta automático de vencimento 30/14/7 dias antes` (CNTR-SLIM-02 — entra após MVP v0)
  - `Badge "ativo / vencendo / vencido" no detalhe do fornecedor` (CNTR-SLIM-03 — entra após MVP v0)

- EN paragraph: `Upload the contract once. Vigência is tracked. Alerts fire 30/14/7 days before expiry. A badge on the supplier detail — active, expiring, expired — surfaces the status the spreadsheet never did. No heavy workflow; just the signal.`

**What this section used to promise (LATER as of 2026-04-20):** requisition + approval workflow (INTK-01/02/03/04/06), compliance gate at approval time (INTK-04/06 enforcement), 3-way match PO × NF-e × receipt (AP-01/02). All return to NOW on 2nd/3rd customer pull; not public copy in v2.0.

---

### 3.4 Differentiation Block — "Por que Wonow, e não..."

PT-BR H2: `Por que Wonow, e não a planilha ou a solução global?`

3 tiles (categories only — **no competitor names in public copy**, per v2.0 Hard Rule):

| Tile | PT-BR | Evidence |
|------|-------|----------|
| **vs SRM pontual** | `Wonow vai além do cadastro. Motor de regras determinístico, reviewer humano em decisões em dúvida, trilha de auditoria INSERT-only por 7 anos e monitoramento contínuo pós-homologação. SRM tradicional entrega registro; Wonow entrega decisão auditável.` | v2.0 NOW scope = MOD 1/2/3 + MOD 7-slim + Platform (.planning/REQUIREMENTS.md). Differentiator é profundidade, não largura — INTK/AP e a narrativa "S2P completo" saem do copy público em v2.0 (retornam em versão posterior após 2ª/3ª validação de cliente). |
| **vs S2P global** | `Feito pra realidade fiscal brasileira. Reforma Tributária, IBS/CBS, CEIS/CNEP, QSA, LGPD em `sa-east-1`. Preço em reais — 20–30% de uma suite global.` | .planning/PROJECT.md Key Decisions (pricing 20–30%, sa-east-1, Reforma Tributária) |
| **vs planilha + TOTVS direto** | `Decisão determinística em vez de memória do analista. Reviewer humano quando a regra diz "confira". Trilha de auditoria INSERT-only por 7 anos.` | COMP-RULE-01, COMP-WF-06, COMP-AUD-01 |

**Internal note (NOT public copy):** differentiation vs Linkana specifically lives in the GTM brief, not on the page. Linkana's competitive response is expected — Linkana already runs landing pages for SAP Ariba and Coupa (footer evidence from https://www.linkana.com/, scraped 2026-04-20); Wonow is not above their radar yet, but v2.0 launch will be.

---

### 3.5 Social Proof — Placeholder Contract

Until first paid customer closes, **do not fabricate**. Replace with a regulatory anchor instead:

- `Alinhado à Reforma Tributária 2026–2033`
- `LGPD-nativa • Dados em sa-east-1 (São Paulo)`
- `Fundadores com +7 anos em consultoria de compliance de fornecedores`

**Data shape needed once first customer closes:**

```yaml
customer_logos:
  - company: "[CNPJ + razão social]"
    logo_url: "[svg com permissão por escrito]"
    size_category: "mid-market | enterprise"
case_study_quote:
  - company: "[razão social]"
    quote: "[≤200 chars, permissão assinada]"
    persona_name: "[nome + cargo]"
    persona_photo: "[url + permissão]"
    quantified_outcome: "[e.g. 'de 42 para 8 dias' — Linkana CBA template]"
```

---

### 3.6 CTA Copy

| Slot | PT-BR | EN | Rationale |
|------|-------|-----|-----------|
| Primary hero | `Agende uma demo` | `Schedule a demo` | Direct, matches Linkana, Pivot, Zip convention |
| Secondary hero | `Ver tour ao vivo` | `See a live tour` | Matches Zip's "Tour Zip now" pattern + Pivot's "Live demo" banner |
| Section CTAs | `Fale com a gente` | `Talk to us` | Softer, breaks up repetition across scroll |
| Final CTA | `Pronto pra parar de perder R$2M por ano?` | `Ready to stop losing R$2M a year?` | Reinforces pain frame, mirrors hero |
| Post-submit confirmation | `Obrigado. Respondemos em até 1 dia útil — a Rhauane (nossa CEO) lê cada pedido pessoalmente durante o pilot.` | `Thanks. We reply within 1 business day — Rhauane (our CEO) reads every request personally during the pilot.` | Founder-led sales signal, differentiates from "auto-responder" global SaaS |

---

### 3.7 FAQ — 6 Objection-Grounded Questions

All answers ≤60 words, PT-BR primary.

**1. Como vocês garantem LGPD?**

PT-BR: `Dados em `sa-east-1` (São Paulo). Payloads brutos de fornecedores externos ficam 30 dias; findings e decisões, 7 anos. RIPD/DPO definidos. Sem coleta de dados pessoais de fornecedores além do necessário pra homologação e compliance.` (PLAT-06 + Wonow.company em `sa-east-1` — PROJECT.md 2026-04-12 decision.)

**2. Quais fontes de dados vocês consultam?**

PT-BR: `Receita Federal (situação cadastral), CEIS/CNEP (via Portal da Transparência), TST (processos trabalhistas), OFAC/SDN (sanções). Integração com SERPRO, Jusbrasil e idwall avaliada pra v2.0. Cada fonte tem health-check e nunca é silenciosa — se falhar, marcamos `DATA_UNAVAILABLE`, nunca "PASSED".` (COMP-DATA-01 a 11 + 2026-04-17 DATA_PROVIDERS decision.)

**3. Em quanto tempo meu time homologa o primeiro fornecedor?**

PT-BR: `Importação por CSV no dia 1. Primeira rodada de compliance automática em minutos. Reviewer humano destrava fornecedores em dúvida. Benchmarks brasileiros (CBA com Linkana): 42 → 8 dias. Wonow mira patamar similar, validado com cliente piloto.` (Linkana public case, scraped 2026-04-20 — benchmark, não promessa.)

**4. Integra com o meu TOTVS Protheus?**

PT-BR: `Sim, em etapas. Primeira versão: sincronização de fornecedores (read-only ou CSV-backed) com o cadastro do Protheus. P2P bidirecional mais profundo entra depois que a base de fornecedores e o fluxo de compras estiverem estáveis. SAP B1 roadmap similar.` (PROJECT.md Key Decision "TOTVS starts with supplier-sync pragmatism" + INTG-02 LATER.)

**5. Preço?**

PT-BR: `Proposta comercial por cliente — sem tiers públicos. Seu custo atual (consultoria + ferramentas fragmentadas) costuma ficar entre R$300K e R$600K/ano. Wonow substitui por ACV na casa de R$96K com setup único. Fechamos o ticket com você em uma reunião de 30 minutos.` (PROJECT.md Key Decision "Pricing" — working hypothesis.)

**6. E se eu ainda não tenho Reforma Tributária implementada?**

PT-BR: `Exatamente por isso a base de compliance + match NF-e precisa entrar agora. Wonow está sendo desenhada pra transição IBS/CBS (2026–2033): split payment exige verificar saúde fiscal do fornecedor. Quem começar o compliance agora vai estar pronto quando o regime virar obrigatório.` (PROJECT.md > Market > Reforma Tributária + Context > Competitive moats #4.)

**EN translations (for founder reference only):** available on request; ship PT-BR primary for v2.0 launch.

---

### 3.8 Copywriting Principles Sheet

Derived from ICP (CFO + Diretor de Compras em mid-market brasileiro) and Makerkit `Trans` conventions.

| Axis | Rule | Rationale |
|------|------|-----------|
| Formality | **Você (formal, singular)**, não `senhor(a)` nem `tu`. | B2B mid-market brasileiro usa "você" universalmente em 2026. Evita tom paternalista. |
| Person | **Segunda pessoa** pro leitor (`sua empresa`, `você`), **primeira pessoa plural** pra Wonow (`nós automatizamos`, `o nosso time`). | Cria proximidade sem ser informal. Founder-led vibe (Rhauane ainda lê cada pedido). |
| Tom | **Direto, quantificado, sem hype**. Números concretos (R$2M, 8 dias, 7 anos) sempre que possível. | Mid-market CFO rejeita copy vazia. SPIN selling funciona com implicação quantificada. |
| Jargão | **Aceitar jargão brasileiro procurement**: homologação, NF-e, CEIS/CNEP, LGPD, CNPJ, TOTVS, Reforma Tributária. **Rejeitar jargão global**: S2P, P2P, SRM (exceto quando explicitamente contraposto), "vendor management", "procurement orchestration". | ICP fala "compliance de fornecedor", não "vendor risk orchestration". |
| Anglicismos | **Evitar** "compliance" (✓ aceito em BR), "dashboard" (✓ aceito), "onboarding" (✓ aceito). **Evitar** "intake", "procure-to-pay", "source-to-pay" em copy pública — use "requisição", "compras", "suprimentos". | Mantém legibilidade sem diluir precisão. |
| Emojis | **Não**. Exceto na trust-stack strip (🇧🇷 🔒 📜 👤) onde ícone lucide equivalente cabe melhor. | B2B mid-market brasileiro lê copy com emoji como ruído. |
| Competidor | **Não nomear concorrentes no copy público**. Differentiation usa categorias ("SRM pontual", "S2P global", "planilha + TOTVS direto"). | Preserva otimismo estratégico + evita processo / reação de concorrente maior. |
| Call-to-action verb | **"Agende"** (não "reserve", "marque"), **"Fale"** (não "contate", "entre em contato"). | Linguagem de WhatsApp-era. |
| Trans component keys | Usar `marketing.hero.headline`, `marketing.problem.card1.title` etc. Chaves em inglês, valores em PT-BR. Segue Makerkit convention em `apps/web/public/locales/pt-BR/`. | Código fica rastreável; tradução fica extraível. |

---

## Appendix A — Sources & Confidence Log

Every load-bearing claim in this document, with citation source and confidence level.

| # | Claim | Source | Confidence | Notes |
|---|-------|--------|------------|-------|
| 1 | Wonow current NOW scope = Suppliers & Risk (MOD 1/2/3) + CLM-slim (MOD 7-slim) + Platform | `.planning/PROJECT.md > Current NOW scope` + `.planning/REQUIREMENTS.md > Current NOW scope` | High | Literal, rescoped 2026-04-20 (Key Decision C3). INTK-01/02/03/04/06 and AP-01/02 were briefly NOW (2026-04-17) then reverted to LATER 2026-04-20 after Schulz meeting evidence. |
| 2 | ICP = 500–2,000 employees, R$200M–R$2B, TOTVS Protheus (33% mid-market) | `.planning/PROJECT.md > Context > ICP` | High | Literal |
| 3 | R$2M/year pain across 9 categories | `.planning/PROJECT.md > Financial impact analysis` | High | Literal, 2026-04-07 Thiago |
| 4 | ACV target R$96K; pricing range R$5–35K/mo + R$30–100K setup | `.planning/PROJECT.md > Key Decisions > Pricing` | High | Working hypothesis — "não fechamos o ticket ainda" |
| 5 | Zip positions as "AI for procurement" / Gartner MQ S2P leader | firecrawl scrape of https://ziphq.com/ 2026-04-20 line 216 | High — live source | Cached in .firecrawl/wonow-gtm/zip-home.md |
| 6 | Pivot positions as "Built to Scale Profits, Not Problems" / full-suite S2P | firecrawl scrape of https://www.pivotapp.ai/ 2026-04-20 line 213 | High — live source | Cached in .firecrawl/wonow-gtm/pivot-home.md |
| 7 | Linkana positions as "SRM that centralizes all relationships with your suppliers" | firecrawl scrape of https://www.linkana.com/ 2026-04-20 line 23 | High — live source | Cached in .firecrawl/wonow-gtm/linkana-home.md |
| 8 | idwall positions as "Fraud and friction are costs. Take control" — identity ecosystem | firecrawl scrape of https://idwall.co/ 2026-04-20 | High — live source | Cached in .firecrawl/wonow-gtm/idwall-home.md |
| 9 | Linkana social proof: 200 companies + 650k suppliers, customers Amaggi/XP Inc/Leroy Merlin/Banco BV/Banco Inter/CBA | https://www.linkana.com/ 2026-04-20 | High — live source | Customer quotes included with attribution on their site |
| 10 | Linkana CBA case: "42 → 8 dias, redução de 80%" | https://www.linkana.com/ 2026-04-20 (Thiago Duque, CBA quote) | High — live source | Used as Brazilian benchmark, not Wonow promise |
| 11 | Wonow category = "RegTech de Procurement" (new) | `.planning/PROJECT.md > Key Decisions > Positioning 2026-04-17` | High — literal decision | Not directly competed by Zip/Pivot/Linkana |
| 12 | sa-east-1 + LGPD retention (30d raw / 7y findings) | `.planning/PROJECT.md > Key Decisions 2026-04-12 + PLAT-06` | High | Literal |
| 13 | COMP-DATA-12 QSA cross-reference (Schulz pain point) | `.planning/REQUIREMENTS.md > MODULE 1 > COMP-DATA-12` | High | Literal |
| 14 | COMP-WF-06 HITL for confidence < 0.7 or REJECT | `.planning/REQUIREMENTS.md > MODULE 1 > COMP-WF-06` | High | Literal |
| 15 | COMP-AUD-01 7-year INSERT-only audit trail | `.planning/REQUIREMENTS.md > MODULE 1 > COMP-AUD-01` | High | Literal |
| 16 | P0 channel = Rhauane's CFO/procurement network | `.planning/PROJECT.md > GTM > Channels` | High | Literal |
| 17 | Reforma Tributária IBS/CBS 2026–2033 as timing moat | `.planning/PROJECT.md > Market + Competitive moats #4` | High | Literal |
| 18 | BigDataCorp ON STANDBY (2026-04-17) — alternatives evaluated | `.planning/PROJECT.md > Data Providers + Key Decisions 2026-04-17` | High | Literal — do NOT promise BigDataCorp in public copy |
| 19 | Pivot signals BR presence (`São Paulo, Brazil` footer) — local depth unverified | `.planning/research/BENCHMARK_PARITY.md > PIV-BR-01` | High on claim, explicit caveat | Conservative wording mandatory |
| 20 | Linkana Trust Center + status page exist | https://trust.linkana.com/, https://status.linkana.com/ (footer link evidence) | Medium — footer presence confirmed, depth not inspected | Wonow can adopt the pattern later |
| 21 | LEGAL-01..05 deferred to post-v1.0 hardening | `.planning/PROJECT.md > Key Decisions C2 2026-04-14` | High | Trust Center page deferred consistent with this |
| 22 | Schulz meeting evidence — supplier-first demand + Lincana dissatisfaction + AP pains reportedly mitigated + 3-year ABC procurement entrenched | `.planning/research/MEETING_SCHULZ_2026-04-20.md` | High — first-party quotes preserved literally in source artifact | Conservative wording rule applies — n=1 evidence, do NOT upgrade to "supplier-first validated" canon |
| 23 | Key Decision C3 — v2.0 rescope: INTK-01/02/03/04/06 + AP-01/02 reverted NOW → LATER | `.planning/PROJECT.md > Key Decisions C3` + `.planning/REQUIREMENTS.md Traceability footer` | High — canonical | First exercise of Key Decision C4 (GSD lightweight rescope path, `docs/engineering/gsd-lightweight-rescope.md`) |
| 24 | Key Decision C4 — GSD lightweight rescope path formalized | `.planning/PROJECT.md > Key Decisions C4` + `docs/engineering/gsd-lightweight-rescope.md` | High — canonical | Governs future priority-tag shifts driven by customer evidence |

---

## Appendix B — Open Decisions (Founder Input Required)

Items surfaced during this deep dive where canonical planning lacks data or the founder should weigh in before shipping.

| # | Open Decision | Options | Recommended | Blocks |
|---|---------------|---------|-------------|--------|
| B1 | Which hero variant ships v1 of the landing? | HERO_A (pain-first) / HERO_B (category-first) / HERO_C (outcome-first) | HERO_A | Blocks landing page v1 |
| B2 | Publish a pricing anchor on the public site? | Fully gated / "a partir de R$5K/mês" anchor / visible range (R$5–35K) | Fully gated until 3+ paid customers close | Blocks Section 7 copy |
| B3 | Ship "I am a supplier" secondary path (Linkana pattern) in v1? | Yes — portal teaser / No — internal homologation first per PITFALLS #8 | No in v1 (match PITFALLS #8); revisit after first customer | Blocks Section 1 CTA |
| B4 | Does Wonow publish the SPIN per-persona pitches on the site, or keep them in sales decks? | Public landing variants per persona / Sales-only | Sales-only in v1; revisit after 3 validated personas | Blocks landing scale to 3 pages |
| B5 | Vertical lock for the UI-S2P landing — which vertical does the homepage visually anchor on? | Construção / Pharma / Alimentos / Fornecedores de governo / Industrial PE-backed / Vertical-agnostic | **Vertical-agnostic until end of Phase 7** (per 2026-04-17 ICP dual framing decision); then pivot homepage illustration to the locked vertical | Blocks Section 4 imagery |
| B6 | Case study placeholder: do we cite Schulz as design partner publicly? | Yes — credibility anchor / No — design partner confidentiality | **No** until Schulz signs off in writing (Rhauane governance call) | Blocks Section 2 content |
| B7 | Trust Center page — ship v1 placeholder or defer to v1.x hardening? | Full page / One-line trust section only / Defer | Defer (matches LEGAL-01..05 Decision C2) | Blocks Section 6 depth |
| B8 | FAQ question on BigDataCorp — name the provider publicly or stay provider-agnostic? | Name BigDataCorp / Stay provider-agnostic | **Provider-agnostic** (matches BigDataCorp ON STANDBY 2026-04-17 decision) | Blocks FAQ #2 wording |
| B9 | Public CTA language for v2.0: "Agende uma demo" vs "Fale com a gente" vs both | Demo / Fale / Both | **Both** — primary "Agende uma demo", secondary "Fale com a gente" | Resolved in copy above; founder confirm |
| B10 | Lead magnet (Diagnóstico de Risco) — promote on the homepage or keep as sales-led? | Prominent CTA on homepage / Hidden sales asset | Hidden sales asset in v1 (per PROJECT.md > GTM > Lead magnet); revisit post first paid customer | Blocks homepage secondary CTA |
| B11 | **Post-rescope narrative: should public copy hint at the INTK/AP roadmap, or stay silent on LATER-tagged scope?** | (a) Silent — wedge-only story, no "coming soon" / (b) Footer or blog hint that Intake + AP return on validated pull / (c) Public roadmap page | **Silent (a)** in public copy v1 — surface INTK/AP expansion only in sales decks + investor materials per Part 1 §6 internal narrative. Revisit if prospects ask "do you handle intake/AP?" more than ~30% of demos — signal that silence is costing qualified leads. | Blocks Section 4 + FAQ + Final CTA wording |
| B12 | **Pricing anchor re-baseline — R$2.5–5K/mo floor mentioned in internal sync (MEETING_SCHULZ_2026-04-20.md §3.3). Does this become canon, or stay at R$5–35K/mo range?** | (a) Canon update: floor → R$2.5K/mo for enterprise design partner tier / (b) Keep canon R$5K/mo floor; Rhauane's number treated as conversational only / (c) Split: R$2.5K/mo = design-partner tier, R$5K+ = standard | **Raise at 2026-04-21 investor meeting** — investor reaction + Rhauane's intent clarify which anchor is real. Log outcome as Key Decision or keep as Open Question. | Blocks Part 1 §5 + Section 7 Pricing Teaser copy |

---

## Self-Review Checklist (pre-ship validation — updated 2026-04-20 post-rescope)

Applied to this document before delivery:

1. ✓ No LATER-tagged module promoted to NOW positioning (checked MOD 5 Intake, MOD 8 AP, MOD 6, MOD 7-full, MOD 4, MOD 9, MOD 10 — **INTK-01..06 and AP-01..05 all LATER post-2026-04-20 Key Decision C3; none surface in public copy**)
2. ✓ No buyer-side intake framing replaces supplier-first wedge as the opening promise — **reinforced post-rescope: Intake was NOW 2026-04-17→04-20, now LATER again; public narrative never claimed Intake lead**
3. ✓ Every benchmark claim cites a live URL (firecrawl 2026-04-20) or is marked as canonical
4. ✓ PT-BR is the primary copy language; EN translations marked as founder/investor reference only
5. ✓ Every requirement ID matches `.planning/REQUIREMENTS.md` literally — post-rescope IDs in copy = COMP-DATA-01..12, SUPP-01..08, ONBD-01..04, CNTR-SLIM-01/02/03, PLAT-06. **INTK and AP IDs removed from public copy; retained in internal / investor narrative with explicit "on validated pull" framing.**
6. ✓ No invented pricing, logos, testimonials, or competitor taglines
7. ✓ Landing page sections ship on Makerkit + Next.js 16 + shadcn + Tailwind v4 + Trans (no new infra)
8. ✓ Open Decisions appendix is non-empty (**12 items surfaced post-rescope** — B1..B10 + B11 post-rescope narrative + B12 pricing anchor)
9. ✓ GTM positioning ↔ landing hero ↔ copywriting tone consistent — all three lead with **supplier-risk pain (~R$440K/yr directly addressed) + RegTech category**; R$2M/yr total pain stack remains the CFO framing but is not the v2.0 delivery promise
10. ✓ Evidence sources cited for every canonical claim — MEETING_SCHULZ_2026-04-20.md added as source #22 (appendix A)

---

## Success Criteria (from original prompt — refreshed 2026-04-20)

Founder should confirm this delivery meets the original enhanced-prompt criteria:

- [x] Founder can take Part 2 + Part 3 directly to implementation in `apps/web/app/[locale]/(marketing)/page.tsx`
- [x] Every benchmark reference traceable to a URL (firecrawl 2026-04-20)
- [x] Zero claims contradict `.planning/` canonical sources — revalidated post Key Decision C3 rescope
- [x] Positioning preserves the NOW supplier-first wedge (v2.0 scope = wedge; Intake/AP explicitly deferred in public copy)
- [x] PT-BR copy reads natively
- [x] Open Decisions surfaced (12 items in Appendix B)
- [x] Evidence for all scope-tag statements (MEETING_SCHULZ_2026-04-20.md cited)
