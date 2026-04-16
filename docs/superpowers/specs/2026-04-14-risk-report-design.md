---
title: Risk Report — Design Spec
date: 2026-04-14
phase: Pass 1 — screen 4 of 4
module: MOD 1 Compliance Intelligence (Layer 1 current priority) + MOD 2 Supplier + MOD 3 Onboarding HITL
status: brainstorming → spec-review
related:
  - docs/superpowers/specs/2026-04-14-workspace-dashboard-design.md
  - docs/superpowers/specs/2026-04-14-supplier-list-design.md
  - docs/superpowers/specs/2026-04-14-requests-design.md
  - AGENTS.md
  - docs/engineering/architecture-patterns.md (HITL State Machine)
benchmarks_canonical:
  - LNK-COMP-01 (Linkana compliance monitoring) — primary
  - LNK-LGPD-01 (Linkana supplier data governance) — primary for data minimization
  - ZIP-RISK-01 (Zip vendor due diligence, risk orchestration) — secondary
  - PIV-RISK-01 (Pivot vendor risk assessment) — secondary for badge placement
  - ZIP-OBS-01 (Zip audit/visibility) — timeline pattern
paper_frames:
  - 1S-0/2H-0 (Linkana Supplier Detail — avatar header, tabs, status badges) — PRIMARY
  - 1S-0/2P-0 (Linkana CND Trabalhistas detail — "Consulta automática" + Pontuação "Menos 7 pontos" + Histórico Versão 1/2) — PRIMARY
  - 1S-0/3P-0 (Linkana Timeline — COMP-DATA-12 NOW-CRITICAL) — audit trail pattern
  - 1T-0/BG-0 (Pivot PIV Vendor Detail Forms tab — right Summary sidebar pattern) — NOW-CRITICAL
  - 1T-0/C2-0 (Pivot Vendor Custom Fields — Criticity/Security/ISO 27001/SOC 2) — reference for structured fields
theme: tweakcn preto/branco Vercel-style (Geist + Geist Mono + Georgia)
canon_override:
  decision: user
  date: 2026-04-14
  note: |
    This screen IS canon-aligned: Linkana primary (LNK-COMP-01 wonow_status: now).
    Foregrounds Wonow differentiators (Brazil-native deterministic compliance, BigDataCorp enrichment, LGPD).
  divergences: []
---

# Risk Report — Pass 1 Screen 4

## Objetivo

Tela dedicada que consolida **o relatório de risco de compliance** de um fornecedor específico, num formato auditável, exportável e Brazil-native. É **"the money screen"** do MOD 1 — justifica o produto.

Route: `/home/[account]/suppliers/[id]/risk-reports/[reportId]`

Alternativa aggregate: `/home/[account]/risk-reports` (índice global com tabela).

## Por que tela dedicada, não só tab?

Supplier Detail já tem tab `Painel` com resumo de risco. **Risk Report é diferente**:

| Superfície | Propósito | Quando usar |
|---|---|---|
| Supplier Detail tab `Painel` | Vista operacional pro responsável do fornecedor | Dia-a-dia: verificar status, ver pendências |
| **Risk Report (esta tela)** | Documento auditável com snapshot immutable, exportável PDF | Decisão formal: aprovar homologação, compartilhar com jurídico, apresentar em auditoria |

Risk Report é gerado sob demanda (`[Emitir relatório]` no detail) ou automaticamente a cada scan. Versionado. Immutable depois de gerado.

## Diferenciadores Wonow foregrounded

Esta tela é o lugar para tangenciar explicitamente os 6 diferenciadores Wonow (`BENCHMARK_PARITY.md` linhas 120–127):

1. **Brazil-native deterministic compliance rules** — seção dedicada "Sinais Brazil-native" com 5 categorias
2. **BigDataCorp-backed enrichment** — cada signal mostra `source` badge + `fetched_at`
3. **REJECT and review policy** — decisão inline com rationale field obrigatório para REJECT
4. **LGPD-aware data minimization** — masking de dados pessoais; only operador com policy vê
5. **Fiscal-health para Reforma Tributária** — subsection "Saúde fiscal" com IBS/CBS readiness score (roadmap hook)
6. **TOTVS-first integration** — banner de sync status ERP quando habilitado

