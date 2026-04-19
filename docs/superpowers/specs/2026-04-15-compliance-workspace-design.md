---
title: Compliance Workspace — Design Spec
date: 2026-04-15
phase: Pass 2 — surface 2 of 5 (queue: Supplier Detail → Compliance Workspace → Contract → Homologation/Docs)
module: MOD 1 Compliance Intelligence (Layer 1 current priority)
status: brainstorming → spec-review
related:
  - .planning/REQUIREMENTS.md
  - docs/superpowers/specs/2026-04-15-supplier-detail-design.md (surface 1, upstream — per-supplier findings live there)
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md (token + component source of truth)
  - docs/superpowers/specs/2026-04-14-risk-report-design.md (downstream — Risk Report PDF)
  - docs/superpowers/specs/2026-04-14-workspace-dashboard-design.md (entry point — dashboard links to this workspace)
  - apps/web/AGENTS.md
  - docs/engineering/architecture-patterns.md
  - .planning/research/BENCHMARK_PARITY.md
benchmarks_canonical:
  - LNK-COMP-01 (Linkana compliance monitoring) — finding density and PT-BR compliance presentation
  - ZIP-RISK-01 (Zip vendor due diligence) — approval-chain configuration UX reference for Regras tab
  - PIV-RISK-01 (Pivot vendor risk assessment) — split-pane reviewer queue pattern for Fila tab
paper_frames_baseline:
  - 1S-0 (Linkana Screens) — finding density reference
  - 1T-0 (Pivot Screens) — split-pane reviewer queue reference
  - 1U-0 (Zip Screens) — dashboard card grid reference
  - 18UK-0 (Supplier Detail · Shotgun) — shotgun structure reference
paper_frames_output:
  - G-0/Compliance Workspace · Shotgun → Variant A · Zip Style + Variant B · Pivot Style
design_system:
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md (companion spec — token catalog + component library)
---

# Compliance Workspace — Design Spec

## 0. Goal

Provide compliance admins and reviewers a single workspace to **operate the compliance engine**: review HITL decisions, manage rules, tune tenant thresholds, trace audit history, and configure data providers. This is the operational cockpit for MOD 1 — it answers "what needs my attention right now?" and "how is the engine configured?"

