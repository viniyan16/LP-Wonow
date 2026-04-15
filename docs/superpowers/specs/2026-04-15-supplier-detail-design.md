---
title: Supplier Detail / Perfil — Design Spec
date: 2026-04-15
phase: Pass 2 — surface 1 of 5 (queue: Login dropped → Supplier Detail → Compliance Workspace → Contract → Homologation/Docs)
module: MOD 2 Supplier Management (Layer 1 current priority) + reflexos de MOD 1 Compliance / MOD 3 Onboarding / MOD 7 slim Contracts / COMP-DATA-12
status: brainstorming → spec-review
related:
  - .planning/REQUIREMENTS.md
  - docs/superpowers/specs/2026-04-14-supplier-list-design.md (entry point)
  - docs/superpowers/specs/2026-04-14-risk-report-design.md (downstream consumer)
  - docs/superpowers/specs/2026-04-14-workspace-dashboard-design.md (entry point)
  - apps/web/AGENTS.md
  - docs/engineering/architecture-patterns.md
  - docs/engineering/ui-patterns.md
  - .planning/research/BENCHMARK_PARITY.md
benchmarks_canonical:
  - LNK-PROF-01 (Linkana universal supplier profiles) — primary IA reference
  - LNK-COMP-01 (Linkana compliance monitoring) — finding presentation
  - LNK-ONB-01 (Linkana homologação) — link-out target (Homologation Workspace)
  - PIV-RISK-01 (Pivot vendor risk assessment) — split-pane pattern, Pivot variant inspiration
  - ZIP-RISK-01 (Zip vendor due diligence) — Zip variant inspiration
paper_frames_baseline:
  - 1S-0/2H-0 (Linkana Supplier Detail — tabs Painel/Perfil Universal/Informações/Convites/Linha do tempo/Performance) — primary reference
  - 1T-0 (Pivot Screens) — split-pane reference
  - 1U-0 (Zip Screens) — dashboard reference
  - 1R-0 (Makerkit Components) — primitives reuse pool
paper_frames_output:
  - G-0/Supplier Detail · Shotgun (18UK-0) → Variant A · Zip Style (197F-0) + Variant B · Pivot Style (19ER-0)
  - Convention follows team canon (HR-0, 1GT-0, 1JZ-0, 3AY-0): A = Zip (left), B = Pivot (right)
design_system:
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md (companion spec — token catalog + component patterns)
---

# Supplier Detail / Perfil — Design Spec

## 0. Goal

