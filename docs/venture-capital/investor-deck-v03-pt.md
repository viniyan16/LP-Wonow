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

# Wonow -- Investor Deck v0.3 (PT-BR)

_Versao: v0.3 | 2026-04-06 | Seed_
_Anterior: v0.2 (2026-04-06)_

---

## O que mudou (v0.2 para v0.3)

| Slide | Mudanca |
|-------|---------|
| Posicionamento | De "compliance-first wedge" para plataforma modular de 10 modulos. Compliance continua como gancho de entrada, mas o produto cobre S2P/P2P completo. |
| Problema | Manteve os 5 pain points rankeados. Removeu persona "Mike" com foto de stock. Corrigiu FCPA (EUA) para Lei 12.846 (Brasil). |
| Tecnologia | Removeu claims de Neo4j com 16M nos e LLMs fine-tuned. Agora reflete stack real: Makerkit + Supabase + Temporal + Mastra + Mistral. |
| Mercado | Corrigiu $23B global para US$542M Brasil combinado. Fonte verificada. |
| Competicao | Ajustada a formulacao sobre Pivot: o site oficial sinaliza `Sao Paulo, Brazil`, mas profundidade operacional/localizacao para o Brasil nao esta comprovada no nosso conjunto atual de evidencias. |
| Traction | Removeu metricas aspiracionais vendidas como reais. Agora: pre-produto, status honesto. |
| Pricing | Removeu tiers fixos (Starter/Professional/Enterprise). Modelo agora e proposta comercial por cliente, igual Zip e Pivot. Range interno: R$5-35K/mo + setup R$30-100K. Ciclo B2B medio/longo (3-6 meses). |
| Stack AI | Adicionou Mastra como AI framework. Mistral primario, Anthropic fallback. |

---

## Visao geral do deck

12 slides + appendix. Alvo: 3-5 min de pitch, 10 min com Q&A.

Narrativa: Problema real com dados → Timing regulatorio → Plataforma de 4 camadas → Mercado → Competicao → Unit economics → Playbook → Time → Traction → Ask

Pitch em um paragrafo:

Empresas brasileiras de medio e grande porte compram no escuro. O time de compras gasta 40% do tempo em burocracia, checa compliance manualmente (quando checa), e negocia preco por feeling. A Reforma Tributaria muda isso: a partir de agora, a saude fiscal do fornecedor afeta direto o caixa do comprador. A Wonow automatiza essas checagens e decisoes. Custa R$1 por fornecedor onde a alternativa manual custa R$305. A Zip fez isso nos EUA e vale $2.2B. A Pivot levantou EUR 25M pra fazer na Europa. Nenhuma das duas consegue servir o Brasil: sem NF-e, sem TOTVS, sem fiscal brasileiro. A gente faz.

---

## Slide 1: Capa

**Wonow**

Inteligencia regulatoria para compras corporativas.

"De quem voce esta comprando? Quanto está gastando? Wonow responde em segundos."

Seed Round | R$2.5M
Rhauane (CEO) | Luiz A. (CPTO) | Vinicius Yan (Head of Engineering) | Thiago (Business)

---

## Slide 2: O problema

**Titulo:** O mid-market/enterprise brasileiro compra no escuro

84% das empresas medias e grandes tem ERP (pesquisa FGV, 2,300+ empresas). Mas o modulo de compras so faz pedido e recebimento. O resto -- compliance, aprovacao, inteligencia de preco, gestao de fornecedor -- roda em Excel, email e WhatsApp. A

| # | Dor | O que acontece | Impacto |
|---|-----|---------------|---------|
| 1 | Complexidade fiscal (CRITICA) | Reforma Tributaria 2026-2033: IBS + CBS substituem ICMS + ISS. Split payment cobra imposto no ato. Fornecedor que nao recolhe corretamente = comprador perde credito tributario. | Ate 27% do valor de compra em risco por transacao |
| 2 | Processo lento (ALTA) | Aprovacao por email/WhatsApp: 3-7 dias para compras de rotina. Sem visibilidade de spend. 5-20% do saving negociado perdido em compras fora de contrato. | 40%+ do tempo de compras em burocracia (FGV EAESP) |
| 3 | Compliance manual (ALTA) | Lei 12.846: responsabilidade objetiva, multa ate 20% do faturamento bruto. Checagem manual no Portal da Transparencia, um CNPJ por vez. Ou simplesmente nao checa. | Empresa de R$200M = R$40M de multa potencial |
| 4 | Fornecedores no escuro (MEDIA-ALTA) | Homologacao leva 30 dias uteis. Documentos vencem sem monitoramento. Zero acompanhamento de risco apos onboarding. | Risco regulatorio nao detectado ate virar incidente (caso CBA/Linkana) |
| 5 | Preco por feeling (MEDIA) | Sem benchmarking de mercado. Sem should-cost. Category management e raro. | 10-25% de sobrepagamento em spend indireto (McKinsey) |

FGV EAESP pesquisou 257 organizacoes brasileiras e classificou a maturidade de compras. O mid-market se concentra nos niveis "Adolescente" e "Infantil". A maioria nao tem processo sistematico, muito menos tecnologia.

