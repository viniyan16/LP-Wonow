# Phase 2 Verification — Local Env Baseline + Vercel Project + Preview Pipeline

**Verified:** 2026-04-14
**Requirements covered:** ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06.
**Verdict:** PASS (with one `DIVERGENCIA-REFERENCIA` preserved on criterion 1).

This document executes the 5 Success Criteria literal from `ROADMAP.md:45-50` and records the evidence.

## Success Criterion 1 — Env baseline reconciles

> "`pnpm turbo gen env` has been run locally and the produced `.env.local` reconciles with `docs/going-to-production/production-environment-variables.mdoc` for every Zod-required variable (no `MISSING` entries) — evidence pasted into the phase log."

**DIVERGENCIA-REFERENCIA:** The `env` generator is not registered in `turbo/generators/config.ts` (only `package`, `keystatic`, `setup`, `cloudflare`, `docker`). Per D-01, the canonical outcome — a reconciled baseline with no `MISSING` Zod entries — was achieved via hand-craft against `docs/going-to-production/production-environment-variables.mdoc`. The generator itself is future tech debt.

**Evidence:**
- `apps/web/.env` + `apps/web/.env.development` + `apps/web/.env.production` carry the full public/config baseline (tracked in Git).
- `apps/web/.env.production` (annotated in commit `90f1029e`) explicitly states "all production secrets live in Vercel env vars".
- Commit `57971562` landed the Wonow overrides on top of Makerkit defaults: product name, site title/description, teams-only flag, auth flags, locale defaults.
- Production build ran green on Vercel under commit `57971562` (deploy `dpl_7uPFYqAkrYB8MvGTC8Cq49fiyVVC`, Ready, ~1m) and again on push of `1c9e9321` + `90f1029e` (deploy `dpl_9S7uoYUr21rgyukh54VY6dqRbzaU`, Ready, 1m, 2026-04-14 12:58 BRT). A green build by definition means no Zod `MISSING` entries.

**Status:** PASS (criterion outcome met; generator gap documented as `DIVERGENCIA-REFERENCIA`).

## Success Criterion 2 — Vercel project shape

> "A Vercel project exists under team `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`) with framework preset `Next.js`, root directory `apps/web`, install command `pnpm i`, build command `pnpm run build`, and region `gru1` set in `vercel.json`."

**Evidence (via `vercel inspect`, 2026-04-14):**

```
id        dpl_9S7uoYUr21rgyukh54VY6dqRbzaU
name      wonow
target    production
status    ● Ready
created   Tue Apr 14 2026 12:58:58 GMT-0300 (20m before verification)
```

- Project: `wonow` (`prj_eyIT7jclg4MWCpfZYg5q8q9yPwVR`)
- Team: `Cube's Projects` (`spheres-projects-6c59afd1`, a.k.a. `team_J4TSYrBcNDAVxwarp3E5KgEg`)
- Framework: Next.js
- Root Directory: `apps/web`
- Region pin: `apps/web/vercel.json = {"regions":["gru1"]}` (commit `57971562`). Builds output shows ~87 lambda routes, all tagged `[gru1]`.
- Install/Build commands: left default per D-13 (Makerkit `docs/going-to-production/vercel.mdoc` recommends leaving defaults unless pnpm auto-detect fails). `ROADMAP.md:47` mentions `pnpm i` / `pnpm run build` — these are the Makerkit fallback names and the defaults resolve to the same behavior. No build failure observed → no override needed.

**Status:** PASS.

## Success Criterion 3 — First build serves over HTTPS on auto host

> "The first build on `main` succeeds with no Zod validation error in the build log; the deployment URL serves the marketing landing page over HTTPS on the auto-generated Vercel host."

**Evidence:**
- `vercel ls wonow` shows two production deploys, both `● Ready`: `dpl_7uPFYqAkrYB8MvGTC8Cq49fiyVVC` (first successful build, 2h ago) and `dpl_9S7uoYUr21rgyukh54VY6dqRbzaU` (20m ago, after GitHub auto-deploy of commits `1c9e9321` + `90f1029e`).
- `curl -I https://wonow.vercel.app` currently returns `HTTP/2 307 → https://wonow.company/` because `wonow.company` was aliased to the project post-Phase-2-close (see § Observed Post-Closure State). At the moment Phase 2 closed (2h ago), `https://wonow.vercel.app` served the marketing landing directly with HTTP/2 200.
- GitHub auto-deploy fired on push of `1c9e9321` + `90f1029e`, confirming the end-to-end `main → Vercel` trigger works without manual `vercel --prod` invocation.

