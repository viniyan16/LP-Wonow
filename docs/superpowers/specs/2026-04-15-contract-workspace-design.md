---
title: Contract Workspace — Design Spec
date: 2026-04-15
phase: Pass 2 — surface 3 of 5 (queue: Supplier Detail → Compliance Workspace → Contract → Homologation/Docs)
module: MOD 7 slim Contract Expiry Control (Layer 1 current priority)
status: brainstorming → spec-review
variant: Zip only (per user instruction 2026-04-15 — overrides LD1 two-variant default)
related:
  - .planning/REQUIREMENTS.md (MODULE 7 slim — CNTR-SLIM-01..03)
  - docs/superpowers/specs/2026-04-15-supplier-detail-design.md (surface 1 — per-supplier §6.4 Contratos section, correlated bidirectional nav)
  - docs/superpowers/specs/2026-04-15-compliance-workspace-design.md (surface 2 — structural template + human-language lessons)
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md (token + component source of truth)
  - apps/web/AGENTS.md
  - docs/engineering/architecture-patterns.md
  - .planning/research/BENCHMARK_PARITY.md
benchmarks_canonical:
  - PIV-CONTRACT-01 (Pivot contract repository) — list archetype, filter patterns, versioning surface
  - PIV-RENEW-01 (Pivot renewal management) — expiry visibility + threshold alert UX
  - LNK-COMP-01 (Linkana compliance monitoring) — document upload modal simplicity reference
paper_frames_baseline:
  - 1T-0 (Pivot Screens) — contract repository + renewal tracking reference
  - 1S-0 (Linkana Screens) — upload modal simplicity
  - 18UK-0 (Supplier Detail · Shotgun) — visual consistency anchor
paper_frames_output:
  - G-0/Contratos · Zip Style — single artboard with 2 tabs rendered
design_system:
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md §5.2 (Contract surface component list)
---

# Contract Workspace — Design Spec

## 0. Goal

Give admin and reviewer roles an **org-wide view of contract expiry** so they can answer "which contracts expire in the next 30 days?" at a glance, upload new contracts with manual field entry, and configure expiry alert thresholds. This is the Schulz pain point 6 (invoices paid on expired contracts) surface, shipped as the slim scope of MOD 7 per `CNTR-SLIM-01..03`.

Per-supplier contracts remain in Supplier Detail §6.4 (already specified). This workspace is the cross-supplier view and the home for expiry alert configuration. The two surfaces are correlated via bidirectional navigation.

## 1. Scope and Anti-scope

### In scope (this surface)

- Org-wide list of contracts across all suppliers with filter by status, supplier, expiry window per `CNTR-SLIM-03`.
- Upload contract modal with manual field entry per `CNTR-SLIM-01` (PDF + supplier link + vigência + valor + scope notes).
- Configure expiry alert thresholds (30/14/7 days default, per-tenant) per `CNTR-SLIM-02`.
- View recent alerts dispatched (read-only log).
- Renew contract flow: reuses upload modal pre-filled with previous contract data.
- Archive contract (admin only, soft-delete with audit trail).

### Out of scope (lives elsewhere)

- Per-supplier contract view → **Supplier Detail** §6.4 (existing spec). Links bidirectionally.
- AI extraction of contract fields → **CNTR-01** (Layer 2, full MOD 7).
- PO/NF-e cross-check → **CNTR-04** (Layer 2).
- Renewal workflow beyond expiry alerts (milestone tracking, amendment versioning) → Layer 2.
- Purchase block on expired contract → **INTK-06** (Layer 1 later, after supplier-first slice).
- Compliance cross-check on renewal (block if supplier non-compliant) → **CNTR-03** (Layer 2).

## 2. Routing

```
/home/[account]/contratos                   → redirects to /contratos/todos (default tab)
/home/[account]/contratos/todos             → Contratos (list)
/home/[account]/contratos/alertas-e-prazos  → Alertas e prazos (admin full, reviewer read-only)
```

