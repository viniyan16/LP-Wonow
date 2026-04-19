---
title: Wonow Design System — Tokens + Components + Variant Patterns
date: 2026-04-15
phase: Pass 2 — companion to surface specs (Supplier Detail and the next 4)
status: brainstorming → spec-review
related:
  - docs/superpowers/specs/2026-04-15-supplier-detail-design.md (first consumer)
  - docs/superpowers/specs/2026-04-14-supplier-list-design.md (Pass 1 — should converge to this baseline in Pass 2)
  - docs/superpowers/specs/2026-04-14-workspace-dashboard-design.md (idem)
  - docs/superpowers/specs/2026-04-14-risk-report-design.md (idem)
  - docs/superpowers/specs/2026-04-14-requests-design.md (idem)
  - apps/web/AGENTS.md
  - packages/ui/AGENTS.md
  - .agents/skills/vercel-react-best-practices/
baseline_palette: Vercel/shadcn (provided by user 2026-04-15)
font_stack:
  - sans: Geist (next/font/google)
  - serif: Georgia (next/font/google) — restricted to long-form prose only
  - mono: Geist Mono (next/font/google)
paper_baseline_frames:
  - 1H2-0 (Wonow Zip — Supplier List)
  - 2AF-0 (Wonow Pivot — Supplier List)
  - 197F-0 (Wonow Zip — Supplier Detail)
  - 19ER-0 (Wonow Pivot — Supplier Detail)
---

# Wonow Design System

A token-first design system for the supplier-first Layer 1 build. Two visual variants — **Zip Style** (decision-first, dashboard-loud) and **Pivot Style** (identity-first, audit-dense) — share a single token catalog and component library. The variants differ in archetype and density, not in palette or chrome.

This spec is the single source of truth for visual decisions consumed by the remaining surfaces in the Pass 2 queue (Compliance Workspace, Contract, Homologation/Docs) and any later surface (incl. future Login customization).

## 0. How to use this document

1. **For tokens**: never hardcode hex values in components. Always reference a token name from §1. If a needed token is missing, add it here first, then implement.
2. **For components**: §3 lists every reusable component with its visual contract, props, and where it lives in code. Implement once in `packages/ui/src/wonow/` (or `packages/features/suppliers/src/components/` when domain-specific).
3. **For variant decisions on a new surface**: §4 lists the patterns Zip and Pivot diverge on. Pick a pattern per variant from those tables.
4. **For new surfaces**: §5 maps every queued surface to the components it needs from §3, so you can scope implementation by component reuse rather than screen rebuild.

## 1. Token Catalog

### 1.1 Color tokens — Vercel/shadcn baseline

Source: user-provided `globals.css` 2026-04-15. These map 1:1 to Tailwind v4 `@theme inline` declarations.

#### Surfaces & text

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#fcfcfc` | `#000000` | Page background, sidebar, workspace |
| `--foreground` | `#000000` | `#ffffff` | Body text |
| `--card` | `#ffffff` | `#090909` | Dashboard cards, modal bodies, account card |
| `--card-foreground` | `#000000` | `#ffffff` | Card body text |
| `--popover` | `#fcfcfc` | `#121212` | Dropdown menus, tooltips body |
| `--popover-foreground` | `#000000` | `#ffffff` | Popover text |
| `--muted` | `#f5f5f5` | `#1d1d1d` | Subtle backgrounds (DATA_UNAVAILABLE bg, hover inactive rows) |
| `--muted-foreground` | `#525252` | `#a4a4a4` | Secondary text, supporting copy |
| `--accent` | `#ebebeb` | `#333333` | Sidebar item active background, count badge default |
| `--accent-foreground` | `#000000` | `#ffffff` | Text on accent |
| `--secondary` | `#ebebeb` | `#222222` | Secondary surface (chip background, neutral pill) |
| `--secondary-foreground` | `#000000` | `#ffffff` | Text on secondary |

#### Action and feedback

| Token | Light | Dark | Use |
|---|---|---|---|
| `--primary` | `#000000` | `#ffffff` | Filled buttons, active sidebar text+square, primary CTAs |
| `--primary-foreground` | `#ffffff` | `#000000` | Text on primary |
| `--destructive` | `#e54b4f` | `#ff5b5b` | Destructive button bg, REJECT severity foreground |
| `--destructive-foreground` | `#ffffff` | `#000000` | Text on destructive |
| `--border` | `#e4e4e4` | `#242424` | Default border (cards, inputs, tables) |
| `--input` | `#ebebeb` | `#333333` | Input control background |
| `--ring` | `#000000` | `#a4a4a4` | Focus ring |

#### Charts (used as semantic colors)

