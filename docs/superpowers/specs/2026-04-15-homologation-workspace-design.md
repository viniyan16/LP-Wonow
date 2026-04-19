---
title: Homologation Workspace — Design Spec
date: 2026-04-15
phase: Pass 2 — surface 4 of 5 (queue: Supplier Detail → Compliance Workspace → Contract → Homologation → Login)
module: MOD 3 Supplier Onboarding & Homologation (Layer 1 current priority)
status: brainstorming → spec-review
variant: Zip only (per user instruction 2026-04-15 — overrides LD1 two-variant default)
related:
  - .planning/REQUIREMENTS.md (MODULE 3 — ONBD-01..04)
  - docs/superpowers/specs/2026-04-15-supplier-detail-design.md (surface 1 — §6.3 Documentos section, bidirectional nav)
  - docs/superpowers/specs/2026-04-15-compliance-workspace-design.md (surface 2 — distinct HITL per LD7)
  - docs/superpowers/specs/2026-04-15-contract-workspace-design.md (surface 3 — §3.14 table row pattern reuse)
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md (token + component source of truth, §5.3)
  - apps/web/AGENTS.md
  - docs/engineering/architecture-patterns.md (HITL State Machine pattern)
  - .planning/research/BENCHMARK_PARITY.md
benchmarks_canonical:
  - LNK-ONB-01 (Linkana supplier qualification and onboarding workflow) — PRIMARY benchmark for BR homologação
  - LNK-COMP-01 (Linkana compliance monitoring) — continuous monitoring pattern
  - PIV-VENDOR-01 (Pivot vendor portal / contract hub) — checklist + repository pattern
  - ZIP-RISK-01 (Zip vendor due diligence / third-party risk workflows) — approval chain config reference
paper_frames_baseline:
  - 1S-0 (Linkana Screens) — primary benchmark
  - 1T-0 (Pivot Screens) — vendor portal checklist reference
  - 1U-0 (Zip Screens) — approval chain config reference
  - 18UK-0 (Supplier Detail · Shotgun) — visual consistency anchor
  - 1DCV-0 (Compliance Workspace · Shotgun) — workspace template + HITL distinction reference
paper_frames_output:
  - G-0/Homologação · Zip Style — single artboard with 3 tabs rendered
design_system:
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md §5.3 (Homologation/Documents Workspace component list)
---

# Homologation Workspace — Design Spec

## 0. Goal

Give reviewers and admins the **operational cockpit for supplier homologação** — the process of qualifying a supplier to be ready for business. This is the surface where reviewers work the document review queue, where admins configure the qualification workflow and monitoring rules, and where everyone can see which suppliers are homologated and which still need attention.

This surface addresses all four `MODULE 3` requirements: the internal workspace (`ONBD-01`), document tracking with expiry (`ONBD-02`), configurable qualification workflow (`ONBD-03`), and continuous monitoring post-homologation (`ONBD-04`).

Per-supplier document view remains in Supplier Detail §6.3 (already specified). This workspace is the cross-supplier operational view with bidirectional navigation to Supplier Detail.

## 1. Scope and Anti-scope

### In scope (this surface)

- **HITL document review queue** per `ONBD-01`: all suppliers awaiting reviewer attention (first review, follow-ups after docs received from supplier, monitoring alerts that escalated).
- **Document checklist per supplier in review** per `ONBD-02`: required certidões (CND Trabalhista, CND Federal, CRF FGTS), seguros, licenças (ANVISA, NR, MAPA) with expiry tracking.
- **Approve/reject/request-document actions** driving the HITL state machine (architecture pattern `docs/engineering/architecture-patterns.md#hitl-state-machine`).
- **Homologated suppliers list** with continuous monitoring status per `ONBD-04` (expiry alerts, status changes, re-certification schedules).
- **Workflow configuration** per `ONBD-03`: admin defines homologation steps, required document types, approval chain per tenant.
- **Monitoring configuration**: admin defines re-check frequency, expiry alert cadence, auto-escalation rules.

### Out of scope (lives elsewhere)

- Per-supplier document upload and detail → **Supplier Detail** §6.3 (existing spec). Links bidirectionally.
- Supplier self-service portal (suppliers upload docs themselves) → **ONBD-05** (later, Layer 1).
- Compliance decision review queue (R002 disparou, confiança < 0.7) → **Compliance Workspace** per LD7. Separate route, separate state, separate components.
- Compliance rules configuration → **Compliance Workspace** `/regras`.
- Contract expiry → **Contract Workspace** (`CNTR-SLIM-*`).
- Per-supplier compliance findings detail → **Supplier Detail**.

## 2. Routing

```
/home/[account]/homologacao                  → redirects to /homologacao/para-revisar (default tab)
/home/[account]/homologacao/para-revisar     → Para revisar (HITL document queue)
/home/[account]/homologacao/homologados      → Fornecedores homologados (+ monitoring)
/home/[account]/homologacao/fluxo            → Fluxo de homologação (admin config)
```