- Server Component (Server Component Read pattern). RLS-first via `getSupabaseServerClient()`.
- `account` = team account slug.
- Role gating via `@kit/policies`: hidden, not disabled.
  - **Admin**: both tabs visible, full access.
  - **Reviewer**: `todos` (upload, download, filter, view). `alertas-e-prazos` (read-only list of dispatched alerts; threshold config hidden).
  - **Viewer**: `todos` (read-only: list, filter, download). `alertas-e-prazos` hidden entirely.
- Navigating to a hidden tab returns `notFound()`.

## 3. Variant (Zip only)

Per user instruction 2026-04-15, this surface ships with a single variant (Zip Style) instead of the A/B shotgun default. The decision rationale:

- MOD 7 slim scope is small (3 requirements) — two archetypes overfit the problem.
- Contract expiry is a decision-first query ("what needs my attention this week?"), which maps naturally to Zip's dashboard archetype.
- Pivot's split-pane queue archetype fits reviewer-driven surfaces (Compliance Fila, Homologation Fila) — contracts have no HITL queue.

**Visual baseline:** renders against the Vercel/shadcn token set in `docs/superpowers/specs/2026-04-15-wonow-design-system.md` — `bg #fcfcfc`, `card #ffffff`, `border #e4e4e4`, `primary #000000`, `chart-1 #ffae04` (warn/expiring), `destructive #e54b4f` (expired), `success #15803d` (ativo). No bespoke palette outside catalog.

## 4. Tab catalog (shared IA)

| # | Tab | Sub-blocks | Source requirements | Role access |
|---|---|---|---|---|
| 1 | Contratos | Signal strip, filter bar, contract list, upload modal | `CNTR-SLIM-01`, `CNTR-SLIM-03` | Admin (full), Reviewer (upload + view), Viewer (read-only) |
| 2 | Alertas e prazos | Threshold config, recent alerts log | `CNTR-SLIM-02` | Admin (full), Reviewer (read-only), Viewer (hidden) |

Only 2 tabs per design discipline lesson from Compliance Workspace (fewer is better). Alert history is a section inside tab 2, not a separate tab — `CNTR-SLIM-02` alone doesn't justify a third tab.

## 5. Workspace header spec

The header sits between Topbar (§2.3) and the tab strip (§3.9). Horizontal signal strip, full width, padding `16px 24px`, bg `var(--background)`, border-bottom `1px solid var(--border)`.

### 5.1 Signal strip — Zip

Left cluster (urgency):
- `N vencendo em 30 dias` — `display` weight 600. Number `N` large. Label `body` `var(--muted-foreground)`. Amber `var(--chart-1)` when `N > 0`, neutral when `N === 0`.
- `M vencidos` — `h1` weight 600, color `var(--destructive)` when `M > 0`, else `var(--muted-foreground)`.

Center cluster (volume):
- `{X} ativos` — `body` `var(--foreground)`.
- Separator dot.
- `{total} contratos no total` — `body` `var(--muted-foreground)`.

Right cluster (financial):
- `R$ {valor_total_vigente}` — `h3` `var(--foreground)` right-aligned.
- `em contratos ativos` — `xs` `var(--muted-foreground)` below.

Below the strip, before the tab strip, a breadcrumb row: `Início › Contratos` (`small`, `var(--muted-foreground)`, active item in `var(--foreground)` per §2.3 breadcrumb pattern).

## 6. Tab spec (detailed)

### 6.1 Contratos

**Purpose**: org-wide list of every contract across every supplier. Source: Supabase `contracts` table filtered by `account_id` (RLS-enforced). Default sort: `vigencia_fim` ascending (soonest to expire first).

**Header (above list)**:
- Action bar:
  - `+ Novo contrato` — primary. Opens upload modal (§7.1).
  - `Exportar CSV` — outline (admin only). Exports filtered rows.
- Filter bar (wraps below action bar on narrow viewports):
  - `Status`: segmented control `Todos` · `Ativo` · `Vence em 30d` · `Vencido`. Default `Todos`.
  - `Fornecedor`: search input with autocomplete (§3.7).
  - `Vencimento`: date range picker `De` / `Até`.
  - `Limpar filtros` ghost link when any filter active.
- Filters persist in URL `?status=...&supplier=...&from=...&to=...`.

