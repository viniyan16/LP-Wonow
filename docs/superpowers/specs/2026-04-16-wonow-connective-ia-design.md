---
title: Wonow Connective IA — Workflow Spine + Module Appendix
date: 2026-04-16
phase: Pass 2 — connective meta-spec (binds existing surface specs + defines navigation, workflow concept, gap-resolutions)
status: brainstorming → spec-review
scope: design-only (Paper MCP output) — no backend work, no canon update inside this spec
owners:
  - product-design
related:
  - docs/superpowers/specs/2026-04-15-wonow-design-system.md (token + component contract — DO NOT duplicate here)
  - docs/superpowers/specs/2026-04-15-supplier-detail-design.md (Pass 2, committed)
  - docs/superpowers/specs/2026-04-15-compliance-workspace-design.md (Pass 2, untracked)
  - docs/superpowers/specs/2026-04-15-contract-workspace-design.md (Pass 2, untracked)
  - docs/superpowers/specs/2026-04-15-homologation-workspace-design.md (Pass 2, untracked)
  - docs/superpowers/specs/2026-04-14-workspace-dashboard-design.md (Pass 1 — superseded by §2.1 here for MOD 5-design-only landing)
  - docs/superpowers/specs/2026-04-14-supplier-list-design.md (Pass 1 — kept, anchored at §2.6.1)
  - docs/superpowers/specs/2026-04-14-requests-design.md (Pass 1 — kept, anchored at §2.2; MOD 5 positioning clarified)
  - docs/superpowers/specs/2026-04-14-risk-report-design.md (Pass 1 — kept, anchored at §2.10)
  - .planning/REQUIREMENTS.md
  - .planning/PROJECT.md
  - .planning/research/BENCHMARK_PARITY.md
  - .planning/research/BENCHMARK_COMPARISON.md
canon_posture:
  - Current build remains supplier-first Layer 1 per `.planning/REQUIREMENTS.md`.
  - MOD 5 stays "later inside Layer 1" in canon. This spec designs MOD 5 UI in Paper for visibility only — no REQUIREMENTS.md or PROJECT.md change is performed here.
  - Pass 1 Dashboard (`2026-04-14-workspace-dashboard-design.md`) carried DIVERGENCIA-SUPPLIER-FIRST. This spec does not reverse that; it clarifies that the P2P landing is MOD 5-design-only and the supplier-first work lives in the Fornecedores workspace container (§2.6).
benchmarks_canonical:
  - ZIP-INTAKE-01, ZIP-PROC-01 (intake-to-procure, intake-to-pay) — primary reference for MOD 5 design-only scope
  - ZIP-RISK-01 (vendor due diligence) — reference for supplier workflow stages
  - ZIP-OBS-01 (audit/visibility) — reference for cross-surface chronology
  - LNK-SRM-01, LNK-PROF-01, LNK-COMP-01, LNK-ONB-01 (Linkana SRM, profiles, compliance, onboarding) — primary for supplier-first workspace
  - PIV-INTAKE-01, PIV-APPROVAL-01, PIV-CONTRACT-01, PIV-RENEW-01 (Pivot intake, approvals, contracts, renewals) — reference for table-dense surfaces + approval DAG pattern
paper_frames_referenced:
  - 77-0 (Zip I2Procure Section — 83 frames)
  - 7A-0 (Intake form mid-flow — LATER-MOD5)
  - 7H-0 (Approval routing DAG — LATER-MOD5, canonical pattern for Pedido Detail)
  - 7O-0 (Vendor onboarding tracking — NOW-PATTERN)
  - 7W-0 (Audit trail with actor attribution — NOW-PATTERN)
  - 8A-0 (Zip P2P Section — 146 frames)
  - 8K-0 (Progressive disclosure intake — LATER-MOD5)
  - 8Z-0 (Audit trail chronological — NOW-PATTERN)
  - 2R17-0 (Zip Control-Tower Workspace Dashboard variant — archived reference)
  - 18UK-0 (Supplier Detail · Shotgun — existing)
  - 1GT-0 (Supplier List — existing)
  - 1DCV-0 (Compliance Workspace · Shotgun — existing)
paper_frames_output:
  - G-0/Início P2P · Zip-style (new) — MOD 5 design-only landing
  - G-0/Pedidos List (new) — MOD 5 design-only list
  - G-0/Novo Pedido Wizard (new) — MOD 5 design-only multi-step form
  - G-0/Pedido Detail + DAG (new) — MOD 5 design-only with per-request DAG
  - G-0/Novo Fornecedor (new) — CNPJ auto-fetch + CSV + invite-stub
  - G-0/Homologação · Zip-only (existing spec) — render
  - G-0/Contratos · Zip-only (existing spec) — render
  - G-0/Compliance Workspace · Shotgun (existing spec) — already rendered (1DCV-0)
  - G-0/Risk Reports Index (new) — cross-supplier report index
---

# Wonow Connective IA — Workflow Spine + Module Appendix

## 0. Goal and scope lock

This is the **connective meta-spec** that binds the Pass 2 surface specs and the surviving Pass 1 surfaces into a single coherent product. It exists because the individual surface specs already answer "what is this screen?" but do not answer "how do all these screens connect into one product the user can actually use?"

The spec has two jobs:

1. **Tell the story of Wonow as a single workflow** — supplier-first for now, P2P-flow-aware for the near future. A reader should finish §1 knowing where every screen sits in the end-to-end flow.
2. **Resolve the five user-raised gaps** — Supplier CRUD, Fonte de dados friction, Risk Report coupling, Homologação/Contratos value, and the Pass 1 DIVERGENCIAs. Each gap has a direct answer in §5–§6.

### 0.1 In scope

- End-to-end P2P workflow narrative and per-node surface catalog (§1–§2).
- Sidebar IA, breadcrumbs, deep-linking, cross-surface navigation rules (§3).
- Cross-surface state propagation (supplier lifecycle → Pedido gate, contract expiry → Homologação flag, etc.) (§4).
- Gap-resolutions for the five user pain points (§5).
- Pass 1 DIVERGENCIA reconciliation (§6).
- Module-indexed appendix for developer lookup (§7).
- Paper MCP deliverables — which artboards get drawn, which variants, with what mock data (§9).

### 0.2 Out of scope (explicit)

- **Token or component contracts** — `docs/superpowers/specs/2026-04-15-wonow-design-system.md` remains the single source of truth. This spec references components by §-number but never redefines them.
- **Backend, data model, or migration work** — no schemas, no `authActionClient` signatures, no Supabase rows. Implementation planning happens after spec approval via `superpowers:writing-plans`.
- **Canon edits** — `.planning/REQUIREMENTS.md` and `.planning/PROJECT.md` stay as-is. MOD 5 remains "later inside Layer 1". This spec does not promote MOD 5 to current build. The MOD 5 surfaces it describes are **design-only deliverables** rendered in Paper so the team can visualize the near-future product before writing canon.
- **Production screen rollout order** — that decision belongs to the implementation plan, not the IA spec.

### 0.3 Scope-lock statement

> The current build priority (supplier-first Layer 1: MOD 1 + MOD 2 + MOD 3 + MOD 7-slim + Platform) is preserved exactly as written in `.planning/REQUIREMENTS.md`. The MOD 5 surfaces described in §2.1–§2.5 are Paper-only design explorations. Any decision to build them in code requires a `Key Decision` entry in `PROJECT.md` and a requirement promotion in `REQUIREMENTS.md` — neither of which is performed by this spec.

