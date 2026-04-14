---
gsd_state_version: 1.0
milestone: v1.0
milestone_name: milestone
status: executing
last_updated: "2026-04-14T12:44:47.749Z"
last_activity: 2026-04-14
progress:
  total_phases: 5
  completed_phases: 1
  total_plans: 5
  completed_plans: 5
  percent: 20
---

# Wonow — Planning State

**Last activity:** 2026-04-14 — Phase 2 (Local Env Baseline + Vercel Project + Preview Pipeline) context gathered via interactive `/gsd-discuss-phase 2`. D-01..D-15 captured in `02-CONTEXT.md`. Ready for `/gsd-plan-phase 2`.

## Current Position

Phase: 02 (local-env-baseline-vercel-project-preview-pipeline) — DISCUSS COMPLETE

- **Milestone:** v1.0 Go-Live Foundation
- **Phase:** 2 — Local Env Baseline + Vercel Project + Preview Pipeline (context gathered)
- **Plan:** —
- **Status:** Phase 2 CONTEXT.md written; ready for `/gsd-plan-phase 2`.
- **Resume file:** .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md
- **Discuss mode:** `discuss` (per `.planning/config.json`) — each phase must start with `/gsd-discuss-phase` before planning.
- **Research mode:** this milestone skipped upfront research because `docs/going-to-production/` is treated as the canonical source.
- **Model profile:** `quality`.

## Accumulated Context

### Canonical sources

- `.planning/PROJECT.md` — product identity, layers, current build, key decisions, current milestone.
- `.planning/REQUIREMENTS.md` — module map and v1.0 Go-Live Foundation requirement IDs.
- `.planning/ROADMAP.md` — phase-by-phase plan for milestone v1.0 (5 phases, 33/33 reqs mapped).
- `.planning/research/` — domain research (from the initial project bootstrap; unchanged this milestone).
- `docs/going-to-production/` — Makerkit production checklist; canonical source for this milestone's implementation patterns.

### Confirmed environment inputs (2026-04-13)

- **Supabase cloud:** project `Wonow Project` (`oohqeuvglzsslflzkchr`, `sa-east-1`, Postgres 17.6, status `ACTIVE_HEALTHY`). GitHub branch-based migration integration reported as configured. Current state verified via MCP: 0 migrations applied, 0 tables in `public`/`kit`.
- **Vercel:** team `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`), 0 projects. No `.vercel/project.json` locally.
- **Domain:** `wonow.company` purchased; DNS configuration pending.
- **Resend:** account created with API key.
- **PostHog:** account created.
- **Local migrations ready to push:** 10 files under `apps/web/supabase/migrations/` (schema, RLS, MFA, OTP, triggers, invitations).
- **Local email templates ready to install:** 6 files under `apps/web/supabase/templates/` (confirm-email, magic-link, reset-password, change-email-address, invite-user, otp).

### Scope guarantees (do not reopen without user decision)

- Billing / Stripe is **out of scope** for v1.0.
- OAuth providers are **out of scope** for v1.0 (email+password only).
- Cloudflare Pages, Docker, and VPS deployment paths are **not supported** — stack is Vercel Pro.
- Product features from `MODULE 1-10` are **not in this milestone** — they ship after the platform is production-grade.

### Pending user inputs

- Error-tracking split between PostHog and Sentry — PostHog confirmed; Sentry only if PostHog error capture proves insufficient.
- Resend: add `wonow.company` in the Resend Dashboard before Phase 3 closure so DKIM values can be retrieved and written via `vercel dns add` (domain currently uses Vercel nameservers, so DNS is edited at Vercel, not at an external registrar).

### Resolved user inputs

- **2026-04-13 — Canonical host for `wonow.company` = apex (`wonow.company`)**. Rationale: shorter URL, modern SaaS B2B convention, better cross-subdomain cookie posture for later `app.wonow.company` / `api.wonow.company`. `www.wonow.company` will serve a 308 redirect to apex. This decision binds AUTH-01, DEPLOY-04, DEPLOY-05, and the value of `NEXT_PUBLIC_SITE_URL` (`https://wonow.company`, no trailing slash).

### Verified Vercel state (2026-04-13, via CLI 48.9.0)

