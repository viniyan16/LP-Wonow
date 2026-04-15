# Wonow

## Comandos GSD

- Abrir um ciclo formal novo: `/gsd-new-project` ou `/gsd-new-milestone`
- Fluxo de fase do GSD: `/gsd-discuss-phase N` -> `/gsd-plan-phase N` -> `/gsd-execute-phase N` -> `/gsd-verify-work N`
- Se nao souber o proximo passo: `/gsd-next`
- Fechamento de milestone do GSD: `/gsd-audit-milestone` -> `/gsd-complete-milestone`
- Observacao: a documentacao oficial atual do GSD no GitHub nao lista `/gsd-transition`; `.planning/PROJECT.md` ainda cita esse comando na secao `Evolution`, mas o fluxo upstream atual e o acima.

## Comandos GSTACK

- Discovery e framing: `/office-hours`
- Revisao integrada do plano: `/autoplan`
- Alternativa manual para planejar com mais controle: `/plan-ceo-review` -> `/plan-eng-review` -> `/plan-design-review`
- Revisao tecnica de implementacao: `/review` apos cada commit/fase relevante de implementacao
- QA navegando no produto: `/qa`
- Ship/PR: `/ship`
- Cadencia recomendada do framework: `Think -> Plan -> Build -> Review -> Test -> Ship -> Reflect`

## Uso Conjunto

- Use GSD para organizar milestone, fase, execucao e validacao dentro de `.planning`
- Use GSTACK para melhorar framing, revisao de plano, review tecnico, QA e ship dentro de cada fase
- Neste arquivo, toda ocorrencia antiga de "usar `/gsd-transition`" deve ser lida como "usar o fluxo de fase do GSD"

## Workflow de Enforcement

- Cadencia macro continua: `Think -> Plan -> Build -> Review -> Test -> Ship -> Reflect`
- Loop minimo por task/fase:
  1. travar escopo e arquivos principais
  2. definir sinal de falha ou verificacao alvo
  3. implementar a menor mudanca coerente
  4. rodar verificacao local
  5. rodar residual search com `rg` em migracoes/refactors
  6. rodar `/review`
  7. fechar com `Done / Not done / Blocked / Evidence`
- Politica de testes:
  - nao alterar testes so para fazer o diff passar
  - classificar toda falha antes de editar o teste
  - justificar todo diff em teste com a mudanca de comportamento pretendida

## Referencias Canonicas

- Tese, prioridade atual, contexto de negocio, stack e decisoes: `.planning/PROJECT.md`
- Escopo oficial por modulo, layer e requirement IDs: `.planning/REQUIREMENTS.md`
- Resumo executivo do current build: `.planning/research/SUMMARY.md`
- Capacidades do produto e prioridades: `.planning/research/FEATURES.md`
- Ordem de build, arquitetura e runtime atual: `.planning/research/ARCHITECTURE.md`
- Benchmark canonico por feature/paridade: `.planning/research/BENCHMARK_PARITY.md`
- Guia de reuso dos benchmarks: `.planning/research/BENCHMARK_COMPARISON.md`

## Checklist

- [X] Marcar reuniao no Google Workspace com Schulz
  Layer: fora de layer de produto
  GSD: nao abrir fase formal so para task isolada; se isso virar um bloco de discovery/commercial validation, usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/PROJECT.md` -> `First prospect (from meetings 2026-04-06 and 2026-04-07)`
  `.planning/PROJECT.md` -> `Funding`
  Referencias de apoio:
  `.planning/research/SUMMARY.md` -> `Executive Summary`

- [X] Finalizar contrato preliminar do time
  Layer: fora de layer de produto
  GSD: nao abrir fase formal so para task isolada; se isso destravar governance/funding, usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/PROJECT.md` -> `Team (confirmed April 2026)`
  `.planning/PROJECT.md` -> `Funding`

- [ ] Criar MVP de Supplier + Compliance + Onboarding/Homologation + Contract Expiry Control (slim)
  Layer: `Layer 1 - I2P + Compliance`
  GSD: usar o fluxo de fase do GSD; ao fechar o milestone, usar o fechamento de milestone do GSD
  Referencias principais:
  `.planning/PROJECT.md` -> `What This Is`
  `.planning/PROJECT.md` -> `Product Layers`
  `.planning/REQUIREMENTS.md` -> `Product Layers`
  `.planning/REQUIREMENTS.md` -> `Layer Summary`
  Referencias de apoio:
  `.planning/research/SUMMARY.md` -> `Current Build Scope`
  `.planning/research/FEATURES.md` -> `Product Structure`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Status 2026-04-15: milestone v1.0 Go-Live Foundation em execucao (platform readiness). Phases 1, 2, 3 CLOSED; Phase 4 (auth URLs + templates + SMTP + DB webhook + AUTH-08 invite-only lockdown) e Phase 5.1 (observability + alerts) em progresso com verification humana pendente. Design specs Pass 1 para 4 telas-chave (Post-login, Supplier List, Purchase Requests, Risk Report) existem em docs/superpowers/specs/2026-04-14-*.md (untracked, aguardando revisao). Pass 2 iniciado: design system baseline (53c8ccbf) + Supplier Detail spec (5f832584) commitados; shotgun Paper 18UK-0 renderizado. MVP de produto (modulos 1/2/3/7-slim) ainda nao comecou.

