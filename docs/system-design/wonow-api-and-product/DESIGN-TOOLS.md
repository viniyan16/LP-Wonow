---
owner: cpto
status: proposed (nothing installed by this doc)
date: 2026-04-20
scope: design + UX-research tooling selection to validate Supplier-First Wedge UX at enterprise tenant scale (20k–30k suppliers)
upstream_canon:
  - docs/engineering/ui-patterns.md
  - .agents/skills/vercel-react-best-practices/
  - apps/web/AGENTS.md
  - packages/ui/AGENTS.md
---

# Design Tools — Validate Supplier & Homologation UX at Enterprise Scale

Tool selections for the UX layer of the Supplier-First Wedge. **Nothing in this document is installed.** Status values match `ENGINEERING-TOOLS.md`: **proposed** / **accepted** / **rejected**.

The UX problem at `20k–30k` suppliers per tenant is different from the mid-market ICP (200–2,000). Canonical UI patterns (shadcn + Base UI via `packages/ui` + Makerkit `Trans`) remain locked — tools here validate scale-specific concerns on top of that stack.

## Scale-driven UX concern map

```mermaid
graph TD
    A["Enterprise tenant<br/>20k–30k suppliers"] --> B[Data-dense tables]
    A --> C[Virtualized lists]
    A --> D[Bulk flows]
    A --> E[CSV import feedback]
    A --> F[Timeline perf]
    A --> G[Document-upload states]
    A --> H[Homologation workflow viz]
    A --> I[Empty / error / loading at scale]
    A --> J[Skeleton strategy]
    A --> K[Progressive disclosure]

    B -.-> B1[Keyset pagination UX]
    B -.-> B2[Server-side sort + filter]
    C -.-> C1[Virtualized row rendering]
    D -.-> D1[Select-all across pages]
    D -.-> D2[Bulk action confirmation]
    E -.-> E1[Per-row error surfacing]
    F -.-> F1[Windowed timeline render]
    G -.-> G1[Optimistic + rollback]
    H -.-> H1[State machine viz]
    I -.-> I1[Tenant-scoped empty states]
    J -.-> J1[Content-aware skeletons]
    K -.-> K1[Drill-down over filter]
```

---

## 1. Design-system + component tooling

### Option: shadcn/ui + Base UI + Tailwind v4 (canonical stack)

- **Why:** canonical per `AGENTS.md > Stack Baseline` and `packages/ui/AGENTS.md`. Base UI primitives + shadcn patterns + Tailwind v4 semantic tokens fit every surface in the wedge.
- **Fit with Wonow:** already in use; every Phase 6–9 component ships on this baseline.
- **Cost:** $0 (OSS).
- **Decision status:** **accepted**.

### Option: Storybook for component-level visual review

- **Why:** catches scale-specific regressions (e.g., 100-row `SupplierRow` stacking, long CNPJ truncation, badge overflow) before integration. Pairs with `vercel-react-best-practices` review skill.
- **Fit with Wonow:** component library in `packages/ui` is the right unit for Storybook stories.
- **Alternative:** Ladle (lighter, fewer integrations), direct `apps/web` pages (slower feedback loop).
- **Cost:** $0 (OSS).
- **Decision status:** **proposed** (Phase 6 scaffolding).

---

## 2. Data-dense table UX validation at 25k rows

### Option: TanStack Table v8 + keyset pagination + server-side sort/filter

