---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: quarterly
linked_planning: .planning/PROJECT.md
---

# Commit Conventions

## Purpose

Canonical commit format for Wonow. Every commit is traceable to a Linear ticket and conforms to Conventional Commits v1.0.0 inside a Linear prefix. Enforced locally by `commitlint` + `husky` `commit-msg` hook, and in CI by `.github/workflows/commitlint.yml`.

## When to read

Before any commit, during commitlint failures, and when onboarding contributors.

## Canonical anchors

- Format spec: https://www.conventionalcommits.org/en/v1.0.0/
- Scope map: bounded contexts in `.planning/REQUIREMENTS.md`
- Linear prefix: team code `WON`

## Canonical format

`[WON-XYZ] - type(scope): description`

Where:
- `WON-XYZ` = Linear ticket (required; uppercase; hyphen; digits)
- `type` = one of: feat, fix, docs, style, refactor, perf, test, chore, build, ci, revert
- `scope` = one of: compliance, supplier, onboarding, contract, platform, providers, ui, db, infra, auth, i18n, deps
- `description` = imperative mood, lowercase, no trailing period, ≤ 80 chars

## Body convention

- PT-BR allowed for *why* (rationale, business context)
- EN for all technical literals (identifiers, commands, paths)
- Body mandatory for `feat` and `refactor` types
- Body optional for all other types
- Wrap at 100 chars

## Footer

- `Linear: WON-XYZ` (mandatory, repeats ticket for tooling)
- `Co-Authored-By: Name <email>` (when applicable)
- `BREAKING CHANGE: <description>` (when major behavior changes)

## Five valid examples

### 1. Feature with scope

    [WON-123] - feat(compliance): add QSA cross-reference detection

    Detect CNPJs sharing QSA members with existing suppliers.
    Closes Schulz pain point (vendor creates new CNPJ to hide
    dirty history of related entity).

    Linear: WON-123

### 2. Docs

    [WON-042] - docs(providers): document BigDataCorp error registry

    Linear: WON-042

### 3. Fix

    [WON-456] - fix(providers): classify BigDataCorp 402 as PaymentRequiredError

    Linear: WON-456

### 4. Chore with deps scope

    [WON-007] - chore(deps): bump drizzle-orm to 0.30.x

    Linear: WON-007

### 5. Refactor with breaking change

    [WON-999] - refactor(supplier): split supplier service into read/write modules

    Separate query functions from mutations to align with Server
    Component read / authActionClient mutation pattern.

    BREAKING CHANGE: supplier.service.ts deleted; imports move to
    supplier-reader.service.ts and supplier-writer.service.ts.

    Linear: WON-999

## Five invalid examples

| Example | Why invalid |
|---------|-------------|
| `feat: add thing` | Missing Linear prefix |
| `[won-123] - feat: add thing` | Lowercase Linear prefix |
| `[WON-123] feat: add thing` | Missing ` - ` separator |
| `[WON-123] - feat(invalid-scope): add thing` | Scope not in allowlist |
| `[WON-123] - feat(compliance): Added new rule.` | Non-imperative mood + trailing period |

## commitlint config

The rule lives in `commitlint.config.cjs` at repo root. Extends `@commitlint/config-conventional` with custom `linear-ticket-prefix` rule and scope allowlist.

## Husky wiring

`.husky/commit-msg` runs `pnpm exec commitlint --edit "$1"`. Blocks invalid format locally. Do not use `--no-verify` to bypass (see `AGENTS.md` hard rule #9).

## Anti-patterns

- Bypassing commitlint with `git commit --no-verify`
- Stuffing multiple unrelated changes into one commit (use separate tickets)
- PT-BR in technical literals, file paths, or commands
- Commit message only in footer (`Closes WON-XXX`) without `[WON-XXX] - ` prefix

## References

- `docs/engineering/branch-strategy.md` — branch naming mirrors commit conventions
- `.github/pull_request_template.md` — enforces Linear traceability at PR level
- `AGENTS.md` — hard rule #9 (destructive actions), #12 (residual evidence)
