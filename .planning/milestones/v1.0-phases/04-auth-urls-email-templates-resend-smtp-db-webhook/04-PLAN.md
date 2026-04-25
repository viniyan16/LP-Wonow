# Phase 4 Plan — Auth URLs + Email Templates + Resend SMTP + DB Webhook

**Mode:** Manual execution (per Decision in `04-CONTEXT.md` — runbook + user executes Dashboard ops; Claude validates after).
**Status:** Pending user execution of `04-RUNBOOK.md`.
**Author:** Claude (plan + runbook); user (execution).

## Goal recap

Cross-device auth works end-to-end on `https://wonow.company`:
- Sign-up, sign-in, password reset, invite emails arrive from `noreply@wonow.company` via Resend SMTP.
- Magic-link disabled by env flag (template still installed for future toggle).
- DB webhook for `public.subscriptions DELETE` hits `https://wonow.company/api/db/webhook` with verified signature.

## Tasks

### Task 1 — Generate webhook secret + add 3 Vercel env vars
**File:** `vercel.json` (no change), Vercel project env config (3 new vars × 2 envs).
**Action:** Run `openssl rand -base64 32`, capture the value, add to Vercel as `SUPABASE_DB_WEBHOOK_SECRET` (sensitive) in Production AND Preview. Add `NEXT_PUBLIC_AUTH_PASSWORD=true` and `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` in Production AND Preview (not sensitive).
**Verify:** `vercel env ls production | grep -E 'SUPABASE_DB_WEBHOOK_SECRET|NEXT_PUBLIC_AUTH_'` shows 3 entries.
**Done:** 6 new env entries created (3 vars × 2 envs).
**Runbook step:** § 1.

### Task 2 — Trigger Vercel redeploy to pick up new env vars
**Action:** `vercel --prod` from repo root, OR push an empty commit to `main` to trigger CI deploy.
**Verify:** Latest production deploy uses commit AFTER the env vars were added.
**Done:** New deploy ID logged; `vercel inspect https://wonow.company` shows the new deploy aliased.
**Runbook step:** § 2.

### Task 3 — Configure Supabase Auth URLs (Site URL + Redirect URLs)
**Action:** Supabase Dashboard → Authentication → URL Configuration. Set Site URL to `https://wonow.company`. Add Redirect URLs (apex callback + Vercel preview wildcard).
**Verify:** Dashboard shows the values; `curl -I https://wonow.company/auth/callback` returns 200 or 307 (not 404).
**Done:** AUTH-01 + AUTH-02 success criteria met.
**Runbook step:** § 3.

### Task 4 — Install 6 PT-BR `token_hash` email templates
**Action:** Supabase Dashboard → Authentication → Email Templates. For each of the 6 templates, paste the contents of `apps/web/supabase/templates/{name}.html` and the corresponding PT-BR subject line.
**Verify:** Each template's "Preview" tab in Supabase Dashboard renders without `{{ .ConfirmationURL }}` artifacts (only `{{ .TokenHash }}` references).
**Done:** SUPA-03 success criterion met.
**Runbook step:** § 4.

### Task 5 — Wire Resend as Auth SMTP provider
**Action:** Supabase Dashboard → Authentication → SMTP Settings. Enable custom SMTP. Set host/port/user/password per runbook. Set sender to `noreply@wonow.company`.
**Verify:** Save succeeds; "Send test email" from Dashboard delivers a real email to your inbox via Resend (visible in Resend dashboard "Emails" log).
**Done:** AUTH-06 closed in v1.0 (Phase 3 only verified the domain; Phase 4 wires the credentials).
**Runbook step:** § 5.

### Task 6 — Confirm Auth providers (email+password only, no OAuth)
**Action:** Supabase Dashboard → Authentication → Providers. Confirm only Email is enabled. Disable any OAuth provider that may be on by default.
**Verify:** Dashboard shows Email = ✓, all OAuth providers = ✗.
**Done:** AUTH-07 success criterion met.
**Runbook step:** § 6.

### Task 7 — Create DB webhook for `public.subscriptions DELETE`
**Action:** Supabase Dashboard → Database → Webhooks → New Hook. Name, table, event, URL, header, timeout per runbook (use the secret from Task 1 as the `X-Supabase-Event-Signature` header value).
**Verify:** "Send test event" returns 2xx; `vercel logs --since 5m | grep '/api/db/webhook'` shows the request.
**Done:** SUPA-04 success criterion met. ENV-04 also closed (all 3 sensitive secrets present in Vercel).
**Runbook step:** § 7.

### Task 8 — Cross-browser PKCE test (CLOSURE GATE)
**Action:** Sign up in browser A. Open the confirmation email in browser B. Click the link.
**Verify:** Browser B lands signed-in (no PKCE error). Email is from `noreply@wonow.company`.
**Done:** AUTH-03/04/05 success criteria met. Phase 4 ready to close.
**Runbook step:** § 8.

### Task 9 — Capture evidence + write `04-VERIFICATION.md`
**Action:** Paste evidence (CLI output, screenshots, log lines) into the placeholder blocks in `04-VERIFICATION.md`.
**Verify:** All 5 ROADMAP success criteria have evidence.
**Done:** Phase 4 closure commit lands; STATE.md flips to Phase 5.1.
**Runbook step:** § 9.

## Out of scope (do NOT do in Phase 4)

- Stripe wiring (out of v1.0).
- LEGAL pages or branding (deferred per Decision C2).
- PostHog observability setup (Phase 5.1).
- DMARC at apex (deferred per Phase 3 closure).

## Estimated time

- Tasks 1-2: 5 minutes (terminal + Vercel CLI).
- Tasks 3-7: 15-20 minutes (Supabase Dashboard clicks + paste).
- Task 8: 5 minutes (browser test).
- Task 9: 5 minutes (paste evidence into VERIFICATION.md).
- **Total: ~30-40 minutes** end-to-end if no blockers surface.