### Descoberta e Direcao

- [ ] Consolidar benchmark de Linkana, Zip e Pivot
  Layer: `Layer 1` agora; `Layer 2/3` apenas como referencia futura
  GSD: se virar fase formal de benchmark/design, usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/research/BENCHMARK_PARITY.md` -> `Canonical Positioning Notes`
  `.planning/research/BENCHMARK_COMPARISON.md` -> `Benchmark Roles`
  Referencias de apoio:
  `.planning/research/FEATURES.md` -> `Competitive Read`
  `.planning/research/SUMMARY.md` -> `Benchmark Posture`

- [~] Criar wireframes com base nos benchmarks e no escopo canonico
  Layer: `Layer 1`
  GSD: nao abrir fase formal so para UI isolada; se isso abrir um bloco formal de UI planning, usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `Product Layers`
  `.planning/REQUIREMENTS.md` -> `Layer Summary`
  `.planning/research/BENCHMARK_COMPARISON.md` -> `Current Build Priority: Supplier-First Layer 1`
  Referencias de apoio:
  `.planning/research/FEATURES.md` -> `Current Build Priority`
  `.planning/research/ARCHITECTURE.md` -> `High-Level Component Map`
  Status 2026-04-15: Pass 1 + Pass 2 de design em andamento. Paper MCP artboard "Wonow Screens" com 5 shotguns (Pass 1: Post-login, Supplier List, Purchase Requests, Risk Report; Pass 2: Supplier Detail). 4 specs Pass 1 em docs/superpowers/specs/2026-04-14-*-design.md permanecem untracked (carregam DIVERGENCIAs explicitas vs canon - dashboard request-first vs supplier-first, MOD 5 promocao, Zip/Pivot como benchmark primario em vez de Linkana; aguarda revisao do usuario antes de commit). Pass 2 baseline commitado: design system (53c8ccbf) + Supplier Detail spec (5f832584) + AUTH-08 adicionado (2f06b0a1). Pass 2 normalization dos 4 Pass 1 specs permanece divida documentada no design system secao 8. Proximas surfaces Pass 2: Compliance Workspace (MOD 1), Contract (MOD 7 slim), Homologation/Docs (MOD 3); Login customization deferred (Makerkit baseline + AUTH-08 invite-only lockdown).

- [ ] Definir paleta de cores e direcao visual com base em Makerkit + shadcn/ui
  Layer: plataforma compartilhada para `Layer 1`
  GSD: nao documentado em `.planning`
  Referencias principais:
  `.planning/PROJECT.md` -> `Tech Stack (Decided 2026-04-12)`
  `.planning/research/SUMMARY.md` -> `Stack Recommendation`
  Referencias de apoio:
  `.planning/research/STACK.md` -> `Core Framework`
  `.planning/research/STACK.md` -> `UI Layer`

### Fundacao Tecnica

- [ ] Setup do repositorio / monorepo
  Layer: fundacao compartilhada
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `Constraints`

- [X] Setup base com Makerkit + Vercel
  Layer: fundacao compartilhada
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/PROJECT.md` -> `Tech Stack (Decided 2026-04-12)`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/research/SUMMARY.md` -> `Stack Recommendation`
  `.planning/research/STACK.md` -> `Recommended Stack (Validated)`
  Status 2026-04-14: CLOSED via Phase 2 (Vercel project wonow em Cube's Projects, region gru1, framework Next.js, root apps/web, Preview pipeline validada). Evidence em .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/.

- [X] Modelar banco e politicas de RLS (baseline Makerkit)
  Layer: plataforma compartilhada habilitando `Layer 1`
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `Platform (foundation, not a sellable module) — Shared Kernel`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/research/ARCHITECTURE.md` -> `Anti-Pattern 4: Skipping RLS Testing`
  `.planning/PROJECT.md` -> `Platform (foundation, not a sellable module) — Shared Kernel`
  Status 2026-04-14: CLOSED via Phase 1 para baseline Makerkit (10 migrations aplicadas em oohqeuvglzsslflzkchr, 13 tabelas public com RLS enabled, 36 policies, 26 triggers, 0 security advisors). Entidades Wonow-especificas (Supplier, Compliance, Onboarding, Contract) permanecem pendentes no item "Criar entidades base" abaixo.