## Layout

```
┌────────────┬─────────────────────────────────────────────────────────────────┐
│            │  ← Voltar                                          Versão 3 de 3 │
│            │  ─────────────────────────────────────────────────────────────  │
│            │  ┌──┐                                                            │
│  Sidebar   │  │ B│ VINICOLA SALTON S.A.                 [Exportar PDF][⋯]    │
│            │  └──┘ 🏢 87.547.428/0001-37  · Categoria: Crítico A             │
│            │       Relatório gerado em 14/04/2026, 10:32 · por wonow-system   │
│            │  ─────────────────────────────────────────────────────────────  │
│            │                                                                  │
│            │  ┌─────────────────────┬──────────────────────────────────────┐ │
│            │  │                     │                                       │ │
│            │  │   Índice de Risco   │  Resumo executivo                    │ │
│            │  │                     │                                       │ │
│            │  │    ┌─────────┐      │  • 1 finding CRÍTICO (bloqueia)      │ │
│            │  │    │   68    │      │  • 3 findings MÉDIO (revisar)        │ │
│            │  │    │ alto    │      │  • 12 sinais coletados               │ │
│            │  │    └─────────┘      │  • Última atualização: há 2h         │ │
│            │  │    (radial gauge)   │                                       │ │
│            │  │                     │  Recomendação: REVISÃO MANUAL         │ │
│            │  │                     │  Motivo: Conflito de Interesses (QSA │ │
│            │  │                     │  compartilhado com outro fornecedor) │ │
│            │  │                     │                                       │ │
│            │  └─────────────────────┴──────────────────────────────────────┘ │
│            │                                                                  │
│            │  Sinais Brazil-native                                            │
│            │  ───────────────────────────────────────────────────────────── │
│            │  🏛 Fiscal           ✅ Receita Federal · ✅ SEFAZ-SP · ⚠ CND-Federal│
│            │  👷 Trabalhista      ✅ TST · ⚠ CND-Trabalhista (Menos 7 pts)    │
│            │  🚨 Idoneidade       ✅ CEIS · ❌ CNEP (apontamento ativo)        │
│            │  👥 QSA/Societário   ⚠ Conflito detectado com FORNECEDOR X LTDA  │
│            │  💼 Operacional      ✅ Alvará · ✅ Licença Municipal              │
│            │  ─────────────────────────────────────────────────────────────  │
│            │                                                                  │
│            │  Findings (4)                                        [Filtrar ▾] │
│            │  ┌─────────────────────────────────────────────────────────┐   │
│            │  │ 🔴 CRÍTICO · CNEP — apontamento ativo                   │   │
│            │  │ Fornecedor possui registro no Cadastro Nacional de      │   │
│            │  │ Empresas Punidas.                                       │   │
│            │  │ Fonte: CGU · Detectado em 14/04/2026 · [Evidência PDF]  │   │
│            │  │ [Aprovar com ressalva] [Rejeitar] [Escalar]             │   │
│            │  ├─────────────────────────────────────────────────────────┤   │
│            │  │ 🟠 ALTO · QSA — Conflito de Interesses                  │   │
│            │  │ Sócio Ricardo Salton (CPF ***.456.***-02) também figura │   │
│            │  │ no QSA de FORNECEDOR X LTDA (12.345.678/0001-90), ativo │   │
│            │  │ na sua organização.                                     │   │
│            │  │ Fonte: BigDataCorp QSA · 14/04/2026, 10:32              │   │
│            │  │ [Aprovar com ressalva] [Rejeitar] [Escalar]             │   │
│            │  ├─────────────────────────────────────────────────────────┤   │
│            │  │ 🟡 MÉDIO · CND-Trabalhista — pontuação negativa         │   │
│            │  │ Pontuação TST: "Menos 7 pontos" (Histórico Versão 1/2). │   │
│            │  │ Fonte: Tribunal Superior do Trabalho                    │   │
│            │  │ [Solicitar atualização] [Ignorar com justificativa]     │   │
│            │  └─────────────────────────────────────────────────────────┘   │
│            │                                                                  │
│            │  Saúde fiscal (IBS/CBS readiness)                        [ℹ]     │
│            │  ┌─────────────────────────────────────────────────────────┐   │
│            │  │  Pronto para Reforma Tributária: ⚠ Parcial              │   │
│            │  │  • CNPJ regular · ✅                                     │   │
│            │  │  • Regime tributário identificado · ✅ Lucro Real        │   │
│            │  │  • Certificação digital válida · ⚠ vence em 23 dias     │   │
│            │  │  • NF-e histórico 12m · ✅ (482 emitidas)                │   │
│            │  └─────────────────────────────────────────────────────────┘   │
│            │                                                                  │
│            │  HITL / Fila de revisão humana                                   │
│            │  ┌─────────────────────────────────────────────────────────┐   │
│            │  │ Status: Aguardando revisor sênior                       │   │
│            │  │ Atribuído a: bianca@wonow.com.br · desde 14/04 10:32    │   │
│            │  │ SLA: 46h restantes (auto-escalate em 14/04 20:00)       │   │
│            │  │ [Assumir revisão] [Reatribuir] [Escalar agora]          │   │
│            │  └─────────────────────────────────────────────────────────┘   │
│            │                                                                  │
│            │  Decisão                                                         │
│            │  ┌─────────────────────────────────────────────────────────┐   │
│            │  │ ○ Aprovar                                                │   │
│            │  │ ● Aprovar com ressalvas                                  │   │
│            │  │ ○ Rejeitar                                               │   │
│            │  │ ○ Solicitar mais informações                             │   │
│            │  │                                                          │   │
│            │  │ Justificativa (obrigatória para Rejeitar)                │   │
│            │  │ [____________________________________________________]   │   │
│            │  │                                                          │   │
│            │  │ ☐ Notificar solicitante                                  │   │
│            │  │ ☐ Anexar a pedido REQ-xxxx                               │   │
│            │  │                                                                │
│            │  │                              [Cancelar][Registrar decisão]│   │
│            │  └─────────────────────────────────────────────────────────┘   │
│            │                                                                  │
│            │  Linha do tempo do relatório                                     │
│            │  🔴 Finding CRÍTICO detectado (CNEP)           14/04 10:32       │
│            │  🔵 Relatório v3 gerado automaticamente        14/04 10:32       │
│            │  🟢 Revisão v2 aprovada por bianca@            12/04 16:02       │
│            │  🔵 Relatório v2 gerado                        12/04 09:00       │
│            │  🟢 Fornecedor adicionado                      01/04 14:30       │
│            │                                                                  │
│            │  Dados sensíveis (LGPD) · [Exibir com justificativa]             │
└────────────┴─────────────────────────────────────────────────────────────────┘
```

