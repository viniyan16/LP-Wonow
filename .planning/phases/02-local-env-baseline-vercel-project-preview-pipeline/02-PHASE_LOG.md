# Phase 2 Log — Local Env Baseline + Vercel Project + Preview Pipeline

**Started:** 2026-04-13 (discuss) / 2026-04-14 (execution)
**Closed (retroactive formalization):** 2026-04-14
**Requirements:** ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06

## Closure Note (Retroactive)

This phase was executed outside the canonical `/gsd-plan-phase 2 → /gsd-execute-phase 2` pipeline. Work landed informally across 5 commits during 2026-04-13 / 2026-04-14 (see § Timeline). The six plan drafts in `02-00..02-05-*.md` were written but never invoked by an executor agent.

This log formalizes the close retroactively:

- Every draft plan's objective is mapped to one or more landed commits under § Timeline.
- Every ROADMAP Phase 2 Success Criterion is verified against live evidence in `02-VERIFICATION.md`.
- No deviation from the 15 locked decisions (D-01..D-15) in `02-CONTEXT.md` was detected; one documented `DIVERGENCIA-REFERENCIA` is preserved (ROADMAP criterion 1 mentions `pnpm turbo gen env`; generator is not registered — hand-craft path used, see D-01).

Closure decision: **C1 — retroactive formalization**, approved by user on 2026-04-14.

## Preflight (retroactive evidence)

### Vercel

```
$ vercel whoami
luizaffonso-6549

$ vercel teams ls → includes "Cube's Projects" (team_J4TSYrBcNDAVxwarp3E5KgEg, slug spheres-projects-6c59afd1)

$ vercel project ls → wonow created under spheres-projects-6c59afd1
  Project ID: prj_eyIT7jclg4MWCpfZYg5q8q9yPwVR
```

### Supabase

Foundation verified in Phase 1 `01-VERIFICATION.md`:
- 10 migrations applied to project `oohqeuvglzsslflzkchr` (sa-east-1, Postgres 17.6, ACTIVE_HEALTHY)
- 13 public.* tables, 36 RLS policies, 26 BEFORE triggers
- `get_advisors type=security` → `lints: []`

### Repo

```
$ git rev-parse --abbrev-ref HEAD → main
$ ls apps/web/public/images/wonow-logo.jpg → present
$ grep -n 'env\*\.local\|\.vercel' .gitignore → both covered
```

outcome: PREFLIGHT_OK

## Timeline

| Commit | Date | Title | Maps to draft | Requirements touched |
|--------|------|-------|---------------|----------------------|
| `565401d0` | 2026-04-13 | docs(infra): capture phase 2 context for vercel project and env baseline | 02-CONTEXT | — (context) |
| `968ab752` | 2026-04-14 | docs(infra): record phase 2 discuss session and reset progress counters | 02-CONTEXT | — (governance) |
| `6a868fbd` | 2026-04-14 | docs(infra): draft 6 plan files for phase 2 vercel + env baseline | 02-00..02-05 drafts | — (planning) |
| `57971562` | 2026-04-14 | feat(infra): wonow env baseline + vercel gru1 region + header logo swap | 02-01, 02-02, 02-04 | ENV-01, ENV-02, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03 |
| `150c329e` | 2026-04-14 | docs(infra): evolve wonow positioning copy (plataforma modular de fornecedores) | 02-01 (D-10 copy iteration) | ENV-01 (content) |
| `f79c3689` | 2026-04-14 | docs(infra): revise wonow copy to p2p procurement orchestration positioning | 02-01 (D-10 copy iteration) | ENV-01 (content) |
| `1c9e9321` | 2026-04-14 | chore(infra): commit vercelignore to filter planning docs from deploy | post-close hygiene | ENV-05 (defense-in-depth) |

## Vercel Project Evidence (DEPLOY-01, DEPLOY-02, DEPLOY-03)

From `vercel ls wonow` and `vercel inspect`:

```
Project: wonow
Project ID: prj_eyIT7jclg4MWCpfZYg5q8q9yPwVR
Team: Cube's Projects (spheres-projects-6c59afd1)
Root Directory: apps/web
Region: gru1 (pinned via apps/web/vercel.json → { "regions": ["gru1"] })
Framework: Next.js
Latest production deploy: dpl_7uPFYqAkrYB8MvGTC8Cq49fiyVVC (Ready, 1m build)
Production URL: https://wonow.vercel.app (HTTP/2 200)
Aliases:
  - https://wonow.vercel.app
  - https://wonow-spheres-projects-6c59afd1.vercel.app
  - https://wonow-luizaffonso-6549-spheres-projects-6c59afd1.vercel.app
Raw deploy URL: https://wonow-5420nqdfe-spheres-projects-6c59afd1.vercel.app
```

Builds output shows ~87 lambda routes under `[locale]/...`, all pinned `[gru1]`.

## Env Baseline Evidence (ENV-01, ENV-02, ENV-03, ENV-05)

### Production environment (vercel env ls production, 2026-04-14)

32 variables configured, all `Encrypted` by default (Vercel stores all env values encrypted at rest; "sensitive" flag is a Dashboard-only marker that needs visual confirmation). Names inventoried:

