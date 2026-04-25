# Web Application

## Route Organization

```
app/
├── (marketing)/          # Public pages
├── (auth)/               # Authentication
├── home/                 # Authenticated routes
│   ├── (user)/           # Personal account
│   └── [account]/        # Team account (slug, not ID)
├── admin/                # Super admin
└── api/                  # API routes
```

## Component Organization

- Route-specific: `_components/`
- Route utilities: `_lib/` (client), `_lib/server/` (server)

## Skills

For specialized implementation:
- `/feature-builder` - End-to-end feature implementation
- `/service-builder` - Server side services
- `/server-action-builder` - Server actions
- `/forms-builder` - Forms with validation
- `/navigation-config` - Adding routes and menu items

## Next.js 16 Params Pattern

```typescript
// CORRECT - await params directly
async function Page({ params }: Props) {
  const { account } = await params;
}
```

## Data Fetching

- **Server Components** (default): `getSupabaseServerClient()` - RLS enforced
- **Client Components**: `useSupabase()` hook with React Query
- **Admin Client**: Bypasses RLS - requires manual auth validation

## Workspace Contexts

```typescript
// Personal: app/home/(user)
import { useUserWorkspace } from '@kit/accounts/hooks/use-user-workspace';

// Team: app/home/[account]
import { useTeamAccountWorkspace } from '@kit/team-accounts/hooks/use-team-account-workspace';
```

## Key Config Files

| Purpose | Location |
|---------|----------|
| Feature flags | `config/feature-flags.config.ts` |
| Paths | `config/paths.config.ts` |
| Personal nav | `config/personal-account-navigation.config.tsx` |
| Team nav | `config/team-account-navigation.config.tsx` |
| i18n runtime | `i18n/request.ts` |
| i18n messages | `i18n/messages/{locale}/*.json` |

## Internationalization

Always use `Trans` component:

```tsx
import { Trans } from '@kit/ui/trans';
<Trans i18nKey="namespace:key" values={{ name }} />
```

## Security

- Authentication enforced by middleware
- Authorization handled by RLS
- Never pass sensitive data to Client Components
- Never expose server env vars to client

---

## Wonow additions

Primary modules (Milestone v2.0 NOW scope): all UI-facing — MOD 1, 2, 3, 7-slim, MOD 5 partial (INTK-01/02/03/04/06), MOD 8 partial (AP-01/02), + Platform.

- **Route groups per bounded context (planned, not yet implemented)**: `/compliance`, `/suppliers`, `/onboarding`, `/contracts`, `/intake`, `/ap` will live under `app/home/[account]/`, each owning its `_components/` and `_lib/`. As of 2026-04-20 the `[account]/` shell only ships `billing/`, `members/`, `settings/` and a dashboard placeholder (`_components/dashboard-demo.tsx`); the bounded-context routes are scheduled for Milestone v2.0 implementation and tracked in `.planning/ROADMAP.md > Milestone v2.0`.
- **PT-BR i18n mandatory**: messages live in `apps/web/i18n/messages/pt-BR/` (and `apps/web/i18n/messages/en/` as EN fallback), loaded by `apps/web/i18n/request.ts` via `next-intl`. EN fallback is used for the developer default; customer-facing locale is PT-BR.
- **`Trans` enforcement**: every user-facing string. No hard-coded JSX strings. See `docs/engineering/ui-patterns.md`.
- **Feature flag hybrid**: runtime reads check `feature_flags_cache` (Supabase) first, PostHog live as fallback. Critical flags have safe code defaults. See ADR 0004 and `docs/engineering/architecture-patterns.md#feature-flag-hybrid`. **Note:** `feature_flags_cache` table is not yet materialized in the Supabase schema; landing this table is part of the Platform delta work scheduled for Milestone v2.0.
- **Teams-only posture**: `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true` must be set per environment to collapse the personal-account surface. `apps/web/config/feature-flags.config.ts` defaults `enableTeamsOnly` to `false` when the env var is missing, so a misconfigured deployment exposes the personal-account surface even though Wonow is teams-only by product posture. Treat unset env as a configuration bug.
- **6 named patterns apply here first**: Server Component Read, authActionClient Mutation, RLS-first Data Access, DataProvider Interface, HITL State Machine, Feature Flag Hybrid. See `docs/engineering/architecture-patterns.md`.

## Anti-patterns

See `docs/engineering/anti-patterns.md` + `.agents/skills/vercel-react-best-practices/`. Common offenders in this app:

- Hard-coded user-facing string (use `Trans`)
- Service-role client inside a Server Component (route via `authActionClient` or cron)
- Async `"use client"` component
- Barrel import from `@kit/*` in a Client Component that leaks server-only code

## Testing

See `docs/engineering/test-architecture.md`. App-level specifics:

- Prefer Server Component render tests + `authActionClient` integration tests over snapshot tests
- Query priority: `getByRole` → `getByLabelText` → `getByText` → `getByTestId`
- E2E lives in `apps/e2e` (Playwright), not in this app

## Conflict resolution

If this file conflicts with the root `AGENTS.md`, this file wins for anything under `apps/web/`. If it conflicts with a nearer subtree file (e.g., `apps/web/app/[locale]/admin/AGENTS.md`), the nearer file wins.

- Root: `AGENTS.md`
- Planning canon: `.planning/AGENTS.md`
- Engineering standards: `docs/engineering/`
