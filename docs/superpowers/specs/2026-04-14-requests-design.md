---
title: Requests (Pedidos de Compras) — Design Spec
date: 2026-04-14
phase: Pass 1 — screen 3 of 4
module: MOD 5 Intake & Approval (user-promoted to current Pass 1; canon update deferred)
status: brainstorming → spec-review
related:
  - docs/superpowers/specs/2026-04-14-workspace-dashboard-design.md
  - docs/superpowers/specs/2026-04-14-supplier-list-design.md
  - AGENTS.md
benchmarks_canonical:
  - ZIP-INTAKE-01 (Zip intake-to-pay) — primary copy target
  - ZIP-PROC-01 (Zip procurement) — primary copy target
  - PIV-INTAKE-01 (Pivot intake-to-procure) — primary copy target
  - PIV-APPROVAL-01 (Pivot approval workflows) — filter/saved-filter patterns
paper_frames:
  - 1T-0/A5-0 (Pivot PIV-013 Requests List — To approve tab) — PRIMARY
  - 1T-0/AY-0 (Pivot PIV-052 Upcoming tab — Vendor Onboarding step)
  - 1T-0/AC-0 (Pivot PIV-062 Edit Columns Panel)
  - 1T-0/AK-0 (Pivot PIV-068 Filter Panel — multi-dim)
  - 1T-0/AR-0 (Pivot PIV-078 Saved Quick Filter Modal)
  - 1U-0/5K-0 (Zip I2Pay-001 Home — search AI + intake pills reference)
  - 1U-0/5R-0 (Zip I2Pay-004 Request Type Selection — 9 intake templates)
  - 1U-0/5Y-0 (Zip I2Pay-013 Approval Workflow DAG — 9 nodes)
theme: tweakcn preto/branco Vercel-style (Geist + Geist Mono + Georgia)
canon_override:
  decision: user
  date: 2026-04-14
  note: |
    MOD 5 (Pedidos/Intake) is canon-marked "Layer 1, but later" in REQUIREMENTS and BENCHMARK_PARITY.
    User explicitly promoted to current Pass 1 design scope; formal canon update deferred.
    This spec therefore foregrounds ZIP-INTAKE-01, ZIP-PROC-01, PIV-INTAKE-01, PIV-APPROVAL-01 which canon marks as `wonow_status: planned` (later).
  divergences:
    - DIVERGENCIA-SCOPE (MOD 5 currently marked "later inside Layer 1" in REQUIREMENTS)
    - DIVERGENCIA-BENCHMARK-PRIORITY (Zip and Pivot here are `planned`, not `now` per PARITY)
---

# Requests — Pass 1 Screen 3

## Objetivo

Tela dedicada de Pedidos de Compras. "Control tower" completo para procurement: fila de aprovações, pedidos em progresso, histórico, export, filtros salvos.

Route: `/home/[account]/requests`.

Reuso significativo da Variant B do Workspace (mesma tabela), mas aqui como feature stand-alone com:
- Todos os status tabs (não só "A aprovar")
- Tab routing via URL (`?tab=inProgress`)
- Salvable quick filters (Pivot pattern)
- Column customization (Pivot pattern)
- Bulk actions

## Cópia agressiva: Pivot primário + Zip secundário

### Frame-by-frame adoption

| Frame | Pattern | Wonow adoption |
|---|---|---|
| `A5-0` PIV-013 Requests "To approve" | Title `Requests` + `[Export]` + `[+ New request]` | ✅ PT-BR: `Pedidos` + `[Exportar]` + `[+ Novo Pedido]` |
| `A5-0` search + `[Filtros]` | Wide search "Search by Request ID, Requester or Vendor" | ✅ PT-BR literal |
| `A5-0` alert banners | Chips cinza clicáveis "Legal Review…" / "All requests stuck…" | ✅ dismissible + configurable by admin |
| `A5-0` status tabs | `To approve` `Upcoming` `Draft` `In progress` `Approved` `Declined` `ERP Error` + count badges | ✅ literal PT-BR |
| `A5-0` `Edit columns` | Right-aligned ghost button | ✅ |
| `A5-0` table columns | ID · Submission date · Type · Requester · Vendor · Amount (excl. taxes) · Step in progress | ✅ literal PT-BR |
| `AY-0` Upcoming tab rows | Mesma tabela, contexto diferente (`Step in progress: Vendor Onboarding`) | ✅ |
| `AC-0` PIV-062 Edit columns panel | Checkbox list + drag-to-reorder | ✅ (reuse primitivo shadcn) |
| `AK-0` PIV-068 Filter panel | Dropdown list: Step in progress, Subsidiary, Submit date, Requester, Team, Vendor, Type, Amount, Start Date, End Date, Currency, Type of purchase, Category | ✅ literal PT-BR |
| `AR-0` PIV-078 Edit Quick Filter modal | Filter Name input + selection chips ("is Legal review", "is Acme SAS") + `+ Add filter` + `Cancel` `Save` | ✅ literal PT-BR |
| `5R-0` ZIP I2Pay-004 Request Type Selection | 9 intake templates as cards | ✅ no modal de `[+ Novo Pedido]` |
| `5Y-0` ZIP I2Pay-013 Approval DAG | Visual approval graph | ⏸ Pass 2 — visualizar DAG no Pedido detail |

