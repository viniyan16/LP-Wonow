---
title: Supplier List (Fornecedores) — Design Spec
date: 2026-04-14
phase: Pass 1 — screen 2 of 4
module: MOD 2 Supplier Management (Layer 1 current priority) + MOD 1 Compliance signals inline + MOD 3 Homologação links
status: brainstorming → spec-review
related:
  - docs/superpowers/specs/2026-04-14-workspace-dashboard-design.md
  - AGENTS.md
  - docs/engineering/ui-patterns.md
  - docs/engineering/architecture-patterns.md
benchmarks_canonical:
  - LNK-SRM-01 (Linkana SRM) — primary copy target
  - LNK-PROF-01 (Linkana universal supplier profiles) — primary copy target
  - LNK-COMP-01 (Linkana compliance monitoring) — primary copy target
  - LNK-ONB-01 (Linkana homologação) — CTA entry point
  - PIV-RISK-01 (Pivot vendor risk assessment) — secondary for badge placement + sync-status chip
paper_frames:
  - 1S-0/2A-0 (Linkana Supplier List — filters, risk dots, status badges) — PRIMARY
  - 1S-0/2H-0 (Linkana Supplier Detail — tabs Painel/Perfil Universal/Informações/Convites/Linha do tempo/Performance)
  - 1S-0/3B-0 (Linkana list w/ search type-ahead)
  - 1S-0/3P-0 (Linkana Timeline — COMP-DATA-12 NOW-CRITICAL)
  - 1S-0/2P-0 (Linkana CND detail drill-down)
  - 1T-0/B1-0 (Pivot vendor list — secondary)
theme: tweakcn preto/branco Vercel-style (Geist + Geist Mono + Georgia)
canon_override:
  decision: user
  date: 2026-04-14
  note: |
    This screen IS canon-aligned: Linkana primary + Pivot secondary for supplier-first current scope.
    Matches BENCHMARK_PARITY `wonow_status: now` for LNK-SRM-01, LNK-PROF-01, LNK-COMP-01, LNK-ONB-01.
    Matches BENCHMARK_COMPARISON §1 Supplier Management and §4 Compliance and Risk Surfaces.
  divergences: []
---

# Supplier List — Pass 1 Screen 2

## Objetivo

Hub operacional do supplier-first. Lista densa de fornecedores com:
- Nível de risco por fornecedor (rules engine + BigDataCorp)
- Status de homologação
- Etapa atual do workflow
- Compliance signals Brazil-native inline (CEIS, CNEP, Receita, SEFAZ, TST)

Route: `/home/[account]/suppliers`.

Ponto de entrada para: (a) iniciar homologação nova, (b) drill-down no fornecedor, (c) bulk operations, (d) export.

## Cópia agressiva: Linkana primário

Linkana é o benchmark referenciado em `BENCHMARK_COMPARISON.md` como "primary reference for current build scope". Frames `2A-0` + `2H-0` + `3B-0` + `3P-0` são os alvos diretos.

### Frame-by-frame adoption

| Linkana frame | Pattern | Wonow adoption |
|---|---|---|
| `2A-0` Fornecedores list | Header title + [Iniciar homologação] primary + [Exportar] secondary | ✅ literal |
| `2A-0` toolbar | Search wide + toggle "Iniciados por mim" + chips "Etapas" / "Categorias" / "Filtros avançados" | ✅ literal + salvable quick filters (Pivot `P-S2P 078-079`) |
| `2A-0` columns | Empresa (dot+nome+CNPJ) · Categoria (letter avatar+tipo+responsável) · Etapa (status+data) · Características (5 icon flags) | ✅ + **Wonow additions**: Risco column (RiskBadge), Sync-status chip, Última verificação (last scan timestamp) |
| `2A-0` risk dot | Green / Red / Yellow per linha | ✅ mas substituído por `<RiskBadge size="sm">` com 5 levels Wonow |
| `2A-0` pagination | "Mostrando 1 ao 8 de um total de..." | ✅ PT-BR literal |
| `3B-0` search dropdown | Type-ahead uppercase/lowercase matching | ✅ + highlight matches |
| `2H-0` detail header | Avatar letter + UPPERCASE NAME + CNPJ + badges (Aprovado, Em regularização) + "286 dias de duração" | ✅ |
| `2H-0` tabs | Painel · Perfil Universal · Informações · Convites · Linha do tempo · Performance | ✅ Pass 1 só **Painel / Informações / Linha do tempo**; resto "Em breve" |
| `2H-0` actions | [Emitir relatório] + kebab menu | ✅ |
| `3P-0` timeline | Comment input top + Registros com dots coloridos cronológicos | ✅ — é a NOW-CRITICAL event log reference |
| `2P-0` document drill | Dados da consulta (Data criação, Última atualização, Próxima atualização, Responsável, Status, Pontuação, Anexo) + Histórico Versão 1/2 | ✅ later — Pass 2 para document detail |

