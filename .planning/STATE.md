# Wonow — Planning State

**Last activity:** 2026-04-13 — Milestone v1.0 Go-Live Foundation roadmap created (5 phases, 33/33 requirements mapped).

## Current Position

- **Milestone:** v1.0 Go-Live Foundation
- **Phase:** Not started (roadmap defined, awaiting `/gsd-discuss-phase 1`)
- **Plan:** —
- **Status:** Roadmap approved, ready to discuss Phase 1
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

- Canonical host for `wonow.company` (apex `wonow.company` vs `www.wonow.company`) — needs decision before Phase 3 (DNS + Vercel custom domain + Supabase Site URL).
- Error-tracking split between PostHog and Sentry — PostHog confirmed; Sentry only if PostHog error capture proves insufficient.

## Milestone Progress

**v1.0 Go-Live Foundation — roadmap defined, 0/5 phases complete.**

| Phase | Requirements | Status |
|-------|--------------|--------|
| 1. Supabase Production Schema | SUPA-01, SUPA-02, SUPA-05 (3) | Not started |
| 2. Local Env Baseline + Vercel Project + Preview Pipeline | ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06 (8) | Not started |
| 3. Custom Domain + Canonical Host + Resend DNS | AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05 (4) | Not started |
| 4. Auth URLs + Email Templates + Resend SMTP + DB Webhook | AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, ENV-04, SUPA-03, SUPA-04 (8) | Not started |
| 5. Legal, Branding, Observability, Alerts | LEGAL-01..05, OBS-01..05 (10) | Not started |

Coverage: 33/33.

## Next Step

Run `/gsd-discuss-phase 1` to start Phase 1 (Supabase Production Schema). Phase 3 cannot start until the apex-vs-`www` decision is recorded — surface that question during Phase 1 or Phase 2 discussion so it lands before Phase 3 planning.
