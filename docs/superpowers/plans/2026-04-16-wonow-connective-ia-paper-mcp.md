# Wonow Connective IA — Paper MCP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Render every surface described in `docs/superpowers/specs/2026-04-16-wonow-connective-ia-design.md` §9 as a production-quality Paper artboard. 10 new artboards + 2 re-skins + 1 Supplier Detail edit = 13 deliverables. No code, no backend, no canon edit.

**Architecture:** Paper MCP is the only execution surface. Every artboard is rendered inside the existing `G-0 Wonow Screens` canvas (except re-skins which modify existing nodes in place). All visual styling consumes tokens defined in `docs/superpowers/specs/2026-04-15-wonow-design-system.md` §1 — no ad-hoc hex, no off-palette color, no custom font outside `Geist` / `Geist Mono` / `Georgia`. Each artboard is built one visual group per `write_html` call and checkpointed with `get_screenshot` after every meaningful addition per the Paper MCP guide.

**Tech Stack:** Paper MCP (`mcp__paper__*` tools). Wonow design system v0.1. No other tooling.

---

## Prerequisites

Before starting, confirm these are in place:

- The spec `docs/superpowers/specs/2026-04-16-wonow-connective-ia-design.md` is reviewed and approved.
- The design system `docs/superpowers/specs/2026-04-15-wonow-design-system.md` is the design contract (committed, not untracked).
- The four Pass 2 surface specs (Supplier Detail, Compliance, Contract, Homologation) are readable.
- The Paper document `Wonow` is open in the user's canvas with artboard `G-0` visible.
- Paper MCP tool schemas are loaded via `ToolSearch` when needed.

---

## Token + Font Cheatsheet (used by every task)

These are load-bearing constants cited from the design system. Do not hardcode hex outside this cheatsheet; always reference tokens.

| Token | Light value | Use |
|---|---|---|
| `--background` | `#fcfcfc` | Page + workspace bg |
| `--foreground` | `#000000` | Body text |
| `--card` | `#ffffff` | Card / modal bodies |
| `--muted` | `#f5f5f5` | Subtle backgrounds |
| `--muted-foreground` | `#525252` | Secondary text |
| `--accent` | `#ebebeb` | Sidebar active bg |
| `--border` | `#e4e4e4` | Default border |
| `--primary` | `#000000` | Filled buttons |
| `--primary-foreground` | `#ffffff` | Text on primary |
| `--destructive` | `#e54b4f` | REJECT / Expired |
| `--chart-1` | `#ffae04` | Warn / FLAG / Expiring |
| `--chart-2` | `#2d62ef` | Info / scraper / inline link |
| `--chart-3` | `#a4a4a4` | Neutral mute |
| `--success` | `#15803d` | PASSED / ACTIVE |
| `--success-bg` | `#f0fdf4` | PASSED bg |
| `--success-border` | `#bbf7d0` | PASSED border |
| `--warn-bg` | `#fffbeb` | FLAG bg |
| `--warn-border` | `#fde68a` | FLAG border |
| `--warn-foreground` | `#b45309` | FLAG text |
| `--critical-bg` | `#fef2f2` | REJECT bg |
| `--critical-border` | `#fecaca` | REJECT border |
| `--critical-foreground` | `#b91c1c` | REJECT text |

Fonts already loaded: `Geist`, `Geist Mono`, `System Sans-Serif`. Type scale: `display 32/36 -0.02em 600`, `h1 24/30`, `h2 18/24`, `h3 14/20`, `body 13/18`, `small 12/16`, `xs 11/14`, `caption 10/14`, `mono-sm 11/14 500`, `mono-xs 9/12 0.10em uppercase 600`.

Review checkpoint (apply after every artboard): **Spacing · Typography · Contrast · Alignment · Clipping · Repetition**.

---

## File Structure

Paper artboards under `G-0 Wonow Screens` (artboard width 7619, height 19791 — plenty of room). New artboards are added as frames. Re-skins modify existing nodes in place.

| # | Artboard name | Type | Dimensions | Priority | Closes gap |
|---|---------------|------|------------|----------|------------|
| 0 | — | Prep (load guide, basic info, font info) | — | 0 | — |
| 1 | `G-0/Novo Fornecedor · Modal` | New | 640×640 modal | NOW-1 | §5.1 Supplier CRUD |
| 2 | `G-0/Importar CSV · Modal` | New | 640×640 modal | NOW-2 | §5.1 Supplier CRUD |
| 3 | `G-0/Risk Reports Index · Zip-style` | New | 1440×900 | NOW-3 | §5.3 Risk Report |
| 4 | `G-0/Homologação · Zip-only` | New | 1440×1100 | NOW-4 | §5.4 Homologação value |
| 5 | `G-0/Contratos · Zip-only` | New | 1440×1100 | NOW-5 | §5.5 Contratos value |
| 6 | `197F-0` + `19ER-0` Supplier Detail edit | Edit | in place | NOW-6 | §5.2 Fonte de dados |
| 7 | `1GT-0` Supplier List re-skin | Edit | in place | NOW-7 | §6.3 Pass 1 normalization |
| 8 | `3AY-0` Risk Report per-supplier re-skin | Edit | in place | NOW-8 | §6.4 Pass 1 normalization |
| 9 | `G-0/Início P2P · Zip-style` | New | 1440×1000 | D1 | §2.1 P2P landing |
| 10 | `G-0/Pedidos List · Pivot-style` | New | 1440×1000 | D2 | §2.2 |
| 11 | `G-0/Novo Pedido Wizard · Zip-style` | New | 1440×900 | D3 | §2.3 |
| 12 | `G-0/Pedido Detail · Zip-style` | New | 1440×1200 | D4 | §2.4 DAG |
| 13 | `G-0/Ordens · stub` | New | 1440×700 | D5 | §2.5 |
| 14 | — | Final cross-artboard audit | — | Wrap-up | — |

Priority prefix `NOW-` means the user's supplier-first Layer 1 gaps. Prefix `D` means DESIGN-ONLY MOD 5. Doing `NOW-1` through `NOW-8` already closes four of the five user-raised gaps plus two Pass 1 normalization items.

Each task below follows the same pattern: Read → design brief → create artboard → visual group per step → screenshot review → finish. Engineers execute this plan using `superpowers:subagent-driven-development` or `superpowers:executing-plans`.

---

## Task 0: Prep — load Paper MCP guide and confirm canvas

**Files / Paper targets:** none created; read-only calls to orient.

- [ ] **Step 1: Load Paper MCP guide**

Call: `mcp__paper__get_guide({ topic: "paper-mcp-instructions" })`
Expected: returns the full guide (review checkpoints, design quality, workflow tips, typographic rules). Re-read the "Vertical lane alignment" and "Review Checkpoints" sections.

- [ ] **Step 2: Get basic info**

Call: `mcp__paper__get_basic_info()`
Expected: `fileName: "Wonow"`, `artboardCount >= 7`, `G-0` artboard exists at dimensions 7619×19791, fontFamilies includes `Geist` and `Geist Mono`. If any of this differs, STOP and surface to the user.

- [ ] **Step 3: Confirm font availability**

Call: `mcp__paper__get_font_family_info({ familyName: "Geist" })`
Expected: returns weights 300/400/500/600/700 available. If only a subset, record which weights are available and adjust the plan.

Call: `mcp__paper__get_font_family_info({ familyName: "Geist Mono" })`
Expected: at least weights 400/500/600 available.

- [ ] **Step 4: Check current selection (courtesy)**

Call: `mcp__paper__get_selection()`
If something is selected, note it but do not act on it — this plan drives its own node creation.

- [ ] **Step 5: No commit in prep**

Prep is read-only. No `finish_working_on_nodes` call needed. Move to Task 1.

---

## Task 1: `G-0/Novo Fornecedor · Modal` (CNPJ-first create modal)

**Paper target:** new frame under `G-0`, name `Novo Fornecedor · Modal`.
**Source spec section:** `2026-04-16-wonow-connective-ia-design.md` §2.6.3.
**Dimensions:** 640 wide × 640 tall.
**Variant:** single.
**Maturity:** NOW.

### Design brief (lock before writing HTML)

- **Palette:** `--card` body, `--background` backdrop halo, `--border` outline. Accent = `--primary` for the confirm button. Info = `--chart-2` for the auto-fetch inline preview link style. Severity colors only for error state (`--destructive` + `--critical-bg` inline banner).
- **Type:** modal title `h2`, helper text `small`, input label `xs mono-xs uppercase`, field text `body`, preview values `mono-sm` for CNPJ, `body` for razão/nome fantasia.
- **Spacing rhythm:** outer padding 24px, section gap 20px, inline label-input gap 6px.
- **Direction:** minimal, Linkana-opaque style. No cost preview anywhere. Error messages inline and plain-spoken.

### Steps

- [ ] **Step 1: Read source sections**

Read-only:
- `docs/superpowers/specs/2026-04-16-wonow-connective-ia-design.md` §2.6.3 (Novo Fornecedor) and §5.1 (Supplier CRUD).
- `docs/superpowers/specs/2026-04-15-wonow-design-system.md` §3.3 (Buttons), §3.7 (Search input — reuse input styling), §3.16 (Modal).