**Ponto de conversa:** "Pergunta simples pro CFO: dos seus 500 fornecedores, quantos estao com a Receita em dia agora? Ninguem sabe. Ate hoje isso era um risco reputacional. Com a Reforma Tributaria, vira um risco financeiro direto: 27% de cada transacao."

---

## Slide 3: Por que agora

**Titulo:** Tres forcas ao mesmo tempo

**1. Reforma Tributaria (2026-2033)**

```
2026          2027-2029        2030-2032        2033
  |              |                |              |
IBS/CBS       Transicao        Phase-out       Sistema
teste         (sistemas        (split          novo
              paralelos)       payment          exclusivo
                               obrigatorio)
```

A saude fiscal do fornecedor passa de checkbox pra criterio financeiro. Se o fornecedor nao remite IBS/CBS corretamente, o comprador perde ate 27% em creditos tributarios. Sao 7 anos de sistemas paralelos. Nenhuma empresa de medio porte esta preparada.

**2. Lei Anticorrupcao 12.846**

Responsabilidade objetiva: nao precisa provar intencao. Se um fornecedor seu esta envolvido em corrupcao, sua empresa responde. Multa ate 20% do faturamento bruto. Ter programa de integridade (Art. 7, VIII) reduz a penalidade, mas a maioria do mid-market nao tem um.

**3. Competidor bem financiado valida o mercado, mas nao consegue servir**

Pivot (pivotapp.ai): startup francesa, EUR 25M levantados, com produto S2P completo. O site oficial atualmente lista `Sao Paulo, Brazil`, mas nosso conjunto atual de evidencias nao comprova profundidade operacional local, clientes brasileiros ou localizacao real para fiscal/compras no Brasil. O produto continua sem prova de profundidade em NF-e, ICMS/ISS/PIS/COFINS, IBS/CBS, PIX/Boleto e integracao TOTVS. Barreira de localizacao: 18-24+ meses.

A janela esta aberta. E mais larga do que parece.

**Ponto de conversa:** "A maior reforma tributaria em 30 anos comeca agora. A Lei 12.846 ja existe e multa ate 20% do faturamento. O competidor europeu mais serio pode ate sinalizar presenca no Brasil, mas localizar produto para NF-e, ICMS, TOTVS, PIX e CEIS/CNEP continua sendo um projeto de 2+ anos. A barreira de localizacao e real."

---

## Slide 4: A solucao

**Titulo:** 10 modulos. Uma plataforma. Ninguem no Brasil integra tudo.

A Wonow e uma plataforma modular de procurement intelligence. 10 modulos que cobrem desde compliance ate pagamento. O cliente compra o que precisa, expande conforme confianca cresce.

**Modulos da plataforma:**

| Modulo | Pergunta que responde | Fase |
|--------|----------------------|------|
| 1. Compliance Intelligence | "Esse fornecedor tem risco regulatorio?" | MVP |
| 2. Supplier Management | "Qual o status de cada fornecedor?" | MVP |
| 3. Supplier Onboarding | "Como qualificar um fornecedor novo?" | V1.5 |
| 4. Spend Insights | "Onde estamos gastando e quanto podemos economizar?" | V1.5 |
| 5. Intake & Approval | "Como estruturar e aprovar uma compra?" | V2 |
| 6. Sourcing | "Quem pode fornecer e a que preco?" | V2 |
| 7. Contract Management | "O que foi acordado esta sendo cumprido?" | V2-V3 |
| 8. AP Automation | "A nota bate com o pedido e o recebimento?" | V3 |
| 9. Integration Ecosystem | "Como conecta com TOTVS, SAP, etc?" | Faseado |
| 10. AI Agents | "Decisoes alem das regras deterministicas" | V1.5+ |

**Land-and-expand: compliance e a porta de entrada**

```
LAND (MVP)                    EXPAND (V1.5-V3)
==============                ==================================
1. Compliance    ──────────►  3. Onboarding    5. Intake
2. Suppliers     ──────────►  4. Spend         6. Sourcing
                              10. AI Agents    7. Contracts
                              9. TOTVS/SAP     8. AP Automation

R$5-8K/mo                     R$8-15K/mo         R$15-35K/mo
(2 modulos)                   (4-5 modulos)      (plataforma completa)
```

O cliente entra pelo compliance porque e a dor mais urgente (Lei 12.846, Reforma Tributaria). Conforme usa, ve que a mesma plataforma resolve onboarding, spend, aprovacoes. ACV triplica sem trocar de fornecedor.

**O que nenhum competidor cobre:**

| | Compliance | Supplier | Onboarding | Spend | Intake | Sourcing | Contracts | AP | Integracoes |
|---|---|---|---|---|---|---|---|---|---|
| Kronoos | Sim | Nao | Nao | Nao | Nao | Nao | Nao | Nao | Nao |
| Linkana | Parcial | Sim | Sim | Nao | Nao | Nao | Nao | Nao | Nao |
| Nimbi | Nao | Parcial | Parcial | Nao | Sim | Nao | Nao | Parcial | Parcial |
| ME | Nao | Parcial | Parcial | Nao | Sim | Parcial | Nao | Parcial | Parcial |
| Pivot | Parcial | Sim | Sim | Sim | Sim | Sim | Sim | Sim | Sim |
| **Wonow** | **Sim** | **Sim** | **V1.5** | **V1.5** | **V2** | **V2** | **V2** | **V3** | **Faseado** |

