# Roadmap: Wonow Milestone v1.0 Go-Live Foundation

**Defined:** 2026-04-13
**Milestone goal:** Make the supplier-first slice deployable to production on Vercel + Supabase Cloud, with reliable authentication emails, Zod-validated environment variables, custom domain `wonow.company`, and baseline observability — following the canonical Makerkit checklist in `docs/going-to-production/`.

**Granularity:** `coarse` (per `.planning/config.json`).
**Discuss mode:** `discuss` (each phase starts with `/gsd-discuss-phase` before `/gsd-plan-phase`).
**Coverage:** 29/34 v1.0 requirements mapped for active execution (SUPA 5 + AUTH 8 + ENV 5 + DEPLOY 6 + OBS 5). AUTH-08 (invite-only signup lockdown, Phase 4) added 2026-04-14. `LEGAL-01..05` (5 requirements) are **deferred** with Phase 5 and excluded from the go-live cutoff. See Decision C2 in `.planning/STATE.md`. Total coverage 34/34 remains traceable below (deferred rows call out Phase 5).

**Out of scope (reaffirmed):** billing / Stripe, OAuth providers, Cloudflare / Docker / VPS deploy paths, product features inside `MODULE 1-10`.

**Scope change (2026-04-14, Decision C2):** Phase 5 was split. The Observability + Alerts slice (OBS-01..05) was promoted to a standalone **Phase 5.1** that ships inside v1.0. The Legal (LEGAL-01..05) + Branding slice remains labelled "Phase 5" but is **deferred** — it ships in a follow-up hardening milestone. The deferred Phase 5 is kept visible in this ROADMAP so coverage remains traceable; its phase directory is not created and its plans are not executed inside v1.0.

---

## Phases

- [x] **Phase 1: Supabase Production Schema** — Push the 10 local migrations to project `oohqeuvglzsslflzkchr`, verify tables + RLS, clear security advisors.
- [x] **Phase 2: Local Env Baseline + Vercel Project + Preview Pipeline** — Generate Zod-validated env vars locally, create the Vercel project under `Cube's Projects`, ship the first successful Production + Preview build on the auto-generated Vercel host.
- [x] **Phase 3: Custom Domain + Canonical Host + Resend DNS** — Decide apex vs `www`, point `wonow.company` DNS at Vercel, issue SSL, enforce canonical redirect, verify Resend domain. **Closed retroactively on 2026-04-14 (manual execution by user).**
- [~] **Phase 4: Auth URLs + Email Templates + Resend SMTP + DB Webhook + Invite-only Lockdown (AUTH-08)** — Wire Supabase Site URL + Redirect URLs to the live domain, install the 6 `token_hash` templates, enable Resend SMTP, lock auth to email+password, configure the `subscriptions DELETE` DB webhook against the canonical URL, enforce invite-only signup via `disable_signup=true` + UI redirect. **In progress (verification pending).**
- [~] **Phase 5.1: Observability + Alerts (OBS-only)** — Enable Vercel Observability + PostHog via `@kit/analytics`, verify production `auth.signed_in` capture, confirm error tracking surfaces a test exception, wire build-failure + webhook-failure alerts. **In progress (verification pending).**
- [~] **Phase 5 (DEFERRED): Legal + Branding** — Publish LGPD-flavored Privacy Policy + ToS, replace Makerkit branding/placeholder content. **Deferred out of v1.0 (Decision C2, 2026-04-14).** Ships in a follow-up hardening milestone.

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
**Plans**:
  - [x] 02-00-preflight-PLAN.md — retroactive preflight evidence (Vercel / Supabase / repo).
  - [x] 02-01-env-baseline-PLAN.md — Zod-validated `.env.local` reconciled with `docs/going-to-production/production-environment-variables.mdoc` (hand-craft path per D-01).
  - [x] 02-02-vercel-project-PLAN.md — Vercel project `wonow` created under `Cube's Projects` with framework/root/install/build/region settings.
  - [x] 02-03-preview-pipeline-PLAN.md — first Production build green on auto-generated host; Preview deployment validated on PR.
  - [x] 02-04-header-logo-swap-PLAN.md — Wonow logo + canonical copy swap for the live marketing landing.
  - [x] 02-05-phase-log-closure-PLAN.md — retroactive closure (C1) with `02-PHASE_LOG.md`, `02-VERIFICATION.md`, `02-SECURITY-BASELINE.md`.
**UI hint**: yes

