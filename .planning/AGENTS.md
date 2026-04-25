# .planning/AGENTS.md — Wonow Canonical Planning Rules

Instruction layer for files inside `.planning/`.

This directory contains the canonical product, scope, and architecture record for Wonow. The job here is to preserve canonical clarity, not to improvise.

**Principle:** canonical first, literal first, link instead of duplicate.

---

## What Lives Here

| File | Purpose |
|------|---------|
| `PROJECT.md` | Product identity, layers, current build, key decisions, evolution |
| `REQUIREMENTS.md` | Official module map, requirement IDs, scope boundaries |
| `config.json` | Operational profile for planning workflow |
| `research/*.md` | Canonical research synthesis that supports planning decisions |

---

## Canonicality Rules

1. `PROJECT.md` and `REQUIREMENTS.md` are the primary sources of truth.
2. `research/*.md` supports and sharpens those decisions, but must not drift away from them.
3. `docs/`, `Wonow.md`, transcripts, media, and other derived material are supporting evidence only.
4. If derived material and canonical planning disagree, fix the derived material or log the mismatch explicitly; do not silently absorb it into canon.

---

## Literal Reference Rules

When citing or aligning with planning content:

1. confirm headings and IDs literally
2. use requirement IDs exactly as written
3. use benchmark IDs only from `BENCHMARK_PARITY.md`
4. treat `BENCHMARK_COMPARISON.md` as interpretive guidance, not canonical override
5. if shorthand does not match canon, mark `DIVERGENCIA-REFERENCIA`

---

## Scope Rules

- Current build (NOW tag, Milestone v2.0) is the Supplier-First Wedge MVP (rescoped 2026-04-20, Key Decision C3):
  - Suppliers & Risk product (MODULE 1, 2, 3)
  - Contract Lifecycle Management slim slice (MODULE 7-slim)
  - Platform foundations (PLAT-01..08)
- Intake-to-Procure (MODULE 5 — all reqs including INTK-01/02/03/04/06 reverted NOW→LATER on 2026-04-20), Procure-to-Pay (MODULE 8 — all reqs including AP-01/02 reverted NOW→LATER on 2026-04-20), Source-to-Pay (MODULE 6), full Contract Lifecycle Management (MODULE 7-full), Spend Insights (MODULE 4), AI Agents (MODULE 10), and Integrations Ecosystem (MODULE 9) remain visible in the catalog with LATER tag and must not redefine the NOW scope on their own. INTK-01/02/03/04/06 and AP-01/02 are first-return candidates on 2nd/3rd customer pull. Priority shifts driven by first-party customer evidence may use the lightweight rescope path (`docs/engineering/gsd-lightweight-rescope.md` — single commit, cited evidence artifact, CPTO sign-off). All other shifts (stack, architecture, Platform reqs, positioning thesis, pricing model) require an explicit decision logged in `PROJECT.md > Key Decisions` via the full GSD cycle, not ad-hoc in prose.
- Priority tags (NOW / NEXT / LATER / OUT-OF-SCOPE) move with validated customer pull; catalog structure is stable.
- Stack decisions recorded in canon remain fixed until explicitly changed in `Key Decisions`.

---

## Writing Rules

Optimize these files for agent readability and stable long-term maintenance:

- Write prose in English unless preserving raw source evidence.
- Keep headings stable once they become reference targets.
- Prefer tables, explicit lists, and literal IDs over fuzzy summaries.
- Link to evidence instead of re-pasting large chunks.
- Keep planning language distinct from implementation language when needed.
  Example: if planning says `organization` and the app foundation says `account`, state the mapping explicitly instead of silently replacing one with the other.

---

## Evidence Handling

- Preserve raw Portuguese evidence only when it is actually source material or a quote.
- Translate framing, synthesis, and interpretation into English.
- When evidence is ambiguous, use conservative wording.
- Do not upgrade weak evidence into strong claims.

---

## System Design Structure

For substantial planning additions such as ADRs, RFCs, or architecture addenda, follow this structure:

1. Requirements & Constraints
2. High-Level Design
3. API Design
4. Data Model & Schema
5. Detailed Design
6. Back-of-Envelope Estimation
7. Observability
8. Trade-offs & Alternatives
9. Scaling & Bottlenecks

Preferred diagrams:

- high-level architecture
- state machines
- data flows

ASCII is preferred for version control.

---

## Hard Rules

1. Do not invent new canon casually.
2. Do not silently rewrite planning terminology to match framework terminology.
3. Do not downgrade explicit decisions into suggestions.
4. Do not claim parity, evidence, or scope without a literal source.
5. Do not let benchmark ambition or future layers distort the current build.
