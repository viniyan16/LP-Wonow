---
gsd_state_version: 1.0
milestone: v1.0
milestone_name: milestone
status: executing
last_updated: "2026-04-14T20:15:00.000Z"
last_activity: 2026-04-14
progress:
  total_phases: 5
  completed_phases: 3
  total_plans: 12
  completed_plans: 12
  percent: 60
---

# Wonow — Planning State

**Last activity:** 2026-04-14 — Phase 3 (Custom Domain + Canonical Host + Resend DNS) closed retroactively (manual user execution); Phase 5 split via Decision C2 (LEGAL + branding deferred out of v1.0; OBS-01..05 promoted to standalone Phase 5.1). Artifacts: `03-CONTEXT.md`, `03-PLAN.md`, `03-PHASE_LOG.md`, `03-VERIFICATION.md`. Ready for `/gsd-discuss-phase 4`.

## Current Position

Phase: 04 (auth-urls-email-templates-resend-smtp-db-webhook) — NOT STARTED

- **Milestone:** v1.0 Go-Live Foundation
- **Phase:** 4 — Auth URLs + Email Templates + Resend SMTP + DB Webhook
- **Plan:** —
- **Status:** Phase 3 CLOSED. Run `/gsd-discuss-phase 4` (or continue `/gsd-autonomous`) to begin.
- **Resume file:** .planning/ROADMAP.md § Phase 4
- **Discuss mode:** `discuss` (per `.planning/config.json`) — each phase must start with `/gsd-discuss-phase` before planning.
- **Research mode:** this milestone skipped upfront research because `docs/going-to-production/` is treated as the canonical source.
- **Model profile:** `quality`.

## Accumulated Context

### Canonical sources

- `.planning/PROJECT.md` — product identity, layers, current build, key decisions, current milestone.
- `.planning/REQUIREMENTS.md` — module map and v1.0 Go-Live Foundation requirement IDs.
- `.planning/ROADMAP.md` — phase-by-phase plan for milestone v1.0 (5 phases + Phase 5.1, with Phase 5 deferred; 28/33 reqs active, 5/33 deferred).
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
- **Decision C2 (2026-04-14):** LEGAL-01..05 + branding (original Phase 5 success criteria 1, 2) are **deferred out of v1.0**. They ship in a follow-up hardening milestone. Rationale: no external users yet; Makerkit defaults are functional placeholders; v1.0 go-live is gated by infrastructure + auth + observability, not by Privacy/ToS/branding polish.

### Pending user inputs

- *(none open)* — Resend Dashboard prerequisite resolved on 2026-04-14 with the user adding `wonow.company` and Phase 3 closing.

### Resolved user inputs

- **2026-04-13 — Canonical host for `wonow.company` = apex (`wonow.company`)**. Rationale: shorter URL, modern SaaS B2B convention, better cross-subdomain cookie posture for later `app.wonow.company` / `api.wonow.company`. `www.wonow.company` serves a redirect to apex (Vercel default returns HTTP 307; ROADMAP literal said 301/308 — DIVERGENCIA-REFERENCIA recorded in `03-VERIFICATION.md`). This decision binds AUTH-01, DEPLOY-04, DEPLOY-05, and the value of `NEXT_PUBLIC_SITE_URL` (`https://wonow.company`, no trailing slash).
- **2026-04-14 — Decision C2: Phase 5 split.** OBS-01..05 promoted to **Phase 5.1** (active, ships in v1.0); LEGAL-01..05 + branding remain labelled **Phase 5** but are **deferred** out of v1.0. ROADMAP coverage map updated to reflect 28 active + 5 deferred = 33 total.
- **2026-04-14 — DMARC at apex omitted for v1.0**. Resend verification did not require it; deferred to a follow-up hardening milestone (`p=none` → `quarantine` → `reject` progression). Recorded in `03-CONTEXT.md § Decisions > Resend DNS Scope`.

### Verified Vercel state (2026-04-13, via CLI 48.9.0; refreshed 2026-04-14 via 51.1.0)