## Layout — Supplier List principal

```
┌────────────┬───────────────────────────────────────────────────────────────────┐
│            │  Fornecedores                             [Iniciar homologação][Exportar]
│            │  ─────────────────────────────────────────────────────────────── │
│  Sidebar   │  [🔍 Procurar pelo nome ou CNPJ do fornecedor...][ ○ Iniciados por mim ]
│  (mesma    │  [ ⊙ Etapas ][ ⊙ Categorias ][ ⊙ Risco ][ ⊙ Sync ][ ⊘ Filtros avançados ]
│  do        │  ─────────────────────────────────────────────────────────────── │
│  Work-     │  Empresa                    Risco   Categoria     Etapa              Sync       Últ. scan     Caract.  ⋯
│  space)    │  ● KEEPCLEAR LICENCIAMENTOS  🟡 Méd  [A] Materiais  Aguardando fornec.  ●Sincron. 04/09, 09:12  🏠★⚠ △◇  ⋮
│            │     32.138.431/0001-05             iniciado por      desde 04/09/2024                                    │
│            │     bianca@wonow.com.br           bianca@...                                                             │
│            │  ● VINICOLA SALTON S.A.      🔴 Crít [B] Crítico A   Aprovado            ⚠ Erro   03/09, 14:30  🏠★⚠△◇  ⋮
│            │     87.547.428/0001-37             iniciado por      desde 03/09/2024                                    │
│            │  ● G G MAPA TRANSPORTE ...   🟡 Méd  [A] Serviços    Aguardando fornec.  ●Sincron. 03/09, 11:05  🏠★⚠△◇  ⋮
│            │     04.013.997/0001-75                                                                                   │
│            │  ● JORGE ANDRE DOS REIS...   🟢 Baix [A] Serviços    Aguardando decisão  ●Sincron. 03/09, 08:42  🏠★⚠△◇  ⋮
│            │     07.653.973/0001-79                                                                                   │
│            │  ... (row height 64px com subtexto; virtualizado; max 25 rows/page)                                     │
│            │  ─────────────────────────────────────────────────────────────── │
│            │                                                    Mostrando 1 ao 25 de 842 · < 1 2 3 … 34 >           │
└────────────┴───────────────────────────────────────────────────────────────────┘
```

### Blocos

1. **Page header** (sticky top quando scroll)
   - Esquerda: `<h1>Fornecedores</h1>` Geist 24px semibold.
   - Direita: `[Iniciar homologação]` (primary, abre modal de start) + `[Exportar]` (outline com ícone Download).

2. **Toolbar** (sticky, abaixo do header)
   - Linha 1: Search input (flex-1, placeholder copy literal Linkana) + toggle switch "Iniciados por mim" à direita.
   - Linha 2: chips de filtro `Etapas` · `Categorias` · `Risco` · `Sync` · `Filtros avançados` (último com ícone funnel).
   - Cada chip abre popover com checkboxes multi-select.
   - `Filtros avançados` abre side panel com filtros combinatórios + botão `Salvar filtro` (Pivot quick-filter pattern `P-S2P 078-079`).

