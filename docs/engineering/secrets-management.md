# Secrets Management — Wonow

**Owner:** head-eng
**Status:** adopted 2026-04-14 (Phase 2 close; decision `Padrão A`)
**Applies to:** all runtime secrets (Supabase, Stripe, Resend, DB webhook) and local dev onboarding.

## Policy

**Padrão A — Vercel primary + Infisical as a local-dev vault.**

- **Operational source of truth:** Vercel environment variables for Production and Preview scopes. The runtime app reads secrets from `process.env` as injected by Vercel at build + runtime.
- **Local-dev vault:** Infisical workspace `96cb57b2-7f61-4a00-b0a9-dd824753a211`. `prod` environment mirrors the 5 critical keys so on-call engineers can retrieve them without Vercel Dashboard access; `dev` environment holds Supabase emulator defaults so new contributors can run `pnpm dev` without bootstrapping secrets by hand.
- **Git:** `.env.local` stays gitignored and empty (or Infisical-managed). `apps/web/.env.production` holds placeholders and an explanatory header; all real production values live in Vercel only.

Integrations between Infisical and Vercel (`Padrão B` — automated push from Infisical to Vercel) are **out of scope** until the team grows. Rotation is a manual ritual in both stores when it happens.

## Critical keys (Infisical `prod` mirror)

The following five keys must be mirrored from Vercel to Infisical `prod`. Names match Makerkit canonical spec (`docs/going-to-production/production-environment-variables.mdoc`):

1. `SUPABASE_SECRET_KEY`
2. `STRIPE_SECRET_KEY` (test-mode placeholder until billing is re-enabled)
3. `STRIPE_WEBHOOK_SECRET` (test-mode placeholder)
4. `RESEND_API_KEY`
5. `SUPABASE_DB_WEBHOOK_SECRET` (generated in Phase 4 via `openssl rand -base64 32`)

Optional additions if present: `SUPABASE_DB_URL` (when set).

The Supabase Vercel Marketplace Integration also auto-provisions `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, `SUPABASE_PUBLISHABLE_KEY`, `POSTGRES_*`. These are not in the Makerkit canonical spec and Wonow runtime does not read them today. They do not need to be mirrored unless a future feature starts reading them (e.g., direct Postgres via Drizzle over `POSTGRES_URL`).

## Bootstrap procedure (one-time, per machine)

1. `infisical login` and confirm the workspace is `96cb57b2-7f61-4a00-b0a9-dd824753a211`.
2. Pull the production secrets into a temp file, import into Infisical, **delete the temp file immediately**:

   ```bash
   vercel env pull .env.audit-tmp --environment=production --yes
   # review the file, then paste the 5 critical keys into Infisical prod
   # (either via the Infisical dashboard or `infisical secrets set`)
   rm .env.audit-tmp
   ```

   `.gitignore` is hardened against `.env.audit-tmp*` as a second line of defense.

3. Populate Infisical `dev` with the Supabase emulator defaults from `apps/web/.env.development`. These are not secrets — they are the same values Makerkit ships with `supabase start`.

## Daily dev workflow

Two supported modes:

- **Without Infisical (default):** `pnpm dev` — reads from the committed `.env` + `.env.development` + `.env.local` stack. Works for contributors who have their own `.env.local` with local emulator values.
- **With Infisical:** `pnpm dev:infisical` — invokes `infisical run --env=dev -- next dev` and injects secrets at process start. The script lives in `apps/web/package.json` alongside the regular `dev` script.

Contributors who pull from Infisical should keep `.env.local` empty to avoid stale overrides.

## Rotation ritual

When a key is rotated (manual trigger: suspected exposure, quarterly hygiene, or provider deprecation):

1. Generate the new value at the provider (Supabase Dashboard, Stripe Dashboard, Resend Dashboard).
2. Update the value in **Vercel first** (Production and Preview scopes).
3. Update the value in **Infisical `prod`**.
4. Redeploy the Vercel production project (`vercel --prod` or push a no-op commit) to pick up the new value.
5. Note the rotation date and reason in the relevant phase log if it happens during a GSD phase, or in a standalone ADR if it happens between phases.

## What this policy does **not** do

- It does not centralize secrets into Infisical as a single source of truth. Vercel remains primary.
- It does not auto-sync Infisical → Vercel. Any drift is visible via `vercel env ls` vs `infisical secrets --env=prod`.
- It does not cover rotating on a schedule — rotation happens on trigger, not calendar.
- It does not replace Vercel's `sensitive` flag; sensitive marking stays Dashboard-managed.

## References

- `docs/going-to-production/production-environment-variables.mdoc` — Makerkit canonical env spec
- `.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-SECURITY-BASELINE.md` — Phase 2 security audit and rationale
- `AGENTS.md § Stack Baseline` — top-level stack map