Pivot cobre tudo, mas sem fiscal brasileiro (NF-e, ICMS, IBS/CBS, PIX). 18-24 meses para localizar. Wonow nasce com compliance brasileiro e expande modularmente.

**Vantagem de custo: 300x**

| | Custo por fornecedor |
|---|---|
| Kronoos | ~R$305/dossie (Gold: R$1,990/mo para ~6.5 dossies). Confirmado no site. |
| Wonow via BigDataCorp | R$0.50-1.00/fornecedor (R$0.02/query x 25-50 queries por perfil). Confirmado com BigDataCorp. |

Nota: Kronoos inclui analise humana e investigacao mais profunda. A Wonow cobre ~80% das checagens automaticas a 0.3% do custo. Para casos investigativos complexos, a Wonow encaminha para revisao humana.

**Ponto de conversa:** "Kronoos cobra R$305 pra montar um dossie de um fornecedor. A gente checa o mesmo fornecedor por R$1. Nao e magica, e que os dados sao publicos. O Kronoos vende analise humana. A gente automatiza 80% e so escala o resto pra revisao humana."

---

## Slide 5: Como funciona

**Titulo:** Da importacao a decisao

1. **Import**: empresa sobe a base de fornecedores via CSV ou conexao com ERP (TOTVS Protheus, SAP B1)

2. **Enriquecimento**: Wonow consulta BigDataCorp + CEIS/CNEP/CEPIM + Receita Federal + TST + tribunais estaduais. Rules engine aplica 11 regras deterministicas. Score de risco calculado automaticamente.

3. **Dashboard**: portfolio completo. Fornecedores classificados por risco (verde/amarelo/vermelho). Alertas proativos: certidoes vencendo, novas sancoes, processos judiciais, mudancas de QSA.

4. **Acao**: fornecedor de risco? Bloqueio automatico ou encaminhamento para revisao humana (Temporal Signal para confianca < 0.7). Relatorio de Risco exportavel para auditoria.

5. **Compra**: requisicao estruturada com compliance embutido. Aprovacao por alcada, risco e orcamento. Sem comprar de fornecedor bloqueado.

**Metricas-alvo (a validar com primeiros clientes):**
- Decisao de compliance em < 5 minutos (vs 5-15 dias manual)
- Taxa de automacao > 70% dos checks
- Falsos positivos < 2%

Pre-produto. Esses numeros serao validados na Fase 1.

---

## Slide 6: Mercado

**Titulo:** US$542M hoje. R$1.4B enderecavel.

**TAM (Brasil, mercado combinado):**
- RegTech: US$270M (2024), CAGR 22.1%, projecao US$733M em 2029. Fonte: Itau BBA, 6Wresearch.
- Procurement software: US$272M (2024), CAGR 9.6%, projecao US$680-746M em 2032-2035. Fonte: GlobeNewswire.
- Combinado: ~US$542M (2024), projecao US$1.14B+ (2029-2032)

Exit comp brasileiro: Neoway (big data + compliance) adquirida pela B3 por R$1.8B em 2021. Wonow opera no mesmo espaco (compliance + dados) com adicao de procurement workflow.

**SAM (mid-market enderecavel):**
- Dezenas de milhares de empresas com 100+ funcionarios (IBGE, excluindo MEI/micro/pequeno)
- 70-80% sem nenhum tooling de compliance (derivado FGV + gap competitivo)

**SOM:**
- 15,000 empresas x R$96K/ano (ACV medio mid-market) = R$1.4B/ano

**ICP (Perfil de Cliente Ideal):**

| Criterio | Especificacao |
|----------|--------------|
| Funcionarios | 500-2,000 |
| Faturamento | R$200M-R$2B |
| Fornecedores ativos | 200-2,000 |
| ERP | TOTVS Protheus (33% do mid-market) ou SAP B1 |
| Time de compliance | 0-2 pessoas dedicadas (geralmente compartilhado com compras/juridico) |
| Decision maker | CFO ou Diretor de Compras |

**Verticais (por urgencia de compliance):**

| Vertical | Por que compliance e urgente |
|----------|----------------------------|
| Construcao | Maior volume de fornecedores. Subcontratados. Licitacoes. |
| Pharma/Saude | ANVISA. Qualificacao rigorosa. Alto volume. Margens apertadas. |
| Alimentos | MAPA/ANVISA. Cadeia perecivel. |
| Fornecedores de governo | Compliance obrigatorio, nao opcional. |
| Industrial PE-backed | Board exige governanca. |

Contagem de empresas por vertical em validacao (IBGE/RAIS). Nao incluida ate confirmacao.

**Ponto de conversa:** "O numero que importa nao e o TAM. Sao 15,000 a 20,000 empresas de medio porte com centenas de fornecedores e zero tooling de compliance. A R$96K por ano em media, sao R$1.4B endereraveis. E a demanda nao precisa ser criada. A Reforma Tributaria esta criando."

---

## Slide 7: Competicao

**Titulo:** Quem faz o que no Brasil