### 0.4 Design system anchor

Every surface referenced below renders against the token catalog and component library in `docs/superpowers/specs/2026-04-15-wonow-design-system.md`. That spec is load-bearing; this one assumes it.

---

# PART A — WORKFLOW SPINE

## 1. The end-to-end P2P workflow

Wonow's value story threads through seven nodes. Each node is owned by one or more surfaces. The workflow is the **narrative** — no single screen renders the entire pipeline. The per-request DAG view lives inside Pedido Detail (§2.4), mirroring Zip frame `7H-0`.

### 1.1 The pipeline diagram

```
                   ┌──────────────────────── DESIGN-ONLY (MOD 5 canon: later) ────────────────────────┐
                   │                                                                                   │
                   ▼                                                                                   │
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  ┌──────────────┐  ┌──────────────┐
│ 1. REQUISIÇÃO │─▶│ 2. APROVAÇÃO │─▶│   3. ORDEM   │─▶│ 4. FORNECEDOR ATIVO │─▶│  5. CONTRATO │─▶│ 6. RECEBIMENTO│─▶ 7. NF-e / PAGAMENTO
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────────────┘  └──────────────┘  └──────────────┘
                                                      │                                                   (stub only, Layer 2)
                                                      ├──▶ Compliance decisioning (MOD 1)
                                                      ├──▶ Homologação (MOD 3)
                                                      └──▶ Contract expiry (MOD 7-slim)
                                                                    │
                                                                    ▼
                                                     CROSS-NODE: Risk Report (on-demand, formal document)
```

### 1.2 Node ownership (module map)

| # | Node | Owning module(s) | Canon status | Surface(s) |
|---|------|------------------|--------------|------------|
| 1 | Requisição | MOD 5 Intake | later / design-only | Pedidos list (§2.2), Novo Pedido wizard (§2.3) |
| 2 | Aprovação | MOD 5 Intake | later / design-only | Pedido Detail + DAG (§2.4) |
| 3 | Ordem | MOD 5 → MOD 9 ERP | later / design-only stub | Pedido Detail "Pronto para ERP" state (§2.4) |
| 4 | Fornecedor ativo | MOD 1 + MOD 2 + MOD 3 | **current build** | Fornecedores workspace (§2.6), Compliance (§2.7), Homologação (§2.8) |
| 5 | Contrato | MOD 7-slim | **current build** | Contratos workspace (§2.9), Supplier Detail §6.4 |
| 6 | Recebimento | MOD 8 AP | Layer 2 | No surface. Appears in pipeline as `Em breve`. |
| 7 | NF-e / Pagamento | MOD 8 AP | Layer 2 | No surface. Appears in pipeline as `Em breve`. |
| — | Risk Report (cross-node) | MOD 1 reporting | **current build** | Supplier Detail action, Risk Report index (§2.10) |

### 1.3 Maturity tags (borrowed from Zip's Paper annotation pattern)

Every surface in §2 carries one of these tags — mirrored from Zip's `NOW-PATTERN` / `LATER-MOD5` / `LATER-ONBD-05` / `LATER-L2` / `REF-PATTERN` convention as seen in artboard `1U-0`:

| Tag | Meaning | Build implication |
|-----|---------|-------------------|
| `NOW` | Current build, supplier-first Layer 1 | Design + implement |
| `DESIGN-ONLY (MOD 5)` | Paper render only; canon says MOD 5 is later | Design only — no code |
| `STUB-LATER (L2)` | Placeholder navigation entry so the workflow remains visually coherent | Sidebar entry + empty-state page only |
| `REF` | Reference variant preserved in archive | Not rendered as a top-level surface |

### 1.4 Why this framing works

The user's request — "create the concept of Workflow like Pivot and Zip" — does not require a single monolithic pipeline screen. Zip itself doesn't have one: it has a home feed that surfaces pending work (`2R17-0` control-tower), an intake wizard (`8K-0`), a per-request DAG (`7H-0`), an audit trail (`8Z-0`), and a portal onboarding board (`7O-0`). The "workflow" is what happens **across** those surfaces, not inside one of them. This spec adopts the same architecture and localizes it to Wonow's supplier-first current build, with the Fornecedores container owning the `NOW` nodes and MOD 5 surfaces rendered in Paper only.

## 2. Workflow-node surface catalog

Each surface is documented with: its role in the pipeline, its canonical spec source (existing or new), maturity tag, variant choice, entry points, exit points, and open design questions.

### 2.1 P2P Início / Workspace — login landing

- **Role in pipeline:** entry into the product; surfaces "what needs me now" across all nodes.
- **Maturity:** `DESIGN-ONLY (MOD 5)` — lives in Paper, not in code yet.
- **Route:** `/home/[account]` (replaces the current Makerkit team landing when MOD 5 is promoted; until then, `/home/[account]` continues to render the Makerkit default and this surface is Paper-only).
- **Variant:** Zip-style workflow feed (user decision 2026-04-16). Single variant, no A/B shotgun.
- **Canonical Paper reference:** Zip frame `2R17-0` (control-tower variant) + `8A-0` Row 1 frame `8D-0` (home dashboard variant).
- **New Paper artboard:** `G-0/Início P2P · Zip-style`.

**Composition (top → bottom):**

1. **Topbar** (§2.3 sidebar spec + design system §2.3) — breadcrumb `Início`, search with `⌘K`, notifications, avatar, and `+ Novo Pedido` primary action.
2. **Hero greeting band** — `Olá, {user.first_name}. Com o que posso te ajudar hoje?` (h1, centered), AI-search bar (placeholder `Buscar ou perguntar ao Wonow AI`), three pill tabs `Para você` · `Criar pedido` · `Descobrir fornecedores`. Visual source: Pass 1 dashboard §Variante A; typography per design system §1.3.
3. **Card grid 2:1 split:**
   - **Left card — `A fazer`** (2/3 width): list with 4 rows, each with lucide icon + one-line copy + implicit count. Copy examples (PT-BR):
     - `{N} aprovações atrasadas` → deep-links to `/pedidos?status=pending_approval`
     - `{N} fornecedores em revisão` → deep-links to `/compliance/fila`
     - `{N} documentos vencendo em 30d` → deep-links to `/homologacao/para-revisar?filter=docs_expiring`
     - `{N} contratos vencendo em 30d` → deep-links to `/contratos/todos?status=vence_em_30d`
   - **Right stack (1/3 width):**
     - **`Aprovações no prazo`** card — 2 metrics (Minhas aprovações %, Fila de compras %) with colored delta.
     - **`Seguindo`** card — user-followed items summary.
4. **Full-width — `Precisam da minha aprovação`** list (Zip `needsApproval` section). Tabs: `Atuais (N)` · `Em breve (M)`. Each row: title + subtitle (tipo · step) + status pill.

**Deep-linking rules:**

- Every card/row acts as a filtered entry into the relevant workspace. No card owns its own full detail page — everything fans out to §2.2, §2.6, §2.7, §2.8, or §2.9.
- Empty states per Pass 1 §2 (unchanged, imported verbatim).

**Open design questions:**

- **OQ-2.1.1** — When MOD 5 is not yet in code, should the `Precisam da minha aprovação` list be (a) hidden, (b) rendered in demo mode with dummy data + `Dados simulados` banner, or (c) replaced by a supplier-first equivalent (`Fornecedores que precisam da sua atenção`) until MOD 5 ships? Default answer in this spec: **(c) supplier-first equivalent when MOD 5 is not built; Paper render shows MOD 5 version for design fidelity**.