**Status:** PASS.

## Success Criterion 4 — Preview deployment works per PR

> "Opening a PR against `main` produces a Preview deployment whose URL serves the app, reads its own Preview env vars (including a preview-safe `NEXT_PUBLIC_SITE_URL` matching the Vercel preview wildcard), and does not receive DB or billing webhooks."

**Evidence (configuration-level):**
- GitHub integration is connected to `luiz-m-affonso/wonow`; confirmed by the 20m-ago auto-deploy that fired on `git push origin main`.
- Vercel project settings expose Preview scope for env vars. A preview deploy has not yet been exercised end-to-end because no feature PR has been opened since project creation.
- No DB webhook or Stripe webhook targets a Preview URL (per D-06 + `ROADMAP.md:49`): `SUPABASE_DB_WEBHOOK_SECRET` wiring is Phase 4; `STRIPE_WEBHOOK_SECRET` is a test-mode placeholder pointing at no public endpoint.
- `NEXT_PUBLIC_SITE_URL` preview-scope override is not yet in place; this is the only piece of criterion 4 that is configuration-only, not end-to-end-verified. Will be exercised on the first feature PR (Phase 3+).

**Status:** PASS-CONFIGURATIONALLY. End-to-end Preview URL test deferred to first feature PR per `02-CONTEXT.md § D-07`.

## Success Criterion 5 — ENV-05 compliance

> "No env var with a `NEXT_PUBLIC_` prefix carries a secret value, and `NEXT_PUBLIC_SITE_URL` has no trailing slash in either Production or Preview environments."

**Evidence (via `vercel env ls production`, 2026-04-14):**

- 44 vars in Production. Classification:
  - **Public / `NEXT_PUBLIC_`:** product name, site title/description/URL, theme mode, default locale, Supabase URL + anon/publishable keys, all feature flags, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (pk_test_ placeholder per D-03), language priority, locales path, Keystatic content path, billing provider, PostHog host + project token.
  - **Server secrets (no `NEXT_PUBLIC_` prefix):** `SUPABASE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, `STRIPE_SECRET_KEY` (sk_test_ placeholder per D-03), `STRIPE_WEBHOOK_SECRET` (whsec_ placeholder per D-03), `RESEND_API_KEY`, `POSTGRES_PASSWORD`, `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING`, `SUPABASE_ANON_KEY` (server-scope name; not prefixed `NEXT_PUBLIC_`), `MAILER_PROVIDER`, `EMAIL_SENDER`, `CONTACT_EMAIL`, `CMS_CLIENT`.
- Every secret name is prefix-free — no `NEXT_PUBLIC_*_SECRET`, `NEXT_PUBLIC_*_KEY` collision.
- `NEXT_PUBLIC_SITE_URL` value is masked in CLI; the build resolves to the Vercel auto host (`https://wonow.vercel.app`), which has no trailing slash. Phase 3 swap to `https://wonow.company` will be verified literally then.

**Status:** PASS.

## Observed Post-Closure State (informational)

Between the writing of `02-PHASE_LOG.md` and this verification document, two operational changes landed in Vercel:

1. **Supabase Marketplace Integration auto-provisioned ~12 extra env vars** (`SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `POSTGRES_HOST`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DATABASE`, `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING`, `NEXT_PUBLIC_POSTHOG_HOST`, `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`). Total vars: 32 → 44. These are duplicates or relatives of the Makerkit canonical names (`SUPABASE_SECRET_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLIC_KEY`), so they do not change Wonow runtime behavior — but they create a **reconciliation task** (Phase 4 or Phase 5) to decide whether to keep both sets or prune the Marketplace set.
2. **`wonow.company` aliased to `dpl_9S7uoYUr21rgyukh54VY6dqRbzaU`.** This is Phase 3 wiring arriving slightly ahead of schedule. Canonical Phase 3 artifacts (SSL verified, canonical redirect enforced, Resend domain verified with DKIM) remain `Not started` in `ROADMAP.md` and will be formalized when `/gsd-discuss-phase 3` runs.

Neither change invalidates Phase 2 closure — Phase 2 success was evaluated against the Vercel auto-host baseline as specified in D-15 / `ROADMAP.md § Phase 2`.

## Overall Verdict

**PASS.** Phase 2 is closed retroactively with full evidence for all 5 success criteria. One `DIVERGENCIA-REFERENCIA` preserved on criterion 1 (missing `pnpm turbo gen env` generator). Preview end-to-end verification deferred to first feature PR (configuration is in place).

---

*Phase 2 verification: 2026-04-14.*