### Phase 3: Custom Domain + Canonical Host + Resend DNS
**Goal**: `https://wonow.company` (or `https://www.wonow.company`, per the chosen canonical) serves the Vercel project with valid SSL and an enforced canonical redirect; Resend reports `wonow.company` as a verified sending domain.
**Depends on**: Phase 2 (Vercel project must exist before a custom domain can be attached; preview pipeline confirms env baseline). Also requires the user-input decision on apex vs `www` recorded in `.planning/STATE.md > Pending user inputs`.
**Requirements**: AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05
**Success Criteria** (what must be TRUE):
  1. Apex vs `www` decision for `wonow.company` is recorded in the phase log and the chosen host is configured as the Vercel project's primary domain.
  2. `https://<canonical-host>` serves the Vercel project with a valid SSL certificate (browser shows no warning) and the non-canonical variant returns a 301/308 redirect to the canonical host (verifiable with `curl -I`).
  3. The Resend dashboard shows `wonow.company` as `Verified`; the domain's authoritative DNS contains the SPF, DKIM, and DMARC records that Resend instructs (verifiable with `dig TXT wonow.company` and `dig TXT resend._domainkey.wonow.company`).
**Plans**:
  - [x] 03-PLAN.md — retroactive closure (manual execution by user on 2026-04-13/14); `03-CONTEXT.md`, `03-PHASE_LOG.md`, `03-VERIFICATION.md` landed on 2026-04-14.
**Divergências preserved in `03-VERIFICATION.md`:** redirect returns HTTP 307 (Vercel default) instead of 301/308; DMARC omitted at apex (Resend verification did not require it; deferred to a later hardening milestone).

### Phase 4: Auth URLs + Email Templates + Resend SMTP + DB Webhook
**Goal**: Cross-device authentication works end-to-end on the live domain — sign-up, sign-in, password reset, magic link (disabled but template installed), and invitation emails arrive from `noreply@wonow.company` via Resend, and the `subscriptions DELETE` database webhook hits the canonical URL with a verified signature.
**Depends on**: Phase 1 (real DB schema for users), Phase 3 (canonical host must be live before Site URL, Redirect URLs, and webhook URL can be set against it; Resend domain must be verified before SMTP sends will succeed).
**Requirements**: AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, AUTH-08, ENV-04, SUPA-03, SUPA-04
**Success Criteria** (what must be TRUE):
  1. Supabase Auth Site URL equals `https://<canonical-host>` (matching AUTH-01); Redirect URLs include both `https://<canonical-host>/auth/callback**` and the Vercel preview wildcard `https://*-<project-slug>.vercel.app/auth/callback**`.
  2. All 6 `token_hash` email templates (`confirm-email.html`, `magic-link.html`, `reset-password.html`, `change-email-address.html`, `invite-user.html`, `otp.html`) from `apps/web/supabase/templates/` are installed in the Supabase Dashboard with PT-BR subject + body and zero residual `{{ .ConfirmationURL }}` PKCE references.
  3. A test sign-up email opened in a different browser than the one used to sign up completes the flow without PKCE failure and arrives from `noreply@wonow.company` via Resend SMTP (`smtp.resend.com`, port 465).
  4. `NEXT_PUBLIC_AUTH_PASSWORD=true` and `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` are set in Vercel Production + Preview; no OAuth provider is enabled in Supabase Auth Providers for this milestone.
  5. `SUPABASE_DB_WEBHOOK_SECRET` (generated via `openssl rand -base64 32`), `SUPABASE_SECRET_KEY`, and `RESEND_API_KEY` are present in Vercel Production + Preview, all marked sensitive, none tracked in Git; the Supabase database webhook for `public.subscriptions DELETE` is configured against `https://<canonical-host>/api/db/webhook` with header `X-Supabase-Event-Signature` and 5000ms timeout, and a manual trigger of the webhook from the Supabase Dashboard returns 2xx in the Vercel runtime log.
  6. Invite-only signup lockdown (AUTH-08) enforced on both layers: Supabase Auth `disable_signup=true` via Management API causes `POST /auth/v1/signup` to return 422 for any caller without service-role key; `apps/web/app/[locale]/auth/sign-up/page.tsx` requires `invite_token` in `searchParams` and redirects to `pathsConfig.auth.signIn` when absent; `apps/web/app/[locale]/auth/sign-in/page.tsx` hides the "create account" CTA. Admin invite path (`auth.admin.inviteUserByEmail()` via `createTeamAccountsApi`) remains functional because it uses the service-role admin endpoint.