| Token | Hex | Wonow semantic role |
|---|---|---|
| `--chart-1` | `#ffae04` | **Warn** / FLAG severity / lifecycle REVIEW dot / contract EXPIRANDO |
| `--chart-2` | `#2d62ef` | **Info** / inline links / scraper provenance dot / `Ver mais →` accent |
| `--chart-3` | `#a4a4a4` | Neutral muted accent |
| `--chart-4` | `#e4e4e4` | Subtle separator accent |
| `--chart-5` | `#747474` | Tertiary text variant |

#### Sidebar (separate scale to allow future tone variation)

| Token | Light | Dark |
|---|---|---|
| `--sidebar` | `#fcfcfc` | `#121212` |
| `--sidebar-foreground` | `#000000` | `#ffffff` |
| `--sidebar-primary` | `#000000` | `#ffffff` |
| `--sidebar-primary-foreground` | `#ffffff` | `#000000` |
| `--sidebar-accent` | `#ebebeb` | `#333333` |
| `--sidebar-accent-foreground` | `#000000` | `#ffffff` |
| `--sidebar-border` | `#ebebeb` | `#333333` |
| `--sidebar-ring` | `#000000` | `#a4a4a4` |

### 1.2 Color tokens — Wonow severity extensions

The shadcn baseline does not ship a `success` token nor severity bg/border families. Wonow needs these for compliance UX (REJECT/FLAG/PASSED/DATA_UNAVAILABLE) and lifecycle states. Add to `globals.css` under `@theme inline`:

| Token | Light | Dark | Use |
|---|---|---|---|
| `--success` | `#15803d` | `#22c55e` | PASSED severity foreground, lifecycle ACTIVE dot, document VIGENTE |
| `--success-foreground` | `#ffffff` | `#000000` | — |
| `--success-bg` | `#f0fdf4` | `#052e16` | PASSED row background, success banner background |
| `--success-border` | `#bbf7d0` | `#14532d` | PASSED row border |
| `--warn-bg` | `#fffbeb` | `#1a1410` | FLAG row background, REVIEW lifecycle pill background |
| `--warn-border` | `#fde68a` | `#451a03` | FLAG row border |
| `--warn-foreground` | `#b45309` | `#fbbf24` | FLAG text (better contrast than `chart-1` on light bg) |
| `--critical-bg` | `#fef2f2` | `#1f0808` | REJECT row background, BLOQUEADO lifecycle pill background |
| `--critical-border` | `#fecaca` | `#450a0a` | REJECT row border |
| `--critical-foreground` | `#b91c1c` | `#fca5a5` | REJECT text + actor "VENCIDO" copy |

Naming rule: `--<severity>-bg/border/foreground` triplet for any future severity (e.g. introducing `--info-bg`/`-border` if needed for inline blue notices). Never invent ad-hoc hex per surface.

### 1.3 Typography

```ts
// apps/web/app/layout.tsx
const fontSans = Geist({ subsets: ['latin'], variable: '--font-sans' });
const fontSerif = Georgia({ subsets: ['latin'], variable: '--font-serif' });
const fontMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });
```

Type scale (Geist sans unless noted):

| Token | Size / Line / Tracking | Use |
|---|---|---|
| `display` | 32 / 36 / -0.02em / 600 | Zip hero supplier name, big-number callouts |
| `h1` | 24 / 30 / -0.01em / 600 | Page title (Pivot identity-first hero, page-level pages) |
| `h2` | 18 / 24 / -0.01em / 600 | Sidebar account name, modal titles, Pivot left-rail name |
| `h3` | 14 / 20 / 0 / 600 | Section heading, card title, finding rule label |
| `body` | 13 / 18 / 0 / 400 | Default text, sidebar item label, table cell, finding evidence |
| `small` | 12 / 16 / 0 / 400 | Supporting copy, breadcrumb, chip |
| `xs` | 11 / 14 / 0 / 400 | Inline meta, secondary chip text |
| `caption` | 10 / 14 / 0 / 400 | Source badges, muted caption |
| `mono-sm` | 11 / 14 / 0 / 500 (Geist Mono) | CNPJ, rule_id, hashes |
| `mono-xs` | 9 / 12 / 0.10em uppercase / 600 (Geist Mono) | Section/group labels (`CADASTRO`, `COMPLIANCE`), finding section header (`REJECT`, `FLAG`) |

Georgia (serif) is reserved for long-form prose like Privacy Policy and Terms of Service (`LEGAL-01`, `LEGAL-02`). Never use it in app chrome.

### 1.4 Spacing scale

Tailwind default scale × `--spacing: 0.25rem` = 4px base. Common values:

| Token | px | Use |
|---|---|---|
| `gap-1` | 4 | Tight chip rows, inline icon+text |
| `gap-2` | 8 | Default action stack vertical gap, button icon-text |
| `gap-3` | 12 | Card row gap inside grid, action bar horizontal gap |
| `gap-4` | 16 | Section internal padding, card grid row gap |
| `gap-5` | 20 | Workspace internal padding, card grid column gap |
| `gap-6` | 24 | Page padding |
| `p-3` `p-4` `p-5` | 12 / 16 / 20 | Card / row / hero padding ladder |

### 1.5 Border radius

| Token | px | Use |
|---|---|---|
| `--radius-sm` | 4 | Chip, small badge corners |
| `--radius-md` | 6 | Button, input, sidebar item, finding row |
| `--radius-lg` | 8 | Card, modal, alert banner |
| `--radius-xl` | 12 | Outer page frame, large container |
| `--radius` | 0.5rem (8) | Default for "card" semantic |
| Pill | 999 | Status chip, lifecycle pill, count badge, dot indicators |

### 1.6 Shadow

Use sparingly. The aesthetic is flat-with-borders; shadow is for elevation hint only.

| Token | Use |
|---|---|
| `--shadow-2xs` | Default subtle card lift (used on dashboard cards) |
| `--shadow-xs` | Same, alias |
| `--shadow-sm` | Hover state on cards |
| `--shadow-md` | Dropdown popover |
| `--shadow-lg` | Modal dialog |

### 1.7 Iconography

- Source: `lucide-react`. Default size 14px in chrome, 16px in actions, 12px in chips.
- Stroke width 1.5.
- Icons inherit `currentColor`; never hardcode color.
- Severity dots (`width: 6px; height: 6px; border-radius: 999px`) are filled colored circles, not icons. They share the same color tokens as the severity row backgrounds.

### 1.8 Motion

- Default transition: `150ms ease-out` on hover/focus state changes (background, border, text color).
- Modal / drawer enter: `200ms ease-out` with `translateY(8px)` initial offset.
- Skeleton shimmer: `1500ms` infinite linear gradient.
- Avoid spring physics. Avoid scroll-triggered animation.

## 2. Layout Primitives

### 2.1 Page frame

```
┌──────────────────────────────────────────────────────────┐
│ ┌────────┐ ┌──────────────────────────────────────────┐  │
│ │Sidebar │ │ Topbar (h=56)                            │  │
│ │ 240    │ ├──────────────────────────────────────────┤  │
│ │        │ │ Workspace content                         │  │
│ │        │ │   (variant-specific)                      │  │
│ │        │ │                                           │  │
│ └────────┘ └──────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
  background: var(--background)
  outer container: border 1 solid var(--border), radius xl, overflow hidden
```

### 2.2 Sidebar (240px)

Composition top-down:
1. **Account card** (§3.1) — pinned at the top.
2. **Section group** (§3.2) — `mono-xs` group label + items below.
3. Multiple sections separated by 16px vertical gap.

Background: `var(--sidebar)`. Right border: `1px solid var(--sidebar-border)`. Padding: `16px 12px`.

### 2.3 Topbar (56px tall)

Composition left-right:
- **Breadcrumb** (`small`, muted with `›` separator and active item in `--foreground`).
- Spacer.
- **Search input** (§3.7, ~200px min width).
- **Notifications icon button** (28×28).
- **User avatar** (28×28 round, initials, secondary background).

Background: `var(--background)`. Bottom border: `1px solid var(--sidebar-border)`. Padding: `0 24px`.

## 3. Component Library

Every component below has:
- **What**: visual contract.
- **Where**: target file path in the monorepo.
- **Tokens used**: explicit token list (no hardcoded color allowed).
- **Variants**: optional behavioral variants.

### 3.1 Account card (sidebar header)

**What**: Rounded box at top of sidebar with avatar (colored 28×28 square + initials in white), org name (`small/600`), plan name (`xs` muted), and `▾` chevron right-aligned to indicate switcher.

**Where**: `packages/ui/src/wonow/account-card.tsx`.

**Tokens**: bg `var(--card)`, border `var(--sidebar-border)`, radius `--radius-md`, padding 10px, gap 10px. Avatar bg = stable hash of org id mapped to {`destructive`, `chart-1`, `chart-2`, `success`, `primary`}; foreground always `#fff`.

### 3.2 Sidebar nav section + item

**Group label**: `mono-xs` `var(--chart-3)`, padding `16px 8px 6px 8px`.

