# Roadmap: Wonow Milestone v1.0 Go-Live Foundation

**Defined:** 2026-04-13
**Milestone goal:** Make the supplier-first slice deployable to production on Vercel + Supabase Cloud, with reliable authentication emails, Zod-validated environment variables, custom domain `wonow.company`, and baseline observability — following the canonical Makerkit checklist in `docs/going-to-production/`.

**Granularity:** `coarse` (per `.planning/config.json`).
**Discuss mode:** `discuss` (each phase starts with `/gsd-discuss-phase` before `/gsd-plan-phase`).
**Coverage:** 33/33 v1.0 requirements mapped (SUPA 5 + AUTH 7 + ENV 5 + DEPLOY 6 + LEGAL 5 + OBS 5).

**Out of scope (reaffirmed):** billing / Stripe, OAuth providers, Cloudflare / Docker / VPS deploy paths, product features inside `MODULE 1-10`.

---

## Phases

- [x] **Phase 1: Supabase Production Schema** — Push the 10 local migrations to project `oohqeuvglzsslflzkchr`, verify tables + RLS, clear security advisors.
- [x] **Phase 2: Local Env Baseline + Vercel Project + Preview Pipeline** — Generate Zod-validated env vars locally, create the Vercel project under `Cube's Projects`, ship the first successful Production + Preview build on the auto-generated Vercel host.
- [ ] **Phase 3: Custom Domain + Canonical Host + Resend DNS** — Decide apex vs `www`, point `wonow.company` DNS at Vercel, issue SSL, enforce canonical redirect, verify Resend domain.
- [ ] **Phase 4: Auth URLs + Email Templates + Resend SMTP + DB Webhook** — Wire Supabase Site URL + Redirect URLs to the live domain, install the 6 `token_hash` templates, enable Resend SMTP, lock auth to email+password, configure the `subscriptions DELETE` DB webhook against the canonical URL.
- [ ] **Phase 5: Legal, Branding, Observability, Alerts** — Publish LGPD-flavored Privacy Policy + ToS, replace Makerkit branding/placeholder content, enable Vercel Observability + PostHog, configure build-failure and webhook-failure alerts.

---

## Phase Details

### Phase 1: Supabase Production Schema
**Goal**: Production database for project `oohqeuvglzsslflzkchr` (`sa-east-1`, Postgres 17.6) holds all 10 local migrations with RLS verified and zero security advisors outstanding.
**Depends on**: Nothing (first phase). Independent of Vercel deploy and canonical URL.
**Requirements**: SUPA-01, SUPA-02, SUPA-05
**Success Criteria** (what must be TRUE):
  1. Running `supabase migration list` against project `oohqeuvglzsslflzkchr` shows all 10 files in `apps/web/supabase/migrations/` applied (or the GitHub branch-based integration log shows the same set, with the chosen path recorded in the phase log).
  2. MCP `list_tables` against the production project returns the expected `public` and `kit` schema tables created by the Makerkit baseline (accounts, subscriptions, invitations, MFA, OTP, triggers).
  3. MCP `get_advisors type=security` against the production project returns 0 lints, or every lint has a documented triage decision before phase closure.
**Plans**:
  - [x] 01-00-preflight-and-integration-check-PLAN.md — D-01/D-06: integration check + preflight.
  - [x] 01-01-apply-migrations-PLAN.md — D-02/D-03: [BLOCKING] schema push (10 migrations) — applied via D-02 GitHub integration deploy-on-push.
  - [x] 01-02-verify-schema-and-seed-PLAN.md — D-09: verify tables + seed + policies + triggers.
  - [x] 01-03-advisors-triage-PLAN.md — D-07/D-08: security advisors triage (fast path: 0 lints).
  - [x] 01-04-phase-log-closure-PLAN.md — phase log canonical closure.

### Phase 2: Local Env Baseline + Vercel Project + Preview Pipeline
**Goal**: A first successful Production build runs on Vercel with all Zod-required env vars present, Preview deployments work for PRs, and the project is pinned to a `sa-east-1`-adjacent region — but the app still serves on the auto-generated `*.vercel.app` host (custom domain comes in Phase 3).
**Depends on**: Phase 1 (so the deployed app can sign users into a real schema; first build will not error on missing tables).
**Requirements**: ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06
**Success Criteria** (what must be TRUE):
  1. `pnpm turbo gen env` has been run locally and the produced `.env.local` reconciles with `docs/going-to-production/production-environment-variables.mdoc` for every Zod-required variable (no `MISSING` entries) — evidence pasted into the phase log.
  2. A Vercel project exists under team `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`) with framework preset `Next.js`, root directory `apps/web`, install command `pnpm i`, build command `pnpm run build`, and region `gru1` set in `vercel.json`.
  3. The first build on `main` succeeds with no Zod validation error in the build log; the deployment URL serves the marketing landing page over HTTPS on the auto-generated Vercel host.
  4. Opening a PR against `main` produces a Preview deployment whose URL serves the app, reads its own Preview env vars (including a preview-safe `NEXT_PUBLIC_SITE_URL` matching the Vercel preview wildcard), and does not receive DB or billing webhooks.
  5. No env var with a `NEXT_PUBLIC_` prefix carries a secret value, and `NEXT_PUBLIC_SITE_URL` has no trailing slash in either Production or Preview environments.