- [ ] Criar entidades base de Supplier, Compliance, Onboarding e Contract
  Layer: `Layer 1`
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `MODULE 1: Compliance Intelligence (Layer 1 — current priority)`
  `.planning/REQUIREMENTS.md` -> `MODULE 2: Supplier Management (Layer 1 — current priority)`
  `.planning/REQUIREMENTS.md` -> `MODULE 3: Supplier Onboarding & Homologation (Layer 1 — current priority)`
  `.planning/REQUIREMENTS.md` -> `MODULE 7 (slim): Contract Expiry Control (Layer 1 — added to current priority on 2026-04-12)`
  Referencias de apoio:
  `.planning/research/ARCHITECTURE.md` -> `11.1 Module 7 slim - Contract Expiry Control`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`

- [~] Configurar observability
  Layer: plataforma compartilhada
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/PROJECT.md` -> `Tech Stack (Decided 2026-04-12)`
  `.planning/REQUIREMENTS.md` -> `PLAT-07`
  `.planning/research/ARCHITECTURE.md` -> `11.7 Observability Split (PLAT-07)`
  Referencias de apoio:
  `.planning/research/SUMMARY.md` -> `Stack Recommendation`
  Status 2026-04-14: Phase 5.1 em progresso. Plugin @kit/posthog instalado, monitoring env vars wired (NEXT_PUBLIC_MONITORING_PROVIDER=posthog, NEXT_PUBLIC_POSTHOG_KEY, NEXT_PUBLIC_POSTHOG_HOST), route _test-error pronta. Verification humana pendente (product event captured, test error surfaced, build-failure alert, webhook 401/500 alert).

- [ ] Configurar cache, rate limiting e secrets
  Layer: plataforma compartilhada
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/PROJECT.md` -> `Tech Stack (Decided 2026-04-12)`
  `.planning/REQUIREMENTS.md` -> `COMP-DATA-09`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/research/ARCHITECTURE.md` -> `2.4 Cache-Aside Data Acquisition Pattern`

- [ ] Configurar feature flags
  Layer: plataforma compartilhada
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/PROJECT.md` -> `Key Decisions`
  `.planning/REQUIREMENTS.md` -> `PLAT-08`
  `.planning/research/ARCHITECTURE.md` -> `11.8 Feature Flags Hybrid (PLAT-08)`
  Referencias de apoio:
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`

### Core do Produto

- [ ] Implementar data providers
  Layer: `Layer 1`
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `Data Sources`
  `.planning/research/ARCHITECTURE.md` -> `2.4 Cache-Aside Data Acquisition Pattern`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `Data Providers`
  `.planning/research/ARCHITECTURE.md` -> `2.1 Batch Supplier Compliance Scan (Core MVP Flow)`
  `.planning/research/STACK.md` -> `Brazil-Specific Libraries`

- [ ] Implementar rules engine de compliance
  Layer: `Layer 1`
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `Rules Engine`
  `.planning/research/ARCHITECTURE.md` -> `Pattern 3: REJECT Short-Circuit, FLAG Accumulate`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `MODULE 1: Compliance Intelligence (MVP)`
  `.planning/research/FEATURES.md` -> `Compliance Intelligence`