3. **Saved filters bar** (quando existirem)
   - Chips: `Críticos ao pendentes (23)` · `Expirando este mês (12)` · `+` (criar novo).
   - Clique aplica filtro, shift+click abre para editar.

4. **Tabela densa**
   - Row hover: `bg-accent/40`.
   - Row click: navega `/suppliers/[id]`.
   - Coluna 1 fixa lateralmente (freeze) em scroll horizontal.
   - Colunas (default):

| Col | Título | Largura | Conteúdo |
|---|---|---|---|
| 1 | `Empresa` | 340px (freeze) | `<RiskDot>` + Nome UPPERCASE (font-medium 14px) + CNPJ mono 11px muted · subtexto 3a linha: "iniciado por {email}" |
| 2 | `Risco` | 100px | `<RiskBadge level>` |
| 3 | `Categoria` | 180px | `<CategoryAvatar letter="A">` + categoria + subtexto classe de criticidade |
| 4 | `Etapa` | 180px | Label + subtexto "desde {date}" |
| 5 | `Sync` | 100px | `<SyncStatusChip state="synced|syncing|error">` |
| 6 | `Últ. scan` | 120px | Timestamp + subtexto humanized ("há 2h") |
| 7 | `Caract.` | 140px | 5 icon flags inline (tooltip no hover) |
| 8 | ⋯ | 40px | DropdownMenu: Ver detalhes / Editar / Reenviar scan / Iniciar homologação / Desativar |

5. **Empty states**
   - Sem fornecedores cadastrados: ilustração + "Nenhum fornecedor ainda" + CTA `[Iniciar primeira homologação]` + link secundário "Importar CSV".
   - Filtro sem resultado: "Nenhum fornecedor corresponde a esses filtros" + botão `Limpar filtros`.
   - Erro de fetch: alert `--destructive` + `[Tentar novamente]`.

6. **Rodapé da tabela**
   - Esquerda: "Mostrando {from} ao {to} de {total} fornecedores" (literal Linkana: "Mostrando 1 ao 8 de um total de...").
   - Direita: paginação numerada `< 1 2 3 … N >` + dropdown `[25 por página ▾]`.

## Componentes novos (além dos do Workspace spec)

| Componente | Propósito |
|---|---|
| `<RiskDot level>` | bolinha 8×8 colored por level (mini version do RiskBadge) |
| `<CategoryAvatar letter color>` | círculo 32px letra + cor (A=green, B=amber, C=red default Linkana; Wonow extensible) |
| `<SyncStatusChip state>` | pill com ícone rotating (syncing) / check (synced) / warning (error) + label |
| `<SupplierRow>` | row component que compõe tudo acima |
| `<QuickFilterChip>` | chip aplicável + menu de edição |
| `<FilterSidePanel>` | side panel reusável com multi-dim filters |
| `<CharacteristicsFlags>` | 5 icons configuráveis por conta, tooltip explica cada |

## Copy PT-BR (chaves i18n)