### Blocos detalhados

1. **Breadcrumb + versão**
   - `← Voltar` (para supplier detail) · direita: `Versão N de M ▾` dropdown com histórico.

2. **Cabeçalho do fornecedor** (literal Linkana `2H-0`)
   - Avatar circle + UPPERCASE NAME + CNPJ + `Categoria: Crítico A`
   - Subtexto: `Relatório gerado em {date}, {time} · por {actor}` — `actor` pode ser `wonow-system` (automático) ou user email.
   - Direita: `[Exportar PDF]` (primary) + kebab menu (`Gerar nova versão`, `Compartilhar link`, `Copiar link público com senha`).

3. **Resumo split (gauge + sumário)**
   - **Gauge** (left 30%): recharts RadialBarChart 0–100 com zonas coloridas (`--risk-*`). Número grande centro. Level textual abaixo.
   - **Sumário executivo** (right 70%):
     - Bullets contando findings por severidade.
     - Total de sinais coletados.
     - Última atualização + `[Atualizar agora]` quando permitido.
     - **Recomendação automática** (APROVAR / REVISÃO MANUAL / REJEITAR) com `Motivo` derivado pela rules engine.

4. **Sinais Brazil-native** (diferenciador 1)
   - 5 linhas por categoria com ícone + label + lista de signals inline.
   - Signal chip: ícone status (✅ / ⚠ / ❌) + nome da fonte + clickable para evidence.
   - Categorias canônicas Wonow:
     - 🏛 **Fiscal** — Receita Federal, SEFAZ, CND-Federal, CND-Municipal
     - 👷 **Trabalhista** — TST, CND-Trabalhista, CAGED, eSocial
     - 🚨 **Idoneidade** — CEIS (CGU), CNEP (CGU), TCU, Lista OFAC
     - 👥 **QSA/Societário** — BigDataCorp QSA, Conflito de Interesses
     - 💼 **Operacional** — Alvará de Funcionamento, Licença Ambiental, Licenças Municipais

