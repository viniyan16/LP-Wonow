# Phase 2 Security Baseline — Env, Secrets, and Git Hygiene

**Audited:** 2026-04-14
**Scope:** secrets in Git history, secrets in tracked files, Vercel env hygiene, Infisical policy posture.
**Verdict:** CLEAN with one documented policy gap (Infisical workspace empty — see § Infisical posture).

This document serves as early evidence for **ENV-04** (Phase 4 close: sensitive keys present in Vercel, marked sensitive, none in Git) and formalizes **ENV-05** compliance inside Phase 2.

## 1. Git history audit

**Method:** full inspection of all `[WON-*]` commits authored by Luiz A. on `main`, including pickaxe searches for high-risk tokens.

**Results:**

- 37 commits by Luiz inspected. None touch `*.env.local`, `*.key`, `*.pem`, or files named `*secret*`.
- `git log --all -S "SUPABASE_SERVICE_ROLE_KEY" --author="Luiz" -- .` → 0 user-introduced matches; only Makerkit baseline + placeholder references.
- Pickaxe on `sk_live`, `-----BEGIN PRIVATE KEY`, `eyJ` (JWT) prefix → no user-introduced hits.
- Recent infra commits (`57971562`, `6a868fbd`, `968ab752`, `150c329e`, `f79c3689`, `1c9e9321`, `90f1029e`) touch only `apps/web/.env` (public-only vars), `apps/web/.env.production` (placeholder scaffolding + annotation comment), `apps/web/vercel.json`, `.planning/`, `.vercelignore`. **No real secret committed.**

**Verdict:** CLEAN.

## 2. Tracked `.env*` files

| Path | Git | Contents | Status |
|------|-----|----------|--------|
| `apps/web/.env` | tracked | public-only (`NEXT_PUBLIC_*`, feature flags, defaults) | SAFE |
| `apps/web/.env.production` | tracked | placeholders only (commit `90f1029e` added explanatory header clarifying "all production secrets live in Vercel") | SAFE |
| `apps/web/.env.development` | tracked | Makerkit emulator baseline (`127.0.0.1:54321`, emulator default anon key `sb_secret_N7U...`) | SAFE (test-only) |
| `apps/web/.env.test` | tracked | emulator + `pk_test_` Stripe | SAFE (test-only) |
| `apps/web/.env.local` | **gitignored** (`.gitignore:30 → .env*.local`) | empty (0 bytes) | SAFE |
| `apps/e2e/.env` | tracked | `ENABLE_TEAM_ACCOUNT_TESTS=true` | SAFE |
| `apps/e2e/.env.local` | **gitignored** | emulator key only | SAFE |

`.gitignore` line 30 covers `.env*.local`. `.vercelignore` excludes `.git`, `.planning`, `docs`, `.agents`, `.claude`, `.gemini`, `.gstack`, `.junie`, `Wonow.md`, `node_modules`, `.turbo`, `.next` — committed in `1c9e9321` to prevent planning material from leaking into deploy uploads.

## 3. Vercel environment inventory

**Production scope (via `vercel env ls production`, 2026-04-14):** 44 variables, all stored `Encrypted` at rest.

### 3.1 Server secrets (no `NEXT_PUBLIC_` prefix)

| Variable | Origin | Notes |
|----------|--------|-------|
| `SUPABASE_SECRET_KEY` | Phase 2 (D-04) | Makerkit canonical secret |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Marketplace Integration (post-close, 12m ago) | duplicate role-key name; reconcile in Phase 4 |
| `SUPABASE_ANON_KEY` | Supabase Marketplace Integration | relative of `NEXT_PUBLIC_SUPABASE_PUBLIC_KEY` |
| `SUPABASE_JWT_SECRET` | Supabase Marketplace Integration | not used by Makerkit v2 runtime; inert |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase Marketplace Integration | newer Supabase key naming |
| `SUPABASE_URL` | Supabase Marketplace Integration | duplicate of `NEXT_PUBLIC_SUPABASE_URL` |
| `POSTGRES_URL` / `POSTGRES_URL_NON_POOLING` / `POSTGRES_PRISMA_URL` | Supabase Marketplace Integration | direct DB URLs; Makerkit does not use them — Phase 4 decides to prune or keep |
| `POSTGRES_HOST` / `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DATABASE` | Supabase Marketplace Integration | same origin |
| `STRIPE_SECRET_KEY` | Phase 2 (D-03) | `sk_test_` placeholder |
| `STRIPE_WEBHOOK_SECRET` | Phase 2 (D-03) | `whsec_` placeholder |
| `RESEND_API_KEY` | Phase 2 (D-04) | real key, wiring in Phase 4 |
| `MAILER_PROVIDER` | Phase 2 | value `resend` |
| `EMAIL_SENDER` | Phase 2 | server config |
| `CONTACT_EMAIL` | Phase 2 | server config |
| `CMS_CLIENT` | Phase 2 | server config |