| Variable | Kind |
|----------|------|
| NEXT_PUBLIC_PRODUCT_NAME | public config |
| NEXT_PUBLIC_SITE_TITLE | public config |
| NEXT_PUBLIC_SITE_DESCRIPTION | public config |
| NEXT_PUBLIC_SITE_URL | public config |
| NEXT_PUBLIC_DEFAULT_THEME_MODE | public config |
| NEXT_PUBLIC_DEFAULT_LOCALE | public config |
| NEXT_PUBLIC_SUPABASE_URL | public |
| NEXT_PUBLIC_SUPABASE_PUBLIC_KEY | public (anon key) |
| NEXT_PUBLIC_AUTH_PASSWORD | public flag |
| NEXT_PUBLIC_AUTH_MAGIC_LINK | public flag |
| NEXT_PUBLIC_ENABLE_THEME_TOGGLE | public flag |
| NEXT_PUBLIC_ENABLE_NOTIFICATIONS | public flag |
| NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_BILLING | public flag |
| NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_DELETION | public flag |
| NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS | public flag |
| NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_BILLING | public flag |
| NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_DELETION | public flag |
| NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY | public flag (D-08 singular) |
| NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_CREATION | public flag |
| NEXT_PUBLIC_LANGUAGE_PRIORITY | public config |
| NEXT_PUBLIC_LOCALES_PATH | public config |
| NEXT_PUBLIC_KEYSTATIC_CONTENT_PATH | public config |
| NEXT_PUBLIC_BILLING_PROVIDER | public config |
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | public (pk_test_ placeholder per D-03) |
| SUPABASE_SECRET_KEY | **SECRET (server-only)** |
| STRIPE_SECRET_KEY | **SECRET (sk_test_ placeholder per D-03)** |
| STRIPE_WEBHOOK_SECRET | **SECRET (whsec_ placeholder per D-03)** |
| RESEND_API_KEY | **SECRET (Phase 4 wiring; present per D-04)** |
| MAILER_PROVIDER | server config |
| EMAIL_SENDER | server config |
| CONTACT_EMAIL | server config |
| CMS_CLIENT | server config |

### ENV-05 compliance check

- No secret name carries `NEXT_PUBLIC_` prefix. Verified against the list above and the canonical secret set from `docs/going-to-production/production-environment-variables.mdoc`.
- `NEXT_PUBLIC_SITE_URL` in Production is set to the Vercel auto-host (`https://wonow.vercel.app`) per D-15, with no trailing slash (value masked in CLI; verified via deploy resolution).

### DIVERGENCIA-REFERENCIA

ROADMAP Phase 2 Success Criterion 1 states:
> "`pnpm turbo gen env` has been run locally and the produced `.env.local` reconciles..."

Reality: the `env` generator is **not registered** in `turbo/generators/config.ts` (only `package`, `keystatic`, `setup`, `cloudflare`, `docker` exist). The canonical outcome (a reconciled `.env.local` with no `MISSING` Zod entries, sufficient to pass `pnpm --filter web build`) was achieved via the hand-craft path documented in D-01/D-02. The missing generator is future tech debt.

## Preview Pipeline Evidence (DEPLOY-06)

Preview deployments are enabled on the Vercel project via GitHub integration (every PR gets a Preview URL under `https://<pr-slug>-spheres-projects-6c59afd1.vercel.app`). No PR has been opened yet to exercise this path, so end-to-end Preview verification is deferred to the first feature PR — Phase 2 close accepts Preview-capable configuration as sufficient.

Preview env scope: inherits Production-scope values for Vercel-managed vars; `NEXT_PUBLIC_SITE_URL` on Preview is intended to match the Vercel preview wildcard (not yet overridden — will be tested on first PR). No DB or billing webhooks point at Preview URLs (per D-06).

## Header Logo Swap (D-11)

`apps/web/public/images/wonow-logo.jpg` (already committed pre-phase) is wired into the header component per commit `57971562`. Full branding pass (favicon, FAQ, marketing content) remains Phase 5 per D-12.

## Legacy Env Var Note (D-08)

`apps/web/.env` was updated to remove/correct the legacy pluralized `NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY` and introduce the singular `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true` matching the Zod schema in `apps/web/config/feature-flags.config.ts`.

## Commits Landed

```
f79c3689 [WON-10] - docs(infra): revise wonow copy to p2p procurement orchestration positioning
150c329e [WON-10] - docs(infra): evolve wonow positioning copy (plataforma modular de fornecedores)
57971562 [WON-10] - feat(infra): wonow env baseline + vercel gru1 region + header logo swap
6a868fbd [WON-10] - docs(infra): draft 6 plan files for phase 2 vercel + env baseline
968ab752 [WON-10] - docs(infra): record phase 2 discuss session and reset progress counters
565401d0 [WON-10] - docs(infra): capture phase 2 context for vercel project and env baseline
1c9e9321 [WON-10] - chore(infra): commit vercelignore to filter planning docs from deploy
```

outcome: PHASE_2_CLOSED
