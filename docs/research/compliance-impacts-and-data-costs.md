# Impactos da Falta de Compliance e Custos de Consulta de Dados

**Documento:** Analise de riscos regulatorios e custos operacionais para inteligencia de compliance
**Contexto:** Wonow — Decision Engine para Source-to-Pay no mid-market brasileiro
**Data:** 2026-04-10

---

## 1. Multas e Penalidades por Falta de Compliance

### 1.1 Lei Anticorrupcao (12.846/2013)

| Aspecto | Detalhe |
|---------|---------|
| **Multa administrativa** | 0,1% a 20% do faturamento bruto do ultimo exercicio fiscal |
| **Calculo alternativo** | R$6.000 a R$60 milhoes (quando faturamento nao pode ser apurado) |
| **Media praticada** | ~7% do faturamento bruto (75% das multas caem nessa faixa) |
| **Atenuante (Art. 7, VIII)** | Programa de integridade comprovado antes da violacao reduz multa em ate 5% |

**Casos reais de enforcement:**

| Empresa | Multa | Violacao |
|---------|-------|----------|
| Volkswagen Brasil | R$22,4 milhoes | Desvio de projeto cultural (Lei Rouanet) para evento corporativo privado |
| Business to Technology | R$7,725 milhoes | Vantagens indevidas a servidores publicos; fraude em licitacao com certidoes falsificadas |
| Decal Brasil | R$3,905 milhoes | Corrupcao ativa e lavagem de dinheiro em transacoes com servidores publicos |
| Master Projetos | R$2,940 milhoes | Fraude em contabilidade de projeto cultural |

**Volume de enforcement (tendencia de crescimento):**
- 2023: multas combinadas de R$52-61,9 milhoes em um unico lote
- 2024: CGU abriu **76 novos PARs** (Processos Administrativos de Responsabilizacao) — recorde historico desde 2013
- 2020-2024: mais de **1.063 PARs** com multas superiores a **R$1 bilhao** acumulados
- 2024: mais de **250 novos PARs** iniciados por todas as agencias de enforcement brasileiras