Render a single supplier as a **read-mostly 360° record**. Every signal needed to answer "is this fornecedor ok to use right now?" lives on this screen. Mutating actions are limited to: trigger a re-scan, kick off the Public Info ZIP, enter the Homologation Workspace, edit metadata, and (admin-only) hard lifecycle changes. Homologation queue work itself happens in the Homologation Workspace (surface #5), not here.

## 1. Scope and Anti-scope

### In scope (this surface)

- View the full supplier record: identity, decision, risk, lifecycle, QSA, compliance findings, documents, contracts (slim), timeline, metadata.
- Trigger non-blocking actions: `Re-rodar scan`, `Baixar ZIP público`, `Editar metadados` (admin), open the Homologation Workspace, destructive admin actions (`Bloquear manualmente`, `Arquivar`).
- Honor `SUPP-07` source transparency at section + exception level, and `COMP-DATA-12` QSA cross-reference at banner + chip level.

### Out of scope (lives elsewhere)

- Homologation checklist editing, reviewer queue, supplier-side qualification forms → **Homologation Workspace** (`MOD 3`, surface #5)
- Contract upload form, expiry cron config → **Contract** (surface #4 in our queue, `MOD 7 slim`)
- Risk Report PDF assembly → **Risk Report** (`COMP-RPT-01`, existing Pass 1 spec)
- Multi-supplier batch operations (re-scan all, bulk download) → **Supplier List** (existing Pass 1 spec)
- Compliance Rules Engine config / threshold tuning → **Compliance Workspace** (surface #3 in our queue)

## 2. Routing

```
/home/[account]/suppliers/[supplier_id]
```

- Server Component (Server Component Read pattern). RLS-first via `getSupabaseServerClient()`.
- `account` = team account slug. `supplier_id` = UUID.
- Permission: `viewer` reads; `reviewer` triggers `Re-rodar scan`, opens Homologation, uploads docs/contracts; `admin` edits metadata + destructive actions. Enforced via `@kit/policies` and shown via UI gating (hidden, not disabled).
- Role-aware UI gating — hidden, not disabled. Not-permitted rows / actions are filtered server-side before render.

## 3. Two variants (shotgun)

Both variants render the same data and expose the same actions. They diverge in archetype, hero hierarchy, and risk visualization.

| Eixo | Variant A · Zip Style | Variant B · Pivot Style |
|---|---|---|
| **Archetype** | Dashboard-in-profile: hero full-width + 2×3 grid of expandable cards | Split-pane: left rail sticky ficha + right pane tabbed feed |
| **Hero identity** | Decision-first (decision label + risk score dominam, nome secundário) | Identity-first (logo + nome dominam, decision is a badge) |
| **Risk score** | Donut gauge (numeric center, severity ring) | Horizontal bar with tenant-configured threshold markers |
| **Sticky behavior** | Hero scrolls away; cards manage their own headers | Left rail stays sticky on scroll |
| **Edit metadados** | Pencil icon inline in the Metadata card header (admin-visible) | Ghost button in the action stack (admin-visible) |
| **Action layout** | Horizontal action bar directly below the hero | Vertical stack inside the left rail |
| **Primary CTA logic** | `Re-rodar scan` is always the primary; `Abrir homologação` sits next to it as filled secondary | `Abrir homologação` becomes the primary filled button when `lifecycle === 'REVIEW'`; otherwise `Re-rodar scan` is primary |

**Why two variants:** the two archetypes fit two genuinely different mental models. Zip (A) fits a viewer who entered from search or dashboard and needs the verdict immediately — the hero answers "is it ok?" before anything else. Pivot (B) fits a reviewer who entered from a queue and already knows who they are looking at — context is permanent in the rail, drilling is the work.

**Visual baseline:** both variants render against the Vercel/shadcn token set documented in `docs/superpowers/specs/2026-04-15-wonow-design-system.md` — `bg #fcfcfc`, `card #ffffff`, `border #e4e4e4`, `primary #000000`, `destructive #e54b4f`, `chart-1 #ffae04` (warn), `chart-2 #2d62ef` (info), with Wonow severity extensions for compliance UX (`success #15803d`, severity bg/border families). No bespoke palette outside that catalog.

## 4. Section catalog (shared IA)

Both variants render these sections. Pivot puts them in tabs on the right pane; Zip puts each in a card in the 2×3 grid.

| # | Section | Source requirement | Notes |
|---|---|---|---|
| 1 | Compliance findings | `MOD 1` (`COMP-RULE-02/03/05`) + `COMP-DATA-11` + `COMP-ERR-01` | Severity-grouped, source badge inline |
| 2 | QSA | `COMP-DATA-06` + `COMP-DATA-12` | Banner on overlap, PEP + overlap chips inline |
| 3 | Documentos | `ONBD-02` | Table with expiry tracking |
| 4 | Contratos (slim) | `CNTR-SLIM-01/02/03` | Reuses Documentos table component |
| 5 | Timeline | `SUPP-03` + `COMP-AUD-01` | Two-tier: Destaques + full filterable log |
| 6 | Metadata | `SUPP-01` + `COMP-DATA-07` + `SUPP-07` | Section header carries dominant source |

Pivot (B) tab order: `Compliance · QSA · Documentos · Contratos · Timeline · Metadata`. Default tab = `Compliance`.

Zip (A) card grid order (row-major):
```
[ Compliance ][ QSA       ][ Documentos ]
[ Contratos  ][ Timeline   ][ Metadata   ]
```
Each card is independently expandable; default state shows summary with a "ver tudo" expander that pushes the card to full-height.

## 5. Hero spec

### 5.1 Variant B · Pivot — left rail (sticky, width 320px)

Vertical order top-to-bottom:

1. **Avatar block** — supplier logo (40×40 rounded square; fallback = inicials over neutral fill) + nome fantasia (Geist 18, weight 600) + razão social (Geist 13, muted) + CNPJ formatado (Geist Mono 12, with copy icon).
2. **Chips row** — `UF` · `CNAE` · `Porte` · `Regime tributário` (`Simples` / `LR` / `LP` / `MEI`) · `Lifecycle` (`PENDING` / `CHECKING` / `ACTIVE` / `REVIEW` / `BLOCKED` / `ARCHIVED`). Wrap row.
3. **Decision badge** — `APROVADO` (verde) / `EM REVISÃO` (âmbar) / `REPROVADO` (vermelho). Single-line uppercase, weight 600, background tinted from decision color, foreground full color.
4. **Risk score visualization** — horizontal bar:
   - Track 0–100, full width of rail (~320px after padding).
   - Filled portion uses tier color (green ≤30 / amber 31–70 / red ≥71 — defaults; tenant-configurable per `COMP-RULE-04`).
   - Threshold markers as vertical ticks at the tenant `flag_threshold` and `reject_threshold` values.
   - Numeric label: `{score}/100` to the right of the bar; secondary line: `Confiança · {confidence × 100}%` (Geist 11 muted).
5. **Action stack** (vertical, full width, 8px gap):
   - `Re-rodar scan` — primary filled, opens scope-picker modal.
   - `Abrir homologação` — outline by default; **becomes primary filled when `lifecycle === 'REVIEW'`** (context-aware).
   - `Baixar ZIP público` — outline.
   - `Editar metadados` — ghost (admin-visible).
   - `⋯ More` — dropdown with `Bloquear manualmente`, `Arquivar` (admin-visible, destructive variant, confirm dialog required).
6. **Last verified line** — `Última verificação · {relativeTime}` + a tooltip with absolute timestamp + actor (`automatic_fetch` / `manual_trigger:user_name`).

### 5.2 Variant A · Zip — full-width hero (height ~280px, no sticky)

Top row (left→right): logo 56×56, then a 2-line stack `nome fantasia` (Geist 16) + `razão social` (Geist 12 muted), then on the right: decision label `APROVADO` / `EM REVISÃO` / `REPROVADO` rendered at Geist 32 weight 600 in tier color, with risk score donut (96×96, numeric `{score}` centered, ring filled by tier color, severity legend below).

Middle row: chip cluster `CNPJ` · `UF` · `CNAE` · `Porte` · `Regime` · `Lifecycle` · `Última verificação · {relativeTime}`. Geist 12.

Bottom row: action bar (horizontal, ~12px gap):
- `Re-rodar scan` (primary filled)
- `Abrir homologação` (filled secondary)
- `Baixar ZIP público` (outline)
- `⋯ More` (icon dropdown — admin-visible: `Bloquear manualmente`, `Arquivar`)

Note: `Editar metadados` is **not** in this dropdown in Zip. The Metadata card itself carries a pencil icon affordance (see §6.6), so the action lives where the data lives. This is the deliberate divergence from Pivot, where `Editar metadados` is a ghost button inside the unified action stack.

## 6. Section spec (shared)

### 6.1 Compliance findings (`MOD 1`)

**Header**:
- Summary chip row: `2 REJECT · 4 FLAG · 1 DATA_UNAVAILABLE · 6 PASSED` (counts color-coded by severity).
- Filter dropdown: `Fonte: [todas ▾]` — multi-select `BigDataCorp`, `CEIS`, `CNEP`, `Receita`, `TST`, `OFAC`, `SERPRO`. Persists in URL `?source=...`.

**Body** — collapsible severity sections, default state:

| Severity | Default | Color |
|---|---|---|
| `REJECT` | expanded | red |
| `FLAG` | expanded | amber |
| `DATA_UNAVAILABLE` | expanded | neutral |
| `PASSED` | collapsed | green |

Each finding row contains:
- **Rule ID + label** (e.g., `R002 · CEIS sancionado`)
- **Severity chip**
- **Source badge** (`SUPP-07` taxonomy: `Consulta automática` / `Upload manual` / `Portal do fornecedor` / `Scraper`)
- **Evidence** — a one-line summary; expandable card reveals raw response excerpt + link out (e.g., portal Transparência URL for CEIS hit)
- **Timestamp** of the check
- **Rule version** (`rule_version` short hash, tooltip shows full hash) — supports `COMP-AUD-01` reproducibility.

`DATA_UNAVAILABLE` rows show source + reason (`scraper_layout_change`, `rate_limit`, `timeout`, etc) and explicitly state "Esta verificação **não rodou**. Não interprete como aprovação." This wording is canonical and enforces `COMP-ERR-01` (no silent fallback to PASSED).

### 6.2 QSA (`COMP-DATA-06` + `COMP-DATA-12`)

**Banner (only when overlap exists)** — full-width within section:
- Icon: warning amber.
- Title: `2 sócios em comum com fornecedores existentes`
- Body line: `{socio_a} também está em {fornecedor_x_razao_social} ({lifecycle}). {socio_b} também está em {fornecedor_y_razao_social} ({lifecycle}).`
- Link: `Ver detalhes →` opens the linked supplier in a new tab.

**Body** — table with columns:
- Nome (sócio/administrador)
- Documento (CPF mascarado parcialmente — LGPD per `PLAT-06`)
- Cargo / Tipo
- Participação % (when available)
- Ingresso (data)
- Chips: `PEP` (when `is_pep === true`), `↗ {fornecedor_razao_social}` (when overlap finding refers to this socio — chip is clickable, opens the linked supplier).

Empty-state when `qsa.length === 0`: `QSA não disponível` + source explanation if `DATA_UNAVAILABLE` (e.g., "Receita não retornou QSA — re-rode o scan").

### 6.3 Documentos (`ONBD-02`)

Header right-aligned button: `+ Upload documento` (reviewer-visible).

Table columns:
- Tipo (`CND Trabalhista` / `CND Federal` / `CRF FGTS` / `Seguro` / `Licença ANVISA` / `Licença NR` / `Licença MAPA` / `Outro`)
- Nome do arquivo
- Vencimento (data formatada `dd/MM/yyyy`)
- Status (`Vigente` verde / `Vence em N dias` âmbar quando `≤30d` / `Vencido` vermelho)
- Source badge (per row — most rows say `Upload manual`; future Portal do fornecedor uploads will say `Portal do fornecedor`)
- Ações (icon group: `Download` / `Substituir` / `Remover` — last two reviewer-only)

Empty state: `Nenhum documento` + CTA `Upload primeiro documento`.

### 6.4 Contratos slim (`CNTR-SLIM-01/02/03`)

Reuses the Documentos table component with these column adaptations:
- Tipo → fixed label `Contrato`
- Nome do arquivo → contract title (user-supplied during upload)
- Vencimento → `vigência_fim`
- Status → `Ativo` / `Vence em N dias` / `Vencido` (`CNTR-SLIM-03` badge)
- Extra column: `Valor` (BRL formatted)
- Source → almost always `Upload manual` in slim scope

Header right-aligned button: `+ Upload contrato`.

`CNTR-SLIM-02` daily expiry alerts emit from cron — they are **not** triggered from this UI; this UI just renders the resulting status.

### 6.5 Timeline (`SUPP-03` + `COMP-AUD-01`)

**Two-tier** layout:

**Top: Destaques** — pinned card showing the last 5–10 *significant* events. Significant = decision change, lifecycle transition, new REJECT finding, document expired, manual override, contract expired/renewed.

**Below: Full log** — scrollable, reverse-chronological, with filter chips:
- `Scans` · `Decisões` · `Documentos` · `Contratos` · `Edições` · `Reviewer actions`
- Multi-select; persists in URL `?eventTypes=...`.

Each event row:
- Icon by event type
- Timestamp (relative + absolute on tooltip)
- Actor (`automatic_fetch` / `cron:contract_expiry` / `user:rhauane@wonow.company` / `system`)
- Description (one-line, derived from event payload via i18n key per event type)
- Optional: expandable JSON payload (admin-only, behind `Ver evento bruto` toggle — useful for support and audit)

### 6.6 Metadata (`SUPP-01` + `COMP-DATA-07` + `SUPP-07`)

Section header line: `Consulta automática · BigDataCorp · Atualizado há 2h` (dominant source pattern from `SUPP-07`).

Body — definition list (label / value pairs):
- Razão social
- Nome fantasia
- CNPJ
- Inscrição estadual
- Inscrição municipal
- CNAE primário + descrição
- CNAEs secundários (chips)
- UF · Cidade
- Endereço
- Porte (`MEI` / `ME` / `EPP` / `Demais`)
- Regime tributário (`COMP-DATA-07`)
- Capital social (BRL)
- Data de abertura (+ idade da empresa)

Per-row `Override manual` badge appears next to any value that diverges from the dominant source — clicking the badge shows actor + timestamp + previous value (drives audit trail per `COMP-AUD-01`).

In Zip: pencil icon next to the section header opens an inline edit form (admin-only). In Pivot: the action stack `Editar metadados` opens a drawer over the right pane with the same form.

## 7. Interactions

### 7.1 Re-rodar scan (modal)

Trigger: action button.

Modal content:
- Title: `Re-rodar verificação de compliance`
- Subtitle: `Selecione as fontes a consultar`
- Checkbox list (default all checked): `BigDataCorp` (R$0,02-0,07/consulta) · `CEIS/CNEP` (grátis, scraper) · `Receita Federal` (grátis) · `TST` (grátis) · `OFAC` (grátis) · `SERPRO` (somente clientes regulados, oculto se tenant não tem flag).
- Cost preview (when BigDataCorp is checked): `Custo estimado · R$ {amount}` — read from a per-tenant config.
- Buttons: `Cancelar` (ghost) / `Re-rodar` (primary, disabled when zero sources selected).

Submit: `authActionClient` `rerunComplianceScanAction({ supplierId, sources })`. Enqueues a `COMP-WF-01` unit. Toast on success: `Verificação enfileirada. Você verá o resultado no histórico.`

Idempotency: action key includes `supplier_id` + sources hash + 5-min window (Upstash idempotency per `COMP-WF-03`).

### 7.2 Baixar ZIP público

Trigger: action button. No modal.

Action: `authActionClient` `requestPublicInfoZipAction({ supplierId })` → enqueues a `SUPP-08` Vercel Queue job. Toast: `Pacote em geração. Você receberá um email com o link em até 10 min.`

Email contains a signed download URL (Supabase signed URL, 24h TTL) per `PLAT-06` retention rules.

### 7.3 Abrir homologação

Trigger: action button (or sidebar item). No modal.

Navigation: `router.push('/home/[account]/onboarding/[supplier_id]')` — opens the Homologation Workspace (surface #5 in queue) with this supplier preselected.

If `lifecycle === 'ARCHIVED'`, button is hidden — archived suppliers don't enter homologation.

### 7.4 Editar metadados

Trigger: action stack ghost button (Pivot) or pencil icon in Metadata card (Zip).

Pivot: opens a drawer (right slide-in, 480px wide) over the right pane.
Zip: replaces the Metadata card body with an inline edit form.

Form fields: same as Section 6.6 body (read-only fields like CNPJ are disabled). On submit: `authActionClient` `updateSupplierMetadataAction({ supplierId, patch })` → records each field-level diff in `audit_log` with `actor=user:{id}`, `source_override=true`. UI immediately re-renders Metadata section with `Override manual` badges.

### 7.5 Bloquear manualmente / Arquivar

Trigger: `⋯ More` dropdown. Admin-only — server-side filtered, also UI-hidden for non-admins.

Confirm dialog (shadcn `AlertDialog`):
- Title: `Bloquear fornecedor manualmente?` / `Arquivar fornecedor?`
- Body: `Esta ação é registrada no audit log e dispara alerta para todos reviewers (SUPP-06).`
- Inputs: `Motivo` (textarea, required) — recorded in audit_log.
- Buttons: `Cancelar` / `Confirmar` (destructive variant).

On submit: `authActionClient` `transitionSupplierLifecycleAction({ supplierId, target: 'BLOCKED' | 'ARCHIVED', reason })`. Pulls the lifecycle state machine (`SUPP-05`) on the server.

## 8. Data contracts (TypeScript)

```ts
// packages/features/suppliers/src/types.ts (sketch)

type Decision = 'APPROVED' | 'REJECTED' | 'REVIEW_REQUIRED';
type Lifecycle = 'PENDING' | 'CHECKING' | 'ACTIVE' | 'REVIEW' | 'BLOCKED' | 'ARCHIVED';
type Severity = 'REJECT' | 'FLAG' | 'DATA_UNAVAILABLE' | 'PASSED';
type SourceType =
  | 'automatic_fetch'   // → SUPP-07 badge "Consulta automática"
  | 'manual_upload'     // → "Upload manual"
  | 'supplier_provided' // → "Portal do fornecedor"
  | 'scraper';          // → "Scraper"

type DataProviderSource =
  | 'bigdatacorp' | 'ceis' | 'cnep' | 'receita' | 'tst' | 'ofac' | 'serpro';

interface SupplierDetailViewModel {
  id: string;
  account_id: string;
  cnpj: string;
  razao_social: string;
  nome_fantasia: string | null;
  logo_url: string | null;
  uf: string;
  cnae_primary: { code: string; description: string };
  cnae_secondary: Array<{ code: string; description: string }>;
  porte: 'MEI' | 'ME' | 'EPP' | 'DEMAIS';
  regime_tributario: 'SN' | 'LR' | 'LP' | 'MEI' | 'UNKNOWN';
  capital_social_brl: number | null;
  opened_at: string | null;
  decision: { value: Decision; confidence: number; computed_at: string };
  risk: {
    score: number;                    // 0-100
    flag_threshold: number;           // tenant config
    reject_threshold: number;         // tenant config
  };
  lifecycle: Lifecycle;
  last_verified_at: string;
  last_verified_actor: string;        // 'automatic_fetch' | 'cron:...' | 'user:{id}'
  metadata_source_dominant: { type: SourceType; provider: DataProviderSource | null; updated_at: string };
  metadata_overrides: Array<{ field: string; actor: string; previous_value: unknown; updated_at: string }>;
  findings: ComplianceFinding[];
  qsa: QsaMember[];
  qsa_overlap: Array<{ socio_id: string; linked_supplier_id: string; linked_supplier_label: string; linked_supplier_lifecycle: Lifecycle }>;
  documents: SupplierDocument[];
  contracts: SupplierContractSlim[];
  timeline_highlights: TimelineEvent[];
  // Full timeline is paginated — fetched separately by the timeline section.
}

interface ComplianceFinding {
  rule_id: string;        // R001..R004 (REJECT) / F001..F007 (FLAG)
  rule_label: string;     // i18n key resolved server-side
  severity: Severity;
  source: { type: SourceType; provider: DataProviderSource };
  evidence_summary: string;
  evidence_raw_excerpt: string | null;     // truncated; full payload behind admin-only audit page
  evidence_external_url: string | null;
  checked_at: string;
  rule_version: string;   // short hash
}

interface QsaMember {
  socio_id: string;
  name: string;
  cpf_masked: string;     // LGPD: only last 4 digits visible per PLAT-06
  role: string;
  participation_pct: number | null;
  joined_at: string | null;
  is_pep: boolean;
}

interface SupplierDocument {
  id: string;
  type: string;           // i18n key
  filename: string;
  expires_at: string | null;
  status: 'VIGENTE' | 'VENCE_EM_30D' | 'VENCIDO' | 'SEM_VENCIMENTO';
  source: { type: SourceType };
  uploaded_at: string;
  uploaded_by: string;
}

interface SupplierContractSlim {
  id: string;
  title: string;
  filename: string;
  vigencia_inicio: string;
  vigencia_fim: string;
  status: 'ATIVO' | 'EXPIRANDO_30D' | 'EXPIRADO';
  valor_brl: number;
  source: { type: SourceType };
  uploaded_at: string;
  uploaded_by: string;
}

interface TimelineEvent {
  id: string;
  type: 'scan' | 'decision_change' | 'lifecycle_change' | 'document_upload' | 'document_expired' |
        'contract_upload' | 'contract_expired' | 'metadata_override' | 'reviewer_action' | 'manual_block' | 'archive';
  occurred_at: string;
  actor: string;
  summary: string;        // i18n key + values
  payload?: unknown;      // admin-only, lazy-loaded
  is_highlight: boolean;  // drives the Destaques tier
}
```

## 9. Component reuse map

| Component | Source | Used in |
|---|---|---|
| Decision badge | `@kit/ui/badge` (extended) | Hero (both variants), Compliance findings rows, QSA overlap chip |
| Severity chip | `@kit/ui/badge` | Compliance findings, summary chip row |
| Source badge (`SUPP-07`) | new in `packages/features/suppliers/src/components/source-badge.tsx` | Compliance row, Metadata header, Documents/Contracts row |
| Risk bar (Pivot) | new — `risk-bar.tsx` | Pivot hero |
| Risk donut (Zip) | new — `risk-donut.tsx` | Zip hero |
| Action stack / action bar | `@kit/ui/button` + composition | Hero (both variants) |
| Re-scan modal | `@kit/ui/dialog` + scope picker | Triggered by `Re-rodar scan` |
| Confirm destructive dialog | `@kit/ui/alert-dialog` | `Bloquear`, `Arquivar` |
| Documentos table | new — `expiring-files-table.tsx` | Documentos + Contratos sections |
| Timeline list | new — `timeline-feed.tsx` | Timeline section |
| Metadata definition list | `@kit/ui` + new wrapper | Metadata section |

`SUPP-07` source badge taxonomy lives in a single i18n namespace (`suppliers.sourceBadges`) and a single component to guarantee uniformity across surfaces.

## 10. Loading and empty states

- **Page loading** — Server Component renders skeleton blocks for hero (left rail / hero) + each tab/card (shimmer rows). No client-side waterfall.
- **Section empty states** — each section has its own empty-state copy (PT-BR via `Trans`).
- **Section loading after action** — `Re-rodar scan` and `Editar metadados` use optimistic UI on the affected section while the server reconciles.
- **DATA_UNAVAILABLE** — section continues to render but shows a banner explaining which provider failed and offering `Re-rodar verificação` as inline CTA.

## 11. Error handling

- 404 (supplier not in this account) — `notFound()` from Server Component, custom 404 page.
- 403 (user lacks permission to view) — handled by RLS; surfaces as 404 (anti-enumeration).
- Action submission errors — toast with translated message; full error logged to PostHog with `account_id` + `supplier_id` + `action` per `PLAT-07` observability schema.
- `Re-rodar scan` partial failure (some sources OK, some `DATA_UNAVAILABLE`) — UI updates per source; the page reflects the new mixed state without forcing a full re-fetch.

## 12. Accessibility and i18n

- All copy via `Trans`; PT-BR primary, EN fallback only as enterprise-future surface.
- All interactive controls focus-ringed; `aria-live` polite region announces toast results.
- Risk bar / donut: numeric value is the primary signal; color is *enhancement*, not the only carrier (severity is also stated in the decision badge text).
- Tab keys on Pivot tabs follow `role="tablist"` semantics (Base UI Tabs).
- LGPD per `PLAT-06`: CPFs masked, raw provider payloads admin-gated, audit log preserves full context server-side.

## 13. Telemetry (`PLAT-07`)

PostHog events to emit on this surface:

- `supplier.detail.viewed` — `{ supplier_id, decision, lifecycle, risk_score_band }`
- `supplier.detail.action` — `{ supplier_id, action: 'rerun_scan' | 'open_homologation' | 'download_zip' | 'edit_metadata' | 'block' | 'archive' }`
- `supplier.detail.tab_changed` (Pivot only) — `{ supplier_id, tab }`
- `supplier.detail.card_expanded` (Zip only) — `{ supplier_id, card }`
- `supplier.detail.timeline_filter_used` — `{ supplier_id, types[] }`
- `supplier.detail.findings_filter_used` — `{ supplier_id, sources[] }`
- `supplier.detail.qsa_overlap_followed` — `{ supplier_id, linked_supplier_id }` (impact metric for `COMP-DATA-12`)

Vercel Observability runtime logs include `account_id`, `supplier_id`, `cnpj` (hashed for log), `actor`, `workflow_id` per `PLAT-07`.

## 14. Open implementation notes (not blocking spec sign-off)

- Risk bar/donut components live in `packages/ui/src/wonow/risk-*` so Risk Report and Workspace Dashboard can reuse them.
- Source badge component pre-locks the SUPP-07 taxonomy — Risk Report (existing Pass 1 spec) and Supplier List (existing Pass 1 spec) should converge on this same component when their next pass lands.
- The Metadata edit drawer (Pivot) and inline edit (Zip) share the same form composition; only the container differs.
- `qsa_overlap_with_existing_supplier` finding generation is server-side (compliance pipeline). UI only renders the result; no client-side cross-reference.

## 15. Paper shotgun (output of this commit)

Created under `G-0 Wonow Screens` as a new shotgun group `Supplier Detail · Shotgun` (`18UK-0`), mirroring the existing pattern of the other 4 Pass 1 shotguns and following the team's A=Zip / B=Pivot convention:

- **Variant A · Zip Style** (`197F-0`, 1440 wide) — full-width hero (decision-first), 2×3 card grid below. Uses Vercel/shadcn baseline palette + Wonow severity extensions.
- **Variant B · Pivot Style** (`19ER-0`, 1440 wide) — split-pane: left rail sticky ficha, right pane tabbed feed, default tab Compliance. Same palette as A.

Both variants render the same mock supplier so they can be compared side-by-side. Mock data follows the model contract in §8. Components reference `docs/superpowers/specs/2026-04-15-wonow-design-system.md` for token usage.

## 16. Mock supplier (used by Paper shotgun and component stories)

```ts
const MOCK_SUPPLIER: SupplierDetailViewModel = {
  id: 'supp_01HXYZ',
  account_id: 'acc_schulz',
  cnpj: '84.683.408/0001-03',
  razao_social: 'Metalúrgica Vale do Itajaí Ltda',
  nome_fantasia: 'MVI Metais',
  logo_url: null,
  uf: 'SC',
  cnae_primary: { code: '24.51-2-00', description: 'Fundição de ferro e aço' },
  cnae_secondary: [{ code: '25.39-0-01', description: 'Serviços de usinagem' }],
  porte: 'EPP',
  regime_tributario: 'LR',
  capital_social_brl: 1_200_000,
  opened_at: '2014-03-12',
  decision: { value: 'REVIEW_REQUIRED', confidence: 0.62, computed_at: '2026-04-15T11:24:00-03:00' },
  risk: { score: 68, flag_threshold: 30, reject_threshold: 71 },
  lifecycle: 'REVIEW',
  last_verified_at: '2026-04-15T11:24:00-03:00',
  last_verified_actor: 'automatic_fetch',
  metadata_source_dominant: { type: 'automatic_fetch', provider: 'bigdatacorp', updated_at: '2026-04-15T09:01:00-03:00' },
  metadata_overrides: [
    { field: 'nome_fantasia', actor: 'user:rhauane@wonow.company', previous_value: 'MVI', updated_at: '2026-04-10T17:42:00-03:00' },
  ],
  findings: [
    { rule_id: 'R002', rule_label: 'CEIS sancionado', severity: 'REJECT', source: { type: 'scraper', provider: 'ceis' }, evidence_summary: 'Sanção: Inidoneidade · Órgão: TCU · 2024-11', evidence_raw_excerpt: '…', evidence_external_url: 'https://portaldatransparencia.gov.br/...', checked_at: '2026-04-15T11:24:00-03:00', rule_version: 'a1b2c3d' },
    { rule_id: 'F004', rule_label: 'Processos judiciais > limite', severity: 'FLAG', source: { type: 'automatic_fetch', provider: 'bigdatacorp' }, evidence_summary: '12 processos ativos (limite tenant: 5)', evidence_raw_excerpt: null, evidence_external_url: null, checked_at: '2026-04-15T11:24:00-03:00', rule_version: 'a1b2c3d' },
    { rule_id: 'F006', rule_label: 'Empresa < 12 meses', severity: 'PASSED', source: { type: 'automatic_fetch', provider: 'receita' }, evidence_summary: 'Aberta em 2014', evidence_raw_excerpt: null, evidence_external_url: null, checked_at: '2026-04-15T11:24:00-03:00', rule_version: 'a1b2c3d' },
    { rule_id: 'F002', rule_label: 'CND vencida', severity: 'DATA_UNAVAILABLE', source: { type: 'scraper', provider: 'tst' }, evidence_summary: 'Scraper TST falhou (layout_change). Re-rode a verificação.', evidence_raw_excerpt: null, evidence_external_url: null, checked_at: '2026-04-15T11:23:00-03:00', rule_version: 'a1b2c3d' },
  ],
  qsa: [
    { socio_id: 'soc_1', name: 'Carlos Henrique Vidal', cpf_masked: '***.***.***-42', role: 'Sócio-administrador', participation_pct: 60, joined_at: '2014-03-12', is_pep: false },
    { socio_id: 'soc_2', name: 'Marcia Vidal', cpf_masked: '***.***.***-19', role: 'Sócia', participation_pct: 40, joined_at: '2014-03-12', is_pep: false },
  ],
  qsa_overlap: [
    { socio_id: 'soc_1', linked_supplier_id: 'supp_01HABC', linked_supplier_label: 'Itajaí Fundição S.A.', linked_supplier_lifecycle: 'BLOCKED' },
  ],
  documents: [
    { id: 'doc_1', type: 'CND_TRABALHISTA', filename: 'CND-Trab-2026.pdf', expires_at: '2026-05-10', status: 'VENCE_EM_30D', source: { type: 'manual_upload' }, uploaded_at: '2026-02-10T10:00:00-03:00', uploaded_by: 'user:rhauane@wonow.company' },
    { id: 'doc_2', type: 'CRF_FGTS', filename: 'CRF-2025.pdf', expires_at: '2025-12-30', status: 'VENCIDO', source: { type: 'manual_upload' }, uploaded_at: '2025-09-30T14:00:00-03:00', uploaded_by: 'user:rhauane@wonow.company' },
  ],
  contracts: [
    { id: 'ctr_1', title: 'Fornecimento usinagem 2025-26', filename: 'Contrato-MVI-2025-26.pdf', vigencia_inicio: '2025-07-01', vigencia_fim: '2026-06-30', status: 'EXPIRANDO_30D', valor_brl: 480_000, source: { type: 'manual_upload' }, uploaded_at: '2025-06-25T09:30:00-03:00', uploaded_by: 'user:rhauane@wonow.company' },
  ],
  timeline_highlights: [
    { id: 'evt_1', type: 'decision_change', occurred_at: '2026-04-15T11:24:00-03:00', actor: 'automatic_fetch', summary: 'Decisão alterada para EM REVISÃO (R002 CEIS sancionado disparou)', is_highlight: true },
    { id: 'evt_2', type: 'lifecycle_change', occurred_at: '2026-04-15T11:24:30-03:00', actor: 'system', summary: 'Lifecycle ACTIVE → REVIEW', is_highlight: true },
    { id: 'evt_3', type: 'document_expired', occurred_at: '2026-04-01T00:00:00-03:00', actor: 'cron:document_expiry', summary: 'CRF FGTS venceu', is_highlight: true },
  ],
};
```

## 17. Verification before sign-off

- [ ] Both variants render with the mock supplier above.
- [ ] Pivot risk bar respects tenant thresholds; markers visible.
- [ ] Zip donut score color matches risk band.
- [ ] QSA banner appears when `qsa_overlap.length > 0`; chip on `soc_1` clickable.
- [ ] DATA_UNAVAILABLE finding row is visually distinct from PASSED.
- [ ] Source badge appears in Compliance row, Metadata header, Documents row.
- [ ] `Abrir homologação` is filled-primary in Pivot when `lifecycle === REVIEW`.
- [ ] Admin-only actions (`Editar metadados`, `Bloquear`, `Arquivar`) hidden from non-admin roles in storybook.
- [ ] Re-scan modal lists all 7 sources; cost preview updates with selection.
- [ ] All copy is `Trans`-wrapped.

---

*Spec written 2026-04-15. Ready for user review. After approval, the next step is to invoke `superpowers:writing-plans` to draft the implementation plan for the components listed in §9.*