## Layout — Requests principal

```
┌────────────┬───────────────────────────────────────────────────────────────┐
│            │  Pedidos                                     [Exportar][+ Novo Pedido]
│            │  ─────────────────────────────────────────────────────────── │
│  Sidebar   │  [ 🔍 Buscar por ID, solicitante ou fornecedor    ][ Filtros ] │
│            │                                                                │
│            │  [ ⚠ Revisão Jurídica Acme SAS para TI ]                      │
│            │  [ ⚠ Pedidos travados em Onboarding Fornecedor ]              │
│            │                                                                │
│            │  [📁 Meus filtros] [Críticos (23)] [Este trimestre] [+ Filtro] │
│            │                                                                │
│            │  [A aprovar 6][Em breve 16][Rascunho 57][Em progresso 76]     │
│            │  [Aprovado 764][Recusado 122][Erro ERP 10]   [☰ Editar colunas]│
│            │  ─────────────────────────────────────────────────────────── │
│            │  ☐  ID      Data ↓        Tipo      Solicitante  Fornecedor   Valor       Etapa atual  ⋯│
│            │  ☐  REQ-2751 09/09/25     Regular   Simon Lepic  Salesforce  R$200,00    Validação orç. │
│            │  ☐  REQ-2703 28/08/25     [Cliente] Maxime B.    Heroku      R$130.000   Revisão CEO    │
│            │  ☐  REQ-2497 08/07/25     [Cliente] Maxime B.    Docusign    R$130.000   Revisão CEO    │
│            │  ... (64px rows; select-all header; bulk bar aparece quando selected > 0)              │
│            │  ─────────────────────────────────────────────────────────── │
│            │  Mostrando 1 ao 25 de 764 · [25 por página ▾]  < 1 2 3 … 31 > │
└────────────┴───────────────────────────────────────────────────────────────┘
```

### Blocos

1. **Page header**
   - `<h1>Pedidos</h1>` esquerda.
   - Direita: `[Exportar]` (outline) + `[+ Novo Pedido]` (primary).

2. **Search + Filters row**
   - Search (flex-1) com `⌘K` hint à direita.
   - `[Filtros]` botão outline com badge de count quando ativo.

3. **Alert banners row** (quando existirem)
   - Chips pequenos cinza clicáveis (Pivot style: pill com `bg-muted` + ícone warning + text + `×` dismiss).
   - Max 3 visíveis; overflow → `[+2]` dropdown.

4. **Saved filters bar** (condicionalmente visível)
   - Chips `[📁 Meus filtros]` · filtros individuais · `[+ Filtro]` (abre modal PIV-078).

5. **Status tabs + Edit columns**
   - Tabs: `A aprovar` · `Em breve` · `Rascunho` · `Em progresso` · `Aprovado` · `Recusado` · `Erro ERP`.
   - Count badges mono pequenas ao lado (`6` `16` `57` `76` `764` `122` `10`).
   - Tab ativa: underline `--primary` + texto bold.
   - Inativas: `text-muted-foreground`.
   - Canto direito: `[☰ Editar colunas]` ghost button.
   - Tabs sincronizam URL (`?tab=inProgress`).

6. **Tabela densa**
   - Row height 64px (com subtexto solicitante/vendor).
   - **Checkbox coluna 0** para bulk select (aparece no hover + sempre no header).
   - Click em row → `/requests/[id]`.
   - Ordenação: Data de envio padrão DESC, outras cols sortable.
   - Loading: skeleton rows.