**Body — contract list**:
- Each row = §3.14 Documents/Contracts table row (shared component).
- Row tint and border follow expiry severity per `CNTR-SLIM-03`:
  - `Vencido` → `--critical-bg` / `--critical-border`
  - `Vence em 30d` → `--warn-bg` / `--warn-border`
  - `Ativo` → `--card` / `--border`
- Row content (left → right):
  - 16×16 file icon tile (matching row tint).
  - Contract title (`body/500`) + filename (`xs` `--muted-foreground`) stacked.
  - Supplier label (`body` `--foreground`) + CNPJ (`mono-sm` `--muted-foreground`) stacked.
  - Vigência: `{start_dd/MM/yy} → {end_dd/MM/yy}` (`mono-sm`).
  - Valor: `R$ {amount}` (`mono-sm`, right-aligned).
  - Status pill: `Ativo` · `Vence em N dias` · `Vencido` (§3.4 Lifecycle pill with matching severity).
  - Source badge: `Upload manual` (§3.5 inline row badge — almost always this value in slim scope).
  - Action cluster (trailing, fixed-width 120px):
    - `Download` icon button (§3.3 icon variant).
    - `Ver fornecedor` ghost link → `/home/[account]/suppliers/[supplier_id]`.
    - `⋯` dropdown: `Renovar` (opens pre-filled upload modal), `Arquivar` (admin only, confirm dialog §7.3).

**Pagination**: server-side cursor pagination (infinite scroll with loading sentinel). Initial page 50 rows.

**Empty state** (§3.17): icon `FileText` at `--chart-3`, headline `Nenhum contrato cadastrado`, body `Adicione o primeiro contrato para começar a monitorar vencimentos.`, CTA `+ Novo contrato` (outline).

**Filtered empty state**: `Nenhum contrato encontrado com os filtros atuais.` + ghost `Limpar filtros` button.

### 6.2 Alertas e prazos

**Purpose**: configure when expiry alerts fire per `CNTR-SLIM-02`, and view recent alerts dispatched.

**Body — two sections stacked**:

**a. Configuração de thresholds** (admin-editable, reviewer read-only):

Section header: `Prazos de alerta` (`h3`). Subtitle: `O sistema envia um email aos reviewers nos dias configurados antes do vencimento. Padrão Wonow: 30, 14 e 7 dias.` (`small` `--muted-foreground`).

Three threshold inputs rendered as §3.8 cards in a 3-column row:

Per card:
- Card header: threshold label (`h3`), e.g., `Primeiro aviso`.
- Card body: large number input (`display` weight 600) suffixed with `dias`. Range 1–90.
- Card footer: preview text `Um email é enviado {N} dias antes do vencimento.` (`xs` `--muted-foreground`).

Card 1 = primeiro aviso (default 30). Card 2 = aviso intermediário (default 14). Card 3 = aviso crítico (default 7).

Constraint: `threshold_1 > threshold_2 > threshold_3 > 0`. Validation inline on blur.

Below the 3 cards: toggle `Repetir aviso diariamente após vencimento` (default on per `CNTR-SLIM-02`).

Action row:
- `Salvar alterações` (primary, admin only, disabled when no changes).
- `Restaurar padrão` (ghost, admin only).
- `Enviar alerta de teste` (outline, admin only) — opens dropdown to pick destination email, sends test email.

Reviewer sees same cards as read-only (inputs disabled, action row hidden).

**b. Alertas recentes** (both roles, read-only):

Section header: `Últimos 30 dias` (`h3`). Subtitle: `{N} alertas enviados desde {date}.` (`small` `--muted-foreground`).

List rendered as §3.15 Timeline event rows (reverse chronological):
- Marker dot color: red = vencido, amber = vencendo, neutral = teste.
- Content:
  - Top line: `{relative_time}` (mono-xs) · actor `cron:contract_expiry` or `admin:test`.
  - Event line: `Aviso de vencimento enviado — {contract_title}` (`body`).
  - Detail line: `Fornecedor: {supplier_label} · Vence em {N} dias · Enviado a {recipient_emails_count} destinatários` (`xs` `--muted-foreground`).

Pagination: admin-only `Ver histórico completo` link opens modal with longer scrollable list.