**Item**: row with leading 14×14 icon slot + label (`body`) + optional trailing count badge.
- **Default**: bg transparent, color `var(--muted-foreground)`.
- **Active**: bg `var(--sidebar-accent)`, color `var(--sidebar-accent-foreground)`, weight 500. Leading slot becomes a 14×14 filled tile in `--primary` color.
- **Severity dot variant**: leading slot is a 6×6 filled dot in `--destructive` (critical), `--chart-1` (warn), `--success` (ok). Trailing count uses matching color.

Padding `8px 10px`, radius `--radius-md`, gap 10px.

### 3.3 Buttons

| Variant | Bg | Border | Foreground | Use |
|---|---|---|---|---|
| `primary` | `--primary` | none | `--primary-foreground` | Main CTA (Re-rodar scan, Abrir homologação when context-active) |
| `outline` | `--card` | `--border` | `--foreground` | Secondary CTA (Baixar ZIP público) |
| `ghost` | transparent | none | `--muted-foreground` → `--foreground` on hover | Tertiary action (Editar metadados in Pivot) |
| `destructive` | `--destructive` | none | `--destructive-foreground` | Confirm destructive in dialog |
| `icon` | transparent → `--accent` on hover | none | `--muted-foreground` | Single icon affordance (notif, edit-in-place pencil, ⋯ trigger) |

Sizes: `sm` (28h, 12px padding), `md` (32h, 14px), `lg` (40h, 18px). Default `md` in actions, `sm` in row tails, `lg` in modal CTAs.

Radius `--radius-md`. Inline icon size 12-14px with 6px gap to label.

**Where**: `@kit/ui/button` (extend Makerkit baseline).

### 3.4 Status chips and pills

**Severity chip** (REJECT/FLAG/UNAVAIL/PASSED): pill, `caption` weight 600, padding `1px 7px`, radius `--radius-sm`.

| Severity | Bg | Foreground |
|---|---|---|
| REJECT | `--critical-bg` | `--critical-foreground` |
| FLAG | `--warn-bg` | `--warn-foreground` |
| DATA UNAVAILABLE | `--accent` | `--muted-foreground` |
| PASSED | `--success-bg` | `--success` |

**Lifecycle pill** (PENDING/CHECKING/ACTIVE/REVIEW/BLOCKED/ARCHIVED): pill, `xs` weight 500, padding `2-3px 8-10px`, with leading 4px dot.

| Lifecycle | Bg | Border | Dot |
|---|---|---|---|
| PENDING | `--card` | `--border` | `--chart-3` |
| CHECKING | `--warn-bg` | `--warn-border` | `--chart-1` |
| ACTIVE | `--success-bg` | `--success-border` | `--success` |
| REVIEW | `--warn-bg` | `--warn-border` | `--chart-1` |
| BLOCKED | `--critical-bg` | `--critical-border` | `--destructive` |
| ARCHIVED | `--muted` | `--border` | `--chart-3` |

**Generic chip** (CNAE, UF, Porte, Regime, Última verificação): pill, `xs`, padding `2-3px 8-10px`, bg `--card`, border `--border`, foreground `--muted-foreground`.

### 3.5 Source transparency badges (`SUPP-07`)

Single component, single i18n namespace `suppliers.sourceBadges`. 4 taxonomies:

| Source type | Label PT-BR | Dot color |
|---|---|---|
| `automatic_fetch` | Consulta automática | `--success` (green) |
| `scraper` | Scraper | `--chart-2` (blue) |
| `manual_upload` | Upload manual | `--chart-3` (gray) |
| `supplier_provided` | Portal do fornecedor | `--chart-1` (amber) |

Two presentations:
- **Inline row badge**: pill, `caption`, padding `1px 7px`, bg `--card`, border `--border`, with leading 6px dot. Used in Compliance findings rows.
- **Section header summary**: text-only, `xs` `--muted-foreground`, format `{label} · {provider} · {relativeTimestamp}`. Used in Metadata, Documents, Contracts.

**Where**: `packages/features/suppliers/src/components/source-badge.tsx`.

### 3.6 Decision badge

Pill with leading dot + label + optional confidence inline.

| Decision | Bg | Border | Foreground | Dot |
|---|---|---|---|---|
| APPROVED | `--success-bg` | `--success-border` | `--success` | `--success` |
| REVIEW_REQUIRED | `--warn-bg` | `--warn-border` | `--warn-foreground` | `--chart-1` |
| REJECTED | `--critical-bg` | `--critical-border` | `--critical-foreground` | `--destructive` |

Sizes: `sm` (used in dashboards/lists), `md` (used in Pivot left rail), `display` (used in Zip hero — label rendered at `display` type scale, not as a pill).

`Confiança {n}%` rendered as `xs` `--muted-foreground` either inside the pill (right-aligned) or below.

**Where**: `packages/features/suppliers/src/components/decision-badge.tsx`.

