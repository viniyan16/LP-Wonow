---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: quarterly
linked_planning: .planning/PROJECT.md
---

# Branch Strategy

## Purpose

Trunk-based development with short-lived feature branches. Keeps `main` always shippable and enables Vercel preview deployments per PR.

## When to read

Before creating a new branch, during branch name validation failures, when planning a large change.

## Canonical anchors

- Trunk-based development: https://trunkbaseddevelopment.com/
- Linear ticket prefix: team code `WON`
- Squash-merge strategy enforced in GitHub repo settings

## Model

- `main` is the only long-lived branch
- Feature branches < 3 days old at merge time
- PR flow: draft during dev → ready when tests + typecheck + lint pass + QA smoke done → merge after review → squash to `main`
- Force-push to `main` forbidden (GitHub branch protection)
- Amend on pushed commits forbidden (creates divergence)

## Naming

Pattern: `^(feat|fix|refactor|chore|docs|test|perf)/won-\d+-[a-z0-9-]+$`

Examples:
- `feat/won-123-compliance-rules-engine`
- `fix/won-456-cnpj-lookup-timeout`
- `refactor/won-789-provider-interface`
- `chore/won-012-commitlint-setup`
- `docs/won-042-bigdatacorp-error-registry`

Enforced by `.husky/pre-push` (blocks push on invalid name).

## Exceptions

- `main` (default branch)
- Makerkit upstream sync branches (if ever used): prefix `sync/makerkit-v<version>`

## Anti-patterns

- Long-lived feature branches (>3 days) — rebase or split instead
- Branch names without Linear reference
- Reusing the same branch across unrelated changes
- Force-pushing to `main`
- Merging directly without PR
- Branches matching `develop`, `staging`, `release/*` (not used in trunk-based)

## References

- `.husky/pre-push` — branch name regex enforcement
- `docs/engineering/commit-conventions.md` — commit format inside branches
- `.github/pull_request_template.md` — PR checklist
