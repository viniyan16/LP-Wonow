---
date: 2026-04-06
tags: [work/product, wonow]
status: active
derived_from:
  - /Users/macos/projects/products/saas/wonow/.planning/PROJECT.md
  - /Users/macos/projects/products/saas/wonow/.planning/research/BENCHMARK_PARITY.md
last_synced_at: 2026-04-10
claim_scope: investor narrative
staleness_status: synced manually
---

# Wonow -- Investor Deck v0.3 (EN)

_Version: v0.3 | 2026-04-06 | Seed stage_
_Previous: v0.2 (2026-04-06)_

---

## What changed (v0.2 to v0.3)

| Slide | Change |
|-------|--------|
| Positioning | From "compliance-first wedge" to 4-layer platform (Compliance + Supplier + P2P + Pricing) from day 1. Compliance remains the sales hook, but the product covers more ground. |
| Problem | Kept ranked pain points. Removed "Mike" stock photo persona. Corrected FCPA (US law) to Lei 12.846 (Brazilian law). |
| Technology | Removed Neo4j 16M node claims and fine-tuned LLM fiction. Now reflects actual stack: Makerkit + Supabase + Temporal + Mastra + Mistral. |
| Market | Corrected $23B global to US$542M Brazil combined. Sources verified. |
| Competition | Added layer-by-layer comparison showing nobody integrates all 4 in Brazilian mid-market. |
| Traction | Removed aspirational metrics sold as real. Now pre-product with honest status. |
| Pricing | Adjusted from R$5K-20K/mo to R$1,500-8,000/mo with verified market anchors. |

---

## Deck overview

12 slides + appendix. Target: 3-5 min pitch, 10 min with Q&A.

Narrative: Real problem with data, regulatory timing, 4-layer platform, market size, competitive gaps, unit economics, sales playbook, team, traction, the ask.

One-paragraph pitch:

Brazilian mid-market companies buy blind. Procurement teams spend 40% of their time on paperwork, check supplier compliance manually (when they bother), and negotiate prices by gut feel. The Reforma Tributaria makes supplier fiscal health a mandatory purchasing criterion. Wonow automates compliance, supplier management, purchasing workflows, and pricing intelligence in one platform, at 300x lower cost than alternatives. Same destination as Zip ($2.2B). Entry point built for Brazil.

---

## Slide 1: Cover

**Wonow**

Regulatory intelligence for corporate procurement.

"Who are you buying from? Wonow answers in seconds."

Seed Round | R$2.5M (~US$500K)
Rhauane (CEO) | Vinicius Yan (CPTO) | Luiz A. (CTO) | Thiago (Business)

---

## Slide 2: The problem

**Title:** Brazilian mid-market buys blind

84% of medium and large Brazilian companies have an ERP system (FGV survey, 2,300+ companies). But the purchasing module only handles POs and receiving. Everything else -- compliance, approvals, price intelligence, supplier management -- runs on Excel, email, and WhatsApp.

| # | Pain | What happens today | Impact |
|---|------|-------------------|--------|
| 1 | Tax/fiscal complexity (CRITICAL) | Reforma Tributaria 2026-2033: IBS + CBS replace ICMS + ISS. Split payment collects tax at the moment of transaction. If a supplier doesn't remit correctly, the buyer loses tax credits. | Up to 27% of purchase value at risk per transaction |
| 2 | Slow processes (HIGH) | Approvals via email/WhatsApp: 3-7 days for routine purchases. No spend visibility. 5-20% of negotiated savings lost to off-contract buying. | 40%+ of procurement time on admin (FGV EAESP) |
| 3 | Manual compliance (HIGH) | Lei 12.846: strict liability, fines up to 20% of gross revenue. Manual checks on Portal da Transparencia, one CNPJ at a time. Or no checks at all. | R$200M company = R$40M potential fine |
| 4 | Supplier blind spots (MEDIUM-HIGH) | Supplier onboarding takes 30 business days. Documents expire without monitoring. Zero ongoing risk tracking after initial qualification. | Regulatory exposure undetected until it becomes an incident (CBA/Linkana case) |
| 5 | Price by gut feel (MEDIUM) | No market benchmarking. No should-cost analysis. Category management is rare. | 10-25% overpayment on indirect spend (McKinsey) |