- Server Component (Server Component Read pattern). RLS-first via `getSupabaseServerClient()`.
- `account` = team account slug.
- Role gating via `@kit/policies`: hidden, not disabled.
  - **Admin**: all 3 tabs visible, full access.
  - **Reviewer**: `para-revisar` (full queue work) + `homologados` (read-only status view). `fluxo` hidden.
  - **Viewer**: `homologados` (read-only, status view only). Other tabs hidden.
- Navigating to a hidden tab returns `notFound()`.

## 3. Variant (Zip only)

Per user instruction 2026-04-15, single Zip variant. Rationale:

- Homologation is decision-driven, not split-pane navigation — reviewers need to see the queue at a glance and act, not drill repeatedly through a sidebar.
- Zip's dashboard-plus-queue archetype matches the operational reality: KPI strip for load visibility, card-based queue rows for action density.
- Pivot's split-pane pattern is better for deep single-record work (Supplier Detail already ships that archetype at §6.3).

**Visual baseline:** Vercel/shadcn token set per design system §1 — `bg #fcfcfc`, `card #ffffff`, `border #e4e4e4`, `primary #000000`, `success #15803d` (homologado), `chart-1 #ffae04` (warn/em revisão), `destructive #e54b4f` (bloqueado/reprovado). No bespoke palette outside catalog.

## 4. Critical distinction — LD7 reaffirmed

This workspace's HITL queue is **distinct** from the Compliance Workspace HITL queue. They are not the same data model, not the same component, not the same route.

| Dimension | Compliance Workspace | Homologation Workspace |
|---|---|---|
| What is reviewed | Compliance decisions (engine output) | Documents (reviewer verifies uploaded certidão) |
| Trigger | Rule fired (R002) OR confidence < 0.7 per `COMP-WF-06` | New supplier needs first review OR supplier sent new docs OR monitoring flagged an expiry |
| State machine | Decision lifecycle (APPROVED / REJECTED / REVIEW_REQUIRED) per `COMP-RULE-05` | Homologation lifecycle (EM_REVISAO / HOMOLOGADO / BLOQUEADO / REPROVADO) per `ONBD-01` |
| Canonical row component | §3.19 `queue-review-row.tsx` in `packages/features/compliance/` | New: `homologation-queue-row.tsx` in `packages/features/onboarding/` |
| Route | `/compliance/fila` | `/homologacao/para-revisar` |
| SLA timeout | 48h escalation per `COMP-WF-06` | Tenant-configurable per `ONBD-03` (typically 5–10 business days for document review) |

The two workspaces may show "Para revisar" count badges in the sidebar simultaneously. They are independent counts.

## 5. Tab catalog (shared IA)

| # | Tab | Sub-blocks | Source requirements | Role access |
|---|---|---|---|---|
| 1 | Para revisar | KPI strip, filter chips, queue list (homologation-queue-row), drill-in checklist | `ONBD-01`, `ONBD-02` | Admin (full), Reviewer (full) |
| 2 | Fornecedores homologados | Status filter, table with decision badges + monitoring status, re-certify action | `ONBD-01` (approved state), `ONBD-04` | Admin (full), Reviewer (read-only), Viewer (read-only) |
| 3 | Fluxo de homologação | Workflow steps config, required documents list, approval chain, monitoring rules | `ONBD-03`, `ONBD-04` | Admin only |

3 tabs only per design discipline lesson (Compliance Workspace confirmed 3 is the right count for an operational workspace).

## 6. Workspace header spec

Horizontal signal strip, full width, padding `20px 24px`, bg `var(--background)`, border-bottom `1px solid var(--border)`.

### 6.1 Signal strip

Left cluster (title):
- `MOD 3 · HOMOLOGAÇÃO` — `mono-xs` `--chart-3` uppercase.
- `Fila de homologação` — `h1` weight 600, `--foreground`.

Center cluster (urgency — primary signal):
- `Revisão mais antiga · {hh}h` — `h2` weight 600. Color `--success` when `<72h`, `--chart-1` when `72–144h`, `--destructive` when `>144h` (assuming tenant SLA default of 7 business days / 168h).
- `Escala automática em {remaining}h` — `xs` `--muted-foreground` below.

Right cluster (volume):
- `8 para revisar` — `h2` weight 600 `--foreground`. Amber `--chart-1` when `> 5`.
- `24 em monitoramento` — `h3` weight 500 `--muted-foreground`.
- Separator dot.
- `18 homologados · 73% do portfolio` — `small` `--muted-foreground`.

Below the strip: breadcrumb row `Início › Homologação` (`small` per §2.3 breadcrumb pattern).

## 7. Tab spec (detailed)

### 7.1 Para revisar

**Purpose**: work the HITL document review queue per `ONBD-01`. Every supplier in `EM_REVISAO` lifecycle state lands here, with its document checklist state and SLA countdown.

**Header (above list)**:
- KPI row (3 counters):
  - `N para primeira revisão` — suppliers never reviewed before. `h3` number.
  - `M com docs novos` — suppliers that submitted additional docs, awaiting follow-up review. `h3` number.
  - `K flags de monitoramento` — suppliers flagged by `ONBD-04` monitoring (doc expired, CNPJ status change). `h3` number.
