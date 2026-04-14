# Phase 4: Auth URLs + Email Templates + Resend SMTP + DB Webhook — Context

**Gathered:** 2026-04-14
**Status:** Ready for planning
**Mode:** Autonomous smart-discuss (4 grey areas, all recommended answers accepted by user)

<domain>
## Phase Boundary

Cross-device authentication works end-to-end on `https://wonow.company` — sign-up, sign-in, password reset (UI), magic link (template installed but disabled by env flag), and invitation emails arrive from `noreply@wonow.company` via Resend SMTP, and the `subscriptions DELETE` Supabase database webhook hits the canonical URL with a verified `X-Supabase-Event-Signature`.

The phase covers four operational surfaces:
1. **Supabase Auth Dashboard:** Site URL, Redirect URLs, Resend SMTP credentials.
2. **Supabase Auth Templates:** install the 6 `token_hash` templates from `apps/web/supabase/templates/` with PT-BR copy.
3. **Vercel env vars:** `SUPABASE_DB_WEBHOOK_SECRET`, `NEXT_PUBLIC_AUTH_PASSWORD=true`, `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` in Production + Preview.
4. **Supabase Database Webhook:** `public.subscriptions DELETE` → `https://wonow.company/api/db/webhook` with the secret header.

</domain>

<decisions>
## Implementation Decisions

### Dashboard Operations Split — Runbook + user executes
- Claude generates `04-RUNBOOK.md` with click-by-click steps and exact copy-paste values for each Supabase Dashboard operation (5 operations: Site URL, Redirect URLs, 6 templates, Resend SMTP, DB webhook).
- User executes the runbook in the Supabase Dashboard.
- Claude validates each step **after execution** using whatever surface is available:
  - `curl -I` against Auth callback paths to confirm Site URL.
  - Send a test email via Auth → confirm via Resend dashboard logs (or by triggering a sign-up).
  - Trigger the DB webhook from the Supabase Dashboard "Test" button — expect 2xx in `vercel logs` for `/api/db/webhook`.
- **Rationale:** Supabase Management API is incomplete for Auth Dashboard config in 2026 (no `auth.config` write, no template-upload endpoint); attempting half via API and half via Dashboard would split the audit trail. Single-surface (Dashboard) execution + validation keeps `04-PHASE_LOG.md` coherent.

### Webhook Secret Generation Policy — Generate once, rotate on demand
- Generate `SUPABASE_DB_WEBHOOK_SECRET` via `openssl rand -base64 32`.
- Store sensitive in Vercel Production + Preview (mark as Sensitive).
- Same value goes into the Supabase DB Webhook config (Header: `X-Supabase-Event-Signature`).
- Rotation procedure documented in `docs/engineering/secrets-management.md` (no automatic cron; rotation is a manual quarterly review or after a suspected exposure).
- **Not selected:** Vercel Cron 90d auto-rotation (over-engineering for v1.0); `vercel env add` interactive (loses ability to script the same secret into Supabase Dashboard simultaneously).

