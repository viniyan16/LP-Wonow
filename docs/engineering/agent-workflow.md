---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/config.json
---

# Agent Workflow Enforcement

## Purpose

Discipline for multi-step implementation work in this repository. Extracted from the root `AGENTS.md` so it can evolve independently and be cited by PRs.

## When to read

Any multi-step coding task, any migration or refactor, any "I'll fix it quickly" that turns out to touch more than one file.

## Canonical anchors

- `.planning/config.json` (model_profile, workflow flags)
- `superpowers:*` skills (brainstorming, writing-plans, executing-plans, subagent-driven-development, test-driven-development, systematic-debugging, verification-before-completion, finishing-a-development-branch)

## Scope lock

Before editing, restate the scope. If the task grows materially mid-implementation, stop and return to planning or review. Do not silently expand scope — it degrades both the commit and the PR review signal.

## Test-failure classification

Before touching tests, fixtures, or snapshots to make them pass, classify the failure as one of:

1. **Expected behavior change** — intended, document in commit body
2. **Regression** — revert or fix the implementation, not the test
3. **Stale test** — test was already wrong; fix and justify
4. **Unrelated baseline issue** — do not bundle into this PR; file separately

Any test diff without this classification in the commit body is an unfinished task.

## Residual search

For migrations and refactors, run `rg` for the old pattern after the change. Unexpected coexistence of old and new is the signal that the task is not complete. Record the residual-search command and its output in the PR description.

## File decomposition preference

Prefer creating a new focused file over extending a large existing file. Adding a new responsibility to a 500-line file is a default anti-pattern — justify explicitly when local structure requires it (e.g., tight coupling, shared private state).

## Phase closure format

At the end of each meaningful phase, report:

- **Done** — what was accomplished
- **Not done** — what was planned but deferred (and why)
- **Blocked** — what cannot progress without external input
- **Evidence** — commands and their output proving success

Commit, PR description, and hand-off messages follow the same structure.

## Skill / workflow mapping

| Situation | Required discipline |
|-----------|---------------------|
| New feature / new behavior | `superpowers:brainstorming` before implementation |
| Multi-step coding task | `superpowers:writing-plans` before editing |
| Implementation | `superpowers:test-driven-development` unless doc/config |
| Bug or failing test | `superpowers:systematic-debugging` before fixing |
| Claiming completion | `superpowers:verification-before-completion` |
| Finishing a development branch | `superpowers:finishing-a-development-branch` |

## Debug skill activation

Before starting a new bug investigation, grep `docs/solutions/` for prior occurrences. Both `/investigate` and `/gsd-debug` skills must follow this rule (see `docs/solutions/README.md`).

## Anti-patterns

- Silent scope expansion
- Rewriting tests before classifying the failure
- Claiming a migration complete without a residual-search record
- "Will refactor later" comments committed without a ticket
- Merging without a Phase closure report on a multi-day branch

## References

- Root `AGENTS.md` — hard rules 11, 12, 13, 14
- Root `CLAUDE.md` — Execution Gates, Workflow Discipline
- `docs/engineering/commit-conventions.md` — commit body obligations
- `.planning/config.json`