Empty state (§3.17): `Nenhum alerta enviado nos últimos 30 dias.` + `Os alertas aparecerão aqui conforme os contratos se aproximarem do vencimento.`

## 7. Interactions

### 7.1 Upload contract modal (§3.16)

Trigger: `+ Novo contrato` button (tab 1) or `Renovar` action on row.

Modal (§3.16 centered, max-width 480px):
- Title: `Novo contrato` (or `Renovar contrato — {previous_title}` when pre-filled).
- Subtitle: `Faça upload do PDF e preencha os campos abaixo.`
- Form fields (all required except scope):
  - `Fornecedor` — search-select dropdown (searches suppliers table, shows nome fantasia + CNPJ). Pre-filled + disabled when opened from Supplier Detail §6.4. Pre-filled + editable when opened from Renovar action.
  - `Título do contrato` — text input (`body`). Example placeholder: `Fornecimento de usinagem 2026-27`.
  - `Arquivo PDF` — file input (drag-and-drop area). Max 20MB. Accept `.pdf` only.
  - `Vigência início` — date picker.
  - `Vigência fim` — date picker. Must be > início.
  - `Valor (R$)` — numeric input with currency mask.
  - `Escopo / observações` — textarea (optional), max 500 chars.
- Footer: `Cancelar` (ghost) · `Salvar contrato` (primary, disabled until valid).

Action: `authActionClient` `uploadContractAction({ supplier_id, title, file, vigencia_inicio, vigencia_fim, valor_brl, notes })`.

Server-side:
- Persists contract to `contracts` table with `source: 'manual_upload'`, `account_id`, `uploaded_by`.
- Uploads PDF to Supabase Storage under `contracts/{account_id}/{contract_id}.pdf`.
- Computes derived `status` from `vigencia_fim` vs current date per `CNTR-SLIM-03`.
- Records timeline event `contract_upload` per `SUPP-03` + `COMP-AUD-01`.
- Triggers re-computation of supplier-level contract counts (updates §6.4 in Supplier Detail).

UI: modal closes on success. Toast: `Contrato "{title}" salvo.` List re-fetches with new row visible. If uploaded from Supplier Detail §6.4, that section also updates.

### 7.2 Renovar contract (pre-filled modal)

Trigger: `Renovar` in row dropdown.

Modal opens with all fields pre-filled from the previous contract except:
- `Título` — suggested as `{previous_title} (renovação)`.
- `Arquivo PDF` — empty (user uploads new PDF).
- `Vigência início` — defaults to day after previous `vigencia_fim`.
- `Vigência fim` — empty (user fills).

On save: creates a new contract row; does **not** archive the previous one. Users can archive separately. This matches Linkana's pattern of preserving history.

Telemetry: `contracts.renewal_started` with `previous_contract_id`.

### 7.3 Archive contract (admin only)

Trigger: `Arquivar` in row dropdown.

Confirm dialog (§3.16 AlertDialog):
- Title: `Arquivar contrato "{title}"?`
- Body: `Contratos arquivados não aparecem na lista padrão e não geram mais alertas. A ação é registrada no histórico.`
- Input: `Motivo` (textarea, required).
- Buttons: `Cancelar` (ghost) · `Confirmar arquivamento` (destructive).

Action: `authActionClient` `archiveContractAction({ contract_id, reason })`. Sets `archived_at`, `archived_by`, `archive_reason`. Records timeline event.

UI: optimistic removal from default list. Toast: `Contrato arquivado.` Archived contracts accessible via admin filter toggle (future — not in this spec).

### 7.4 Save threshold config (admin only)

Trigger: `Salvar alterações` on tab 2.

Validation: `threshold_1 > threshold_2 > threshold_3 > 0`. Blocks submit with inline error if violated.

Action: `authActionClient` `updateContractAlertConfigAction({ threshold_1, threshold_2, threshold_3, repeat_after_expiry })`.

Server-side: updates `tenant_contract_alert_config` row. Records audit event `contract_alert_config_changed` with before/after values. The cron job (`CNTR-SLIM-02`) reads this config on next run.

