---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/PROJECT.md
---

# Browser Tooling

## Purpose

Decision matrix and usage reference for browser automation in Wonow. Direct Chrome MCP (`mcp__claude-in-chrome__*`) is forbidden — always route via `agent-browser` or the gstack `/browse` skill.

## When to read

Before writing or modifying any browser-automation code (QA, E2E helpers, dogfooding scripts, visual audits) or when deciding which tool fits a given task.

## Canonical anchors

- Root `CLAUDE.md > Browser Tooling Canon`
- gstack docs (`/browse`, `/design-review`, `/setup-browser-cookies`)
- `.agents/skills/` — skill registry

## Tool: `agent-browser`

**Use case**: programmatic automation, headless runs, CI integration, accessibility-tree interactions, long-running QA sequences.

**Invocation**: skill-based. Before any session, run:

```
agent-browser skills get <skill-name>
```

Capabilities: sessions (isolated state), auth vault (secure credential reuse), video recording (reproducible failures), network/console capture.

## Tool: `/browse` (gstack)

**Use case**: interactive human QA, dogfooding a feature in a real browser, visual debug that requires stepping through state.

**Invocation**: `/browse` slash command. Cookie import for authenticated flows via `/setup-browser-cookies`.

## Tool: `/design-review` (gstack)

**Use case**: UI QA with iterative screenshots and letter-grade rubric for visual quality, spacing, accessibility, hierarchy.

**Invocation**: `/design-review` slash command (runs against live or staging URL).

## Forbidden: direct Chrome MCP

Never call `mcp__claude-in-chrome__*` tools. They bypass the skill layer (no auth vault, no recording, no standard logging) and break the canonical workflow. If a task seems to require it, route through `agent-browser` instead — add a skill entry if the capability is missing.

## Decision table

| Scenario | Tool |
|----------|------|
| Programmatic automation, CI, headless | `agent-browser` |
| Manual exploratory QA | `/browse` (gstack) |
| Visual design audit | `/design-review` (gstack) |
| Reading network requests during test run | `agent-browser` |
| Reading console messages during test run | `agent-browser` |
| Authenticated flow (OAuth, MFA) | `/setup-browser-cookies` + `/browse` or `agent-browser` auth vault |
| E2E test suite (repeatable) | Playwright in `apps/e2e` (see `docs/engineering/test-architecture.md`) |

## Integration examples

**agent-browser (CI-style QA)** — fetch a skill then run a repeatable flow:

```
agent-browser skills get compliance-scan-qa
agent-browser run compliance-scan-qa --tenant demo-01
```

**`/browse` (interactive dogfooding)** — explore a new feature in a real session; escalate to `/design-review` if visual issues surface.

**Playwright (`apps/e2e`)** — repeatable regression suite; preferred over `agent-browser` when the scenario is owned by engineering and lives in the repo.

## References

- Root `CLAUDE.md` Browser Tooling Canon
- `docs/engineering/test-architecture.md` (Playwright baseline)
- gstack skill docs