- [ ] **Step 2: Create artboard**

Call: `mcp__paper__create_artboard({ name: "Novo Fornecedor · Modal", width: 640, height: 640, parentId: "G-0" })`
Expected: returns a new node id. Record it as `<MODAL_NF>`.

- [ ] **Step 3: Modal shell**

Call `mcp__paper__write_html` with parentId `<MODAL_NF>` and HTML:

```html
<div style="width: 640px; background: #ffffff; border: 1px solid #e4e4e4; border-radius: 8px; padding: 24px; display: flex; flex-direction: column; gap: 20px; font-family: 'Geist', sans-serif;">
  <div id="nf-header" style="display:flex; align-items: center; justify-content: space-between;">
    <div style="font-size:18px; font-weight:600; color:#000000; letter-spacing:-0.01em;">Novo fornecedor</div>
    <div style="color:#a4a4a4; font-size:14px; cursor:pointer;">✕</div>
  </div>
</div>
```

Expected: modal shell appears with header row. Nothing else yet.

- [ ] **Step 4: Tab pills row**

Append to the shell (next `write_html` call, parentId = the flex container from step 3, or re-open shell if needed):

```html
<div style="display:flex; gap:6px;">
  <button style="padding:7px 12px; border-radius:6px; background:#000000; color:#ffffff; font-size:12px; font-weight:500; border:none;">Por CNPJ</button>
  <button style="padding:7px 12px; border-radius:6px; background:#ffffff; color:#000000; font-size:12px; font-weight:500; border:1px solid #e4e4e4;">Por CSV</button>
  <button style="padding:7px 12px; border-radius:6px; background:#f5f5f5; color:#a4a4a4; font-size:12px; font-weight:500; border:1px solid #e4e4e4; cursor:not-allowed; display:flex; align-items:center; gap:6px;">Por convite <span style="font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4;">Em breve</span></button>
</div>
```

Expected: three tab pills. First pill active (filled black), second outline, third disabled with "Em breve" badge.

- [ ] **Step 5: CNPJ input**

Append:

```html
<div style="display:flex; flex-direction:column; gap:6px;">
  <label style="font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace;">CNPJ</label>
  <input type="text" placeholder="00.000.000/0000-00" style="padding:10px 12px; border-radius:6px; background:#ebebeb; border:1px solid #e4e4e4; font-size:13px; font-family:'Geist Mono', monospace; color:#000000;" />
  <div style="font-size:12px; color:#525252;">Buscaremos os dados públicos automaticamente (BigDataCorp, Receita).</div>
</div>
```

- [ ] **Step 6: Auto-fetch preview card**

Append (this represents the populated state after the user enters a valid CNPJ):

```html
<div style="background:#f5f5f5; border:1px solid #e4e4e4; border-radius:8px; padding:16px; display:flex; flex-direction:column; gap:10px;">
  <div style="display:flex; align-items:center; gap:8px;">
    <div style="width:6px; height:6px; border-radius:999px; background:#15803d;"></div>
    <div style="font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace;">Consulta automática · BigDataCorp</div>
  </div>
  <div style="font-size:14px; font-weight:600; color:#000000;">Metalúrgica Vale do Itajaí Ltda</div>
  <div style="font-size:12px; color:#525252;">MVI Metais · 84.683.408/0001-03</div>
  <div style="display:flex; gap:6px; flex-wrap:wrap;">
    <span style="padding:2px 8px; background:#ffffff; border:1px solid #e4e4e4; border-radius:999px; font-size:11px; color:#525252;">SC</span>
    <span style="padding:2px 8px; background:#ffffff; border:1px solid #e4e4e4; border-radius:999px; font-size:11px; color:#525252;">25.11-0-00 Fabricação de estruturas metálicas</span>
    <span style="padding:2px 8px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:999px; font-size:11px; color:#15803d;">Ativo na Receita</span>
  </div>
</div>
```

- [ ] **Step 7: Footer action bar**

Append:

```html
<div style="display:flex; justify-content:flex-end; gap:8px; margin-top:4px;">
  <button style="padding:8px 14px; background:transparent; color:#525252; font-size:13px; font-weight:500; border:none; cursor:pointer;">Cancelar</button>
  <button style="padding:8px 14px; background:#000000; color:#ffffff; font-size:13px; font-weight:500; border-radius:6px; border:none; cursor:pointer;">Confirmar e iniciar verificação</button>
</div>
```

- [ ] **Step 8: Screenshot review**

Call: `mcp__paper__get_screenshot({ nodeId: "<MODAL_NF>", scale: 2 })`

Review against the Paper MCP checklist:
- Spacing — are section gaps consistent (20px between shell → tabs → input → preview → footer)?
- Typography — is there clear hierarchy (18/12/13/14)?
- Contrast — is every text legible? Placeholder and helper texts ≥ `#525252` on light bg?
- Alignment — do the three tab pills sit in a single row, same height, same radius?
- Clipping — does the content fit inside 640×640? If not, call `mcp__paper__update_styles({ nodeId: "<MODAL_NF>", styles: { height: "fit-content" } })`.
- Repetition — is there variety between the header (bold title) and the section headers (mono-xs uppercase)?

Record verdict in one line. If any fail, go to Step 9.

- [ ] **Step 9: Fix issues if any**

Targeted fixes via `update_styles` or `write_html` on the specific child. Do NOT delete and restart.

- [ ] **Step 10: Finish**

Call: `mcp__paper__finish_working_on_nodes({ nodeIds: ["<MODAL_NF>"] })`

---

## Task 2: `G-0/Importar CSV · Modal`

**Paper target:** new frame under `G-0`, name `Importar CSV · Modal`.
**Source spec section:** §2.6.4.
**Dimensions:** 640×640.
**Variant:** single.
**Maturity:** NOW.

### Design brief

- **Palette:** same as Task 1. Dropzone uses `--muted` bg with dashed `--border`.
- **Type:** modal title `h2`, dropzone helper `body`, preview rows `body` + `mono-sm` for CNPJ cell.
- **Spacing:** outer 24px, gap 20px, table row 10px vertical.
- **Direction:** Linkana-simple. Preview is the hero.

### Steps

- [ ] **Step 1: Read source**

Read §2.6.4 + design system §3.3 (Buttons), §3.17 (Empty state — dropzone is a variant of this).

- [ ] **Step 2: Create artboard**

Call: `mcp__paper__create_artboard({ name: "Importar CSV · Modal", width: 640, height: 640, parentId: "G-0" })`. Record id as `<MODAL_CSV>`.

- [ ] **Step 3: Modal shell + header**

```html
<div style="width:640px; background:#ffffff; border:1px solid #e4e4e4; border-radius:8px; padding:24px; display:flex; flex-direction:column; gap:20px; font-family:'Geist', sans-serif;">
  <div style="display:flex; align-items:center; justify-content:space-between;">
    <div>
      <div style="font-size:18px; font-weight:600; color:#000000; letter-spacing:-0.01em;">Importar fornecedores via CSV</div>
      <div style="font-size:12px; color:#525252; margin-top:4px;">Cada linha deve conter pelo menos um CNPJ válido.</div>
    </div>
    <div style="color:#a4a4a4; font-size:14px; cursor:pointer;">✕</div>
  </div>
</div>
```

- [ ] **Step 4: Dropzone**

```html
<div style="background:#f5f5f5; border:1.5px dashed #e4e4e4; border-radius:8px; padding:40px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px;">
  <div style="font-size:20px;">📄</div>
  <div style="font-size:13px; font-weight:500; color:#000000;">Arraste o CSV aqui ou clique para selecionar</div>
  <div style="font-size:12px; color:#525252;">Aceita .csv até 5MB</div>
</div>
```

- [ ] **Step 5: Preview table header**

```html
<div style="display:flex; flex-direction:column;">
  <div style="display:flex; gap:12px; padding:10px 12px; font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace; border-bottom:1px solid #e4e4e4;">
    <div style="width:180px;">CNPJ</div>
    <div style="flex:1;">Razão social</div>
    <div style="width:90px; text-align:right;">Status</div>
  </div>
</div>
```

- [ ] **Step 6: Preview rows (3 mock rows)**

Use `duplicate_nodes` if possible; otherwise:

```html
<div style="display:flex; gap:12px; padding:10px 12px; font-size:13px; color:#000000; border-bottom:1px solid #e4e4e4; align-items:center;">
  <div style="width:180px; font-family:'Geist Mono', monospace; font-size:11px;">84.683.408/0001-03</div>
  <div style="flex:1;">Metalúrgica Vale do Itajaí Ltda</div>
  <div style="width:90px; text-align:right;"><span style="padding:2px 8px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:999px; font-size:11px; color:#15803d; font-weight:500;">Novo</span></div>
</div>
```

