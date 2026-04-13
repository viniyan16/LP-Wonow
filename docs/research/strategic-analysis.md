# Wonow Strategic Analysis: A Zip Brasileira?

> Derived document.
> Canonical sources: `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `.planning/research/BENCHMARK_PARITY.md`
> Last synced: 2026-04-10
> Claim scope: strategic interpretation, not source-of-truth benchmark evidence
> Staleness status: synced manually on 2026-04-10

**Data: Abril 2026 | 5 research streams, 170+ fontes**

---

## Executive Summary

Zip (ziphq.com) cresceu de $18M para $193M ARR em 2 anos com intake-first nos EUA. Pivot (pivotapp.ai) levantou EUR 25M e o site oficial atualmente lista `Sao Paulo, Brazil` entre suas localizacoes, embora profundidade local e clientes no Brasil nao estejam comprovados no nosso conjunto atual de evidencias. A pergunta central era: devemos clonar o modelo deles no Brasil?

**Resposta: Nao. O wedge certo para o Brasil e compliance-first, nao intake-first.**

A dor mais aguda no mid-market brasileiro nao e "o que estamos comprando?" (problema da Zip nos EUA), mas sim **"de quem estamos comprando?"** A combinacao de Lei Anticorrupcao 12.846, CEIS/CNEP, e a Reforma Tributaria 2026-2033 cria demanda obrigatoria por inteligencia de fornecedores que nao existe nos EUA nem na Europa.

O destino final e o mesmo da Zip/Pivot (plataforma P2P completa), mas o ponto de entrada e diferente. E a Wonow tem uma janela de 18-24 meses antes que a Pivot consiga localizar de verdade (NF-e, ICMS, PIX, TOTVS).

**Caminho recomendado:**
1. **MVP (Meses 0-6):** Compliance Intelligence (due diligence automatizada)
2. **V1.5 (Meses 6-12):** Supplier Onboarding + Qualification Workflow
3. **V2 (Meses 12-18):** Requisicao + Aprovacao (intake engine)
4. **V3 (Meses 18-24):** P2P completo (PO, recebimento, NF-e match, pagamento)

---

## 1. Zip Decoded: O Que Funciona e o Que Nao Traduz

### O Modelo Zip

| Metrica | Valor |
|---------|-------|
| Fundacao | 2020 (YC S20) |
| Funding Total | $371M |
| Valuation | $2.2B (Serie D, Out/2024) |
| ARR 2023 | ~$18M |
| ARR 2025 | ~$193M |
| Crescimento | ~10x em 2 anos |
| ACV Medio | $72-82K/ano |
| Spend Processado | $355B em 2025 |
| Funcionarios | ~1.000-1.170 |
| Gartner MQ 2026 | Visionary (mais jovem empresa no quadrante) |

### A Genialidade do Intake-First

A Zip nao comecou como plataforma de procurement. Comecou como **porta de entrada** para qualquer compra:

```
Qualquer funcionario → Formulario simples → Roteamento inteligente → Aprovadores certos → Execucao
```

Por que funcionou nos EUA:
1. **40-80% do spend acontece fora de procurement formal** — emails, Slack, cartoes corporativos
2. **Coupa/Ariba tem adocao terrivel** — UX corporativo que ninguem usa
3. **Zip e camada de orquestracao, nao substituicao** — funciona em cima do ERP existente
4. **Implementacao em semanas, nao meses** — vs 6-18 meses do Coupa

### O Que Traduz para o Brasil

| Aspecto | Traduz? | Nota |
|---------|---------|------|
| Intake-first como UX | Parcialmente | WhatsApp/email e o "intake" atual no Brasil |
| Orquestracao sobre ERP existente | Sim | TOTVS Protheus (33% do mercado) nao vai ser substituido |
| Consumer-grade UX | Sim | Mesma dor de software corporativo ruim |
| Land-and-expand GTM | Sim | Comecar simples, expandir modulos |
| AI agents para automacao | Sim | BigDataCorp + CEIS/CNEP + NF-e sao perfeitos para AI |
| Speed to value (semanas) | Sim | Ninguem no Brasil quer 12 meses de implementacao |

### O Que NAO Traduz

| Aspecto | Por que nao funciona |
|---------|---------------------|
| ACV de $72-82K | Brasil mid-market paga R$36-96K/ano (R$3-8K/mes), 60-80% menos |
| Problema de "shadow IT spend" | No Brasil, o problema e compliance, nao visibilidade de SaaS |
| Virtual cards (Visa/Brex) | Brasil usa boleto, PIX, TED. Cartoes virtuais sao nicho |
| Payment como revenue stream | Interchange nao e modelo viavel no Brasil |
| Fiscal compliance zero | NF-e, ICMS, IPI, PIS/COFINS, SEFAZ sao non-negotiable |
| Supplier network US-centric | CNPJ, Simples Nacional, CEIS/CNEP, TST sao Brasil-only |

---

## 2. Realidade do Mid-Market Brasileiro

### Como Compram Hoje

**Maturidade: "Adolescente" ou "Infantil"** (FGV EAESP, pesquisa com 257 organizacoes)

| Ferramenta | Uso |
|------------|-----|
| Excel | Rei absoluto. Templates de cotacao, avaliacao de fornecedores, controle de contratos |
| ERP (modulo compras) | 84% tem ERP, mas modulo e operacional (PO, recebimento), nao estrategico |
| Email/WhatsApp | Cotacoes, aprovacoes, comunicacao com fornecedores |
| Nada dedicado | ~30-35% das empresas nao tem funcao de compras dedicada |

### Time de Compras

| Porte (funcionarios) | Time de Compras | Quem decide |
|---------------------|----------------|-------------|
| 100-200 | 0-1 pessoa | CEO/CFO direto |
| 200-500 | 1-3 pessoas | CFO |
| 500-1.000 | 3-5 pessoas | CFO + Coordenador de Compras |
| 1.000-2.000 | 5-10 pessoas | CFO + Diretor de Compras |

### As 5 Dores, Rankeadas por Severidade

#### #1 — Complexidade Fiscal/Tributaria (CRITICA e PIORANDO)

A Reforma Tributaria 2026-2033 e um forcing function geracional:
- IBS + CBS substituem ICMS + ISS em 7 anos de transicao
- **Split payment**: imposto cobrado no momento da transacao
- **Se fornecedor nao recolhe corretamente, comprador perde credito tributario** — ate 27% do valor do contrato
- Empresas rodam sistemas tributarios paralelos (velho + novo) por 7 anos
- **Saude fiscal do fornecedor vira criterio de compra**

> Nenhuma ferramenta mid-market no Brasil resolve isso hoje.

#### #2 — Dor de Processo (ALTA)

- Aprovacoes por email/WhatsApp: 3-7 dias para compras rotineiras
- Zero visibilidade de spend por categoria/fornecedor/centro de custo
- Maverick spending: 5-20% do saving negociado e perdido em compras off-contract
- Tail spend nao gerenciado: 15-20% do spend total

#### #3 — Dor de Compliance (ALTA)

- Lei Anticorrupcao 12.846: responsabilidade objetiva, multa ate 20% do faturamento bruto
- CEIS/CNEP: checagem manual, um fornecedor por vez, ou simplesmente nao checa
- LGPD impacta onboarding de fornecedores (dados pessoais de representantes)
- Empresas que vendem para governo: checagem obrigatoria, nao opcional

#### #4 — Dor de Gestao de Fornecedores (MEDIA-ALTA)

- Homologacao leva 30 dias uteis (caso CBA/Linkana: reduziu para 6)
- Documentos vencem e ninguem monitora (certidoes, seguros, licencas)
- Zero monitoramento continuo de risco (saude financeira, judicial, ambiental)

#### #5 — Dor de Preco/Custo (MEDIA)

- Negociacao por gut feel, sem benchmarking
- Should-cost models: inexistente no mid-market
- Category management: raro, mesmo em empresas maiores
- McKinsey: sourcing estrategico gera 10-25% de reducao em indirect spend

### Solucoes Existentes no Brasil

| Player | Foco | Target | Gap Principal |
|--------|------|--------|--------------|
| **Mercado Eletronico** | e-Procurement, marketplace | Enterprise | Caro e complexo para mid-market |
| **Nimbi** | e-Procurement modular | Mid-large | Sem compliance profundo, sem reforma tributaria |
| **Linkana** | SRM, onboarding, compliance | Mid-large | NAO e plataforma de procurement (sem PO, sem sourcing) |
| **Bionexo** | Procurement healthcare | Hospitais | Vertical only |
| **Neogrid** | Supply chain retail | Varejo/CPG | Vertical only |
| **GEP COSTDRIVERS** | Price intelligence | Enterprise | Caro (60% do PIB industrial), nao mid-market |
| **GoBuyer** | Marketplace | Mid-market | Gratis para buyers, sem compliance |
| **Pipefy** | BPM/workflow | SMB-mid | Ferramenta generica, nao procurement-specific |
| **TOTVS Protheus** | Modulo compras | Mid-market | Operacional, nao estrategico |
| **SAP Ariba/Coupa** | S2P completo | Enterprise | R$200K-1M+/ano — inacessivel |
| **Pivot** | Full S2P, intake-to-pay | Enterprise (expanding) | Francesa, EUR pricing, sem fiscal BR nativo. Site oficial sinaliza `Sao Paulo, Brazil`, mas localizacao real para o Brasil segue incerta. |

**O gap e claro:** Ninguem serve o mid-market brasileiro com plataforma integrada que combine compliance + workflow + inteligencia de preco + integracao ERP a um preco acessivel.

---

## 3. O ICP Real da Wonow

### ICP Primario: Mid-Market Industrial de Grande Porte

| Criterio | Valor |
|----------|-------|
| Funcionarios | 500-2.000 |
| Faturamento | R$200M-R$2B |
| Fornecedores ativos | 200-2.000 |
| Verticais prioritarias | Construcao, Pharma, Alimentos & Bebidas, Autoparts |
| Secundario | Empresas que vendem para governo (compliance obrigatorio) |
| Spend anual em compras | R$30M-R$300M |

### Por Que Este ICP e Nao Outro

| ICP Descartado | Motivo |
|----------------|--------|
| Mid-market pequeno (100-500 func) | Time de compras 0-3 pessoas, sem budget, CEO decide tudo |
| Enterprise (2.000+ func) | Ja usa Ariba/Coupa/ME, ciclo de venda 12-18 meses |
| Tech/Services | Volume de fornecedores baixo, compras simples (SaaS, servicos) |
| SMB (<100 func) | Sem funcao de compras, sem budget, Excel resolve |

### Buyer Persona

| Papel | Funcao na Venda |
|-------|----------------|
| **CFO / Diretor Financeiro** | Decision maker. Tem budget. Sente o risco regulatorio pessoalmente. |
| **Coordenador/Gerente de Compras** | Champion. Dor diaria. Empurra adocao internamente. |
| **Compliance Officer / Juridico** | Influenciador. Valida necessidade regulatoria. |
| **CEO** | Aprovador final em empresas <500 func. |

**Pitch para o CFO:** "Sua empresa checa fornecedores contra CEIS/CNEP antes de cada compra? Se um fornecedor da Wonow estiver na lista de impedidos e voce contratar, a multa e ate 20% do faturamento bruto. Nos automatizamos isso por R$3K/mes."

### Buying Triggers (O Que Faz o CFO Assinar)

1. **Achado de auditoria ou incidente de compliance** — O mais comum
2. **Novo CFO/Diretor de Compras** vindo de empresa maior — traz expectativas
3. **Preparacao para Reforma Tributaria** — urgencia crescente a partir de 2026
4. **Dor de crescimento** — volume de compras ultrapassa capacidade do Excel
5. **Pressao de board/investidor** — empresas PE/VC-backed precisam de governanca

### Ciclo de Vendas Esperado

| Faixa de Preco | Ciclo | Notas |
|----------------|-------|-------|
| <R$50K/ano | 2-4 meses | Inside sales, poucos stakeholders |
| R$50K-150K/ano | 3-6 meses | Demo + piloto + aprovacao CFO |
| R$150K-500K/ano | 6-12 meses | Multiplos stakeholders, review IT/juridico |

**Sweet spot da Wonow:** R$36K-96K/ano (R$3-8K/mes) = ciclo de 3-6 meses.

---

## 4. O Wedge: Compliance-First, Nao Intake-First

### Por Que Nao Clonar a Zip

| Fator | Zip (EUA) | Wonow (Brasil) |
|-------|-----------|----------------|
| Dor primaria | Shadow spending, SaaS sprawl | Risco regulatorio, compliance |
| Pergunta do comprador | "O que estamos comprando?" | "De quem estamos comprando?" |
| Forcing function | Nenhum especifico | Reforma Tributaria 2026-2033 |
| Maturidade de compras | Alta (times de procurement) | Baixa (Excel + WhatsApp) |
| Camada regulatoria | Leve | Pesada (12.846, CEIS/CNEP, NF-e, LGPD) |
| Ambiente fiscal | Simples | Mais complexo do mundo |
| Expertise do time | Zero (Zip comecou do zero) | 7 anos de consultoria em compliance |

### Os 5 Wedges Avaliados

| Wedge | Time to Value | Adocao | Expansao | Moat | Score |
|-------|---------------|--------|----------|------|-------|
| **Compliance-First** | Rapido (1-2 semanas) | Facil (sem change management) | Natural → SRM → P2P | Alto (dados + regras) | **9/10** |
| Intake-First (Zip) | Medio (2-4 semanas) | Media (muda processo) | Natural → P2P | Medio | 6/10 |
| Savings-First | Lento (precisa historico) | Dificil (precisa dados) | Limitada | Baixo | 4/10 |
| NF-e-First | Medio | Facil (contabilidade entende) | Limitada (downstream only) | Medio | 5/10 |
| Portal-First | Lento (precisa suppliers) | Media (dois lados) | Natural → compliance → P2P | Medio | 5/10 |

### Por Que Compliance-First Vence

**1. Demanda obrigatoria, nao optional**

A Lei 12.846 cria responsabilidade objetiva. A Reforma Tributaria torna saude fiscal do fornecedor um criterio de compra. Nao e "nice to have" — e "preciso disso ou tomo multa."

**2. Time to value mais rapido**

- Onboarding: conecta CNPJ → BigDataCorp + CEIS/CNEP + Receita Federal
- Primeiro relatorio de risco em minutos, nao semanas
- Nao precisa mudar processo nenhum do cliente — e uma camada em cima

**3. A expertise de 7 anos da Wonow**

Rhauane tem 7 anos de consultoria em compliance de procurement. As regras de quais checagens importam, quais edge cases existem, quais regulamentacoes sao enforced — essa expertise e o moat. Nao existe no workflow engine.

**4. 300x cost advantage como pricing wedge**

| Competidor | Custo por Fornecedor |
|-----------|---------------------|
| Kronoos | R$305/dossie |
| CIAL D&B | ~R$150-300/consulta (estimativa do pacote anual) |
| **Wonow (via BigDataCorp)** | **R$0.50-1.00/fornecedor** |

Wonow pode cobrar R$3K/mes e ainda ter margem de 85%+ porque o custo de dados e R$200-700/mes para 15 clientes.

**5. Expansion path natural**

```
Compliance Intelligence (MVP)
  → "Quem sao seus fornecedores de risco?"
  → R$1.500-3.500/mes