| Player | O que faz | Funding | O que nao faz | Vantagem da Wonow |
|--------|----------|---------|--------------|-------------------|
| Pivot | S2P completo. Site oficial lista `Sao Paulo, Brazil`; profundidade local e clientes BR nao comprovados no nosso conjunto atual de evidencias. | ~EUR 25M | Sem prova de profundidade em NF-e, ICMS/ISS, IBS/CBS, PIX/Boleto e TOTVS. 18-24+ meses para localizar de verdade. | Brasileira nativa. Fiscal, tributario, regulatorio desde o dia 1. Pricing mid-market. |
| Linkana | SRM: onboarding, documentos, compliance. YC-backed. | ~$261K (Latitud, FIEMG Lab, YC) | Sem P2P. Sem pricing. Sem sourcing. So gestao de fornecedores. | Escopo mais amplo: 4 camadas integradas, nao apenas SRM. |
| Kronoos | Dossies de compliance. Grafo societario. 330% crescimento em 2021. | Privada | R$305/dossie. Sem procurement. Sem workflow. Ponto solution. | 300x mais barato. Plus workflow de compras e gestao de fornecedores. |
| Nimbi | eProcurement Req2Pay. 300K+ fornecedores. DocuSign CLM. | Privada | Sem compliance profundo. Sem AI nativo. Diz estar pronta pra Reforma Tributaria. | AI-native + compliance profundo. Buyer diferente: CFO/compliance, nao operacao. |
| ME | Marketplace. 1M+ fornecedores. R$160-180B/ano transacionado. 32 anos. | Estabelecida | Marketplace transacional. RegTech nao e core. | Modelo diferente. ME e volume. Wonow e inteligencia. Complementar. |
| idwall | KYC/KYB, verificacao de identidade. 300 clientes. US$48.2M revenue. | US$52M+ | Focado em identity, nao procurement. ~US$160K/cliente = enterprise. | Segmento adjacente. Potencial parceria pra KYC de fornecedores. |

**Barreira de localizacao (por que Pivot precisa de 24+ meses):**

NF-e e XML por estado, nao PDF. ICMS/ISS/PIS/COFINS e o sistema tributario mais complexo do mundo. IBS/CBS esta sendo escrito agora (ninguem tem). PIX/Boleto sao os trilhos de pagamento do Brasil. TOTVS Protheus e o ERP de 33% do mid-market. CEIS/CNEP requer domain knowledge em sancoes brasileiras. Pivot tem 60 pessoas em Paris e ainda nao abriu NY. Brasil nao e prioridade.

Cada item desses e um projeto de meses. Somados, sao 24+ meses de construcao.

**Competidores indiretos: consultorias de compliance**

Empresas de medio e grande porte gastam R$500K+ por ano com consultorias de compliance e procurement (fonte: experiencia direta Rhauane, confirmado em reuniao de alinhamento 2026-04-06). Projetos de grande porte chegam a milhoes. Essas consultorias fazem manualmente o que a Wonow automatiza. Estrategia: coexistir, nao substituir. A longo prazo, potencial canal de distribuicao.

Fontes: competitive-landscape.md, wonow-market-intelligence.md, sites oficiais. Kronoos e Linkana pricing confirmados.

**Ponto de conversa:** "Os brasileiros (Nimbi, ME) fazem procurement mas nao fazem compliance a serio. Os internacionais (Pivot, Zip) fazem compliance mas nao sabem o que e NF-e. Ninguem junta os dois. E a Pivot, que e a mais proxima, tem 60 pessoas em Paris e nem abriu escritorio em NY ainda. A gente tem 24+ meses de janela."

---

## Slide 8: Modelo de negocio

**Titulo:** 85%+ de margem bruta

**Modelo de pricing: proposta comercial por cliente (igual Zip e Pivot)**

Sem tiers publicos. Cada cliente recebe proposta comercial customizada apos entender sua operacao. Ciclo de venda B2B medio/longo (3-6 meses).

**Variaveis da proposta:**

| Variavel | O que influencia |
|----------|-----------------|
| Numero de fornecedores | Base de fornecedores monitorados (200-2,000+) |
| Modulos contratados | Compliance, Supplier Management, Intake, Sourcing, etc. |
| Integracao ERP | TOTVS, SAP B1, ou standalone |
| Prazo de contrato | Anual (padrao) ou multi-ano (desconto) |
| Setup | Migracao de dados, enriquecimento inicial, configuracao, treinamento |

**Range esperado (para modelagem interna, NAO publicado):**

Baseado em 20-30% do preco global (Zip $40-244K/yr, Pivot EUR 50-200K/yr), ajustado pra poder de compra do mid-market brasileiro.

| Perfil | Fornecedores | Modulos | Range mensal | ACV |
|--------|-------------|---------|-------------|-----|
| Mid-market entry (200-500 func) | 200-500 | Compliance + Supplier Mgmt | R$5-8K/mo | R$60-96K/yr |
| Mid-market full (500-2K func) | 500-1,500 | + Onboarding + Spend + Intake | R$8-15K/mo | R$96-180K/yr |
| Enterprise (2K+ func) | 1,500+ | Plataforma completa + ERP | R$15-35K/mo | R$180-420K/yr |
| Setup (unico) | Todos | Migracao, enriquecimento, treinamento | -- | R$30-100K |

