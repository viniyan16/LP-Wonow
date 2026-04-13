# MCP Server Instructions

This package owns Makerkit MCP tool/resource registration and adapters.

## Non-negotiables

1. Use service pattern: keep business/domain logic in `*.service.ts`, not MCP handlers.
2. `index.ts` in each tool folder is adapter only: parse input, call service, map output/errors.
3. Inject deps via `create*Deps` + `create*Service`; avoid hidden globals/singletons.
4. Keep schemas in `schema.ts`; validate all tool input with zod before service call.
5. Export public registration + service factory/types from each tool `index.ts`.
6. Add/maintain unit tests for service behavior and tool adapter behavior.
7. Register new tools/resources in `src/index.ts`.
8. Keep tool responses structured + stable; avoid breaking output shapes.

Service pattern is required to decouple logic from MCP server transport and keep logic testable/reusable.

---

## Wonow additions

Primary module: MOD 10 (AI Agents) — **later scope**, not in current build.

- **Not implemented in current build.** Leave the package scaffolding in place per Makerkit baseline; do not start net-new tools here until MOD 10 is pulled into a milestone.
- **Future**: expose Wonow read/write surfaces (supplier summary, compliance scan status, HITL queue stats) to external agents via MCP.
- **Auth model**: when implemented, MCP tools must enforce the same tenant/RLS discipline as `authActionClient` — see `docs/engineering/rls-security-patterns.md`.

## Anti-patterns

- Shipping MCP tools that bypass RLS (service-role without explicit validation)
- Tool responses that expose PII without masking
- Business logic in the tool adapter (Non-Negotiable #1-2)

## Testing

- Unit tests on the service layer
- Adapter tests assert parse → service → map
- See `docs/engineering/test-architecture.md`

## Conflict resolution

Root `AGENTS.md` → this file wins for `packages/mcp-server/`. Current-build priority: none — this is later scope.
