---
title: Workspace Dashboard — Design Spec
date: 2026-04-14
phase: Pass 1 — anchor screen
module: Platform (shell) + MOD 5 (Pedidos; Intake) + MOD 1 (Compliance signals) + MOD 2 (Fornecedores)
status: brainstorming → spec-review
related:
  - AGENTS.md
  - .planning/PROJECT.md
  - .planning/research/FEATURES.md
  - docs/engineering/ui-patterns.md
  - docs/engineering/architecture-patterns.md
benchmarks:
  - ZIP-I2Pay-001 (Zip Home Dashboard) — aggressive copy target for Variant A
  - PIV-013 (Pivot Requests List) — aggressive copy target for Variant B
paper_artboards:
  - 1U-0 (Zip Screens) → frame 5K-0
  - 1T-0 (Pivot Screens) → frame A5-0
  - 1R-0 (Makerkit Components) — reuse primitives
  - 1Q-0 (Benchmarks Vercel+Peec) — aesthetic anchor
theme: tweakcn preto/branco Vercel-style (Geist + Geist Mono + Georgia)
canon_override:
  decision: user
  date: 2026-04-14
  note: |
    User explicitly chose to deviate from `.planning/research/BENCHMARK_PARITY.md`
    and `.planning/research/BENCHMARK_COMPARISON.md` current-scope guidance.
    Canon prescribes Linkana-primary supplier-first dashboard; this spec
    anchors on Zip/Pivot intake (MOD 5) as user-requested.
    Module priority to be formalized in canon later.
  divergences:
    - DIVERGENCIA-REFERENCIA (benchmark IDs used are Paper frame labels, not canonical feature_keys)
    - DIVERGENCIA-SCOPE (MOD 5 intake foregrounded; canon has it as "later inside Layer 1")
    - DIVERGENCIA-BENCHMARK-PRIORITY (Zip/Pivot used as primary copy targets; canon says Linkana is primary)
    - DIVERGENCIA-DIFFERENTIATORS (6 Wonow differentiators not foregrounded)
    - DIVERGENCIA-SUPPLIER-FIRST (dashboard is request-first, not supplier-first)
---

# Workspace Dashboard — Pass 1 Anchor

## Objetivo

Primeira tela que o usuário vê após login. Ponto de entrada único para o workflow supplier-first. Dupla função:

1. **Operacional** — mostra o que precisa da atenção do usuário agora (aprovações, riscos, vencimentos).
2. **Navegacional** — sidebar expõe todas as áreas do produto; é daqui que o usuário decide para onde ir.

Route: `/home/[account]` (reuse da rota Makerkit de team workspace, mas com conteúdo Wonow).

## Premissas e decisões já tomadas

| Decisão | Valor |
|---|---|
| Re-tematização | `tweakcn` preto/branco (fornecido pelo usuário em 2026-04-14) |
| Copy | PT-BR, via `Trans` do Makerkit |
| Label team/organização | **Não** re-labelar agora; manter "Team" / primitivo Makerkit (confirmado 2026-04-14) |
| Pricing público | Esconder (DIVERGENCIA-PLAT-05) |
| MOD 5 Pedidos | Promovido visualmente para current-build; **governança no canon é later** (confirmado 2026-04-14) |
| Estratégia | "Copy aggressively" Zip + Pivot, sem reinventar |
| Variantes | Gerar **A (Zip-style)** e **B (Pivot-style)**, ambas com sidebar esquerda + tabela densa abaixo |
| Risk tokens | Estender theme com `--risk-critical/high/medium/low/none` (assumido "sim") |
| KPIs | Incluir, mas marcar para refinamento em Pass 2 |

## Theme extension — risk tokens

Adicionar ao `globals.css` do `apps/web`:

```css
:root {
  --risk-critical: var(--destructive);        /* #e54b4f */
  --risk-critical-foreground: var(--destructive-foreground);
  --risk-high: #ffae04;                        /* reuso chart-1 */
  --risk-high-foreground: #000000;
  --risk-medium: #f59e0b;
  --risk-medium-foreground: #000000;
  --risk-low: var(--chart-2);                  /* #2d62ef */
  --risk-low-foreground: #ffffff;
  --risk-none: var(--muted-foreground);
  --risk-none-foreground: var(--background);
}

.dark {
  --risk-critical: #ff5b5b;
  --risk-high: #ffae04;
  --risk-medium: #f59e0b;
  --risk-low: var(--chart-2);                  /* #2671f4 */
  --risk-none: var(--muted-foreground);
}

@theme inline {
  --color-risk-critical: var(--risk-critical);
  --color-risk-critical-foreground: var(--risk-critical-foreground);
  --color-risk-high: var(--risk-high);
  --color-risk-high-foreground: var(--risk-high-foreground);
  --color-risk-medium: var(--risk-medium);
  --color-risk-medium-foreground: var(--risk-medium-foreground);
  --color-risk-low: var(--risk-low);
  --color-risk-low-foreground: var(--risk-low-foreground);
  --color-risk-none: var(--risk-none);
  --color-risk-none-foreground: var(--risk-none-foreground);
}
```

## Elementos compartilhados entre A e B

### Sidebar (esquerda)

Mirror literal da estrutura de Zip e Pivot, traduzido PT-BR. Itens correspondentes a módulos **ainda não construídos** ficam visíveis mas com badge `Em breve` (muted) e `aria-disabled` — mantém fidelidade visual aos benchmarks sem prometer navegação quebrada.

**Variante A (sidebar estilo Zip — dark):**

```
┌─────────────────────────┐
│ [Logo Wonow] [Acme ▾]   │   ← team switcher Makerkit (W-0)
├─────────────────────────┤
│ ☰                        │   ← collapse
│ 🏠 Início                │   ✅ NOW · rota /home/[account]
│ 📋 Filas                 │   Em breve
│ ✅ Aprovações            │   Em breve
│ 🧾 Pedidos               │   ✅ NOW · /requests
│ 🌐 Eventos RFx           │   Em breve
│ ▸ 🏪 Fornecedores        │   ✅ NOW · /suppliers
│ ▸ 💲 Pagamentos          │   Em breve
│ 💳 Cartões               │   Em breve
│ ▾ 📊 Análises            │
│    Resumo Executivo      │   Em breve
│    Desempenho            │   Em breve
│    Gastos                │   Em breve
│    Economia              │   Em breve
│    Exportações           │   Em breve
│ 🧭 Relatórios de Risco   │   ✅ NOW · /risk-reports
│ 💰 Orçamentos            │   Em breve
├─────────────────────────┤
│ [Avatar] Rachel ⋯        │   ← user menu Makerkit rodapé
└─────────────────────────┘
```