Repeat with: `29.979.036/0001-40 · Supermercado Zaffari Comércio Ltda · Já existe (chip in --muted bg, --muted-foreground text)`; `21.111.000/0001-99 · CNPJ inválido · Inválido (chip --critical-bg, --critical-foreground)`.

- [ ] **Step 7: Footer**

```html
<div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
  <div style="font-size:12px; color:#525252;">2 novos · 1 duplicado · 1 inválido</div>
  <div style="display:flex; gap:8px;">
    <button style="padding:8px 14px; background:transparent; color:#525252; font-size:13px; font-weight:500; border:none;">Cancelar</button>
    <button style="padding:8px 14px; background:#000000; color:#ffffff; font-size:13px; font-weight:500; border-radius:6px; border:none;">Importar 2 novos</button>
  </div>
</div>
```

- [ ] **Step 8: Screenshot + review + fixes + finish**

Same checkpoint procedure as Task 1 Step 8–10. Pay extra attention to vertical lane alignment of the 3 preview rows (CNPJ column must line up character-for-character using `font-family: 'Geist Mono', width:180px, flexShrink:0`).

Finish: `mcp__paper__finish_working_on_nodes({ nodeIds: ["<MODAL_CSV>"] })`.

---

## Task 3: `G-0/Risk Reports Index · Zip-style`

**Paper target:** new frame under `G-0`, name `Risk Reports Index · Zip-style`.
**Source spec section:** §2.10 + §5.3.
**Dimensions:** 1440×900.
**Variant:** single (Zip-style).
**Maturity:** NOW.

### Design brief

- **Layout:** Topbar (56px) · Page hero (128px) · Filter bar (56px) · Table (flex).
- **Palette:** default page + card. Severity colors only on per-row risk score chips.
- **Type:** page title `h1`, KPI numbers `display`, table headers `mono-xs`, cells `body` + `mono-sm` for IDs/CNPJ.
- **Spacing:** gap-6 between major bands.
- **Direction:** dense table with a hero that sells the "portfolio" story.

### Steps

- [ ] **Step 1: Read**

Read §2.10, §5.3, and Pass 1 `risk-report-design.md` §Objetivo (per-supplier report) for context.

- [ ] **Step 2: Create artboard**

`create_artboard({ name: "Risk Reports Index · Zip-style", width: 1440, height: 900, parentId: "G-0" })`. Record `<RR_INDEX>`.

- [ ] **Step 3: Page frame — sidebar placeholder 240px + topbar 56px**

```html
<div style="width:1440px; height:900px; display:flex; background:#fcfcfc; font-family:'Geist', sans-serif;">
  <div id="rr-sidebar" style="width:240px; background:#fcfcfc; border-right:1px solid #ebebeb; padding:16px 12px; display:flex; flex-direction:column; gap:6px;">
    <div style="font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; padding:6px 8px;">Relatórios</div>
    <div style="padding:8px 10px; background:#ebebeb; border-radius:6px; font-size:13px; font-weight:500; color:#000000;">🧭 Relatórios de risco</div>
  </div>
  <div id="rr-main" style="flex:1; display:flex; flex-direction:column;">
    <div id="rr-topbar" style="height:56px; border-bottom:1px solid #ebebeb; padding:0 24px; display:flex; align-items:center; justify-content:space-between;">
      <div style="font-size:12px; color:#525252;"><span style="color:#525252;">Início</span> › <span style="color:#000000;">Relatórios de risco</span></div>
      <div style="display:flex; gap:10px; align-items:center;">
        <div style="padding:5px 10px; border:1px solid #e4e4e4; border-radius:6px; font-size:11px; color:#a4a4a4; min-width:200px;">🔍 Buscar fornecedor ou CNPJ &nbsp;&nbsp; ⌘K</div>
        <div style="width:28px; height:28px; border-radius:999px; background:#e4e4e4;"></div>
      </div>
    </div>
  </div>
</div>
```

This establishes the `rr-sidebar`, `rr-topbar`, and `rr-main` targets for subsequent write_html calls.

- [ ] **Step 4: Hero signal strip inside `rr-main`**

```html
<div style="padding:24px; border-bottom:1px solid #e4e4e4; display:flex; gap:32px; align-items:flex-end;">
  <div style="display:flex; flex-direction:column; gap:4px;">
    <div style="font-size:24px; font-weight:600; color:#000000; letter-spacing:-0.01em;">Relatórios de risco</div>
    <div style="font-size:13px; color:#525252;">Documentos formais por fornecedor. Versionados, imutáveis, exportáveis.</div>
  </div>
  <div style="flex:1;"></div>
  <div style="display:flex; gap:24px;">
    <div style="display:flex; flex-direction:column;">
      <div style="font-size:32px; font-weight:600; color:#000000; letter-spacing:-0.02em; line-height:36px;">842</div>
      <div style="font-size:11px; color:#525252;">fornecedores com relatório</div>
    </div>
    <div style="display:flex; flex-direction:column;">
      <div style="font-size:32px; font-weight:600; color:#e54b4f; letter-spacing:-0.02em; line-height:36px;">34</div>
      <div style="font-size:11px; color:#525252;">reprovados</div>
    </div>
    <div style="display:flex; flex-direction:column;">
      <div style="font-size:32px; font-weight:600; color:#ffae04; letter-spacing:-0.02em; line-height:36px;">112</div>
      <div style="font-size:11px; color:#525252;">em revisão</div>
    </div>
  </div>
</div>
```

- [ ] **Step 5: Filter + bulk-action bar**

```html
<div style="padding:16px 24px; display:flex; gap:12px; align-items:center; border-bottom:1px solid #e4e4e4;">
  <div style="padding:7px 12px; border:1px solid #e4e4e4; border-radius:6px; font-size:12px; color:#525252; background:#ffffff;">Decision: Todos ▾</div>
  <div style="padding:7px 12px; border:1px solid #e4e4e4; border-radius:6px; font-size:12px; color:#525252; background:#ffffff;">Gerado em: Últimos 30d ▾</div>
  <div style="padding:7px 12px; border:1px solid #e4e4e4; border-radius:6px; font-size:12px; color:#525252; background:#ffffff;">UF ▾</div>
  <div style="flex:1;"></div>
  <button style="padding:8px 14px; background:#000000; color:#ffffff; font-size:13px; font-weight:500; border-radius:6px; border:none;">Gerar relatório para N selecionados</button>
  <button style="padding:8px 14px; background:#ffffff; color:#000000; font-size:13px; font-weight:500; border:1px solid #e4e4e4; border-radius:6px;">Exportar CSV</button>
</div>
```

- [ ] **Step 6: Table header**

```html
<div style="display:flex; gap:12px; padding:12px 24px; font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace; border-bottom:1px solid #e4e4e4;">
  <div style="width:24px;"><input type="checkbox"/></div>
  <div style="flex:2;">Fornecedor</div>
  <div style="width:100px;">Score</div>
  <div style="width:140px;">Decision</div>
  <div style="width:100px;">Versão</div>
  <div style="width:140px;">Gerado em</div>
  <div style="width:120px;">Gerado por</div>
  <div style="width:60px;"></div>
</div>
```

- [ ] **Step 7: Table rows (8 mock rows)**

Build 8 realistic rows. Use `duplicate_nodes` after the first row for speed. Row template:

```html
<div style="display:flex; gap:12px; padding:14px 24px; font-size:13px; color:#000000; border-bottom:1px solid #e4e4e4; align-items:center;">
  <div style="width:24px; flex-shrink:0;"><input type="checkbox"/></div>
  <div style="flex:2; display:flex; flex-direction:column;">
    <span style="font-weight:500;">Metalúrgica Vale do Itajaí Ltda</span>
    <span style="font-size:11px; color:#525252; font-family:'Geist Mono', monospace;">84.683.408/0001-03 · SC</span>
  </div>
  <div style="width:100px; flex-shrink:0; font-family:'Geist Mono', monospace; font-size:14px; font-weight:600; color:#ffae04;">68</div>
  <div style="width:140px; flex-shrink:0;"><span style="padding:2px 8px; background:#fffbeb; border:1px solid #fde68a; border-radius:999px; font-size:11px; color:#b45309; font-weight:500;">● EM REVISÃO</span></div>
  <div style="width:100px; flex-shrink:0; font-family:'Geist Mono', monospace; font-size:11px; color:#525252;">v3 (há 2d)</div>
  <div style="width:140px; flex-shrink:0; font-size:12px; color:#525252;">14/04/2026 10:32</div>
  <div style="width:120px; flex-shrink:0; font-size:12px; color:#525252;">wonow-system</div>
  <div style="width:60px; flex-shrink:0; text-align:right; color:#a4a4a4;">⋯</div>
</div>
```

Vary: 3 APROVADO (bg `--success-bg`, border `--success-border`, dot + text `--success`), 3 EM REVISÃO (amber), 2 REPROVADO (bg `--critical-bg`, border `--critical-border`, text `--critical-foreground`). Scores: 12, 28, 31, 45, 62, 68, 71, 84 — show tier colors respectively.

