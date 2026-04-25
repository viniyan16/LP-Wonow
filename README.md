# Wonow

Wonow is a Brazilian B2B supplier and procurement intelligence platform for mid-market and enterprise companies (500–2000+ employees, R$200M–R$2B+ revenue). The current build is the NOW-tagged Milestone v2.0 scope (promoted 2026-04-17) — the supplier-first wedge extended downstream to close the minimal S2P loop: Suppliers & Risk (MODULE 1/2/3), Contract Lifecycle Management slim slice (MODULE 7-slim), Intake-to-Procure partial slice (MODULE 5 — INTK-01/02/03/04/06), Procure-to-Pay partial slice (MODULE 8 — AP-01/02), and shared Platform foundations. Full product scope, catalog, and priority tags live in [`.planning/PROJECT.md`](./.planning/PROJECT.md) and [`.planning/REQUIREMENTS.md`](./.planning/REQUIREMENTS.md); do not reframe scope from this file.

This repository is the implementation base. It is a [Makerkit](https://makerkit.dev/docs/next-supabase-turbo/introduction) Turborepo monorepo built on Next.js 16 App Router, React 19, Supabase, Tailwind v4, and pnpm workspaces. For engineering context, start with [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md) at the root, then descend to the nearest subtree `AGENTS.md`.

## Prerequisites

| Tool | Required | Source |
|------|----------|--------|
| Node.js | `>=20.10.0` | [`package.json > engines.node`](./package.json), [`.nvmrc`](./.nvmrc) |
| pnpm | `10.33.0` (pinned) | [`package.json > packageManager`](./package.json) |
| Docker | Latest | [`docs/installation/running-project.mdoc`](./docs/installation/running-project.mdoc) |
| Git | Latest | — |

pnpm is auto-installed at the pinned version via [Corepack](https://nodejs.org/api/corepack.html). If you manage pnpm manually, `10.19.0+` is the documented floor in [`docs/installation/clone-repository.mdoc`](./docs/installation/clone-repository.mdoc). macOS developers can substitute Docker Desktop with [OrbStack](https://orbstack.dev/).

Verify your setup:

```bash
node -v    # >= v20.10.0
pnpm -v    # 10.33.0
docker -v
```

## First-Time Setup

```bash
# 1. Install dependencies
pnpm i

# 2. Generate local environment variables
pnpm env:generate

# 3. Start Docker (Docker Desktop or OrbStack)

# 4. Start local Supabase (first run downloads images; may take a few minutes)
pnpm supabase:web:start

# 5. Start the Next.js app + dev tools
pnpm dev
```

The app is served at [localhost:3000](http://localhost:3000). See the full walkthrough — including seeded test credentials, Super Admin MFA setup, and optional Stripe webhook forwarding — in [`docs/installation/running-project.mdoc`](./docs/installation/running-project.mdoc).

## Daily Development

Canonical command list: [`docs/installation/common-commands.mdoc`](./docs/installation/common-commands.mdoc). Quick reference:

```bash
# Run the stack
pnpm dev                    # Next.js + dev tools
pnpm supabase:web:start     # Local Supabase
pnpm supabase:web:stop      # Stop local Supabase

# Database
pnpm supabase:web:reset     # Reset DB (re-runs migrations + seed)
pnpm supabase:web:typegen   # Regenerate TypeScript types from schema
pnpm supabase:web:test      # Run DB tests

# Quality gates
pnpm typecheck
pnpm lint:fix
pnpm format:fix
pnpm test

# Before committing
pnpm healthcheck            # lint:fix + format + typecheck + manypkg fix
```

Local services:

| Service | URL |
|---------|-----|
| Web app | [localhost:3000](http://localhost:3000) |
| Dev Tools | [localhost:3010](http://localhost:3010) |
| Supabase Studio | [localhost:54323](http://localhost:54323) |
| Mailpit (local emails) | [localhost:54324](http://localhost:54324) |

## Monorepo Map

Canonical structure mirrors [`AGENTS.md > Monorepo Structure`](./AGENTS.md). Read the nearest subtree `AGENTS.md` before editing.

| Path | Purpose | Subtree docs |
|------|---------|--------------|
| `apps/web` | Main Next.js app | [`apps/web/AGENTS.md`](./apps/web/AGENTS.md) |
| `apps/web/supabase` | DB migrations, RLS policies, seeds | [`apps/web/supabase/AGENTS.md`](./apps/web/supabase/AGENTS.md) |
| `apps/e2e` | Playwright E2E tests | [`apps/e2e/AGENTS.md`](./apps/e2e/AGENTS.md) |
| `apps/dev-tool` | Local dev tools UI (port 3010) | — (no dedicated AGENTS.md) |
| `packages/ui` | `@kit/ui` — shadcn + Base UI + Trans | [`packages/ui/AGENTS.md`](./packages/ui/AGENTS.md) |
| `packages/supabase` | `@kit/supabase` — Supabase clients | [`packages/supabase/AGENTS.md`](./packages/supabase/AGENTS.md) |
| `packages/next` | `@kit/next` — Server Actions, route handlers, Zod schemas | [`packages/next/AGENTS.md`](./packages/next/AGENTS.md) |
| `packages/features` | `@kit/features` — Makerkit auth, teams, billing | [`packages/features/AGENTS.md`](./packages/features/AGENTS.md) |

Additional packages (`@kit/mailers`, `@kit/email-templates`, `@kit/mcp-server`, `@kit/policies`, `@kit/analytics`, and others) are described in [`AGENTS.md > Package Catalog`](./AGENTS.md).

## Where to Read Next

Instruction hierarchy — user instructions override everything, then nearest scoped file wins:

1. [`AGENTS.md`](./AGENTS.md) — product scope, stack baseline, hard rules, package catalog.
2. [`CLAUDE.md`](./CLAUDE.md) — Claude-specific operational overlay and three-layer workflow discipline.
3. Nearest subtree `AGENTS.md` (e.g., [`apps/web/AGENTS.md`](./apps/web/AGENTS.md) or [`packages/supabase/AGENTS.md`](./packages/supabase/AGENTS.md)).
4. Canonical planning in [`.planning/`](./.planning/) — read [`.planning/AGENTS.md`](./.planning/AGENTS.md) before touching any file there.

Engineering standards are cataloged in [`AGENTS.md > Engineering Standards Catalog`](./AGENTS.md) and live under [`docs/engineering/`](./docs/engineering/):

- [`commit-conventions.md`](./docs/engineering/commit-conventions.md) — `[WON-XYZ] - type(scope): description`
- [`branch-strategy.md`](./docs/engineering/branch-strategy.md) — trunk-based; short-lived branches; squash-merge
- [`architecture-patterns.md`](./docs/engineering/architecture-patterns.md) — six canonical patterns
- [`test-architecture.md`](./docs/engineering/test-architecture.md), [`rls-security-patterns.md`](./docs/engineering/rls-security-patterns.md), and more.

Full installation docs: [`docs/installation/`](./docs/installation/).

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `supabase:web:start` hangs or errors with "Cannot connect to Docker daemon" | Docker Desktop / OrbStack is not running. Open it and retry. Details: [`running-project.mdoc#1-start-docker`](./docs/installation/running-project.mdoc) |
| Ports 54321–54324 already in use | Stop conflicting processes or run `pnpm supabase:web:stop` to clear a stale stack. |
| Seeded users cannot log in after schema changes | `pnpm supabase:web:reset` to re-run migrations + seed. |
| TypeScript errors after a DB migration | `pnpm supabase:web:typegen` then restart the dev server. |
| Emails do not arrive in local dev | They are not sent externally — open Mailpit at [localhost:54324](http://localhost:54324). |
| `pnpm i` fails on engine requirements | Install Node.js 20.10.0+ (`nvm install 20 && nvm use 20`). |
| Dependencies feel out of sync | `pnpm clean:workspaces && pnpm clean && pnpm i`. |

Further failure modes are documented in [`docs/installation/running-project.mdoc#common-issues`](./docs/installation/running-project.mdoc) and [`docs/installation/clone-repository.mdoc#common-pitfalls`](./docs/installation/clone-repository.mdoc).

## Contributing

- **Commits:** `[WON-XYZ] - type(scope): description` — enforced by commitlint + husky. Spec: [`docs/engineering/commit-conventions.md`](./docs/engineering/commit-conventions.md).
- **Branches:** `<type>/won-<number>-<kebab>`, short-lived, squash-merged into `main`. Spec: [`docs/engineering/branch-strategy.md`](./docs/engineering/branch-strategy.md).
- **PRs:** must reference a Linear ticket via `Closes WON-XYZ`. See [`CLAUDE.md > Traceability Protocol`](./CLAUDE.md).
- **Ticket tracker:** Linear team `WON`.
- **User-facing copy** is PT-BR via the `Trans` component; **engineering docs and commits** are English. See [`AGENTS.md > Language`](./AGENTS.md) and [`CLAUDE.md > Communication`](./CLAUDE.md).

Before submitting a PR, run:

```bash
pnpm healthcheck
pnpm test
```