**Plans**: TBD
**UI hint**: yes

### Phase 3: Custom Domain + Canonical Host + Resend DNS
**Goal**: `https://wonow.company` (or `https://www.wonow.company`, per the chosen canonical) serves the Vercel project with valid SSL and an enforced canonical redirect; Resend reports `wonow.company` as a verified sending domain.
**Depends on**: Phase 2 (Vercel project must exist before a custom domain can be attached; preview pipeline confirms env baseline). Also requires the user-input decision on apex vs `www` recorded in `.planning/STATE.md > Pending user inputs`.
**Requirements**: AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05
**Success Criteria** (what must be TRUE):
  1. Apex vs `www` decision for `wonow.company` is recorded in the phase log and the chosen host is configured as the Vercel project's primary domain.
  2. `https://<canonical-host>` serves the Vercel project with a valid SSL certificate (browser shows no warning) and the non-canonical variant returns a 301/308 redirect to the canonical host (verifiable with `curl -I`).
  3. The Resend dashboard shows `wonow.company` as `Verified`; the domain's authoritative DNS contains the SPF, DKIM, and DMARC records that Resend instructs (verifiable with `dig TXT wonow.company` and `dig TXT resend._domainkey.wonow.company`).
**Plans**: TBD

### Phase 4: Auth URLs + Email Templates + Resend SMTP + DB Webhook
**Goal**: Cross-device authentication works end-to-end on the live domain — sign-up, sign-in, password reset, magic link (disabled but template installed), and invitation emails arrive from `noreply@wonow.company` via Resend, and the `subscriptions DELETE` database webhook hits the canonical URL with a verified signature.
**Depends on**: Phase 1 (real DB schema for users), Phase 3 (canonical host must be live before Site URL, Redirect URLs, and webhook URL can be set against it; Resend domain must be verified before SMTP sends will succeed).
**Requirements**: AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, ENV-04, SUPA-03, SUPA-04
**Success Criteria** (what must be TRUE):
  1. Supabase Auth Site URL equals `https://<canonical-host>` (matching AUTH-01); Redirect URLs include both `https://<canonical-host>/auth/callback**` and the Vercel preview wildcard `https://*-<project-slug>.vercel.app/auth/callback**`.
  2. All 6 `token_hash` email templates (`confirm-email.html`, `magic-link.html`, `reset-password.html`, `change-email-address.html`, `invite-user.html`, `otp.html`) from `apps/web/supabase/templates/` are installed in the Supabase Dashboard with PT-BR subject + body and zero residual `{{ .ConfirmationURL }}` PKCE references.
  3. A test sign-up email opened in a different browser than the one used to sign up completes the flow without PKCE failure and arrives from `noreply@wonow.company` via Resend SMTP (`smtp.resend.com`, port 465).
  4. `NEXT_PUBLIC_AUTH_PASSWORD=true` and `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` are set in Vercel Production + Preview; no OAuth provider is enabled in Supabase Auth Providers for this milestone.
  5. `SUPABASE_DB_WEBHOOK_SECRET` (generated via `openssl rand -base64 32`), `SUPABASE_SECRET_KEY`, and `RESEND_API_KEY` are present in Vercel Production + Preview, all marked sensitive, none tracked in Git; the Supabase database webhook for `public.subscriptions DELETE` is configured against `https://<canonical-host>/api/db/webhook` with header `X-Supabase-Event-Signature` and 5000ms timeout, and a manual trigger of the webhook from the Supabase Dashboard returns 2xx in the Vercel runtime log.
**Plans**: TBD