5. **Findings cards** (lista estruturada)
   - Cada finding: severity icon + título + descrição + fonte + data + **evidência** (link/PDF) + ações inline.
   - Ações condicionais por severity + role:
     - CRÍTICO → `[Aprovar com ressalva]` · `[Rejeitar]` · `[Escalar]`
     - ALTO → mesmo
     - MÉDIO → `[Solicitar atualização]` · `[Ignorar com justificativa]`
     - BAIXO → `[Ignorar]` · `[Marcar como revisado]`
   - Ação inline abre dialog com rationale obrigatório.

6. **Saúde fiscal — Reforma Tributária** (diferenciador 5, roadmap hook)
   - Seção colapsável com checklist de prontidão IBS/CBS.
   - Info tooltip explica que é **hipótese forward-looking**.
   - Marcar `Feature flag: fiscal_readiness_preview` — visível só com flag.

7. **HITL / Fila de revisão humana** (diferenciador 3)
   - Segue padrão `HITL State Machine` em `docs/engineering/architecture-patterns.md`:
     - Status atual
     - Atribuído a + desde timestamp
     - SLA countdown + auto-escalate timestamp
     - Ações: `[Assumir revisão]` (claim) · `[Reatribuir]` · `[Escalar agora]`
   - Reassignment abre modal com user-picker.
   - Auto-escalation exibe próximo nível configurado.

8. **Decisão form** (diferenciador 3, REJECT policy)
   - Radio group: Aprovar · Aprovar com ressalvas · Rejeitar · Solicitar mais informações.
   - Textarea `Justificativa` — **obrigatória quando Rejeitar ou Aprovar com ressalvas**.
   - Checkbox `Notificar solicitante` (default ON se há request vinculada).
   - Checkbox `Anexar a pedido REQ-xxxx` (quando há request vinculada).
   - `[Cancelar]` · `[Registrar decisão]` (primary, desabilitado se faltar rationale).

9. **Linha do tempo do relatório** (literal `3P-0`)
   - Chronological events do relatório específico (não do fornecedor inteiro).
   - Eventos: `v1 gerado`, `finding detectado`, `revisão aprovada`, `escalado`, etc.

10. **Dados sensíveis (LGPD)** (diferenciador 4)
    - Rodapé colapsado com botão `[Exibir com justificativa]`.
    - Clique abre dialog: campo `Justificativa legal` obrigatório + timer de 15min auto-hide + log de acesso persistido em `audit_log`.
    - Conteúdo: CPFs completos, endereços residenciais, dados bancários — **não visíveis por default**.

## Componentes novos (Pass 1)

| Componente | Propósito |
|---|---|
| `<RiskGauge score level>` | Radial gauge 0-100 com zonas de cor `--risk-*` |
| `<RecommendationBanner verdict reason>` | Banner colorido com recomendação automática + motivo rules-engine |
| `<BrazilNativeSignals categories>` | 5 linhas de categorias com signals inline |
| `<SignalChip source status link>` | Chip com ícone + fonte + status + click abre evidence |
| `<FindingCard finding>` | Card estruturado com severity/fonte/evidência/ações |
| `<FindingActionDialog action finding>` | Dialog genérico para ação inline com rationale |
| `<HitlStatusCard>` | HITL state machine surface |
| `<DecisionForm>` | Radio + textarea + checkboxes + submit |
| `<FiscalReadinessPanel>` | Checklist IBS/CBS readiness |
| `<LgpdMaskedSection>` | Gated section com justification-required reveal |
| `<ReportTimeline events>` | Linha do tempo chronológica (reuse do Supplier Detail) |
| `<VersionSelector current versions>` | Dropdown de versões do relatório |
| `<ExportPdfButton>` | Dispara job de geração de PDF (Vercel Cron + Queues) |

