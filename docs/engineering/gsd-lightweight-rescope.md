# GSD Lightweight Rescope Path

**Owner:** cpto
**Status:** Active. Introduced 2026-04-20 via Key Decision C4 (`.planning/PROJECT.md`). First exercise: Key Decision C3 (Milestone v2.0 Supplier-First Wedge rescope).
**Scope:** governs how priority-tag shifts (NOW ↔ NEXT ↔ LATER) are applied in Wonow's canonical planning when they are driven by first-party customer evidence.

---

## Why this exists

The canonical GSD cycle (`/gsd-discuss-phase` → `/gsd-plan-phase` → `/gsd-plan-check` → `/gsd-execute-phase` → `/gsd-verify-phase`) was designed for implementation discipline — locking a phase plan, guarding against drift, and carrying goal-backward verification at close. It fits work where the *what* is decided and the *how* is the unknown.

A pre-PMF startup has a different failure mode: the *what* itself changes every week as real customer conversations land. Running the full GSD cycle for a scope-tag flip ("that module we said is NOW — customer told us it's not; flip it to LATER") creates ceremony that outlives the decision it describes. The risk is not discipline; it is freezing scope against the signal it should respond to.

Key Decision C4 formalizes a short path for exactly that class of change — **scope-tag shifts triggered by first-party customer evidence** — without diluting GSD discipline for the work that actually needs it.

---

## What this path *is* for

Use the lightweight rescope path when **all** of these are true:

1. The change is a **priority-tag shift only**: a requirement, module, or partial (e.g. `INTK-01/02/03/04/06`) moves between `NOW` / `NEXT` / `LATER` (the `OUT` tag requires the full path — see below).
2. The change is **driven by first-party customer evidence**: a meeting, call, signed LOI, pricing conversation, rejected demo, or other concrete interaction with a real customer or prospect. Desk research, competitor moves, and team intuition **do not qualify** — those route through the full rail.
3. The evidence is **captured as a named artifact** in `.planning/research/` (meeting note, transcript summary, quote extract, pricing conversation log) that a future reader can cite literally.
4. The CPTO signs off. The sign-off is recorded inline in the `Key Decision` row itself (columns: Decision · Rationale · Outcome → all three filled in the same commit).

---

## What this path is *not* for

The lightweight path **must not** be used for any of the following. These stay on the full GSD rail or require explicit user / founder review:

| Change class | Why excluded | Required path |
|--------------|--------------|---------------|
| Stack or architecture decisions (framework, ORM, deploy target, background infra, database, auth, observability) | Changes compound on implementation; partial reversal is expensive | Full GSD decision cycle + ADR under `docs/adr/` if crossing canonical architecture patterns |
| Platform requirement (`PLAT-*`) modifications — adds, removes, or scope edits | Platform is the shared kernel all modules depend on; drift here propagates | Full GSD cycle + `/gsd-discuss-phase` before the change |
| Canonical positioning / thesis edits (ICP, RegTech-with-API positioning, pricing model shape, GTM wedge, exit-comp narrative) | These shape every other decision downstream and investor narrative | Full GSD cycle + explicit founder / user sign-off in chat, not inside a Key Decision commit |
| Retroactive rewrites that break phase traceability (renaming shipped phases, editing closed milestone archives) | Breaks audit trail and upstream references | Forbidden — create a new Key Decision that supersedes instead |
| Removing or reframing canonical language in `PROJECT.md` / `REQUIREMENTS.md` / `ROADMAP.md` that is not a priority-tag change | Silent semantic drift defeats the literal-reference discipline in `.planning/AGENTS.md` | Full GSD cycle |
| Shifts to `OUT-OF-SCOPE` | Permanent exclusion — reversal cost is higher than any NOW/NEXT/LATER shuffle | Full GSD cycle + founder sign-off |
| Anything that changes `config.json` operational profile | Affects every subsequent phase's workflow | Full GSD cycle |
| Promoting a LATER module or add-on that has never had a NOW tag before | No baseline to snap back to; requires genuine strategic commit | Full GSD cycle |

When in doubt, route through the full rail. The lightweight path is a targeted tool, not a shortcut.

---

## The path in four steps

### 1. Capture the evidence

Write the evidence artifact to `.planning/research/` with a literal filename pattern: `MEETING_<COUNTERPARTY>_<YYYY-MM-DD>.md`, `CALL_<COUNTERPARTY>_<YYYY-MM-DD>.md`, or similar. Include:

- Date + counterparty + attendees (both sides).
- Literal quotes in source language (PT-BR quotes stay in PT-BR).
- Interpretation in English (follow `.planning/AGENTS.md > Evidence Handling` rules — conservative wording, do not upgrade weak evidence).
- Section explicitly titled **"Canonical Impact — Decisions Triggered by This Evidence"** listing what will move and why.

Conservative wording rule applies — the evidence artifact is the authority the `Key Decision` row points back to, so it must not overstate.

### 2. Draft the Key Decision row

Add a single new row to `.planning/PROJECT.md > Key Decisions` following the existing table schema:

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| `**Decision C<N>** — <module/req> <old-tag> → <new-tag>. Total counts delta: NOW <X> → <Y>; LATER <A> → <B>. Milestone scope impact: <short summary>.` | Driver: <named evidence artifact path>. Key quote or signal. Who signed off (CPTO + date). Supersedes: <previous Key Decision if applicable>. | `Decided` |

Increment the decision number (`C3`, `C4`, `C5`…). Supersedes references are required when the new decision reverses or modifies a prior one — keep the prior row visible, do not delete.

### 3. Apply the three-file canonical diff

Single commit, touching exactly these three files when a priority-tag shift lands:

- `.planning/PROJECT.md` — the Key Decision row + `Current NOW scope` paragraph + `Current Milestone` block + the Evolution footer.
- `.planning/REQUIREMENTS.md` — module-section tag header + per-requirement annotation (`_(NOW → LATER on YYYY-MM-DD C<N>)_` style) + `Current NOW scope` / `Current LATER scope` blocks + Catalog Priority Summary + Coverage counts + Traceability last-updated footer.
- `.planning/ROADMAP.md` — Milestone block header + Coverage + Out-of-scope list + Phase list + Open questions list + Success Criteria gates if the rescope changes delivery surface.

Downstream files to update in the same commit (not optional — these are how AI agents and humans discover canon):

- `AGENTS.md` (root) — `Current Product Priority` table + `Before You Start` checklist line.
- `CLAUDE.md` (root) — `Quick Checklist` line 3.
- `.planning/AGENTS.md` — `Scope Rules` block.
- `.planning/CLAUDE.md` — `Literal Alignment Checklist` item 2.

If the rescope removes a module from the v2.0 delivery surface, also touch:

- `docs/gtm/<latest-gtm-doc>.md` — scope note + hero copy + section copy that names the removed module.

### 4. Commit message and PR description

Commit message follows the standard Wonow commitlint format. Use a deliberate prefix pattern so lightweight-rescope commits are grep-able:

```
[WON-<ticket>] - chore(planning): lightweight rescope C<N> — <short title>
```

Body includes:

- Evidence artifact path.
- One-sentence summary of what tag shifted and why.
- Explicit `Supersedes: C<earlier>` line when applicable.
- `Decision: C<N>` line matching the Key Decision row.

PR description quotes the evidence artifact's "Canonical Impact" section and cross-links the Key Decision row by anchor.

---

## What the lightweight path preserves (full GSD rail still engages)

The lightweight path is a **planning-layer** shortcut, not an implementation shortcut. The moment a newly-`NOW` requirement enters a phase, **full GSD discipline engages**:

- `/gsd-discuss-phase <phase>` — assumptions + advisors + goal-backward framing, as usual.
- `/gsd-plan-phase <phase>` — plan with goal-backward verification.
- `/gsd-plan-check` — the plan-check gate stays on (`config.json > workflow.plan_check`).
- `/gsd-execute-phase` — execution with atomic commits, deviation handling, checkpoints.
- `/gsd-verify-phase` — verification loop at phase close.

The lightweight path moves the *priority tag* in canon. It does not move code, schemas, phase plans, or verification gates. Those follow the unchanged GSD workflow.

---

## Governance: who can invoke this path

**Sign-off authority:** CPTO (currently Luiz Affonso). Decision row records CPTO name + date literally.

**Initiation:** any founder or agent may *draft* a rescope proposal when customer evidence lands. The CPTO sign-off is the gate between draft and committed canon. Drafts live in the evidence artifact under a "Proposed canonical impact" section until approved; once approved, they are upgraded to "Canonical impact" and the commit lands.