### 2.2 Pedidos list — Requisição queue

- **Role in pipeline:** node 1 (Requisição) queue view across status tabs.
- **Maturity:** `DESIGN-ONLY (MOD 5)`.
- **Route:** `/home/[account]/pedidos` (design-only).
- **Variant:** Pivot-style dense table (Pass 1 Requests spec, `1T-0 / A5-0`). One variant.
- **Canonical spec source:** Pass 1 `docs/superpowers/specs/2026-04-14-requests-design.md`, anchored here with the scope clarification that this is design-only, not current-build.
- **Paper artboard:** `G-0/Pedidos List · Pivot-style` (re-render at design system §1 token baseline; Pass 1 uses bespoke palette).

**Status tabs** (Pass 1 literal, PT-BR): `A aprovar` · `Em breve` · `Rascunho` · `Em progresso` · `Aprovado` · `Recusado` · `Erro ERP`. Each tab carries a count badge.

**Columns** (Pass 1 literal): `ID` · `Data ↓` · `Tipo` · `Solicitante` · `Fornecedor` · `Valor (sem impostos)` · `Etapa atual`.

**Action affordances**: `[Exportar]` ghost, `[+ Novo Pedido]` primary (reuses topbar button identity).

**Cross-surface deep-link rules:**

- `Fornecedor` cell → `/home/[account]/suppliers/{id}` (§2.6.2).
- `Etapa atual` cell linking to the per-request DAG → `/home/[account]/pedidos/{id}#dag` (§2.4).

### 2.3 Novo Pedido wizard — Requisição creation

- **Role in pipeline:** entry into node 1.
- **Maturity:** `DESIGN-ONLY (MOD 5)`.
- **Route:** `/home/[account]/pedidos/novo` (design-only). Opened from the topbar `+ Novo Pedido` button or the Início `Criar pedido` pill.
- **Canonical Paper reference:** Zip frames `8K-0` (progressive disclosure — category selection with dynamic sidebar steps) and `7A-0` (intake form mid-flow — request creation fields).
- **Variant:** Zip progressive disclosure (step sidebar + form pane).
- **Paper artboard:** `G-0/Novo Pedido Wizard · Zip-style`.

**Step sidebar** (Zip `8K-0` pattern, localized PT-BR):

1. Informações gerais — tipo de pedido, descrição curta, urgência.
2. Detalhes — fornecedor (link para §2.6.2 ou "registrar novo" inline), valor, moeda, departamento, centro de custo.
3. Orçamento — cost center budget availability (stub if MOD 4 Spend not built).
4. Documentos — upload de MSA / SOW / Order Form (mirrors Zip `7A-0`).

**Form pane per step** — single-column form, Makerkit field primitives (`@kit/ui/form` per design system §3.3). Validation inline via `react-form-builder` skill (future implementation).

**Exit:**

- `Salvar rascunho` → `/pedidos?status=rascunho`.
- `Enviar para aprovação` → `/pedidos/{id}` §2.4 with `lifecycle === 'pending_approval'`.

### 2.4 Pedido Detail + Approval DAG — Aprovação + Ordem nodes

- **Role in pipeline:** nodes 2 + 3 per-request.
- **Maturity:** `DESIGN-ONLY (MOD 5)`.
- **Route:** `/home/[account]/pedidos/{pedido_id}` (design-only).
- **Canonical Paper reference:** Zip frame `7H-0` Approval routing state (the visible DAG).
- **Variant:** Zip-style layout — top: pedido identity + status. Middle: approval DAG canvas. Right-pane: activity + details tabs.
- **Paper artboard:** `G-0/Pedido Detail · Zip-style`.

**Composition:**

1. **Header**: `#{pedido_id}: {title}` + status pill (`Aprovado` / `Em aprovação` / `Recusado` / `Erro ERP`) + `[Normal]` urgency dropdown + breadcrumb `Pedidos › #{pedido_id}`.
2. **Tabs**: `Visão geral` (default) · `Detalhes do pedido` · `Documentos` · `Fornecedor` · `Histórico`.
3. **DAG canvas** (visão geral tab): mirrors Zip `7H-0` layout — nodes in boxes with status chips (`Aprovado` · `Em andamento` · `Pendente`), edges with arrows. Sources: `Revisão de Compras` → `FP&A Approval` → `Revisão de Segurança` → `Revisão Legal` → `Aprovação TI` → `Comitê de IA` → `Homologação do Fornecedor` → `Execução do contrato`.
4. **Right-pane summary panel** (reuses Zip `7H-0` right column): Resumo + Comentários tabs. Fields: Total price, Payment method, Workflow (`Requisição para Compra`), Category, Subcategory, Department, Requester, Owner, Followers, Private notes. Bottom: `Aprovar` / `Recusar` / `Pedir mais informações` action block (context-sensitive to the node the viewer is responsible for).
5. **Integration readiness strip** (below DAG when all approvals complete): `Pronto para ERP` badge + `Enviar para TOTVS/SAP` CTA (stub — calls design-only "Em breve" modal).

**Cross-surface deep-link rules:**

- Supplier node in DAG → links to `/suppliers/{id}` (§2.6.2).
- Contract cross-check finding → links to `/contratos/{id}` (§2.9).
- Compliance flag on supplier → opens Supplier Detail §6.1 with the finding expanded.

**Why DAG-in-detail, not DAG-in-dashboard:**

Zip's own convention: the DAG lives where the context lives — per request. The Início (§2.1) answers "what needs me?"; the Pedido Detail answers "what happens next to this?". Collapsing the DAG into the dashboard would lose per-request specificity and break the mental model users already have from Zip/Pivot.

### 2.5 Ordens — Ordem node stub

- **Role in pipeline:** node 3 receiver view (before ERP push).
- **Maturity:** `DESIGN-ONLY (MOD 5)` + `STUB-LATER (L2)` for AP-side depth.
- **Route:** `/home/[account]/ordens` (design-only).
- **Paper artboard:** `G-0/Ordens · stub`. Renders as a one-line list showing pedidos in `aprovado` status, plus a `Em breve: integração TOTVS` informational banner.

This surface does not get its own full detail page in the current spec. When MOD 8/9 AP + ERP integration is promoted, the Pedido Detail (§2.4) extends downward with receipt and NF-e tabs (reference: Zip `9C-0` PO/invoice handling, `9J-0` AP close-out).

### 2.6 Fornecedores workspace — the supplier-first container (NOW)

This is the supplier-first heart of the product. It is an independent workspace container with its own sidebar group (§3.1). The user's decision: Fornecedores is a **separate workspace**, not a subsection of P2P.

#### 2.6.1 Fornecedores list

- **Role in pipeline:** node 4 (Fornecedor ativo) queue view.
- **Maturity:** `NOW`.
- **Route:** `/home/[account]/suppliers`.
- **Canonical spec source:** Pass 1 `docs/superpowers/specs/2026-04-14-supplier-list-design.md`. Anchors to design system §1 tokens (Pass 1 used bespoke palette; re-render required).
- **Paper artboard:** existing `1GT-0`. Re-render with design system baseline in Pass 2 normalization (see §6.3).

Columns unchanged from Pass 1: `Empresa · Risco · Categoria · Etapa · Sync · Última verificação · Características · ⋯`. Default sort: `risk_score` descending.

