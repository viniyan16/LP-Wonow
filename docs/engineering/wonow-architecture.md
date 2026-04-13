# Wonow — Arquitetura Técnica v5 (Compliance-First MVP)

> Documento de referência para decisões de stack, trade-offs, custos, compliance, e roadmap.
> Atualizado com base em pesquisa de mercado (170+ fontes, Abril 2026): Zip, Pivot, mercado mid-market brasileiro, validação de ICP, análise de wedge.
>
> Governanca documental: tese, ICP, pricing e benchmark canônico vivem em `.planning`. Este documento deriva de `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md` e `.planning/research/BENCHMARK_PARITY.md`.

---

## 0. Contexto Estratégico

### Posicionamento

Wonow é um **Decision Engine / Orchestration para S2P/P2P** com Compliance Engine, Supplier Intelligence, e Pricing Intelligence. Não é só compliance — é plataforma completa de procurement. O MVP começa com compliance-first porque é o caminho mais rápido para valor (60-70% das decisões são regras determinísticas).

### ICP

| Critério | Valor |
|----------|-------|
| Segmentos | Enterprise + Mid-Market |
| Funcionários | 500-2.000+ |
| Faturamento | R$200M-R$2B+ |
| Fornecedores ativos | 200-2.000+ |
| Verticais prioritárias | Construção, Pharma, Alimentos & Bebidas, Autopeças, Fornecedores de governo |
| Buyer | CFO / Diretor Financeiro (decision maker) |
| Champion | Coordenador/Gerente de Compras (dor diária) |
| Influenciador | Compliance Officer / Jurídico |

### Cenário Competitivo

| Player | Origem | Target | Pricing | Ameaça para Wonow |
|--------|--------|--------|---------|-------------------|
| **Zip** | EUA ($2.2B val) | 200-10K func global | $40-82K/yr mid-market | Sem presença Brasil, sem fiscal BR. Referência de modelo. |
| **Pivot** | França (EUR 25M) | 200-5K func Europa | EUR 50-100K/yr (est.) | Site oficial lista `Sao Paulo, Brazil`, mas profundidade operacional local e localizacao para fiscal BR seguem nao comprovadas no nosso conjunto atual de evidencias. |
| **Coupa** | EUA (Thoma Bravo) | Enterprise global | $200K-800K+/yr | Inacessível para mid-market BR. Referência enterprise. |
| **Linkana** | Brasil | Mid-large SRM | R$7-14K/mo (est.) | SRM-only, não é P2P. Não compete no workflow. |
| **Nimbi** | Brasil | All sizes | R$10-30K/mo (est.) | Modular e-procurement, sem compliance profundo. |
| **Mercado Eletrônico** | Brasil | Enterprise | R$30-150K+/mo (est.) | Legacy, caro, complexo. Gartner MQ LATAM. |
| **Pipefy** | Brasil (global) | All sizes | $18-33/user/mo | BPM genérico, não procurement-specific. |
| **TOTVS Protheus** | Brasil | Mid-market | Incluso no ERP | Módulo operacional, não estratégico. 33% market share. |

**Moats da Wonow:** Domain rules engine (7 anos consultoria) + data gravity (score de risco proprietário) + ERP lock-in (TOTVS/SAP B1) + Reforma Tributária first-mover.

### Reforma Tributária 2026-2033

Forcing function #1 do mercado. IBS + CBS substituem ICMS + ISS em 7 anos de transição. Split payment: imposto cobrado no momento da transação. **Se fornecedor não recolhe corretamente, comprador perde crédito tributário — até 27% do valor do contrato.** Saúde fiscal do fornecedor vira critério de compra. Nenhuma ferramenta mid-market no Brasil resolve isso hoje. Shapes schema decisions now, delivered Month 6-9.

### Pricing

Proposta comercial por cliente (sem tiers publicos). Modelo Zip/Pivot: platform fee baseado em fornecedores, modulos, ERP, prazo. 20-30% do preco global.

| Perfil | Benchmark global | 20-30% em BRL (Wonow) | Setup |
|--------|-----------------|----------------------|-------|
| Mid-market entry (200-500 func) | Zip $40K/yr, Pivot EUR 25-50K/yr | R$5-8K/mo (R$60-96K/yr) | R$30-50K |
| Mid-market full (500-2K func) | Zip $82K/yr, Pivot EUR 50-100K/yr | R$8-15K/mo (R$96-180K/yr) | R$50-80K |
| Enterprise (2K+ func) | Zip $244K/yr, Pivot EUR 100-200K/yr | R$15-35K/mo (R$180-420K/yr) | R$80-100K |

