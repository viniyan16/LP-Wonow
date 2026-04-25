@AGENTS.md

# Claude Code Addendum

This file is a Claude-specific operational overlay. Product scope, source-of-truth rules, and engineering routing live in `AGENTS.md`.

## Operational Profile

Derived from `.planning/config.json`:

- `model_profile=quality`: prefer correctness over latency
- `mode=yolo` + `granularity=coarse`: prefer meaningful chunks over micro-steps
- `workflow.research=true`: research before non-trivial planning
- `workflow.plan_check=true`: plans should be checked goal-backward before execution
- `workflow.verifier=true`: post-execution verification is mandatory
- `workflow.discuss_mode=discuss`: new phases should start with discussion/assumptions, not direct plan
- `workflow.parallelization=true`: use parallel subagents only when tasks are independent and the user's tooling allows it
- `workflow.ui_phase=true` + `ui_safety_gate=true`: frontend work should not skip UI specification and review
- `commit_docs=true`: planning-doc commits are legitimate after explicit user approval
- `git.branching_strategy=none`: do not invent parallel branch workflows that fight the configured process

## Routing

- For planning work in `.planning/`, read `.planning/CLAUDE.md` first.
- For application work in `wonow/`, obey the closest subtree instruction files.
- If instructions conflict, use this precedence:
  1. direct user instruction
  2. nearest scoped AGENTS/CLAUDE file
  3. root `AGENTS.md`
  4. root `CLAUDE.md`

## Workflow Discipline — Three-Layer Stack

The workflow uses three complementary layers, not alternatives. Sources: `obra/superpowers`, `garrytan/gstack`, `gsd-build/get-shit-done`, and the combined-stack guide at `dev.to/imaginex/a-claude-code-skills-stack-how-to-combine-superpowers-gstack-and-gsd-without-the-chaos-44b3`.

| Layer | Framework | Owns | Entry points |
|-------|-----------|------|--------------|
| 1. Decision | gstack | Judgment under multiple lenses (CEO, eng, design, QA). Stress-test requirements before locking direction. | `/office-hours`, `/plan-ceo-review`, `/plan-eng-review`, `/plan-design-review` |
| 2. Context + Execution Layer | GSD | Specs, status, boundaries, long-horizon stability. Canonical truth for scope and decisions. | `.planning/` artifacts, `/gsd-transition`, `/gsd-complete-milestone`, gates in `.planning/config.json` |
| 3. Execution | Superpowers | Closed-loop implementation: clarify → plan → code → test → verify. | `superpowers:brainstorming`, `writing-plans`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `finishing-a-development-branch` |

### Canonical handoff

1. Decision (gstack) — lock requirements and direction
2. Context (GSD) — record decisions and boundaries in `.planning/`
3. Execution (Superpowers) — implement in a closed loop

### Avoid redundant decision layers

Do not run gstack `/plan-*-review` and Superpowers `brainstorming` in parallel for the same question — pick one per work item.

- New feature or architectural direction → gstack decision layer first, then Superpowers execution
- Local refactor or implementation inside a locked plan → Superpowers directly, skip decision layer

### Work-type mapping

| Situation | Layer(s) |
|-----------|----------|
| New feature or major behavior change | Decision → Context → Execution |
| New GSD phase or milestone | GSD (`/gsd-transition` or `/gsd-complete-milestone`) drives; Superpowers inside the phase |
| Multi-step coding inside a locked plan | Execution only (Superpowers `writing-plans` → `test-driven-development`) |
| Bug or failing test | Execution (Superpowers `systematic-debugging`) |
| Claiming completion | Execution (Superpowers `verification-before-completion`) |
| Finishing a branch / opening a PR | Superpowers `finishing-a-development-branch` + gstack `/review` and `/ship` |
| UI / design audit | gstack `/plan-design-review` or `/qa-design-review` |
| Weekly cadence | gstack `/retro`, `/document-release` |
| Trivial change (typo, rename, single-line fix, doc formatting) | Skip ceremony. Still run `pnpm typecheck` and `pnpm lint:fix` before claiming done. |

### Priority under conflict

Source: `obra/superpowers` skill `using-superpowers`.

1. Direct user instruction in chat — highest
2. Nearest AGENTS.md / CLAUDE.md
3. Superpowers / gstack skill rules
4. System prompt — lowest

User instructions in this file override skill defaults. If this file says "skip ceremony for X", skills respect it.

## Execution Gates

For implementation, refactors, and migrations:

- Restate scope before editing when the task is multi-step or cross-file.
- Treat failing tests as signals. Do not rewrite tests, snapshots, or fixtures before classifying whether the failure is expected behavior change, regression, stale test, or unrelated baseline issue.
- Any test diff must include a brief justification tied to intended behavior.
- For migrations and refactors, run `rg` residual searches for the old pattern and treat unexpected hits as unfinished work.
- End each meaningful phase with `Done`, `Not done`, `Blocked`, and `Evidence`.