### 3.7 Search input

Bordered input, padding `5px 10px`, radius `--radius-md`, bg `--card`, border `--border`, leading magnifier icon (12px, `--chart-3`), placeholder `xs` `--muted-foreground`, trailing `⌘K` mono-xs `--chart-3`. Width `min 200px` flex grow.

### 3.8 Card (Zip dashboard pattern)

**What**: Rectangular surface for one section. Used as the building block of the 2×3 card grid in Variant A · Zip Style and any future dashboard surface.

**Structure**:
```
┌──────────────────────────────────────┐
│ ● Title                       summary│  ← header (10px gap, dot + h3 + mono-xs muted right)
│ supporting line (optional)           │  ← caption muted
│ ─────────────                        │
│ body content (rows / list / preview) │
│                                      │
│ Ver detalhes →                       │  ← link footer (small `--chart-2`)
└──────────────────────────────────────┘
  bg: --card · border: --border · radius: --radius-lg · padding 14px · gap 10px · shadow-2xs
```

Header dot color encodes the section's primary signal (red=critical findings, amber=warnings present, green=clean, black=neutral/info).

**Where**: `packages/ui/src/wonow/section-card.tsx` accepting `variant: 'critical' | 'warn' | 'success' | 'neutral'` for the header dot.

### 3.9 Tabs

Horizontal text tabs above content. Padding per tab `0 14px`, height 44px. Active = 2px bottom border `--primary` + `--foreground` weight 600. Inactive = `--muted-foreground` weight 400. Optional trailing count badge (mini pill, padding `1px 6px`, color matches severity if applicable).

**Where**: `@kit/ui/tabs` (Base UI Tabs primitive wrapped).

### 3.10 Action stack vs action bar

Two layouts of the same buttons.

**Action stack** (Pivot variant left-rail): vertical, full-width buttons stacked with 8px gap. Primary at top. `⋯ More` collapses admin/destructive into a dropdown.

**Action bar** (Zip variant hero footer): horizontal, intrinsic-width buttons with 8px gap. Primary leftmost. `⋯ More` icon-only at the end.

Both honor role gating: not-permitted actions are not rendered (server-side filtered + UI hidden).

### 3.11 Risk visualizations

#### Risk bar (Pivot)

Horizontal track 8px tall, full container width, bg `--accent`. Filled portion in tier color (`--success` if score ≤ flag_threshold, `--chart-1` if between flag and reject, `--destructive` if ≥ reject). Two tick marks (1px wide, 12px tall) at flag and reject thresholds (`--foreground` for flag tick, `--destructive` for reject tick).

Below the track: 4-column row of `mono-xs` `--chart-3` labels (`0` / `flag · {n}` / `reject · {n}` / `100`).

Above: `mono-xs` label "Risk Score" + numeric `{score}/100` right-aligned (`h1` weight 600).

**Where**: `packages/ui/src/wonow/risk-bar.tsx`.

#### Risk donut (Zip)

96×96 donut. Conic gradient: filled arc `0deg → score×3.6deg` in tier color (same logic as bar), remainder in `--accent`. Inner cutout 12px deep, bg `--background`. Center: `display` weight 600 numeric `{score}` + `caption` mono `/100` below.

Caption below donut: `mono-xs` `--chart-3` "RISK".

**Where**: `packages/ui/src/wonow/risk-donut.tsx`.

### 3.12 Severity sections (Compliance findings)

**Section header**: row with `▾`/`▸` toggle icon (mono-sm `--chart-3`) + `mono-xs` severity label + thin colored separator line filling remaining width (border-top 1px in matching severity-border token).

**Section body**: list of finding rows.

**Finding row** (`packages/features/suppliers/src/components/finding-row.tsx`):
- Container: padding 12px 14px, radius `--radius-lg`, bg = severity-bg, border = severity-border.
- Header line: `mono-sm` rule_id + `h3` label + severity chip + source badge + relative timestamp right-aligned (`mono-xs` `--chart-3`).
- Body line: `small` `--muted-foreground` evidence summary.
- Footer line (when applicable): inline `--chart-2` link (`Ver no Portal da Transparência →`) + `mono-xs` `rule_version`.

**Collapsed PASSED variant**: single-row banner, padding 10px 14px, bg `--success-bg`, border `--success-border`, with `▸` toggle + `h3` `{n} PASSED` + right-aligned `small` `--success` `expandir para ver evidências`.

### 3.13 QSA overlap banner + chip

**Banner** (renders only when `qsa_overlap.length > 0`): full-width inside QSA section, padding 10px, bg `--warn-bg`, border `--warn-border`, radius `--radius-md`. Contains: 12×12 warn icon, `body/600` `--warn-foreground` headline, `xs` `--warn-foreground` body line with linked supplier label inline (text-decoration underline).