**IMPORTANT vertical-lane rule:** every column uses `flex-shrink:0` with the fixed widths above. Do NOT rely on gap alone. After building 3 rows, screenshot and trace vertical lines through the Score column — it must be perfectly aligned.

- [ ] **Step 8: Pagination footer**

```html
<div style="padding:14px 24px; display:flex; justify-content:space-between; align-items:center; font-size:12px; color:#525252;">
  <div>Mostrando 1 ao 25 de 842</div>
  <div style="display:flex; gap:6px; align-items:center;">
    <span style="padding:4px 8px; border:1px solid #e4e4e4; border-radius:4px; font-family:'Geist Mono', monospace;">‹</span>
    <span style="padding:4px 10px; border:1px solid #e4e4e4; border-radius:4px; background:#ebebeb; font-family:'Geist Mono', monospace;">1</span>
    <span style="padding:4px 10px; font-family:'Geist Mono', monospace;">2</span>
    <span style="padding:4px 10px; font-family:'Geist Mono', monospace;">3</span>
    <span style="padding:4px 10px; font-family:'Geist Mono', monospace;">…</span>
    <span style="padding:4px 10px; font-family:'Geist Mono', monospace;">34</span>
    <span style="padding:4px 8px; border:1px solid #e4e4e4; border-radius:4px; font-family:'Geist Mono', monospace;">›</span>
  </div>
</div>
```

- [ ] **Step 9: Screenshot + review + fixes**

`mcp__paper__get_screenshot({ nodeId: "<RR_INDEX>", scale: 1 })`. Apply the 6-point checklist. Fix vertical lane misalignments if any.

- [ ] **Step 10: Finish**

`mcp__paper__finish_working_on_nodes({ nodeIds: ["<RR_INDEX>"] })`.

---

## Task 4: `G-0/Homologação · Zip-only`

**Paper target:** new frame under `G-0`, name `Homologação · Zip-only`.
**Source spec section:** `2026-04-15-homologation-workspace-design.md` (full spec) — this Paper render realizes that spec.
**Dimensions:** 1440×1100.
**Variant:** Zip-only (per source spec §3).
**Maturity:** NOW.

### Design brief

- Use the spec's §6.1 signal strip + §7.1 Para revisar tab as the default visible state (hero + KPI row + queue list).
- Sidebar 240px with Homologação group active on `Para revisar`.
- KPI strip below signal strip: `N primeira revisão · M docs novos · K flags monitoramento`.

### Steps

- [ ] **Step 1: Read source spec**

Read `docs/superpowers/specs/2026-04-15-homologation-workspace-design.md` §6 (header) + §7.1 (Para revisar). Read design system §3.19 (Queue review row).

- [ ] **Step 2: Create artboard**

`create_artboard({ name: "Homologação · Zip-only", width: 1440, height: 1100, parentId: "G-0" })`. Record `<HOM>`.

- [ ] **Step 3: Page frame — sidebar + topbar**

Same structure as Task 3 Step 3, but with `Homologação` group visible and `Para revisar (8)` active. Use the sidebar IA from `2026-04-16-wonow-connective-ia-design.md` §3.1 but show only P2P (collapsed), Fornecedores, Compliance, **Homologação (expanded, active)**, Contratos, Relatórios. Badge `8` on `Para revisar` uses `--chart-1` bg text white.

- [ ] **Step 4: Signal strip (spec §6.1)**

```html
<div style="padding:20px 24px; border-bottom:1px solid #e4e4e4; display:flex; gap:24px; align-items:flex-end;">
  <div style="display:flex; flex-direction:column; gap:4px;">
    <div style="font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace;">MOD 3 · HOMOLOGAÇÃO</div>
    <div style="font-size:24px; font-weight:600; color:#000000;">Fila de homologação</div>
  </div>
  <div style="flex:1;"></div>
  <div style="display:flex; flex-direction:column; gap:2px;">
    <div style="font-size:18px; font-weight:600; color:#ffae04;">Revisão mais antiga · 96h</div>
    <div style="font-size:11px; color:#525252;">Escala automática em 72h</div>
  </div>
  <div style="display:flex; gap:24px; align-items:flex-end;">
    <div style="display:flex; flex-direction:column;">
      <div style="font-size:18px; font-weight:600; color:#ffae04;">8</div>
      <div style="font-size:11px; color:#525252;">para revisar</div>
    </div>
    <div style="display:flex; flex-direction:column;">
      <div style="font-size:18px; font-weight:500; color:#525252;">24</div>
      <div style="font-size:11px; color:#525252;">em monitoramento</div>
    </div>
    <div style="display:flex; flex-direction:column;">
      <div style="font-size:12px; color:#525252;">18 homologados · 73% portfolio</div>
    </div>
  </div>
</div>
```

- [ ] **Step 5: Tab strip**

```html
<div style="padding:0 24px; border-bottom:1px solid #e4e4e4; display:flex; gap:24px;">
  <div style="padding:12px 0; border-bottom:2px solid #000000; font-size:14px; font-weight:600; color:#000000; display:flex; align-items:center; gap:6px;">Para revisar <span style="padding:1px 6px; background:#ffae04; color:#ffffff; border-radius:999px; font-size:11px; font-weight:500;">8</span></div>
  <div style="padding:12px 0; font-size:14px; color:#525252;">Fornecedores homologados</div>
  <div style="padding:12px 0; font-size:14px; color:#525252;">Fluxo de homologação</div>
</div>
```

- [ ] **Step 6: KPI row (spec §7.1)**

```html
<div style="padding:16px 24px; display:flex; gap:32px; border-bottom:1px solid #e4e4e4;">
  <div style="display:flex; flex-direction:column; gap:2px;"><div style="font-size:18px; font-weight:600;">3</div><div style="font-size:11px; color:#525252;">para primeira revisão</div></div>
  <div style="display:flex; flex-direction:column; gap:2px;"><div style="font-size:18px; font-weight:600;">2</div><div style="font-size:11px; color:#525252;">com docs novos</div></div>
  <div style="display:flex; flex-direction:column; gap:2px;"><div style="font-size:18px; font-weight:600; color:#ffae04;">3</div><div style="font-size:11px; color:#525252;">flags de monitoramento</div></div>
</div>
```

- [ ] **Step 7: Action bar**

```html
<div style="padding:12px 24px; display:flex; gap:8px; align-items:center;">
  <button style="padding:7px 12px; background:#000000; color:#ffffff; font-size:13px; border-radius:6px; border:none;">Aprovar selecionados</button>
  <button style="padding:7px 12px; background:#ffffff; color:#b91c1c; font-size:13px; border-radius:6px; border:1px solid #fecaca;">Reprovar selecionados</button>
  <button style="padding:7px 12px; background:#ffffff; color:#000000; font-size:13px; border-radius:6px; border:1px solid #e4e4e4;">Solicitar documento</button>
  <button style="padding:7px 12px; background:#ffffff; color:#000000; font-size:13px; border-radius:6px; border:1px solid #e4e4e4;">Reatribuir</button>
  <div style="flex:1;"></div>
  <div style="font-size:12px; color:#525252;">Filtros: Todos ▾</div>
</div>
```

- [ ] **Step 8: Queue rows (6 mock rows)**

Use design system §3.19 queue-review-row pattern adapted for homologação (see Homologation spec §7.1). Row template:

```html
<div style="margin:0 24px 8px; padding:14px; background:#ffffff; border:1px solid #e4e4e4; border-radius:8px; display:flex; gap:12px; align-items:center;">
  <input type="checkbox" style="flex-shrink:0;"/>
  <div style="width:28px; height:28px; border-radius:6px; background:#2d62ef; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:600; flex-shrink:0;">MV</div>
  <div style="flex:1; display:flex; flex-direction:column;">
    <span style="font-size:13px; font-weight:500;">Metalúrgica Vale do Itajaí Ltda</span>
    <span style="font-size:11px; color:#525252; font-family:'Geist Mono', monospace;">84.683.408/0001-03 · SC · Primeira revisão</span>
  </div>
  <div style="width:160px; flex-shrink:0;"><span style="padding:2px 8px; background:#fffbeb; border:1px solid #fde68a; border-radius:999px; font-size:11px; color:#b45309; font-weight:500;">● EM_REVISAO</span></div>
  <div style="width:200px; flex-shrink:0; display:flex; gap:4px;">
    <span style="padding:1px 6px; background:#f0fdf4; border-radius:4px; font-size:10px; color:#15803d;">CND Trab ✓</span>
    <span style="padding:1px 6px; background:#fef2f2; border-radius:4px; font-size:10px; color:#b91c1c;">CRF FGTS ✕</span>
    <span style="padding:1px 6px; background:#fffbeb; border-radius:4px; font-size:10px; color:#b45309;">Alvará ⏳</span>
  </div>
  <div style="width:60px; flex-shrink:0; font-family:'Geist Mono', monospace; font-size:12px; color:#ffae04;">96h</div>
  <div style="display:flex; gap:6px; flex-shrink:0;">
    <button style="padding:5px 10px; background:#000000; color:#ffffff; font-size:12px; border-radius:6px; border:none;">Aprovar</button>
    <button style="padding:5px 10px; background:#ffffff; color:#b91c1c; font-size:12px; border-radius:6px; border:1px solid #fecaca;">Reprovar</button>
    <button style="padding:5px 8px; background:transparent; color:#a4a4a4; font-size:12px; border:none;">⋯</button>
  </div>
</div>
```