- [ ] Implementar batch scan e fluxo de HITL
  Layer: `Layer 1`
  GSD: usar o fluxo de fase do GSD; ao fechar o milestone, usar o fechamento de milestone do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `Workflow`
  `.planning/research/ARCHITECTURE.md` -> `2.1 Batch Supplier Compliance Scan`
  `.planning/research/ARCHITECTURE.md` -> `3.2 Compliance Check Lifecycle State Machine`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/research/SUMMARY.md` -> `Cross-Research Agreements`
  `.planning/research/FEATURES.md` -> `Compliance Intelligence`

- [ ] Implementar QSA cross-reference
  Layer: `Layer 1`
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `COMP-DATA-12`
  `.planning/PROJECT.md` -> `Key Decisions`
  `.planning/research/ARCHITECTURE.md` -> `11.2 QSA Cross-Referencing`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `MODULE 1: Compliance Intelligence (MVP)`

- [ ] Implementar Contract Expiry Control (slim)
  Layer: `Layer 1`
  GSD: usar o fluxo de fase do GSD; se isso encerrar um milestone, usar o fechamento de milestone do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `MODULE 7 (slim): Contract Expiry Control (Layer 1 — added to current priority on 2026-04-12)`
  `.planning/PROJECT.md` -> `MODULE 7 (slim): Contract Expiry Control (Current build priority — added 2026-04-12)`
  `.planning/research/ARCHITECTURE.md` -> `11.1 Module 7 slim - Contract Expiry Control`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `Key Decisions`
  `.planning/research/FEATURES.md` -> `Homologation and Documents`

- [ ] Implementar retention e jobs de suporte
  Layer: plataforma compartilhada do current build
  GSD: usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `PLAT-06`
  `.planning/research/ARCHITECTURE.md` -> `11.6 LGPD Retention`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `Platform (foundation, not a sellable module) — Shared Kernel`

- [ ] Implementar geracao de Risk Report
  Layer: `Layer 1`
  GSD: usar o fluxo de fase do GSD; ao fechar a primeira versao demonstravel como milestone, usar o fechamento de milestone do GSD
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `Risk Report`
  `.planning/PROJECT.md` -> `MODULE 1: Compliance Intelligence (MVP)`
  `.planning/research/ARCHITECTURE.md` -> `3.4 Risk Report Lifecycle State Machine`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `GTM`
  `.planning/research/SUMMARY.md` -> `Current Build Scope`

### UI Base

- [ ] Criar telas base para Supplier, Compliance e Contract
  Layer: `Layer 1`
  GSD: nao abrir fase formal so para task de UI isolada; se isso abrir uma fase de app shell/UI, usar o fluxo de fase do GSD
  Referencias principais:
  `.planning/research/ARCHITECTURE.md` -> `High-Level Component Map`
  `.planning/research/FEATURES.md` -> `Competitive Read`
  Referencias de apoio:
  `.planning/research/BENCHMARK_COMPARISON.md` -> `Current Build Priority: Supplier-First Layer 1`

- [ ] Criar/customizar tela de Login e Cadastro
  Layer: plataforma compartilhada
  GSD: nao documentado em `.planning`
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `PLAT-02`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/PROJECT.md` -> `Tech Stack (Decided 2026-04-12)`

- [ ] Criar/customizar tela de Dashboard
  Layer: plataforma compartilhada
  GSD: nao documentado em `.planning`
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `PLAT-04`
  `.planning/PROJECT.md` -> `Platform (foundation, not a sellable module) — Shared Kernel`
  `.planning/research/ARCHITECTURE.md` -> `High-Level Component Map`

- [ ] Criar/customizar tela de Supplier
  Layer: `Layer 1`
  GSD: nao documentado em `.planning`
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `MODULE 2: Supplier Management (Layer 1 — current priority)`
  `.planning/research/FEATURES.md` -> `Supplier Management`
  `.planning/research/BENCHMARK_COMPARISON.md` -> `1. Supplier Management`
  Referencias de apoio:
  `.planning/research/BENCHMARK_PARITY.md` -> `Linkana Feature Map`
  `.planning/research/BENCHMARK_PARITY.md` -> `Pivot Feature Map`

- [ ] Criar/customizar tela de Compliance
  Layer: `Layer 1`
  GSD: nao documentado em `.planning`
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `MODULE 1: Compliance Intelligence (Layer 1 — current priority)`
  `.planning/research/FEATURES.md` -> `Compliance Intelligence`
  `.planning/research/ARCHITECTURE.md` -> `2.1 Batch Supplier Compliance Scan`
  Referencias de apoio:
  `.planning/research/BENCHMARK_PARITY.md` -> `ZIP-RISK-01`
  `.planning/research/BENCHMARK_PARITY.md` -> `PIV-RISK-01`

- [ ] Criar/customizar tela de Contract
  Layer: `Layer 1` agora; `Layer 2` depois para CLM completo
  GSD: nao documentado em `.planning`
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `MODULE 7 (slim): Contract Expiry Control (Layer 1 — added to current priority on 2026-04-12)`
  `.planning/PROJECT.md` -> `MODULE 7 (slim): Contract Expiry Control (Current build priority — added 2026-04-12)`
  `.planning/research/ARCHITECTURE.md` -> `11.1 Module 7 slim - Contract Expiry Control`
  Referencias de apoio:
  `.planning/research/BENCHMARK_COMPARISON.md` -> `Layer 2: P2P`
  `.planning/research/FEATURES.md` -> `Layer 2: P2P`

- [ ] Criar workspace de Homologation / Documentos
  Layer: `Layer 1`
  GSD: nao documentado em `.planning`
  Referencias principais:
  `.planning/REQUIREMENTS.md` -> `MODULE 3: Supplier Onboarding & Homologation (Layer 1 — current priority)`
  `.planning/research/FEATURES.md` -> `Homologation and Documents`
  `.planning/research/ARCHITECTURE.md` -> `11.9 Revised Build Order (Priority-Driven, Vercel-Native)`
  Referencias de apoio:
  `.planning/research/BENCHMARK_COMPARISON.md` -> `2. Homologation Workflow`
  `.planning/research/BENCHMARK_PARITY.md` -> `LNK-ONB-01`