7. **Bulk action bar** (aparece quando `selected > 0`)
   - Fixed bottom center: `[{n} selecionados] [Aprovar] [Recusar] [Exportar] [Cancelar]`.
   - Dismiss com `Esc`.

8. **Paginação rodapé**
   - "Mostrando X ao Y de N pedidos" + dropdown size + pager numérico.

## Colunas (editáveis)

| Col key | Título PT-BR | Default visible | Sortable | Tipo |
|---|---|---|---|---|
| `checkbox` | — | ✅ | — | selection |
| `id` | ID | ✅ | ❌ | mono text |
| `submissionDate` | Data de envio | ✅ | ✅ (default DESC) | date |
| `type` | Tipo | ✅ | ✅ | badge |
| `requester` | Solicitante | ✅ | ✅ | avatar + nome + squad |
| `vendor` | Fornecedor | ✅ | ✅ | logo + nome + categoria |
| `amount` | Valor (s/ impostos) | ✅ | ✅ | moeda mono right-aligned |
| `step` | Etapa atual | ✅ | ❌ | pill |
| `subsidiary` | Subsidiária | ❌ | ✅ | text |
| `team` | Time | ❌ | ✅ | text |
| `startDate` | Data de início | ❌ | ✅ | date |
| `endDate` | Data de término | ❌ | ✅ | date |
| `currency` | Moeda | ❌ | ✅ | text |
| `category` | Categoria | ❌ | ✅ | badge |
| `actions` | ⋯ | ✅ | ❌ | dropdown |

Edit Columns panel (literal PIV-062): checkbox list com drag handles para reorder; persiste per-user em localStorage + server-side preferences.

## Filter Panel (literal PIV-068)

Side sheet com dropdown:

```
Filter by...  [text input]
────────────────────────────
🏁 Etapa atual
🏢 Subsidiária
📅 Data de envio
👤 Solicitante
👥 Time
🏪 Fornecedor
📄 Tipo
💰 Valor
📅 Data de início
📅 Data de término
💱 Moeda
🛒 Tipo de compra
📁 Categoria
```

Ao selecionar um filter: row com campo + operador (`é`, `não é`, `contém`, `entre`, `maior que`, etc) + valor.

Footer: `[Limpar tudo]` · `[Aplicar]` · `[Salvar como filtro ▾]`.

## Saved Quick Filter modal (literal PIV-078)

```
┌───────────────────────────────────────┐
│ Editar Filtro Rápido              ×  │
├───────────────────────────────────────┤
│ Nome do filtro                        │
│ [_______________________________]    │
│                                       │
│ Seleção de filtros                    │
│ [🏁 Etapa atual é  Revisão Jurídica ×]│
│ [🏢 Subsidiária é  Acme SAS        ×]│
│                                       │
│ + Adicionar filtro                    │
│                                       │
│                    [Cancelar][Salvar] │
└───────────────────────────────────────┘
```

Filtros salvos ficam visíveis como chips na saved-filters bar.

## Novo Pedido modal (Zip I2Pay-004 pattern)

Quando `[+ Novo Pedido]` clicado, abre modal com grid de **request types** (templates):

```
┌────────────────────────────────────────────────────────────────┐
│ Criar novo pedido                                          ×   │
│ Escolha o tipo de pedido abaixo                                │
├────────────────────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐            │
│ │ 🛒 Compra    │ │ 🤝 Contrato  │ │ 🔧 Serviço   │            │
│ │ regular      │ │ novo         │ │              │            │
│ └──────────────┘ └──────────────┘ └──────────────┘            │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐            │
│ │ 🔄 Renovação │ │ 🏪 Novo      │ │ 📋 Solicitação│           │
│ │              │ │ fornecedor   │ │ de cotação    │           │
│ └──────────────┘ └──────────────┘ └──────────────┘            │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐            │
│ │ 💳 Despesa   │ │ 🚨 Urgente   │ │ 📄 Outro     │            │
│ │              │ │              │ │              │            │
│ └──────────────┘ └──────────────┘ └──────────────┘            │
└────────────────────────────────────────────────────────────────┘
```

- 9 templates (Zip padrão); Wonow começa com 3 (`Compra regular`, `Contrato`, `Serviço`) conforme guidance de `BENCHMARK_COMPARISON` §"Later Inside Layer 1" (linha 77: "Start narrow when intake begins").
- Clique → navega para `/requests/new?template={key}` wizard (deferred Pass 2).

