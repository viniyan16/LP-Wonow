# Procurement Flow — Wonow Reference

> Derived reference. Canonical priority tags live in `.planning/PROJECT.md`.

Diagrama do fluxo de procurement adotado por Wonow. Simplificado intencionalmente: **sem e-auction, sem award engine formal**. Brasil não tem regra específica exigindo leilão reverso no setor privado, e Pivot (benchmark global) também não expõe essas features no produto principal.

## Fluxo completo

```mermaid
flowchart LR
    %% Fundação supplier-first
    subgraph BASE["Base Supplier-First (NOW Wonow)"]
        direction TB
        SUPP["Cadastro + Homologacao<br/>MOD 2/3"]
        COMP["Compliance Intelligence<br/>MOD 1<br/><small>Serpro / idwall / TCU / Jusbrasil</small>"]
        SUPP --> COMP
    end

    %% Entrada de demanda
    INTAKE["I2P - Intake<br/>Porta unica de demanda<br/><small>Captura - Classifica - Roteia</small>"]

    %% Decisao de caminho
    NOVO{{"Fornecedor ja homologado<br/>+ contrato ativo?"}}

    %% Caminho reativo: sourcing simplificado
    subgraph SRC["Sourcing (simplificado)"]
        direction TB
        RFX["RFI / RFQ / RFP<br/>fluxo de cotacao"]
        COMPARE["Comparacao side-by-side<br/>propostas dos fornecedores"]
        PICK["Selecao do vencedor<br/><small>justificativa + trilha</small>"]
        RFX --> COMPARE --> PICK
    end

    %% Contrato
    CLM["CLM - Gestao de Contratos<br/><small>MOD 7-slim NOW -> full LATER</small>"]

    %% Execucao transacional
    subgraph P2P["P2P - Procure-to-Pay"]
        direction TB
        PO["PO<br/>Pedido"]
        GR["GR<br/>Recebimento"]
        NFE["NF-e<br/>3-way match"]
        PAY["Pagamento<br/>PIX / Boleto"]
        PO --> GR --> NFE --> PAY
    end

    %% Caminho proativo
    CAT["Catalogo<br/>pre-negociado"]

    %% Ligacoes
    BASE -.alimenta.-> INTAKE
    BASE -.alimenta.-> SRC
    INTAKE --> NOVO
    NOVO -->|"Sim (proativo)"| CAT --> P2P
    NOVO -->|"Nao (reativo)"| SRC
    SRC --> CLM
    CAT -.origem.-> SRC
    CLM --> P2P

    %% Nota estrategica
    OBS["Validacao pendente<br/>Cliente Wonow sente mais dor com<br/>fornecedor novo (alto esforco)<br/>OU base existente (volume)?<br/><small>Decisao estrategica de negocio</small>"]
    NOVO -.-> OBS

    classDef now fill:#d4f4dd,stroke:#2d7a3e,stroke-width:2px,color:#000
    classDef later fill:#e8e8e8,stroke:#999,stroke-width:1px,stroke-dasharray: 5 5,color:#000
    classDef note fill:#fff4cc,stroke:#b58900,stroke-width:1px,color:#000

    class BASE,SUPP,COMP,INTAKE,CLM now
    class SRC,RFX,COMPARE,PICK,P2P,PO,GR,NFE,PAY,CAT later
    class OBS,NOVO note
```

## Legenda

- **Verde (NOW Wonow)** — escopo atual do Milestone v2.0 Supplier-First S2P MVP
- **Cinza tracejado (LATER)** — permanece no catálogo, aguarda customer pull
- **Amarelo** — notas e decisões

## Simplificações adotadas

| Feature | Incluso? | Justificativa |
|---------|----------|---------------|
| RFI / RFQ / RFP | Sim | Core de sourcing. Simples: upload questionário + distribuir |
| Comparação side-by-side | Sim | Feature básica de qualquer RFx tool |
| Seleção de vencedor | Sim (leve) | Justificativa + trilha de aprovação. Sem scoring automatizado |
| **E-auction** (reverso/Dutch/Japanese) | **Não** | Brasil setor privado: sem exigência legal. Complexidade alta (real-time WebSocket, anti-sniping, auditoria imutável). Pivot também não expõe no produto principal |
| **Award engine formal** (weighted scoring + simulador what-if) | **Não** | Redundante com comparação side-by-side. Adicionar depois se cliente pedir |

## Benchmark — Pivot (sourcing)

Pivot (França, concorrente global) também **mantém sourcing simplificado**. Features observadas em `pivotapp.ai/product/sourcing` e `pivotapp.ai/product/rfx-management`:

- **RFX Management** — upload de qualquer formato de questionário, scoring customizável, compare responses side-by-side, audit trail
- **Third-Party Risk Management** — scoring integrado + monitoramento contínuo
- **Vendor Portal** — onboarding self-service do fornecedor vencedor
- **Customizable workflows** — stakeholders por tipo de RFX

**Não aparece no produto Pivot:**
- E-auction (reverso/Dutch/Japanese)
- Weighted scoring automatizado formal
- Simulador what-if
- Bid management em tempo real

Conclusão: Pivot posiciona sourcing como **hub de RFx + risk + vendor portal**, não como engine de leilão. Decisão aderente à simplificação Wonow.

## Leitura do fluxo

1. **Toda jornada parte da base supplier-first** (verde) — escopo NOW de Wonow.
2. **Intake (I2P)** captura demanda interna, classifica, roteia para aprovador certo.
3. **Branch point:** fornecedor já homologado + contrato ativo?
   - **Sim (proativo)** → puxa do catálogo pré-negociado → direto P2P (fluxo curto).
   - **Não (reativo)** → dispara Sourcing (RFI/RFQ/RFP → comparação → seleção) → CLM formaliza → P2P.
4. **P2P executa:** PO → Recebimento → NF-e 3-way match → Pagamento.

## Decisão pendente

**Dor principal do cliente Wonow:**

- **Onboarding de fornecedor novo** (alto esforço, compliance pesado, prazo longo) ou
- **Gestão de base existente** (volume, vencimento de documento, monitoramento contínuo)?

A resposta define:
- Pricing (setup fee alto para onboarding vs recurring alto para monitoramento)
- Pitch (ROI de qualificação nova vs ROI de prevenção de incidente com fornecedor ativo)
- Feature prioritization dentro do MOD 2/3

Validar em entrevistas Mom Test com Schulz e warm-network de Rhauane durante Fase 2 do Milestone v2.0.

## Observações

- **RFI / RFQ / RFP = fluxo de cotação.** No vocabulário BR, "cotação" geralmente refere a RFQ. Os três compõem sub-etapas dentro de Sourcing, não etapas paralelas.
- **Fontes de dados externas** (Serpro Receita, Portal TCU CEIS/CNEP, idwall, Jusbrasil) consumidas via DataProvider Interface canônica — swap de provider é configuração, não refactor.

---

*Fonte canônica de módulos e priority tags: `.planning/PROJECT.md` + `.planning/REQUIREMENTS.md`. Este documento é derivado.*