FGV EAESP surveyed 257 Brazilian organizations and classified procurement maturity. The mid-market sits in "Adolescent" and "Infant" levels. Most lack systematic processes, let alone technology.

**Talking point:** "Ask any mid-market CFO: 'Do you know if your 500 suppliers are compliant with Receita Federal right now?' The answer is no. Nobody knows. And starting with the tax reform, not knowing can cost 27% of every transaction."

---

## Slide 3: Why now

**Title:** Three forces converging

**1. Reforma Tributaria (2026-2033)**

```
2026          2027-2029        2030-2032        2033
  |              |                |              |
IBS/CBS       Transition       Phase-out       New system
testing       (parallel         (split          only
              systems)         payment
                               mandatory)
```

Supplier fiscal health goes from checkbox to financial criterion. If a supplier doesn't properly remit IBS/CBS, the buyer loses up to 27% in tax credits. Companies must run parallel tax systems for 7 years. No mid-market company is ready.

**2. Lei Anticorrupcao 12.846**

Strict liability: no need to prove intent. If a supplier you hired is involved in corruption, your company is liable. Fines up to 20% of gross revenue. Having an integrity program (Art. 7, VIII) reduces the penalty, but most mid-market companies don't have one.

**3. Well-funded competitor validates the market but can't serve it**

Pivot (pivotapp.ai): French startup, EUR 25M raised, with a full S2P product. The official site currently lists `Sao Paulo, Brazil`, but our current evidence set does not prove local operational depth, Brazilian customers, or true Brazil product localization. It still shows no proven depth in NF-e, ICMS/ISS/PIS/COFINS, IBS/CBS, PIX/Boleto, or TOTVS integration. Localization barrier: 18-24+ months due to the fiscal, tax, banking, and ERP infrastructure required.

The window is open. Not for long.

**Talking point:** "The biggest tax reform in 30 years starts now. Lei 12.846 already exists and penalizes up to 20% of revenue. The most serious European competitor needs nearly 2 years to adapt to Brazilian fiscal reality. The question isn't whether someone will solve this. It's who gets there first."

---

## Slide 4: The solution

**Title:** 10 modules. One platform. Nobody in Brazil integrates all of it.

Wonow is a modular procurement intelligence platform. 10 modules covering compliance through payment. Clients buy what they need, expand as trust grows.

**Platform modules:**

| Module | Question it answers | Phase |
|--------|-------------------|-------|
| 1. Compliance Intelligence | "Does this supplier have regulatory risk?" | MVP |
| 2. Supplier Management | "What's the status of each supplier?" | MVP |
| 3. Supplier Onboarding | "How to qualify and approve a new supplier?" | V1.5 |
| 4. Spend Insights | "Where are we spending and how much can we save?" | V1.5 |
| 5. Intake & Approval | "How to structure and approve a purchase?" | V2 |
| 6. Sourcing | "Who can supply and at what price?" | V2 |
| 7. Contract Management | "Is what was agreed being delivered?" | V2-V3 |
| 8. AP Automation | "Does the invoice match the PO and the receipt?" | V3 |
| 9. Integration Ecosystem | "How to connect with TOTVS, SAP, etc?" | Phased |
| 10. AI Agents | "Decisions beyond deterministic rules" | V1.5+ |

MVP ships modules 1 and 2 complete. The rest expand the platform and increase ACV per client.

**What no competitor covers:**

| | Compliance | Supplier | Onboarding | Spend | Intake | Sourcing | Contracts | AP | Integrations |
|---|---|---|---|---|---|---|---|---|---|
| Kronoos | Yes | No | No | No | No | No | No | No | No |
| Linkana | Partial | Yes | Yes | No | No | No | No | No | No |
| Nimbi | No | Partial | Partial | No | Yes | No | No | Partial | Partial |
| ME | No | Partial | Partial | No | Yes | Partial | No | Partial | Partial |
| Pivot | Partial | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| **Wonow** | **Yes** | **Yes** | **V1.5** | **V1.5** | **V2** | **V2** | **V2** | **V3** | **Phased** |