Vary 6 rows: 3 first-review (SLA colors: 1 green <72h, 1 amber 72–144h, 1 red >144h), 2 docs-novos (SLA fresh green), 1 monitoramento flag (`MONITORAMENTO` badge instead of `EM_REVISAO`, amber `--chart-1`).

- [ ] **Step 9: Screenshot + review**

Pay extra attention to:
- Column alignment on the 6 queue rows. Avatar box + supplier name + decision pill + doc chips + SLA + action cluster must form 6 vertical lanes.
- SLA colors correctly mapped.

- [ ] **Step 10: Finish**

`finish_working_on_nodes({ nodeIds: ["<HOM>"] })`.

---

## Task 5: `G-0/Contratos · Zip-only`

**Paper target:** new frame under `G-0`, name `Contratos · Zip-only`.
**Source spec:** `2026-04-15-contract-workspace-design.md`.
**Dimensions:** 1440×1100.
**Variant:** Zip-only.
**Maturity:** NOW.

### Steps

- [ ] **Step 1: Read source**

Read `2026-04-15-contract-workspace-design.md` §5 (Signal strip) + §6.1 (Contratos tab).

- [ ] **Step 2: Create artboard**

`create_artboard({ name: "Contratos · Zip-only", width: 1440, height: 1100, parentId: "G-0" })`. Record `<CNTR>`.

- [ ] **Step 3: Sidebar + topbar**

Same shell pattern as Task 3/4. Sidebar: `Contratos` group active, `Todos (12)` item selected, badge count 12 amber.

- [ ] **Step 4: Signal strip (spec §5.1)**

```html
<div style="padding:20px 24px; border-bottom:1px solid #e4e4e4; display:flex; gap:32px; align-items:flex-end;">
  <div style="display:flex; flex-direction:column; gap:4px;">
    <div style="font-size:9px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace;">MOD 7-slim · CONTRATOS</div>
    <div style="font-size:32px; font-weight:600; color:#ffae04; letter-spacing:-0.02em; line-height:36px;">12</div>
    <div style="font-size:13px; color:#525252;">vencendo em 30 dias</div>
  </div>
  <div style="display:flex; flex-direction:column; gap:4px;">
    <div style="font-size:24px; font-weight:600; color:#e54b4f;">3</div>
    <div style="font-size:11px; color:#525252;">vencidos</div>
  </div>
  <div style="flex:1;"></div>
  <div style="display:flex; flex-direction:column; gap:2px;">
    <div style="font-size:13px; color:#000000;">287 ativos</div>
    <div style="font-size:13px; color:#525252;">302 contratos no total</div>
  </div>
  <div style="display:flex; flex-direction:column; gap:2px; text-align:right;">
    <div style="font-size:14px; font-weight:600; color:#000000;">R$ 42.8M</div>
    <div style="font-size:11px; color:#525252;">em contratos ativos</div>
  </div>
</div>
```

- [ ] **Step 5: Tab strip + breadcrumb**

```html
<div style="padding:8px 24px; font-size:12px; color:#525252;"><span>Início</span> › <span style="color:#000000;">Contratos</span></div>
<div style="padding:0 24px; border-bottom:1px solid #e4e4e4; display:flex; gap:24px;">
  <div style="padding:12px 0; border-bottom:2px solid #000000; font-size:14px; font-weight:600; color:#000000;">Contratos</div>
  <div style="padding:12px 0; font-size:14px; color:#525252;">Alertas e prazos</div>
</div>
```

- [ ] **Step 6: Action bar + filters**

```html
<div style="padding:12px 24px; display:flex; gap:8px; align-items:center;">
  <button style="padding:7px 12px; background:#000000; color:#ffffff; font-size:13px; border-radius:6px; border:none;">+ Novo contrato</button>
  <button style="padding:7px 12px; background:#ffffff; color:#000000; font-size:13px; border-radius:6px; border:1px solid #e4e4e4;">Exportar CSV</button>
  <div style="width:12px;"></div>
  <div style="display:flex; gap:4px; background:#f5f5f5; border-radius:6px; padding:2px;">
    <span style="padding:5px 10px; font-size:12px; background:#ffffff; border-radius:4px; color:#000000; font-weight:500;">Todos</span>
    <span style="padding:5px 10px; font-size:12px; color:#525252;">Ativo</span>
    <span style="padding:5px 10px; font-size:12px; color:#525252;">Vence em 30d</span>
    <span style="padding:5px 10px; font-size:12px; color:#525252;">Vencido</span>
  </div>
  <div style="padding:7px 12px; border:1px solid #e4e4e4; border-radius:6px; font-size:12px; color:#525252;">Fornecedor ▾</div>
  <div style="padding:7px 12px; border:1px solid #e4e4e4; border-radius:6px; font-size:12px; color:#525252;">Vencimento: 01/04 → 30/05 ▾</div>
  <div style="flex:1;"></div>
  <div style="font-size:12px; color:#525252;">302 resultados</div>
</div>
```

- [ ] **Step 7: Contract rows (6 rows)**

Row template using design system §3.14 expiring-files-table row pattern. Tint rows by severity: 2 `Vencido` rows (`--critical-bg`/border), 3 `Vence em N d` rows (`--warn-bg`/border), 1 `Ativo` row (`--card`/`--border`). Columns: file icon tile · contract title + filename · supplier + CNPJ · vigência · valor · status pill · source badge (`Upload manual`) · action cluster (Download / Ver fornecedor / ⋯).

Example row (Vencido):

```html
<div style="margin:0 24px 6px; padding:10px 12px; background:#fef2f2; border:1px solid #fecaca; border-radius:8px; display:flex; gap:12px; align-items:center;">
  <div style="width:28px; height:28px; background:#fecaca; border-radius:6px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">📄</div>
  <div style="flex:2; display:flex; flex-direction:column;">
    <span style="font-size:13px; font-weight:500; color:#000000;">Fornecimento de insumos Q1</span>
    <span style="font-size:11px; color:#525252;">fornecimento-q1-2024.pdf</span>
  </div>
  <div style="flex:1.5; display:flex; flex-direction:column; flex-shrink:0;">
    <span style="font-size:13px; color:#000000;">Supermercado Zaffari Comércio Ltda</span>
    <span style="font-size:11px; color:#525252; font-family:'Geist Mono', monospace;">29.979.036/0001-40</span>
  </div>
  <div style="width:150px; flex-shrink:0; font-family:'Geist Mono', monospace; font-size:12px; color:#525252;">01/01/24 → 15/03/26</div>
  <div style="width:100px; flex-shrink:0; font-family:'Geist Mono', monospace; font-size:12px; color:#000000; text-align:right;">R$ 180.000</div>
  <div style="width:120px; flex-shrink:0;"><span style="padding:2px 8px; background:#fef2f2; border:1px solid #fecaca; border-radius:999px; font-size:11px; color:#b91c1c; font-weight:500;">● Vencido há 32d</span></div>
  <div style="width:100px; flex-shrink:0;"><span style="padding:1px 7px; background:#ffffff; border:1px solid #e4e4e4; border-radius:999px; font-size:10px; color:#525252; display:inline-flex; align-items:center; gap:4px;"><span style="width:6px; height:6px; border-radius:999px; background:#a4a4a4;"></span> Upload manual</span></div>
  <div style="width:120px; flex-shrink:0; display:flex; gap:6px; justify-content:flex-end;">
    <button style="padding:4px; background:transparent; border:none; color:#525252;">⬇</button>
    <button style="padding:4px 8px; background:transparent; border:none; font-size:12px; color:#2d62ef;">Ver fornecedor</button>
    <button style="padding:4px; background:transparent; border:none; color:#a4a4a4;">⋯</button>
  </div>
</div>
```

Build 5 more rows with varied suppliers + severities.

- [ ] **Step 8: Screenshot + review + finish**

Per checklist. `finish_working_on_nodes({ nodeIds: ["<CNTR>"] })`.

---

## Task 6: Supplier Detail edit — remove Fonte de dados picker (§5.2)

**Paper target:** existing nodes `197F-0` (Variant A · Zip) and `19ER-0` (Variant B · Pivot) — both need the `Re-rodar scan` modal removed and the action replaced with a single `Verificar compliance` button.

**Source spec section:** `2026-04-16-wonow-connective-ia-design.md` §5.2.

**Maturity:** NOW.

### Steps

- [ ] **Step 1: Read existing nodes**

Call:
- `mcp__paper__get_tree_summary({ nodeId: "197F-0", depth: 4 })`
- `mcp__paper__get_tree_summary({ nodeId: "19ER-0", depth: 4 })`

Find the `Re-rodar scan` action button in both. Also locate any modal prototype node (may be adjacent to the main frame).

- [ ] **Step 2: Screenshot before**