## Copy PT-BR

```ts
// apps/web/public/locales/pt-BR/requests.json
{
  "page": { "title": "Pedidos" },
  "actions": {
    "new": "Novo Pedido",
    "newLong": "Criar novo pedido",
    "export": "Exportar",
    "editColumns": "Editar colunas",
    "approve": "Aprovar",
    "decline": "Recusar",
    "cancel": "Cancelar",
    "filters": "Filtros"
  },
  "searchPlaceholder": "Buscar por ID, solicitante ou fornecedor",
  "tabs": {
    "toApprove": "A aprovar",
    "upcoming": "Em breve",
    "draft": "Rascunho",
    "inProgress": "Em progresso",
    "approved": "Aprovado",
    "declined": "Recusado",
    "erpError": "Erro ERP"
  },
  "columns": {
    "id": "ID",
    "submissionDate": "Data de envio",
    "type": "Tipo",
    "requester": "Solicitante",
    "vendor": "Fornecedor",
    "amount": "Valor (s/ impostos)",
    "step": "Etapa atual",
    "subsidiary": "Subsidiária",
    "team": "Time",
    "startDate": "Data de início",
    "endDate": "Data de término",
    "currency": "Moeda",
    "typeOfPurchase": "Tipo de compra",
    "category": "Categoria"
  },
  "types": {
    "regularPurchase": "Compra regular",
    "newContract": "Contrato novo",
    "service": "Serviço",
    "renewal": "Renovação",
    "newSupplier": "Novo fornecedor",
    "rfq": "Solicitação de cotação",
    "expense": "Despesa",
    "urgent": "Urgente",
    "other": "Outro"
  },
  "filters": {
    "byLabel": "Filtrar por...",
    "addFilter": "Adicionar filtro",
    "clearAll": "Limpar tudo",
    "apply": "Aplicar",
    "saveAs": "Salvar como filtro",
    "editQuickFilter": "Editar Filtro Rápido",
    "filterName": "Nome do filtro",
    "filterSelection": "Seleção de filtros",
    "myFilters": "Meus filtros",
    "teamFilters": "Filtros da equipe"
  },
  "operators": {
    "is": "é",
    "isNot": "não é",
    "contains": "contém",
    "between": "entre",
    "greaterThan": "maior que",
    "lessThan": "menor que"
  },
  "bulk": {
    "selectedCount": "{{count}} selecionados",
    "confirmApprove": "Confirmar aprovação de {{count}} pedidos?",
    "confirmDecline": "Confirmar recusa de {{count}} pedidos?"
  },
  "pagination": {
    "summary": "Mostrando {{from}} ao {{to}} de {{total}} pedidos",
    "perPage": "{{count}} por página"
  },
  "empty": {
    "noRequests": { "title": "Nenhum pedido nesta aba", "cta": "Novo Pedido" },
    "noMatches": { "title": "Nenhum pedido corresponde aos filtros", "cta": "Limpar filtros" }
  },
  "banners": {
    "legalReview": "Revisão Jurídica {{vendor}} para {{dept}}",
    "stuckAtStep": "Pedidos travados em {{step}}"
  }
}
```

## Componentes novos (além dos já specados)

| Componente | Propósito |
|---|---|
| `<RequestStatusTabs>` | Tabs com counts, URL-synced, Pivot style |
| `<EditColumnsPanel>` | Checkbox list + DND drag handles, persiste preferências |
| `<FilterPanel>` | Side sheet com lista de filtros disponíveis + construção |
| `<SavedFiltersBar>` | Chips de filtros salvos com edit/delete |
| `<QuickFilterModal>` | Modal Cancel/Save estilo PIV-078 |
| `<NewRequestTypeGrid>` | 9-template grid modal |
| `<BulkActionBar>` | Fixed bottom bar com ações em lote |
| `<RequestRow>` | Row component com checkbox + 8 colunas |
| `<VendorCell>` | Logo + nome + categoria inline |
| `<RequesterCell>` | Avatar + nome + squad inline |
| `<AmountCell>` | Moeda mono right-aligned, dupla (BRL + USD subtexto) |

## Arquitetura de dados

### Queries