- Action bar (tab-contextual):
  - `Aprovar selecionados` — primary, enabled when ≥1 row selected with complete docs.
  - `Solicitar documento` — outline, enabled when ≥1 row selected. Opens modal §8.3.
  - `Reprovar selecionados` — destructive, enabled when ≥1 row selected. Opens confirm dialog §8.2.
  - `Reatribuir` — outline, enabled when ≥1 row selected.
- Filter chips (persist in URL `?trigger=...&reviewer=...`): `Primeira revisão` · `Docs recebidos` · `Monitoramento` · `Meus` · `Não atribuídos`.
- "Select all" checkbox in header aligns with row checkboxes.

**Body — homologation queue list**:

Each row uses new component `homologation-queue-row.tsx`:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ ☐ │ [Av] Itajaí Fundição                 │ [badge]    │ 2/5 docs  │ Xh │ [actions] │
│   │      00.000.000/0001-11 · SC         │ Primeira   │ CND ✓     │ SLA │           │
│   │                                        │ revisão   │ Seguros ⚠ │     │           │
└──────────────────────────────────────────────────────────────────────────────────┘
```

Content cluster:
- Checkbox (16×16, radius `--radius-sm`).
- Supplier identity: avatar 28×28 (hash-color per §3.1 rule) + nome fantasia (`body/500`) + `{CNPJ} · {UF}` (`mono-sm` `--muted-foreground`).
- Trigger badge: `Primeira revisão` (neutral) / `Docs recebidos` (info — `--chart-2`) / `Monitoramento · {reason}` (warn — `--chart-1`). Uses §3.4 severity chip.
- Docs progress: `{completed}/{total} docs` (`body`) + inline iconography: green check for completed, amber warn for expiring, red X for missing. Expandable on click to show full checklist.
- SLA countdown: `{hh}h` (`mono-sm`) with color band per §4 (`<72h` green, `72–144h` amber, `>144h` red).
- Action cluster (trailing):
  - `Aprovar` (primary `sm`, disabled when docs incomplete).
  - `Solicitar` (outline `sm`).
  - `⋯` dropdown: `Reprovar`, `Ver supplier` (→ Supplier Detail §6.3), `Reatribuir`, `Reagendar revisão`.

**Drill-in (on row click)**:
Card expands inline showing:
- Full document checklist using §3.14 Documents/Contracts table row (reused from Contract + Supplier Detail §6.3). Each row shows type, filename, expiry, source badge, status.
- Missing documents rendered as placeholder rows with `Solicitar este documento` ghost button inline.
- `Histórico de revisões` mini-timeline (§3.15) showing past reviewer actions on this supplier.
- QSA overlap banner (§3.13) if `COMP-DATA-12` flagged this supplier — gives reviewer context ("cuidado: este CNPJ compartilha sócio com um fornecedor bloqueado").
- Action buttons at card footer match the row action cluster.

**Empty state** (§3.17): headline `Nenhum fornecedor aguardando revisão`, body `Todos os fornecedores do portfólio estão homologados ou em monitoramento.`, CTA `Ver fornecedores homologados` (outline, navigates to tab 2).

### 7.2 Fornecedores homologados

**Purpose**: historical + live status view of every supplier that has been through homologação. Shows current lifecycle state and continuous monitoring signals per `ONBD-04`.

**Header**:
- Filter chips (persist in URL `?status=...&uf=...&expiring=...`):
  - Status: `Todos` · `Homologado` (default) · `Em revisão` · `Bloqueado` · `Reprovado`
  - UF: multi-select
  - Monitoramento: `Com alertas` toggle (shows only suppliers with active monitoring flags)
- Action bar:
  - `Exportar CSV` (admin only, outline).

**Body — table**:

Columns (fixed-width lanes for alignment):
- Checkbox (admin only, for batch recertify).
- Supplier: avatar + nome fantasia + `CNPJ · UF` (same identity pattern as tab 1).
- Decision badge (§3.6): `APROVADO` / `EM REVISÃO` / `REPROVADO`.
- Homologation status pill (§3.4 lifecycle pill): `Homologado` (green) · `Em revisão` (amber) · `Bloqueado` (red).
- Docs status: `{expiring_count}` when > 0 with amber dot, else `Todos vigentes` (green, small).
- Última verificação: relative time (`small` `--muted-foreground`).
- Próxima re-certificação: relative time per `ONBD-04` cadence, or `—` when not scheduled.
- Actions: `Ver` (ghost link to Supplier Detail), `Recertificar agora` (outline `sm`, admin only), `⋯` (admin: `Histórico`, `Desabilitar monitoramento`, `Bloquear manualmente`).

**Empty state** (§3.17): `Nenhum fornecedor homologado ainda` + CTA `Ver fila de revisão` (navigates to tab 1).

### 7.3 Fluxo de homologação

**Purpose**: admin defines the qualification workflow per `ONBD-03` and the monitoring rules per `ONBD-04`.

**Body — three stacked sections**:

**a. Passos do workflow** (`ONBD-03`):

Section header: `Passos da homologação` (`h3`) + subtitle `O fornecedor percorre estes passos até ser homologado. Você pode arrastar para reordenar.` (`small` `--muted-foreground`).

List of workflow step cards (§3.8). Default steps for Wonow tenants:

1. `Cadastro inicial` (system — não editável) — entry point
2. `Revisão de documentos` (configurable — docs required listed inline)
3. `Aprovação gerencial` (configurable — approver role/user)
4. `Homologado` (system — não editável) — terminal state

Per editable card:
- Card header: step order number + step label (`h3`) + `Editar` ghost button.
- Card body: configuration preview — required documents, approver, SLA.
- Card footer: drag handle for reordering + `Remover passo` destructive ghost.

Action row: `+ Adicionar passo` (outline).

**b. Documentos obrigatórios** (`ONBD-02`):

Section header: `Documentos obrigatórios` (`h3`) + subtitle `Wonow gera um checklist com estes documentos para todo fornecedor em homologação.` (`small` `--muted-foreground`).

Table of required document types:
- Tipo (enum): `CND Trabalhista` / `CND Federal` / `CRF FGTS` / `Seguro de responsabilidade` / `Licença ANVISA` / `Licença NR` / `Licença MAPA` / `Outro (customizável)`.
- Obrigatório: toggle.
- Validade exigida: number input (meses).
- Aplicável a: CNAE filter chips (multi-select) — e.g., Licença ANVISA only for CNAE de alimentos/saúde.
- Ações: edit, remove.

Action row: `+ Adicionar tipo de documento` (outline).

**c. Monitoramento contínuo** (`ONBD-04`):

Section header: `Monitoramento contínuo` (`h3`) + subtitle `Após homologar, o Wonow re-verifica o fornecedor periodicamente e alerta se algo mudar.` (`small` `--muted-foreground`).

Config rows (§3.8 cards, 2-column grid):

- `Frequência de re-verificação`: select (`Mensal` / `Trimestral` / `Semestral` / `Anual`). Default `Trimestral`.
- `Alertar sobre`: multi-checkbox (`Documentos vencendo em X dias` with days input / `Mudança de situação cadastral CNPJ` / `Novo finding de compliance` / `Mudança em QSA`). Wonow defaults all on.
- `Bloquear automaticamente se`: multi-checkbox (`CNPJ ficar inativo` / `CEIS listar o CNPJ` / `Documento obrigatório vencer sem reposição`). Wonow defaults none — bloqueio automático requer escolha consciente do admin.
- `Destinatários dos alertas`: multi-select de team members com role `reviewer` ou `admin`.

Action row: `Salvar alterações` (primary) · `Restaurar padrão Wonow` (ghost).

## 8. Interactions

### 8.1 Aprovar supplier (homologar)

Trigger: `Aprovar` button on queue row (single) or `Aprovar selecionados` (batch, tab 1).

Pre-condition: all required docs are `vigente` (complete checklist). Button disabled otherwise.

Action: `authActionClient` `approveHomologationAction({ supplier_ids })`.

Server-side:
- Transitions each supplier's homologation state `EM_REVISAO → HOMOLOGADO`.
- Records in audit log per `COMP-AUD-01`: actor, supplier_ids, timestamp, docs snapshot.
- Updates supplier lifecycle (§6.5 `SUPP-05`): `REVIEW → ACTIVE` if no pending compliance blocks.
- Schedules next re-certification per `ONBD-04` config.
- Sends email alert per `SUPP-06`.

UI: optimistic removal from queue. Toast: `{N} fornecedor(es) homologado(s).`

### 8.2 Reprovar supplier

Trigger: `Reprovar` in row dropdown or `Reprovar selecionados` (batch).

Confirm dialog (§3.16 AlertDialog):
- Title: `Reprovar {N} fornecedor(es)?`
- Body: `A homologação falha. O fornecedor será marcado como REPROVADO e bloqueado para contratações novas. A ação é registrada no audit log.`
- Input: `Motivo` (textarea, required, min 10 chars).
- Buttons: `Cancelar` / `Confirmar reprovação` (destructive).

Action: `authActionClient` `rejectHomologationAction({ supplier_ids, reason })`.

Server-side: transitions to `REPROVADO`, records `reason` in audit, updates lifecycle to `BLOCKED`, sends alert.

UI: optimistic removal. Toast: `{N} fornecedor(es) reprovado(s).`

### 8.3 Solicitar documento (modal)

Trigger: `Solicitar documento` action (batch or per-row `Solicitar` button).

Modal (§3.16):
- Title: `Solicitar documento do fornecedor` (single) or `Solicitar documentos ({N} fornecedores)` (batch).
- Subtitle: `Wonow envia um email ao fornecedor com a lista e um link de upload (Portal do fornecedor — disponível em breve).` When `ONBD-05` supplier portal is not yet live, subtitle shows alternative: `Wonow envia um email ao responsável pelo fornecedor com a lista.`
- Document type multi-select: checklist dos tipos configurados em `Fluxo` §7.3b + `Outro` com text input.
- Optional `Observação` textarea (enviada no email).
- Prazo: date picker (default = `+14 dias`).
- Footer: `Cancelar` (ghost) / `Enviar solicitação` (primary).

Action: `authActionClient` `requestDocumentAction({ supplier_ids, document_types, deadline, note })`. Queues Resend email via `@kit/mailers`, records in audit + timeline.

UI: modal closes. Toast: `Solicitação enviada para {N} fornecedor(es).` Row's trigger badge updates to `Docs recebidos (aguardando)`.

### 8.4 Reatribuir

Trigger: `Reatribuir` dropdown action.

Dropdown shows reviewers and admins (via `@kit/policies`). On selection, calls `authActionClient` `reassignHomologationAction({ supplier_ids, target_reviewer_id })`.

UI: row updates `assigned_reviewer` display. Toast: `Reatribuído para {name}.`

### 8.5 Recertificar agora (tab 2)

Trigger: `Recertificar agora` button on homologated supplier row (admin).

Confirm dialog: `Iniciar nova homologação para {supplier}?` + body `O fornecedor volta para "Em revisão" e precisa passar pelo workflow novamente. A homologação atual permanece registrada no histórico.`

Action: `authActionClient` `recertifyHomologationAction({ supplier_id })`. Transitions lifecycle `HOMOLOGADO → EM_REVISAO`, adds row back to tab 1 queue with trigger `Recertificação manual`.

### 8.6 Salvar workflow (tab 3)

Trigger: `Salvar alterações` in `Fluxo` tab.

Validation: at least one document required; at least one monitoring alert enabled; at least one reviewer destinatário.

Action: `authActionClient` `updateHomologationWorkflowAction({ steps, required_documents, monitoring_config })`.

Server-side: updates `tenant_homologation_workflow` + `tenant_homologation_monitoring` tables. Records audit event. New workflow applies to new homologações; existing in-progress homologações continue with the workflow version they started with per `ONBD-03` reproducibility.

## 9. Data contracts (TypeScript)

```ts
// packages/features/onboarding/src/types.ts (sketch)