### 3.2 Public config (`NEXT_PUBLIC_` prefix)

Product name, site title/description/URL, theme mode, default locale, Supabase URL + public anon key, Stripe publishable key (`pk_test_` placeholder), all 11 feature flags (including `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true` singular per D-08), language priority, locales path, Keystatic content path, billing provider (stripe), auth flags, PostHog host + project token.

### 3.3 Sensitive-flag verification

The Vercel CLI does not expose the "sensitive" flag; it is Dashboard-only. User is expected to confirm visually on Vercel Dashboard → Settings → Environment Variables that `SUPABASE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `POSTGRES_PASSWORD`, `POSTGRES_*_URL*` all show the sensitive badge. This remains **pending user visual confirmation**.

## 4. ENV-05 compliance

> "No env var with a `NEXT_PUBLIC_` prefix carries a secret value, and `NEXT_PUBLIC_SITE_URL` has no trailing slash in either Production or Preview environments."

- ✅ No `NEXT_PUBLIC_*_SECRET`, `NEXT_PUBLIC_*_KEY` pair collapses a secret into the browser bundle. Every server secret is prefix-free.
- ✅ `NEXT_PUBLIC_SITE_URL` Production build resolves to `https://wonow.vercel.app` — no trailing slash. Phase 3 swap to `https://wonow.company` will re-verify literally.

## 5. Build-time env surface

- `turbo.json` declares 46 vars in `globalEnv` (including secret names for cache invalidation — names only, never values). `passThroughEnv` is limited to `SSH_AUTH_SOCK` and `GIT_SSH`. No secret values leak through Turbo.
- `apps/web/next.config.mjs` exposes only `NEXT_PUBLIC_*` or build-time config. No server secret surfaces at build time.

## 6. Infisical posture (policy gap)

- `.infisical.json` present (workspace `96cb57b2-7f61-4a00-b0a9-dd824753a211`). CLI `infisical 0.43.73` installed.
- `infisical secrets --env=prod` → **0 secrets**. Workspace empty.
- **Consequence:** the operational rule "chaves críticas devem estar no Infisical" (stated by user) is **not fulfilled** today. Critical keys live only in Vercel.

**Decision (2026-04-14):** **Padrão A — Vercel primária + Infisical como cofre de dev local.**

- Vercel remains the operational source of truth for Production/Preview runtime.
- Infisical `prod` environment will hold a mirror of the 5 critical keys (`SUPABASE_SECRET_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `SUPABASE_DB_WEBHOOK_SECRET` — the webhook secret will be generated in Phase 4).
- Infisical `dev` environment will hold Supabase emulator defaults for developer onboarding.
- Policy documentation lands at `docs/engineering/secrets-management.md` (see task list in `02-PLAN.md`).
- Rotation is manual and dual-sided (Vercel + Infisical) when it happens. Infisical↔Vercel push (Padrão B) is out of scope until the team grows.

## 7. Rotation decision

**No defensive rotation executed.** Rationale:

- Zero evidence of secret exposure in Git history or tracked files.
- Rotating without a trigger creates avoidable operational churn (Stripe + Supabase + Resend rotations each require dashboard updates and could break local dev briefly).
- If the decision changes later, rotation becomes its own ritual, not a Phase 2 artifact.

## 8. Consolidated verdict

| Dimension | Result |
|-----------|--------|
| Secrets in user-authored commits | ✅ Clean |
| Secrets in tracked files | ✅ Clean |
| `.env.local` gitignored | ✅ Clean |
| Vercel env encrypted at rest, scoped per environment | ✅ Clean |
| `NEXT_PUBLIC_` vs secret separation (ENV-05) | ✅ Clean |
| Sensitive flag visible in Dashboard | ⏳ Pending user visual confirmation |
| Critical keys mirrored in Infisical | ❌ Gap → closing via Padrão A (see task list) |
| Vercel CLI current | ⚠️ Minor: 48.9.0 installed, 51.2.1 available (non-blocking) |

**Overall:** baseline is CLEAN. One policy gap (Infisical) is on a documented remediation path. Serves as ENV-05 evidence for Phase 2 close and early ENV-04 evidence for Phase 4.

---

*Phase 2 security baseline: 2026-04-14.*
