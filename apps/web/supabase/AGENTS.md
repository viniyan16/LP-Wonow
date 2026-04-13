# Supabase Database

## Schema Organization

Schemas in `schemas/` directory with numbered prefixes for dependency ordering.

## Skills

For database implementation:
- `/postgres-expert` - Schema design, RLS, migrations, testing

## Migration Workflow

### New Entities

```bash
# Create schema file
touch schemas/20-feature.sql

# Create migration
pnpm --filter web run supabase migrations new feature_name

# Copy content, apply, generate types
pnpm --filter web supabase migrations up
pnpm supabase:web:typegen
```

### Modify Existing

```bash
# Edit schema, generate diff
pnpm --filter web run supabase:db:diff -f update_feature

# Apply and regenerate
pnpm --filter web supabase migrations up
pnpm supabase:web:typegen
```

## Security Rules

- **ALWAYS enable RLS** on new tables
- **NEVER use SECURITY DEFINER** without explicit access controls
- Use existing helper functions (see `/postgres-expert` skill)

## Table Template

```sql
create table if not exists public.feature (
  id uuid unique not null default extensions.uuid_generate_v4(),
  account_id uuid references public.accounts(id) on delete cascade not null,
  created_at timestamp with time zone default now(),
  primary key (id)
);

alter table "public"."feature" enable row level security;
revoke all on public.feature from authenticated, service_role;
grant select, insert, update, delete on table public.feature to authenticated;

-- Use helper functions for policies
create policy "feature_read" on public.feature for select
  to authenticated using (
    account_id = (select auth.uid()) or
    public.has_role_on_account(account_id)
  );
```

## Commands

```bash
pnpm supabase:web:reset     # Reset database
pnpm supabase:web:typegen   # Generate TypeScript types
pnpm --filter web supabase migrations list  # View migrations
```

---

## Wonow additions

Primary module: Platform (PLAT-01 — multi-tenant RLS).

- **Every Wonow table** ships with `account_id uuid not null references public.accounts(id)` + RLS policy from the start. See `docs/engineering/rls-security-patterns.md`.
- **`audit_log` INSERT-only** trigger where a sensitive mutation is tracked (COMP-AUD-01). No UPDATE, no DELETE policies on `public.audit_log`. Deletion only via the `lgpd-retention-cleanup` cron using service role.
- **LGPD retention** — new tables that persist PII carry `retention_class` column with values from `{raw_provider_payload, finding, decision, document, audit}` (PLAT-06). The cleanup cron honors class-specific retention.
- **pgvector** setup deferred to MOD 10 (AI-02) — not in current-build schema scope.
- **Deterministic seed** for test fixtures: `apps/web/supabase/seed/test-fixtures.sql`. RLS verified via pgTap in `apps/web/supabase/tests/database/`.

## Anti-patterns

See `docs/engineering/anti-patterns.md`. DB-specific:

- New table without `account_id` + RLS policy (hard stop)
- Using `SECURITY DEFINER` without a documented access check
- `audit_log` UPDATE policy (violates INSERT-only contract)
- Planning's `organization_id` committed as column name (use `account_id`; see `docs/engineering/rls-security-patterns.md#tenant-mapping-critical`)
- Migration that drops a column without retention-class review

## Testing

See `docs/engineering/test-architecture.md`. DB-specific:

- pgTap RLS test **mandatory** for every new policy. Authenticate as two synthetic users on different accounts; assert tenant isolation.
- Use the Makerkit pgTap helpers — `docs/development/database-tests.mdoc`.

## Conflict resolution

If this file conflicts with root `AGENTS.md`, this file wins for `apps/web/supabase/`. Root + planning hierarchy unchanged.

- Root: `AGENTS.md`
- Planning canon: `.planning/AGENTS.md`
- Engineering canon: `docs/engineering/rls-security-patterns.md`