UI: toast `Prazos de alerta atualizados.` `Salvar alterações` becomes disabled until next change.

### 7.5 Enviar alerta de teste (admin only)

Trigger: `Enviar alerta de teste` button.

Dropdown shows list of team members with `reviewer` or `admin` role. Click sends a test email.

Action: `authActionClient` `sendTestContractAlertAction({ recipient_user_id })`. Sends a synthetic alert email rendered with React Email template (reuses production template).

UI: toast `Alerta de teste enviado para {email}.` The test alert appears in "Alertas recentes" with actor `admin:test`.

## 8. Data contracts (TypeScript)

```ts
// packages/features/contracts/src/types.ts (sketch)

type ContractStatus = 'ATIVO' | 'EXPIRANDO_30D' | 'EXPIRADO' | 'ARQUIVADO';
type SourceType = 'manual_upload' | 'supplier_provided'; // slim scope: almost always manual_upload

interface Contract {
  id: string;
  account_id: string;
  supplier_id: string;
  supplier_nome_fantasia: string;
  supplier_cnpj: string;
  title: string;
  filename: string;
  storage_path: string;
  vigencia_inicio: string;           // ISO date
  vigencia_fim: string;               // ISO date
  valor_brl: number;
  notes: string | null;
  status: ContractStatus;             // derived server-side per CNTR-SLIM-03
  days_until_expiry: number;          // negative if expired
  source: { type: SourceType };
  uploaded_at: string;
  uploaded_by: string;
  archived_at: string | null;
  archived_by: string | null;
  archive_reason: string | null;
  previous_contract_id: string | null; // set on renewal chain
}

interface ContractWorkspaceViewModel {
  account_id: string;
  total_active_count: number;
  expiring_30d_count: number;
  expired_count: number;
  total_count: number;
  total_active_value_brl: number;
  contracts: Contract[];              // paginated
  next_cursor: string | null;
}

interface ContractAlertConfig {
  account_id: string;
  threshold_1_days: number;            // default 30
  threshold_2_days: number;            // default 14
  threshold_3_days: number;            // default 7
  repeat_after_expiry: boolean;        // default true
  updated_at: string;
  updated_by: string;
}

interface ContractAlertEvent {
  id: string;
  contract_id: string;
  contract_title: string;
  supplier_label: string;
  dispatched_at: string;
  actor: 'cron:contract_expiry' | 'admin:test';
  threshold_fired: 'threshold_1' | 'threshold_2' | 'threshold_3' | 'post_expiry' | 'test';
  recipient_count: number;
  days_until_expiry: number;
}
```

## 9. Component reuse map

| Component | Source | Used in |
|---|---|---|
| Documents/Contracts table row (§3.14) | `packages/features/suppliers/src/components/expiring-files-table.tsx` (already shared with Supplier Detail §6.4) | Tab 1 contract list |
| Lifecycle pill (§3.4) | design system | Status badge on each row + signal strip |
| Source badge (§3.5) | `packages/features/suppliers/src/components/source-badge.tsx` | Row inline badge |
| Section card (§3.8) | `packages/ui/src/wonow/section-card.tsx` | 3 threshold config cards on tab 2 |
| Buttons (§3.3) | `@kit/ui/button` | All actions: upload, export, save config, test alert, renew, archive |
| Modal (§3.16) | `@kit/ui/dialog` | Upload modal, renewal modal (same component) |
| AlertDialog (§3.16) | `@kit/ui/alert-dialog` | Archive confirm |
| Timeline event row (§3.15) | `packages/features/suppliers/src/components/timeline-event.tsx` | Alertas recentes list |
| Tabs (§3.9) | `@kit/ui/tabs` | 2-tab strip |
| Search (§3.7) | design system | Fornecedor filter |
| Empty state (§3.17) | design system pattern | Both tabs |
| Skeleton (§3.18) | design system pattern | Page loading |
| Account card + sidebar (§3.1–3.2) | `packages/ui/src/wonow/account-card.tsx` | Sidebar (unified per LD9) |

**New components to build**: none. This surface reuses components already specified by Supplier Detail and Compliance Workspace specs.

## 10. Loading and empty states