Pivot covers everything but lacks Brazilian fiscal depth (NF-e, ICMS, IBS/CBS, PIX). 18-24 months to localize. Wonow is born with Brazilian compliance and expands modularly.

**Cost advantage: 300x**

| | Cost per supplier |
|---|---|
| Kronoos | ~R$305/dossier (Gold: R$1,990/mo for ~6.5 dossiers). Confirmed on their site. |
| Wonow via BigDataCorp | R$0.50-1.00/supplier (R$0.02/query x 25-50 queries per profile). Confirmed with BigDataCorp. |

Note: Kronoos includes human analysis and deeper investigation. Wonow covers ~80% of automated compliance checks at 0.3% of the cost. Complex investigative cases are routed to human review.

**Talking point:** "We don't sell raw data. We answer the question nobody answers today: 'Who are you buying from and what's the risk?' In seconds, not days. At R$1 per supplier, not R$305."

---

## Slide 5: How it works

**Title:** From import to decision

1. **Import**: company uploads supplier base via CSV or ERP connection (TOTVS Protheus, SAP B1)

2. **Enrichment**: Wonow queries BigDataCorp + CEIS/CNEP/CEPIM + Receita Federal + TST + state courts. Rules engine applies 11 deterministic rules. Risk score calculated automatically.

3. **Dashboard**: full portfolio view. Suppliers classified by risk (green/yellow/red). Proactive alerts: expiring certidoes, new sanctions, lawsuits, QSA changes.

4. **Action**: risky supplier? Automatic block or human review routing (Temporal Signal for confidence < 0.7). Risk Report exportable for audit.

5. **Purchase**: structured requisition with embedded compliance. Approval by authority, risk, and budget. No buying from blocked suppliers.

**Target metrics (to validate with first clients):**
- Compliance decision in < 5 minutes (vs 5-15 days manual)
- Automation rate > 70% of checks
- False positives < 2%

Pre-product. These numbers will be validated during Phase 1.

---

## Slide 6: Market

**Title:** US$542M today. R$900M SAM.

**TAM (Brazil, combined market):**
- RegTech: US$270M (2024), CAGR 22.1%, projected US$733M by 2029. Source: Itau BBA, 6Wresearch.
- Procurement software: US$272M (2024), CAGR 9.6%, projected US$680-746M by 2032-2035. Source: GlobeNewswire.
- Combined: ~US$542M (2024), projected US$1.14B+ (2029-2032)

Brazilian exit comp: Neoway (big data + compliance) acquired by B3 for R$1.8B in 2021. Wonow operates in the same space (compliance + data) with the addition of procurement workflow.

**SAM (addressable mid-market):**
- Tens of thousands of companies with 100+ employees (IBGE, excluding MEI/micro/small)
- 70-80% have no compliance tooling (derived from FGV maturity study + competitive gap)

**SOM:**
- 15,000 companies x R$60K/year (average across tiers) = R$900M/year

**ICP (Ideal Customer Profile):**

| Criterion | Specification |
|-----------|--------------|
| Employees | 500-2,000 |
| Revenue | R$200M-R$2B (~US$40M-400M) |
| Active suppliers | 200-2,000 |
| ERP | TOTVS Protheus (33% of mid-market) or SAP B1 |
| Compliance team | 0-2 dedicated people (usually shared with procurement/legal) |
| Decision maker | CFO or Head of Procurement |

**Target verticals (by compliance urgency):**

| Vertical | Why compliance is urgent |
|----------|------------------------|
| Construction | Highest supplier count. Subcontractors. Public contracts. |
| Pharma/Healthcare | ANVISA regulations. Strict qualification. High volume. Tight margins. |
| Food & Beverage | MAPA/ANVISA. Perishable supply chains. |
| Government suppliers | Compliance is mandatory, not optional. |
| PE-backed industrial | Board demands governance. |

Company counts per vertical under validation (IBGE/RAIS). Not included until confirmed.