```ts
// apps/web/public/locales/pt-BR/suppliers.json
{
  "page": {
    "title": "Fornecedores",
    "description": "Todos os fornecedores homologados ou em homologação nesta organização"
  },
  "actions": {
    "startHomologation": "Iniciar homologação",
    "export": "Exportar",
    "importCsv": "Importar CSV",
    "viewDetails": "Ver detalhes",
    "edit": "Editar",
    "rescan": "Reenviar scan",
    "deactivate": "Desativar"
  },
  "toolbar": {
    "searchPlaceholder": "Procurar pelo nome ou CNPJ do fornecedor...",
    "startedByMe": "Iniciados por mim",
    "filters": {
      "stage": "Etapas",
      "category": "Categorias",
      "risk": "Risco",
      "sync": "Sync",
      "advanced": "Filtros avançados"
    },
    "savedFilters": {
      "title": "Filtros salvos",
      "create": "Salvar como filtro",
      "createdByMe": "Meus filtros",
      "teamFilters": "Da equipe"
    }
  },
  "columns": {
    "company": "Empresa",
    "risk": "Risco",
    "category": "Categoria",
    "stage": "Etapa",
    "sync": "Sync",
    "lastScan": "Últ. scan",
    "characteristics": "Características"
  },
  "stage": {
    "awaitingSupplier": "Aguardando fornecedor",
    "awaitingDecision": "Aguardando decisão",
    "approved": "Aprovado",
    "rejected": "Recusado",
    "inReview": "Em revisão",
    "inRegularization": "Em regularização",
    "since": "desde {{date}}"
  },
  "risk": {
    "critical": "Crítico",
    "high": "Alto",
    "medium": "Médio",
    "low": "Baixo",
    "none": "Sem risco"
  },
  "sync": {
    "synced": "Sincronizado",
    "syncing": "Sincronizando",
    "error": "Erro",
    "lastSyncAt": "Última sincronização {{time}}"
  },
  "pagination": {
    "summary": "Mostrando {{from}} ao {{to}} de {{total}} fornecedores",
    "perPage": "{{count}} por página"
  },
  "empty": {
    "noSuppliers": {
      "title": "Nenhum fornecedor ainda",
      "cta": "Iniciar primeira homologação",
      "secondary": "Importar CSV"
    },
    "noMatches": {
      "title": "Nenhum fornecedor corresponde a esses filtros",
      "cta": "Limpar filtros"
    },
    "loadError": {
      "title": "Erro ao carregar fornecedores",
      "cta": "Tentar novamente"
    }
  },
  "characteristics": {
    "strategic": "Estratégico",
    "preferred": "Preferencial",
    "attention": "Requer atenção",
    "minority": "Diversidade",
    "bookmarked": "Favorito"
  }
}
```

## Supplier Detail (drill-down)

Route: `/home/[account]/suppliers/[id]`.

### Layout cabeçalho (literal Linkana `2H-0`)

```
← Voltar
                          Categoria: Crítico A · Exibir demais categorias
 ┌──┐
 │ B│  VINICOLA SALTON S.A.
 └──┘  🏢 87.547.428/0001-37  [Aprovado]  [⚠ Em regularização]  286 dias de duração
       🏷 Marcadores  [+]                                                [Emitir relatório][⋮]

 Painel · Perfil Universal · Informações · Convites · Linha do tempo · Performance
 ─────────────────────────────────────────────────────────────────────────────
```

### Tabs (Pass 1 scope)

| Tab | Pass 1 status | Conteúdo |
|---|---|---|
| `Painel` | ✅ NOW | Resumo: Risk score (gauge) + pendências + próximos vencimentos + alerts recentes |
| `Perfil Universal` | ⏸ Em breve | LATER — Linkana universal profile |
| `Informações` | ✅ NOW | Categoria de documentos (certidões, alvarás, seguros) + drill-down `2P-0` pattern |
| `Convites` | ⏸ Em breve | LATER — supplier self-service portal (LATER-ONBD-05) |
| `Linha do tempo` | ✅ NOW | Audit trail cronológico estilo `3P-0` (NOW-CRITICAL) |
| `Performance` | ⏸ Em breve | LATER — avaliação de desempenho (OUT-OF-SCOPE per REQUIREMENTS) |

### Tab `Painel` conteúdo

- **Risk gauge** (recharts RadialBarChart, 0-100, zones critical/high/medium/low/none) + score numérico.
- **Pendências** (accordion estilo Linkana `2H-0`): "Baixo risco (5)" · "Médio (3)" · "Alto (1)" — expansível listando findings.
- **Próximos vencimentos** (card): 3 documentos mais próximos com countdown `em 12 dias`.
- **Atividade recente** (5 últimos eventos).
- **Detalhes do fornecedor** (sidecard direito): toggle "Fornecedor ativo", campo "Última informação enviada por" + avatar + link.

### Tab `Linha do tempo` (COMP-DATA-12, NOW-CRITICAL)

Literal `3P-0`:

```
Comentário                                                              
┌─────────────────────────────────────────────────────────────────────┐
│ Escreva um comentário...                                             │
│ ────────────────────────────────────────────────────────────────── │
│ 📎 Adicionar um anexo                               [Inserir comentário]
└─────────────────────────────────────────────────────────────────────┘

Registros                                    [ Evento ▾ ][ Filtrar por período ▾ ]
─────────────────────────────────────────────────────────────────────
🔴 Foi encontrada uma pendência em Conflito de Interesses — QSA x QSA  21/06/2024
   de Outros Fornecedores
🔵 Um novo relatório do fornecedor foi gerado por bianca@wonow.com.br  14/06/2024
   📎 arquivo.pdf
🟢 Fornecedor aprovado por bianca@wonow.com.br                          14/06/2024
🟢 Fornecedor foi avançado manualmente por bianca@wonow.com.br          14/06/2024
🟢 Fornecedor foi adicionado por bianca@wonow.com.br                    14/06/2024
```

- Event color semantics: 🔴 finding crítico, 🟠 alto, 🟡 médio, 🔵 info, 🟢 decision/action.
- Attachments inline.
- Filtros: por tipo de evento (Evento/Decisão/Documento/Sistema) e período.

### Tab `Informações` conteúdo

- Breadcrumb sub: `Informações da categoria › {documento}`.
- Grid de cards por categoria (Certidões, Alvarás, Seguros, Fiscal, Bancário, DDI, Código de Conduta, Balanço).
- Cada card list documents dentro + status (Aprovado/Vencido/Pendente) + prazo de renovação.
- Click num documento → drill-down estilo `2P-0`:

```
Dados da consulta                              O que significa esta informação? · Solicitar atualização
─────────────────────────────────────────
Data de criação        23/05/2024, 01:04
Última atualização     23/05/2024, 12:03
Próxima atualização    Atualização não prevista
Responsável            Tribunal Superior do Trabalho · TST
Status                 ✅ Aprovado
Pontuação              Menos 7 pontos
Anexo                  📎 Arquivo 1

                                                               Histórico
                                                               ● Versão 1   23/05/2024
                                                                 Versão 2   23/05/2024
```

## Arquitetura de dados

### Queries (Server Components)

```tsx
// apps/web/app/[locale]/home/[account]/suppliers/page.tsx
export default async function SuppliersPage({ params, searchParams }) {
  const { filters, page, sort } = parseSearchParams(searchParams);
  const supabase = getSupabaseServerClient();

  const { data: suppliers, count } = await supabase
    .from('suppliers')
    .select(`
      id, legal_name, cnpj, category_id, stage, risk_level, risk_score,
      last_scan_at, created_by, created_at,
      sync_status,
      category:categories(id, name, letter, criticality_class),
      characteristics:supplier_characteristics(flag_key),
      assigned_to_user:users!created_by(email, avatar_url)
    `, { count: 'exact' })
    .eq('account_id', params.account)
    .match(filters.match)
    .in('stage', filters.stages ?? [])
    .order(sort.column, { ascending: sort.asc })
    .range((page - 1) * 25, page * 25 - 1);

  return <SupplierList suppliers={suppliers} total={count} filters={filters} />;
}
```

### RLS

- `suppliers` table tem `account_id` com RLS via `public.has_role_on_account(account_id)` (primitivo Makerkit; ver `docs/engineering/rls-security-patterns.md#tenant-mapping-critical`).
- Defense-in-depth: query filtra `.eq('account_id', ...)` explicitamente.

### Tabelas necessárias (Pass 1 usa fixtures mockadas)

| Tabela | Propósito |
|---|---|
| `suppliers` | core: id, account_id, legal_name, cnpj, category_id, stage, risk_level, risk_score, sync_status, last_scan_at, created_by, created_at |
| `categories` | id, name, letter, criticality_class, account_id |
| `supplier_characteristics` | supplier_id, flag_key (strategic/preferred/attention/etc) |
| `supplier_documents` | id, supplier_id, category (CND/Alvará/Seguro/etc), status, valid_until, file_url |
| `supplier_events` | id, supplier_id, type, actor_user_id, payload jsonb, created_at — timeline |
| `compliance_findings` | id, supplier_id, severity, source (CEIS/CNEP/Receita/SEFAZ/TST), evidence_url, detected_at |