- Authenticated user: `luizaffonso-6549`.
- Active team scope: `Cube's Projects` (`spheres-projects-6c59afd1`, also known via API as `team_J4TSYrBcNDAVxwarp3E5KgEg`).
- Domains in team: `wonow.company` (registrar Vercel, nameservers Vercel, expires 2027-04-13) and `hi-cube.company` (unrelated).
- Projects in team: 0. `vercel link` still pending until Phase 2.
- Because the domain uses Vercel nameservers, attaching it to a Vercel project in Phase 3 will auto-configure the A / CNAME records. Only SPF / DKIM / DMARC (Resend) need manual `vercel dns add` entries.

### Verified Supabase state (2026-04-14, via MCP)

- **Migrations applied:** 10 (matches the 10 local files under `apps/web/supabase/migrations/`). Versions: `20221215192558_schema`, `20240319163440_roles-seed`, `20241007151024_delete-team-account`, `20250301095452_one-time-tokens`, `20250302043537_mfa-rls-super-admin`, `20250304104340_set-otp-search-path`, `20250917024249_triggers`, `20251024141215_optimize-verify-nonce-performance`, `20260107093634_secure-invitations-function`, `20260108114816_create-team-with-slug`.
- **Applied via:** D-02 GitHub integration deploy-on-push — transport fired on CI commits to `main` (`de39d735` 2026-04-13 22:05 -0300, `eaca81dd` 2026-04-14 07:41 -0300) after the working_directory fix (`.` → `apps/web`) on 2026-04-13.
- **Tables:** 13 `public.*` tables with RLS enabled (`accounts`, `accounts_memberships`, `subscriptions`, `subscription_items`, `billing_customers`, `invitations`, `roles` [2 rows], `role_permissions` [7 rows], `nonces`, `notifications`, `orders`, `order_items`, `config` [1 row]). `kit` schema exists (function-only — 0 tables in this Makerkit version; role tables live in `public`).
- **Seed:** `public.roles` returns `[{owner, h=1}, {member, h=2}]` — matches `20240319163440_roles-seed.sql`.
- **Policies:** 36 RLS policies across `public`; zero tables with `policy_count=0`.
- **Triggers:** 26 BEFORE triggers across 8 `public.*` tables (accounts, accounts_memberships, invitations, notifications, order_items, orders, subscription_items, subscriptions).
- **Security advisors:** `get_advisors type=security` returned `lints: []` (0 outstanding) — SUPA-05 closed via D-08(a).
- **Phase 1 status:** CLOSED on 2026-04-14. Canonical artifacts: `01-PHASE_LOG.md`, `01-VERIFICATION.md`, `01-ADVISOR_TRIAGE.md` under `.planning/phases/01-supabase-production-schema/`.
- **DIVERGENCIA-REFERENCIA:** ROADMAP Phase 1 criterion 2 references "kit schema tables"; current Makerkit version places role tables in `public`. Not remediated in ROADMAP.md (criteria frozen for milestone); evidence logged in `01-VERIFICATION.md` and `01-PHASE_LOG.md § Closure`.

## Milestone Progress

**v1.0 Go-Live Foundation — 1/5 phases complete.**

| Phase | Requirements | Status |
|-------|--------------|--------|
| 1. Supabase Production Schema | SUPA-01, SUPA-02, SUPA-05 (3) | Complete |
| 2. Local Env Baseline + Vercel Project + Preview Pipeline | ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06 (8) | Not started |
| 3. Custom Domain + Canonical Host + Resend DNS | AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05 (4) | Not started |
| 4. Auth URLs + Email Templates + Resend SMTP + DB Webhook | AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, ENV-04, SUPA-03, SUPA-04 (8) | Not started |
| 5. Legal, Branding, Observability, Alerts | LEGAL-01..05, OBS-01..05 (10) | Not started |

Coverage: 33/33.

## Next Step

Run `/gsd-plan-phase 2` to produce the executable plan for Phase 2 based on `02-CONTEXT.md`. Phase 2 requirements: ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06. Context captures 15 locked decisions (D-01..D-15) covering env generation path (hand-craft against Makerkit docs — `pnpm turbo gen env` generator is missing, DIVERGENCIA-REFERENCIA logged), billing skip with Stripe test-mode placeholders, Preview = same production Supabase project, Phase-2 branding fill using `apps/web/public/images/wonow-logo.jpg`, `vercel.json` regions `gru1`, and first deploy on Vercel auto-generated host.