- **Why:** server-driven table pattern matches `ARCHITECTURE.md > §g.6` keyset indexing; TanStack is React-native, typed, row-virtualization-ready.
- **Fit with Wonow:** exact match for SUPP-01/02/03 list + detail + search surfaces.
- **Alternative:** AG Grid (commercial, heavy), Material React Table (MUI tie-in we don't want), hand-rolled table (reinventing wheel at this scale).
- **Cost:** $0 (OSS).
- **Decision status:** **proposed** (foundation for MOD 2 UI).

### Option: `@tanstack/react-virtual` for row-level virtualization

- **Why:** `25k` rows cannot render without virtualization even with server-side pagination (filter dropdowns, saved views, and bulk-action selectors benefit from virtualized scroll within the paginated window).
- **Fit with Wonow:** keeps dashboard scrolling smooth at enterprise scale; reduces React render cost.
- **Alternative:** `react-window` (older, less TanStack-integrated), DIY.
- **Cost:** $0 (OSS).
- **Decision status:** **proposed**.

---

## 3. CSV import feedback UX

### Option: Papa Parse (streaming CSV parsing client-side for preview, server for ingestion)

- **Why:** lets the operator see row preview + validation errors **before** submitting the full `25k`-row payload to `/api/suppliers/import`. Pairs with `ARCHITECTURE.md > §g.8` staging-table pattern on the server.
- **Fit with Wonow:** handles malformed rows, encoding detection (UTF-8 vs ISO-8859-1 — Brazilian CSVs often mix), and dedupe preview.
- **Alternative:** browser-native `File.text()` + custom parser (loses encoding handling + progress events), csv-parse (Node-biased).
- **Cost:** $0 (OSS).
- **Decision status:** **proposed**.

### Option: per-row error surfacing component with downloadable error CSV

- **Why:** canonical pattern for bulk-import UX; operator downloads a copy of the import with error columns populated, edits in Excel, re-uploads.
- **Fit with Wonow:** aligns with DR-SUPP-04 idempotency + `batch_imports` progress row.
- **Alternative:** error-list modal only (forces copy-paste correction, impractical at `25k` rows).
- **Cost:** $0 (internal component).
- **Decision status:** **proposed**.

---

## 4. Timeline + audit-trail perf

### Option: windowed timeline render via `react-intersection-observer` + server pagination

- **Why:** supplier timeline (SUPP-03) at scale may have hundreds of events per supplier; windowing keeps render cost bounded.
- **Fit with Wonow:** pairs with server-side cursor on `supplier_events` for the active supplier.
- **Alternative:** load-all-events (fails at scale), ad-hoc scroll observers (reinventing).
- **Cost:** $0 (OSS).
- **Decision status:** **proposed**.

---

## 5. Document upload + lifecycle UX

### Option: `@supabase/storage-js` resumable upload (native)

- **Why:** homologation docs can be multi-MB (seguros, ANVISA licenses). Resumable upload via Supabase Storage TUS protocol handles disconnects + retry on the operator side.
- **Fit with Wonow:** canonical storage layer.
- **Alternative:** raw HTML `<input type="file">` without resumable (poor UX at `> 5 MB` + flaky connections).
- **Cost:** $0 (Supabase canonical).
- **Decision status:** **accepted** (already canonical).

### Option: optimistic UI with explicit rollback component pattern

- **Why:** document upload + VALID-state transition must show immediate feedback without lying about persistence; `react-hot-toast` + optimistic-then-revert pattern balances clarity and correctness.
- **Fit with Wonow:** aligns with `vercel-react-best-practices` composition rules.
- **Alternative:** server-only confirmation (slow UX), fire-and-forget optimistic (misleading on failure).
- **Cost:** $0 (OSS).
- **Decision status:** **proposed**.

---

## 6. Homologation workflow visualization

### Option: inline `stateDiagram-v2` render via `mermaid.js` on configuration pages

- **Why:** each tenant configures their homologation qualification workflow per `ONBD-03`; rendering the actual configured state machine inline helps the admin verify what they just built.
- **Fit with Wonow:** matches the root `AGENTS.md > Diagrams & State Machines` rule — Mermaid is the house diagram format.
- **Alternative:** static PNG documentation (staleness), React Flow (heavy for read-only viz).
- **Cost:** $0 (OSS; mermaid runtime `~ 400 KB` gzipped — loaded only on the config page, not the operator dashboard).
- **Decision status:** **proposed**.

### Option: React Flow for the admin workflow builder (LATER — not MVP)

- **Why:** if qualification workflow becomes drag-and-drop configurable (Zip-style), React Flow is the canonical library.
- **Fit with Wonow:** out of scope for MVP-v0 — ONBD-03 in MVP-v0 is configurable but not drag-and-drop.
- **Cost:** $0 OSS (MIT core) / paid Pro tier for advanced features.
- **Decision status:** **rejected for MVP** (scope creep into builder territory).

---

## 7. Empty / error / loading states at scale

### Option: content-aware skeleton components in `packages/ui/skeletons/*`

- **Why:** canonical skeleton pattern per `vercel-react-best-practices`. Skeletons matching the shape of the real component (table row, timeline event, document card) reduce perceived latency at 25k-row cold-load.
- **Fit with Wonow:** directly addresses `ARCHITECTURE.md > §f` UI SLO targets (p95 `500 ms` list, `800 ms` detail).
- **Alternative:** generic spinners (poor UX at enterprise scale), no loading indicator (confuses operators).
- **Cost:** $0 (internal).
- **Decision status:** **proposed**.

### Option: tenant-scoped empty-state components

- **Why:** "no suppliers yet" at 0 suppliers is different from "no suppliers match filter" at 25k + filter-applied. Canonical empty-state patterns clarify without confusing.
- **Fit with Wonow:** matches every MOD 2/3 list surface.
- **Alternative:** single generic empty state (misses the scale cue).
- **Cost:** $0 (internal).
- **Decision status:** **proposed**.

### Option: error-boundary strategy per route group

- **Why:** Next.js 16 App Router error boundary per route prevents a single supplier-detail failure from blanking the entire dashboard; aligns with `vercel-react-best-practices` error-handling rules.
- **Fit with Wonow:** mandatory at enterprise scale where long-tail supplier data bugs will happen.
- **Alternative:** global error boundary only (poor isolation).
- **Cost:** $0.
- **Decision status:** **proposed**.

---

## 8. Accessibility + PT-BR localization QA

### Option: `axe-core` + Playwright for a11y regression in `apps/e2e`

- **Why:** accessibility audit on every Phase 7–9 UI component; catches enterprise-standard compliance issues (WCAG AA target).
- **Fit with Wonow:** runs in CI alongside existing Playwright E2E.
- **Alternative:** `@axe-core/react` in dev mode only (loses CI signal), Lighthouse (broader scope).
- **Cost:** $0 (OSS).
- **Decision status:** **proposed**.

### Option: `i18n-check` CLI for missing / unused translation keys

- **Why:** PT-BR is the default locale; operator-facing string drift via hard-coded `<Trans>` misses is a real risk at v2.0 scale.
- **Fit with Wonow:** enforces `apps/web/AGENTS.md > Wonow additions > Trans enforcement`.
- **Alternative:** manual review (error-prone).
- **Cost:** $0 (OSS; or roll into CI script).
- **Decision status:** **proposed**.

### Option: PT-BR copy deck sign-off by Rhauane (compliance SME)

- **Why:** product copy (error messages, findings descriptions, risk-tier labels) must be compliance-literate, not engineer-literate. Rhauane's domain input per `PROJECT.md > Team`.
- **Fit with Wonow:** product requirement, not a tool install — listed here for completeness.
- **Alternative:** none (there is no substitute for domain expert).
- **Cost:** $0 (internal time).
- **Decision status:** **accepted** (product governance).

---

## 9. UX research + user-interview tooling for pilot

### Option: Grain or Loom for async reviewer-session capture

- **Why:** Phase 9 (Schulz Pilot) needs reviewer-session recordings to identify UX friction at real `25k`-supplier load. PostHog session replay (canonical per `logging-observability.md`) covers production but not structured interviews.
- **Fit with Wonow:** complements PostHog session replay with operator interview / walkthrough sessions.
- **Alternative:** Zoom + manual note-taking (loses searchable transcript), Otter.ai transcription (overlap).
- **Cost:** Grain free tier → `$15/user/mo`; Loom free tier → `$12.50/user/mo`.
- **Decision status:** **proposed** (Phase 9; either Grain or Loom, pick one at Phase 9 start).

### Option: PostHog session replay scoped to review workspace (canonical)

- **Why:** `logging-observability.md > Transport split` makes PostHog session replay canonical for reviewer workspace surface.
- **Fit with Wonow:** direct.
- **Cost:** within PostHog tier.
- **Decision status:** **accepted** (canonical).

### Option: Useberry / Maze for remote prototype testing

- **Why:** if Phase 8 introduces a new homologation workspace design that diverges materially from the Linkana benchmark, remote prototype testing validates before implementation.
- **Fit with Wonow:** MVP-v0 scope reuses Linkana patterns per `BENCHMARK_PARITY.md > Copy aggressively`; remote testing not essential for v2.0.
- **Alternative:** internal team review, Schulz design-partner feedback.
- **Cost:** Useberry `$50/mo`; Maze `$99/mo`.
- **Decision status:** **rejected for MVP** (scope does not require new UX paradigms).

---

## 10. Design review discipline

### Option: gstack `/plan-design-review` skill (canonical)

- **Why:** letter-graded design QA per `CLAUDE.md > Browser Tooling Canon` + `CLAUDE.md > Skills Canon`. Runs before Phase 8/9 UI ships.
- **Fit with Wonow:** canonical design review flow.
- **Alternative:** manual review (less rigorous).
- **Cost:** $0 (already in skill inventory).
- **Decision status:** **accepted** (canonical).

### Option: gstack `/design-consultation` for net-new design system decisions

- **Why:** only if MVP-v0 introduces a design paradigm not already covered by the shadcn + Base UI + Tailwind canonical stack. Not expected for v2.0.
- **Fit with Wonow:** reserve for LATER milestones when distinct workflows (e.g., MOD 10 AI Agents surface) require design-system divergence.
- **Cost:** $0.
- **Decision status:** **rejected for MVP** (canonical stack covers v2.0 needs).

### Option: `vercel-react-best-practices` + `web-design-guidelines` skills for component-level review

- **Why:** canonical per `CLAUDE.md > Skills Canon`. Applied to every Phase 6–9 UI delivery.
- **Fit with Wonow:** direct.
- **Cost:** $0.
- **Decision status:** **accepted** (canonical).

---

## Proposed-tool summary (for user acceptance)

| # | Tool / pattern | Purpose | Status | Cost |
|---|----------------|---------|--------|------|
| 1 | Storybook | component visual regression | proposed | $0 |
| 2 | TanStack Table v8 + keyset UX | 25k-row supplier list | proposed | $0 |
| 3 | `@tanstack/react-virtual` | row virtualization | proposed | $0 |
| 4 | Papa Parse client preview | CSV feedback before submit | proposed | $0 |
| 5 | Per-row error CSV download | CSV correction loop | proposed | $0 |
| 6 | Windowed timeline render | supplier timeline perf | proposed | $0 |
| 7 | Optimistic + rollback doc-upload | doc-upload UX | proposed | $0 |
| 8 | `mermaid.js` inline workflow viz | ONBD-03 config page | proposed | $0 |
| 9 | Content-aware skeletons | p95 perceived latency | proposed | $0 |
| 10 | Tenant-scoped empty states | scale-aware UX | proposed | $0 |
| 11 | Route-group error boundaries | isolated failure UX | proposed | $0 |
| 12 | `axe-core` + Playwright a11y | WCAG AA regression | proposed | $0 |
| 13 | `i18n-check` CLI | PT-BR `Trans` coverage | proposed | $0 |
| 14 | Grain or Loom | Phase 9 reviewer-session capture | proposed | `$12–15/mo` |

## Tools explicitly rejected for MVP v2.0

| Tool | Category | Reason |
|------|----------|--------|
| React Flow (builder use) | Workflow viz | MVP-v0 ONBD-03 not drag-and-drop |
| Useberry / Maze | Prototype testing | scope reuses Linkana patterns |
| gstack `/design-consultation` | Net-new design system | canonical stack covers v2.0 |
| AG Grid | Table | commercial + MUI-ish — duplicates TanStack |
| Material React Table | Table | MUI tie-in we don't want |

## Cross-references

- Root `AGENTS.md > Diagrams & State Machines` — Mermaid is the house diagram format (this document uses it for the concern map).
- `CLAUDE.md > Browser Tooling Canon` — `/design-review`, `/plan-design-review`, `/qa-design-review` are the canonical design QA flows.
- `ARCHITECTURE.md > §f` — proposed UI SLO targets that these tools validate.

---

*Design tooling selection authored 2026-04-20. Nothing installed. User acceptance required before any install PR.*