type HomologationState = 'EM_REVISAO' | 'HOMOLOGADO' | 'BLOQUEADO' | 'REPROVADO';
type ReviewTrigger = 'primeira_revisao' | 'docs_recebidos' | 'monitoramento' | 'recertificacao_manual';
type DocStatus = 'VIGENTE' | 'VENCE_EM_30D' | 'VENCIDO' | 'FALTANDO';
type DocumentType =
  | 'cnd_trabalhista' | 'cnd_federal' | 'crf_fgts'
  | 'seguro_responsabilidade' | 'licenca_anvisa' | 'licenca_nr' | 'licenca_mapa'
  | 'outro';

interface HomologationWorkspaceViewModel {
  account_id: string;
  pending_count: number;
  pending_first_review_count: number;
  pending_docs_received_count: number;
  pending_monitoring_count: number;
  oldest_pending_hours: number;
  escalation_threshold_hours: number;           // tenant-configurable
  in_monitoring_count: number;
  homologated_count: number;
  portfolio_total: number;
}

interface HomologationQueueItem {
  supplier_id: string;
  supplier_nome_fantasia: string;
  supplier_cnpj: string;
  supplier_uf: string;
  trigger: ReviewTrigger;
  trigger_reason: string | null;                 // e.g., 'CND Trabalhista venceu' for monitoramento
  docs: Array<{ type: DocumentType; filename: string | null; status: DocStatus; expires_at: string | null }>;
  docs_completed: number;
  docs_total: number;
  pending_since: string;
  hours_pending: number;
  escalation_at: string;
  assigned_reviewer: string | null;
  has_qsa_overlap: boolean;                      // drives §3.13 banner in drill-in
}