**Inline overlap chip** (per QSA member row): `caption` weight 600 `--warn-foreground` on `--warn-bg`, padding `1px 6px`, prefix `↗` (text), label `{linked_supplier_label}`. Clickable; navigates to that supplier's detail.

### 3.14 Documents/Contracts table row

Used in both Documentos and Contratos sections (CNTR-SLIM reuses the same component).

Per row, padding 8px 10px, gap 8px, bg + border = expiry severity:
- `VENCIDO` / `EXPIRADO` → `--critical-bg` / `--critical-border`
- `EM 30D` / `EXPIRANDO_30D` → `--warn-bg` / `--warn-border`
- `VIGENTE` / `ATIVO` → `--card` / `--border`

Row content: 16-28px file icon tile (matching row tint) + 2-line label (filename `body/500` + status line `xs` matching foreground) + trailing pill (status text in matching foreground/bg).

**Where**: `packages/features/suppliers/src/components/expiring-files-table.tsx`.

### 3.15 Timeline event row

Two-column row: marker rail (8×8 colored dot + vertical 1px continuation line `--border`) + content stack (`mono-xs` muted timestamp+actor on top, `body` event line, optional `xs` muted detail line below). Marker dot color encodes event type (red = decision/critical, amber = lifecycle, neutral = informational).

**Where**: `packages/features/suppliers/src/components/timeline-event.tsx`.

Two-tier composition pattern (Destaques pinned + full log scrollable filterable) handled by the parent `timeline-feed.tsx`.

### 3.16 Modal / Drawer / Confirm dialog

- **Modal** (re-scan source picker): centered, max-width 440px, bg `--card`, radius `--radius-lg`, shadow `--shadow-lg`, padding 24px. Header (h2 title + small subtitle) + body (form) + footer (right-aligned ghost cancel + primary submit).
- **Drawer** (Pivot Edit metadados): right slide-in 480px wide, full height of viewport, bg `--card`, border-left `--border`. Same header/body/footer rhythm as modal.
- **AlertDialog** (destructive confirm): centered, max-width 400px. Same structure as modal but button group is `cancel` (ghost) + `confirm` (destructive variant). Required textarea `Motivo` recorded in audit log.

### 3.17 Empty state

Centered block, max-width 320px:
- 32px icon, color `--chart-3`.
- `h3` headline.
- `small` `--muted-foreground` body.
- Optional `outline` button CTA.

### 3.18 Skeleton

Animated shimmer block with rounded corners matching the component being loaded (radius `--radius-md` for inputs/rows, `--radius-lg` for cards). Bg `--accent`, foreground gradient sweep.

### 3.19 Queue review row (HITL Fila)

**What**: Selectable row representing one supplier compliance decision awaiting human review (`COMP-WF-06`). Used in the Fila tab of the Compliance Workspace.