Per-supplier compliance findings detail lives in Supplier Detail (Surface #1, `18UK-0`). This workspace manages the engine and the review queue, not individual supplier records.

## 1. Scope and Anti-scope

### In scope (this surface)

- HITL review queue: pending compliance decisions where `confidence < 0.7` OR `severity === REJECT` per `COMP-WF-06`.
- Batch approve/reject/reassign pending decisions.
- Rules engine configuration: view R001–R004 (REJECT) + F001–F007 (FLAG) per `COMP-RULE-02`/`COMP-RULE-03`, toggle active/inactive, view version history.
- Tenant overrides: per-rule threshold tuning via `tenant_rule_configs` per `COMP-RULE-04`.
- Audit log: INSERT-only timeline of all compliance decisions, rule changes, overrides, and reviews per `COMP-AUD-01`/`COMP-AUD-02`.
- Workspace configuration: data provider toggles, health status, SLA thresholds, alert channels.
- Batch scan trigger from Config tab per `COMP-WF-05`.

### Out of scope (lives elsewhere)

- Per-supplier compliance findings detail → **Supplier Detail** (Surface #1, `18UK-0`)
- Risk Report PDF generation → **Risk Report** (`COMP-RPT-01`, existing Pass 1 spec `docs/superpowers/specs/2026-04-14-risk-report-design.md`)
- Document review for homologação → **Homologation Workspace** (Surface #4, not yet started) — per LD8, HITL of MOD 1 (compliance decisions) ≠ HITL of MOD 3 (document review)
- Batch scan trigger via CSV upload → **Supplier List** (existing Pass 1 spec)
- Supplier CRUD, lifecycle transitions → **Supplier Detail** / **Supplier List**

## 2. Routing

```
/home/[account]/compliance          → redirects to /compliance/fila (default tab)
/home/[account]/compliance/fila     → Para revisar
/home/[account]/compliance/regras   → Regras e limites
/home/[account]/compliance/historico → Histórico
```

- Server Component (Server Component Read pattern). RLS-first via `getSupabaseServerClient()`.
- `account` = team account slug.
- Role gating via `@kit/policies`: hidden, not disabled.
  - **Admin**: all 3 tabs visible, full access.
  - **Reviewer**: `fila` (full) + `historico` (read-only). `regras` hidden.
  - **Viewer**: workspace route hidden entirely. Compliance findings per-supplier are accessible in Supplier Detail.
- Navigating to a hidden tab returns `notFound()`.
- Provider health monitoring is a platform concern, not exposed as a compliance tab. Provider status dots remain as subtle indicators in the workspace header.

## 3. Two variants (shotgun)

Both variants render the same 3 tabs with the same data. They diverge in archetype per design system §4. Design decision: the workspace exposes compliance outcomes and business-level configuration, not infrastructure plumbing. Rule IDs (R001, F001) are internal — the UI shows human-readable rule names only.

| Eixo | Variant A · Zip Style | Variant B · Pivot Style |
|---|---|---|
| **Archetype** | KPI strip + card grid per tab (dashboard pattern) | Dense table + split-pane drill-in per tab (queue pattern) |
| **Default landing** | `Para revisar` | `Para revisar` |
| **Header signal primário** | Volume: `N pendentes · M rejeitados esta semana` (big numbers) | SLA: `Pendente há Xh (escala em Yh)` (urgency) |
| **Header signal secundário** | Health: `11 regras ativas · atualizado {relativeTime}` | Volume: badge `N` on Para revisar tab |
| **Header signal terciário** | Provider status dots (subtle, 6px) | Provider status dots (subtle, idem) |
| **Para revisar layout** | Card deck (1 card per supplier §3.19 inside §3.8), expandible inline | Table rows (§3.19 flat) + right-pane decision detail |
| **Para revisar actions** | `Aprovar/Reprovar/Reatribuir` in card footer | `Aprovar/Reprovar/Reatribuir` in right-pane action bar |
| **Regras e limites layout** | Card grid 2×N (REJECT + FLAG sections), toggle + threshold inline | Left-rail rule list + right-pane viewer with threshold editor |
| **Histórico layout** | Timeline cards (Destaques pinned + scrollable) | Dense table + filter chips, drill-in row → right-pane payload |
| **Tab-contextual actions** | Horizontal action bar below header, changes per active tab | Horizontal action bar below tab strip, changes per active tab |
| **Edit affordance** | Inline in cards (pencil icon, §4.5 pattern) | Right-pane editor (§4.5 pattern) |
| **Risk viz in Para revisar detail** | Risk donut (§3.11) in expanded card | Risk bar (§3.11) in right-pane |

**Visual baseline:** both variants render against the Vercel/shadcn token set in `docs/superpowers/specs/2026-04-15-wonow-design-system.md` — `bg #fcfcfc`, `card #ffffff`, `border #e4e4e4`, `primary #000000`, `destructive #e54b4f`, `chart-1 #ffae04` (warn), `chart-2 #2d62ef` (info), with Wonow severity extensions. No bespoke palette outside the catalog.

## 4. Tab catalog (shared IA)

| # | Tab | Sub-blocks | Source requirements | Role access |
|---|---|---|---|---|
| 1 | Para revisar | KPIs, queue list, decision drill-in | `COMP-WF-06`, `COMP-RULE-05`, `COMP-DATA-12` | Admin (full), Reviewer (full) |
| 2 | Regras e limites | Rule list with human-readable names (no rule IDs in UI), threshold adjustments inline, toggle active/inactive, version history | `COMP-RULE-01`–`COMP-RULE-06`, `COMP-RULE-04` | Admin only |
| 3 | Histórico | Filters, timeline, event drill-in | `COMP-AUD-01`, `COMP-AUD-02` | Admin (full), Reviewer (read-only) |

Provider configuration and health monitoring are platform-level concerns handled outside this workspace. SLA thresholds (review timeout, escalation) are set during tenant onboarding and adjustable in account-level settings, not in the compliance workspace.

## 5. Workspace header spec

The header sits between Topbar (§2.3) and the tab strip (§3.9). It provides at-a-glance workspace health.

### 5.1 Variant A · Zip — signal strip

Horizontal strip, full width, padding `16px 24px`, bg `var(--background)`, border-bottom `1px solid var(--border)`.

Left cluster:
- `N pendentes` — `h1` weight 600, color `var(--foreground)`. Number `N` in `display` weight 600.
- `M rejeitados esta semana` — `body` `var(--muted-foreground)`.

Center cluster:
- `11 regras ativas` — `small` `var(--muted-foreground)`.
- `v.{hash}` — `mono-xs` `var(--chart-3)`.
- `deploy {relativeTime}` — `xs` `var(--muted-foreground)`.

Right cluster:
- Provider status: row of 6px dots per source (BigDataCorp, CEIS, CNEP, Receita, TST, OFAC, SERPRO), color = `--success` (ok), `--chart-1` (degraded), `--destructive` (offline). Tooltip on hover shows provider name + status + last check.

### 5.2 Variant B · Pivot — urgency strip

Same position and padding as Zip.

Left cluster:
- `Revisão mais antiga: {hh}h` — `h2` weight 600. Color = `--success` when <24h, `--chart-1` when 24–40h, `--destructive` when >40h.
- `Escala automática em {remaining}h` — `xs` `var(--muted-foreground)` (shows hours until 48h escalation per `COMP-WF-06`).

Right cluster:
- Provider status dots (idem Zip).
- Fila tab badge: `N` count in the tab strip itself (§3.9 count badge pattern), not duplicated in the header.

## 6. Tab spec (detailed)

### 6.1 Fila de revisão

**Purpose**: work the HITL queue. Every compliance decision where `confidence < 0.7` OR `severity === REJECT` lands here per `COMP-WF-06`.

**Header (above list)**:
- KPI row: `N pendentes` · `M atrasados (>24h)` · `SLA mais antigo · {hh}h`. Each KPI uses `h3` for the number + `xs` `--muted-foreground` for the label.
- Action bar (tab-contextual):
  - `Aprovar selecionados` — primary, enabled when ≥1 row selected.
  - `Reprovar selecionados` — destructive, enabled when ≥1 row selected. Opens confirm dialog (§7.2).
  - `Reatribuir` — outline, enabled when ≥1 row selected. Opens reassign dropdown.
- "Select all" checkbox in header aligns with row checkboxes.

**Body — queue list**:
- Each row = §3.19 Queue review row.
- Default sort: `hours_pending` descending (oldest first = most urgent).
- Secondary sort: REJECT items above confidence-based items.
- Filter chips (persist in URL `?severity=...&reviewer=...`): `REJECT` · `Confiança baixa` · `Meus` · `Não atribuídos`.

**Drill-in (on row click)**:
- **Zip**: card expands inline showing: decision badge (§3.6 `md`), risk donut (§3.11), findings summary (severity chip counts), QSA overlap banner if `COMP-DATA-12` triggered, `Ver supplier →` link (navigates to Supplier Detail).
- **Pivot**: right-pane shows the same content in a vertical layout with risk bar (§3.11) instead of donut. `Ver supplier →` link at top.

**Empty state** (§3.17): `Nenhuma decisão pendente de revisão` + supporting copy `Todas as verificações de compliance foram processadas automaticamente.`

### 6.2 Regras

**Purpose**: view and manage the rules engine. R001–R004 (REJECT, short-circuit) + F001–F007 (FLAG, accumulate) per `COMP-RULE-01`–`COMP-RULE-03`.

**Header**:
- Engine summary: `4 REJECT ativas · 7 FLAG ativas · rule_version v.{hash} · deploy {relativeTime}` — `small` `--muted-foreground`, with severity chips for the counts.
- No top-level action bar. Per-rule actions are inline.

**Body — rule list**:
- Two severity sections (§3.12 pattern): `REJECT` (expanded) and `FLAG` (expanded).
- **Zip**: each rule = §3.8 Card inside a 2-column grid. Card header: severity dot (red for REJECT, amber for FLAG) + `rule_id` (`mono-sm`) + rule label (`h3`). Card body: description (`small` `--muted-foreground`), current threshold if FLAG (`mono-sm`), toggle active/inactive (§3.3 icon button). Card footer: `v.{hash} · {relativeTime}` (`mono-xs` `--chart-3`) + `Ver histórico →` (`small` `--chart-2`).
- **Pivot**: left-rail = compact list of all 11 rules (severity dot + `rule_id` + label, active item highlighted). Right-pane = selected rule detail: description, threshold, toggle, version history timeline (§3.15), test examples (positive/negative evidence).

**Per-rule actions** (admin-only):
- Toggle active/inactive: immediate, records in audit log.
- View version history: shows timeline of `rule_version` changes with diff.

**Rule IDs (canonical, from `COMP-RULE-02`/`COMP-RULE-03`)**:
- REJECT: `R001` CNPJ inativo, `R002` CEIS sancionado, `R003` Situação cadastral irregular, `R004` OFAC/SDN match.
- FLAG: `F001` CNEP listado, `F002` CND vencida, `F003` Débitos trabalhistas > threshold, `F004` Processos judiciais > threshold, `F005` QSA com PEP, `F006` Empresa < 12 meses, `F007` Capital social incompatível.

### 6.3 Tenant overrides

**Purpose**: per-tenant threshold tuning. Each FLAG rule has a configurable threshold via `tenant_rule_configs` per `COMP-RULE-04`. REJECT rules are binary (no threshold) but can be deactivated.

**Header**:
- `{N} overrides ativos · última mudança {relativeTime} por {actor}` — `small` `--muted-foreground`.

**Body — override matrix**:
- **Zip**: one §3.8 Card per overridden rule. Card header: rule severity dot + `rule_id` + label. Card body: slider (range input) with current value, default value shown as reference mark, `Badge: "Customizado"` when value ≠ default. Card footer: `Motivo: {reason}` (`xs` `--muted-foreground`) + `Reset to default` ghost button.
- **Pivot**: table with columns: `Regra` (rule_id + label), `Default`, `Atual` (editable input), `Customizado` (badge), `Motivo`, `Ações` (edit pencil → right-pane, reset ghost). Click row → right-pane shows full edit form with reason textarea.

**Actions** (admin-only):
- `Editar threshold`: inline (Zip) or right-pane form (Pivot). `Motivo` textarea is required. Saves via `authActionClient` `updateTenantRuleOverrideAction`.
- `Reset to default`: confirm dialog (§3.16 AlertDialog) with required `Motivo`. Records in audit.

**Empty state** (§3.17): `Nenhum override configurado` + supporting copy `Todas as regras usam os thresholds padrão do Wonow.`

### 6.4 Audit log

**Purpose**: immutable compliance audit trail per `COMP-AUD-01`/`COMP-AUD-02`. INSERT-only, 7-year retention.

**Header**:
- Filter row: `Tipo` (multi-select chips: `Decisões` · `Regras` · `Overrides` · `Reviews` · `Batch scans` · `Escalações` · `Erros de provider`) + `Regra` (dropdown R001–F007) + `Actor` (dropdown) + `Período` (date range picker).
- Filters persist in URL `?type=...&rule=...&actor=...&from=...&to=...`.
- Action: `Exportar audit` (outline button, admin-only) — generates CSV of filtered events.

**Body — event timeline**:
- **Zip**: timeline cards. Destaques pinned section (last 5 significant events: decision changes, escalations, rule deployments) + full scrollable log below.
- **Pivot**: dense table with columns: `Timestamp` (`mono-xs`), `Tipo` (chip), `Regra` (if applicable), `Supplier` (if applicable, link to Supplier Detail), `Actor`, `Resumo`. Click row → right-pane shows full payload (admin-only raw JSON behind `Ver evento bruto` toggle, LGPD-gated per `PLAT-06`).

Each event row uses §3.15 Timeline event row pattern. Marker dot color: red = decision/critical, amber = rule change/escalation, neutral = informational.

**Reviewer access**: read-only. No export. No raw payload access.

### 6.5 Configuração

**Purpose**: manage data providers, SLA thresholds, and alert channels.

**Body — three sections**:

**a. Data providers**:
- Row per provider: `BigDataCorp` · `CEIS/CNEP` · `Receita Federal` · `TST` · `OFAC` · `SERPRO`.
- Per row: provider name (`body`), status dot (6px, `--success`/`--chart-1`/`--destructive`), status label (`xs`), last check (`mono-xs` `--muted-foreground`), error rate 24h (`mono-xs`), cost per query (`mono-xs`, `R$ {amount}` for BigDataCorp, `Grátis` for others), toggle active/inactive.
- SERPRO row: hidden unless tenant has `serpro_enabled` flag (regulated clients only).

**b. SLA configuration**:
- `Prazo de revisão` — input, default `24h`.
- `Escalação automática` — input, default `48h` per `COMP-WF-06`. Label: `Após {N}h sem revisão, o sistema escala para o próximo reviewer.`
- Changes recorded in audit.

**c. Alert channels**:
- Checkboxes: `Email` (always enabled), `PostHog` (optional).
- `Retenção de audit` — read-only field: `7 anos` per `COMP-AUD-01`. Label: `Obrigatório por política de compliance.`

**Action** (admin-only): `Rodar batch scan agora` (primary button) — opens modal (§7.3).

## 7. Interactions

### 7.1 Aprovar decisão (from Fila)

Trigger: `Aprovar` button on queue review row (single) or `Aprovar selecionados` (batch).

Action: `authActionClient` `approveComplianceDecisionAction({ decision_ids })`.

Server-side:
- Transitions each decision to `APPROVED`.
- Records in audit log: actor, decision_ids, timestamp, rule_version per `COMP-AUD-02`.
- Updates supplier lifecycle if applicable (e.g., `REVIEW` → `ACTIVE` per `SUPP-05`).
- Sends email alert per `SUPP-06` if status changed.

UI: optimistic removal from queue. Toast: `{N} decisão(ões) aprovada(s).`

### 7.2 Reprovar decisão (confirm dialog)

Trigger: `Reprovar` button (single) or `Reprovar selecionados` (batch).

Confirm dialog (§3.16 AlertDialog):
- Title: `Reprovar {N} decisão(ões)?`
- Body: `Esta ação é registrada no audit log e dispara alerta.`
- Input: `Motivo` (textarea, required).
- Buttons: `Cancelar` (ghost) / `Confirmar reprovação` (destructive).

Action: `authActionClient` `rejectComplianceDecisionAction({ decision_ids, reason })`.

Server-side: transitions to `REJECTED`, records `reason` in audit, updates lifecycle to `BLOCKED` per `SUPP-05`, sends alert.

UI: optimistic removal from queue. Toast: `{N} decisão(ões) reprovada(s).`

### 7.3 Rodar batch scan (modal)

Trigger: `Rodar batch scan agora` button in Config tab.

Modal (§3.16):
- Title: `Rodar verificação de compliance em lote`
- Subtitle: `Selecione as fontes a consultar e o escopo`
- Scope selector: `Todos os fornecedores ativos` / `Apenas pendentes` / `Apenas com findings vencidos` (radio).
- Source checkbox list (default all checked): `BigDataCorp` (R$0,02-0,07/consulta) · `CEIS/CNEP` (grátis) · `Receita Federal` (grátis) · `TST` (grátis) · `OFAC` (grátis) · `SERPRO` (when enabled).
- Cost preview: `Custo estimado · R$ {amount} · {N} fornecedores × {M} fontes pagas`.
- Buttons: `Cancelar` (ghost) / `Iniciar batch scan` (primary).

Action: `authActionClient` `triggerBatchScanAction({ scope, sources })`. Enqueues `COMP-WF-01` units. Toast: `Batch scan enfileirado para {N} fornecedores.`

Progress visibility per `COMP-WF-04`: the Fila tab gradually populates as decisions flow in. No blocking progress bar — the workspace is async.

### 7.4 Reatribuir decisão

Trigger: `Reatribuir` in row dropdown or `Reatribuir` batch button.

Dropdown: list of available reviewers (team members with `reviewer` or `admin` role, fetched from `@kit/policies`).

Action: `authActionClient` `reassignDecisionAction({ decision_ids, target_reviewer_id })`.

UI: row updates `assigned_reviewer` display. Toast: `{N} decisão(ões) reatribuída(s) para {reviewer_name}.`

### 7.5 Toggle rule active/inactive (Regras tab)

Trigger: toggle button on rule card/row.

Action: `authActionClient` `toggleRuleAction({ rule_id, is_active })`. Records in audit with actor.

UI: optimistic toggle. Severity chip updates: active rules show their severity color; inactive rules show `--muted` bg.

Toast: `Regra {rule_id} {ativada|desativada}.`

### 7.6 Edit tenant override (Overrides tab)

Trigger: inline edit (Zip) or pencil icon → right-pane form (Pivot).

Form: threshold input (number), `Motivo` textarea (required).

Action: `authActionClient` `updateTenantRuleOverrideAction({ rule_id, field, value, reason })`.

UI: optimistic update. `Customizado` badge appears/updates.

### 7.7 Reset override to default

Trigger: `Reset to default` ghost button.

Confirm dialog (§3.16 AlertDialog):
- Title: `Resetar {rule_id} para o valor padrão?`
- Input: `Motivo` (required).
- Buttons: `Cancelar` / `Confirmar reset` (primary).

Action: `authActionClient` `resetTenantRuleOverrideAction({ rule_id, reason })`.

## 8. Data contracts (TypeScript)

```ts
// packages/features/compliance/src/types.ts (sketch)

type Decision = 'APPROVED' | 'REJECTED' | 'REVIEW_REQUIRED';
type Lifecycle = 'PENDING' | 'CHECKING' | 'ACTIVE' | 'REVIEW' | 'BLOCKED' | 'ARCHIVED';
type Severity = 'REJECT' | 'FLAG' | 'DATA_UNAVAILABLE' | 'PASSED';
type SourceType = 'automatic_fetch' | 'manual_upload' | 'supplier_provided' | 'scraper';
type DataProviderSource = 'bigdatacorp' | 'ceis' | 'cnep' | 'receita' | 'tst' | 'ofac' | 'serpro';

interface ComplianceWorkspaceViewModel {
  account_id: string;
  pending_reviews_count: number;
  rejected_this_week_count: number;
  oldest_pending_hours: number;
  escalation_threshold_hours: number;
  active_rules_count: number;
  current_rule_version: string;
  last_deployed_at: string;
  active_overrides_count: number;
  last_override_at: string | null;
  last_override_actor: string | null;
  provider_status: ProviderHealthStatus[];
}

interface QueueReviewItem {
  id: string;
  supplier_id: string;
  supplier_nome_fantasia: string;
  supplier_cnpj: string;
  supplier_uf: string;
  decision: { value: Decision; confidence: number; computed_at: string };
  risk_score: number;
  trigger_rule_id: string | null;
  trigger_rule_label: string;
  trigger_severity: Severity;
  lifecycle: Lifecycle;
  pending_since: string;
  hours_pending: number;
  escalation_at: string;
  assigned_reviewer: string | null;
  findings_summary: { reject: number; flag: number; data_unavailable: number; passed: number };
  qsa_overlap_count: number;
}

interface RuleDefinition {
  rule_id: string;
  rule_label: string;
  severity_class: 'REJECT' | 'FLAG';
  description: string;
  is_active: boolean;
  rule_version: string;
  last_changed_at: string;
  last_changed_by: string;
  default_threshold: number | null;
  current_threshold: number | null;
  test_examples: { positive: string; negative: string } | null;
}

interface TenantRuleOverride {
  rule_id: string;
  rule_label: string;
  field: 'flag_threshold' | 'reject_threshold' | 'is_active';
  default_value: number | boolean;
  override_value: number | boolean;
  reason: string;
  changed_by: string;
  changed_at: string;
}

interface ComplianceAuditEvent {
  id: string;
  type: 'decision' | 'rule_change' | 'override_change' | 'manual_review' |
        'batch_scan' | 'escalation' | 'provider_error';
  occurred_at: string;
  actor: string;
  rule_id: string | null;
  supplier_id: string | null;
  supplier_label: string | null;
  summary: string;
  payload?: unknown;
}

interface ProviderHealthStatus {
  provider: DataProviderSource;
  status: 'ok' | 'degraded' | 'offline';
  last_check_at: string;
  error_rate_24h: number;
  cost_per_query_brl: number | null;
}

interface ComplianceConfig {
  providers: ProviderHealthStatus[];
  sla_review_hours: number;
  sla_escalation_hours: number;
  alert_channels: ('email' | 'posthog')[];
  retention_years: number;
}
```

## 9. Component reuse map

| Component | Source | Used in |
|---|---|---|
| Queue review row (§3.19) | new — `packages/features/compliance/src/components/queue-review-row.tsx` | Fila tab |
| Decision badge (§3.6) | design system | Fila drill-in, queue row |
| Severity chip (§3.4) | design system | Fila rows, Regras rule list, engine summary |
| Source badge (§3.5) | `packages/features/suppliers/src/components/source-badge.tsx` | Fila drill-in (provider that triggered finding) |
| Risk bar (§3.11) | `packages/ui/src/wonow/risk-bar.tsx` | Fila drill-in (Pivot) |
| Risk donut (§3.11) | `packages/ui/src/wonow/risk-donut.tsx` | Fila drill-in (Zip) |
| Section card (§3.8) | `packages/ui/src/wonow/section-card.tsx` | Zip variant: rule cards, override cards, config sections |
| Tabs (§3.9) | `@kit/ui/tabs` | 5-tab strip with count badges |
| Buttons (§3.3) | `@kit/ui/button` | All actions: approve, reject, reassign, toggle, reset, export, batch scan |
| Timeline event row (§3.15) | `packages/features/suppliers/src/components/timeline-event.tsx` | Audit log, rule version history |
| Modal (§3.16) | `@kit/ui/dialog` | Batch scan trigger |
| AlertDialog (§3.16) | `@kit/ui/alert-dialog` | Reprovar confirm, reset override confirm |
| Empty state (§3.17) | design system pattern | All tabs |
| Skeleton (§3.18) | design system pattern | Page loading |
| Severity section (§3.12) | pattern | Regras tab: REJECT/FLAG grouping |
| Search (§3.7) | design system | Fila filter, Audit filter |

## 10. Loading and empty states

- **Page loading**: Server Component renders skeleton for header strip + tab strip + first tab (Fila). No client-side waterfall.
- **Tab switching**: each tab content is a separate Server Component segment. First load per tab fetches data; subsequent visits use client cache.
- **Fila empty state**: `Nenhuma decisão pendente de revisão` + `Todas as verificações de compliance foram processadas automaticamente.` + outline CTA `Ver regras` (navigates to Regras tab).
- **Regras empty state**: not applicable — rules are seeded on tenant creation (R001–R004 + F001–F007 always exist).
- **Overrides empty state**: `Nenhum override configurado` + `Todas as regras usam os thresholds padrão do Wonow.`
- **Audit empty state**: `Nenhum evento de compliance registrado` (unlikely after first scan).
- **Config empty state**: not applicable — provider config is seeded on tenant creation.
- **DATA_UNAVAILABLE in Fila drill-in**: finding rows show `Esta verificação não rodou. Não interprete como aprovação.` per `COMP-ERR-01` canonical wording.

## 11. Error handling

- **Route 404**: user navigates to hidden tab (role-gated) → `notFound()`.
- **Route 403**: handled by RLS; surfaces as 404 (anti-enumeration).
- **Action submission errors**: toast with translated error message. Full error logged to PostHog with `account_id` + `action` + `error_code` per `PLAT-07`.
- **Batch approve/reject partial failure**: each decision is processed independently. Success items are removed from queue; failed items remain with error toast listing the count: `{N} de {M} decisões processadas. {M-N} falharam — tente novamente.`
- **Provider health degraded/offline**: Config tab shows status in real time. Fila drill-in shows `DATA_UNAVAILABLE` for affected sources. No silent fallback to PASSED per `COMP-ERR-01`.
- **Batch scan partial failure**: per-source results flow into Fila asynchronously. Sources that failed show `DATA_UNAVAILABLE` on affected suppliers.

## 12. Accessibility and i18n

- All copy via `Trans`; PT-BR primary, EN fallback enterprise-future per LD7.
- All interactive controls focus-ringed (`--ring` 2px outline, offset 2px).
- `aria-live="polite"` announces toast results.
- Tab strip uses `role="tablist"` (Base UI Tabs primitive via §3.9).
- Queue review row checkboxes have `aria-label` with supplier name.
- SLA countdown color is enhancement — numeric value is the primary signal, not color alone.
- Risk bar/donut in drill-in: numeric value is primary; color is enhancement (§3.11 accessibility rule).
- Provider status dots have tooltips with text label (not color-only).
- LGPD per `PLAT-06`: CPFs masked in QSA overlap references, raw payloads admin-gated in audit, audit preserves full context server-side.
- Code-like literals stay EN: `rule_id`, `rule_version`, `automatic_fetch`, `tenant_rule_configs`, provider names.

## 13. Telemetry (`PLAT-07`)

PostHog events:

- `compliance.workspace.viewed` — `{ tab, role }`
- `compliance.workspace.tab_changed` — `{ from_tab, to_tab }`
- `compliance.fila.decision_approved` — `{ decision_id, supplier_id, batch_size, hours_pending }`
- `compliance.fila.decision_rejected` — `{ decision_id, supplier_id, batch_size, hours_pending, reason_length }`
- `compliance.fila.decision_reassigned` — `{ decision_id, target_reviewer_id }`
- `compliance.fila.drill_in` — `{ supplier_id, trigger_rule_id }`
- `compliance.fila.filter_used` — `{ filters[] }`
- `compliance.regras.rule_toggled` — `{ rule_id, is_active }`
- `compliance.regras.rule_detail_viewed` — `{ rule_id }`
- `compliance.overrides.threshold_changed` — `{ rule_id, field, old_value, new_value }`
- `compliance.overrides.reset_to_default` — `{ rule_id }`
- `compliance.audit.exported` — `{ filter_count, event_count }`
- `compliance.audit.event_detail_viewed` — `{ event_id, event_type }`
- `compliance.config.provider_toggled` — `{ provider, is_active }`
- `compliance.config.sla_changed` — `{ field, old_value, new_value }`
- `compliance.config.batch_scan_triggered` — `{ scope, sources[], estimated_cost_brl, supplier_count }`

Vercel Observability runtime logs include `account_id`, `actor`, `action` per `PLAT-07`.

## 14. Open implementation notes (not blocking spec sign-off)

- Queue review row (§3.19) is new to the design system and has no implementation yet. It should be built in the compliance feature package, not in the shared UI package, because it carries domain-specific logic (SLA calculation, trigger resolution).
- The Regras tab rule list is static at 11 rules (4 REJECT + 7 FLAG) for the current scope. No dynamic rule creation UX is needed yet — rule addition is a code deployment per `COMP-RULE-06`.
- Tenant overrides persist in `tenant_rule_configs` table (to be created). The override matrix UX should anticipate future rules but NOT render hypothetical rules.
- Audit log pagination is critical — 7-year retention per `COMP-AUD-01` means potentially millions of rows. Server-side cursor pagination, not offset.
- Provider health status is polled (not real-time). Refresh interval TBD during implementation.
- The `Rodar batch scan agora` modal reuses the cost-preview pattern from Supplier Detail §7.1 but adds a scope selector.
- HITL of MOD 1 (this workspace) remains distinct from HITL of MOD 3 (Homologation Workspace) per LD8. They share no queue state. The sidebar may show both under different nav items with independent count badges.

## 15. Paper shotgun (output of this session)

Will be created under `G-0 Wonow Screens` as `Compliance Workspace · Shotgun`, mirroring the structure of `18UK-0` (Supplier Detail · Shotgun):

- **Variant A · Zip Style** (1440 wide) — signal strip + 5-tab workspace with card-based layout per tab. Default tab = Fila with card deck of queue items.
- **Variant B · Pivot Style** (1440 wide) — urgency strip + 5-tab workspace with table + split-pane layout per tab. Default tab = Fila with dense queue table + right-pane decision detail.

Both variants render the same mock data (§16) against the Vercel/shadcn baseline + Wonow severity extensions.

## 16. Mock data (used by Paper shotgun and component stories)

```ts
const MOCK_WORKSPACE: ComplianceWorkspaceViewModel = {
  account_id: 'acc_schulz',
  pending_reviews_count: 5,
  rejected_this_week_count: 2,
  oldest_pending_hours: 32,
  escalation_threshold_hours: 48,
  active_rules_count: 11,
  current_rule_version: 'a1b2c3d',
  last_deployed_at: '2026-04-15T08:00:00-03:00',
  active_overrides_count: 2,
  last_override_at: '2026-04-14T16:30:00-03:00',
  last_override_actor: 'user:rhauane@wonow.company',
  provider_status: [
    { provider: 'bigdatacorp', status: 'ok', last_check_at: '2026-04-15T11:00:00-03:00', error_rate_24h: 0.01, cost_per_query_brl: 0.02 },
    { provider: 'ceis', status: 'ok', last_check_at: '2026-04-15T11:00:00-03:00', error_rate_24h: 0, cost_per_query_brl: null },
    { provider: 'cnep', status: 'ok', last_check_at: '2026-04-15T11:00:00-03:00', error_rate_24h: 0, cost_per_query_brl: null },
    { provider: 'receita', status: 'degraded', last_check_at: '2026-04-15T10:45:00-03:00', error_rate_24h: 0.12, cost_per_query_brl: null },
    { provider: 'tst', status: 'ok', last_check_at: '2026-04-15T11:00:00-03:00', error_rate_24h: 0, cost_per_query_brl: null },
    { provider: 'ofac', status: 'ok', last_check_at: '2026-04-15T06:00:00-03:00', error_rate_24h: 0, cost_per_query_brl: null },
  ],
};

const MOCK_QUEUE: QueueReviewItem[] = [
  {
    id: 'rev_01',
    supplier_id: 'supp_01HXYZ',
    supplier_nome_fantasia: 'MVI Metais',
    supplier_cnpj: '84.683.408/0001-03',
    supplier_uf: 'SC',
    decision: { value: 'REVIEW_REQUIRED', confidence: 0.62, computed_at: '2026-04-14T03:24:00-03:00' },
    risk_score: 68,
    trigger_rule_id: 'R002',
    trigger_rule_label: 'CEIS sancionado',
    trigger_severity: 'REJECT',
    lifecycle: 'REVIEW',
    pending_since: '2026-04-14T03:24:00-03:00',
    hours_pending: 32,
    escalation_at: '2026-04-16T03:24:00-03:00',
    assigned_reviewer: 'user:rhauane@wonow.company',
    findings_summary: { reject: 1, flag: 1, data_unavailable: 1, passed: 8 },
    qsa_overlap_count: 1,
  },
  {
    id: 'rev_02',
    supplier_id: 'supp_02ABC',
    supplier_nome_fantasia: 'Ferragens Blumenau',
    supplier_cnpj: '12.345.678/0001-90',
    supplier_uf: 'SC',
    decision: { value: 'REVIEW_REQUIRED', confidence: 0.55, computed_at: '2026-04-14T14:10:00-03:00' },
    risk_score: 45,
    trigger_rule_id: null,
    trigger_rule_label: 'Confiança < 0.7',
    trigger_severity: 'FLAG',
    lifecycle: 'CHECKING',
    pending_since: '2026-04-14T14:10:00-03:00',
    hours_pending: 21,
    escalation_at: '2026-04-16T14:10:00-03:00',
    assigned_reviewer: null,
    findings_summary: { reject: 0, flag: 3, data_unavailable: 0, passed: 8 },
    qsa_overlap_count: 0,
  },
  {
    id: 'rev_03',
    supplier_id: 'supp_03DEF',
    supplier_nome_fantasia: 'Plásticos Jaraguá',
    supplier_cnpj: '98.765.432/0001-10',
    supplier_uf: 'SC',
    decision: { value: 'REJECTED', confidence: 0.91, computed_at: '2026-04-15T06:00:00-03:00' },
    risk_score: 82,
    trigger_rule_id: 'R004',
    trigger_rule_label: 'OFAC/SDN match',
    trigger_severity: 'REJECT',
    lifecycle: 'REVIEW',
    pending_since: '2026-04-15T06:00:00-03:00',
    hours_pending: 5,
    escalation_at: '2026-04-17T06:00:00-03:00',
    assigned_reviewer: 'user:rhauane@wonow.company',
    findings_summary: { reject: 2, flag: 0, data_unavailable: 0, passed: 9 },
    qsa_overlap_count: 0,
  },
];

const MOCK_RULES: RuleDefinition[] = [
  { rule_id: 'R001', rule_label: 'CNPJ inativo', severity_class: 'REJECT', description: 'Fornecedor com CNPJ em situação diferente de "Ativa" na Receita Federal.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: { positive: 'CNPJ 00.000.000/0001-00 — situação: Baixada', negative: 'CNPJ 84.683.408/0001-03 — situação: Ativa' } },
  { rule_id: 'R002', rule_label: 'CEIS sancionado', severity_class: 'REJECT', description: 'Fornecedor listado no Cadastro Nacional de Empresas Inidôneas e Suspensas.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: { positive: 'CNPJ consta no CEIS — sanção: Inidoneidade', negative: 'CNPJ não consta no CEIS' } },
  { rule_id: 'R003', rule_label: 'Situação cadastral irregular', severity_class: 'REJECT', description: 'Situação cadastral na Receita diferente de Regular.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: null },
  { rule_id: 'R004', rule_label: 'OFAC/SDN match', severity_class: 'REJECT', description: 'Fornecedor ou sócio consta na lista OFAC/SDN de sanções internacionais.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: null },
  { rule_id: 'F001', rule_label: 'CNEP listado', severity_class: 'FLAG', description: 'Fornecedor listado no Cadastro Nacional de Empresas Punidas.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: null },
  { rule_id: 'F002', rule_label: 'CND vencida', severity_class: 'FLAG', description: 'Certidão negativa de débitos vencida ou não disponível.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: null },
  { rule_id: 'F003', rule_label: 'Débitos trabalhistas > threshold', severity_class: 'FLAG', description: 'Número de débitos trabalhistas acima do limite configurado.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: 3, current_threshold: 3, test_examples: null },
  { rule_id: 'F004', rule_label: 'Processos judiciais > threshold', severity_class: 'FLAG', description: 'Número de processos judiciais acima do limite configurado.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: 5, current_threshold: 3, test_examples: null },
  { rule_id: 'F005', rule_label: 'QSA com PEP', severity_class: 'FLAG', description: 'Sócio ou administrador identificado como Pessoa Exposta Politicamente.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: null },
  { rule_id: 'F006', rule_label: 'Empresa < 12 meses', severity_class: 'FLAG', description: 'Empresa com menos de 12 meses de atividade.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: null, current_threshold: null, test_examples: null },
  { rule_id: 'F007', rule_label: 'Capital social incompatível', severity_class: 'FLAG', description: 'Capital social abaixo do mínimo configurado para a categoria do fornecedor.', is_active: true, rule_version: 'a1b2c3d', last_changed_at: '2026-03-01T10:00:00-03:00', last_changed_by: 'system', default_threshold: 100000, current_threshold: 100000, test_examples: null },
];

const MOCK_OVERRIDES: TenantRuleOverride[] = [
  { rule_id: 'F004', rule_label: 'Processos judiciais > threshold', field: 'flag_threshold', default_value: 5, override_value: 3, reason: 'Schulz tem tolerância menor para processos — setor regulado.', changed_by: 'user:rhauane@wonow.company', changed_at: '2026-04-14T16:30:00-03:00' },
  { rule_id: 'F007', rule_label: 'Capital social incompatível', field: 'flag_threshold', default_value: 100000, override_value: 200000, reason: 'Fornecedores de usinagem precisam de capital mínimo maior.', changed_by: 'user:rhauane@wonow.company', changed_at: '2026-04-10T14:00:00-03:00' },
];

const MOCK_AUDIT: ComplianceAuditEvent[] = [
  { id: 'aud_01', type: 'decision', occurred_at: '2026-04-15T11:24:00-03:00', actor: 'automatic_fetch', rule_id: 'R002', supplier_id: 'supp_01HXYZ', supplier_label: 'MVI Metais', summary: 'Decisão REVIEW_REQUIRED gerada — R002 CEIS sancionado disparou' },
  { id: 'aud_02', type: 'override_change', occurred_at: '2026-04-14T16:30:00-03:00', actor: 'user:rhauane@wonow.company', rule_id: 'F004', supplier_id: null, supplier_label: null, summary: 'Override F004 flag_threshold: 5 → 3' },
  { id: 'aud_03', type: 'batch_scan', occurred_at: '2026-04-14T06:00:00-03:00', actor: 'cron:daily_scan', rule_id: null, supplier_id: null, supplier_label: null, summary: 'Batch scan diário — 142 fornecedores, 7 fontes' },
  { id: 'aud_04', type: 'escalation', occurred_at: '2026-04-13T15:00:00-03:00', actor: 'system', rule_id: null, supplier_id: 'supp_04GHI', supplier_label: 'Aços Paraná', summary: 'Escalação automática — 48h sem revisão, reatribuído para admin' },
  { id: 'aud_05', type: 'manual_review', occurred_at: '2026-04-13T10:00:00-03:00', actor: 'user:rhauane@wonow.company', rule_id: 'R002', supplier_id: 'supp_05JKL', supplier_label: 'Fundição Oeste', summary: 'Decisão aprovada manualmente — sanção CEIS expirada, evidência confirmada' },
];
```

## 17. Verification before sign-off

- [ ] Fila tab renders queue items using §3.19 Queue review row with SLA color coding.
- [ ] Batch approve/reject works with multi-select checkboxes.
- [ ] Reprovar opens confirm dialog with required `Motivo`.
- [ ] Regras tab shows exactly R001–R004 (REJECT) + F001–F007 (FLAG) — no invented rules.
- [ ] Rule toggle records in audit log.
- [ ] Overrides tab shows only rules with active overrides; empty state when none.
- [ ] Override edit requires `Motivo`; reset requires confirm dialog.
- [ ] Audit log is read-only for reviewer role; full payload access is admin-only.
- [ ] Config tab shows provider health status with severity dots.
- [ ] Batch scan modal shows scope selector + source picker + cost preview.
- [ ] DATA_UNAVAILABLE renders canonical wording: "Esta verificação não rodou. Não interprete como aprovação."
- [ ] Viewer role cannot access this workspace (route hidden).
- [ ] Reviewer sees only Fila + Audit tabs; other tabs are hidden (not disabled).
- [ ] All copy is `Trans`-wrapped, PT-BR primary.
- [ ] HITL of MOD 1 (this workspace) is distinct from HITL of MOD 3 (Homologation Workspace).
- [ ] No hardcoded hex outside design system §1 token catalog.
- [ ] Telemetry events follow `PLAT-07` schema.

---

*Spec written 2026-04-15. Ready for user review. After approval, the next step is Paper shotgun creation under G-0, then implementation planning via `superpowers:writing-plans`.*