**Por que 20-30% do global funciona:**
- Zip mid-market: $40-82K/yr. 20-30% = R$46-143K/yr (R$4-12K/mo). Dentro do range.
- Pivot mid-market: EUR 50-100K/yr. 20-30% = R$58-174K/yr (R$5-15K/mo). Dentro do range.
- Ajustado pra BRL e poder de compra brasileiro, mas premium vs players locais (Linkana R$7-14K, Nimbi R$10-30K). Justificado porque Wonow combina compliance + P2P.

**Ancoras de mercado (verificadas):**

| Player | Modelo | Preco | Fonte |
|--------|--------|-------|-------|
| Zip (EUA) | Platform fee + per-seat, proposta customizada | $40-82K/yr mid-market, ate $244K enterprise | Vendr |
| Pivot (Franca) | Platform access fee fixa, sem per-seat | EUR 50-100K/yr mid-market (estimado) | G2, site |
| Coupa | Modulos + usuarios + volume, 3 anos minimo | $200K-800K+/yr | Vendr, ITQlick |
| Kronoos | Pacotes fixos publicados | R$1,990/mo Gold | Site oficial |
| Linkana | SaaS + por modulo + volume fornecedores | R$7-14K/mo (estimado) | GetLatka (R$1.7M rev) |
| Nimbi | SaaS modular mensal | R$10-30K/mo (estimado) | Senior Store |

**O que o ICP ja gasta (substituicao de custo):**

| Custo atual | Quanto/ano | Fonte |
|-------------|-----------|-------|
| Consultoria de compliance | R$200-500K+ | Experiencia Rhauane |
| Kronoos dossies (500 fornecedores) | R$152K | R$305/dossie x 500 |
| Tempo equipe em burocracia (40%) | R$150-300K | FGV EAESP |
| Maverick spend (compras fora contrato) | 5-20% do spend indireto | McKinsey |

Wonow a R$120K/ano (R$10K/mo) = **3-5x mais barato que o custo atual** e entrega mais. A venda e substituicao de custo, nao criacao de budget novo.

**Unit economics (cenario conservador):**

| Metrica | Valor | Base |
|---------|-------|------|
| Margem bruta | 90-96% | COGS: BigDataCorp R$200-700/mo + infra R$1,300-4,500/mo para 15 clientes |
| CAC target | R$15,000-30,000 | Founder-led sales, sem paid acquisition no seed |
| ACV target | R$96,000 | R$8,000/mo medio (mid-market, 2-3 modulos) |
| LTV (3 anos, 90% retencao) | R$259,200 | R$96K x 2.7 |
| LTV/CAC | 8.6-17x | |
| Payback | 2-4 meses | |

**ROI pro cliente:**
- Lei 12.846: multa ate 20% do faturamento bruto
- Empresa de R$500M: R$100M de multa potencial
- Wonow a R$96K/ano = apolice de R$96K contra multa de R$100M
- ROI: 1,041x (sem contar economia operacional e substituicao de consultoria)

**Por que platform fee, nao per-seat:**
Per-seat penaliza adocao. Pricing baseado em fornecedores + modulos escala naturalmente. Expansion revenue vem de novos modulos conforme confianca cresce (land-and-expand).

**Preco em BRL, nao USD:**
Competidores internacionais (Pivot, Zip, Coupa) cobram em EUR/USD. Variacao cambial = custo imprevisivel pro CFO. Wonow cobra em real. Previsibilidade e diferencial concreto.

---

## Slide 9: Go-to-market

**Titulo:** 7 anos de relacionamentos, um lead magnet que cria urgencia

**Processo de venda (ciclo 3-6 meses):**

| Etapa | O que acontece | Duracao |
|-------|---------------|---------|
| 1. Contato | Rede Rhauane, LinkedIn, evento INBRASC. Reuniao com CFO ou Dir. Compras. | Semana 1 |
| 2. Discovery | Entender operacao atual: quantos fornecedores, ERP, volume de compras, dores especificas, verticais. Mapear sistemas (TOTVS, SAP, planilhas, satelites). | Semana 2-3 |
| 3. Coleta de dados | Capturar base de fornecedores (CSV/ERP), planilhas de compras e bases externas. Rodar engine de compliance nos 50 maiores fornecedores. Custo: ~R$25-50. | Semana 3-4 |
| 4. Diagnostico | **Automatizado (produto):** Relatorio de Risco — compliance, certidoes, CEIS/CNEP, processos. **Manual (consultoria):** Analise de compras, padroes de gasto, inconsistencias. | Semana 4-5 |
| 5. Oportunidades | Identificar gargalos, alavancas de economia e riscos regulatorios. Quantificar impacto financeiro. | Semana 5-6 |
| 6. Proposta + Piloto | Business case com impacto quantificado. Proposta customizada (modulos, fornecedores, integracao, setup). Piloto 30-60 dias. | Semana 6-12 |
| 7. Contrato | Negociacao e assinatura. Expansion para modulos adicionais ao longo do tempo. | Semana 8-16 |

**Principio de adocao:** Conectar ao que o cliente ja usa, sem exigir troca imediata de sistema. Wonow e camada de inteligencia sobre TOTVS, SAP, planilhas — nao substitui ERP. Ninguem nesse porte troca de ERP. Quem tenta vender substituicao perde o deal.

**Narrativa comercial:** Entender o cenario atual → provar onde existe risco e desperdicio → quantificar impacto → converter por piloto.