## Copy PT-BR

```ts
// apps/web/public/locales/pt-BR/risk-report.json
{
  "page": {
    "title": "Relatório de Risco",
    "generatedAt": "Relatório gerado em {{date}} · por {{actor}}",
    "versionSelector": "Versão {{current}} de {{total}}"
  },
  "summary": {
    "executiveTitle": "Resumo executivo",
    "findings": {
      "critical": "{{count}} finding CRÍTICO (bloqueia)",
      "high": "{{count}} findings ALTO",
      "medium": "{{count}} findings MÉDIO (revisar)",
      "low": "{{count}} findings BAIXO"
    },
    "signalsCollected": "{{count}} sinais coletados",
    "lastUpdate": "Última atualização: {{ago}}",
    "refreshNow": "Atualizar agora"
  },
  "recommendation": {
    "title": "Recomendação",
    "approve": "APROVAR",
    "manualReview": "REVISÃO MANUAL",
    "reject": "REJEITAR",
    "reason": "Motivo"
  },
  "signals": {
    "sectionTitle": "Sinais Brazil-native",
    "categories": {
      "fiscal": "Fiscal",
      "labor": "Trabalhista",
      "integrity": "Idoneidade",
      "corporate": "QSA/Societário",
      "operational": "Operacional"
    },
    "sources": {
      "receita": "Receita Federal",
      "sefaz": "SEFAZ",
      "cndFederal": "CND-Federal",
      "cndMunicipal": "CND-Municipal",
      "tst": "TST",
      "cndTrabalhista": "CND-Trabalhista",
      "ceis": "CEIS",
      "cnep": "CNEP",
      "tcu": "TCU",
      "ofac": "OFAC",
      "qsa": "QSA/Societário",
      "alvara": "Alvará de Funcionamento",
      "licencaMunicipal": "Licença Municipal"
    }
  },
  "findings": {
    "sectionTitle": "Findings ({{count}})",
    "filter": "Filtrar",
    "severity": {
      "critical": "CRÍTICO",
      "high": "ALTO",
      "medium": "MÉDIO",
      "low": "BAIXO"
    },
    "source": "Fonte",
    "detectedAt": "Detectado em",
    "evidence": "Evidência",
    "actions": {
      "approveWithCaveat": "Aprovar com ressalva",
      "reject": "Rejeitar",
      "escalate": "Escalar",
      "requestUpdate": "Solicitar atualização",
      "ignoreWithJustification": "Ignorar com justificativa",
      "ignore": "Ignorar",
      "markReviewed": "Marcar como revisado"
    },
    "rationaleRequired": "Justificativa é obrigatória"
  },
  "fiscalReadiness": {
    "title": "Saúde fiscal (IBS/CBS readiness)",
    "preview": "Pré-visualização · hipótese forward-looking",
    "status": {
      "ready": "Pronto para Reforma Tributária",
      "partial": "Parcialmente pronto",
      "notReady": "Não pronto"
    },
    "checks": {
      "cnpjRegular": "CNPJ regular",
      "taxRegime": "Regime tributário identificado",
      "digitalCert": "Certificação digital válida",
      "nfeHistory": "NF-e histórico 12m"
    }
  },
  "hitl": {
    "title": "HITL / Fila de revisão humana",
    "statusLabel": "Status",
    "assignedTo": "Atribuído a",
    "since": "desde {{date}}",
    "slaRemaining": "SLA: {{duration}} restantes (auto-escalate em {{time}})",
    "actions": {
      "claim": "Assumir revisão",
      "reassign": "Reatribuir",
      "escalateNow": "Escalar agora"
    }
  },
  "decision": {
    "title": "Decisão",
    "options": {
      "approve": "Aprovar",
      "approveWithCaveats": "Aprovar com ressalvas",
      "reject": "Rejeitar",
      "requestMore": "Solicitar mais informações"
    },
    "rationaleLabel": "Justificativa",
    "rationaleRequiredFor": "Justificativa obrigatória para {{action}}",
    "notifyRequester": "Notificar solicitante",
    "attachToRequest": "Anexar a pedido {{requestId}}",
    "cancel": "Cancelar",
    "submit": "Registrar decisão"
  },
  "timeline": {
    "title": "Linha do tempo do relatório"
  },
  "lgpd": {
    "maskedSectionTitle": "Dados sensíveis (LGPD)",
    "reveal": "Exibir com justificativa",
    "reason": "Justificativa legal",
    "autoHideNotice": "Dados ocultarão automaticamente em {{minutes}} minutos",
    "accessLogged": "Este acesso foi registrado em audit_log"
  },
  "actions": {
    "exportPdf": "Exportar PDF",
    "generateNewVersion": "Gerar nova versão",
    "shareLink": "Compartilhar link",
    "copyProtectedLink": "Copiar link público com senha"
  }
}
```