- Largura: 240px expandida, 56px colapsada.
- Background: `--sidebar` (#fcfcfc light / #121212 dark).
- Item ativo: fundo `--sidebar-accent`, texto `--sidebar-accent-foreground`.
- Ícones: `lucide-react` 16px, stroke 1.5.
- Font: Geist sans, 13px, weight 500 para items, 11px uppercase tracked para grupos.

**Variante B (sidebar estilo Pivot — light, flat):**

```
┌─────────────────────────┐
│ [Acme ▾]                │   ← workspace switcher com avatar lateral
│ Maxime Blanchard        │   ← usuário logado subtexto
├─────────────────────────┤
│ ⚡ Ações rápidas        │
├─────────────────────────┤
│ 🧾 Pedidos         (6)  │   ✅ NOW · badge mono para count
│ 📦 Ordens de Compra     │   Em breve
│ 📄 Contratos            │   Em breve
│ 🔄 Renovações      (7)  │   Em breve
│ 📥 Recebimentos   (39)  │   Em breve
│ 🧾 Notas Fiscais        │   Em breve
│ 💳 Cartões              │   Em breve
│ 💸 Transações           │   Em breve
│ 💰 Orçamentos           │   Em breve
│ 🏪 Fornecedores         │   ✅ NOW · /suppliers
│ 📊 Análises             │   Em breve
│ 🧭 Relatórios de Risco  │   ✅ NOW · /risk-reports
│ 📋 Resumo Exec          │   Em breve
├─────────────────────────┤
│ ⚙️              🌓       │   ← settings + theme toggle rodapé
└─────────────────────────┘
```

- Largura: 220px.
- Background: `--sidebar` (#fcfcfc).
- Badges de count: `font-mono`, pill cinza `--muted` com número em `--foreground`.
- Sem agrupamento (flat), igual Pivot.

### Topbar (ambas variantes)

- Altura 56px, border-bottom `--border`, background `--background`.
- Esquerda: breadcrumb ou título da página.
- Centro/direita (Variant A): busca global com AI (`⌘K`, ícone sparkles), depois ações.
- Direita: sino notificações (badge vermelho quando novas) · ícone configurações · help (?) · **`[+ Novo Pedido]`** botão primário (`bg-primary text-primary-foreground`).

### Primitivos reusados de Makerkit (artboard 1R-0)

| Primitivo | Uso |
|---|---|
| Team Switcher (W-0) | Switch de organização no topo da sidebar |
| User Menu | Rodapé sidebar (A) ou topbar (B) |
| Card | KPI cards, info cards |
| Button | CTA primário, secundários, ghost |
| Badge | Status pills, counts |
| DropdownMenu | Menu actions por linha, filtros |
| Avatar | Requester, Vendor, User |
| Input | Busca global, filtros |
| Tabs | Status tabs (Variant B) |
| Separator | Entre sections |
| Skeleton | Loading states |
| EmptyState | Quando sem dados |

### Novo componente: `<RiskBadge>`

```tsx
type RiskLevel = "critical" | "high" | "medium" | "low" | "none";

<RiskBadge level="critical">Em risco</RiskBadge>
// Renderiza:
// <span className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium
//                  bg-risk-critical text-risk-critical-foreground">
//   <AlertTriangle className="size-3" /> Em risco
// </span>
```

Ícone por level: `critical` → `AlertTriangle`, `high` → `AlertCircle`, `medium` → `Info`, `low` → `CheckCircle2`, `none` → `Minus`.

### Novo componente: `<KpiCard>`

```tsx
<KpiCard
  title="Pedidos Abertos"
  value={124}
  delta={{ value: 12, direction: "up", period: "7d" }}
  sparkline={series}
  href="/home/[account]/requests?status=open"
  icon={<ClipboardList />}
/>
```

- Número: `font-mono`, 32px (Variant A compact) ou 40px (Variant B proeminente).
- Delta: seta colorida + percent + label período.
- Sparkline (recharts) mini linechart 80×32px (Variant B só).
- Clicável completo (card-level link).

---

## VARIANTE A — Zip-style (Home Dashboard)

Fidelidade direta a **ZIP-I2Pay-001** (frame 5K-0). "Feed dominante, what needs me now."

### Layout

```
┌────────────┬───────────────────────────────────────────────────────────┐
│            │  ┌─ Topbar: [crumb] [🔍 Buscar ou perguntar ⌘K] 🔔⚙︎?[+ Novo Pedido]
│            │  ├──────────────────────────────────────────────────────┤
│  Sidebar   │                                                           │
│  dark      │         Olá Rachel, com o que posso te ajudar hoje?       │
│  240px     │                                                           │
│            │         [ 🔍 Buscar ou perguntar ao Wonow AI    ⌘K ] ✨  │
│            │                                                           │
│            │         [ Para você ]  [ Criar pedido ]  [ Descobrir… ]  │
│            │                                                           │
│            │  ┌─────────────────────────────┬──────────────────────┐   │
│            │  │ 📋 A fazer                   │ 📊 Aprovações no    │   │
│            │  │                               │    prazo            │   │
│            │  │ ⚠ 22 aprovações atrasadas    │                      │   │
│            │  │ 📦 1 OC aguarda recebimento  │ Minhas aprovações   │   │
│            │  │ 💲 48 notas não atribuídas   │   80%  ↓13%          │   │
│            │  │ 💰 40 faturas p/ pagamento   │                      │   │
│            │  │                               │ Fila de compras     │   │
│            │  │                               │   100% -%            │   │
│            │  │                               │                      │   │
│            │  │                               ├──────────────────────┤   │
│            │  │                               │ 👥 Seguindo         │   │
│            │  │                               │              [Ver ▾]│   │
│            │  │                               │                      │   │
│            │  │                               │ 2 pedidos · 2 abertos│   │
│            │  │                               │ • 446  Brian Batz   │   │
│            │  │                               │        EE Event $45K│   │
│            │  │                               │   1541 Salesloft… │   │
│            │  ├─────────────────────────────────────────────────┤   │
│            │  │ ☑ Precisam da minha aprovação        [Ver tudo]  │   │
│            │  │ [27 Atuais]  [108 Em breve]                       │   │
│            │  │ ──────────────────────────────────────────────── │   │
│            │  │ Pedido 390 Evergreen · R$20,9K                   │   │
│            │  │ Compra · Revisão de Compras       🔴 Pronto      │   │
│            │  │ Pedido 492 Evergreen · R$25K                     │   │
│            │  │ Compra · Revisão de Segurança     🟡 Em progresso│   │
│            │  │ Pedido 492 Evergreen · R$25K                     │   │
│            │  │ Compra · Aprovação de TI          🔴 Pronto      │   │
│            │  │ ... (lista, 44px row, scroll)                     │   │
│            │  └─────────────────────────────────────────────────┘   │
└────────────┴───────────────────────────────────────────────────────────┘
```

### Blocos (ordem vertical)

1. **Hero greeting** (center)
   - Texto: `Olá, {user.first_name}. Com o que posso te ajudar hoje?`
   - `text-2xl font-semibold text-center` · Geist sans.
2. **Search/AI bar** (center, max-width 720px)
   - Input + ícone `Search` à esquerda + botão `✨ AI` à direita + hint `⌘K`.
   - Placeholder: `Buscar ou perguntar ao Wonow AI`.
3. **Pill tabs** (center, 3 pills)
   - `Para você` (ativa) · `Criar pedido` · `Descobrir fornecedores`.
   - Pill ativa: `bg-background border border-border shadow-sm`.
4. **Grid 2 colunas (2:1)** para cards informativos:
   - **Esquerda: `A fazer`** (Card) — lista de 4 items com ícone + texto. Cada item é link.
   - **Direita (stack):**
     - **`Aprovações no prazo`** (Card) — 2 métricas (Minhas aprovações / Fila de compras) com % e delta em vermelho se negativo.
     - **`Seguindo`** (Card) — contador + lista curta de pedidos seguidos pelo usuário.
5. **Full-width: `Precisam da minha aprovação`** (Card)
   - Header: título + link `Ver tudo`.
   - Tabs internos: `Atuais (27)` `Em breve (108)`.
   - Lista densa de requests com: título + subtítulo (tipo · step) + status pill à direita.
   - Row hover: `bg-accent/50`.

### KPIs (marcados para refinamento Pass 2)

Não usa `<KpiCard>` proeminente. KPIs ficam embutidos nos cards "A fazer" e "Aprovações no prazo" — estilo Zip. Em Pass 2 decide se promove alguns para KPI strip.

### Copy PT-BR

```ts
// apps/web/public/locales/pt-BR/workspace.json
{
  "greeting": "Olá, {{name}}. Com o que posso te ajudar hoje?",
  "search": {
    "placeholder": "Buscar ou perguntar ao Wonow AI",
    "hint": "⌘K"
  },
  "pills": {
    "forYou": "Para você",
    "newRequest": "Criar pedido",
    "discover": "Descobrir fornecedores"
  },
  "todos": {
    "title": "A fazer",
    "overdueApprovals": "{{count}} aprovações atrasadas",
    "poReceiving": "{{count}} OC aguarda recebimento",
    "unassignedInvoices": "{{count}} notas não atribuídas",
    "billsToPay": "{{count}} faturas prontas para pagamento"
  },
  "approvalsOnTime": {
    "title": "Aprovações no prazo",
    "myApprovals": "Minhas aprovações",
    "procurementQueue": "Fila de compras"
  },
  "following": {
    "title": "Seguindo",
    "summary": "{{count}} pedidos · {{open}} abertos",
    "viewDashboard": "Ver painel"
  },
  "needsApproval": {
    "title": "Precisam da minha aprovação",
    "viewAll": "Ver tudo",
    "tabCurrent": "Atuais",
    "tabUpcoming": "Em breve",
    "status": {
      "readyToStart": "Pronto para iniciar",
      "inProgress": "Em progresso"
    }
  },
  "actions": {
    "newRequest": "Novo Pedido"
  }
}
```

### Empty states

- `A fazer` vazio → ilustração simples + "Nenhuma tarefa pendente. Você está em dia." + CTA `Criar pedido`.
- `Seguindo` vazio → "Você ainda não segue nenhum pedido. Siga um pedido para acompanhar atualizações."
- `Precisam da minha aprovação` vazio → "Nenhuma aprovação pendente para você agora."

### Responsividade

- ≥1280px: layout 2-col como mostrado.
- 1024–1279px: stack vertical (A fazer, depois Aprovações+Seguindo, depois Aprovações pendentes).
- <1024px: sidebar colapsa para drawer, tudo empilha.

---

## VARIANTE B — Pivot-style (Requests-first table)

Fidelidade direta a **PIV-013** (frame A5-0). "Control tower, dense table."

### Layout

```
┌────────────┬─────────────────────────────────────────────────────────┐
│            │  ┌─ Topbar minimal ────────────────────────────────────┤
│            │  │ Workspace                     [Export] [+ Novo Pedido]
│            │  ├──────────────────────────────────────────────────────┤
│  Sidebar   │                                                          │
│  light     │  ┌──────┬──────┬──────┬──────┐                         │
│  220px     │  │ KPI1 │ KPI2 │ KPI3 │ KPI4 │ ← KpiCard proeminente   │
│            │  │ 124  │  8   │  3   │  12  │   com sparkline          │
│            │  │Abertos│Aprov.│Risco │Expir.│   [Período: 30d ▾]      │
│            │  └──────┴──────┴──────┴──────┘                         │
│            │                                                          │
│            │  ┌─ Banner ─────────────────────────────────────────┐  │
│            │  │ ⚠ Revisão Jurídica Acme SAS para TI              │  │
│            │  │ ⚠ Todos pedidos travados em Onboarding Fornecedor│  │
│            │  └──────────────────────────────────────────────────┘  │
│            │                                                          │
│            │  Pedidos                                                 │
│            │  [ 🔍 Buscar por ID, solicitante ou fornecedor ][Filtros]│
│            │                                                          │
│            │  [A aprovar(6)] [Em breve(16)] [Rascunho(57)]           │
│            │  [Em progresso(76)] [Aprovado(764)] [Recusado(122)]     │
│            │  [Erro ERP(10)]                       [Editar colunas]  │
│            │  ────────────────────────────────────────────────────── │
│            │  ID      Data        Tipo      Solicitante  Fornecedor  Valor        Etapa atual      │
│            │  REQ-2751 09/09/25   Regular   Simon L.    Salesforce   R$200,00    Val. orçamento   │
│            │  REQ-2703 28/08/25   [Cliente] Maxime B.   Heroku       R$130.000   Revisão CEO      │
│            │  REQ-2497 08/07/25   [Cliente] Maxime B.   Docusign     R$130.000   Revisão CEO      │
│            │  REQ-2009 03/04/25   Regular   Ethan A.    Amazon       R$1,00      Val. orçamento   │
│            │  ... (paginação no rodapé)                                                            │
└────────────┴─────────────────────────────────────────────────────────┘
```

### Blocos (ordem vertical)

1. **Page header**
   - Esquerda: `<h1>Workspace</h1>` · Geist sans 24px semibold.
   - Direita: `[Exportar]` (outline) `[+ Novo Pedido]` (primary).

2. **KPI strip** (4 cards lado a lado, gap 12px, full width)

   | # | Título | Valor exemplo | Delta exemplo | Sparkline | Destino |
   |---|---|---|---|---|---|
   | 1 | Pedidos Abertos | `124` | `▲ 12% · 7d` | sim | `/requests?status=open` |
   | 2 | Aprovações Pendentes | `8` | `! atenção` | sim | `/requests?filter=my-approvals` |
   | 3 | Fornecedores em Risco | `3` | `● urgente` | sim, `--risk-critical` | `/suppliers?filter=at-risk` |
   | 4 | Documentos Expirando | `12` | `≤30d` | sim | `/suppliers?filter=expiring` |

   - `<KpiCard>` com `variant="prominent"`.
   - Dropdown `[Período: 30d ▾]` no canto direito acima da strip, afeta delta+sparkline (7d/30d/90d).
   - **Marcado para refinamento Pass 2.** Ranking de KPIs e quais deltas usar é hipótese; validar com usuário antes de implementar.

3. **Alert banners** (opcional, quando houver)
   - Estilo Pivot: pill pequena cinza com ícone de warning + texto linkável.
   - Max 2 visíveis, botão `Ver todos (5)` quando exceder.

4. **Section heading** `Pedidos` + searchbar + `[Filtros]`
   - Search input placeholder: `Buscar por ID, solicitante ou fornecedor`.
   - `[Filtros]` abre side panel com multi-dim (reuse PIV-068 padrão).

5. **Status tabs** (reuse primitivo `Tabs` shadcn)
   - `A aprovar (6)` · `Em breve (16)` · `Rascunho (57)` · `Em progresso (76)` · `Aprovado (764)` · `Recusado (122)` · `Erro ERP (10)`.
   - Counts em badge mono pequena ao lado.
   - Tab ativa: underline `--primary` + texto `--foreground` bold.
   - Tabs inativas: texto `--muted-foreground`.
   - Canto direito dessa linha: `[Editar colunas]` (ghost button, reuse PIV-062 padrão).

6. **Tabela densa**
   - Colunas default:
     - `ID` (font-mono, 12px, cor `--muted-foreground`)
     - `Data de envio` (sortável, default DESC)
     - `Tipo` (badge outline)
     - `Solicitante` (Avatar + nome + cargo/squad em subtexto)
     - `Fornecedor` (logo 20×20 + nome + categoria em subtexto)
     - `Valor (s/ impostos)` (alinhado direita, font-mono, com valor em BRL principal + conversão USD em subtexto se aplicável)
     - `Etapa atual` (pill textual)
   - Row height: 64px (com subtexto) · Pivot usa altura generosa.
   - Hover: `bg-accent/40`.
   - Row click: navega para `/requests/[id]`.
   - Empty state: ilustração + "Nenhum pedido nesta aba" + CTA `[+ Novo Pedido]`.
   - Paginação rodapé: `1-20 de 764 · < 1 2 3 … >`.

### Copy PT-BR adicional

```ts
{
  "page": { "title": "Workspace" },
  "kpi": {
    "openRequests": "Pedidos Abertos",
    "pendingApprovals": "Aprovações Pendentes",
    "suppliersAtRisk": "Fornecedores em Risco",
    "expiringDocs": "Documentos Expirando",
    "period": { "7d": "7 dias", "30d": "30 dias", "90d": "90 dias" }
  },
  "banners": {
    "legalReview": "Revisão Jurídica {{vendor}} para {{dept}}",
    "stuckAtStep": "Pedidos travados em {{step}}"
  },
  "requests": {
    "searchPlaceholder": "Buscar por ID, solicitante ou fornecedor",
    "filters": "Filtros",
    "editColumns": "Editar colunas",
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
      "step": "Etapa atual"
    }
  },
  "actions": {
    "export": "Exportar",
    "newRequest": "Novo Pedido"
  }
}
```

### Empty states

- Sem pedidos (qualquer tab): ilustração + "Nenhum pedido nesta aba" + CTA `[+ Novo Pedido]`.
- Sem fornecedores em risco (KPI): card mostra `0` sem delta, sparkline flat cinza.

### Responsividade

- ≥1440px: 4 KPI cards em row, tabela full width (7 colunas).
- 1280–1439px: 4 KPI cards em row, tabela com scroll horizontal.
- 1024–1279px: KPI strip vira 2×2 grid, tabela colapsa cols `Tipo` e `Etapa atual` para dropdown.
- <1024px: sidebar drawer; KPIs stack; tabela vira lista card-style.

---

## Decisão arquitetural: qual variante implementar?

**Recomendação do autor do spec:** construir **ambas como feature-flagged variants** e testar com 3–5 usuários internos antes de decidir. Isso é barato porque compartilham:

- Mesma sidebar (só muda skin dark/light)
- Mesma topbar
- Mesmo `<RiskBadge>`, `<KpiCard>`, mesmos hooks de data-fetching
- Mesma copy (reuso das chaves i18n)

O que é diferente: layout de conteúdo abaixo do topbar. Encapsular em 2 componentes `<WorkspaceZipLayout>` e `<WorkspacePivotLayout>` e trocar via feature flag `workspace_dashboard_variant: "zip" | "pivot"`.

Custo adicional estimado: ~20% vs implementar uma só.

**Alternativa (se prazo apertado):** escolher **Variant B (Pivot)** — a tabela densa de pedidos é o coração do workflow supplier-first, casa com o padrão Linkana do supplier list (mesma vibe de tabela densa), e o Pivot style é visualmente mais próximo do tweakcn preto/branco Vercel (Zip usa black sidebar que exige tratamento diferente no dark mode).

## Arquitetura de dados (alto nível)

Ambas variantes leem em Server Components (padrão `Server Component Read` — `docs/engineering/architecture-patterns.md`):

```tsx
// apps/web/app/[locale]/home/[account]/page.tsx
export default async function WorkspacePage({ params }) {
  const supabase = getSupabaseServerClient();
  const account = await loadAccount(params.account);

  const [todos, approvals, risks, expiring, recentRequests] = await Promise.all([
    loadTodos(account.id),
    loadApprovals(account.id, user.id),
    loadSuppliersAtRisk(account.id),
    loadExpiringDocs(account.id),
    loadRecentRequests(account.id, { status: 'needs-my-approval' }),
  ]);

  const variant = await getFeatureFlag('workspace_dashboard_variant', account.id);

  return variant === 'zip'
    ? <WorkspaceZipLayout {...data} />
    : <WorkspacePivotLayout {...data} />;
}
```

RLS enforcement: `account_id` em toda query via `public.has_role_on_account(account_id)` (padrão `RLS-first Data Access`; ver `docs/engineering/rls-security-patterns.md#tenant-mapping-critical`).

### Tabelas envolvidas (precisarão existir; ainda não implementadas)

| Tabela | Propósito | Pass futuro |
|---|---|---|
| `requests` | Pedidos (MOD 5) | deferred; mockar com fixtures em Pass 1 |
| `approvals` | Fila de aprovações por usuário | deferred; mockar |
| `suppliers` | Fornecedores (MOD 2) | Pass 2–3 |
| `supplier_documents` | Docs com `expires_at` (MOD 3) | Pass 2–3 |
| `risk_reports` | Última avaliação de risco por supplier (MOD 1) | Pass 3 |

**Pass 1 scope realista:** implementar só o **shell visual** (sidebar + topbar + layout) + uma das variantes com **dados mockados** (fixtures em `apps/web/lib/fixtures/workspace.ts`), para validar design antes de amarrar schemas.

## Testes (Pass 1)

Mínimo:
- `WorkspacePage.test.tsx` — renderiza ambas variantes sob flag, passa props mockadas, snapshot.
- `RiskBadge.test.tsx` — renderiza os 5 levels com classes corretas.
- `KpiCard.test.tsx` — renderiza valor, delta positivo/negativo, empty state.
- `e2e/workspace.spec.ts` (Playwright) — auth → workspace → clicar KPI "Pedidos Abertos" → assert navega para `/requests?status=open`.

## Acessibilidade

- Sidebar: `role="navigation"` + `aria-label="Navegação principal"`.
- KPI cards: cada um tem `role="link"` + `aria-label` descritivo (`"Pedidos Abertos: 124, aumento de 12% nos últimos 7 dias"`).
- RiskBadge: `role="status"` + `aria-label="Nível de risco: crítico"`.
- Tabela: `role="table"`, headers `scope="col"`, rows com `aria-rowindex`.
- Contraste: todos os pares fg/bg validados vs WCAG AA (Geist 13px precisa ≥ 4.5:1).

## Riscos e gaps conhecidos

| Risco | Mitigação |
|---|---|
| **MOD 5 (Pedidos) não existe no backend** | Fixtures mock em Pass 1; promoção formal no canon fica later (decisão do usuário 2026-04-14) |
| **KPIs são hipótese, não validados** | Marcar explicitamente como "refinamento Pass 2"; não implementar lógica real até validar |
| **Sidebar com muitos "Em breve"** pode parecer inacabado | Alternativa: mostrar só os 4 links NOW + seção colapsada "Roadmap" com os demais |
| **DIVERGENCIA-PLAT-05** (pricing público) | Esconder `/pricing` route via config; nota no ADR |
| **DIVERGENCIA-THEME-EXT** (risk tokens) | Documentar extensão em `docs/engineering/ui-patterns.md` |
| **Zip dark sidebar vs Pivot light sidebar** | Ambas suportadas pelo tweakcn (var `--sidebar`); Variant A override: `.sidebar { --sidebar: var(--foreground); --sidebar-foreground: var(--background); }` |

## Próximos passos (depois da aprovação deste spec)

1. **Escrever specs das outras 3 telas** (Supplier List, Requests, Risk Report) seguindo mesmo formato.
2. **Invocar `writing-plans`** para plano de implementação do shell + Variant B (recomendado) do Workspace.
3. **Phase 4: authoring no Paper** — desenhar ambas variantes em alta fidelidade no artboard G-0.
4. **Designer's-eye review** (Phase 3) em cima dos mockups Paper.

---

## Checklist de aprovação (usuário revisar)

- [ ] Theme extension com `--risk-*` tokens está OK
- [ ] Sidebar PT-BR (estrutura + items) está fiel a Zip/Pivot
- [ ] Itens "Em breve" para módulos não construídos é aceitável (vs esconder)
- [ ] Variante A (Zip) copy PT-BR está natural
- [ ] Variante B (Pivot) copy PT-BR está natural
- [ ] Recomendação "implementar ambas feature-flagged" está OK vs "só uma"
- [ ] Se escolher só uma: **A ou B?**
- [ ] KPIs marcados como "refinamento Pass 2" é aceitável
- [ ] Pass 1 com fixtures mockadas (sem schema real) é aceitável
- [ ] Testes mínimos listados são suficientes
- [ ] Riscos listados estão cobertos

Peça o próximo spec (Supplier List / Requests / Risk Report) só depois de aprovar este.