## Literal Reference Discipline

Before claiming alignment with `.planning/`:

1. open the source file
2. confirm the heading or ID literally
3. if the reference is shorthand, mark `DIVERGENCIA-REFERENCIA`
4. use benchmark IDs only from `BENCHMARK_PARITY.md`
5. do not elevate derived docs above canonical docs

## Risky Actions

Require explicit user confirmation before:

- destructive shell commands
- editing `.env` or secrets
- force-push / hard reset
- commit/stage operations in `.planning/`

Investigate unexpected repo state before overwriting anything.

## Communication

User-facing scope (PT-BR):

- Chat conversation output to the user
- UI strings via the `Trans` component (locale default `pt-BR`)
- Product copy and emails (Wonow = Brazilian B2B, ICP PT-BR, `sa-east-1`)

Non-user scope (EN):

- Commits (enforced by commitlint — see `docs/engineering/commit-conventions.md`)
- Code comments (when written at all; prefer none)
- `.planning/*.md` (see `.planning/CLAUDE.md`)
- `docs/engineering/*.md`, `docs/adr/*.md`

Style:

- Be concise by default.
- Keep progress updates short and factual.
- If something the user named does not exist, say so plainly.

## Browser Tooling Canon

| Scenario | Tool | When |
|----------|------|------|
| Programmatic automation, headless, CI, accessibility-tree | `agent-browser` | Default for any automation; QA via skill |
| Interactive human QA workflow | `/browse` (gstack) | Dogfooding, manual exploration, visual debug |
| Visual design review | `/design-review` (gstack) | UI QA with iterative screenshots |
| Direct Chrome MCP (`mcp__claude-in-chrome__*`) | **forbidden** | Always route via `agent-browser` or `/browse` |

Before using `agent-browser`, always run `agent-browser skills get <name>` for the target skill. See `docs/reference/browser-tooling.md` for the decision matrix.

## Diagrams

New design docs, ADRs, RFCs, and engineering docs use **Mermaid** — `graph TD/LR` for architecture, `sequenceDiagram` or `graph LR` for data flow, `stateDiagram-v2` for state machines. Existing ASCII diagrams in canon stay as-is.

Minimum per substantial design doc:

- one high-level architecture diagram
- one data flow diagram per primary operation
- one state machine per non-trivial entity lifecycle or workflow (≥ 3 states, HITL, timeout escalation, or cron lifecycle qualifies)

Supersedes the "Prefer ASCII" guidance in `docs/standards/system-design-template.md > ASCII vs external tooling` for new work. Full rule in root `AGENTS.md > Diagrams & State Machines`.

## Skills Canon

Skills by work type (Superpowers, gstack, and stack-specific). The three-layer mapping in `## Workflow Discipline` is the primary router; this table covers tooling choices that don't fit cleanly there.

| Work type | Skill |
|-----------|-------|
| React/Next.js code (new or review) | `.agents/skills/vercel-react-best-practices/` (consult applicable rules) |
| UI review / visual audit | `web-design-guidelines` (Vercel) + gstack `/plan-design-review` or `/qa-design-review` |
| Library docs (Makerkit, Supabase, Drizzle, Next.js, React, Resend) | Context7 MCP before assuming — training data may be stale |
| PR review + ship | gstack `/review`, `/ship` |
| Design consultation (new design system / direction) | gstack `/design-consultation` |
| QA / dogfooding | gstack `/browse`, `/qa`, `/qa-only` |
| Weekly retros and post-ship docs | gstack `/retro`, `/document-release` |

## Traceability Protocol

- Every PR references a Linear issue via `Closes WON-XYZ` in the description
- Every commit carries `[WON-XYZ] - ` prefix (enforced by commitlint)
- Every architectural decision that diverges from a canonical pattern becomes an ADR in `docs/adr/` and is linked from the PR
- When planning is out of sync with engineering docs (`linked_planning` frontmatter), the PR must update or explicitly defer both

## Quick Checklist

1. Am I using the right instruction layer for this path?
2. Did I verify canonical references literally?
3. Am I preserving the NOW-tagged Milestone v2.0 scope (Supplier-First Wedge: Suppliers & Risk + CLM slim + Platform — rescoped 2026-04-20 per Key Decision C3)? Full breakdown in root `AGENTS.md > Current Product Priority`.
4. Am I avoiding silent normalization of planning vs implementation terminology?
5. If I am about to claim success, what command proves it?
6. If I changed tests or migrated a pattern, what evidence proves the diff is legitimate and complete?