**Structure**:
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ☐ │ [Av] Nome fantasia    │ REVIEW_REQUIRED │ R002 REJECT │ 62% │ 32h │ Aprovar Reprovar ⋯ │
│   │      CNPJ · UF        │    badge        │  trigger    │conf │ SLA │                     │
└──────────────────────────────────────────────────────────────────────────────┘
```

- **Checkbox**: 16×16, radius `--radius-sm`, batch select.
- **Supplier identity**: avatar 28×28 (§3.1 hash-color rule) + nome fantasia (`body/500`) + CNPJ (`mono-sm`) + UF chip (`xs`).
- **Decision badge** (§3.6 `sm`): pending decision (`REJECTED` / `REVIEW_REQUIRED`).
- **Trigger**: severity chip (§3.4) + `rule_id` + `rule_label` (`mono-sm`). When trigger is confidence-based (not rule-based), shows `Confiança < 0.7` instead of rule_id.
- **Confidence**: `{n}%` (`mono-xs` `--muted-foreground`).
- **SLA countdown**: `{hh}h` (`mono-sm`); color = `--success` when <24h, `--chart-1` when 24–40h, `--destructive` when >40h (approaching `COMP-WF-06` 48h escalation).
- **Actions**: `Aprovar` (primary `sm`) + `Reprovar` (destructive `sm`) + `⋯` (icon dropdown: `Reatribuir`, `Ver supplier`).

**Where**: `packages/features/compliance/src/components/queue-review-row.tsx`.

**Tokens**: bg `var(--card)`, border `var(--border)`, radius `--radius-lg`, padding `12px 14px`, gap `10px`. SLA >40h: bg `var(--critical-bg)`, border `var(--critical-border)`. SLA 24–40h: bg `var(--warn-bg)`, border `var(--warn-border)`.

**Zip variant**: renders inside §3.8 Card (padding inherited from card, shadow `--shadow-2xs`).
**Pivot variant**: renders as a flat table row (no shadow, compact padding `8px 10px`).

## 4. Variant Patterns

These are the patterns where Zip Style and Pivot Style genuinely differ. When designing a new surface, pick a row per variant.

### 4.1 Page-level archetype

| Decision | Zip (A) | Pivot (B) |
|---|---|---|
| **Primary surface** | Hero full-width + body grid (2×N cards) | Topbar + body row (left rail sticky + right pane) |
| **Hero density** | Tall (~280px), name medium, decision/score dominate, action bar inline | None as separate region — left rail carries the identity block |
| **Body chrome** | None — cards float over background | Tab strip above right pane (44px), tabs with optional count badges |

### 4.2 Hero hierarchy

| Decision | Zip | Pivot |
|---|---|---|
| **Primary signal** | Decision label `display` + Risk donut | Supplier identity (logo + name + razão social) |
| **Secondary signal** | Supplier name + chip cluster | Decision badge `md` + risk bar with thresholds |
| **Action layout** | Horizontal bar | Vertical stack |

### 4.3 Risk visualization

- Zip → §3.11 Risk donut.
- Pivot → §3.11 Risk bar with threshold markers.

### 4.4 Section presentation

| Decision | Zip | Pivot |
|---|---|---|
| **Container** | `section-card` (§3.8) in 2×N grid | Inline section inside scrollable tab body (no card chrome) |
| **Density** | Summary preview (3 rows max) + `Ver tudo →` link | Full content, no preview limit |
| **Section header** | Card header (dot + title + summary right) | Mono-xs subdued label + thin border-top continuation |

### 4.5 Edit affordances

| Decision | Zip | Pivot |
|---|---|---|
| **Where** | Pencil icon-button on the affected card header | Ghost button inside the action stack |
| **Mode** | Inline edit-in-place (card body becomes form) | Right-side drawer over the right pane |

### 4.6 Action affordances

| Decision | Zip | Pivot |
|---|---|---|
| **Layout** | Action bar (§3.10) | Action stack (§3.10) |
| **Primary CTA** | Always `Re-rodar scan` | Context-aware: `Abrir homologação` when `lifecycle === 'REVIEW'`; else `Re-rodar scan` |
| **`⋯` content** | Admin destructive (Bloquear, Arquivar) | Admin destructive (Bloquear, Arquivar) — `Editar metadados` is NOT here in Zip |

### 4.7 Where to use each variant

- Use **Zip** when the surface is "consult / glance / verdict-first" — Risk Report, Workspace Dashboard, Supplier Detail (consultation entry from search).
- Use **Pivot** when the surface is "drill / audit / work-the-queue" — Compliance Workspace reviewer mode, Homologation Workspace, Supplier Detail (entry from reviewer queue).
- Both variants ship as A/B for design-shotgun comparison; production keeps **one** per surface (chosen via UAT).

## 5. Component Map per Future Surface

To plan implementation: each upcoming surface in the Pass 2 queue consumes a subset of the components above. The list below scopes the work.

### 5.1 Compliance Workspace (surface #2, MOD 1)

- §2.1–2.3 Page frame + Sidebar + Topbar
- §3.1–3.2 Account card + nav
- §3.3 Buttons (primary, outline, ghost, icon, destructive)
- §3.4 Severity chips + Lifecycle pills (rule status: enabled/disabled, version active/superseded)
- §3.5 Source badges (rules + tenant config provenance)
- §3.6 Decision badge (queue items in Fila)
- §3.7 Search
- §3.8 Card (Zip variant only — for rule preview cards + queue item cards)
- §3.9 Tabs (`Fila de revisão` / `Regras` / `Tenant overrides` / `Audit log` / `Configuração`)
- §3.10 Action bar/stack (Edit rule, Toggle, Reset to default, Aprovar/Reprovar/Reatribuir)
- §3.12 Severity section pattern (rule grouping in Regras tab)
- §3.15 Timeline event row (audit log + rule version history)
- §3.16 Modal/Drawer (rule editor, threshold tuner, batch scan trigger, reprovar confirm)
- §3.17 Empty state
- §3.18 Skeleton
- §3.19 Queue review row (HITL Fila — selectable supplier decision row with SLA countdown)

### 5.2 Contract surface (surface #4, MOD 7 slim)

- §2.1–2.3 Page frame + Sidebar + Topbar
- §3.1–3.2 Account card + nav
- §3.3 Buttons
- §3.4 Lifecycle pill (Ativo / Vencendo / Vencido)
- §3.5 Source badge (always Upload manual in slim scope)
- §3.7 Search
- §3.10 Action bar (Upload contrato, Filtrar, Bulk renovar)
- §3.14 Documents/Contracts table row (already shared component)
- §3.15 Timeline event row (contract uploads + alerts)
- §3.17 Empty state

### 5.3 Homologation / Documents Workspace (surface #5, MOD 3)

- §2.1–2.3 Page frame + Sidebar + Topbar
- §3.1–3.2 Account card + nav (with "Fila HITL" count badge)
- §3.3 Buttons (Aprovar, Reprovar, Solicitar documento, Reatribuir)
- §3.4 Severity + Lifecycle pills
- §3.5 Source badges
- §3.6 Decision badge (per-supplier)
- §3.7 Search
- §3.8 Card (Zip variant — checklist cards)
- §3.9 Tabs (`Fila` / `Em análise` / `Aprovados` / `Reprovados`)
- §3.10 Action bar (reviewer toolbox)
- §3.13 QSA overlap banner (when reviewer pulls overlap context)
- §3.14 Document table row (required certidões)
- §3.15 Timeline (per-supplier reviewer audit trail)
- §3.16 Modal (Solicitar documento with type selector)
- §3.17 Empty state

### 5.4 Login customization (later, when prioritized)

`AUTH-08` made invite-only the lockdown direction. Login surface is shipped via Makerkit baseline (per user 2026-04-15). When/if customized, consume only:
- §1 Tokens (palette)
- §3.3 Buttons
- §3.7 Search-style inputs (adapted)

No new variant patterns are needed for Login.

## 6. Accessibility

- Color is never the only carrier of meaning. Severity is also stated in text (`REJECT` chip says "REJECT", not just red).
- Focus ring `--ring` 2px outline, offset 2px.
- Tab order follows visual order. Tabs use `role="tablist"` (Base UI primitive).
- Toasts and live updates announced via `aria-live="polite"`.
- Dark mode tokens are defined in §1 — never assume light-mode-only when using a token.
- Minimum touch target 28×28 (chrome), 32×32 (mobile responsive layouts when added).
- LGPD per `PLAT-06`: CPFs masked at presentation layer (`***.***.***-XX`), raw provider payloads admin-gated, audit log preserves full context server-side.

## 7. Conformance checklist (apply when shipping a new surface)

- [ ] No hardcoded hex colors in component code — all tokens.
- [ ] No bespoke font sizes — use type scale §1.3.
- [ ] All copy via `Trans`; PT-BR primary.
- [ ] Severity uses §3.4 chips, never custom badges.
- [ ] Source provenance uses §3.5 single component, not a one-off.
- [ ] Buttons follow §3.3 variants; no new bg/border combos.
- [ ] Risk visualizations use §3.11 components, not new charts.
- [ ] Empty / loading / error states implemented per §3.17–18.
- [ ] Role gating uses `@kit/policies`; not-permitted actions hidden, not disabled.
- [ ] Telemetry events follow `PLAT-07` schema, attached at action handlers.

## 8. Migration plan for Pass 1 specs

The 4 Pass 1 specs (`workspace-dashboard`, `supplier-list`, `risk-report`, `requests`) precede this design system and use bespoke palettes / inline styling. They will converge to this baseline as part of Pass 2 normalization:

1. Each Pass 1 spec gets a `Pass 2 normalization` follow-up that maps its components to §3.
2. Paper shotguns 1H2-0 / 2AF-0 (Supplier List), 1JZ-0 (Requests), 3AY-0 (Risk Report), HR-0 (Post-login) get re-skinned with the Vercel/shadcn baseline + Wonow severity extensions.
3. No code is touched until the user explicitly approves the re-skin per surface.

## 9. Verification

- [ ] Variant A · Zip Style (`197F-0`) renders without hardcoded hex outside §1 token catalog (audited via screenshot).
- [ ] Variant B · Pivot Style (`19ER-0`) idem.
- [ ] All severity colors used in both variants resolve to either shadcn baseline or §1.2 Wonow extensions.
- [ ] Type scale used in both variants resolves to §1.3.
- [ ] Source badges across Compliance + Metadata + Documents reuse `source-badge.tsx`.
- [ ] Risk bar (Pivot) and Risk donut (Zip) are the only risk viz components used.
- [ ] Decision badge component is the only renderer of APPROVED / REVIEW_REQUIRED / REJECTED.

---

*Wonow Design System v0.1 — drafted 2026-04-15 alongside Supplier Detail spec. Consumed by surfaces #3, #4, #5 in the Pass 2 queue. Update this spec when a new component is introduced; never let surface specs invent visual primitives in isolation.*