- Authenticated user: `luizaffonso-6549`.
- Active team scope: `Cube's Projects` (`spheres-projects-6c59afd1`, also known via API as `team_J4TSYrBcNDAVxwarp3E5KgEg`).
- Domains in team: `wonow.company` (registrar Vercel, nameservers Vercel, expires 2027-04-13) attached to project `wonow` as primary; `hi-cube.company` (unrelated).
- Project `wonow` (`prj_eyIT7jclg4MWCpfZYg5q8q9yPwVR`) live; latest production URL `https://wonow.company`; latest deploy `dpl_DhsD1qrGmbMDMrFogbkdSY19uUAF` (2026-04-14 13:48 BRT, status Ready).
- `wonow.company` DNS records (managed via Vercel nameservers): apex ALIAS to vercel-dns-016, `*` ALIAS, default CAA. Resend records added 2026-04-14 ~16:58 BRT: `resend._domainkey TXT` (DKIM), `send TXT` (SPF v=spf1 include:amazonses.com ~all), `send MX` (10 feedback-smtp.sa-east-1.amazonses.com).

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

### Verified Phase 3 state (2026-04-14)

- **Canonical host:** `https://wonow.company` returns `HTTP/2 200` with `strict-transport-security: max-age=63072000`. Latest production deploy aliased to apex.
- **Redirect:** `https://www.wonow.company` returns `HTTP/2 307` to `https://wonow.company/` (DIVERGENCIA-REFERENCIA: ROADMAP literal said 301/308; functional outcome equivalent).
- **Resend DNS:** DKIM at `resend._domainkey.wonow.company` resolves; SPF + MX at `send.wonow.company` resolve. Resend dashboard reports `wonow.company` as `Verified`.
- **DMARC at apex:** intentionally omitted (DIVERGENCIA-REFERENCIA; deferred).
- **Phase 3 status:** CLOSED on 2026-04-14. Canonical artifacts: `03-CONTEXT.md`, `03-PLAN.md`, `03-PHASE_LOG.md`, `03-VERIFICATION.md` under `.planning/phases/03-custom-domain-canonical-host-resend-dns/`.

## Milestone Progress

**v1.0 Go-Live Foundation — 3/5 active phases complete (Phase 5 deferred).**

| Phase | Requirements | Status |
|-------|--------------|--------|
| 1. Supabase Production Schema | SUPA-01, SUPA-02, SUPA-05 (3) | Complete |
| 2. Local Env Baseline + Vercel Project + Preview Pipeline | ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06 (8) | Complete |
| 3. Custom Domain + Canonical Host + Resend DNS | AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05 (4) | Complete (retroactive, 2026-04-14) |
| 4. Auth URLs + Email Templates + Resend SMTP + DB Webhook | AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, ENV-04, SUPA-03, SUPA-04 (8) | Not started |
| 5.1. Observability + Alerts (OBS-only) | OBS-01, OBS-02, OBS-03, OBS-04, OBS-05 (5) | Not started |
| 5. Legal + Branding | LEGAL-01..05 (5) | **Deferred (Decision C2)** |

Coverage: 28/33 active + 5/33 deferred = 33/33 total.

## Next Step

Run `/gsd-discuss-phase 4` (or continue `/gsd-autonomous`) for **Phase 4: Auth URLs + Email Templates + Resend SMTP + DB Webhook**. Phase 4 requirements: AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, ENV-04, SUPA-03, SUPA-04.

**Phase 4 known external dependencies (will surface during smart discuss / handle_blocker):**
1. Install 6 `token_hash` email templates via Supabase Dashboard (UI-only operation; templates exist locally under `apps/web/supabase/templates/`).
2. Generate `SUPABASE_DB_WEBHOOK_SECRET` via `openssl rand -base64 32` and store it sensitive in Vercel Production + Preview.
3. Wire Resend SMTP credentials in Supabase Auth Dashboard (`smtp.resend.com:465`, `noreply@wonow.company`).
4. Configure Supabase database webhook on `public.subscriptions DELETE` against `https://wonow.company/api/db/webhook` with `X-Supabase-Event-Signature` header and 5000ms timeout.
5. Cross-browser PKCE signup test (sign up in browser A, open confirmation email in browser B — confirms `token_hash` template flow works).

After Phase 4 closes, run **Phase 5.1** (Observability + Alerts, OBS-01..05). Phase 5 (LEGAL + branding) is deferred out of v1.0 per Decision C2.