```tsx
// apps/web/app/[locale]/home/[account]/requests/page.tsx
export default async function RequestsPage({ params, searchParams }) {
  const { tab, filters, page, size, sort } = parseSearchParams(searchParams);

  const q = supabase
    .from('requests')
    .select(`
      id, submission_date, type, amount_brl, amount_usd, currency, step, status,
      requester:users!requester_id(id, name, email, avatar_url, squad),
      vendor:suppliers(id, legal_name, logo_url, category:categories(name))
    `, { count: 'exact' })
    .eq('organization_id', params.account)
    .eq('status', tabToStatus(tab));

  // apply filters
  filters.forEach(f => applyFilter(q, f));

  // sort & paginate
  q.order(sort.col, { ascending: sort.asc })
   .range((page - 1) * size, page * size - 1);

  const { data: requests, count } = await q;
  return <RequestsPage requests={requests} total={count} tab={tab} />;
}
```

### Tabelas necessárias (Pass 1 fixtures)

| Tabela | Propósito |
|---|---|
| `requests` | id, organization_id, requester_id, vendor_id, type, amount_brl, amount_usd, currency, status, step, submission_date |
| `request_events` | audit trail |
| `approval_workflows` | DAG config (Pass 2) |
| `request_templates` | 9 templates iniciais |
| `user_column_preferences` | per-user column visibility/order |
| `saved_filters` | per-user/per-team saved filters |

## Tabs sem schema real (Pass 1)

Todas as tabs usam fixtures. Counts são derivados de `groupBy(status)` nos mocks. Switch de tab filtra client-side no array mockado.

## Bulk actions

- **A aprovar**: `[Aprovar] [Recusar]`
- **Em breve**: `[Exportar]`
- **Rascunho**: `[Excluir]`
- **Em progresso**: `[Exportar]`
- **Aprovado**: `[Exportar] [Reverter]`
- **Recusado**: `[Exportar]`
- **Erro ERP**: `[Reenviar] [Exportar]`

Confirmação via dialog para ações destrutivas/materiais.

## Testes mínimos

- `RequestsPage.test.tsx` — render por tab, URL sync, filtros, paginação.
- `EditColumnsPanel.test.tsx` — toggle, reorder, persist.
- `QuickFilterModal.test.tsx` — add/remove filters, save.
- `NewRequestTypeGrid.test.tsx` — 9 templates, click navigation.
- `BulkActionBar.test.tsx` — show/hide on select, action dispatch.
- `e2e/requests.spec.ts` — auth → requests → tab "A aprovar" → filter + save quick filter → bulk approve 2 → verify toast + count update.

## Acessibilidade

- Tabs: `role="tablist"` + `role="tab"` + keyboard arrow nav.
- Checkbox coluna: shift-click seleciona range.
- Filter panel: trap focus + Esc close.
- Bulk bar: `role="toolbar"` + `aria-live="polite"` for count.
- Amount cell: `aria-label="R$ 130.000 excluindo impostos, equivalente a US$ 151 mil"`.

## Responsividade

- ≥1440: 8 cols visíveis, saved-filters bar inline.
- 1280–1439: 6 cols, scroll horizontal para resto.
- 1024–1279: cola 3 cols default (ID, Solicitante, Valor, ⋯), tabs viram dropdown.
- <1024: sidebar drawer; rows viram cards estilo mobile.

## Riscos e gaps

| Risco | Mitigação |
|---|---|
| MOD 5 sem backend | Fixtures Pass 1; schema Pass 2 |
| 9 templates é muito pra start narrow | Ship 3 (Compra regular, Contrato, Serviço) + grayed "Em breve" para os outros |
| Aprovação DAG (PIV-013 step column) requer engine | Pass 1: step como string livre mockada; DAG engine Pass 3 |
| Bulk approve implica autorização múltipla e auditoria | Pass 1 só mostra UI; wire-up Pass 2 |
| Copy "[Cliente]" Pivot é placeholder masked | Wonow usa "Confidencial" quando subsidiária está mascarada |

## Checklist de aprovação

- [ ] 7 tabs PT-BR estão naturais
- [ ] 8 colunas default estão certas?
- [ ] Edit columns panel + saved filters é Pass 1 ou Pass 2?
- [ ] Bulk actions por tab (lista acima) é correta?
- [ ] 3 templates iniciais (vs 9) para start narrow é OK?
- [ ] Route `/requests` vs `/home/[account]/requests` — seguir padrão Makerkit nested em `[account]`