## Arquitetura de dados

### Tabelas necessárias

| Tabela | Propósito |
|---|---|
| `risk_reports` | id, organization_id, supplier_id, version, generated_at, generated_by, risk_score, risk_level, recommendation (enum), recommendation_reason, immutable_snapshot jsonb |
| `compliance_findings` | id, report_id, severity (enum), category, source (enum), title, description, evidence_url, detected_at, status (enum: open/approved_with_caveat/rejected/escalated/ignored), rationale |
| `risk_signals` | id, report_id, category, source, status (ok/warning/error), fetched_at, raw_response_encrypted, evidence_url |
| `risk_decisions` | id, report_id, decided_by, decision (enum), rationale, notify_requester (bool), attached_to_request_id, decided_at |
| `hitl_queue` | id, report_id, status, assigned_to, assigned_at, sla_deadline, escalation_level |
| `report_events` | id, report_id, event_type, actor, payload jsonb, created_at |
| `fiscal_readiness_checks` | id, supplier_id, check_key, status, evaluated_at |
| `lgpd_access_log` | id, actor, resource_type, resource_id, rationale, accessed_at (in audit_log) |

### Immutability

`risk_reports` é **immutable after creation**. Qualquer mudança gera nova versão. `version` incremental por supplier. Snapshot completo em `immutable_snapshot` (jsonb) para PDF export consistente.

### Queries

```tsx
// apps/web/app/[locale]/home/[account]/suppliers/[id]/risk-reports/[reportId]/page.tsx
export default async function RiskReportPage({ params }) {
  const supabase = getSupabaseServerClient();

  const [report, findings, signals, decisions, hitl, events, fiscalChecks] = await Promise.all([
    supabase.from('risk_reports').select('*').eq('id', params.reportId).single(),
    supabase.from('compliance_findings').select('*').eq('report_id', params.reportId),
    supabase.from('risk_signals').select('*').eq('report_id', params.reportId),
    supabase.from('risk_decisions').select('*').eq('report_id', params.reportId),
    supabase.from('hitl_queue').select('*').eq('report_id', params.reportId).single(),
    supabase.from('report_events').select('*').eq('report_id', params.reportId).order('created_at', { ascending: false }),
    supabase.from('fiscal_readiness_checks').select('*').eq('supplier_id', params.id),
  ]);

  return <RiskReportPage {...{ report, findings, signals, decisions, hitl, events, fiscalChecks }} />;
}
```

### Server Actions (mutations via `authActionClient`)