**Talking point:** "The combined procurement + compliance software market in Brazil is half a billion dollars and growing double digits. But the number that matters is the SAM: 15,000 to 20,000 mid-market companies with hundreds of suppliers and zero compliance tooling. At R$60K per year on average, that's R$900M addressable. Demand doesn't need to be created. The Reforma Tributaria is creating it."

---

## Slide 7: Competition

**Title:** Who does what in Brazil

| Player | What they do | Funding | What they don't do | Wonow advantage |
|--------|-------------|---------|-------------------|----------------|
| Pivot | Full S2P. Official site lists `Sao Paulo, Brazil`; local depth and BR customer base remain unverified in our current evidence set. | ~EUR 25M | No proven NF-e, ICMS/ISS, IBS/CBS, PIX/Boleto, or TOTVS depth. 18-24+ months to localize. | Born Brazilian. Fiscal, tax, regulatory built in from day 1. Mid-market pricing. |
| Linkana | SRM: onboarding, documents, compliance. YC-backed. | ~$261K | No P2P. No pricing. No sourcing. Supplier management only. | Broader scope: 4 integrated layers, not just SRM. |
| Kronoos | Compliance dossiers. Ownership graphs. 330% revenue growth in 2021. | Private | R$305/dossier. No procurement. No workflow. Point solution. | 300x cheaper. Plus purchasing workflow and supplier management. |
| Nimbi | eProcurement Req2Pay. 300K+ suppliers. DocuSign CLM. | Private | No deep compliance. Not AI-native. Claims Reforma Tributaria readiness. | AI-native + deep compliance. Different buyer: CFO/compliance, not ops. |
| ME | Marketplace. 1M+ suppliers. R$160-180B/year transacted. 32 years old. | Established | Transactional marketplace. RegTech not core. | Different model. ME is volume. Wonow is intelligence. Complementary. |
| idwall | KYC/KYB, identity verification. 300 clients. US$48.2M revenue. | US$52M+ | Focused on identity, not procurement. ~US$160K/client = enterprise pricing. | Adjacent segment. Potential KYC partnership. |

**Localization barrier (why Pivot needs 18-24 months):**

NF-e is XML per state, not PDF. ICMS/ISS/PIS/COFINS is the most complex tax system in the world. IBS/CBS is being written now (nobody has it). PIX/Boleto are Brazil's payment rails. TOTVS Protheus is the ERP for 33% of mid-market. CEIS/CNEP requires domain knowledge in Brazilian sanctions.

Each of these is a months-long project. Added up, 18-24 months of work.

**Indirect competitors: compliance consulting firms**

