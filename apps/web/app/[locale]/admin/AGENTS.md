# Super Admin

## Critical Security Rules

- **ALWAYS** use `AdminGuard` to protect pages
- **ALWAYS** validate admin status before operations
- **NEVER** bypass authentication or authorization
- **ALWAYS** audit admin operations with logging
- **ALWAYS** use `adminAction` to wrap admin actions @packages/features/admin/src/lib/server/utils/admin-action.ts

## Page Structure

```typescript
import { AdminGuard } from '@kit/admin/components/admin-guard';
import { PageBody, PageHeader } from '@kit/ui/page';

async function AdminPage() {
  return (
    <>
      <PageHeader title="Admin" />
      <PageBody>{/* Content */}</PageBody>
    </>
  );
}

export default AdminGuard(AdminPage);
```

## Admin Client Usage

```typescript
import { isSuperAdmin } from '@kit/admin';
import { getSupabaseServerAdminClient } from '@kit/supabase/server-admin-client';

async function adminOperation() {
  // CRITICAL: Validate first - admin client bypasses RLS
  if (!(await isSuperAdmin(currentUser))) {
    throw new Error('Unauthorized');
  }

  const adminClient = getSupabaseServerAdminClient();
  // Safe to proceed
}
```

## Audit Logging

```typescript
const logger = await getLogger();
logger.info({
  name: 'admin-audit',
  action: 'delete-user',
  adminId: currentUser.id,
  targetId: userId,
}, 'Admin action performed');
```

---

## Wonow additions

Primary module: Platform (super-admin operations support).

- **RBAC role `admin`**: super-admin is a role, not a magic email. See `docs/engineering/rls-security-patterns.md`.
- **Tenant switcher** for support operations must write an `audit_log` row identifying both the admin and the target tenant. No silent impersonation.
- **Admin client bypasses RLS**: manual validation is the **only** safety net. Every privileged action checks `isSuperAdmin` before the admin client is instantiated.
- **LGPD**: super-admin actions on PII (document preview, provider payload replay) must write to `audit_log` with `retention_class='audit'`. Reading raw provider payloads past 30-day retention is forbidden (PLAT-06).

## Anti-patterns

- Admin page without `AdminGuard` wrapper
- Admin client obtained before `isSuperAdmin` validation
- Admin action without `audit_log` row
- Admin reading pessoa física name or full CNPJ in a log statement (use masking — `docs/engineering/logging-observability.md`)

## Testing

- Admin routes need E2E tests covering both denied (non-admin) and allowed (admin) paths
- pgTap tests for any admin-only RLS policy
- See `docs/engineering/test-architecture.md`

## Conflict resolution

Root `AGENTS.md` + `apps/web/AGENTS.md` → this file wins for `apps/web/app/[locale]/admin/`.