**O Diagnostico como lead magnet (duas camadas):**

*Camada 1 — Produto (MVP):* Relatorio de Risco automatizado. Rodamos a base de fornecedores do prospect pela engine de compliance de graca. O CFO ve, pela primeira vez, quantos fornecedores tem problemas em CEIS/CNEP, dividas trabalhistas, certidoes vencidas. Custo pra Wonow: ~R$25-50 (50 fornecedores x R$0.50).

*Camada 2 — Consultoria (early-stage):* Analise de compras e gastos feita manualmente pela Rhauane com dados do cliente (ERP exports, planilhas). Identifica padroes de gasto, fornecedores duplicados, oportunidades de consolidacao, inconsistencias entre PO e NF-e. Diferencial competitivo: nenhum concorrente oferece diagnostico de risco + spend junto. A partir do V1.5 (Mes 6-12), o modulo Spend Insights automatiza essa analise.

- Custo do Relatorio de Risco: ~R$25-50 por prospect
- Custo da analise de spend: tempo da Rhauane (escala limitada, mas constroi relacionamento e confianca)
- Se 1 em 10 converte a R$96K ACV, CAC desse canal: R$250-500

**Canais (por prioridade):**

| Prioridade | Canal | Por que | Quando |
|-----------|-------|---------|--------|
| P0 | Rede da Rhauane | 7 anos de relacionamentos diretos com CFOs e diretores de compras. Confianca ja construida. | Mes 1-6 |
| P0 | Referrals | Procurement e mundo pequeno. Um CFO satisfeito conta pra tres. | Mes 3+ |
| P1 | INBRASC / Forum COMPRAR | Eventos onde decisores de compras se encontram. Palestras sobre Reforma Tributaria. | Mes 3-6 |
| P1 | LinkedIn | Rhauane como referencia em compliance de compras. Posts sobre impacto da Reforma Tributaria. Inbound. | Mes 1+ |
| P2 | Ecossistema TOTVS | Parceria de canal quando produto estiver provado. TOTVS tem 740K clientes. | Mes 6-12 |

**Primeiros 10 targets:**

| Vertical | Qtd | Motivo |
|----------|-----|--------|
| Construcao | 3 | Maior volume de fornecedores por empresa. Subcontratados. Licitacoes. |
| Pharma | 2 | ANVISA. Qualificacao rigorosa. Penalidades altas. |
| Alimentos | 2 | MAPA/ANVISA. Cadeia complexa. Perecibilidade cria urgencia. |
| Fornecedores gov | 2 | Compliance obrigatorio. Ja familiarizados com a necessidade. |
| Industrial PE-backed | 1 | Fundo exige governanca. Pressao de board. |

**Como vender dependendo de quem esta na sala:**

Pro CFO/Juridico, o gancho e risco: "Multa de 20% do faturamento. Perda de 27% de credito tributario. Wonow a R$96K/ano e uma apolice contra R$100M de exposicao."

Pro Diretor de Compras, o gancho e tempo e dinheiro: "Quanto o time gasta checando fornecedor manualmente? A Rhauane ja reduziu compras de R$6M pra R$4M num projeto de saude usando a versao anterior."

Na pratica, o diagnostico opera em duas frentes: risco regulatorio cria urgencia e abre a porta (medo de multa, exposicao da Lei 12.846, credito tributario perdido). Diagnostico de gastos prova economia e fecha o contrato (ROI tangivel, reducao mensuravel). O piloto de 30-60 dias deixa o valor se provar sozinho antes do compromisso.

---

## Slide 10: Time

**Titulo:** 7 anos de regras, codificadas em software

| Papel | Quem | Background | Contribuicao |
|-------|------|-----------|-------------|
| Founder & CEO | Rhauane | 7 anos de consultoria em compliance de procurement. Construiu Vigie Editais (42 funcionalidades, compliance setor publico). Rede direta com CFOs e diretores de compras em varios setores. | As regras de compliance nao existem em nenhum manual. Quais certidoes checar, quando vencem, como interpretar QSA, o que uma listagem no CEIS significa pra um contrato de fornecimento, quando a Lei 12.846 gera risco real. Sao milhares de regras acumuladas em 7 anos de pratica. O software e o veiculo; as regras sao o produto. |
| CPTO | Luiz A. | Engenheiro de software. Arquitetura da plataforma e pipeline de dados. | Stack: Makerkit + Supabase + Temporal + Mastra. Pipeline BigDataCorp + APIs governamentais. Multi-tenant com RLS. Workflow engine duravel (Temporal) para compliance assincrono. AI framework (Mastra) para routing de decisoes e agents especializados. |
| Head of Engineering & DevOps | Vinicius Yan | Plataforma, infraestrutura, seguranca. | Arquitetura de deploy, DevOps, seguranca de dados. Garantir que a plataforma escale sem fragilidade operacional. |
| Business & Marketing | Thiago | GTM, relacionamento com clientes, relacionamento com investidores. | Canais de distribuicao, posicionamento, pipeline de vendas. |

**Founder-market fit:**

Rhauane nao estudou compliance de procurement em livro. Viveu 7 anos construindo dossies, checando certidoes, interpretando listas de sancoes, orientando empresas. Agora codifica isso em software.