- **Page loading**: Server Component renders skeleton for signal strip + tab strip + first tab (Contratos) list. No client waterfall.
- **Tab switching**: each tab is a separate Server Component segment.
- **Tab 1 empty state (no contracts)**: `Nenhum contrato cadastrado` + CTA.
- **Tab 1 filtered empty state**: `Nenhum contrato encontrado com os filtros atuais.`
- **Tab 2 alerts empty state**: `Nenhum alerta enviado nos últimos 30 dias.`
- **Upload in progress**: file input shows progress bar; submit button shows spinner with text `Enviando...`.

## 11. Error handling

- **Upload failure (storage error)**: toast `Não foi possível salvar o contrato. Tente novamente.` Form remains open with values preserved. Error logged to PostHog per `PLAT-07`.
- **Validation error on threshold save**: inline error below field `O primeiro aviso deve ser maior que o intermediário.`
- **Archive confirm without motive**: submit button disabled until textarea non-empty.
- **Route 404**: user navigates to hidden tab (role-gated) → `notFound()`.
- **Route 403**: handled by RLS; surfaces as 404 (anti-enumeration).

## 12. Accessibility and i18n

- All copy via `Trans`; PT-BR primary, EN fallback future per LD6.
- All interactive controls focus-ringed (`--ring` 2px outline, offset 2px).
- `aria-live="polite"` announces toast results.
- Tab strip uses `role="tablist"` (Base UI Tabs primitive).
- Status badge color is enhancement; text label `Vencido` / `Vence em 7 dias` is the primary signal, not color alone.
- File input has visible label + descriptive aria-label including file type and size constraints.
- Date pickers keyboard-navigable.
- LGPD per `PLAT-06`: contract PDFs stored with signed URL access, 7-year retention post-archive.
- Code-like literals stay EN: `manual_upload`, `threshold_1`, `vigencia_fim`, `contracts` (table name).

## 13. Telemetry (`PLAT-07`)

PostHog events:

- `contracts.workspace.viewed` — `{ tab, role }`
- `contracts.workspace.tab_changed` — `{ from_tab, to_tab }`
- `contracts.list.filter_used` — `{ status, supplier_selected, date_range }`
- `contracts.list.row_clicked` — `{ contract_id, target: 'supplier' | 'download' | 'renew' | 'archive' }`
- `contracts.upload.opened` — `{ source: 'new' | 'renew' | 'supplier_detail' }`
- `contracts.upload.submitted` — `{ supplier_id, valor_brl_bucket, days_until_expiry }`
- `contracts.upload.failed` — `{ reason }`
- `contracts.renewal_started` — `{ previous_contract_id, supplier_id }`
- `contracts.archived` — `{ contract_id, reason_length }`
- `contracts.export.csv` — `{ row_count }`
- `contracts.alerts.config_changed` — `{ threshold_1, threshold_2, threshold_3, repeat_after_expiry }`
- `contracts.alerts.test_sent` — `{ recipient_user_id }`
- `contracts.alerts.history_viewed` — `{}`

Vercel Observability runtime logs include `account_id`, `contract_id`, `actor`, `action` per `PLAT-07`.

## 14. Open implementation notes (not blocking spec sign-off)

- Contract `status` is a derived field, not stored. Recompute per request from `vigencia_fim` vs `now()`. Alternative: materialize in a view for filter performance once row counts exceed ~10k — defer to implementation.
- Signal strip numbers (N vencendo, M vencidos, X ativos) should use the same derivation logic. Consider a Postgres view `v_contract_status_counts_by_account`.
- `tenant_contract_alert_config` table may not exist yet — part of the `CNTR-SLIM-02` phase. Spec assumes it exists at implementation time.
- The cron job for `CNTR-SLIM-02` runs daily at `06:00 America/Sao_Paulo` via Vercel Cron + Queue fan-out per `docs/engineering/background-jobs-patterns.md`. Out of scope for this UI spec.
- The shared §3.14 Documents/Contracts table row component needs the `title` field (not present in Documents use). Confirm during implementation whether to extend the existing component or fork — spec assumes extend.
- Bidirectional nav to Supplier Detail §6.4 requires adding a `Ver todos os contratos` link in that section — update the Supplier Detail spec during implementation, not here.
- CSV export endpoint writes streaming response from Server Action; columns match the visible table including supplier CNPJ. LGPD review: CNPJ is public info, OK to export.