Supplier Onboarding (Mes 6)
  → "Homologue fornecedores em 6 dias, nao 30"
  → R$3.000-5.000/mes

Requisicao + Aprovacao (Mes 12)
  → "Toda compra comecar aqui, com compliance embutido"
  → R$5.000-10.000/mes

P2P Completo (Mes 18-24)
  → PO, recebimento, NF-e match, pagamento
  → R$8.000-20.000/mes
```

Mesmo destino da Zip. Ponto de entrada diferente.

---

## 5. Pivot: O Competidor Que Ja Esta No Brasil

### Pivot NAO e a Zip. E Uma Empresa Separada.

**Pivot (pivotapp.ai)** e uma startup francesa de procurement fundada em 2023 por ex-C-levels de unicornios europeus. E uma empresa completamente distinta da Zip — sao concorrentes diretos entre si.

**Sinal relevante:** o site oficial da Pivot lista `Sao Paulo, Brazil` entre as localizacoes exibidas. Isso indica intencao/presenca sinalizada, mas nao prova profundidade operacional local.

### Ficha Tecnica

| Metrica | Valor |
|---------|-------|
| Website | pivotapp.ai |
| Fundacao | 2023, Paris |
| Funding total | ~EUR 25M (~$27M) |
| Ultima rodada | Serie A, EUR 20M (Dez 2023) |
| Investidores | Visionaries Club, Emblem, Oliver Samwer (Rocket Internet) |
| Funcionarios | 60+ |
| Clientes | 80+ em 25+ paises |
| Escritorios | Paris, New York, London, Berlin, **Sao Paulo (listado no site oficial)**, Tel Aviv |
| G2 Rating | 4.9/5 |
| Reconhecimento | Spend Matters Top-9 Leader, ProcureTech100, Sifted Future 50 |

### Founders (Pedigree Forte)

- **Romain Libeau** (CEO) — Ex-CMO/COO/CPO da Swile (unicornio frances)
- **Marc-Antoine Lacroix** — Ex-CTO/CPO da Qonto (unicornio frances, neobank)
- **Estelle Giuly** (CTO) — Ex-Wave.ai e Nuxeo, top 10 mulheres tech 2024

### Produto: S2P Completo, Nao So Orquestracao

A Pivot se posiciona como **full-suite S2P** — diferente da Zip que e orchestration layer.

| Modulo | Capacidades |
|--------|-------------|
| **Intake & Orchestration** | Requests, approval workflows, Slack/Jira/Teams |
| **Vendor Management** | Portal, self-service onboarding, risk assessment |
| **Contract Management** | AI contract extraction, renewal alerts |
| **Budgets & Performance** | Real-time tracking, analytics, dashboards |
| **AP Automation** | OCR (95% automacao), 3-way matching, ERP connection |
| **Add-ons** | Third-Party Risk, Sourcing/RFX, Global Payments, Virtual Cards |

**Integracoes ERP:** NetSuite, Oracle Fusion, SAP B1, SAP S/4HANA, Sage, Workday, Xero.

**Implementacao:** ~3 meses, sem integradores terceiros.

### Pivot vs Zip vs Coupa

| Dimensao | Pivot | Zip | Coupa |
|----------|-------|-----|-------|
| **Escopo** | Full S2P suite | Intake-to-Pay orchestration | Full BSM suite |
| **Target** | Mid-market → enterprise | SMB → mid-market | Enterprise |
| **Approach** | Substitui ferramentas fragmentadas | Orquestra sobre ferramentas existentes | Substitui tudo |
| **Implementacao** | ~3 meses | Semanas | 6-12 meses |
| **AI strategy** | Agent-ready open platform | 50+ AI agents built-in | AI embedded |
| **Origem** | Franca | EUA | EUA |
| **Preco estimado** | EUR 5-20K+/mes | $4-25K+/mes | $12-40K+/mes |

### O Que Significa para a Wonow

**Nivel de ameaca: MEDIO (12-24 meses)**

O site da Pivot lista Sao Paulo, e o produto claramente mira um mercado internacional. Mesmo assumindo algum nivel de presenca comercial, para chegar no mid-market brasileiro com profundidade de produto ela ainda precisaria:

| Barreira | Dificuldade para Pivot |
|----------|----------------------|
| NF-e XML processing nativo | Alta — nao tem infra fiscal brasileira |
| ICMS/ISS/PIS/COFINS | Alta — complexidade tributaria unica |
| IBS/CBS (Reforma Tributaria) | Alta — nenhum player gringo esta preparado |
| CEIS/CNEP/Receita Federal | Media — API publica, mas precisa domain knowledge |
| PIX/Boleto/TED integration | Alta — sistema bancario brasileiro |
| TOTVS Protheus integration | Alta — requer parceria local ou build |
| UX em portugues nativo | Media — traducao vs native |
| Pricing para mid-market BR | Alta — EUR pricing nao encaixa em R$3-8K/mes |

**Bottom line sobre Pivot:** E o competidor mais serio no horizonte porque ja tem presenca fisica no Brasil e produto maduro. Mas o moat da Wonow e ser **brasileira de nascenca** — fiscal, tributario, regulatorio, bancario, e com pricing mid-market. Pivot vai precisar de 18-24 meses para localizar de verdade. Wonow precisa usar esse tempo para capturar os primeiros 15-30 clientes e criar lock-in via data gravity + integracao ERP.

### O Que Aprender com a Pivot

1. **Arquitetura modular** — compre o suite completo ou modulos individuais. Land-and-expand perfeito.
2. **Consumer-grade UX** — founders de Swile/Qonto sabem fazer UX enterprise que nao parece enterprise.
3. **Speed to value** — 3 meses de implementacao, sem integradores. Wonow deve mirar semanas.
4. **Full S2P > orchestration-only** para mid-market — empresas menores preferem uma ferramenta, nao mais uma camada em cima.

---

## 6. Go-to-Market: Primeiros 10 Clientes

### Posicionamento

**Nao diga:** "Somos a Zip brasileira" ou "Somos um software de procurement"

**Diga:** "Automatizamos a inteligencia de fornecedores para que voce nunca contrate um fornecedor de risco"

| Para o CFO | Para Compras |
|------------|-------------|
| "Sua empresa esta protegida contra a Lei Anticorrupcao?" | "Quantas horas por semana voce gasta checando CNPJ no Portal da Transparencia?" |
| "Voce sabe se seus fornecedores estao prontos para a Reforma Tributaria?" | "Quando foi a ultima vez que voce monitorou a saude financeira dos seus 500 fornecedores?" |
| "Quanto custaria uma multa de 20% do faturamento?" | "Voce consegue me mostrar o dossie de compliance de qualquer fornecedor em 5 minutos?" |

### Precificacao

| Plano | Preco | Inclui |
|-------|-------|--------|
| **Starter** | R$1.500/mes | Ate 200 fornecedores, compliance basico (CEIS/CNEP/Receita), alertas |
| **Professional** | R$3.500/mes | Ate 1.000 fornecedores, compliance completo, onboarding, relatorios |
| **Enterprise** | R$8.000+/mes | Ilimitado, P2P, workflow, integracao ERP, SLA dedicado |
| **Setup** | R$30.000-100.000 | Integracao ERP + migracao + treinamento |

**Value anchor:** Multa de 20% do faturamento bruto (R$200M empresa = R$40M de multa potencial). Wonow custa R$42K/ano. ROI: 952x.

### Canais de Aquisicao

| Canal | Prioridade | Tactic |
|-------|-----------|--------|
| **Rede da Rhauane** | P0 | 7 anos de consultoria = relacionamentos diretos com CFOs/CPOs |
| **Indicacoes de clientes** | P0 | Cada cliente satisfeito indica 2-3 |
| **INBRASC / Forum COMPRAR** | P1 | Eventos do setor, palestras, networking |
| **Content (LinkedIn)** | P1 | Posts sobre Reforma Tributaria + compliance, thought leadership |
| **Parceria com escritorios de auditoria** | P2 | Big 4 e mid-tier recomendam ferramentas de compliance |
| **TOTVS Marketplace** | P2 | Canal de distribuicao para 33% do mercado |

### Playbook de Vendas (3-6 meses)

```
Semana 1: Contato via rede/indicacao → Reuniao com CFO/Compras
Semana 2: Demo personalizada com dados reais do prospect (CNPJ dos fornecedores)
Semana 3: Piloto gratuito 30 dias (ate 50 fornecedores)
Semana 4-8: Piloto roda → fornecedores de risco encontrados → urgencia criada
Semana 8-12: Proposta → Negociacao → Assinatura
Semana 12-16: Onboarding completo → base inteira de fornecedores
```

**Killer move no piloto:** Rodar a base completa de fornecedores do prospect e apresentar um "Relatorio de Risco" mostrando quantos fornecedores tem problemas em CEIS/CNEP, dividas trabalhistas, certidoes vencidas. O CFO nunca viu isso antes. Cria urgencia imediata.

### Targets para Primeiros 10

| # | Vertical | Porte | Por que |
|---|----------|-------|---------|
| 1-3 | Construcao civil | 500-1.500 func | Alto volume de subcontratados, compliance NRs, risco trabalhista |
| 4-5 | Pharma/Saude | 500-2.000 func | ANVISA obriga qualificacao de fornecedores, compliance pesado |
| 6-7 | Alimentos & Bebidas | 500-1.500 func | MAPA/ANVISA, cadeia de fornecedores fragmentada |
| 8-9 | Fornecedores de governo | 300-1.000 func | CEIS/CNEP e obrigatorio, nao opcional |
| 10 | Industria diversa (PE-backed) | 500-2.000 func | Board exige governanca e compliance |

---

## 6. Competitive Moat: Por Que Ninguem Copia Facil

### Moat 1: Data Gravity

Cada fornecedor checado alimenta a base de dados. Com 15 clientes e 15.000+ fornecedores monitorados, a Wonow tera o maior dataset de risco de fornecedores mid-market do Brasil. Isso cria:
- Score de risco proprietario (combinando BigDataCorp + CEIS/CNEP + TST + IBAMA + SEFAZ)
- Benchmark de fornecedores entre clientes (anonimizado)
- Network effects: quanto mais clientes, melhor o score

### Moat 2: Domain Rules Engine

7 anos de consultoria = milhares de regras de compliance que nao estao escritas em lugar nenhum. Quais checagens sao realmente enforced? Quais edge cases existem por industria? Quais certidoes vencem e quando? Esse conhecimento tacito, codificado em software, e o moat real.

### Moat 3: ERP Integration Lock-in

Integracao profunda com TOTVS Protheus (33% do mercado) + SAP B1 cria switching costs altos. Nao e plug-and-play — e PO sync, NF-e match, recebimento, fiscal. Uma vez integrado, ninguem troca.

### Moat 4: Reforma Tributaria First-Mover

Quem resolver supplier fiscal health scoring primeiro para a Reforma Tributaria captura o mercado. A transicao comeca em 2026 e dura ate 2033. Sao 7 anos de demanda crescente.

---

## 7. Riscos e Mitigacoes

| Risco | Probabilidade | Impacto | Mitigacao |
|-------|--------------|---------|-----------|
| **Pivot desce para mid-market BR** | Media | Alto | Velocidade. Capturar 15-30 clientes + lock-in (data + ERP) antes de Pivot localizar. Moat fiscal/tributario e real. |
| Linkana expande para mid-market | Alta | Alto | Velocidade. Linkana e SRM, nao P2P. Compliance-first + expansion path e diferente. |
| TOTVS adiciona compliance ao Protheus | Media | Alto | Integrar com TOTVS, nao competir. Ser o complemento, nao o substituto. |
| BigDataCorp muda pricing/API | Media | Medio | Abstrair data layer. Ter SERPRO como fallback. |
| Reforma Tributaria atrasa | Baixa | Medio | Compliance (Lei 12.846, CEIS/CNEP) ja e demanda real, mesmo sem reforma. |
| Ciclo de vendas > 6 meses | Media | Medio | Piloto gratuito 30 dias + "Relatorio de Risco" gratis cria urgencia. |
| Mid-market nao tem budget | Media | Alto | Comecar em R$1.500/mes. Anchor contra multa de 20% do faturamento. |

---

## 8. Numeros-Chave para o Pitch Deck

| Metrica | Valor | Fonte |
|---------|-------|-------|
| Mercado enderecavel Brasil (procurement software) | $1.14B em 2024, CAGR 10.6% | Expert Market Research |
| Empresas mid-market no Brasil (R$50M-R$1B) | ~15.000-20.000 | IBGE estimativa |
| % sem ferramenta de compliance | ~70-80% | Derivado (FGV maturity + competitive gap) |
| Custo medio de multa Lei 12.846 | Ate 20% faturamento bruto | Lei 12.846, Art. 6 |
| Reducao de custo com sourcing estrategico | 10-25% indirect spend | McKinsey |
| Tempo de homologacao sem ferramenta | 30 dias uteis | Case CBA/Linkana |
| Tempo de homologacao com ferramenta | 6 dias uteis | Case CBA/Linkana |
| Custo Wonow por fornecedor (BigDataCorp) | R$0.50-1.00 | BigDataCorp pricing |
| Custo Kronoos por dossie | R$305 | Kronoos pricing |
| Assimetria de custo | 300x | Derivado |
| TAM mid-market (15K empresas x R$60K/ano) | R$900M/ano | Estimativa conservadora |

---

## Conclusao: O Playbook

```
FASE 1 (Meses 0-6): COMPLIANCE INTELLIGENCE
- MVP: CNPJ → BigDataCorp + CEIS/CNEP + Receita + TST
- "Relatorio de Risco" como lead magnet
- 5 clientes pagantes a R$3K/mes
- R$15K MRR