| Action | Propósito |
|---|---|
| `acceptFinding(findingId, rationale)` | Approve with caveat |
| `rejectFinding(findingId, rationale)` | Reject |
| `escalateFinding(findingId, targetUserId)` | Escalar |
| `claimHitl(reportId)` | Claim para si |
| `reassignHitl(reportId, userId)` | Reassign |
| `submitDecision(reportId, decision, rationale, notify, attachTo)` | Registrar decisão |
| `generateNewVersion(supplierId)` | Trigger de novo scan (Vercel Queues) |
| `exportPdf(reportId)` | Dispara job PDF (Vercel Cron + Queues) |
| `revealLgpdData(reportId, rationale)` | Log + reveal |

## Export PDF

- Template `@kit/email-templates` ou React PDF (`@react-pdf/renderer`).
- Contém: header, gauge, resumo, signals table, findings, fiscal readiness, decision + rationale, timeline, página final com digital signature hash + QR code de verificação.
- Geração async via Vercel Queues (`pdf-generation` queue), email entrega via Resend quando pronto.

## Testes mínimos

- `RiskGauge.test.tsx` — 5 levels, 5 colors, aria-label.
- `FindingCard.test.tsx` — severity, actions, rationale required.
- `DecisionForm.test.tsx` — rationale required for reject/approve-with-caveats, disabled state.
- `LgpdMaskedSection.test.tsx` — gated reveal, auto-hide timer, log side effect.
- `HitlStatusCard.test.tsx` — claim/reassign/escalate buttons conditional by role.
- `e2e/risk-report.spec.ts` — auth → supplier → risk-report → ler finding → submit decision → verify timeline event + state update.

## Acessibilidade

- Gauge: `role="img" aria-label="Índice de risco: 68 de 100, nível alto"`.
- Findings: cada card `role="article"` + `<h3>` para severity + title.
- Decision form: labels semânticos, `aria-describedby` para rationale requirement.
- LGPD section: warning `role="alert"` antes do reveal.
- Timeline: `role="feed"` + `aria-busy` durante load.

## Responsividade

| Viewport | Comportamento |
|---|---|
| ≥1440 | Gauge + resumo side-by-side, todas seções full-width abaixo |
| 1280–1439 | Gauge + resumo empilhados; resto full-width |
| 1024–1279 | Sinais Brazil-native vira 2 colunas vertical |
| <1024 | Sidebar drawer; findings viram cards stack; decision form no rodapé fixed |

## Riscos e gaps

| Risco | Mitigação |
|---|---|
| Rules engine ainda não existe | Pass 1: findings/recommendations mockados; engine Pass 3 |
| BigDataCorp não está integrado | Pass 1: signals mockados com `source: 'mock'` badge; integration Pass 3 |
| HITL state machine requer cron e queues | Pass 1: mostra UI estática com mock status; Vercel Cron + Queues Pass 2 |
| PDF export requer React PDF + queue worker | Pass 1: botão presente mas desabilitado com tooltip "Em breve"; implementação Pass 3 |
| LGPD reveal requer audit_log table + middleware | Pass 1: audit_log schema + middleware client-side log; full implementation Pass 2 |
| Fiscal readiness (Reforma Tributária) é hipótese | Esconder atrás de feature flag `fiscal_readiness_preview` off por default |
| Immutability enforcement | DB trigger: `UPDATE` em `risk_reports` rejeita (só INSERT). PostgreSQL rule. |
| Versioning race condition | Unique constraint `(supplier_id, version)` + generate-new-version usa advisory lock |

## Checklist de aprovação

- [ ] 5 categorias de sinais Brazil-native (Fiscal/Trabalhista/Idoneidade/QSA/Operacional) cobrem current scope?
- [ ] Severity × ação lista correta?
- [ ] Fiscal Readiness (Reforma Tributária) como feature flag off-by-default é OK?
- [ ] LGPD reveal com justificativa + auto-hide + log é suficiente para Pass 1?
- [ ] HITL surface mostra só read + claim em Pass 1, ou também reassign/escalate?
- [ ] Versão 3 de 3 dropdown é Pass 1 ou Pass 2?
- [ ] PDF export disabled com "Em breve" em Pass 1 é OK?
- [ ] Tabela `risk_reports.immutable_snapshot` jsonb é a abordagem certa vs reconstruir de relations?
