# Feature Packages

## Packages

- `accounts/` — Personal account management
- `admin/` — Super admin functionality
- `auth/` — Authentication features
- `notifications/` — Notification system
- `team-accounts/` — Team account management

## Non-Negotiables

1. ALWAYS use `createAccountsApi(client)` / `createTeamAccountsApi(client)` factories — NEVER query tables directly if methods exist
2. NEVER import `useUserWorkspace` outside `app/home/(user)` routes
3. NEVER import `useTeamAccountWorkspace` outside `app/home/[account]` routes
4. NEVER call admin operations without `isSuperAdmin()` check first
5. ALWAYS wrap admin pages with `AdminGuard`
6. ALWAYS use `getLogger()` from `@kit/shared/logger` for structured logging — NEVER `console.log` in production code
7. NEVER bypass permission checks when permissions exist — use `api.hasPermission({ accountId, userId, permission })`

## Key Imports

| API               | Import                                                |
| ----------------- | ----------------------------------------------------- |
| Personal accounts | `createAccountsApi` from `@kit/accounts/api`          |
| Team accounts     | `createTeamAccountsApi` from `@kit/team-accounts/api` |
| Admin check       | `isSuperAdmin` from `@kit/admin`                      |
| Admin guard       | `AdminGuard` from `@kit/admin/components/admin-guard` |
| Logger            | `getLogger` from `@kit/shared/logger`                 |

## Exemplars

- Server actions: `packages/features/accounts/src/server/personal-accounts-server-actions.ts`
- Workspace loading: `apps/web/app/[locale]/home/(user)/_lib/server/load-user-workspace.ts`
- Team policies: `packages/features/team-accounts/src/server/policies/policies.ts`

---

## Wonow additions

Primary module: Platform (auth, onboarding, billing, teams).

- **Teams-only product posture** mandatory in current build: `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true`. Personal accounts exist as the Makerkit primitive but are not an exposed surface.
- **Billing** via Stripe deferred to V1.5 per `.planning/PROJECT.md > Key Decisions`. PLAT-05 remains planned but unimplemented in current build.
- **Admin** features use the allowlist from `apps/web/app/[locale]/admin/AGENTS.md`.

## Anti-patterns

- Using `useUserWorkspace` outside `app/home/(user)` routes (Non-Negotiable #2)
- Using `useTeamAccountWorkspace` outside `app/home/[account]` routes (Non-Negotiable #3)
- Direct table queries when the factory API exists (Non-Negotiable #1)
- `console.log` in production code (Non-Negotiable #6 — use `getLogger()`; PII masking per `docs/engineering/logging-observability.md`)

## Testing

- Factory-level integration tests against Supabase local
- See `docs/engineering/test-architecture.md`

## Conflict resolution

Root `AGENTS.md` → this file wins for `packages/features/`.
