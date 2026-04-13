---
owner: head-eng
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/REQUIREMENTS.md#PLAT-01
---

# RLS & Security Patterns

## Purpose

RLS baseline for Wonow on top of Makerkit. The full RLS pattern (helper functions, pgTap tests, policy structure) is documented by Makerkit — this file only records the Wonow delta: tenant-mapping rule, `audit_log` INSERT-only contract, `retention_class` lifecycle, and service-role allowlist.

## When to read

Before every migration, every RLS policy, every sensitive mutation, and whenever `account_id` crosses a module boundary.

## Canonical anchors

- Makerkit: `docs/security/row-level-security.mdoc` — `public.has_role_on_account`, `public.has_permission`, `public.is_account_owner`
- Makerkit: `docs/security/data-validation.mdoc` — Zod + `authActionClient` + `enhanceRouteHandler`
- Makerkit: `docs/development/permissions-and-roles.mdoc` — RBAC tables
- Wonow: PLAT-01 (multi-tenant RLS), PLAT-02 (RBAC), PLAT-06 (LGPD retention), COMP-AUD-01 (audit log)

## Tenant mapping (critical)

Wonow planning says `organization_id` or `workspace`. Makerkit models shared B2B tenancy as a **team account**. Every Wonow table uses `account_id uuid not null references public.accounts(id)`. Planning docs referencing `organization_id` map 1:1 to `account_id` in implementation. **Do not rename framework primitives to match planning vocabulary.**

## RLS baseline (Wonow addition on top of Makerkit)

- Every table carries `account_id uuid not null references public.accounts(id)`
- RLS enabled on every table without exception
- Select policy uses `public.has_role_on_account(account_id)`
- Mutation policies use `public.has_permission(auth.uid(), account_id, '<permission>')`
- Every new RLS policy ships with a pgTap test in `apps/web/supabase/tests/database/` (Makerkit pattern)

## Mutations via `authActionClient` only

Never use a service-role client from app code. All mutations go through `@kit/next/safe-action`'s `authActionClient` with Zod validation. See Makerkit `docs/security/data-validation.mdoc`.

## Service role allowed only in

1. Cron jobs under `apps/web/app/api/cron/*`
2. Migrations in `apps/web/supabase/migrations/*`
3. Backfill scripts explicitly registered in `packages/supabase/service-role-usage.md`

Any other use is a security issue.

## Secrets

- Supabase Vault for all third-party API keys, webhook secrets, signing keys
- No production secret ever in `.env`
- `.env*.local` gitignored (Makerkit default)

## Audit log

`public.audit_log` captures every sensitive mutation. Contract:

- **INSERT-only**: no UPDATE policy, no DELETE policy (except `lgpd-retention-cleanup` cron using service role)
- **7-year retention** (COMP-AUD-01)
- Every row tagged with `retention_class = 'audit'` and `tenant_id = account_id`
- Columns include `actor_user_id`, `tenant_id`, `action`, `resource_type`, `resource_id`, `before_hash`, `after_hash`, `created_at`

## PII retention (PLAT-06)

| Class | Retention | Examples |
|-------|-----------|----------|
| `raw_provider_payload` | 30 days | BigDataCorp responses, scraper output |
| `finding` / `decision` | 7 years | Rule evaluation outputs, HITL decisions |
| `document` | 7 years post-archive | Supplier documents (PDF) |
| `audit` | 7 years | `public.audit_log` rows |

Every persisted row carries `retention_class`. Cron `lgpd-retention-cleanup` enforces deletion respecting the class. Never bypass.

## pgTap tests for RLS

Mandatory for every new RLS policy. Pattern from Makerkit `docs/security/row-level-security.mdoc`:

- Authenticate as synthetic user A and user B with different `account_id`
- Assert A can read/write only its rows; B cannot see A's rows
- Assert unauthenticated access is denied

## Anti-patterns

- Disabling RLS "temporarily for debugging"
- Service-role client inside a Server Action or Server Component
- `audit_log` mutation via UPDATE
- Silent deletion of PII past retention without `retention_class` check
- New table missing `account_id` + RLS policy
- Planning term `organization_id` committed verbatim as column name in a new table

## References

- Makerkit security docs (Canonical anchors)
- `docs/engineering/logging-observability.md` — audit log transport
- `docs/engineering/background-jobs-patterns.md` — retention cron
- `.planning/REQUIREMENTS.md` PLAT-01, PLAT-02, PLAT-06, COMP-AUD-01