interface HomologatedSupplier {
  supplier_id: string;
  supplier_nome_fantasia: string;
  supplier_cnpj: string;
  supplier_uf: string;
  decision: 'APPROVED' | 'REJECTED' | 'REVIEW_REQUIRED';
  homologation_state: HomologationState;
  docs_expiring_count: number;
  last_verified_at: string;
  next_recertification_at: string | null;
  monitoring_flags_count: number;
}

interface HomologationWorkflow {
  account_id: string;
  steps: Array<{ id: string; order: number; label: string; system: boolean; approver_role: string | null; sla_hours: number | null }>;
  required_documents: Array<{ type: DocumentType; required: boolean; validity_months: number | null; cnae_filter: string[] | null }>;
  monitoring: {
    recheck_frequency: 'monthly' | 'quarterly' | 'semiannual' | 'annual';
    alert_on_expiring_days: number;
    alert_on_cnpj_status_change: boolean;
    alert_on_new_finding: boolean;
    alert_on_qsa_change: boolean;
    auto_block_on_inactive_cnpj: boolean;
    auto_block_on_ceis: boolean;
    auto_block_on_expired_required_doc: boolean;
    alert_recipients: string[];                  // user ids
  };
  updated_at: string;
  updated_by: string;
  version: string;                                // audit reproducibility per ONBD-03
}
```

## 10. Component reuse map

| Component | Source | Used in |
|---|---|---|
| Homologation queue row (new) | new — `packages/features/onboarding/src/components/homologation-queue-row.tsx` | Tab 1 queue |
| Documents/Contracts table row (§3.14) | `packages/features/suppliers/src/components/expiring-files-table.tsx` (shared with Supplier Detail + Contracts) | Tab 1 drill-in checklist |
| Decision badge (§3.6) | `packages/features/suppliers/src/components/decision-badge.tsx` | Tab 2 supplier rows |
| Severity + Lifecycle pills (§3.4) | design system | Trigger badge tab 1, status pills tab 2 |
| Source badge (§3.5) | `packages/features/suppliers/src/components/source-badge.tsx` | Drill-in checklist rows |
| Section card (§3.8) | `packages/ui/src/wonow/section-card.tsx` | Tab 3 workflow step cards + monitoring cards |
| Buttons (§3.3) | `@kit/ui/button` | All actions |
| Modal (§3.16) | `@kit/ui/dialog` | Solicitar documento modal, Editar step drawer |
| AlertDialog (§3.16) | `@kit/ui/alert-dialog` | Reprovar confirm, Recertificar confirm |
| Timeline event row (§3.15) | `packages/features/suppliers/src/components/timeline-event.tsx` | Drill-in review history |
| QSA overlap banner (§3.13) | `packages/features/suppliers/src/components/qsa-banner.tsx` | Drill-in when `COMP-DATA-12` flagged |
| Tabs (§3.9) | `@kit/ui/tabs` | 3-tab strip with count badges |
| Search (§3.7) | design system | Filter chips |
| Empty state (§3.17) | design system pattern | All tabs |
| Skeleton (§3.18) | design system pattern | Page loading |
| Account card + sidebar (§3.1–3.2) | `packages/ui/src/wonow/account-card.tsx` | Sidebar (unified per LD9) |

**New component**: `homologation-queue-row.tsx` — lives in `packages/features/onboarding/` (domain-specific), not in shared UI. Mirrors §3.19 Queue review row structure but with document progress instead of compliance rule trigger.

## 11. Loading and empty states

- **Page loading**: Server Component renders skeleton for signal strip + tab strip + first tab (Para revisar). No client waterfall.
- **Tab 1 empty state**: `Nenhum fornecedor aguardando revisão` + supporting copy + CTA to tab 2.
- **Tab 2 empty state**: `Nenhum fornecedor homologado ainda` + CTA to tab 1.
- **Tab 3**: not applicable — workflow is seeded on tenant creation with Wonow defaults.
- **Drill-in loading**: Skeleton rows in document checklist while fetching per-supplier docs.
- **DATA_UNAVAILABLE on monitoring flag**: `Esta verificação não rodou. Não interprete como aprovação.` (same canonical wording as LD5).

## 12. Error handling

- **Route 404**: user navigates to hidden tab (role-gated) → `notFound()`.
- **Route 403**: handled by RLS; surfaces as 404 (anti-enumeration).
- **Approve action fails partial batch**: per-supplier status updated independently. Success items removed from queue; failed items remain with error toast `{N} de {M} homologações processadas. {M-N} falharam — tente novamente.`
- **Reprovar without motive**: submit button disabled until textarea ≥10 chars.
- **Request document — supplier has no contact email on file**: modal blocks submit with inline error `Este fornecedor não tem email de contato. Adicione via Editar metadados em Supplier Detail antes de solicitar.`
- **Save workflow with zero required documents**: inline error `Defina pelo menos um documento obrigatório antes de salvar.`
- **HITL state machine race condition** (two reviewers approve the same supplier): server enforces idempotency via `supplier_id` + `homologation_state_version`. Second reviewer gets toast `Esta homologação já foi processada por {other_reviewer}.`

## 13. Accessibility and i18n

- All copy via `Trans`; PT-BR primary, EN fallback future per LD6.
- All interactive controls focus-ringed (`--ring` 2px outline, offset 2px).
- `aria-live="polite"` announces toast results.
- Tab strip uses `role="tablist"` (Base UI Tabs primitive).
- Queue row checkboxes have `aria-label` with supplier name and trigger.
- SLA countdown color is enhancement — numeric value is the primary signal.
- Docs progress uses icon + text (not color alone).
- Trigger badge text states the reason (e.g., `Monitoramento · CND Trabalhista venceu`), not just color.
- LGPD per `PLAT-06`: CPFs in drill-in masked; raw document payloads admin-gated; audit preserves full context server-side.
- Code-like literals stay EN: `primeira_revisao`, `EM_REVISAO`, `tenant_homologation_workflow`.

## 14. Telemetry (`PLAT-07`)

PostHog events:

- `homologacao.workspace.viewed` — `{ tab, role }`
- `homologacao.workspace.tab_changed` — `{ from_tab, to_tab }`
- `homologacao.fila.approved` — `{ supplier_id, batch_size, hours_pending, docs_complete }`
- `homologacao.fila.rejected` — `{ supplier_id, batch_size, hours_pending, reason_length }`
- `homologacao.fila.document_requested` — `{ supplier_id, document_types[], deadline_days }`
- `homologacao.fila.reassigned` — `{ supplier_id, target_reviewer_id }`
- `homologacao.fila.drill_in` — `{ supplier_id, trigger, docs_completed, docs_total }`
- `homologacao.fila.filter_used` — `{ filters[] }`
- `homologacao.homologados.filter_used` — `{ status, uf_count, expiring_only }`
- `homologacao.homologados.recertified` — `{ supplier_id }`
- `homologacao.homologados.exported` — `{ row_count }`
- `homologacao.fluxo.workflow_saved` — `{ steps_count, required_docs_count, monitoring_rules_count }`
- `homologacao.fluxo.step_added` — `{ step_label }`
- `homologacao.fluxo.monitoring_config_changed` — `{ recheck_frequency, auto_block_rules_count }`

Vercel Observability runtime logs include `account_id`, `supplier_id`, `actor`, `action`, `homologation_state_version` per `PLAT-07`.

## 15. Open implementation notes (not blocking spec sign-off)

- `homologation-queue-row.tsx` is new — build it in `packages/features/onboarding/` with the same structural backbone as §3.19 Queue review row but with document progress cluster instead of compliance rule trigger.
- The bidirectional nav between this workspace and Supplier Detail §6.3 requires adding a `Abrir na fila de homologação →` link in §6.3 header when supplier is `EM_REVISAO`. Update the Supplier Detail spec during implementation.
- `tenant_homologation_workflow` and `tenant_homologation_monitoring` tables may not exist yet — part of the `ONBD-03` / `ONBD-04` phases. Spec assumes they exist at implementation time.
- Supplier portal (`ONBD-05`) is later; the `Solicitar documento` email flow meanwhile uses a plain email to supplier's contact without a portal link. When `ONBD-05` ships, swap the email template.
- HITL state machine resumption (after a reviewer abandons mid-review and another reviewer picks up) follows `docs/engineering/architecture-patterns.md#hitl-state-machine` — no special UI contract needed, but the API must return current reviewer on fetch so UI can warn.
- Workflow step reordering uses drag-and-drop on the step cards in tab 3. Consider `dnd-kit` during implementation — not specified here.
- CSV export on tab 2 writes streaming response from Server Action; columns must mask CPFs in any QSA-related columns per `PLAT-06`.