`mcp__paper__get_screenshot({ nodeId: "197F-0", scale: 1 })`
`mcp__paper__get_screenshot({ nodeId: "19ER-0", scale: 1 })`

Note the exact current label of the action.

- [ ] **Step 3: Rename action button (Zip variant)**

Locate the `Re-rodar scan` text node inside `197F-0` (find it via tree summary or `get_children`). Call:

```
mcp__paper__set_text_content({ nodeId: "<action-text-id>", text: "Verificar compliance" })
```

- [ ] **Step 4: Rename action button (Pivot variant)**

Same as Step 3 but for the button inside `19ER-0`.

- [ ] **Step 5: Delete or hide modal prototype (if it exists)**

If a separate artboard or frame represents the `Re-rodar scan` modal with source checkboxes, call:

```
mcp__paper__delete_nodes({ nodeIds: ["<modal-node-id>"] })
```

Confirm deletion via screenshot. If the modal is embedded inside the Supplier Detail frame itself (not a separate artboard), locate its container and delete.

- [ ] **Step 6: Screenshot after**

Screenshot both frames again. Verify: (a) button label says `Verificar compliance`, (b) no source picker modal is visible in either frame's artboard group.

- [ ] **Step 7: Finish**

`finish_working_on_nodes({ nodeIds: ["197F-0", "19ER-0"] })`.

---

## Task 7: `1GT-0` Supplier List re-skin

**Paper target:** existing node `1GT-0`.
**Source spec:** Pass 1 `2026-04-14-supplier-list-design.md` (layout unchanged) + `2026-04-15-wonow-design-system.md` §1 (tokens, which Pass 1 did not use).
**Maturity:** NOW.

### Steps

- [ ] **Step 1: Get current styles**

`mcp__paper__get_tree_summary({ nodeId: "1GT-0", depth: 4 })` — list every styled node.
`mcp__paper__get_computed_styles({ nodeIds: ["<ids of colored nodes>"] })` (batch) — collect every current hex/color.

- [ ] **Step 2: Build color replacement map**

For every current hex not in the design system §1 catalog, map to a token-correct replacement:
- Bespoke red → `--destructive` `#e54b4f` or `--critical-foreground` `#b91c1c`
- Bespoke yellow → `--chart-1` `#ffae04` or `--warn-foreground` `#b45309`
- Bespoke gray → `--chart-3` `#a4a4a4` or `--muted-foreground` `#525252`
- Bespoke green → `--success` `#15803d` or `--success-bg` `#f0fdf4`

Write the map as a small JSON blob in a comment note (not in the design). No action yet — this step is preparation.

- [ ] **Step 3: Apply replacements in batches**

Use `mcp__paper__update_styles` on each styled node that uses an off-palette color. Batch by color (all-reds first, then ambers, then greens, then neutrals).

For each: `update_styles({ nodeId: "<id>", styles: { backgroundColor: "<new-hex>" } })` or `color: "<new-hex>"` as appropriate.

- [ ] **Step 4: Fonts**

Confirm every text node uses `Geist` or `Geist Mono`. If any node uses a system sans fallback, update via `update_styles` with `fontFamily: "Geist"`.

- [ ] **Step 5: Screenshot + diff**

`get_screenshot({ nodeId: "1GT-0", scale: 1 })`. Compare to the pre-reskin screenshot. IA should be identical; colors should now match the design system.

- [ ] **Step 6: Finish**

`finish_working_on_nodes({ nodeIds: ["1GT-0"] })`.

---

## Task 8: `3AY-0` Risk Report per-supplier re-skin + versioning dropdown

**Paper target:** existing node `3AY-0`.
**Source spec:** Pass 1 `2026-04-14-risk-report-design.md` + `2026-04-16-wonow-connective-ia-design.md` §5.3 (adds versioning dropdown).
**Maturity:** NOW.

### Steps

- [ ] **Step 1: Color re-skin**

Same procedure as Task 7, applied to `3AY-0`.

- [ ] **Step 2: Add `Histórico de versões` dropdown**

Locate the header of `3AY-0` (where `Versão 3 de 3` currently reads). Using `write_html` inside the header, add a dropdown-trigger chip next to the version counter:

```html
<div style="display:inline-flex; align-items:center; gap:6px; padding:4px 10px; background:#ffffff; border:1px solid #e4e4e4; border-radius:6px; font-size:12px; color:#525252; cursor:pointer; font-family:'Geist', sans-serif;">
  <span style="font-family:'Geist Mono', monospace;">v3</span>
  <span style="color:#000000;">Versão atual</span>
  <span style="color:#a4a4a4;">▾</span>
</div>
```

- [ ] **Step 3: Add a popover-state illustration of the dropdown (optional)**

Just below the header in a floating style, render a small open-dropdown card:

```html
<div style="position:absolute; top:52px; right:24px; width:220px; background:#ffffff; border:1px solid #e4e4e4; border-radius:8px; padding:4px; display:flex; flex-direction:column; font-size:12px; box-shadow:0 4px 12px rgba(0,0,0,0.06);">
  <div style="padding:8px 10px; background:#ebebeb; border-radius:6px; display:flex; justify-content:space-between;"><span><span style="font-family:'Geist Mono', monospace;">v3</span> · 14/04/2026</span><span style="color:#525252;">atual</span></div>
  <div style="padding:8px 10px; display:flex; justify-content:space-between;"><span><span style="font-family:'Geist Mono', monospace;">v2</span> · 28/03/2026</span><span style="color:#a4a4a4;">há 17d</span></div>
  <div style="padding:8px 10px; display:flex; justify-content:space-between;"><span><span style="font-family:'Geist Mono', monospace;">v1</span> · 14/03/2026</span><span style="color:#a4a4a4;">auto-geração</span></div>
</div>
```

- [ ] **Step 4: Screenshot + finish**

`get_screenshot` review. `finish_working_on_nodes({ nodeIds: ["3AY-0"] })`.

---

## Task 9: `G-0/Início P2P · Zip-style` (DESIGN-ONLY MOD 5 landing)

**Paper target:** new frame under `G-0`, name `Início P2P · Zip-style`.
**Source spec:** §2.1.
**Dimensions:** 1440×1000.
**Variant:** Zip-style workflow feed.
**Maturity:** DESIGN-ONLY.

### Steps

- [ ] **Step 1: Read**

Read §2.1 + Pass 1 `workspace-dashboard-design.md` §Variante A (Zip style) for the copy and structure. Also inspect Zip reference frame `2R17-0` via `get_screenshot` for archetype fidelity.

- [ ] **Step 2: Create artboard**

`create_artboard({ name: "Início P2P · Zip-style", width: 1440, height: 1000, parentId: "G-0" })`. Record `<INICIO>`.

- [ ] **Step 3: Sidebar + topbar**

Sidebar with full group list (P2P expanded, Início active), per `2026-04-16-wonow-connective-ia-design.md` §3.1. Topbar with breadcrumb `Início`, search bar, notifications, avatar, and **no** `+ Novo Pedido` primary button (user is at the landing — they will click hero pill `Criar pedido` instead).

- [ ] **Step 4: Hero greeting + AI search + pills**

```html
<div style="padding:64px 24px 48px; display:flex; flex-direction:column; align-items:center; gap:24px;">
  <div style="font-size:32px; font-weight:600; color:#000000; letter-spacing:-0.02em; text-align:center;">Olá, Rachel. Com o que posso te ajudar hoje?</div>
  <div style="width:720px; max-width:100%; display:flex; align-items:center; gap:12px; padding:14px 18px; background:#ffffff; border:1px solid #e4e4e4; border-radius:12px;">
    <span style="color:#a4a4a4;">🔍</span>
    <input style="flex:1; border:none; outline:none; font-size:14px; color:#000000;" placeholder="Buscar ou perguntar ao Wonow AI"/>
    <span style="padding:2px 7px; background:#f5f5f5; border-radius:4px; font-size:10px; color:#a4a4a4; font-family:'Geist Mono', monospace;">⌘K</span>
    <span style="padding:4px 10px; background:#000000; color:#ffffff; border-radius:6px; font-size:11px; font-weight:500;">✨ AI</span>
  </div>
  <div style="display:flex; gap:8px;">
    <div style="padding:6px 14px; background:#ffffff; border:1px solid #e4e4e4; border-radius:999px; font-size:13px; font-weight:500; box-shadow:0 1px 2px rgba(0,0,0,0.04);">Para você</div>
    <div style="padding:6px 14px; border:1px solid transparent; border-radius:999px; font-size:13px; color:#525252;">Criar pedido</div>
    <div style="padding:6px 14px; border:1px solid transparent; border-radius:999px; font-size:13px; color:#525252;">Descobrir fornecedores</div>
  </div>
</div>
```

- [ ] **Step 5: 2:1 card grid**

Parent container:

```html
<div style="padding:0 24px; display:grid; grid-template-columns:2fr 1fr; gap:16px; align-items:start;">
  <!-- Left card (A fazer) -->
  <!-- Right stack -->
</div>
```