Ancoras locais: Kronoos R$1,990/mo (Gold), Linkana R$7-14K/mo (est.), Nimbi R$10-30K/mo (est.). Wonow justifica premium vs locais por combinar compliance + P2P. ACV target: R$96K (R$8K/mo medio mid-market).

### Urgência

Janela de 24+ meses antes que players globais (Zip, Pivot) localizem para Brasil (NF-e, ICMS, PIX, TOTVS). Speed to first customer é existencial.

---

## 1. Stack Consolidada

| Camada | Escolha | Por que essa e não outra |
|---|---|---|
| **Frontend + Landing** | Next.js (App Router) via Makerkit | Auth, billing, multi-tenancy prontos. SSR para landing, CSR para dashboard. |
| **UI** | shadcn/ui + Tailwind CSS | Incluso no Makerkit. Componentes acessíveis, customizáveis. |
| **Backend API** | Next.js API Routes (Makerkit) | CRUD e dashboard queries. Lógica pesada delegada ao Temporal. |
| **Linguagem** | TypeScript (strict) | Uma linguagem em todo o stack. Makerkit e Mastra são TS-nativos. Maior pool de devs. Type safety para compliance. |
| **ORM** | Drizzle | Mais leve que Prisma, mais próximo do SQL. Suporte nativo a pgvector e RLS. |
| **Banco Relacional** | PostgreSQL via Supabase | ACID, RLS nativo, pgvector, extensões. Compliance-ready. Makerkit já configurado. |
| **Banco de Vetores** | pgvector (no Supabase) | Zero infra extra. ~5M vetores confortável. HNSW index. Mesmo Postgres. |
| **Cache / Sessão** | Redis (Upstash serverless) | Cache compliance com TTL diferenciado. BullMQ. Rate limiting. ~$5-15/mês. |
| **Job Queue** | BullMQ (via Upstash Redis) | Jobs não-críticos: emails, relatórios, webhooks. Simples e barato. |
| **Workflows Críticos** | Temporal Cloud | Durable execution para compliance. Retry, heartbeat, replay. $100-200/mês. |
| **AI Framework** | Mastra (all-in-one) | TS-nativo. Routing, agents, workflows, RAG, evals, guardrails, observability built-in. |
| **LLM Providers** | Direto: Mistral (primário) + Anthropic (fallback) | Via Mastra model router. Sem gateway intermediário. Menor latência. |
| **OCR** | Mistral OCR 3 — **V2** | NF-e é XML, não PDF. Compliance-first não processa docs escaneados. OCR entra no V2 (certificados, contratos). |
| **Evals** | Unit tests para Rules Engine (MVP) + Promptfoo (V1.5) | MVP: testes determinísticos do Compliance Rules Engine. Promptfoo para evals Level 2-3 quando uso de LLM crescer. |
| **Guardrails** | Mastra processors + Zod validators | Input: injection detection, schema validation. Output: confidence threshold, regras de negócio. |
| **Observabilidade AI** | Mastra built-in → Postgres | Traces, custos, latência por tenant. Sem serviço extra. |
| **Observabilidade Infra** | OpenTelemetry → Grafana Cloud (free tier) | Tracing distribuído, métricas de latência por API externa. |
| **Multi-tenancy** | RLS (Row-Level Security) no Supabase | tenant_id em todas as tabelas. Isolamento lógico. Migrations simples. |
| **Infra / Deploy** | Vercel (frontend) + AWS ECS/Lambda (workers) | Vercel para Next.js. AWS para Temporal workers e Mastra AI service. |

---

## 2. Justificativas das Decisões Críticas

### Por que PostgreSQL e não MongoDB

A Wonow é compliance B2B com dados altamente relacionais (fornecedor → certidões → aprovações → contratos).

- ACID nativo — transações de aprovação não podem ter estado parcial
- RLS — multi-tenancy no nível do banco; MongoDB não tem equivalente
- pgvector — mesmo banco serve dados relacionais E vetores para RAG
- JSONB — flexibilidade de schema onde necessário (metadata, configs por tenant)
- Licença BSD-like — sem restrições (vs SSPL do MongoDB)