## 16. Paper shotgun (output of this session)

Will be created under `G-0 Wonow Screens` as `Homologação · Zip Style` — single artboard at 1440 wide. All 3 tabs rendered stacked vertically so the design is reviewable in one scroll.

Structure of the artboard:
1. Sidebar (unified) + Topbar + breadcrumb.
2. Signal strip with SLA urgency + volume + homologated count.
3. Tab strip (tab 1 active).
4. Tab 1 content (KPIs, filter chips, action bar, queue rows with one expanded drill-in).
5. Tab strip (tab 2 active).
6. Tab 2 content (filter chips, table of homologated suppliers).
7. Tab strip (tab 3 active).
8. Tab 3 content (workflow steps + required docs + monitoring config).

## 17. Mock data (used by Paper shotgun)

```ts
const MOCK_WORKSPACE: HomologationWorkspaceViewModel = {
  account_id: 'acc_schulz',
  pending_count: 8,
  pending_first_review_count: 3,
  pending_docs_received_count: 3,
  pending_monitoring_count: 2,
  oldest_pending_hours: 112,
  escalation_threshold_hours: 168,
  in_monitoring_count: 24,
  homologated_count: 18,
  portfolio_total: 142,
};

const MOCK_QUEUE: HomologationQueueItem[] = [
  {
    supplier_id: 'supp_01HABC', supplier_nome_fantasia: 'Itajaí Fundição', supplier_cnpj: '00.000.000/0001-11', supplier_uf: 'SC',
    trigger: 'primeira_revisao', trigger_reason: null,
    docs: [
      { type: 'cnd_trabalhista', filename: 'CND-Trab-2026.pdf', status: 'VIGENTE', expires_at: '2026-09-10' },
      { type: 'cnd_federal', filename: 'CND-Federal-2026.pdf', status: 'VIGENTE', expires_at: '2026-08-15' },
      { type: 'crf_fgts', filename: null, status: 'FALTANDO', expires_at: null },
      { type: 'seguro_responsabilidade', filename: null, status: 'FALTANDO', expires_at: null },
      { type: 'licenca_nr', filename: null, status: 'FALTANDO', expires_at: null },
    ],
    docs_completed: 2, docs_total: 5,
    pending_since: '2026-04-10T10:00:00-03:00', hours_pending: 112, escalation_at: '2026-04-17T10:00:00-03:00',
    assigned_reviewer: 'user:rhauane@wonow.company', has_qsa_overlap: true,
  },
  {
    supplier_id: 'supp_02ABC', supplier_nome_fantasia: 'Ferragens Blumenau', supplier_cnpj: '12.345.678/0001-90', supplier_uf: 'SC',
    trigger: 'docs_recebidos', trigger_reason: null,
    docs: [
      { type: 'cnd_trabalhista', filename: 'CND-Trab-2026.pdf', status: 'VIGENTE', expires_at: '2026-12-20' },
      { type: 'cnd_federal', filename: 'CND-Federal-2026.pdf', status: 'VIGENTE', expires_at: '2026-11-30' },
      { type: 'crf_fgts', filename: 'CRF-2026.pdf', status: 'VIGENTE', expires_at: '2026-10-15' },
      { type: 'seguro_responsabilidade', filename: 'Seguro-2025-26.pdf', status: 'VENCE_EM_30D', expires_at: '2026-05-10' },
    ],
    docs_completed: 4, docs_total: 4,
    pending_since: '2026-04-14T09:00:00-03:00', hours_pending: 26, escalation_at: '2026-04-21T09:00:00-03:00',
    assigned_reviewer: 'user:rhauane@wonow.company', has_qsa_overlap: false,
  },
  {
    supplier_id: 'supp_03DEF', supplier_nome_fantasia: 'Plásticos Jaraguá', supplier_cnpj: '98.765.432/0001-10', supplier_uf: 'SC',
    trigger: 'monitoramento', trigger_reason: 'CND Trabalhista venceu',
    docs: [
      { type: 'cnd_trabalhista', filename: 'CND-Trab-2025.pdf', status: 'VENCIDO', expires_at: '2026-04-01' },
      { type: 'cnd_federal', filename: 'CND-Federal-2026.pdf', status: 'VIGENTE', expires_at: '2026-07-15' },
      { type: 'crf_fgts', filename: 'CRF-2025.pdf', status: 'VENCE_EM_30D', expires_at: '2026-05-12' },
    ],
    docs_completed: 1, docs_total: 3,
    pending_since: '2026-04-01T00:00:00-03:00', hours_pending: 356, escalation_at: '2026-04-08T00:00:00-03:00',
    assigned_reviewer: null, has_qsa_overlap: false,
  },
];

const MOCK_HOMOLOGATED: HomologatedSupplier[] = [
  { supplier_id: 'supp_10XYZ', supplier_nome_fantasia: 'MVI Metais', supplier_cnpj: '84.683.408/0001-03', supplier_uf: 'SC', decision: 'APPROVED', homologation_state: 'HOMOLOGADO', docs_expiring_count: 1, last_verified_at: '2026-03-20T08:00:00-03:00', next_recertification_at: '2026-06-20T08:00:00-03:00', monitoring_flags_count: 1 },
  { supplier_id: 'supp_11QWE', supplier_nome_fantasia: 'Usinagem Sul', supplier_cnpj: '55.123.456/0001-22', supplier_uf: 'PR', decision: 'APPROVED', homologation_state: 'HOMOLOGADO', docs_expiring_count: 0, last_verified_at: '2026-04-01T10:00:00-03:00', next_recertification_at: '2026-07-01T10:00:00-03:00', monitoring_flags_count: 0 },
  { supplier_id: 'supp_12RTY', supplier_nome_fantasia: 'Aços Paraná', supplier_cnpj: '44.987.654/0001-33', supplier_uf: 'PR', decision: 'APPROVED', homologation_state: 'HOMOLOGADO', docs_expiring_count: 0, last_verified_at: '2026-03-15T14:30:00-03:00', next_recertification_at: '2026-06-15T14:30:00-03:00', monitoring_flags_count: 0 },
  { supplier_id: 'supp_13UIO', supplier_nome_fantasia: 'Fundição Oeste', supplier_cnpj: '33.111.222/0001-44', supplier_uf: 'SC', decision: 'REJECTED', homologation_state: 'BLOQUEADO', docs_expiring_count: 0, last_verified_at: '2026-02-28T11:00:00-03:00', next_recertification_at: null, monitoring_flags_count: 0 },
];
```