### Magic Link — Env flag only (no code removal)
- `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` in Vercel Production + Preview is the single source of truth for whether magic-link UI renders.
- Makerkit's auth components already gate magic-link UI on this flag (verified during scout: `apps/web/app/auth/sign-in/...`).
- The `magic-link.html` template is **still installed** per ROADMAP literal Success Criterion 2 (all 6 templates), so flipping the flag in a future milestone does not require a template-install round-trip.
- **Not selected:** Hardcoded UI removal (defense-in-depth was deemed unnecessary given Makerkit's existing flag gating); Skipping template install (would diverge from ROADMAP literal).

### Closure Gate — Cross-browser PKCE test BLOCKS closure
- Success Criterion 3 (test sign-up email opened in a different browser without PKCE failure) is treated as a hard gate for Phase 4.
- Execution path: Claude uses the gstack `/browse` skill to (a) sign up in browser session A, (b) open the confirmation email in browser session B, (c) confirm the link succeeds and the user lands signed-in. Evidence captured as a screenshot + Vercel runtime log line in `04-VERIFICATION.md`.
- If the test fails: route to `handle_blocker` per autonomous workflow. Likely failure modes documented (template still has `{{ .ConfirmationURL }}` PKCE artifact; Site URL mismatch; Redirect URL whitelist gap).
- **Not selected:** Defer to Phase 5.1 launch checklist (would close Phase 4 with unverified email flow — too risky for go-live foundation); User runs manually post-closure (loses autonomous-mode evidence trail).

### Carried-forward decisions (from prior phases)
- **Canonical host = apex `https://wonow.company`** (Phase 3, STATE.md). Binds Site URL, all Redirect URLs (`https://wonow.company/auth/callback**`), webhook URL (`https://wonow.company/api/db/webhook`), and `noreply@wonow.company` as the from-address.
- **Resend domain `wonow.company` Verified** (Phase 3). SMTP host `smtp.resend.com`, port 465, user `resend`, password = `RESEND_API_KEY` (already in Vercel Production).
- **PT-BR is the sole locale** for v1.0 templates (`apps/web/supabase/templates/*.html` already PT-BR per inspection).
- **Teams-only product posture** (`NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true`, Phase 2 baseline). Invitation template is required; OAuth providers stay disabled.

### Claude's Discretion
- Naming / location of `04-RUNBOOK.md` (will land alongside other Phase 4 artifacts).
- Format of validation evidence in `04-VERIFICATION.md` (curl output blocks vs tables; will follow Phase 2/3 style).
- Whether to commit the runbook in a separate atomic commit from the env/code changes (will follow Phase 2/3 pattern: one commit per logical unit).

</decisions>

<code_context>
## Existing Code Insights

### Reusable Assets
- **DB webhook handler exists:** `apps/web/app/api/db/webhook/route.ts` — already wires `getDatabaseWebhookHandlerService()` from `@kit/database-webhooks` with `enhanceRouteHandler`, validates `X-Supabase-Event-Signature` header. No code change required for the route.
- **Email templates ready:** `apps/web/supabase/templates/{confirm-email,magic-link,reset-password,change-email-address,invite-user,otp}.html` — all 6 files present, PT-BR by inspection.
- **Mailer wiring:** `MAILER_PROVIDER` already set in Vercel Production (likely `resend`); `RESEND_API_KEY` already present.
- **Auth flag plumbing:** Makerkit reads `NEXT_PUBLIC_AUTH_PASSWORD` and `NEXT_PUBLIC_AUTH_MAGIC_LINK` from env (Zod-validated). Adding values to Vercel is sufficient — no app code change to enable/disable methods.

### Established Patterns
- **Server-side webhook validation:** Makerkit's `database-webhooks` package uses constant-time signature comparison; Phase 4 only needs to set the secret in both Supabase and Vercel.
- **Env var management:** Phase 2 baseline established `.env.production` is a stub (real values in Vercel) with comments. Phase 4 follows same pattern: add new keys to `.env.production` as documentation, real secrets via `vercel env add`.
- **Verification style:** Phase 2/3 closure used literal evidence blocks (`vercel inspect`, `curl -I`, `dig`) tied to each ROADMAP Success Criterion. Phase 4 follows the same template.

### Integration Points
- **Vercel env scope:** new vars must land in Production AND Preview (per Success Criterion 4 — Preview deployments must reflect production-like auth config minus webhook traffic).
- **Supabase DB Webhook → Vercel runtime log** is the closure feedback loop. `vercel logs` filtered to `/api/db/webhook` is the single source of truth for "webhook works".
- **Cross-browser PKCE test → /browse skill:** the gstack `/browse` skill (per `~/.claude/CLAUDE.md`) is the canonical interactive browser surface; we do not call `mcp__claude-in-chrome__*` directly.

### Constraints inherited from earlier phases
- `apps/web/vercel.json` pins `gru1` region (Phase 2) — no change.
- `NEXT_PUBLIC_SITE_URL=https://wonow.company` (Phase 2 + Phase 3) — no trailing slash, no change.
- Stripe is out of scope for v1.0; `STRIPE_*` vars are dormant. The `subscriptions DELETE` webhook still wires (table exists from Phase 1 migration), but the `subscriptions` table will not receive real Stripe events in v1.0 — webhook test triggers via Supabase Dashboard "Test" button instead.

</code_context>

<specifics>
## Specific Ideas

- Use the gstack `/browse` skill for the cross-browser PKCE test (NOT direct Chrome MCP — per project CLAUDE.md `Browser Tooling Canon`).
- Generate `SUPABASE_DB_WEBHOOK_SECRET` once with `openssl rand -base64 32`, write it to a tempfile, paste into `vercel env add` for Production + Preview, then paste the same value into the Supabase DB Webhook config in the runbook step.
- Validation order in `04-VERIFICATION.md`: AUTH-01 → AUTH-02 → SUPA-03 (templates installed) → AUTH-06 (Resend SMTP wired) → AUTH-03/04/05/07 (cross-browser PKCE test, single evidence block) → ENV-04 (env vars present + sensitive) → SUPA-04 (DB webhook 2xx).

</specifics>

<canonical_refs>
## Canonical References

- `.planning/ROADMAP.md` § Phase 4 (success criteria 1-5).
- `.planning/REQUIREMENTS.md` AUTH-02..05, AUTH-07, ENV-04, SUPA-03, SUPA-04.
- `.planning/STATE.md` § Verified Phase 3 state (canonical host + Resend DNS evidence consumed by Phase 4).
- `docs/going-to-production/email-providers.mdoc` (Makerkit canonical for Resend SMTP wiring — to be re-read during planning).
- `docs/going-to-production/database-webhooks.mdoc` (Makerkit canonical for Supabase DB webhook wiring — to be re-read during planning).
- `docs/going-to-production/checklist.mdoc` (Makerkit production checklist — overall Phase 4 source).
- `docs/engineering/secrets-management.md` (existing secrets policy; Phase 4 will add the rotation procedure for `SUPABASE_DB_WEBHOOK_SECRET`).
- `apps/web/app/api/db/webhook/route.ts` (existing handler — no code change anticipated).
- `apps/web/supabase/templates/*.html` (6 PT-BR templates ready to install).

</canonical_refs>

<deferred>
## Deferred Ideas

- **Webhook secret auto-rotation cron** — considered (90-day rotation via Vercel Cron); rejected for v1.0 as over-engineering. Can be added in a follow-up hardening milestone if SOC2 / LGPD audit demands it.
- **Hardcoded magic-link UI removal** — considered as defense-in-depth; rejected because Makerkit's flag-gated UI already covers the threat model. Reopen only if a security audit flags `NEXT_PUBLIC_AUTH_MAGIC_LINK` as exploitable via env tampering.
- **Supabase Management API path for Auth config** — considered; rejected because the v1 Mgmt API does not cover all of `auth.config` writes nor template uploads. Re-evaluate when Supabase ships a complete Mgmt API for Auth (likely 2027).
- **Multi-locale email templates** — out of scope; Wonow v1.0 is PT-BR only.
- **Stripe webhook live test** — out of scope (Stripe deferred). The `subscriptions DELETE` webhook is wired, but its triggering surface (Stripe billing portal cancellation) is not.

</deferred>