**Plans**: TBD

### Phase 5.1: Observability + Alerts (OBS-only)
**Goal**: The team is alerted on production failures via Vercel Observability + PostHog. A first production `auth.signed_in` event lands in PostHog, a deliberate serverless error surfaces in PostHog error tracking within 5 minutes, build-failure alerts fire on `main`, and webhook-failure alerts fire when `/api/db/webhook` returns 401/500.
**Depends on**: Phase 4 (PostHog product events depend on a real `auth.signed_in` flow; webhook alerts depend on the webhook existing).
**Requirements**: OBS-01, OBS-02, OBS-03, OBS-04, OBS-05
**Success Criteria** (what must be TRUE):
  1. Vercel Observability dashboard for the production project shows runtime logs and function metrics for the most recent deployment.
  2. PostHog wired via `@kit/analytics` receives at least one production `auth.signed_in` event with the project API key stored in Vercel env vars (`NEXT_PUBLIC_POSTHOG_KEY` + `NEXT_PUBLIC_POSTHOG_HOST`, no trailing slash).
  3. A test error thrown from a production serverless function appears in PostHog error tracking within 5 minutes of being thrown.
  4. An alert exists for Vercel build failures on `main` (delivered to email or Slack), verified by triggering a deliberate failure once.
  5. An alert exists for Supabase DB webhook signature failures (Vercel runtime log filter on `/api/db/webhook` 401s/500s, or PostHog error rule on the same), verified by triggering a deliberate failure once.
**Plans**: TBD
**Origin**: Created by Decision C2 (2026-04-14) when Phase 5 was split. Inherits success criteria 3, 4, 5 from original Phase 5 ROADMAP (mapped to 1-2, 3, 4-5 here for OBS-only clarity).

### Phase 5: Legal + Branding (DEFERRED out of v1.0)
**Status**: **Deferred** (Decision C2, 2026-04-14). Not executed inside v1.0; preserved here so coverage remains traceable. Scope will move to a follow-up hardening milestone once operational feedback on v1.0 is in.
**Goal (original)**: First external user encounters Wonow branding (no Makerkit residue), can read LGPD-compliant Privacy Policy + Terms of Service in PT-BR.
**Depends on**: Phase 4 (auth must work before user-visible legal/branding matters operationally).
**Requirements**: LEGAL-01, LEGAL-02, LEGAL-03, LEGAL-04, LEGAL-05 + branding (captured in original success criteria 1, 2 below).
**Success Criteria (original, for follow-up milestone reference)**:
  1. `https://<canonical-host>/privacy` and `https://<canonical-host>/terms` render PT-BR LGPD-flavored Privacy Policy and Brazilian-jurisdiction Terms of Service (controller identification, legal bases, data subject rights, DPO contact, retention periods consistent with PLAT-06 / PLAT-07).
  2. The Wonow favicon and logo replace the Makerkit defaults in `apps/web/public/` and render correctly on both light and dark themes; the marketing FAQ and `apps/web/content/` blog/docs no longer contain Makerkit placeholder text (broken navigation paths return 404 or are hidden).
**Plans**: N/A — deferred.
**UI hint**: yes (applies when phase resumes in the follow-up milestone).

---

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Supabase Production Schema | 5/5 | Complete | 2026-04-14 |
| 2. Local Env Baseline + Vercel Project + Preview Pipeline | 6/6 | Complete | 2026-04-14 |
| 3. Custom Domain + Canonical Host + Resend DNS | 1/1 | Complete (retroactive) | 2026-04-14 |
| 4. Auth URLs + Email Templates + Resend SMTP + DB Webhook | 0/0 | In progress (verification pending) | - |
| 5.1. Observability + Alerts (OBS-only) | 0/0 | In progress (verification pending) | - |
| 5. Legal + Branding | — | **Deferred out of v1.0 (Decision C2)** | - |

---

## Coverage Map

Every v1.0 requirement maps to exactly one phase. Total: 34/34 (29 active + 5 deferred).