**Entry points into the workspace:**

- `+ Novo Fornecedor` primary button (top-right) → opens §2.6.3 modal.
- `Importar CSV` ghost button → opens §2.6.4 modal (SUPP-02).
- `Convidar fornecedor` ghost button → opens stub modal with `Em breve` banner (ONBD-05 later).

#### 2.6.2 Supplier Detail

- **Role in pipeline:** node 4 detail view; entry into nodes 5 (Contrato) and cross-node to Risk Report.
- **Maturity:** `NOW`.
- **Route:** `/home/[account]/suppliers/{supplier_id}`.
- **Canonical spec source:** Pass 2 `docs/superpowers/specs/2026-04-15-supplier-detail-design.md` (committed). Two variants A/B (Zip / Pivot).
- **Paper artboard:** existing `18UK-0`.

**Connective notes (not duplicated from source spec):**

- Supplier Detail is the hub surface for the supplier-first story. Every cross-surface link from Início, Compliance, Homologação, Contratos, and Risk Report either lands here or exits from here.
- The `Abrir homologação` action (existing §7.3 of supplier-detail-design) navigates to `/homologacao/para-revisar?supplier={id}` (§2.8).
- The `Emitir relatório` action (new in this spec per §5.3) navigates to `/risk-reports/{supplier_id}` (§2.10) after the server generates the snapshot.

#### 2.6.3 Novo Fornecedor — CNPJ-first modal (new)

- **Role in pipeline:** supplier CRUD create path (the missing piece).
- **Maturity:** `NOW`.
- **Trigger:** `+ Novo Fornecedor` in §2.6.1, or the `Criar fornecedor` pill inside the Novo Pedido wizard (§2.3) when the user types a CNPJ that is not in the workspace.
- **Paper artboard:** `G-0/Novo Fornecedor · Modal`.

**Modal composition:**

1. Header: `Novo fornecedor`.
2. Three tab options as pill buttons:
   - **`Por CNPJ`** (default) — single input field `CNPJ`, mask `##.###.###/####-##`. Below: helper text `Buscaremos os dados públicos automaticamente (BigDataCorp, Receita).`
   - **`Por CSV`** (SUPP-02) — switches modal body to the CSV import flow (§2.6.4).
   - **`Por convite`** (`Em breve` badge, disabled) — ONBD-05 stub. Tooltip: `Disponível quando o portal do fornecedor for liberado.`
3. Body (CNPJ tab): after the user types a valid CNPJ and blurs, an inline preview renders the BigDataCorp response: Razão social, Nome fantasia, UF, CNAE, Situação cadastral. A confirm button `Confirmar e iniciar verificação` becomes active.
4. Footer: `Cancelar` (ghost) + `Confirmar` (primary). On confirm:
   - Creates the supplier record.
   - Enqueues the first compliance scan automatically — no Fonte de dados picker (see §5.2).
   - Redirects to `/suppliers/{new_supplier_id}` with `lifecycle === 'CHECKING'`.

**Error handling rules:**

- CNPJ already exists in account → inline banner `Este fornecedor já existe no workspace.` + link `Abrir fornecedor →`.
- BigDataCorp unavailable → inline banner `Dados públicos indisponíveis no momento. Você pode registrar o fornecedor mesmo assim e re-tentar a consulta depois.` + `Criar sem enriquecimento` outline button.

#### 2.6.4 Importar CSV — bulk supplier creation (SUPP-02)

- **Role in pipeline:** supplier CRUD create path at scale.
- **Maturity:** `NOW`.
- **Trigger:** `Importar CSV` in §2.6.1, or the `Por CSV` tab in §2.6.3.
- **Paper artboard:** `G-0/Importar CSV · Modal`.

Single-pane modal:

1. Dropzone: `Arraste o CSV aqui ou clique para selecionar`.
2. Upon upload: client-side validation of CNPJ column + deduplication against existing suppliers in the account. Preview table (first 10 rows) with per-row status chips (`Novo` / `Já existe` / `CNPJ inválido`).
3. Footer: `Cancelar` + `Importar N fornecedores novos` (primary, count reflects valid new rows).

### 2.7 Compliance Workspace — Compliance decisioning node

- **Role in pipeline:** MOD 1 engine cockpit. Not a node in the linear P2P pipeline — sits *alongside* node 4 Fornecedor ativo as the engine that produces supplier decisions.
- **Maturity:** `NOW`.
- **Route:** `/home/[account]/compliance/fila` (default), `/regras`, `/historico`.
- **Canonical spec source:** Pass 2 `docs/superpowers/specs/2026-04-15-compliance-workspace-design.md` (untracked — needs commit).
- **Paper artboard:** existing `1DCV-0` shotgun (Zip + Pivot). One variant will be chosen for production after UAT — decision not made in this spec.

**Connective notes:**

- The workspace does **not** run scans on demand — scan triggers live in §2.6.2 Supplier Detail (`Verificar compliance` single-button per §5.2) and in §2.6.4 CSV import (auto-enqueues after upload). The workspace's job is to review outputs, tune rules, and audit history.
- The Fila queue badge count in the sidebar (§3.1) is distinct from the Homologação Fila badge — one is compliance decisions, the other is document review. Enforced by `LD7` in compliance-workspace-design.

### 2.8 Homologação Workspace — Homologação node

- **Role in pipeline:** MOD 3 reviewer cockpit. Sits alongside node 4 (complementary to MOD 1).
- **Maturity:** `NOW`.
- **Route:** `/home/[account]/homologacao/para-revisar` (default), `/homologados`, `/fluxo`.
- **Canonical spec source:** Pass 2 `docs/superpowers/specs/2026-04-15-homologation-workspace-design.md` (untracked).
- **Paper artboard:** `G-0/Homologação · Zip-only` (new render per existing spec).

**Connective notes:**

- Entry from Supplier Detail (`Abrir homologação` action) deep-links to `/homologacao/para-revisar?supplier={id}` with the supplier pre-selected and its checklist drawer open.
- Entry from Início (`{N} documentos vencendo em 30d`) deep-links to `/homologacao/para-revisar?filter=docs_expiring`.
- The Homologação HITL queue is distinct from the Compliance HITL queue (LD7 in source spec). Both can show count badges simultaneously in the sidebar.

### 2.9 Contratos Workspace — Contrato node

- **Role in pipeline:** node 5. MOD 7-slim.
- **Maturity:** `NOW`.
- **Route:** `/home/[account]/contratos/todos` (default), `/alertas-e-prazos`.
- **Canonical spec source:** Pass 2 `docs/superpowers/specs/2026-04-15-contract-workspace-design.md` (untracked).
- **Paper artboard:** `G-0/Contratos · Zip-only` (new render per existing spec).

**Connective notes:**

- Supplier Detail §6.4 renders the per-supplier contracts table (slim); this workspace renders the cross-supplier table. The two share the Documentos table row component (design system §3.14).
- Entry from Início (`{N} contratos vencendo em 30d`) deep-links to `/contratos/todos?status=vence_em_30d`.
- `Ver fornecedor` action on each row navigates back to Supplier Detail §2.6.2.

### 2.10 Risk Report — cross-node formal document

- **Role in pipeline:** auditable output document referenced across nodes 4 and 5. Shareable with CFO, auditors, and sales prospects.
- **Maturity:** `NOW`.
- **Routes:**
  - Per-supplier report: `/home/[account]/suppliers/{supplier_id}/risk-reports/{report_id}` (versioned, immutable).
  - Index / bulk generation: `/home/[account]/risk-reports`.