### Phase 5: Legal, Branding, Observability, Alerts
**Goal**: First external user encounters Wonow branding (no Makerkit residue), can read LGPD-compliant Privacy Policy + Terms of Service in PT-BR, and the team is alerted on production failures (build failures and DB webhook signature errors) via Vercel Observability + PostHog.
**Depends on**: Phase 4 (auth must work before user-visible legal/branding/observability matters operationally; PostHog product events depend on a real `auth.signed_in` flow; webhook alerts depend on the webhook existing).
**Requirements**: LEGAL-01, LEGAL-02, LEGAL-03, LEGAL-04, LEGAL-05, OBS-01, OBS-02, OBS-03, OBS-04, OBS-05
**Success Criteria** (what must be TRUE):
  1. `https://<canonical-host>/privacy` and `https://<canonical-host>/terms` render PT-BR LGPD-flavored Privacy Policy and Brazilian-jurisdiction Terms of Service (controller identification, legal bases, data subject rights, DPO contact, retention periods consistent with PLAT-06 / PLAT-07).
  2. The Wonow favicon and logo replace the Makerkit defaults in `apps/web/public/` and render correctly on both light and dark themes; the marketing FAQ and `apps/web/content/` blog/docs no longer contain Makerkit placeholder text (broken navigation paths return 404 or are hidden).
  3. Vercel Observability dashboard for the production project shows runtime logs and function metrics for the most recent deployment; PostHog wired via `@kit/analytics` receives at least one production `auth.signed_in` event with the project API key stored in Vercel env vars.
  4. A test error thrown from a production serverless function appears in PostHog error tracking within 5 minutes of being thrown.
  5. An alert exists for Vercel build failures on `main` (delivered to email or Slack) and an alert exists for Supabase DB webhook signature failures (Vercel runtime log filter on `/api/db/webhook` 401s/500s, or PostHog error rule on the same), both verified by triggering a deliberate failure once.
**Plans**: TBD
**UI hint**: yes

---

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Supabase Production Schema | 5/5 | Complete | 2026-04-14 |
| 2. Local Env Baseline + Vercel Project + Preview Pipeline | 6/6 | Complete | 2026-04-14 |
| 3. Custom Domain + Canonical Host + Resend DNS | 0/0 | Not started | - |
| 4. Auth URLs + Email Templates + Resend SMTP + DB Webhook | 0/0 | Not started | - |
| 5. Legal, Branding, Observability, Alerts | 0/0 | Not started | - |

---

## Coverage Map

Every v1.0 requirement maps to exactly one phase. Total: 33/33.

| Requirement | Phase |
|-------------|-------|
| SUPA-01 | Phase 1 |
| SUPA-02 | Phase 1 |
| SUPA-03 | Phase 4 |
| SUPA-04 | Phase 4 |
| SUPA-05 | Phase 1 |
| AUTH-01 | Phase 3 |
| AUTH-02 | Phase 4 |
| AUTH-03 | Phase 4 |
| AUTH-04 | Phase 4 |
| AUTH-05 | Phase 4 |
| AUTH-06 | Phase 3 |
| AUTH-07 | Phase 4 |
| ENV-01 | Phase 2 |
| ENV-02 | Phase 2 |
| ENV-03 | Phase 2 |
| ENV-04 | Phase 4 |
| ENV-05 | Phase 2 |
| DEPLOY-01 | Phase 2 |
| DEPLOY-02 | Phase 2 |
| DEPLOY-03 | Phase 2 |
| DEPLOY-04 | Phase 3 |
| DEPLOY-05 | Phase 3 |
| DEPLOY-06 | Phase 2 |
| LEGAL-01 | Phase 5 |
| LEGAL-02 | Phase 5 |
| LEGAL-03 | Phase 5 |
| LEGAL-04 | Phase 5 |
| LEGAL-05 | Phase 5 |
| OBS-01 | Phase 5 |
| OBS-02 | Phase 5 |
| OBS-03 | Phase 5 |
| OBS-04 | Phase 5 |
| OBS-05 | Phase 5 |

**Per-phase totals:**
- Phase 1: 3 (SUPA-01, SUPA-02, SUPA-05)
- Phase 2: 8 (ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06)
- Phase 3: 4 (AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05)
- Phase 4: 8 (AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, ENV-04, SUPA-03, SUPA-04)
- Phase 5: 10 (LEGAL-01..05, OBS-01..05)
- **Total:** 33

---

## Notes

- **Phase 3 prerequisite (user input):** apex vs `www` decision for `wonow.company` is currently in `.planning/STATE.md > Pending user inputs`. `/gsd-discuss-phase 3` should surface this before planning.
- **Phase 4 prerequisite:** Phase 3 must complete before Phase 4 success can be verified — Resend SMTP sends, Auth Redirect URLs, and the DB webhook all bind to the canonical `wonow.company` host.
- **ENV-04 placement:** The requirement covers three sensitive secrets (`SUPABASE_SECRET_KEY`, `SUPABASE_DB_WEBHOOK_SECRET`, `RESEND_API_KEY`). It is assigned to Phase 4 because that is the phase in which the webhook secret is generated and the Resend key is wired into Supabase Auth SMTP; Phase 2 still sets `SUPABASE_SECRET_KEY` correctly to enable the first build, but the formal closure of ENV-04 (all three sensitive, none in Git) belongs to Phase 4.
- **Granularity check:** 5 phases against 33 requirements respects `coarse` granularity while keeping each phase verifiable against a coherent capability boundary derived from the Makerkit checklist `docs/going-to-production/checklist.mdoc`.

---

*Roadmap created: 2026-04-13.*