| Requirement | Phase | Status |
|-------------|-------|--------|
| SUPA-01 | Phase 1 | Active |
| SUPA-02 | Phase 1 | Active |
| SUPA-03 | Phase 4 | Active |
| SUPA-04 | Phase 4 | Active |
| SUPA-05 | Phase 1 | Active |
| AUTH-01 | Phase 3 | Active |
| AUTH-02 | Phase 4 | Active |
| AUTH-03 | Phase 4 | Active |
| AUTH-04 | Phase 4 | Active |
| AUTH-05 | Phase 4 | Active |
| AUTH-06 | Phase 3 | Active |
| AUTH-07 | Phase 4 | Active |
| AUTH-08 | Phase 4 | Active |
| ENV-01 | Phase 2 | Active |
| ENV-02 | Phase 2 | Active |
| ENV-03 | Phase 2 | Active |
| ENV-04 | Phase 4 | Active |
| ENV-05 | Phase 2 | Active |
| DEPLOY-01 | Phase 2 | Active |
| DEPLOY-02 | Phase 2 | Active |
| DEPLOY-03 | Phase 2 | Active |
| DEPLOY-04 | Phase 3 | Active |
| DEPLOY-05 | Phase 3 | Active |
| DEPLOY-06 | Phase 2 | Active |
| LEGAL-01 | Phase 5 | **Deferred** |
| LEGAL-02 | Phase 5 | **Deferred** |
| LEGAL-03 | Phase 5 | **Deferred** |
| LEGAL-04 | Phase 5 | **Deferred** |
| LEGAL-05 | Phase 5 | **Deferred** |
| OBS-01 | Phase 5.1 | Active |
| OBS-02 | Phase 5.1 | Active |
| OBS-03 | Phase 5.1 | Active |
| OBS-04 | Phase 5.1 | Active |
| OBS-05 | Phase 5.1 | Active |

**Per-phase totals (active execution):**
- Phase 1: 3 (SUPA-01, SUPA-02, SUPA-05)
- Phase 2: 8 (ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06)
- Phase 3: 4 (AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05)
- Phase 4: 9 (AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, AUTH-08, ENV-04, SUPA-03, SUPA-04)
- Phase 5.1: 5 (OBS-01..05)
- **Active total:** 29
- Phase 5 (deferred): 5 (LEGAL-01..05)
- **Grand total:** 34

---

## Notes

- **Phase 3 closure (2026-04-14):** apex was chosen as canonical (`https://wonow.company`); the `www` variant returns 307 to apex (DIVERGENCIA-REFERENCIA: ROADMAP literal said 301/308; functional outcome equivalent). Resend domain verified via DKIM (`resend._domainkey.wonow.company`) + SPF + MX (`send.wonow.company`); DMARC at apex intentionally omitted for v1.0 (deferred to a follow-up hardening milestone). Full evidence in `phases/03-custom-domain-canonical-host-resend-dns/03-VERIFICATION.md`.
- **Phase 4 prerequisite:** Phase 3 is closed (Resend SMTP `noreply@wonow.company` ready to wire; canonical host live for Site URL, Redirect URLs, and the DB webhook URL).
- **ENV-04 placement:** The requirement covers three sensitive secrets (`SUPABASE_SECRET_KEY`, `SUPABASE_DB_WEBHOOK_SECRET`, `RESEND_API_KEY`). It is assigned to Phase 4 because that is the phase in which the webhook secret is generated and the Resend key is wired into Supabase Auth SMTP; Phase 2 still sets `SUPABASE_SECRET_KEY` correctly to enable the first build, but the formal closure of ENV-04 (all three sensitive, none in Git) belongs to Phase 4.
- **Phase 5 split (Decision C2, 2026-04-14):** original Phase 5 covered LEGAL-01..05 (Privacy + ToS), branding (Wonow logo/favicon/copy), and OBS-01..05 (PostHog + Vercel Observability + alerts). After v1.0 mid-milestone review, LEGAL + branding were judged not to gate go-live (no external users yet; Makerkit defaults are functional placeholders); OBS was judged critical for safe go-live (no production telemetry today). LEGAL + branding are deferred to a follow-up hardening milestone; OBS-01..05 ships as **Phase 5.1** inside v1.0. Phase 5 row remains visible (status: Deferred) so coverage stays traceable at 33/33.
- **Granularity check:** 5 phases (now 5 + 5.1, with 5 deferred) against 33 requirements respects `coarse` granularity while keeping each phase verifiable against a coherent capability boundary derived from the Makerkit checklist `docs/going-to-production/checklist.mdoc`.

---

*Roadmap created: 2026-04-13. Updated 2026-04-14 (Phase 3 retroactive closure + Decision C2 Phase 5 split + AUTH-08 added + Phase 4/5.1 marked in-progress with verification pending).*