- **Canonical spec source:** Pass 1 `docs/superpowers/specs/2026-04-14-risk-report-design.md`. Re-render in Pass 2 normalization (see §6.4).
- **Paper artboards:** existing `3AY-0` (per-supplier) + new `G-0/Risk Reports Index`.

**Connective notes (new in this spec, see §5.3 for the full coupling design):**

- Triggered from Supplier Detail action `Emitir relatório`.
- Triggered from the Risk Reports index with bulk selection (sales/CFO flow, COMP-RPT-02).
- Auto-generated on first successful batch scan after supplier creation (CNPJ intake or CSV import).
- The report is versioned and immutable; the Supplier Detail tab shows the latest version with a `Ver versões anteriores` dropdown.

## 3. Global navigation + sidebar IA

### 3.1 Sidebar groups

```
┌──────────────────────────────┐
│ [Account card] Schulz ▾      │   design system §3.1
├──────────────────────────────┤
│ P2P                          │   group label mono-xs (§1.3)
│   🏠 Início             [•]  │   §2.1 — DESIGN-ONLY in Paper
│   🧾 Pedidos            (6)  │   §2.2 — DESIGN-ONLY
│   ✅ Aprovações         (2)  │   §2.4 filtered view — DESIGN-ONLY
│   📦 Ordens              –   │   §2.5 stub — DESIGN-ONLY
├──────────────────────────────┤
│ FORNECEDORES                 │
│   🏪 Lista                   │   §2.6.1 — NOW
│   ➕ Novo fornecedor         │   opens §2.6.3 — NOW
├──────────────────────────────┤
│ COMPLIANCE                   │
│   ● Fila de revisão     (8)  │   §2.7 /fila — NOW
│   📋 Regras e limites        │   §2.7 /regras — NOW
│   🕓 Histórico               │   §2.7 /historico — NOW
├──────────────────────────────┤
│ HOMOLOGAÇÃO                  │
│   ● Para revisar        (4)  │   §2.8 — NOW
│   ✅ Homologados             │   §2.8 — NOW
│   ⚙ Fluxo                    │   §2.8 — NOW (admin only)
├──────────────────────────────┤
│ CONTRATOS                    │
│   📄 Todos              (12) │   §2.9 /todos — NOW
│   🔔 Alertas e prazos        │   §2.9 /alertas-e-prazos — NOW
├──────────────────────────────┤
│ RELATÓRIOS                   │
│   🧭 Relatórios de risco     │   §2.10 index — NOW
├──────────────────────────────┤
│ [User menu footer]           │
└──────────────────────────────┘
```

### 3.2 Role-based visibility

Enforced via `@kit/policies` (design system §6). Hidden, not disabled. Server-side filtered before render.

| Role | P2P group | Fornecedores | Compliance | Homologação | Contratos | Relatórios |
|------|-----------|--------------|------------|-------------|-----------|------------|
| Admin | all | all | all | all | all | all |
| Reviewer | all (can create pedidos) | all | Fila + Histórico (read-only Regras hidden) | Para revisar + Homologados (Fluxo hidden) | Todos + Alertas read-only | all |
| Viewer | Início + Pedidos (read-only) | Lista + Detail (read-only) | hidden | Homologados (read-only) | Todos (read-only) | read-only |

### 3.3 Breadcrumb rules (topbar)

- Always 2 levels for top-level surfaces: `Início › Pedidos`, `Início › Fornecedores`, etc.
- 3 levels for detail surfaces: `Início › Fornecedores › {nome fantasia}`, `Início › Pedidos › #{id}`.
- 3 levels for workspace sub-tabs: `Início › Compliance › Fila de revisão`.
- Clicking `Início` always returns to §2.1.

### 3.4 Cross-surface deep-link taxonomy

| From | To | Query / anchor | Purpose |
|------|----|----|---------|
| Início `A fazer` · `aprovações atrasadas` | `/pedidos?status=pending_approval` | status filter | user picks the pending pedido |
| Início `A fazer` · `fornecedores em revisão` | `/compliance/fila` | — | reviewer picks the decision |
| Início `A fazer` · `documentos vencendo` | `/homologacao/para-revisar?filter=docs_expiring` | filter | reviewer triages |
| Início `A fazer` · `contratos vencendo` | `/contratos/todos?status=vence_em_30d` | filter | renewals |
| Supplier Detail · `Abrir homologação` | `/homologacao/para-revisar?supplier={id}` | supplier preselected | reviewer opens checklist |
| Supplier Detail · `Emitir relatório` | `/suppliers/{id}/risk-reports/{latest}` | — | formal document |
| Supplier Detail · QSA overlap chip | `/suppliers/{linked_id}` | deep-link | cross-supplier investigation |
| Pedido Detail · Fornecedor cell | `/suppliers/{id}` | — | supplier lookup from request |
| Pedido Detail · Compliance flag banner | `/suppliers/{id}#compliance` | anchor | open findings |
| Contratos row · `Ver fornecedor` | `/suppliers/{id}#contratos` | anchor | per-supplier view |
| Compliance Fila row · `Ver supplier` | `/suppliers/{id}#compliance` | anchor | full findings |
| Risk Report index row · supplier name | `/suppliers/{id}` | — | back to operational view |

All deep-links preserve the current `account` slug. All filter query strings persist in URL per the existing surface specs.

## 4. Cross-surface state + transitions

### 4.1 Supplier lifecycle propagation

Supplier lifecycle (`PENDING` / `CHECKING` / `ACTIVE` / `REVIEW` / `BLOCKED` / `ARCHIVED`, per `SUPP-05`) is the primary state that fans out across surfaces.

| Lifecycle | Início surfacing | Fornecedores list | Supplier Detail | Compliance Fila | Homologação Fila | Contratos | Pedido Detail |
|-----------|------------------|-------------------|-----------------|------------------|-------------------|-----------|---------------|
| `CHECKING` | — | row with animated dot | hero shows progress | — | — | — | Fornecedor node shows "Verificando" chip |
| `ACTIVE` | — | row with green dot | hero APPROVED | — | — | standard | Fornecedor node shows "OK" |
| `REVIEW` | `N fornecedores em revisão` | row with amber dot | hero EM REVISÃO | enters Fila | — | standard | Pedido gate shows "Fornecedor em revisão" banner |
| `BLOCKED` | `N fornecedores bloqueados` | row with red dot + strike | hero REPROVADO | — | — | blocks renewal | Pedido gate blocks submission (DESIGN-ONLY copy) |
| `ARCHIVED` | — | hidden unless filter shows archived | hero ARCHIVED | — | hidden | hidden | — |

### 4.2 Compliance decision propagation

`REVIEW_REQUIRED` on a supplier lands as a row in Compliance Fila (§2.7) AND flags the supplier's lifecycle to `REVIEW` (§4.1). `REJECTED` flips lifecycle to `BLOCKED`. `APPROVED` flips lifecycle to `ACTIVE`. Supplier Detail §6.1 reflects the decision via Decision badge (§3.6 design system).

### 4.3 Contract expiry propagation

Contract status `EXPIRANDO_30D` or `EXPIRADO` (`CNTR-SLIM-03`) produces:

- A row in Contratos workspace (§2.9) with severity tint.
- A badge on Supplier Detail §6.4 Contratos section.
- A count bump in Início `contratos vencendo` card (§2.1).
- A monitoring flag in Homologação `flags de monitoramento` KPI when the contract expiry triggers a re-certify window (`ONBD-04`).
- A warning chip in the Fornecedor node of any open Pedido's DAG (§2.4).

### 4.4 Pedido state propagation (DESIGN-ONLY)

Pedido status transitions are design-only (MOD 5 later). For Paper-render fidelity, we document what the propagation WOULD be when MOD 5 ships: `rascunho` → `pending_approval` → `approved` / `declined` → `ready_for_erp` → `erp_ok` / `erp_error`. The Início `A fazer` list, the Pedidos tabs, and the Pedido Detail DAG all reflect this state. No code is written for these transitions.

---

# PART B — GAP RESOLUTIONS

## 5. Gap resolutions

### 5.1 Supplier CRUD (the missing create/edit/delete)

**User pain:** "Current we have the screens but lacks of Supplier CRUD and connection between the pages, navigation."

**Resolution:** three entry paths with a primary CNPJ-first flow.

| Path | Surface | Trigger | Maturity |
|------|---------|---------|----------|
| CNPJ auto-fetch (primary) | §2.6.3 Novo Fornecedor modal, `Por CNPJ` tab | `+ Novo Fornecedor` button in §2.6.1 · inline in §2.3 Novo Pedido wizard · `+` shortcut in topbar search | NOW |
| CSV import (SUPP-02) | §2.6.4 Importar CSV modal, same modal, `Por CSV` tab | `Importar CSV` button in §2.6.1 | NOW |
| Convite ao fornecedor (stub) | §2.6.3 modal, `Por convite` tab disabled | — | `Em breve` stub — ONBD-05 later |

**Edit:** existing `Editar metadados` action in Supplier Detail §7.4 (supplier-detail-design, unchanged).

**Delete:** not a first-class action. Destructive transitions are `Bloquear` and `Arquivar` (Supplier Detail §7.5). Admin-only. True deletion reserved for LGPD data subject requests (PLAT-06).

**Why no generic "Delete":** suppliers accumulate audit trail that must be preserved for 7 years (COMP-AUD-01, PLAT-06 retention). Soft-archive via lifecycle is the only safe path.

### 5.2 Fonte de dados friction reduction

**User pain:** "A lot of business rules exposed, we MUST reduce friction, the customer doesn't need to understand the whole complexity of the module."

**Resolution:** single `Verificar compliance` button. Server chooses sources. Source picker retired from the reviewer UI.

**Before (current supplier-detail-design §7.1):**

```
┌─ Re-rodar verificação de compliance ────────┐
│ Selecione as fontes a consultar:           │
│ ☑ BigDataCorp (R$ 0,02–0,07/consulta)      │
│ ☑ CEIS/CNEP (grátis)                       │
│ ☑ Receita Federal (grátis)                 │
│ ☑ TST (grátis)                             │
│ ☑ OFAC (grátis)                            │
│ ☐ SERPRO (clientes regulados)              │
│ Custo estimado: R$ 0,14                     │
│                        [Cancelar] [Re-rodar]│
└─────────────────────────────────────────────┘
```

**After (this spec):**

```
[ ✓ Verificar compliance ]   ← single primary button
```

On click: toast `Verificação enfileirada. Você verá o resultado no histórico.` No modal, no source picker, no cost preview. The server runs all sources enabled for the tenant (`tenant_rule_configs` per `COMP-RULE-04`).

**Where the complexity moves:**

- Tenant-level source configuration lives in **Compliance Workspace → Regras e limites tab** (admin-only, §2.7). Admin selects which sources are active for the tenant once; reviewers never see the picker.
- Per-source cost visibility lives in **Configurações → Custos** (admin dashboard, future surface not in this spec).
- `DATA_UNAVAILABLE` handling remains unchanged — the result section of Supplier Detail §6.1 explicitly shows "Esta verificação não rodou" for sources that failed, per `COMP-ERR-01`.

**Impact on surfaces:**

- Supplier Detail §7.1 re-scan modal → becomes a single button with no modal. Canonical change logged in §6.2 of this spec.
- §2.6.3 Novo Fornecedor → first scan auto-enqueues all enabled sources. No picker.
- §2.6.4 CSV import → batch scan auto-enqueues after import. No picker.
- Compliance Workspace `Para revisar` → individual rows no longer show per-source toggles.

**Benchmark alignment:** Linkana `LNK-COMP-01` does not expose source pickers to reviewers. Zip's due diligence surfaces the signal, not the plumbing. This matches both.

### 5.3 Risk Report coupling

**User pain:** "Risk Report is good but we need to understand how to couple it with our current workflow correctly. Every feature MUST HAVE value to our customer."

**Resolution:** on-demand formal document with three triggers and one always-available surface.

**Three triggers:**

1. **Supplier Detail action `Emitir relatório`** (personal / auditor use case). Opens a generation modal with scope options (latest scan only, last 30 days, or last 90 days). Submit → enqueues a PDF-assembly job. Toast on success: `Relatório em geração. Link no email em até 2 min.` When ready, redirects to `/suppliers/{id}/risk-reports/{new_version}`.
2. **Risk Reports index bulk action `Gerar relatório para N fornecedores selecionados`** (CFO / sales use case — `COMP-RPT-01` portfolio view, `COMP-RPT-02` prospect CSV). Modal: scope options + cover page editor (title, logo, intro paragraph).
3. **Auto-generation on first successful batch scan** after supplier CNPJ creation (§2.6.3) or CSV import (§2.6.4). This gives every new supplier an immediate baseline report. Version 1 is always the auto-generated baseline; subsequent on-demand triggers create versions 2, 3, …

**One always-available surface:**

- `Relatórios` sidebar group → `Relatórios de risco` index (§2.10). Table columns: Fornecedor · Última versão · Score · Decision · Gerado em · Gerado por · Ações.
- Per-supplier latest report also accessible via Supplier Detail → `Histórico de relatórios` dropdown (new in this spec).

**Why this coupling matters:**

- Auditors demand versioned, immutable documents. Auto-generation guarantees there is always *something* to hand over at day one.
- Sales teams (COMP-RPT-02) can generate 50 reports from a prospect CSV without clicking into each supplier.
- The existing "operational view" (Supplier Detail tab) stays optimized for daily work without turning into a report generator.

**DIVERGENCIA vs Pass 1 risk-report-design:** Pass 1 spec positions Risk Report as "the money screen that justifies the product". This spec preserves that framing and adds the connective rules above (triggers, auto-gen on first scan, always-available index).

### 5.4 Homologação value proposition

**User pain:** "Homologation/Documents - Lack of navigation UX/UI, the same for Contratos, what's the value provided here?"

**Resolution:** Homologação is the reviewer's cross-supplier operational cockpit. Its value is not *per-supplier document editing* (that lives in Supplier Detail §6.3); its value is *the queue view that reviewers cannot get elsewhere*.

**Three distinct value surfaces inside the workspace (per homologation-workspace-design):**

1. **`Para revisar` tab** — cross-supplier HITL queue with SLA countdown, sortable by urgency. Answers: "who needs my attention first?" A reviewer who doesn't have this tab would need to open each supplier individually to find work — unsustainable.
2. **`Fornecedores homologados` tab** — cross-supplier monitoring dashboard with re-certification status. Answers: "whose homologation is drifting?" Feeds into continuous monitoring (`ONBD-04`).
3. **`Fluxo de homologação` tab** (admin-only) — workflow configuration (`ONBD-03`). Answers: "what are the rules this tenant runs on?"