## 18. Verification before sign-off

- [ ] Signal strip shows SLA urgency as primary signal with color band per §6.1.
- [ ] Tab 1 KPI row shows 3 counters (primeira revisão, docs recebidos, monitoramento).
- [ ] Queue row uses new `homologation-queue-row.tsx` with supplier identity + trigger badge + docs progress + SLA + actions.
- [ ] Trigger badge wording is human language: `Primeira revisão` / `Docs recebidos` / `Monitoramento · {reason}` (not enum values).
- [ ] Docs progress shows `{completed}/{total}` with inline status iconography.
- [ ] Drill-in expands inline with checklist + review history timeline + QSA banner when applicable.
- [ ] Tab 2 shows decision badge + homologation status pill + monitoring flags count per row.
- [ ] Tab 3 renders 3 sections: workflow steps + required docs + monitoring config.
- [ ] Approve button disabled when docs incomplete.
- [ ] Reprovar requires ≥10 char `Motivo`.
- [ ] Solicitar documento modal has document type multi-select + deadline + optional note.
- [ ] Viewer role cannot access tab 1 or tab 3; sees tab 2 read-only.
- [ ] Reviewer cannot access tab 3; sees tab 2 read-only.
- [ ] Bidirectional nav: `Ver supplier` navigates to Supplier Detail §6.3.
- [ ] HITL of MOD 3 (this workspace) is distinct from HITL of MOD 1 (Compliance Workspace) per LD7.
- [ ] All copy is `Trans`-wrapped, PT-BR primary, human language.
- [ ] No hardcoded hex outside design system §1 token catalog.
- [ ] Telemetry events follow `PLAT-07` schema.
- [ ] Sidebar structure consistent with Supplier Detail + Compliance Workspace + Contracts (unified per LD9).

---

*Spec written 2026-04-15. Variant = Zip only (per user instruction). Per-supplier document surface lives in Supplier Detail §6.3 with bidirectional nav. Per-HITL-queue distinction (LD7) explicit throughout. Ready for user review, then Paper shotgun under G-0.*
