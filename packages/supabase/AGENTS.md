# @kit/supabase — Database & Authentication

## Non-Negotiables

1. 3 clients: `getSupabaseServerClient()` (server, RLS enforced), `useSupabase()` (client hook, RLS enforced), `getSupabaseServerAdminClient()` (bypasses RLS, use rarely and only if needed)
2. NEVER use admin client without manually validating authorization first
3. NEVER modify `database.types.ts` manually — regenerate with `pnpm supabase:web:typegen`
4. NEVER add manual auth checks when using standard client — trust RLS
5. ALWAYS add indexes on foreign keys
6. ALWAYS include `account_id` in storage paths
7. Use `Tables<'table_name'>` from `@kit/supabase/database` for type references, don't create new types

## Skills

- `/postgres-expert` — Schemas, RLS, migrations, query optimization

## SQL Helper Functions

```
public.has_role_on_account(account_id, role?)
public.has_permission(user_id, account_id, permission)
public.is_account_owner(account_id)
public.has_active_subscription(account_id)
public.is_team_member(account_id, user_id)
public.is_super_admin()
```

## Key Imports

| Function      | Import                                                                           |
| ------------- | -------------------------------------------------------------------------------- |
| Server client | `getSupabaseServerClient` from `@kit/supabase/server-client`                     |
| Client hook   | `useSupabase` from `@kit/supabase/hooks/use-supabase`                            |
| Admin client  | `getSupabaseServerAdminClient` from `@kit/supabase/server-admin-client`          |
| Require user  | `requireUser` from `@kit/supabase/require-user`                                  |
| MFA check     | `checkRequiresMultiFactorAuthentication` from `@kit/supabase/check-requires-mfa` |

## Exemplar

- `apps/web/app/[locale]/home/(user)/_lib/server/load-user-workspace.ts` — server client with RLS

---

## Wonow additions

Primary modules: all (every module crosses Supabase).

- **Service-role allowlist** is enforced by the canon. Allowed call sites: `apps/web/app/api/cron/*`, `apps/web/supabase/migrations/*`, and scripts registered in `packages/supabase/service-role-usage.md`. Elsewhere is a security bug. See `docs/engineering/rls-security-patterns.md`.
- **Drizzle** is permitted only where its query ergonomics add value and the RLS model remains explicit. Never use Drizzle with the service-role client to bypass RLS.
- **Types** regenerated via `pnpm supabase:web:typegen`. Do not hand-edit `database.types.ts`.
- **Audit log helpers** — mutations that must land in `public.audit_log` go through a thin wrapper that enforces INSERT-only + `retention_class='audit'`. No direct client INSERTs to `audit_log`.

## Anti-patterns

- Service-role client in a Server Component / Server Action (allowlist only)
- Manual auth check on a standard client (trust RLS)
- Storage path without `account_id` prefix (Non-Negotiable #6)
- Raw SQL in a Server Component
- Planning term `organization_id` used as a column or API param name

## Testing

- pgTap for RLS (every new policy; see `apps/web/supabase/AGENTS.md`)
- Integration tests against Supabase local — deterministic seed in `apps/web/supabase/seed/test-fixtures.sql`

## Conflict resolution

Root `AGENTS.md` → this file wins for `packages/supabase/`. Engineering canon: `docs/engineering/rls-security-patterns.md`.