- [ ] **Step 6: `A fazer` card (left, 2/3)**

```html
<div style="background:#ffffff; border:1px solid #e4e4e4; border-radius:8px; padding:16px; display:flex; flex-direction:column; gap:12px;">
  <div style="display:flex; align-items:center; justify-content:space-between;">
    <div style="display:flex; align-items:center; gap:8px;">
      <span style="width:6px; height:6px; border-radius:999px; background:#ffae04;"></span>
      <span style="font-size:14px; font-weight:600;">A fazer</span>
    </div>
    <span style="font-size:11px; color:#a4a4a4; font-family:'Geist Mono', monospace;">4 itens</span>
  </div>
  <div style="display:flex; flex-direction:column; gap:10px;">
    <div style="display:flex; align-items:center; gap:10px; padding:8px; border-radius:6px;"><span style="color:#ffae04;">⚠</span><span style="font-size:13px; color:#000000;">22 aprovações atrasadas</span><span style="margin-left:auto; color:#a4a4a4;">→</span></div>
    <div style="display:flex; align-items:center; gap:10px; padding:8px; border-radius:6px;"><span style="color:#ffae04;">●</span><span style="font-size:13px; color:#000000;">8 fornecedores em revisão</span><span style="margin-left:auto; color:#a4a4a4;">→</span></div>
    <div style="display:flex; align-items:center; gap:10px; padding:8px; border-radius:6px;"><span style="color:#ffae04;">⏰</span><span style="font-size:13px; color:#000000;">5 documentos vencendo em 30d</span><span style="margin-left:auto; color:#a4a4a4;">→</span></div>
    <div style="display:flex; align-items:center; gap:10px; padding:8px; border-radius:6px;"><span style="color:#e54b4f;">⏰</span><span style="font-size:13px; color:#000000;">12 contratos vencendo em 30d</span><span style="margin-left:auto; color:#a4a4a4;">→</span></div>
  </div>
</div>
```

- [ ] **Step 7: Right stack — two cards (Aprovações no prazo + Seguindo)**

Two stacked cards with same container chrome as Step 6. Content per Pass 1 spec §Variante A.

- [ ] **Step 8: `Precisam da minha aprovação` full-width card**

Under the grid, full-width card with internal tabs `Atuais (27)` / `Em breve (108)` and a list of ~5 pedido rows (mock).

- [ ] **Step 9: Screenshot + review + finish**

`finish_working_on_nodes({ nodeIds: ["<INICIO>"] })`.

---

## Task 10: `G-0/Pedidos List · Pivot-style`

**Paper target:** new frame, `Pedidos List · Pivot-style`.
**Source:** Pass 1 `requests-design.md` + §2.2.
**Dimensions:** 1440×1000.
**Maturity:** DESIGN-ONLY.

### Steps

- [ ] **Step 1: Read** Pass 1 requests-design §Layout + §Blocos.

- [ ] **Step 2: Create artboard** — `create_artboard`, record `<PEDIDOS>`.

- [ ] **Step 3: Sidebar + topbar** — P2P group active, Pedidos item selected with count badge `(6)`. Topbar: `+ Novo Pedido` primary visible.

- [ ] **Step 4: Page header** — `Pedidos` h1 + action bar right (`Exportar` ghost + `+ Novo Pedido` primary, duplicated here from topbar is OK — Pivot pattern).

- [ ] **Step 5: Search + filters bar** — wide search input + `[Filtros]` button + saved filter chips `[📁 Meus filtros] [Críticos (23)] [Este trimestre] [+ Filtro]`.

- [ ] **Step 6: Alert banners** (2 dismissible chips) — `⚠ Revisão Jurídica Acme SAS para TI` + `⚠ Pedidos travados em Onboarding Fornecedor`.

- [ ] **Step 7: Status tabs** — full row per Pass 1: `A aprovar (6) · Em breve (16) · Rascunho (57) · Em progresso (76) · Aprovado (764) · Recusado (122) · Erro ERP (10)` + `[☰ Editar colunas]` right-aligned.

- [ ] **Step 8: Table header** — columns per Pass 1: `☐ · ID · Data ↓ · Tipo · Solicitante · Fornecedor · Valor · Etapa atual · ⋯`.

- [ ] **Step 9: Table rows (8 mock rows)** — realistic Brazilian pedido data. Valor in BRL. Vary `Etapa atual` across ~4 distinct steps (`Validação orç.`, `Revisão CEO`, `Homologação do fornecedor`, `Revisão de TI`).

- [ ] **Step 10: Pagination footer**.

- [ ] **Step 11: Screenshot + review + finish**.

---

## Task 11: `G-0/Novo Pedido Wizard · Zip-style`

**Paper target:** new frame, `Novo Pedido Wizard · Zip-style`.
**Source:** §2.3 + Zip frame `8K-0` (progressive disclosure) + `7A-0` (form fields).
**Dimensions:** 1440×900.
**Maturity:** DESIGN-ONLY.

### Steps

- [ ] **Step 1: Read** §2.3 + inspect Zip `8K-0` and `7A-0` via `get_screenshot`.

- [ ] **Step 2: Create artboard**, record `<WIZARD>`.

- [ ] **Step 3: Sidebar + topbar** — P2P → Pedidos → Novo breadcrumb.

- [ ] **Step 4: Two-column layout** — left step sidebar 280px + right form pane flex.

- [ ] **Step 5: Step sidebar** — 4 steps list with active on step 4 (Documentos). Each step row: number circle + label + secondary line showing what's in it. Active step: filled black circle; completed: green check; pending: outline.

```html
<div style="padding:24px; width:280px; background:#ffffff; border-right:1px solid #e4e4e4; display:flex; flex-direction:column; gap:14px;">
  <div style="font-size:11px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace;">Novo pedido</div>
  <!-- Step item template: -->
  <div style="display:flex; gap:12px; align-items:flex-start;">
    <div style="width:24px; height:24px; border-radius:999px; background:#15803d; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:12px; flex-shrink:0;">✓</div>
    <div>
      <div style="font-size:13px; font-weight:500; color:#000000;">1. Informações gerais</div>
      <div style="font-size:12px; color:#525252;">Tipo, descrição, urgência</div>
    </div>
  </div>
  <!-- repeat for step 2 (✓), step 3 (●), step 4 (active ●) -->
</div>
```

- [ ] **Step 6: Right pane — step 4 form (Documentos)**

Per Zip `7A-0` pattern: `Complete documents and surveys` header + 3 upload slots (MSA, SOW, Order Form) + free-form attach area. Uses `--muted` dropzones.

- [ ] **Step 7: Footer action bar**

```html
<div style="padding:16px 24px; border-top:1px solid #e4e4e4; display:flex; justify-content:space-between; align-items:center;">
  <button style="padding:8px 14px; background:transparent; color:#525252; font-size:13px; border:none;">← Voltar</button>
  <div style="display:flex; gap:8px;">
    <button style="padding:8px 14px; background:#ffffff; color:#000000; font-size:13px; border-radius:6px; border:1px solid #e4e4e4;">Salvar rascunho</button>
    <button style="padding:8px 14px; background:#000000; color:#ffffff; font-size:13px; border-radius:6px; border:none;">Enviar para aprovação</button>
  </div>
</div>
```

- [ ] **Step 8: Screenshot + review + finish**.

---

## Task 12: `G-0/Pedido Detail · Zip-style` (with approval DAG)

**Paper target:** new frame, `Pedido Detail · Zip-style`.
**Source:** §2.4 + Zip frame `7H-0`.
**Dimensions:** 1440×1200.
**Maturity:** DESIGN-ONLY.

### Steps

- [ ] **Step 1: Read** §2.4. Inspect Zip `7H-0` via `get_screenshot` to pin the DAG layout.

- [ ] **Step 2: Create artboard**, record `<PEDIDO>`.

- [ ] **Step 3: Sidebar + topbar** — breadcrumb `Início › Pedidos › #3494: Evergreen`.

- [ ] **Step 4: Pedido header**

```html
<div style="padding:20px 24px; border-bottom:1px solid #e4e4e4; display:flex; gap:16px; align-items:center;">
  <div style="display:flex; flex-direction:column; gap:4px;">
    <div style="font-size:11px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; color:#a4a4a4; font-family:'Geist Mono', monospace;">#3494</div>
    <div style="display:flex; gap:10px; align-items:center;">
      <div style="font-size:20px; font-weight:600; color:#000000;">Evergreen</div>
      <span style="padding:2px 10px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:999px; font-size:11px; color:#15803d; font-weight:500;">● Aprovado</span>
      <span style="padding:2px 8px; background:#ffffff; border:1px solid #e4e4e4; border-radius:999px; font-size:11px; color:#525252;">Normal</span>
    </div>
  </div>
  <div style="flex:1;"></div>
  <div style="font-size:12px; color:#525252;">Total USD $40,000.00 · Requested Sep 8, 2024 · 12 active vendor approval</div>
</div>
```

- [ ] **Step 5: Tab strip** — `Visão geral (active) · Detalhes · Documentos · Fornecedor · Histórico`.

