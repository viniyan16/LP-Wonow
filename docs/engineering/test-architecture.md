---
owner: head-eng
status: active
last_reviewed: 2026-04-13
review_cadence: milestone
linked_planning: .planning/PROJECT.md#key-decisions
---

# Test Architecture

## Purpose

Test pyramid and tooling for Wonow. Makerkit documents the Playwright E2E setup and pgTap RLS tests — this doc adds Vitest + MSW conventions, query priority, coverage targets, and Wonow-specific test-data strategy.

## When to read

Before writing tests, adding test fixtures, or changing test infrastructure.

## Canonical anchors

- Makerkit: `docs/development/application-tests.mdoc` (Playwright, Page Object Model, `data-test`, retry patterns)
- Makerkit: `docs/development/database-tests.mdoc` (pgTap helpers, authentication simulation)
- Makerkit: `docs/security/row-level-security.mdoc` (RLS pgTap patterns)
- Wonow: PLAT decisions — Vitest + Playwright + MSW + Supabase local stack

## Stack

| Layer | Tool |
|-------|------|
| Unit / integration (TS) | Vitest |
| E2E (browser) | Playwright (Makerkit baseline) |
| External API mocking | MSW |
| DB RLS verification | pgTap (Makerkit baseline) |
| Test DB | Supabase local |

## Pyramid target

70% unit / 20% integration / 10% E2E.

## Query priority (Testing Library)

Per Kent C. Dodds order of preference:

1. `getByRole(role, { name })`
2. `getByLabelText`
3. `getByPlaceholderText`
4. `getByText`
5. `getByDisplayValue`
6. `getByAltText`
7. `getByTitle`
8. `getByTestId` (last resort)

## BDD naming

- `describe("when <context>")`
- `it("should <observable behavior>")`

## Side-by-side anti-patterns

| WRONG | RIGHT |
|-------|-------|
| `expect(result.current.isLoading).toBe(true)` | `expect(screen.getByRole("progressbar")).toBeInTheDocument()` |
| `fireEvent.click(btn)` | `await userEvent.click(btn)` |
| `expect(createClient).toBeDefined()` | Assert on the resolved query result |
| Snapshot-driven development | Explicit role/text assertions |

## Setup factories > shared `beforeEach`

Prefer factory functions (`makeSupplier({ overrides })`) over module-level shared state. Shared `beforeEach` fixtures create hidden coupling across tests.

## MSW

Mock at the fetch boundary. Never mock your own service; test it. Fixtures live in `packages/providers/__fixtures__/<provider>/<scenario>.json`, versioned per upstream schema.

## Supabase local

Deterministic seed in `apps/web/supabase/seed/test-fixtures.sql`. RLS verified via pgTap in `apps/web/supabase/tests/database/` (Makerkit pattern).

## Coverage targets

- Compliance + supplier bounded contexts: ≥ 80%
- UI / components: ≥ 60%
- Not measured for pure glue code

## Anti-patterns

- Testing implementation details (`toHaveBeenCalledWith(internalFn, ...)`)
- Mocking own services
- Shared mutable fixtures across tests
- Snapshot-only tests as "coverage"
- Skipping pgTap for new RLS policies

## References

- Makerkit test docs (Canonical anchors)
- `docs/engineering/data-provider-patterns.md` — MSW fixture strategy
- `docs/engineering/rls-security-patterns.md` — pgTap obligations