Consultoria: receita = horas x taxa. Escala limitada.
SaaS: receita = assinaturas x escala. R$8,000/mes medio por cliente, 90%+ margem.

**Case anterior (consultoria Rhauane):**
No setor de saude, utilizando a plataforma anterior (Vigie Editais), a equipe conseguiu reduzir custos de compras de R$6M para R$4M em um projeto (33% de reducao). Setor farmaceutico/saude e regulado (ANVISA), tem alto volume de compras e margens apertadas. Esse tipo de resultado e o que a Wonow automatiza e escala.

---

## Slide 11: Traction

**Titulo:** Pre-produto, base solida

**Status atual (abril 2026):**

| Marco | Status |
|-------|--------|
| Pesquisa de mercado e inteligencia competitiva | Concluida. 170+ fontes, 5 streams de pesquisa. |
| Analise estrategica (wedge, ICP, pricing, GTM) | Concluida. |
| Decisao de arquitetura | Concluida. Makerkit + Supabase + Temporal + Mastra. |
| BigDataCorp (R$0.02/query) | Custo confirmado. Integracao planejada. |
| SERPRO (audit trail) | Planejado. |
| Entrevistas de validacao (Mom Test) | Em andamento. |
| Primeiro design partner | Em negociacao. Grupo de empresas (setor energia/combustivel), compras centralizadas, contato com supervisora que conhece todos os departamentos. |

**Roadmap de receita (proposta comercial por cliente, sem tiers fixos):**

| Fase | Modulos | Clientes | ACV medio | MRR total | Marco |
|------|---------|----------|-----------|-----------|-------|
| MVP (Mes 0-6) | Compliance Intelligence + Supplier Management | 5 | R$72K (R$6K/mo) | R$30,000 | PMF signal. 5 pagantes. |
| V1.5 (Mes 6-12) | + Onboarding + Spend + AI + TOTVS | 15 | R$96K (R$8K/mo) | R$120,000 | Expansion revenue. Upsell modulos. |
| V2 (Mes 12-18) | + Intake + Sourcing + Contracts | 25 | R$144K (R$12K/mo) | R$300,000 | Serie A ready. |
| V3 (Mes 18-24) | + AP Automation. Plataforma completa. | 35+ | R$216K (R$18K/mo) | R$630,000+ | Serie A raise. |

Pricing baseado em 20-30% do preco global (Zip/Pivot). ACV cresce com modulos adicionais (land-and-expand). Primeiro contrato e compliance-only, expansao para P2P ao longo do relacionamento. Numeros sao projecoes a serem validados com primeiros clientes.

---

## Slide 12: The ask

**Titulo:** R$2.5M pra ser a plataforma de procurement intelligence do mid-market/enterprise brasileiro

| Item | Detalhe |
|------|---------|
| Valor | R$2.5M (Seed) |
| Instrumento | A definir (SAFE / Conversivel / Priced round) |
| Runway | 18 meses |
| Marco principal | R$300K MRR com 25+ clientes enterprise no mes 18 |
| Proxima rodada | Serie A em R$630K+ MRR com 35+ clientes e plataforma completa |

**Alocacao:**

| Categoria | % | Valor | Pra que |
|-----------|---|-------|---------|
| Engenharia | 55% | R$1,375,000 | 2-3 engenheiros. Plataforma core (4 camadas). Integracoes BigDataCorp, SERPRO, TOTVS. |
| Vendas & GTM | 25% | R$625,000 | Rhauane full-time como CEO. 1 contratacao de vendas no mes 6. Eventos (INBRASC, Forum COMPRAR). Content no LinkedIn. |
| Dados & Infra | 12% | R$300,000 | BigDataCorp API. Supabase. Temporal Cloud. SERPRO. |
| Operacoes & Legal | 8% | R$200,000 | Constituicao. Contratos. Contabilidade. Escritorio. |

**O que R$2.5M compra:**

| Mes | Marco | Receita |
|-----|-------|---------|
| 3 | MVP ao vivo. Primeiro design partner usando. | R$0 (piloto) |
| 6 | 5 clientes pagantes. Compliance + Supplier Management. | R$30K MRR |
| 12 | 15 clientes. Onboarding + Spend + TOTVS. Upsell modulos. | R$120K MRR |
| 18 | 25 clientes. Intake + Sourcing. Serie A ready. | R$300K MRR |

---

## Appendix

### A1: Arquitetura tecnica

```
Frontend
  Next.js (Makerkit) + shadcn/ui + Tailwind
  Deploy: Vercel

Backend
  Supabase (PostgreSQL + RLS + Auth + Realtime + Storage)
  Drizzle ORM
  Deploy: AWS ECS / Lambda

Workflow & Jobs
  Temporal Cloud: compliance workflows duraveis (retry por fornecedor, fan-out batch, signals)
  BullMQ + Upstash Redis: jobs nao-criticos (emails, webhooks, notificacoes)

AI
  Mastra: framework de AI (routing, agents especializados, RAG, evals, guardrails)
  Mistral: LLM primario
  Anthropic: fallback
  pgvector (Supabase): embeddings pra RAG regulatorio (V1.5)

Dados
  BigDataCorp API (R$0.02/query): CNPJ, KYC, processos judiciais
  SERPRO: audit trail oficial
  CEIS/CNEP/CEPIM: Portal da Transparencia (scraping, API publica)
  Receita Federal: situacao cadastral
  TST: processos trabalhistas
  OFAC/SDN: sancoes internacionais

Infra target: < US$500/mo para primeiros 15 clientes
```

