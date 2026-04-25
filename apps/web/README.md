# apps/web

The main Wonow Next.js 16 application. Serves the public marketing surface, authenticated product (Suppliers & Risk, CLM slim, Platform), and super-admin routes. Engineering rules, route organization, config files, and Wonow-specific patterns live in [`AGENTS.md`](./AGENTS.md) — read it before editing code here.

Root onboarding and cross-package context are in the repository [`README.md`](../../README.md) and [`AGENTS.md`](../../AGENTS.md).

## Running This App

All commands run from the repository root.

```bash
pnpm supabase:web:start   # Requires Docker; first run downloads images
pnpm dev                  # Starts Next.js (:3000) + dev tools (:3010)
```

Local URLs:

| Service | URL |
|---------|-----|
| Web app | [localhost:3000](http://localhost:3000) |
| Dev Tools | [localhost:3010](http://localhost:3010) |
| Supabase Studio | [localhost:54323](http://localhost:54323) |
| Mailpit | [localhost:54324](http://localhost:54324) |

Seeded credentials and Super Admin MFA setup: [`docs/installation/running-project.mdoc`](../../docs/installation/running-project.mdoc).

## Route Organization

Summary — full map in [`AGENTS.md > Route Organization`](./AGENTS.md).

```
app/
├── (marketing)/          # Public pages
├── (auth)/               # Authentication
├── home/
│   ├── (user)/           # Personal account
│   └── [account]/        # Team account (slug, not ID)
├── admin/                # Super admin
└── api/                  # API routes
```

Wonow bounded contexts live under `app/home/[account]/` as `/compliance`, `/suppliers`, `/onboarding`, `/contracts`. Each owns its `_components/` and `_lib/`.

## Key Config Files

| Purpose | Location |
|---------|----------|
| Feature flags | [`config/feature-flags.config.ts`](./config/feature-flags.config.ts) |
| Paths | [`config/paths.config.ts`](./config/paths.config.ts) |
| Personal nav | [`config/personal-account-navigation.config.tsx`](./config/personal-account-navigation.config.tsx) |
| Team nav | [`config/team-account-navigation.config.tsx`](./config/team-account-navigation.config.tsx) |
| i18n runtime | [`i18n/request.ts`](./i18n/request.ts) |
| i18n messages | [`i18n/messages/`](./i18n/messages/) |

## Implementation Rules

Read the full list in [`AGENTS.md`](./AGENTS.md). Non-negotiables:

- **`Trans` for every user-facing string** — locale default `pt-BR`, no hard-coded JSX text. See [`docs/engineering/ui-patterns.md`](../../docs/engineering/ui-patterns.md).
- **Reads via Server Components** using `getSupabaseServerClient()`; RLS enforced by session.
- **Mutations via `authActionClient`** from `@kit/next/safe-action` with Zod validation.
- **Service-role client never inside a Server Component** — route through `authActionClient` or cron jobs.
- **Next.js 16 params are async** — `const { account } = await params;`.

Architecture patterns: [`docs/engineering/architecture-patterns.md`](../../docs/engineering/architecture-patterns.md).
Anti-patterns to avoid: [`docs/engineering/anti-patterns.md`](../../docs/engineering/anti-patterns.md) and [`.agents/skills/vercel-react-best-practices/`](../../.agents/skills/vercel-react-best-practices/).

## Database

Migrations, RLS policies, and seeds live under [`supabase/`](./supabase/) — see [`supabase/AGENTS.md`](./supabase/AGENTS.md). Regenerate types after a schema change:

```bash
pnpm supabase:web:typegen
```

## Testing

- Unit / component tests: Vitest in-package.
- E2E tests: Playwright in [`apps/e2e`](../e2e/) — see [`apps/e2e/AGENTS.md`](../e2e/AGENTS.md).
- Query priority: `getByRole` → `getByLabelText` → `getByText` → `getByTestId`.

Full test architecture: [`docs/engineering/test-architecture.md`](../../docs/engineering/test-architecture.md).

## Where to Read Next

1. [`AGENTS.md`](./AGENTS.md) — app-level rules, skills, anti-patterns, conflict resolution.
2. [`supabase/AGENTS.md`](./supabase/AGENTS.md) — migrations and RLS.
3. Root [`AGENTS.md`](../../AGENTS.md) — product scope, stack baseline, engineering catalog.
4. [`docs/engineering/`](../../docs/engineering/) — canonical patterns and standards.
