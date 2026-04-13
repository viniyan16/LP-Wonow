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
- `workflow.parallelization=true`: use parallel subagents only when tasks are independent and the user’s tooling allows it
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

## Workflow Discipline

Follow the Superpowers OR GSD workflow when the task truly requires it.

Minimum mapping:

| Situation | Required discipline |
|----------|---------------------|
| New feature / new behavior | `superpowers:brainstorming` before implementation |
| Multi-step coding task | `superpowers:writing-plans` before editing |
| Implementation | `superpowers:test-driven-development` unless the task is documentation/config where TDD is not meaningful |
| Bug or failing test | `superpowers:systematic-debugging` before fixing |
| Claiming completion | `superpowers:verification-before-completion` |
| Finishing a development branch | `superpowers:finishing-a-development-branch` |

Do not treat “I already know the skill” as a substitute for the workflow.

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

- Always talk to the user in PT-BR.
- Be concise by default.
- Keep progress updates short and factual.
- If something the user named does not exist, say so plainly.

## Browser Automation

Use the project-approved browser workflow. Do not call Chrome-control internals directly when a higher-level skill or approved route exists.

## Quick Checklist

1. Am I using the right instruction layer for this path?
2. Did I verify canonical references literally?
3. Am I preserving supplier-first Layer 1 priority?
4. Am I avoiding silent normalization of planning vs implementation terminology?
5. If I am about to claim success, what command proves it?
6. If I changed tests or migrated a pattern, what evidence proves the diff is legitimate and complete?