Decisoes de stack:
- Makerkit economiza 60-90 dias no MVP (auth, billing, teams, admin prontos)
- Supabase com RLS resolve multi-tenant sem complexity de infra
- Temporal garante que nenhuma checagem de compliance se perca (retry, durabilidade)
- Mastra separa logica de AI do core, permitindo trocar LLM sem reescrever o produto
- NF-e e XML estruturado, nao PDF. OCR adiado pra V2.

### A2: Moats (barreiras competitivas)

**1. Domain Rules Engine**
Milhares de regras de compliance codificadas de 7 anos de pratica. Quais certidoes checar por setor, como interpretar estrutura societaria, quais tribunais cobrir, como calcular score de risco por vertical. Cada cliente novo adiciona edge cases. Tempo pra replicar: 3-5 anos.

**2. Data Gravity**
Cada fornecedor checado alimenta a base. Scores historicos, tendencias, insights entre clientes. Quanto mais fornecedores na plataforma, melhores as predicoes, mais empresas querem usar. Efeito de rede.

**3. ERP Lock-in**
Integracao profunda com TOTVS/SAP. Dados de fornecedores fluem nos dois sentidos. Status de compliance embarcado no workflow do ERP. Custo de troca: meses de re-integracao.

**4. Reforma Tributaria First-Mover**
Primeira plataforma a integrar compliance IBS/CBS em workflow de compras. O framework regulatorio esta sendo escrito agora. Empresas que adotarem Wonow durante a transicao (2026-2033) nao vao trocar depois. A transicao so acontece uma vez.

### A3: Riscos

| Risco | Gravidade | Como mitigamos |
|-------|----------|----------------|
| Ciclo de venda enterprise longo (3-6 meses) | MEDIO | Relatorio de Risco cria urgencia no primeiro contato (custo: R$25-50). Piloto de 30-60 dias demonstra valor antes de compromisso. Proposta comecar so com compliance (ticket menor, ciclo mais curto), expandir modulos depois. |
| Dependencia BigDataCorp | MEDIO | SERPRO como secundario. APIs governamentais diretas (CEIS, CNEP, Receita) como fallback. BigDataCorp agrega fontes publicas; podemos desagregar se necessario. |
| Reforma Tributaria atrasa ou muda | BAIXO | Lei 12.846 e obrigacoes existentes ja criam demanda independente da reforma. A reforma acelera adocao mas nao e o unico driver. |
| Kronoos ou Linkana expandem escopo | MEDIO | Kronoos e ponto solution a R$305/dossie. Linkana so tem SRM com $261K de funding. Nenhum dos dois tem visao P2P e nao tem time de engenharia pra construir. |

### A4: Cobertura regulatoria

| Regulacao | O que a Wonow faz | Fonte de dados | Automacao | Fase |
|-----------|-------------------|---------------|-----------|------|
| CEIS/CNEP/CEPIM | Sancoes federais e estaduais | BigDataCorp + Portal Transparencia | Total | MVP |
| Certidoes negativas (CND/FGTS/INSS/trabalhista) | Status e vencimento, alertas antes de expirar | BigDataCorp + APIs Gov | Total | MVP |
| Receita Federal (CNPJ) | Situacao cadastral, QSA (socios), irregularidades | BigDataCorp + SERPRO | Total | MVP |
| Processos judiciais | Acoes ativas em TJ, TRF, TST | BigDataCorp | Total | MVP |
| OFAC/SDN | Sancoes internacionais | Lista publica OFAC | Total | MVP |
| Lei 12.846 | Grafo societario + PEP + sancoes cruzadas | BigDataCorp + TSE + Portal Transparencia | Semi-auto + AI | MVP-V1.5 |
| LGPD | Conformidade de dados de fornecedores | Rules engine customizado | Semi-auto | V1.5 |
| IBS/CBS (Reforma) | Saude fiscal no novo sistema | SERPRO + Receita Federal (conforme disponibilidade) | Evolui com regulacao | V2 |
| NF-e | Matching XML de invoice, verificacao fiscal | SEFAZ APIs | Total | V2 |

### A5: Custos de dados e margem

| Provedor | O que usamos | Custo (15 clientes, ~5,000 fornecedores) |
|----------|-------------|----------------------------------------|
| BigDataCorp | CNPJ, judicial, certidoes, QSA | R$200-700/mo |
| SERPRO | Audit trail, Receita Federal | R$100-300/mo (a confirmar) |
| CEIS/CNEP/CEPIM | Sancoes | R$0 (API publica) |
| Supabase | Database, auth, storage | R$500-2,000/mo |
| Temporal Cloud | Workflow engine | R$500-1,500/mo |
| **Total infra** | | **R$1,300-4,500/mo** |

**Margem bruta a 15 clientes (ACV medio mid-market):**
- Receita: 15 x R$8,000 = R$120,000/mo
- COGS: ~R$2,000-5,000/mo
- Margem: 96-98%

Nota: SERPRO pricing precisa de confirmacao. O range e estimativa baseada em modelos similares.