**Bidirectional navigation rule (explicit connective contract):**

- From a Supplier Detail → `Abrir homologação` deep-links to the queue with the supplier pre-expanded (§3.4).
- From the Homologação queue → clicking a row's supplier name opens Supplier Detail §6.3 (Documentos tab focused).

**Why this is NOT redundant with Supplier Detail:**

- Supplier Detail is **per-supplier** (operational view for that one record).
- Homologação workspace is **cross-supplier** (triage view across all records).
- Same data, different axis. Removing Homologação would force reviewers to triage inside the Fornecedores list filtered by lifecycle — a less ergonomic pattern (no SLA countdown, no checklist preview, no HITL actions).

### 5.5 Contratos value proposition

**Resolution:** mirror of §5.4 logic, applied to contracts. Value is cross-supplier expiry visibility + bulk action + alert configuration.

- **`Todos` tab** — cross-supplier contract list sorted by expiry. Answers: "what expires this month?"
- **`Alertas e prazos` tab** — expiry threshold configuration (`CNTR-SLIM-02`) + recent alerts log.

**Bidirectional navigation rule:**

- Contratos row → `Ver fornecedor` opens Supplier Detail §6.4 Contratos section.
- Supplier Detail §6.4 → `+ Upload contrato` opens the same upload modal (§7.1 in contract-workspace-design) that the Contratos workspace uses.

**Why not just Supplier Detail §6.4:** scanning 200 suppliers individually for expiring contracts is operationally hostile. The org-wide dashboard is the value.

## 6. Pass 1 DIVERGENCIA reconciliation

This section addresses the DIVERGENCIAs documented in Pass 1 spec frontmatter. Each DIVERGENCIA gets a status: **resolved** (explicitly addressed by this spec), **preserved** (intentionally kept), or **deferred** (out of scope here).

### 6.1 Pass 1 Workspace Dashboard (`2026-04-14-workspace-dashboard-design.md`)

| DIVERGENCIA | Source statement | Status |
|-------------|------------------|--------|
| `DIVERGENCIA-SUPPLIER-FIRST` | "Dashboard is request-first, not supplier-first" | **Resolved**: this spec promotes the P2P landing to `DESIGN-ONLY (MOD 5)` status. Supplier-first work moves to the Fornecedores workspace container (§2.6). The request-first dashboard is OK as a Paper design because MOD 5 is intentionally the landing FOR design-only visibility (user decision 2026-04-16). |
| `DIVERGENCIA-SCOPE` | "MOD 5 intake foregrounded; canon has it as 'later inside Layer 1'" | **Preserved**: `.planning/REQUIREMENTS.md` unchanged by this spec. MOD 5 remains "later". The design-only posture is captured in §0.3 scope-lock statement. |
| `DIVERGENCIA-BENCHMARK-PRIORITY` | "Zip/Pivot used as primary copy targets; canon says Linkana is primary" | **Preserved**: for the design-only MOD 5 surfaces, Zip/Pivot remain primary benchmarks. For the `NOW` surfaces (Fornecedores workspace and below), Linkana remains primary per `.planning/research/BENCHMARK_COMPARISON.md`. Clear split — no silent override. |
| `DIVERGENCIA-DIFFERENTIATORS` | "6 Wonow differentiators not foregrounded" | **Deferred to Risk Report surface** (§2.10 / `risk-report-design.md`) which is the designated home for differentiator messaging per Pass 1. |
| `DIVERGENCIA-REFERENCIA` (frame labels) | "benchmark IDs used are Paper frame labels, not canonical feature_keys" | **Deferred** — cosmetic labeling issue, tracked separately. |

**Result:** Pass 1 workspace-dashboard remains the canonical source for the MOD 5 landing (§2.1 here references it). No rewrite.

### 6.2 Pass 1 Requests (`2026-04-14-requests-design.md`)

| DIVERGENCIA | Source statement | Status |
|-------------|------------------|--------|
| `DIVERGENCIA-SCOPE` | "MOD 5 currently marked 'later inside Layer 1' in REQUIREMENTS" | **Preserved**: this spec references Pass 1 Requests as the design-only source for §2.2. Canon unchanged. |
| `DIVERGENCIA-BENCHMARK-PRIORITY` | "Zip and Pivot here are `planned`, not `now` per PARITY" | **Preserved**: same reasoning as §6.1. |

**Result:** Pass 1 requests-design remains the source for §2.2. No rewrite.

### 6.3 Pass 1 Supplier List (`2026-04-14-supplier-list-design.md`)

No DIVERGENCIA declared (canon-aligned). **Status: Pass 2 re-skin required** per design-system §8 migration plan. This spec anchors §2.6.1 to the Pass 1 source and flags the re-skin as a Paper deliverable in §9.

### 6.4 Pass 1 Risk Report (`2026-04-14-risk-report-design.md`)

No DIVERGENCIA declared. **Status: Pass 2 re-skin required** + this spec adds connective coupling rules in §5.3. The Pass 1 surface spec remains the source for the report page itself; this spec adds the triggers and the always-available index (§2.10).

---

# PART C — MODULE APPENDIX

## 7. Module-indexed appendix

Same surfaces as §2, regrouped by sidebar module for quick developer lookup. For each module: surfaces + canonical spec + Paper artboard + maturity + dependencies.

### 7.1 Module: P2P — MOD 5 (design-only, canon: later)

| Surface | Spec | Paper | Maturity | Depends on |
|---------|------|-------|----------|------------|
| §2.1 P2P Início / Workspace | Pass 1 `workspace-dashboard-design.md` + §2.1 this spec | `G-0/Início P2P · Zip-style` (new) | DESIGN-ONLY | — |
| §2.2 Pedidos list | Pass 1 `requests-design.md` | `G-0/Pedidos List · Pivot-style` (new, re-skin) | DESIGN-ONLY | §2.6.2 |
| §2.3 Novo Pedido wizard | §2.3 this spec | `G-0/Novo Pedido Wizard · Zip-style` (new) | DESIGN-ONLY | §2.6.2 (or §2.6.3 inline) |
| §2.4 Pedido Detail + DAG | §2.4 this spec + Zip `7H-0` | `G-0/Pedido Detail · Zip-style` (new) | DESIGN-ONLY | §2.6.2, §2.9, §2.7 |
| §2.5 Ordens stub | §2.5 this spec | `G-0/Ordens · stub` (new) | DESIGN-ONLY / STUB-LATER | §2.4 |

### 7.2 Module: Fornecedores — MOD 2 (current build)

| Surface | Spec | Paper | Maturity | Depends on |
|---------|------|-------|----------|------------|
| §2.6.1 Lista | Pass 1 `supplier-list-design.md` | `1GT-0` (existing, re-skin) | NOW | — |
| §2.6.2 Detail | Pass 2 `supplier-detail-design.md` | `18UK-0` (existing) | NOW | §2.6.1 |
| §2.6.3 Novo Fornecedor | §2.6.3 this spec | `G-0/Novo Fornecedor · Modal` (new) | NOW | §5.2 (single-button scan) |
| §2.6.4 Importar CSV | §2.6.4 this spec | `G-0/Importar CSV · Modal` (new) | NOW | §5.2 |