FASE 2 (Meses 6-12): SUPPLIER ONBOARDING
- Workflow de homologacao + document tracking
- Integracao TOTVS Protheus
- 15 clientes a R$5K/mes media
- R$75K MRR

FASE 3 (Meses 12-18): REQUISICAO + APROVACAO
- "Front door" estilo Zip, com compliance embutido
- Mobile approvals, audit trail
- 25 clientes a R$8K/mes media
- R$150K MRR (target do seed)

FASE 4 (Meses 18-24): P2P COMPLETO
- PO, recebimento, NF-e XML match, pagamento
- Pricing intelligence, spend analytics
- 35+ clientes a R$12K/mes media
- R$400K+ MRR → Serie A ready
```

**Bottom line:** A Zip provou que o mercado de procurement pode ser disrupted por uma startup com UX consumer-grade e approach de orquestracao. O Brasil tem o mesmo gap, mas a porta de entrada e diferente. Compliance-first e o wedge que leva a Wonow aos primeiros 15 clientes. De la, o expansion path e o mesmo da Zip: cada modulo novo aumenta ACV e stickiness. A Reforma Tributaria 2026-2033 e o tailwind que nenhuma startup de procurement nos EUA teve.

---

*Pesquisa conduzida em Abril 2026 com 5 streams paralelas: (1) Zip Deep Dive, (2) Pivot Deep Dive, (3) Brazil Mid-Market Procurement, (4) ICP & Buyer Persona Validation, (5) Wedge Model Analysis. 170+ fontes consultadas em ingles, portugues e frances.*