**Fontes:**
- [Saud Advogados — CGU sanciona empresas](https://www.saudlaw.com/2023/03/cgu-sanciona-empresas-por-violacao-da-lei-anticorrupcao-multas-somam-r-52-milhoes/)
- [CGU Nota Tecnica NT 2506/2022 — Caso Volkswagen](https://repositorio.cgu.gov.br/bitstream/1/73511/3/NT_Julgamento_antecipado_Volkswagen.pdf)
- [Mayer Brown — CGU Guidance 2025](https://www.mayerbrown.com/en/insights/publications/2025/11/eye-on-economic-crime-brazilian-cgus-new-guidance-on-the-anti-corruption-law-and-compliance-implications)
- [KLA Law — CGU recorde 2024](https://klalaw.com.br/en/cgu-sets-historic-record-anti-corruption-cases-2024/)

---

### 1.2 LGPD (Lei 13.709/2018)

| Aspecto | Detalhe |
|---------|---------|
| **Multa simples** | Ate 2% do faturamento, limitada a **R$50 milhoes por infracao** |
| **Multa diaria** | Para forcar cumprimento de obrigacao |
| **Sancoes nao-monetarias** | Publicacao da decisao, bloqueio/eliminacao de dados, proibicao de tratamento |
| **Proposta legislativa (PL 4530/23)** | Aumento para ate 20% do faturamento, teto de R$100 milhoes |

**Enforcement real da ANPD:**

| Caso | Penalidade | Detalhes |
|------|-----------|----------|
| Telekall Infoservice (2023) | R$14.400 | Primeira acao de enforcement da ANPD. Ausencia de DPO, tratamento ilicito de dados |
| Meta Platforms (2024) | R$50.000/dia (medida preventiva) | Uso de dados pessoais do Facebook/Instagram para treinar IA sem base legal |
| 15 instituicoes de saude (2024) | R$12 milhoes (total) | 40% dos hospitais auditados sem plano de resposta a incidentes ou criptografia |

**Total de multas ANPD 2023-2025:** R$98 milhoes (~US$20 milhoes)

**Fontes:**
- [Hogan Lovells — PL 4530/23](https://www.hoganlovells.com/en/publications/brazil-bill-proposes-to-amend-the-lgpd-and-increase-monetary-penalties-for-violations)
- [Compliance Hub — LGPD Breaches and Fines](https://www.compliancehub.wiki/breaches-and-fines-under-brazils-lei-geral-de-protecao-de-dados-lgpd-2/)

---

### 1.3 Reforma Tributaria (IBS/CBS — Transicao 2026-2033)

| Aspecto | Detalhe |
|---------|---------|
| **Perda de credito tributario** | Ate **26,5% (IBS+CBS)** se fornecedor nao recolher corretamente o imposto |
| **Split payment** | Imposto retido automaticamente no momento da transacao; fornecedor recebe apenas valor liquido |
| **Cronograma** | 2026: teste (0,9% CBS + 0,1% IBS); 2027-2033: migracao completa |
| **Grace period** | Janeiro-Abril 2026: periodo sem penalidades |

**Riscos concretos para o comprador:**

1. **Perda irrecuperavel de creditos fiscais:** se NF-e do fornecedor tiver classificacao incorreta de produto, comprador nao consegue tomar credito
2. **Cascata de erros:** qualquer erro nos dados da fatura se propaga para calculos tributarios incorretos
3. **Parametrizacao incompleta:** atrasos em pagamentos e disputas na cadeia downstream
4. **Impacto no fluxo de caixa:** split payment exige dados em tempo real — fornecedores sem sistema atualizado travam o processo

**Por que isso importa para procurement:**
- Financeiro, fiscal, TI e compras precisam entender a mecanica do split payment
- ERPs precisam ser atualizados para logica CBS/IBS
- Sistemas de S2P precisam configuracao de split payment e retencao tributaria
- **Nenhum concorrente no mid-market brasileiro cobre esse risco** — oportunidade de 7 anos (2026-2033)

**Fontes:**
- [BPC Partners — Tax Reform ERP Impact](https://bpc-partners.com/magazine/brazil-tax-reform-2026-erp-challenges-split-payment-impact-contract-renegotiation/)
- [RSM Latin America — Brazil Tax Reform E-Invoicing](https://www.rsm.global/latinamerica/en/insights/brazils-tax-reform-navigating-e-invoicing-changes)

---

### 1.4 Responsabilidade Trabalhista (Sumula 331 TST)

| Aspecto | Detalhe |
|---------|---------|
| **Tipo de responsabilidade** | Subsidiaria — tomador de servico responde por dividas trabalhistas do fornecedor |
| **Mudanca recente (2025)** | Nao e mais necessario esgotar cobranca do devedor primario antes de redirecionar ao tomador |
| **Abrangencia** | Todas as obrigacoes trabalhistas: salarios, beneficios, contribuicoes previdenciarias |
| **Valor tipico** | 200-300% da obrigacao salarial original |

**Setores de maior risco:** construcao civil, manufatura, alimentacao, servicos de limpeza/seguranca.

**Medidas protetivas exigidas:**
1. Due diligence robusta de terceiros (selecao, monitoramento, auditoria)
2. Documentacao comprovando compliance trabalhista do fornecedor
3. Clausulas contratuais de alocacao de risco e reembolso
4. Verificacao periodica de folha de pagamento, beneficios e obrigacoes do fornecedor

**Fontes:**
- [Legal 500 — Binding Precedent TST](https://www.legal500.com/developments/thought-leadership/enforcement-against-secondary-debtors-new-binding-precedent-from-brazils-superior-labor-court-increases-risk-exposure-for-service-contracting-companies/)
- [TST — Sumula 331](https://www.tst.jus.br/en/-/sumula-331-preve-responsabilidade-subsidiaria-em-relacao-a-todas-as-verbas)

---

### 1.5 Sancoes CEIS/CNEP

| Base | Registros | Entidades |
|------|-----------|-----------|
| CEIS (Empresas Inidoneas e Suspensas) | 14.883 sancoes | 12.494 entidades |
| CNEP (Empresas Punidas — Lei 12.846) | 776 sancoes | 481 entidades |

**Consequencias de contratar fornecedor sancionado:**
- Inelegibilidade automatica para contratos publicos federais
- Compra pode ser anulada
- Agente publico responsavel pode responder pessoalmente
- Proibicao de recebimento de incentivos, subsidios e subvencoes

**Fontes:**
- [Open Government Partnership Brasil — CEIS](https://www.opengovernment.org/members/brazil/commitments/BR0079/)
- [OpenSanctions — CEIS Database](https://www.opensanctions.org/datasets/br_ceis/)

---

### 1.6 Penalidades Fiscais (ICMS, ISS, PIS, COFINS)

| Aspecto | Detalhe |
|---------|---------|
| **Faixa de multa** | 1% a 150% do imposto devido (enforcement tipico: 75% do tributo nao pago) |
| **ICMS** | Credito depende de NF-e correta; erro de classificacao = perda de credito |
| **ISS** | Aliquotas de 2-5%; disputas sobre classificacao de servico e retencao |
| **PIS/COFINS** | Aliquota combinada de 9,25%; area mais auditada: creditos indevidos e receitas nao declaradas |
| **Desperdicio em construcao** | 10-30% dos materiais comprados sao descartados — perda composta com erro fiscal |

**Fontes:**
- [PwC — Brazil Corporate Tax Guide](https://taxsummaries.pwc.com/brazil/corporate/other-taxes)
- [Grant Thornton — Indirect Tax Brazil](https://www.grantthornton.global/en/insights/indirect-tax-guide/indirect-tax---brazil/)

---

## 2. Exposicao Total Estimada — Cenario Mid-Market

**Empresa hipotetica:** R$100M de faturamento anual (perfil ICP Wonow)

| Risco | Exposicao Maxima | Exposicao Provavel |
|-------|------------------|--------------------|
| Lei Anticorrupcao (ate 20%) | R$20.000.000 | R$7.000.000 (media 7%) |
| LGPD (ate 2%, teto R$50M) | R$2.000.000 | R$500.000 |
| Reforma Tributaria (perda de credito 26,5% sobre R$5M em compras afetadas) | R$1.325.000 | R$1.325.000 |
| Responsabilidade trabalhista subsidiaria | Ilimitada | R$500.000-2.000.000 |
| Penalidades fiscais (75% de R$2M em creditos indevidos) | R$1.500.000 | R$1.500.000 |
| CEIS/CNEP — perda de receita publica | R$15.000.000-20.000.000/ano | R$5.000.000/ano (setores regulados) |
| **TOTAL** | **R$40-45M** | **R$16-17M** |

**Contexto Wonow:** mid-market perde ~R$2M/ano em compras desestruturadas. O risco regulatorio amplifica essa perda em 8-20x quando compliance nao esta integrado ao fluxo de compras.

---

## 3. Custos de Ferramentas de Consulta de Dados

### 3.1 BigDataCorp — Fornecedor Primario do Wonow

**Perfil da empresa:**
- Fundada em 2013, maior datatech da America Latina
- Atende 6.000+ empresas
- Cobertura: **100% dos CNPJs brasileiros**
- Dados 100% de fontes publicas, atualizacao mensal com adicoes diarias

**Modelo de negocio (confirmado via documentacao oficial):**

| Aspecto | Detalhe | Fonte |
|---------|---------|-------|
| Modelo | Pay-per-use, sem contrato | [docs.bigdatacorp.com.br/plataforma/docs/pricing](https://docs.bigdatacorp.com.br/plataforma/docs/pricing) |
| Free tier | 500 queries gratuitas/mes por cliente | [docs.bigdatacorp.com.br/plataforma/docs/pricing](https://docs.bigdatacorp.com.br/plataforma/docs/pricing) |
| Minimo obrigatorio | Nenhum | [docs.bigdatacorp.com.br/plataforma/docs/pricing](https://docs.bigdatacorp.com.br/plataforma/docs/pricing) |
| Lock-in | Nenhum — cancele quando quiser | [docs.bigdatacorp.com.br/plataforma/docs/pricing](https://docs.bigdatacorp.com.br/plataforma/docs/pricing) |
| Descontos | Progressivos por volume | [docs.bigdatacorp.com.br/plataforma/docs/pricing](https://docs.bigdatacorp.com.br/plataforma/docs/pricing) |
| Preco por query | Disponivel via API de Precos (requer credencial) | [docs.bigdatacorp.com.br/plataforma/docs/guia-api-de-precos](https://docs.bigdatacorp.com.br/plataforma/docs/guia-api-de-precos) |

**Nota sobre precos unitarios:** Os valores R$0,02/CNPJ, R$0,05/KYC e R$0,07-0,13/processos judiciais foram levantados em pesquisa anterior (2026-04-05) mas nao estao publicados em pagina publica acessivel. A tabela de precos exata requer acesso ao portal autenticado ou consulta via API de Precos da BigDataCorp. Os precos publicados na documentacao foram removidos ou movidos para area autenticada.

**APIs e produtos disponiveis (confirmados):**

| Categoria | APIs | Referencia |
|-----------|------|------------|
| **Dados de Empresas** | CNPJ/Situacao Cadastral, QSA (socios), Dados Cadastrais Basicos, Faturamento Presumido, Relacionamentos Societarios | [docs.bigdatacorp.com.br/plataforma/reference/ondemand-receita-federal-situacao-cnpj](https://docs.bigdatacorp.com.br/plataforma/reference/ondemand-receita-federal-situacao-cnpj) |
| **Processos Judiciais** | Processos civeis/trabalhistas/criminais, Distribuicao de processos, Processos dos socios | [docs.bigdatacorp.com.br/plataforma/docs/dados-de-processos-judiciais](https://docs.bigdatacorp.com.br/plataforma/docs/dados-de-processos-judiciais) |
| **KYC e Compliance** | KYC de pessoas, KYC dos socios, KYC do grupo economico, PEP, OFAC, INTERPOL, Tribunais de Contas | [docs.bigdatacorp.com.br/plataforma/reference/pessoas_kyc](https://docs.bigdatacorp.com.br/plataforma/reference/pessoas_kyc) |
| **Dados de Pessoas** | CPF, email, comportamento de consumo, credito, presenca digital | [docs.bigdatacorp.com.br/plataforma/reference/pessoas_processes](https://docs.bigdatacorp.com.br/plataforma/reference/pessoas_processes) |
| **Monitoramento** | Monitoramento em tempo real de mudancas em dados cadastrais e judiciais | [docs.bigdatacorp.com.br/plataforma/reference/api-de-monitoramento](https://docs.bigdatacorp.com.br/plataforma/reference/api-de-monitoramento) |
| **APIs unificadas** | BigBoost (todas as categorias), DataSearch (30+ campos), DataPlus (50+ campos) | [docs.bigboost.bigdatacorp.com.br](https://docs.bigboost.bigdatacorp.com.br/) |

**Estimativa de custo operacional para Wonow (baseada em pesquisa de 2026-04-05):**

| Cenario | Queries/mes | Custo estimado/mes |
|---------|-------------|-------------------|
| Piloto (1-3 clientes, 500 fornecedores) | 1.500-3.000 | R$100-300 |
| Operacao (15 clientes, 3.000 fornecedores) | 10.000-30.000 | R$200-700 |
| Escala (50 clientes, 15.000 fornecedores) | 50.000-150.000 | R$1.000-3.000 |

---

### 3.2 SERPRO — Fonte Oficial Governamental

| Aspecto | Detalhe |
|---------|---------|
| **Uso** | Fonte oficial quando audit trail regulatorio exige dados governamentais diretos |
| **Trial** | 3.000 queries gratuitas |
| **Pos-trial** | Contrato via [loja.serpro.gov.br](https://loja.serpro.gov.br) |
| **Quando usar** | Clientes em setores regulados (financeiro, farmaceutico) que exigem fonte oficial |

---

### 3.3 Concorrentes (para referencia de posicionamento, nao fornecedores)

| Ferramenta | Modelo | Custo | Posicao |
|------------|--------|-------|---------|
| **Kronoos** | Por dossie | R$305/dossie, R$1.400/due diligence | Concorrente direto — Wonow automatiza equivalente por R$0,50-1,00 via BigDataCorp |
| **CIAL Dun & Bradstreet** | Assinatura anual | US$37.000/ano (mediana) | Concorrente enterprise — Wonow posiciona no mid-market |
| **Neoway (B3)** | Contrato enterprise | R$50.000+/ano | Enterprise only — considerar na Serie A+ |
| **Linkana** | SaaS/assinatura | Nao divulga publicamente | Concorrente direto em compliance, sem P2P workflow |

**Assimetria de custo (moat):**

```
Kronoos:  R$305,00 / dossie      x 500 fornecedores = R$152.500
Wonow:    R$  0,50 / fornecedor  x 500 fornecedores = R$    250

                                     Economia: ~99,8%
                                     Ratio:    ~300x mais barato
```

Essa assimetria viabiliza **monitoramento continuo** (re-check mensal/trimestral) onde concorrentes so oferecem analise pontual. E o que transforma compliance de evento isolado em processo contínuo.

---

## 4. Conexao com o Produto Wonow

| Risco Regulatorio | Como Wonow Mitiga | Modulo |
|-------------------|--------------------|--------|
| Lei Anticorrupcao (multa ate 20% faturamento) | Audit trail INSERT-only 7 anos + regras deterministicas + evidencia de programa de integridade | MODULE 1: Compliance |
| LGPD (multa ate R$50M) | Tratamento minimizado de dados, base legal, retencao configuravel | Platform |
| Reforma Tributaria (perda de 26,5% em creditos) | Fiscal Health Scoring de fornecedores — unico no mercado | MODULE 10: AI + MODULE 1 |
| Sumula 331 TST (responsabilidade subsidiaria) | Check automatico de debitos trabalhistas com threshold configuravel por tenant | MODULE 1: COMP-RULE-03 (F003) |
| CEIS/CNEP (bloqueio de contratos publicos) | REJECT automatico (R002/F001) com scraping do Portal da Transparencia | MODULE 1: COMP-DATA-02 |
| Penalidades fiscais (1-150% do tributo) | Verificacao de regime tributario, NF-e XML matching (V3), IBS/CBS readiness | MODULE 8: AP + MODULE 10 |

---

*Documento gerado em 2026-04-10 para suporte a decisoes de produto, pitch para investidores e posicionamento competitivo.*
*Fontes verificadas via pesquisa web. Precos BigDataCorp baseados em documentacao oficial (modelo confirmado) e pesquisa interna (valores unitarios de 2026-04-05).*