### 7.3 Module: Compliance — MOD 1 (current build)

| Surface | Spec | Paper | Maturity | Depends on |
|---------|------|-------|----------|------------|
| §2.7 Workspace | Pass 2 `compliance-workspace-design.md` | `1DCV-0` (existing shotgun) | NOW | §2.6.2 |

### 7.4 Module: Homologação — MOD 3 (current build)

| Surface | Spec | Paper | Maturity | Depends on |
|---------|------|-------|----------|------------|
| §2.8 Workspace | Pass 2 `homologation-workspace-design.md` | `G-0/Homologação · Zip-only` (new render) | NOW | §2.6.2 |

### 7.5 Module: Contratos — MOD 7-slim (current build)

| Surface | Spec | Paper | Maturity | Depends on |
|---------|------|-------|----------|------------|
| §2.9 Workspace | Pass 2 `contract-workspace-design.md` | `G-0/Contratos · Zip-only` (new render) | NOW | §2.6.2 |

### 7.6 Module: Relatórios (current build)

| Surface | Spec | Paper | Maturity | Depends on |
|---------|------|-------|----------|------------|
| §2.10 Risk Report per-supplier | Pass 1 `risk-report-design.md` | `3AY-0` (existing, re-skin) | NOW | §2.6.2 |
| §2.10 Risk Reports index | §2.10 this spec | `G-0/Risk Reports Index · Zip-style` (new) | NOW | §2.10 per-supplier |

## 8. Design vs implementation boundaries

### 8.1 What this spec produces (deliverables)

- This document itself — the connective IA contract.
- The Paper artboards listed in §9 — rendered designs consumed by future implementation plans.

### 8.2 What this spec does NOT produce

- No code. No new files in `apps/web/`, `packages/`, or `apps/web/supabase/`.
- No canon edits. `.planning/REQUIREMENTS.md` and `.planning/PROJECT.md` stay frozen.
- No database schemas, API signatures, or Server Action code.
- No PRD, ticket, or Linear issue. Those are produced by the downstream implementation plan.

### 8.3 What happens after this spec is approved

Per the brainstorming-skill flow, the next step is `superpowers:writing-plans`. That plan will:

1. Enumerate the Paper artboards to create and assign priorities.
2. Separate `NOW` surface work (Fornecedores + Compliance + Homologação + Contratos + Risk Report re-skin) from `DESIGN-ONLY (MOD 5)` surface work (Início, Pedidos, Novo Pedido, Pedido Detail + DAG, Ordens stub).
3. Produce no code changes in the initial plan — only Paper designs + this spec's committed artifact.
4. Explicitly gate any code work on a future canon decision (for MOD 5) or a phase kickoff (for NOW surfaces).

## 9. Paper MCP output plan

Every artboard below lives inside the existing `G-0 Wonow Screens` artboard (see `get_basic_info` output: `G-0` is 7619×19791, childCount=18). New shotguns are added as new child frames. Existing shotguns (`18UK-0`, `1GT-0`, `1DCV-0`, `3AY-0`) are re-skinned to design-system baseline in a second pass.

### 9.1 New artboards (priority order)

Priority reflects the connective story — the surfaces that close the biggest user-raised gaps go first.

| # | Artboard name | Variant | Maturity | Gap closed |
|---|---------------|---------|----------|------------|
| 1 | `G-0/Novo Fornecedor · Modal` | single | NOW | §5.1 Supplier CRUD |
| 2 | `G-0/Importar CSV · Modal` | single | NOW | §5.1 Supplier CRUD |
| 3 | `G-0/Risk Reports Index · Zip-style` | single | NOW | §5.3 Risk Report coupling |
| 4 | `G-0/Homologação · Zip-only` | single | NOW | §5.4 Homologação value |
| 5 | `G-0/Contratos · Zip-only` | single | NOW | §5.5 Contratos value |
| 6 | `G-0/Início P2P · Zip-style` | single | DESIGN-ONLY | §2.1 + user request (P2P landing) |
| 7 | `G-0/Pedidos List · Pivot-style` | single | DESIGN-ONLY | §2.2 |
| 8 | `G-0/Novo Pedido Wizard · Zip-style` | single | DESIGN-ONLY | §2.3 |
| 9 | `G-0/Pedido Detail · Zip-style` | single | DESIGN-ONLY | §2.4 (DAG concept) |
| 10 | `G-0/Ordens · stub` | single | DESIGN-ONLY | §2.5 |

### 9.2 Existing artboard re-skin pass

| Artboard | Source spec | Re-skin scope |
|----------|-------------|---------------|
| `1GT-0` Supplier List | Pass 1 `supplier-list-design.md` | Replace bespoke palette with design system §1 tokens. No IA change. |
| `3AY-0` Risk Report (per-supplier) | Pass 1 `risk-report-design.md` | Same. Also add `Histórico de versões` dropdown per §5.3. |
| `HR-0`/`5K-0` (Pass 1 Post-login, archived) | Pass 1 `workspace-dashboard-design.md` | Reference only. The new `G-0/Início P2P · Zip-style` artboard replaces the production-intended landing for design-only status. |

### 9.3 Mock data guidelines

- Use realistic Brazilian placeholder suppliers (per existing spec `supplier-detail-design.md` §16 mock — `Metalúrgica Vale do Itajaí Ltda`, CNPJ `84.683.408/0001-03`).
- For Pedido examples, use plausible procurement scenarios: software subscription renewal, hardware purchase, professional services engagement. Currency always `R$` (BRL formatted).
- Do NOT mention Figma or Sketch anywhere in placeholder content (per Paper MCP guidance). Prefer `Paper` when referencing design tools in mock copy.
- Reviewer/approver avatars use the design system §3.1 hash-color rule.

### 9.4 Mandatory review checkpoints (per Paper MCP guide)

After every new artboard is assembled:

- Spacing — visual rhythm check.
- Typography — hierarchy check (display vs body vs caption per design system §1.3).
- Contrast — token-based, no off-palette hex.
- Alignment — vertical lanes for repeated rows per Paper MCP guide.
- Clipping — content fits the frame.
- Repetition — variation in scale/weight where meaningful.

Each artboard gets a `get_screenshot` review before handoff.

---

## 10. Verification checklist

Before this spec is considered complete:

- [ ] Every pain point from the user's request (Supplier CRUD, Homologação/Contratos value, Compliance connection, Fonte de dados, Risk Report coupling, P2P workflow concept) has a direct subsection.
- [ ] Every surface in §2 has: role, maturity tag, route, spec source, variant, Paper artboard.
- [ ] Every cross-surface deep-link in §3.4 terminates on a surface listed in §2.
- [ ] Every DIVERGENCIA in Pass 1 frontmatter is addressed in §6.
- [ ] §0.3 scope-lock statement is unambiguous: no canon change, no code in this spec.
- [ ] Every reference to the design system cites §-number, not a hardcoded token.
- [ ] MOD 5 surfaces are tagged `DESIGN-ONLY` in every occurrence.
- [ ] Paper artboard list in §9 matches one-to-one with surfaces in §2 (or explicitly references existing artboards).

---

*Wonow Connective IA v0.1 — drafted 2026-04-16 on top of the Pass 2 design system and Pass 2 surface specs. This is the meta-spec that makes the existing specs readable as a single product. Update this spec whenever a new surface is added, a cross-surface deep-link changes, or a Pass 1 DIVERGENCIA is resolved in code.*