**User override:** explicit user (founder-tier) instruction in chat can trigger the path without a pre-written evidence artifact, as long as the artifact is written in the same commit alongside the canon changes. This is how Key Decision C3 (2026-04-20) was authored — user direction + evidence artifact + three-file diff in one commit.

---

## Audit posture

Every lightweight rescope must leave a paper trail readable by a future team member or acquirer:

1. **The evidence artifact** under `.planning/research/` — the *why*.
2. **The Key Decision row** in `PROJECT.md` — the *what* and the *who signed off*.
3. **The commit** linking both, touching exactly the documented three (or five) canonical files.
4. **The `Last updated` footers** in `PROJECT.md` + `REQUIREMENTS.md` name the decision (C<N>) so `git blame` + literal grep recovers the change in seconds.

If an auditor, investor, or future engineer cannot reconstruct *why a tag moved from X to Y* by reading these four artifacts in order, the rescope was not documented to Wonow standard. Re-open it and fix the artifact before moving on.

---

## Examples

### Example 1 — C3 (2026-04-20): first exercise of this path

- **Evidence artifact:** `.planning/research/MEETING_SCHULZ_2026-04-20.md` (Schulz meeting + internal sync same day).
- **Triggering signal:** counterparty (Schulz) expressed zero appetite for Intake-to-Procure replacement; internal team sync independently converged on supplier-first-only focus.
- **Tag shift:** MODULE 5 (INTK-01/02/03/04/06) and MODULE 8 partial (AP-01, AP-02) reverted NOW → LATER. Counts delta: NOW 60 → 53; LATER 30 → 37; MVP v0 27 → 20 reqs; milestone renamed from "Supplier-First S2P MVP" to "Supplier-First Wedge MVP".
- **Supersedes:** the 2026-04-17 promotion row for these same requirements.
- **Three-file diff:** PROJECT.md + REQUIREMENTS.md + ROADMAP.md, plus downstream AGENTS.md / CLAUDE.md / GTM doc patches.

### Example 2 (hypothetical) — C-next: INTK-01/02/03/04/06 return to NOW

- **Evidence artifact:** `.planning/research/CALL_<prospect>_<date>.md` with literal quotes signaling active Intake pain + buying intent.
- **Required:** n≥2 distinct customers with consistent signal, OR n=1 with a signed LOI.
- **Tag shift:** INTK-01/02/03/04/06 LATER → NOW. Counts delta: NOW 53 → 58; LATER 37 → 32; MVP v<N> adds an Intake phase.
- **Supersedes:** C3 (the revert row).
- **Three-file diff:** same structure as C3.

### Example 3 — what the full GSD rail still catches

Same C-next example: after the lightweight rescope commit lands, the **next** planning step is `/gsd-discuss-phase` for the new Intake phase — assumptions, advisors, plan-check gate, execution, verification. The lightweight path moved the tag; GSD ships the work.

---

## Anti-patterns

- **Retrofitting evidence to justify a tag move that was really team preference.** The evidence artifact must pre-date the Key Decision row. If the meeting happened on day D, the artifact goes in on day D or D+1; the decision row references it.
- **Silent tag drift.** No priority-tag shift without a Key Decision row, even for minor-looking ones (e.g., partial modules). Every shift is named.
- **Skipping the downstream files.** `AGENTS.md` / `CLAUDE.md` / `.planning/AGENTS.md` / `.planning/CLAUDE.md` reference the NOW scope literally. Leaving them stale creates the exact `DIVERGENCIA-REFERENCIA` state that `.planning/CLAUDE.md` was written to prevent.
- **Using the path for stack / architecture / positioning changes.** Those require the full rail — no exceptions. If the change feels "too small" for the full rail but is outside the priority-tag category, it is probably a candidate for an ADR under `docs/adr/` instead.
- **Omitting the superseding link.** Every C<N+1> row that reverses or modifies a prior C<N> must name it explicitly. Prior row stays in the table; do not delete or edit historical rows.

---

## Cross-references

- Key Decision record: `.planning/PROJECT.md > Key Decisions`.
- Evidence handling rules: `.planning/AGENTS.md > Evidence Handling` + `.planning/CLAUDE.md > Literal Alignment Checklist`.
- Operational profile: `.planning/config.json`.
- Priority axis definitions: `.planning/REQUIREMENTS.md > Priority axis` + `Catalog + Priority Summary`.
- Full GSD workflow: `.planning/AGENTS.md > GSD Governance` + root `CLAUDE.md > Workflow Discipline`.