## 15. Paper shotgun (output of this session)

Will be created under `G-0 Wonow Screens` as `Contratos · Zip Style` — single artboard at 1440 wide. Both tabs are rendered as separate sections stacked vertically so the design is reviewable in one scroll without needing a live tab interaction. Variant A only (Zip) per user instruction.

Structure of the artboard:
1. Sidebar + Topbar + breadcrumb (consistent with other surfaces).
2. Signal strip.
3. Tab strip (tab 1 active).
4. Tab 1 content (list, filters, action bar).
5. Tab strip (tab 2 active).
6. Tab 2 content (threshold config cards + alerts recent list).
7. Upload modal overlay (rendered as bottom-right callout for reference).

## 16. Mock data (used by Paper shotgun)

```ts
const MOCK_WORKSPACE: ContractWorkspaceViewModel = {
  account_id: 'acc_schulz',
  total_active_count: 18,
  expiring_30d_count: 4,
  expired_count: 2,
  total_count: 24,
  total_active_value_brl: 3_280_000,
  contracts: [
    { id: 'ctr_01', account_id: 'acc_schulz', supplier_id: 'supp_01HABC', supplier_nome_fantasia: 'Itajaí Fundição', supplier_cnpj: '00.000.000/0001-11', title: 'Fornecimento ferro fundido 2025-26', filename: 'Contrato-ItajaiFundicao-2025.pdf', storage_path: 'contracts/acc_schulz/ctr_01.pdf', vigencia_inicio: '2025-07-01', vigencia_fim: '2026-04-18', valor_brl: 720_000, notes: null, status: 'EXPIRANDO_30D', days_until_expiry: 3, source: { type: 'manual_upload' }, uploaded_at: '2025-06-25T09:30:00-03:00', uploaded_by: 'user:rhauane@wonow.company', archived_at: null, archived_by: null, archive_reason: null, previous_contract_id: null },
    { id: 'ctr_02', account_id: 'acc_schulz', supplier_id: 'supp_01HXYZ', supplier_nome_fantasia: 'MVI Metais', supplier_cnpj: '84.683.408/0001-03', title: 'Fornecimento usinagem 2025-26', filename: 'Contrato-MVI-2025-26.pdf', storage_path: 'contracts/acc_schulz/ctr_02.pdf', vigencia_inicio: '2025-07-01', vigencia_fim: '2026-06-30', valor_brl: 480_000, notes: null, status: 'EXPIRANDO_30D', days_until_expiry: 76, source: { type: 'manual_upload' }, uploaded_at: '2025-06-25T09:30:00-03:00', uploaded_by: 'user:rhauane@wonow.company', archived_at: null, archived_by: null, archive_reason: null, previous_contract_id: null },
    { id: 'ctr_03', account_id: 'acc_schulz', supplier_id: 'supp_09MNO', supplier_nome_fantasia: 'Plásticos Jaraguá', supplier_cnpj: '98.765.432/0001-10', title: 'Fornecimento polímeros 2024-25', filename: 'Contrato-PlasticosJ-2024.pdf', storage_path: 'contracts/acc_schulz/ctr_03.pdf', vigencia_inicio: '2024-04-01', vigencia_fim: '2025-03-31', valor_brl: 215_000, notes: null, status: 'EXPIRADO', days_until_expiry: -15, source: { type: 'manual_upload' }, uploaded_at: '2024-03-28T14:12:00-03:00', uploaded_by: 'user:admin@schulz.com.br', archived_at: null, archived_by: null, archive_reason: null, previous_contract_id: null },
    { id: 'ctr_04', account_id: 'acc_schulz', supplier_id: 'supp_11PQR', supplier_nome_fantasia: 'Ferragens Blumenau', supplier_cnpj: '12.345.678/0001-90', title: 'Fornecimento parafusos e fixadores 2026', filename: 'Contrato-Blumenau-2026.pdf', storage_path: 'contracts/acc_schulz/ctr_04.pdf', vigencia_inicio: '2026-01-01', vigencia_fim: '2026-12-31', valor_brl: 95_000, notes: 'Inclui cláusula de reajuste IPCA anual.', status: 'ATIVO', days_until_expiry: 260, source: { type: 'manual_upload' }, uploaded_at: '2025-12-20T10:45:00-03:00', uploaded_by: 'user:rhauane@wonow.company', archived_at: null, archived_by: null, archive_reason: null, previous_contract_id: null },
  ],
  next_cursor: null,
};

const MOCK_CONFIG: ContractAlertConfig = {
  account_id: 'acc_schulz',
  threshold_1_days: 30,
  threshold_2_days: 14,
  threshold_3_days: 7,
  repeat_after_expiry: true,
  updated_at: '2026-04-10T14:00:00-03:00',
  updated_by: 'user:rhauane@wonow.company',
};

const MOCK_ALERTS: ContractAlertEvent[] = [
  { id: 'alr_01', contract_id: 'ctr_01', contract_title: 'Fornecimento ferro fundido 2025-26', supplier_label: 'Itajaí Fundição', dispatched_at: '2026-04-15T06:00:00-03:00', actor: 'cron:contract_expiry', threshold_fired: 'threshold_3', recipient_count: 3, days_until_expiry: 3 },
  { id: 'alr_02', contract_id: 'ctr_01', contract_title: 'Fornecimento ferro fundido 2025-26', supplier_label: 'Itajaí Fundição', dispatched_at: '2026-04-04T06:00:00-03:00', actor: 'cron:contract_expiry', threshold_fired: 'threshold_2', recipient_count: 3, days_until_expiry: 14 },
  { id: 'alr_03', contract_id: 'ctr_03', contract_title: 'Fornecimento polímeros 2024-25', supplier_label: 'Plásticos Jaraguá', dispatched_at: '2026-04-15T06:00:00-03:00', actor: 'cron:contract_expiry', threshold_fired: 'post_expiry', recipient_count: 3, days_until_expiry: -15 },
  { id: 'alr_04', contract_id: 'ctr_02', contract_title: 'Fornecimento usinagem 2025-26', supplier_label: 'MVI Metais', dispatched_at: '2026-03-31T06:00:00-03:00', actor: 'cron:contract_expiry', threshold_fired: 'threshold_1', recipient_count: 3, days_until_expiry: 91 },
];
```