Mid-to-large companies spend R$500K+ per year on compliance and procurement consulting (source: Rhauane's direct experience, confirmed in team alignment meeting 2026-04-06). Large engagements run into millions. These firms do manually what Wonow automates. Strategy: coexist, don't replace. Long-term potential as distribution channel.

Sources: competitive-landscape.md, wonow-market-intelligence.md, official websites. Kronoos and Linkana pricing confirmed.

**Talking point:** "There are two types of players in Brazil: Brazilian companies that do procurement without deep compliance (Nimbi, ME), and international companies that do compliance without Brazilian fiscal depth (Pivot, Zip). Nobody combines Brazilian regulatory compliance with purchasing workflows. Wonow does. And the localization barrier gives us 18-24 months to capture the market."

---

## Slide 8: Business model

**Title:** 85%+ gross margin

**Pricing:**

| Tier | Target | Includes | Price |
|------|--------|----------|-------|
| Starter | R$50-200M revenue | Up to 200 suppliers. Basic compliance (CEIS/CNEP/Receita). Dashboard. Alerts. | R$1,500/mo |
| Professional | R$200M-1B revenue | Up to 1,000 suppliers. Full compliance + supplier management + basic requisition. Continuous monitoring. Risk Report. | R$3,500/mo |
| Enterprise | R$1B+ revenue | Unlimited. All 4 layers. ERP integration (TOTVS, SAP). Custom rules engine. Dedicated SLA. | R$8,000+/mo |
| Setup | All tiers | Data migration. Initial supplier base enrichment. Workflow configuration. Training. | R$30,000-100,000 (one-time) |

**Verified pricing anchors:**
- Kronoos Gold: R$1,990/mo (official site)
- Banco de Precos: R$12,300/year (commercial proposal)
- ComplyAdvantage: US$99.99/mo (official site)
- Wonow Professional at R$3,500/mo delivers more than Kronoos Gold in automation and scale

**Unit economics:**

| Metric | Value | Basis |
|--------|-------|-------|
| Gross margin | 85-96% | BigDataCorp R$200-700/mo for 15 clients. Total infra ~R$1,300-4,500/mo. |
| CAC target | R$15,000-25,000 | Founder-led sales, no paid acquisition at seed |
| ACV | R$42,000 | Professional tier, majority of initial clients |
| LTV (3yr, 90% retention) | R$113,400 | R$42K x 2.7 |
| LTV/CAC | 4.5-7.6x | |
| Payback | 4-7 months | |

**Customer ROI:**
- Lei 12.846: fines up to 20% of gross revenue
- R$200M company: R$40M potential fine
- Wonow Professional: R$42K/year
- ROI: 952x
- A R$42K insurance policy against a R$40M fine.

**Why platform-based, not per-seat:**
Per-seat penalizes adoption (companies limit users to save money). Platform pricing based on supplier count scales naturally with customer growth. Expansion revenue comes from tier upgrades as the supplier base grows.

**Priced in BRL, not USD:**
Every international competitor (Pivot, Zip, Coupa, SAP Ariba) charges in EUR or USD. Currency fluctuation makes those costs unpredictable for Brazilian companies. Wonow charges in BRL. That means cost predictability for the CFO and a concrete competitive advantage.

**Modular product:**
Clients can buy individual layers (compliance only, supplier management only, etc.) without the full bundle. Pricing adjusts per layer. This lowers the entry barrier and enables land-and-expand: start with one layer, add the others as trust grows.

**Dual sales angle (adapt by audience):**

| Audience | Lead hook | Argument |
|----------|-----------|----------|
| CFO / Legal | Regulatory risk | "20% of revenue in fines. 27% tax credit loss. A R$42K policy against a R$40M fine." |
| Head of Procurement | Direct savings | "How much would you save switching suppliers? How much time does the team spend on manual tasks? Previous case: R$6M to R$4M in healthcare." |

Both angles are complementary. Regulatory risk opens the door (urgency). Operational savings closes the deal (tangible ROI).

---

## Slide 9: Go-to-market

**Title:** 7 years of relationships. One lead magnet that creates urgency.

**Sales playbook (3-6 month cycle):**

| Week | What happens |
|------|-------------|
| 1 | Contact via Rhauane's network (7 years of compliance consulting). Meeting with CFO or Head of Procurement. |
| 2 | Personalized demo with the prospect's real data. Run their top 50 suppliers by CNPJ. |
| 3 | Free 30-day pilot (up to 50 suppliers monitored). |
| 4-8 | Pilot runs. Risky suppliers surface. Expired certidoes get flagged. Sanctions pop up. |
| 8-12 | Proposal, negotiation, signature. Expand to full supplier base. |

**Risk Report as lead magnet:**

We run the prospect's supplier base through the compliance engine for free. The CFO sees, for the first time, how many suppliers have CEIS/CNEP issues, labor debts, expired certidoes.

- Cost to Wonow: ~R$25-50 (50 suppliers x R$0.50)
- If 1 in 10 converts at R$42K ACV, channel CAC: R$250-500

**Channels (prioritized):**

| Priority | Channel | Why | When |
|----------|---------|-----|------|
| P0 | Rhauane's network | 7 years of direct relationships with CFOs and procurement leaders. Trust already built. | Month 1-6 |
| P0 | Referrals | Procurement is a small world. One happy CFO tells three others. | Month 3+ |
| P1 | INBRASC / Forum COMPRAR | Industry events where procurement decision makers gather. Speaking slots on Reforma Tributaria. | Month 3-6 |
| P1 | LinkedIn | Rhauane as a reference on procurement compliance. Posts on Reforma Tributaria impact. Inbound leads. | Month 1+ |
| P2 | TOTVS ecosystem | Channel partnership once product is proven. TOTVS has 740K clients. | Month 6-12 |

**First 10 targets:**

| Vertical | Count | Reason |
|----------|-------|--------|
| Construction | 3 | Highest supplier volume per company. Subcontractors. Public contracts. |
| Pharma | 2 | ANVISA. Strict qualification. High penalties. |
| Food & Beverage | 2 | MAPA/ANVISA. Complex chains. Perishability adds urgency. |
| Government suppliers | 2 | Compliance is mandatory. Already familiar with the need. |
| PE-backed industrial | 1 | Fund demands governance. Board pressure. |

---

## Slide 10: Team

**Title:** 7 years of rules, codified into software

| Role | Who | Background | What they bring |
|------|-----|-----------|----------------|
| Founder & CEO | Rhauane | 7 years of procurement compliance consulting. Built Vigie Editais (42-feature compliance platform for public sector). Direct network with CFOs and procurement leaders across verticals. | The compliance rules don't exist in any manual. Which certidoes to check, when they expire, how to read QSA ownership structures, what a CEIS listing means for a supply contract, when Lei 12.846 creates real risk. Thousands of rules accumulated over 7 years of practice. The software is the delivery vehicle; the rules are the product. |
| CPTO & DevOps | Vinicius Yan | Platform, infrastructure, security. | Deploy architecture, DevOps, data security. Ensures the platform scales without operational fragility. |
| CTO | Luiz A. | Software engineer. Platform architecture and data pipeline. | Stack: Makerkit + Supabase + Temporal + Mastra. BigDataCorp + government API pipeline. Multi-tenant with RLS. Durable workflow engine (Temporal) for async compliance. AI framework (Mastra) for decision routing and specialized agents. |
| Business & Marketing | Thiago | GTM, client relationships, investor relations. | Distribution channels, positioning, sales pipeline. |

**Founder-market fit:**

Rhauane didn't study procurement compliance in a textbook. She spent 7 years building dossiers, checking certidoes, interpreting sanctions lists, advising companies. Now she's codifying that into software.

Consulting: revenue = hours x rate. Limited scale.
SaaS: revenue = subscriptions x scale. R$3,500/mo per client, 85%+ margin.

**Previous case (Rhauane's consultancy):**
In healthcare, using the previous platform (Vigie Editais), the team reduced procurement costs from R$6M to R$4M on a single project (33% reduction). Pharma/healthcare is regulated (ANVISA), high volume, tight margins. This is the kind of result Wonow automates and scales.

---

## Slide 11: Traction

**Title:** Pre-product, strong foundation

**Current status (April 2026):**

| Milestone | Status |
|-----------|--------|
| Market research and competitive intelligence | Done. 170+ sources, 5 research streams. |
| Strategic analysis (wedge, ICP, pricing, GTM) | Done. |
| Architecture decision | Done. Makerkit + Supabase + Temporal + Mastra. |
| BigDataCorp (R$0.02/query) | Cost confirmed. Integration planned. |
| SERPRO (audit trail) | Planned. |
| Customer validation interviews (Mom Test) | In progress. |
| First design partner | In negotiation. Group of companies (energy/fuel sector), centralized purchasing, contact with supervisor who knows all departments. |

**Revenue roadmap:**

| Phase | Modules | Clients | MRR/client | Total MRR | Milestone |
|-------|---------|---------|-----------|-----------|-----------|
| MVP (Mo 0-6) | Compliance Intelligence + Supplier Management | 5 | R$3,000 | R$15,000 | PMF signal. 5 paying clients. |
| V1.5 (Mo 6-12) | + Supplier Onboarding + Spend Insights + AI Agents + TOTVS | 15 | R$5,000 | R$75,000 | Expansion revenue. 10 new. |
| V2 (Mo 12-18) | + Intake & Approval + Sourcing + Contract Management | 25 | R$6,000 | R$150,000 | Seed target. Series A ready. |
| V3 (Mo 18-24) | + AP Automation. Full platform. | 35+ | R$12,000 | R$420,000+ | Series A raise. |

Note: MRR numbers are projections based on pricing and pipeline. Will be updated with real data as first clients come on.

---

## Slide 12: The ask

**Title:** R$2.5M to own procurement intelligence in the Brazilian mid-market

| Item | Detail |
|------|--------|
| Raising | R$2.5M (~US$500K) Seed |
| Instrument | TBD (SAFE / Convertible / Priced round) |
| Runway | 18 months |
| Key milestone | R$150K MRR with 15+ enterprise clients at month 18 |
| Next raise | Series A at R$420K+ MRR with 35+ clients and full P2P |

**Use of funds:**

| Category | % | Amount | Purpose |
|----------|---|--------|---------|
| Engineering | 55% | R$1,375,000 | 2-3 engineers. Core platform (4 layers). BigDataCorp, SERPRO, TOTVS integrations. |
| Sales & GTM | 25% | R$625,000 | Rhauane full-time as CEO. 1 sales hire at month 6. Events (INBRASC, Forum COMPRAR). LinkedIn content. |
| Data & Infra | 12% | R$300,000 | BigDataCorp API. Supabase. Temporal Cloud. SERPRO. |
| Operations & Legal | 8% | R$200,000 | Company formation. Contracts. Accounting. Office. |

**What R$2.5M buys:**

| Month | Milestone | Revenue |
|-------|-----------|---------|
| 3 | MVP live. First design partner using it. | R$0 (pilot) |
| 6 | 5 paying clients. Compliance + suppliers + basic P2P. | R$15K MRR |
| 12 | 15 clients. All 4 layers operational. TOTVS integration. | R$75K MRR |
| 18 | 25 clients. NF-e. R$150K MRR. Series A ready. | R$150K MRR |

---

## Appendix

### A1: Technical architecture

```
Frontend
  Next.js (Makerkit) + shadcn/ui + Tailwind
  Deploy: Vercel

Backend
  Supabase (PostgreSQL + RLS + Auth + Realtime + Storage)
  Drizzle ORM
  Deploy: AWS ECS / Lambda

Workflow & Jobs
  Temporal Cloud: durable compliance workflows (per-supplier retry, batch fan-out, signals)
  BullMQ + Upstash Redis: non-critical jobs (emails, webhooks, notifications)

AI
  Mastra: AI framework (routing, specialized agents, RAG, evals, guardrails)
  Mistral: primary LLM
  Anthropic: fallback
  pgvector (Supabase): embeddings for regulatory RAG (V1.5)

Data
  BigDataCorp API (R$0.02/query): CNPJ, KYC, lawsuits
  SERPRO: official audit trail
  CEIS/CNEP/CEPIM: Portal da Transparencia (scraping, public API)
  Receita Federal: CNPJ registration status
  TST: labor lawsuits
  OFAC/SDN: international sanctions

Infra target: < US$500/mo for first 15 clients
```

Stack decisions:
- Makerkit saves 60-90 days on MVP (auth, billing, teams, admin out of the box)
- Supabase with RLS handles multi-tenancy without infrastructure complexity
- Temporal ensures no compliance check gets lost (retry, durability)
- Mastra separates AI logic from core, allowing LLM swaps without rewriting the product
- NF-e is structured XML, not PDF. OCR deferred to V2.

### A2: Competitive moats

**1. Domain Rules Engine**
Thousands of compliance rules codified from 7 years of practice. Which certidoes to check per industry, how to interpret ownership structures, which courts to cover, how to calculate risk scores per vertical. Every new client adds edge cases. Time to replicate: 3-5 years.

**2. Data Gravity**
Every supplier checked feeds the database. Historical scores, trends, cross-client insights. More suppliers on the platform means better predictions, which attracts more companies. Network effect.

**3. ERP Lock-in**
Deep TOTVS/SAP integration. Supplier data flows both ways. Compliance status embedded in ERP workflows. Switching cost: months of re-integration.

**4. Reforma Tributaria First-Mover**
First platform to integrate IBS/CBS compliance into purchasing workflows. The regulatory framework is being written now. Companies that adopt Wonow during the transition (2026-2033) won't switch after. The transition only happens once.

### A3: Risks

| Risk | Severity | Mitigation |
|------|----------|------------|
| Two-person team | HIGH | Seed enables hiring 2-3 engineers by month 3. Rhauane transitions to full-time CEO. Business hire at month 6. |
| Pivot localizes faster than expected | HIGH | Barrier is structural (NF-e, tax system, payments). Compliance depth is the differentiator, not just language. 18-24 months is conservative. |
| Long enterprise sales cycles (3-6 months) | MEDIUM | Risk Report creates urgency. 30-day pilot demonstrates value before commitment. Start with Starter tier (lower ticket, shorter cycle). |
| BigDataCorp dependency | MEDIUM | SERPRO as secondary. Direct government APIs (CEIS, CNEP, Receita) as fallback. BigDataCorp aggregates public sources; we can disaggregate if needed. |
| Reforma Tributaria delayed or modified | LOW | Lei 12.846 and existing compliance obligations already create demand independently. The reform accelerates adoption but isn't the only driver. |
| Kronoos or Linkana expand scope | MEDIUM | Kronoos is a point solution at R$305/dossier. Linkana is SRM-only with $261K in funding. Neither has the P2P vision or engineering team to build it. |

### A4: Regulatory coverage

| Regulation | What Wonow does | Data source | Automation | Phase |
|-----------|----------------|------------|-----------|-------|
| CEIS/CNEP/CEPIM | Federal/state sanctions checks | BigDataCorp + Portal Transparencia | Full | MVP |
| Certidoes (CND/FGTS/INSS/labor) | Status and expiry, proactive alerts | BigDataCorp + Gov APIs | Full | MVP |
| Receita Federal (CNPJ) | Registration status, QSA (owners), irregularities | BigDataCorp + SERPRO | Full | MVP |
| Lawsuits | Active cases across courts (TJ, TRF, TST) | BigDataCorp | Full | MVP |
| OFAC/SDN | International sanctions | Public OFAC list | Full | MVP |
| Lei 12.846 | Ownership graph + PEP check + cross-referenced sanctions | BigDataCorp + TSE + Portal Transparencia | Semi-auto + AI | MVP-V1.5 |
| LGPD | Supplier data handling compliance | Custom rules engine | Semi-auto | V1.5 |
| IBS/CBS (Reforma) | Supplier fiscal health under new tax system | SERPRO + Receita Federal (as available) | Evolves with regulation | V2 |
| NF-e | XML invoice matching, tax verification | SEFAZ APIs | Full | V2 |

### A5: Data costs and margin

| Provider | What we use | Cost (15 clients, ~5,000 suppliers) |
|----------|------------|-------------------------------------|
| BigDataCorp | CNPJ, lawsuits, certidoes, QSA | R$200-700/mo |
| SERPRO | Audit trail, Receita Federal | R$100-300/mo (to confirm) |
| CEIS/CNEP/CEPIM | Sanctions | R$0 (public API) |
| Supabase | Database, auth, storage | R$500-2,000/mo |
| Temporal Cloud | Workflow engine | R$500-1,500/mo |
| **Total infra** | | **R$1,300-4,500/mo** |

**Gross margin at 15 clients (Professional tier):**
- Revenue: 15 x R$3,500 = R$52,500/mo
- COGS: ~R$2,000-5,000/mo
- Margin: 90-96%

Note: SERPRO pricing needs confirmation. Range is an estimate based on similar government data services.

---

## Design notes

- Clean, minimal. No clipart. No stock photos.
- Font: Inter or similar sans-serif
- Colors: trust palette. Dark navy + white + accent (green = compliant, red = risk, yellow = attention)
- Source citation on every data point
- Bar charts, not pie charts

---

_Last updated: 2026-04-06_
_Based on: wonow-market-intelligence.md, competitive-landscape.md, strategic-analysis.md, mid-market-procurement-brazil.md, PROJECT.md_