MongoDB seria melhor se: schema mudasse semanalmente, dados fossem deeply nested sem relações, ou write-heavy com sharding. Nenhum se aplica à Wonow.

### Por que Drizzle e não Prisma

Drizzle é mais leve (~50KB vs ~15MB), mais próximo do SQL, com suporte nativo a pgvector e RLS. Para compliance onde controle fino sobre queries é essencial, estar próximo do SQL é vantagem. Prisma abstrai demais e o engine binário adiciona complexidade operacional.

### Por que TypeScript e não Python/Ruby/Go/Rust

TypeScript é a única linguagem que permite uma pessoa construir frontend + backend + AI + dashboard no mesmo runtime. Makerkit (TS), Mastra (TS), Drizzle (TS), Zod (TS) — tudo no mesmo ecossistema. Maior pool de devs do mercado (2.6M contribuidores mensais no GitHub, #1 em 2025).

Python seria a escolha se a Wonow treinasse modelos, mas ela usa APIs de LLM via HTTP. Ruby e Go não têm ecossistema AI. Rust tem curva extrema e zero justificativa no seed. Se precisar de ML customizado no futuro, adiciona microserviço Python isolado.

### Por que Mastra e não LangGraph/CrewAI

Mastra é o único framework TypeScript all-in-one: model routing (40+ providers), fallback automático, agents com memória, workflows graph-based, RAG pipeline, evals, guardrails composable, observability, structured outputs (Zod), human-in-the-loop, integração nativa Next.js.

LangGraph é mais maduro mas Python-first (TS port inferior). CrewAI é Python-only. Vercel AI SDK é só streaming UI, não framework de agents. Se TypeScript é non-negotiable, Mastra ganha por larga margem.

Riscos: framework novo (YC W25, ~1.5 anos), sem SOC 2, breaking changes possíveis. Mitigação: Apache 2.0, equipe sólida (ex-Gatsby, $13M seed).

### Por que NÃO adicionamos gateway AI (Portkey/OpenRouter/Helicone)

Mastra já cobre routing, fallback, guardrails, observability built-in. Cada serviço no path crítico é um SPOF. No seed, usando 2-3 modelos, um gateway que adiciona 25-40ms de latência não se justifica. Mastra faz routing no nível da aplicação (sem hop de rede extra).

Reconsiderar na Série A: OpenRouter para billing unificado, Portkey para semantic cache, Helicone para dashboard de observability.

---

## 3. AI Engineering Stack

### Roteamento de decisões em 3 níveis

| Nível | Método | Custo | % das decisões |
|---|---|---|---|
| **1. Compliance Rules Engine** | Sem LLM. Regras determinísticas codificadas dos 7 anos de consultoria da Rhauane. CNPJ inativo → REJECT. CEIS sancionado → REJECT. CNEP listado → FLAG. CND vencida → FLAG. Situação cadastral irregular → REJECT. Débitos trabalhistas > threshold → FLAG. **Este é o moat.** | $0 | ~60-70% |
| **2. Similarity** | Embedding only. Fornecedor similar a aprovados → flag. Modelo barato (Llama/Gemma). | ~$0.10-0.50/M tokens | ~20% |
| **3. LLM completo** | Mastra routing (Mistral Large / Claude). Casos ambíguos. Fallback automático. RAG com docs regulatórios a partir de V1.5. | ~$2-10/M tokens | ~10-20% |

Economia estimada com roteamento: 5-8x vs LLM para tudo.

### Compliance Rules Engine — Arquitetura

O Rules Engine é o moat. Precisa ser formal, versionado, e atualizável sem deploy.

**Storage:** Regras são TypeScript functions com Zod input/output schemas. Cada regra é uma função pura: `(supplierData: SupplierProfile) => RuleResult`. Thresholds configuráveis por tenant via tabela `tenant_rule_configs` no Postgres (ex: threshold de débitos trabalhistas = R$50K default, tenant X = R$100K).

**Catálogo de regras MVP:**

```
REJECT rules (hard blocks, short-circuit):
  R001: CNPJ inativo ou baixado
  R002: CEIS sancionado (qualquer registro)
  R003: Situação cadastral irregular na Receita
  R004: OFAC/SDN match

FLAG rules (soft alerts, accumulate):
  F001: CNEP listado (irregularidade com ente público)
  F002: CND vencida ou positiva
  F003: Débitos trabalhistas > threshold (configurável/tenant)
  F004: Processos judiciais > threshold (configurável/tenant)
  F005: QSA com PEP (pessoa exposta politicamente)
  F006: Empresa constituída < 12 meses
  F007: Capital social incompatível com contrato

SCORING: risk_score = weighted sum of FLAG severities (0-100)
  0-30: LOW → APPROVED
  31-60: MEDIUM → APPROVED com findings
  61-80: HIGH → REVIEW_REQUIRED
  81-100: CRITICAL → REVIEW_REQUIRED
  Qualquer REJECT → score = 100, decision = REJECTED
```

**Evaluation order:** REJECT rules first (short-circuit on first match). Then FLAG rules (all execute, findings accumulate). Then scoring.

**Versioning:** Rules versionadas no git. `rule_version` hash no audit_log (SHA do arquivo de regras no momento da execução). Thresholds por tenant versionados com `updated_at` + `updated_by` na tabela `tenant_rule_configs`.

**Extensibility:** Rhauane adiciona regras como novas functions no catálogo (deploy). Thresholds ajustáveis pelo admin dashboard sem deploy. V2: regras via DSL no admin para non-engineers.

### Structured Outputs

Toda decisão de compliance é tipada com Zod:

```
ComplianceDecision {
  decision: APPROVED | REJECTED | REVIEW_REQUIRED
  confidence: number (0-1)
  risk_score: number (0-100)
  findings: [{ source, status, detail, checked_at }]
  reasoning: string (audit trail)
  model_id: string (reprodutibilidade)
  rag_chunks_used: string[] (rastreabilidade)
}
```

### Guardrails — Duas camadas

Mastra processors (gateway-level): injection detection, schema validation, confidence threshold.
Zod validators (application-level): CEIS sancionado = rejeição obrigatória, confidence < 0.7 = REVIEW_REQUIRED.

### OCR — Mistral OCR 3 (V2)

> **Deferido para V2.** NF-e é XML estruturado — não precisa de OCR para processamento de notas fiscais no MVP. OCR entra quando V2 adicionar análise de certificados escaneados e contratos.

Pipeline (V2): PDF upload → Supabase Storage → Temporal Activity → Mistral OCR 3 (extrai texto $0.001/página) → Mastra Agent (interpreta) → Decisão. Separação OCR (barato) vs interpretação (LLM mais caro).

### RAG — pgvector (V1.5)

> **Pipeline de ingestão deferido para V1.5.** pgvector permanece no stack (zero custo extra, mesmo Postgres). MVP usa regras determinísticas (Level 1) para 60-70% das decisões. RAG para interpretação regulatória entra quando casos ambíguos acumularem volume suficiente.

### Evals — Simplificado para MVP

> MVP: testes unitários para o Compliance Rules Engine (regras determinísticas são testáveis sem evals de LLM). Promptfoo CI/CD para evals Level 2-3 entra em V1.5 quando uso de LLM crescer.

---

## 4. Aquisição de Dados

### Canais — Priorizados para Compliance-First

**1. BigDataCorp (PRIMÁRIO):** API REST, pay-per-use, sem contrato. CNPJ R$0.02, KYC R$0.05, processos judiciais R$0.07-0.13. 500 queries grátis/mês. **300x mais barato que Kronoos** (R$0.50 vs R$305 por dossiê). Principal fonte de dados para MVP.

**2. CEIS/CNEP scraper:** Portal da Transparência. Listas de sanção. Temporal scheduled workflow + Puppeteer + detector de mudança de layout + cache Redis.

**3. Receita Federal:** Situação cadastral, status CNPJ.

**4. TST:** Processos trabalhistas.

**5. SERPRO (SECUNDÁRIO):** Audit trail oficial para clientes regulados. Custo mais alto mas autoritativo. Usado quando cliente exige dado carimbado pelo governo. Free trial 3k queries.

**6. SEFAZ:** NF-e (SOAP), validação de documentos fiscais. Entra com NF-e XML matching (Month 12-15).

**7. OFAC/SDN:** Sanções internacionais (grátis).

### Deferidos do MVP

- **Upload direto (OCR):** Certidões scan, balanços, contratos → V2 (Mistral OCR 3)
- **DOU/Receita crawler:** Monitoramento automatizado de instruções normativas → V1.5. Atualizações manuais são suficientes para 15 clientes.

### Modelo de Custo de Dados

| Fonte | Custo/query | Estimativa 15 clientes/mês |
|-------|------------|---------------------------|
| BigDataCorp (CNPJ) | R$0.02 | R$30-60 |
| BigDataCorp (KYC) | R$0.05 | R$50-100 |
| BigDataCorp (processos) | R$0.07-0.13 | R$70-200 |
| SERPRO | R$0.05-0.30 | R$30-80 |
| CEIS/CNEP | R$0 (scraping) | R$0 |
| **Total estimado** | | **R$200-700/mês** |

Assimetria competitiva: Wonow checa um fornecedor por ~R$0.50. Kronoos cobra R$305/dossiê. **300x cost advantage é o pricing wedge.**

---

## 5. Cache de Compliance — TTL Diferenciado

| Dado | TTL | Justificativa |
|---|---|---|
| Status CNPJ | 24h | Muda raramente |
| BigDataCorp company data | 12h | Metadata core do fornecedor, mudança moderada |
| Receita Federal situação cadastral | 12h | Pode mudar com fiscalização |
| CEIS/CNEP | 6h | Atualização pode ser diária |
| CND (Certidão Negativa) | 2h | Pode mudar com execução fiscal |
| OFAC/SDN | 24h | Atualização semanal |
| DataJud | 4h | Novas decisões ao longo do dia |

Invalidação proativa: transações > R$500k forçam refresh de CND.

---

## 6. Schema do Banco de Dados

### ER Diagram

```
┌─────────────────┐     ┌──────────────────────┐
│ organizations    │     │ users                │
│ (Makerkit)       │     │ (Makerkit)           │
│─────────────────│     │──────────────────────│
│ id (PK)         │◄──┐ │ id (PK)              │
│ name            │   │ │ organization_id (FK)  │
│ plan            │   │ │ role                  │
│ stripe_id       │   │ │ email                 │
│ created_at      │   │ └──────────────────────┘
└────────┬────────┘   │
         │            │
    ┌────▼────────────┴──────────────┐
    │ tenant_rule_configs            │
    │────────────────────────────────│
    │ id (PK)                        │
    │ organization_id (FK) ──────────│──► RLS
    │ rule_id (e.g., "F003")        │
    │ threshold (jsonb)              │
    │ enabled (boolean)              │
    │ updated_by (FK → users)       │
    │ updated_at                     │
    └────────────────────────────────┘

┌────────────────────────┐       ┌────────────────────────┐
│ suppliers              │       │ compliance_checks      │
│────────────────────────│       │────────────────────────│
│ id (PK, uuid)          │◄──────│ supplier_id (FK)       │
│ organization_id (FK) ──│──► RLS│ organization_id (FK) ──│──► RLS
│ cnpj (unique/org)      │       │ id (PK, uuid)          │
│ razao_social           │       │ status (enum)          │
│ nome_fantasia          │       │ triggered_by (enum)    │
│ situacao_cadastral     │       │   (manual|batch|schedule|webhook)
│ uf                     │       │ started_at             │
│ cnae_principal         │       │ completed_at           │
│ porte                  │       │ rule_version (hash)    │
│ capital_social         │       │ temporal_workflow_id   │
│ data_abertura          │       └───────────┬────────────┘
│ risk_score (0-100)     │                   │
│ last_check_at          │       ┌───────────▼────────────┐
│ status (enum)          │       │ findings               │
│   (active|blocked|     │       │────────────────────────│
│    review|archived)    │       │ id (PK, uuid)          │
│ metadata (jsonb)       │       │ compliance_check_id(FK)│
│ created_at             │       │ organization_id (FK) ──│──► RLS
│ updated_at             │       │ source (enum)          │
└────────────────────────┘       │   (bigdatacorp|ceis|cnep|
                                 │    receita|tst|serpro|ofac)
┌────────────────────────┐       │ rule_id (e.g., "R001") │
│ compliance_decisions   │       │ status (enum)          │
│────────────────────────│       │   (clean|flagged|blocked)
│ id (PK, uuid)          │       │ severity (1-10)        │
│ compliance_check_id(FK)│       │ detail (jsonb)         │
│ organization_id (FK) ──│──► RLS│ raw_response (jsonb)   │
│ supplier_id (FK)       │       │ cached (boolean)       │
│ decision (enum)        │       │ checked_at             │
│   (approved|rejected|  │       └────────────────────────┘
│    review_required)    │
│ confidence (0.0-1.0)   │       ┌────────────────────────┐
│ risk_score (0-100)     │       │ audit_log              │
│ reasoning (text)       │       │ (INSERT-only, 7yr ret) │
│ model_id (nullable)    │       │────────────────────────│
│ rule_version (hash)    │       │ id (PK, uuid)          │
│ findings_summary(jsonb)│       │ organization_id (FK) ──│──► RLS
│ decided_by (enum)      │       │ entity_type (enum)     │
│   (engine|llm|human)   │       │ entity_id (uuid)       │
│ decided_by_user (FK)   │       │ action (enum)          │
│ created_at             │       │ actor_id (FK → users)  │
│ expires_at             │       │ actor_type (enum)      │
└────────────────────────┘       │   (user|system|engine) │
                                 │ payload (jsonb)        │
┌────────────────────────┐       │ ip_address             │
│ risk_reports           │       │ created_at             │
│────────────────────────│       └────────────────────────┘
│ id (PK, uuid)          │
│ organization_id (FK) ──│──► RLS
│ title                  │
│ supplier_count         │
│ risk_summary (jsonb)   │
│ generated_by (FK)      │
│ pdf_url (text)         │
│ temporal_workflow_id   │
│ status (enum)          │
│   (processing|ready|   │
│    failed)             │
│ created_at             │
└────────────────────────┘
```

### Constraints

- **RLS everywhere:** `organization_id` on every table. Supabase policies enforce tenant isolation at DB level.
- **Audit log is INSERT-only:** No UPDATE/DELETE. 7-year retention. Partitioned by month for performance.
- **Soft deletes on suppliers:** `status = archived` instead of DELETE. Compliance history must be preserved.
- **CNPJ uniqueness per org:** `UNIQUE(organization_id, cnpj)`. Same supplier can exist across tenants.
- **Indexes:** `suppliers(organization_id, risk_score)`, `findings(compliance_check_id)`, `audit_log(organization_id, created_at)`, `compliance_decisions(supplier_id, created_at DESC)`.

---

## 7. Relatório de Risco — Pipeline de Geração

O Relatório de Risco é o ponto de entrada de vendas. Roda a base completa de fornecedores do prospect, apresenta findings ao CFO. Cria urgência imediata.

### Arquitetura

```
CSV upload (base fornecedores)
  → Temporal parent workflow: batchSupplierScan
    → Parse CSV → validate CNPJs
    → Fan-out: 1 child workflow per supplier (checkSupplierCompliance)
      → Activities: BigDataCorp → CEIS → CNEP → Receita → TST
      → Aggregate findings → apply Rules Engine → ComplianceDecision
      → Write to DB (supplier + findings + decision + audit_log)
    → Temporal handles: retry per supplier, rate limiting, progress tracking
    → Parent waits for all children → aggregate portfolio results
  → Risk scoring (proprietário, baseado no Compliance Rules Engine)
  → Geração PDF/HTML (@react-pdf/renderer ou puppeteer HTML→PDF)
  → Notificação (email via BullMQ — fire-and-forget)
```

BullMQ permanece para jobs não-críticos (emails, webhooks, report generation queue). Temporal é o único orchestrator para qualquer workflow que toca dados de compliance.

### Output

- Risk cards por fornecedor: CNPJ, razão social, risk score, findings, status, recomendação
- Resumo agregado do portfólio: distribuição de risco, fornecedores críticos, compliance gaps
- Recomendações acionáveis: "X fornecedores precisam de ação imediata"
- Export: PDF para apresentação ao CFO, dashboard interativo para drill-down

### Acesso ao Relatório — Faseado

**MVP:** Sales-generated. Equipe interna importa CSV do prospect, roda o scan, apresenta PDF em reunião. Sem auth para prospects. Workflow: comercial → upload → scan → PDF → reunião com CFO.

**V1.5:** Self-serve trial. Prospect se cadastra, faz upload do CSV, recebe relatório com cap de fornecedores (ex: até 50 fornecedores grátis). Requer: trial tier no Makerkit, rate limiting por IP/email, data isolation para non-paying users (TTL 30 dias, depois purge). Potencial viral: CFO recebe relatório, encaminha para procurement.

---

## 8. Integração com ERPs

| Fase | Método | Quando |
|---|---|---|
| **MVP** | Sem integração ERP (compliance standalone) | Seed (Mês 0-4) |
| **Month 5-6** | TOTVS Protheus basic integration (webhook sync) | Seed |
| **Série A** | SAP Business One + API pública REST (OpenAPI) | Série A |
| **Série B** | Oracle EBS, outros conectores | Série B |

TOTVS Protheus = 33% do mercado mid-market brasileiro. Deferir para Série B significa perder 1/3 do mercado endereçável por 18+ meses.

---

## 9. Multi-tenancy, Compliance, e Segurança

**RLS:** tenant_id em todas as tabelas. Middleware obrigatório (não opcional). Makerkit organizations/teams complementa.

**LGPD:** Base legal (legítimo interesse + contrato). Minimização. Direito de acesso/exclusão via RLS. Mistral (EU) como primário evita transferência internacional.

**SOC 2 (Série A):** Supabase ✅, Temporal ✅, AWS ✅, Upstash ✅. Gap: Mastra sem SOC 2 — mitigado com guardrails próprios + audit trail.

**Audit trail:** Tabela INSERT-only. Cada decisão salva: tenant, user, model_id, prompt_version (hash), rag_chunks_used, confidence, reasoning. Retenção 7 anos. Reprodutibilidade garantida.

**Human-in-the-loop (Compliance Review):** Temporal Signal. Quando confidence < 0.7 ou caso ambíguo, workflow pausa → notificação ao compliance reviewer → reviewer decide no dashboard → Signal retoma workflow. Timeout 48h → escalação. Mesmo mecanismo para purchase approvals em V2.

---

## 10. SPOFs e Mitigações

| SPOF | Mitigação | Status |
|---|---|---|
| Supabase (tudo em um) | 99.95% SLA. Escape plan: Drizzle exportável para Neon/RDS. | Aceito |
| Temporal Cloud | 99.99% SLO. 3 AZs. Retry no SDK. | Aceito |
| Makerkit (1 pessoa) | Código nosso (lifetime). Fork se necessário. | Aceito |
| Mistral API | Mastra fallback automático para Claude. Nível 1 funciona sem LLM. | Mitigado |
| Upstash Redis | Sistema continua sem cache (degrada, não quebra). | Graceful degradation |
| Mastra (framework novo) | Apache 2.0. Congela versão + fork se necessário. | Aceito |

---

## 11. Diagrama de Arquitetura

```
┌───────────────────────────────────────────────────────────┐
│                      FRONTEND                              │
│  Makerkit + Next.js + shadcn/ui + Tailwind                │
│  Deploy: Vercel │ Auth: Supabase │ Billing: Stripe        │
└─────────────────────────┬─────────────────────────────────┘
                          │
               ┌──────────▼──────────┐
               │  Next.js API Routes  │ ← CRUD + RLS
               │  (Drizzle ORM)       │
               └──┬──────────────┬────┘
                  │              │
      ┌───────────▼──┐   ┌──────▼──────────────────┐
      │ Temporal Cloud│   │ BullMQ (Upstash Redis)  │
      │ (compliance)  │   │ (emails, reports, hooks) │
      └───────┬───────┘   └─────────────────────────┘
              │
  ┌───────────▼─────────────────────────────────────┐
  │  Temporal Activities                             │
  │  ┌──────────────┐  ┌──────────────────────────┐ │
  │  │ BigDataCorp  │  │ Compliance Rules Engine   │ │
  │  │ (PRIMÁRIO)   │  │ • Level 1: Regras (60-70%)│ │
  │  │ + CEIS/CNEP  │  │ • Level 2: Similarity     │ │
  │  │ + Receita    │  │ • Level 3: Mastra LLM     │ │
  │  │ + TST        │  │ • Guardrails (Zod)        │ │
  │  │ + SERPRO     │  │ • Observability → PG      │ │
  │  │ OCR: V2      │  │ • RAG: V1.5               │ │
  │  └──────────────┘  └──────────────────────────┘ │
  └─────────────────────────────────────────────────┘
              │
  ┌───────────▼─────────────────────────────────────┐
  │  DATA LAYER                                      │
  │  ┌────────────────┐  ┌────────────────────────┐ │
  │  │ Supabase PG    │  │ Upstash Redis          │ │
  │  │ • Dados negócio│  │ • Cache (TTL por tipo)  │ │
  │  │ • RLS          │  │ • BullMQ queues         │ │
  │  │ • pgvector     │  │ • Rate limiting/tenant  │ │
  │  │ • Audit logs   │  │                        │ │
  │  │ • AI traces    │  │                        │ │
  │  └────────────────┘  └────────────────────────┘ │
  └─────────────────────────────────────────────────┘
```

---

## 12. Custos — Seed (15 clientes)

### Infra MVP (Compliance-First)

| Serviço | Custo/mês | Nota |
|---|---|---|
| Supabase Pro | $25 | |
| Vercel Pro | $20 | |
| Temporal Cloud | $100-200 | |
| Upstash Redis | $5-15 | |
| Mistral API (LLM only) | $20-60 | Sem OCR no MVP. Level 2-3 only (~30% das decisões). |
| BigDataCorp | $20-50 | Primário. R$0.02-0.13/query. |
| SERPRO | $10-30 | Secundário. Audit trail oficial. |
| AWS (workers) | $20-60 | |
| Grafana Cloud | $0 | |
| **Total MVP** | **$220-460/mês** | |

### Infra Full P2P (V3, 18-24 meses)

| Serviço | Custo/mês adicional |
|---|---|
| Mistral OCR 3 | +$30-90 |
| pgvector RAG ingestion | +$0 (mesmo Postgres) |
| TOTVS integration infra | +$10-30 |
| **Total Full** | **$260-580/mês** |

### Unit Economics

| Métrica | Valor |
|---|---|
| Pricing (proposta comercial, 20-30% do global) | R$5-35K/mês + Setup R$30-100K |
| ACV target mid-market | R$96K/ano (R$8K/mo) |
| Revenue 15 clientes (média R$8K/mo) | R$120K/mês (~$21K) |
| Infra MVP | ~$220-460/mês |
| COGS (dados + infra) | ~1-3% |
| Gross margin | ~96-98% |

---

## 13. Checklist de Implementação — Compliance-First MVP (6 semanas)

**Semana 1-2 (Fundação):**
- Makerkit + Supabase + Drizzle schema + RLS + Vercel deploy
- Schema: suppliers, compliance_checks, findings, compliance_decisions, audit_log, users, teams
- BigDataCorp API integration (CNPJ lookup, KYC, company data)
- CEIS/CNEP scraper (Portal da Transparência) + Receita Federal
- Upstash Redis + TTL cache layer para todas as fontes
- Auth + multi-tenancy + basic RBAC (admin/viewer)

**Semana 3-4 (Compliance Engine):**
- Temporal Cloud setup + workflow `checkSupplierCompliance`
  - Activity chain: BigDataCorp → CEIS → CNEP → Receita → TST → aggregate → apply rules → decision
- Compliance Rules Engine (Level 1 — todas as regras determinísticas codificadas)
- `ComplianceDecision` structured output (Zod schema)
- Audit trail: cada check → INSERT-only audit_log
- Batch supplier scan via BullMQ (upload CSV → scan all)
- Alertas básicos: mudança de status do fornecedor → email

**Semana 5-6 (Relatório de Risco + Dashboard):**
- Dashboard de fornecedores: risk score, findings, histórico, status
- "Relatório de Risco" geração PDF/HTML (batch scan → risk summary → export)
- Import em massa de fornecedores (CSV upload)
- Busca + filtro por nível de risco, status, indústria
- Basic Mastra setup (Level 2-3 para casos ambíguos)
- Human-in-the-loop: confidence < 0.7 → compliance reviewer (Temporal Signal)
- Onboarding flow: conectar BigDataCorp → importar fornecedores → primeiro scan

### Roadmap Pós-MVP

| Fase | Timing | Entregas |
|---|---|---|
| **V1.5** | Mês 3-4 | Supplier onboarding workflow + document tracking + RAG regulatory + DOU crawler + Promptfoo evals |
| **Month 5-6** | Mês 5-6 | TOTVS Protheus basic integration (webhook sync) |
| **Month 6-9** | Mês 6-9 | Supplier fiscal health scoring (Reforma Tributária IBS/CBS) |
| **V2** | Mês 9-12 | Requisição + Aprovação engine (intake-first à la Zip) + OCR (Mistral) para certificados/contratos |
| **Month 12-15** | Mês 12-15 | NF-e XML matching + 3-way match (PO x Recebimento x NF) |
| **Month 15-18** | Mês 15-18 | Pricing intelligence + spend analytics |
| **V3** | Mês 18-24 | Full P2P (PO, recebimento, pagamento) → Série A ready |
| **Série A+** | Pós-24 | SAP B1, API REST pública, SOC 2 prep, advanced sourcing, OpenRouter/Portkey/Helicone |