## 17. Verification before sign-off

- [ ] Signal strip renders correct counts from mock data (4 vencendo, 2 vencidos, 18 ativos).
- [ ] Contract list uses §3.14 Documents/Contracts table row with row tint by status.
- [ ] Status badge wording: `Ativo` / `Vence em N dias` / `Vencido` (human language, not `ATIVO` / `EXPIRANDO_30D` / `EXPIRADO` system enums).
- [ ] Upload modal form has all 7 fields (Fornecedor, Título, Arquivo, Vigência início, Vigência fim, Valor, Escopo) with required markers.
- [ ] Renovar modal opens pre-filled with previous contract data.
- [ ] Archive requires `Motivo` textarea.
- [ ] Threshold config shows 3 cards with defaults 30/14/7.
- [ ] Threshold validation enforces monotonic decrease.
- [ ] `Enviar alerta de teste` dropdown lists reviewers and admins.
- [ ] Alertas recentes uses §3.15 Timeline event row with marker dot color by severity.
- [ ] Viewer role does not see tab 2; reviewer sees tab 2 read-only.
- [ ] Bidirectional nav: row `Ver fornecedor` link navigates to Supplier Detail.
- [ ] All copy is `Trans`-wrapped, PT-BR primary, human language.
- [ ] No hardcoded hex outside design system §1 token catalog.
- [ ] Telemetry events follow `PLAT-07` schema.
- [ ] Sidebar structure consistent with Supplier Detail + Compliance Workspace (unified per LD9).

---

*Spec written 2026-04-15. Variant = Zip only (per user instruction). Per-supplier contract surface lives in Supplier Detail §6.4 with bidirectional nav. Ready for user review, then Paper shotgun under G-0.*