## Fixtures mockadas Pass 1

`apps/web/lib/fixtures/suppliers.ts`:

```ts
export const MOCK_SUPPLIERS: SupplierRow[] = [
  {
    id: 'sup_001',
    legal_name: 'KEEPCLEAR LICENCIAMENTOS E SERVICOS LTDA',
    cnpj: '32.138.431/0001-05',
    risk_level: 'medium',
    risk_score: 54,
    category: { letter: 'A', name: 'Materiais - Geral', criticality: 'regular' },
    stage: 'awaiting_supplier',
    stage_since: new Date('2024-09-04'),
    sync_status: 'synced',
    last_scan_at: new Date('2024-09-04T09:12:00'),
    created_by: { email: 'bianca@wonow.com.br', avatar: null },
    characteristics: ['strategic', 'preferred', 'attention'],
  },
  // ... 10-15 realistic rows
];
```

## Testes mínimos

- `SupplierList.test.tsx` — render com 0/1/25 rows, empty state correto, paginação.
- `RiskDot.test.tsx` · `CategoryAvatar.test.tsx` · `SyncStatusChip.test.tsx` — snapshot + variants.
- `FilterSidePanel.test.tsx` — combinações multi-dim, salvar filtro.
- `SupplierRow.test.tsx` — row click navega, dropdown menu items.
- `e2e/suppliers.spec.ts` — auth → suppliers → filtra por risco crítico → abre detalhe → tab Linha do tempo → adiciona comentário → navega de volta.

## Acessibilidade

- Tabela semântica: `<table role="grid">` com `<thead>` sticky.
- Cada row: `role="row"` + `aria-rowindex`. Click usa `Link` não `onClick` (navegação).
- RiskDot/RiskBadge: `aria-label="Risco médio"`.
- Search: `role="searchbox"` + hotkey `/`.
- Filter chips: `aria-pressed` quando ativo.
- Sortable headers: `<button aria-sort="ascending|descending|none">`.

## Responsividade

| Viewport | Comportamento |
|---|---|
| ≥1440px | 8 colunas visíveis |
| 1280–1439 | Scroll horizontal; freeze col 1 |
| 1024–1279 | Colapsa `Sync` e `Caract.` em kebab menu |
| <1024 | Sidebar → drawer; tabela → cards stack (mobile card layout: risco badge topo + nome + CNPJ + etapa + sync abaixo) |

## Riscos e gaps

| Risco | Mitigação |
|---|---|
| `suppliers` table não existe | Fixtures mockadas Pass 1; migration Pass 2 |
| Compliance findings Brazil-native precisam BigDataCorp integration | Pass 1 usa findings mockados; integration Pass 3 |
| 5 icon flags são hardcoded no Linkana — Wonow precisa ser configurável? | Pass 1: fixar 5 keys (strategic/preferred/attention/minority/bookmarked). Configuração por conta vira feature Pass 2+. |
| Categoria A/B/C letter semantic vem de onde? | Linkana usa classificação de criticidade por tipo de fornecedor. Wonow deve derivar de `categories.criticality_class` configurável por tenant. |
| Filtros salvos per-user vs per-team | Pass 1: per-user. Per-team em Pass 2 (Pivot pattern `P-S2P 078-079`). |

## Checklist de aprovação

- [ ] Toolbar literal Linkana (search + toggle + chips de filtro) está OK
- [ ] Colunas default (8 cols) são suficientes?
- [ ] Wonow additions (Risco column explícita, Sync chip, Últ. scan) são prioritárias?
- [ ] 3 tabs NOW + 3 tabs "Em breve" no Supplier Detail está correto?
- [ ] Characteristics flags fixos em 5 keys é aceitável?
- [ ] Fixtures mockadas Pass 1 (sem schema real) é OK?
- [ ] Copy PT-BR soa natural (especialmente stage labels)?