- [ ] **Step 6: Two-column — DAG canvas left (flex) + Summary panel right (340px)**

- [ ] **Step 7: DAG canvas** (mirrors Zip `7H-0`)

Render 7 node boxes with edges connecting them. Each node: header `Ready to start · Em andamento · Concluído` chip + title + assignee line + due date. Example node template:

```html
<div style="width:180px; padding:12px; background:#ffffff; border:1px solid #e4e4e4; border-radius:8px; display:flex; flex-direction:column; gap:6px;">
  <div style="display:flex; gap:6px; align-items:center;">
    <span style="padding:2px 7px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:999px; font-size:10px; color:#15803d; font-weight:500;">● Concluído</span>
  </div>
  <div style="font-size:13px; font-weight:500; color:#000000;">Revisão de Compras</div>
  <div style="font-size:11px; color:#525252;">👤 Molly Williams</div>
  <div style="font-size:11px; color:#525252;">Concluído Sep 11</div>
</div>
```

Lay out 7 nodes in 4 columns (col1: Revisão de Compras + Revisão Legal + Aprovação TI + Execução de Contrato, col2: FP&A Approval, col3: Security Review + Third Party Risk Review + AI Committee Review, col4: Vendor Onboard). Mirror `7H-0` spatial arrangement. Connect with thin `--border` lines (use SVG or CSS `::before` borders).

- [ ] **Step 8: Right summary panel**

Per Zip `7H-0` right column — fields: Total price, Payment method, Workflow, Category, Subcategory, Department, Requester, Owner, Followers, Private notes. Below: `1 of N actions to complete · Security Review` + `Approve` / `Reject` / `Request more info` buttons.

- [ ] **Step 9: ERP readiness strip** (below DAG)

```html
<div style="margin:16px 24px; padding:14px 16px; background:#f5f5f5; border:1px solid #e4e4e4; border-radius:8px; display:flex; gap:12px; align-items:center;">
  <span style="padding:4px 10px; background:#15803d; color:#ffffff; border-radius:999px; font-size:11px; font-weight:500;">✓ Pronto para ERP</span>
  <div style="font-size:13px; color:#000000;">Todas as aprovações concluídas. Pedido pronto para envio ao TOTVS Protheus.</div>
  <div style="flex:1;"></div>
  <button style="padding:7px 12px; background:#000000; color:#ffffff; font-size:13px; border-radius:6px; border:none;">Enviar ao ERP <span style="font-size:10px; font-weight:600; letter-spacing:0.10em; text-transform:uppercase; opacity:0.7; margin-left:6px;">Em breve</span></button>
</div>
```

- [ ] **Step 10: Screenshot + review + finish**.

---

## Task 13: `G-0/Ordens · stub`

**Paper target:** new frame, `Ordens · stub`.
**Source:** §2.5.
**Dimensions:** 1440×700.
**Maturity:** DESIGN-ONLY / STUB-LATER.

### Steps

- [ ] **Step 1: Read** §2.5.

- [ ] **Step 2: Create artboard** `<ORDENS>`.

- [ ] **Step 3: Sidebar + topbar** — P2P → Ordens active (no count badge).

- [ ] **Step 4: Page header** — `Ordens` h1 + subtitle `Pedidos aprovados, prontos para integração com ERP.`

- [ ] **Step 5: Em breve banner** — full-width notice:

```html
<div style="margin:24px; padding:20px; background:#fffbeb; border:1px solid #fde68a; border-radius:8px; display:flex; gap:12px; align-items:flex-start;">
  <span style="font-size:20px;">⏰</span>
  <div>
    <div style="font-size:14px; font-weight:600; color:#b45309;">Integração TOTVS em breve</div>
    <div style="font-size:12px; color:#b45309;">Quando a integração TOTVS Protheus estiver ativa, as ordens serão sincronizadas automaticamente. Até lá, utilize o botão `Enviar ao ERP` no detalhe do pedido.</div>
  </div>
</div>
```

- [ ] **Step 6: Read-only list of approved pedidos (4 mock rows)**

Short table: `Pedido · Fornecedor · Valor · Aprovado em · Status ERP (badge `Não enviado` em --muted ou `Erro` em --destructive ou `Enviado` em --success)`.

- [ ] **Step 7: Screenshot + review + finish**.

---

## Task 14: Final cross-artboard audit

**Paper target:** all 13 deliverables.

### Steps

- [ ] **Step 1: Take a wide screenshot**

`mcp__paper__get_screenshot({ nodeId: "G-0", scale: 0.5 })` (lower scale to fit the canvas). Verify all new artboards sit tidily inside `G-0` with consistent spacing.

- [ ] **Step 2: Cross-artboard consistency check**

Compare the 6 workspace surfaces (Risk Reports Index, Homologação, Contratos, Início P2P, Pedidos List, Pedido Detail) side by side. Verify:
- Sidebar is identical across all of them (same group order, same spacing, same active-item visual).
- Topbar is identical in height (56px) and structure.
- Card radius is consistent (`--radius-lg` 8px for section cards, `--radius-md` 6px for chips/buttons).
- Severity colors are identical across surfaces (REJECT red matches between Risk Report row and Compliance Fila row).

If any drift, fix via `update_styles` on the specific nodes.

- [ ] **Step 3: Re-skin parity check**

Compare the re-skinned `1GT-0` Supplier List and `3AY-0` Risk Report against the new NOW artboards. All color usage must match tokens. No bespoke hex should remain.

- [ ] **Step 4: Maturity-tag labeling (optional but recommended)**

Borrowing from Zip's Paper convention (`NOW-PATTERN`, `LATER-MOD5`), add a small label chip to the top-left corner of each new artboard (outside the 1440-wide frame) indicating its maturity tag. Example:

```html
<div style="position:absolute; top:-32px; left:0; padding:3px 8px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:4px; font-size:10px; font-weight:600; color:#15803d; font-family:'Geist Mono', monospace; letter-spacing:0.10em; text-transform:uppercase;">NOW</div>
```

`NOW` uses `--success-bg`/`--success-border`/`--success`. `DESIGN-ONLY` uses `--warn-bg`/`--warn-border`/`--warn-foreground`. `STUB-LATER` uses `--muted`/`--border`/`--muted-foreground`.

- [ ] **Step 5: Produce a handoff note**

Write a short summary (not a new spec) inside a top-of-canvas text node in `G-0`:

```
WONOW CONNECTIVE IA — DELIVERABLES (2026-04-16)

NOW surfaces (close user-raised gaps):
  1 · Novo Fornecedor · Modal           → §5.1 Supplier CRUD
  2 · Importar CSV · Modal              → §5.1 Supplier CRUD
  3 · Risk Reports Index · Zip-style    → §5.3 Risk Report coupling
  4 · Homologação · Zip-only            → §5.4 Homologação value
  5 · Contratos · Zip-only              → §5.5 Contratos value
  6 · Supplier Detail (197F-0, 19ER-0)  → §5.2 Fonte de dados button
  7 · Supplier List re-skin (1GT-0)     → §6.3 Pass 1 normalization
  8 · Risk Report re-skin (3AY-0)       → §6.4 Pass 1 normalization

DESIGN-ONLY (MOD 5 — canon: later):
  9 · Início P2P · Zip-style
  10 · Pedidos List · Pivot-style
  11 · Novo Pedido Wizard · Zip-style
  12 · Pedido Detail · Zip-style (DAG)
  13 · Ordens · stub

Source spec: docs/superpowers/specs/2026-04-16-wonow-connective-ia-design.md
Design system: docs/superpowers/specs/2026-04-15-wonow-design-system.md
```

- [ ] **Step 6: Final finish**

`finish_working_on_nodes({ nodeIds: ["G-0"] })`.

---

## Self-Review

Before declaring the plan done, verify:

- [ ] **Spec coverage:** every surface in spec §2.1–§2.10 has at least one task (Tasks 1–13). Every gap in spec §5 has a matching artboard.
- [ ] **Placeholder scan:** search this plan for `TBD`, `TODO`, `...`, `similar to Task N` — none should remain. (The `...` inside HTML attributes like `aria-label="..."` does not count.)
- [ ] **Type consistency:** HTML patterns reused across tasks use the same token values. Button corner radius is always 6px. Card corner radius is always 8px.
- [ ] **Vertical lanes:** every task that builds 3+ repeated rows (Tasks 2, 3, 4, 5, 10, 13) explicitly calls out fixed widths and `flex-shrink:0`.
- [ ] **Review checkpoints:** every artboard task includes a `get_screenshot` + 6-point review step before `finish_working_on_nodes`.

---

## What this plan does NOT do

- No code. No files under `apps/web/`, `packages/`, or `apps/web/supabase/`.
- No canon edit. `.planning/REQUIREMENTS.md` and `.planning/PROJECT.md` are untouched.
- No commit of the spec itself — that is the user's decision. The spec file was written in the previous session but not yet committed to git.
- No merging of Pass 1 specs. Pass 1 specs remain untracked on disk.
- No Linear ticket creation, no PR.
