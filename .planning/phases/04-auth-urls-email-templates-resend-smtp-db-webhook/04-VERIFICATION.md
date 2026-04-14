# Phase 4 Verification — Auth URLs + Email Templates + Resend SMTP + DB Webhook

**Verified:** _<paste date when you finish the runbook>_
**Requirements covered:** AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, ENV-04, SUPA-03, SUPA-04 (and AUTH-06 closure from Phase 3).
**Verdict:** _<PASS | PASS (with DIVERGENCIA-REFERENCIA: ...) | FAIL>_

This document executes the 5 Success Criteria literal from `ROADMAP.md § Phase 4` and records the evidence captured during execution of `04-RUNBOOK.md`.

---

## Success Criterion 1 — Auth Site URL + Redirect URLs aligned to canonical host

> "Supabase Auth Site URL equals `https://<canonical-host>` (matching AUTH-01); Redirect URLs include both `https://<canonical-host>/auth/callback**` and the Vercel preview wildcard `https://*-<project-slug>.vercel.app/auth/callback**`."

**Runbook step:** § 3.

**Evidence:**

> [PASTE EVIDENCE: textual confirmation that Site URL = `https://wonow.company` and Redirect URLs include the 4 entries from § 3.2. Reference `evidence/03-auth-urls.png` screenshot if captured.]

**Status:** _<PASS | FAIL>_

---

## Success Criterion 2 — 6 PT-BR `token_hash` templates installed, no PKCE residue

> "All 6 `token_hash` email templates (`confirm-email.html`, `magic-link.html`, `reset-password.html`, `change-email-address.html`, `invite-user.html`, `otp.html`) from `apps/web/supabase/templates/` are installed in the Supabase Dashboard with PT-BR subject + body and zero residual `{{ .ConfirmationURL }}` PKCE references."

**Runbook step:** § 4.

**Pre-flight decision (Option A/B/C from runbook):** _<paste your choice here>_

**Evidence — installation summary:**

| Template tab (Dashboard) | Source file | Subject (PT-BR) | Placeholder used | Preview OK? |
|--------------------------|-------------|-----------------|------------------|-------------|
| Confirm signup           | `confirm-email.html`        | Confirme seu cadastro na Wonow         | `{{ .TokenHash }}` | _Y/N_ |
| Magic Link               | `magic-link.html`           | Seu link de acesso para a Wonow        | `{{ .TokenHash }}` | _Y/N_ |
| Reset Password           | `reset-password.html`       | Redefinição de senha — Wonow           | `{{ .TokenHash }}` | _Y/N_ |
| Invite User              | `invite-user.html`          | Você foi convidado para um workspace na Wonow | `{{ .TokenHash }}` | _Y/N_ |
| Change Email Address     | `change-email-address.html` | Confirme a alteração do seu email — Wonow | _<TokenHash if Option A; ConfirmationURL if Option B; n/a if Option C>_ | _Y/N_ |
| Reauthentication (OTP)   | `otp.html`                  | Seu código de verificação Wonow        | `{{ .Token }}` | _Y/N_ |

**Screenshots:**

> [PASTE: list of `evidence/04-template-{name}.png` screenshot paths]

**DIVERGENCIA-REFERENCIA (if Option B chosen):** `change-email-address.html` retains `{{ .ConfirmationURL }}`. ROADMAP literal violated; functional risk: cross-browser change-email may fail. Fix tracked as TODO.

**DIVERGENCIA-REFERENCIA (if Option C chosen):** `change-email-address.html` not installed; in-app change-email flow disabled. Tracked as deferred capability.

**Status:** _<PASS | PASS (DIVERGENCIA-REFERENCIA) | FAIL>_

---

## Success Criterion 3 — Cross-browser PKCE test passes via Resend SMTP

> "A test sign-up email opened in a different browser than the one used to sign up completes the flow without PKCE failure and arrives from `noreply@wonow.company` via Resend SMTP (`smtp.resend.com`, port 465)."

**Runbook step:** § 8.

**Evidence:**

- **Test email used:** _<paste>_
- **Browser A:** _<Chrome / Firefox / Safari / etc>_
- **Browser B:** _<different browser/profile>_
- **From header:** `From: Wonow <noreply@wonow.company>` _<confirm Y/N>_
- **Subject header:** `Confirme seu cadastro na Wonow` _<confirm Y/N>_
- **Browser B URL after click:** `https://wonow.company/auth/confirm?token_hash=...&type=signup` _<confirm Y/N>_
- **PKCE error:** _<NONE | error message if any>_
- **Final landing:** Browser B reached `/home` signed in _<confirm Y/N>_

**Screenshots:**

> [PASTE: paths to inbox screenshot, Browser B post-confirm screenshot, URL bar screenshot]

**Resend dashboard log:**

> [PASTE: log line from Resend Emails dashboard for the test signup email]

**Status:** _<PASS | FAIL>_

---

## Success Criterion 4 — Auth flags + no OAuth providers in Vercel + Supabase

> "`NEXT_PUBLIC_AUTH_PASSWORD=true` and `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` are set in Vercel Production + Preview; no OAuth provider is enabled in Supabase Auth Providers for this milestone."

**Runbook step:** § 1 (env vars), § 6 (providers).

**Vercel env evidence:**

```
$ vercel env ls production | grep -E 'NEXT_PUBLIC_AUTH_'
> [PASTE OUTPUT — should show 2 lines, both Encrypted, env Production]

$ vercel env ls preview | grep -E 'NEXT_PUBLIC_AUTH_'
> [PASTE OUTPUT — should show 2 lines, both Encrypted, env Preview]
```

**Supabase Providers evidence:**

> [PASTE: textual summary or screenshot path — Email enabled with Confirm email + secure changes; all OAuth providers disabled; Phone disabled.]

**Status:** _<PASS | FAIL>_

---

## Success Criterion 5 — 3 sensitive secrets in Vercel + DB webhook 2xx

> "`SUPABASE_DB_WEBHOOK_SECRET` (generated via `openssl rand -base64 32`), `SUPABASE_SECRET_KEY`, and `RESEND_API_KEY` are present in Vercel Production + Preview, all marked sensitive, none tracked in Git; the Supabase database webhook for `public.subscriptions DELETE` is configured against `https://<canonical-host>/api/db/webhook` with header `X-Supabase-Event-Signature` and 5000ms timeout, and a manual trigger of the webhook from the Supabase Dashboard returns 2xx in the Vercel runtime log."

**Runbook step:** § 1 (secret), § 7 (webhook).

**Three sensitive secrets in Vercel:**

```
$ vercel env ls production | grep -E 'SUPABASE_DB_WEBHOOK_SECRET|SUPABASE_SECRET_KEY|RESEND_API_KEY'
> [PASTE OUTPUT — should show 3 lines, all Encrypted, env Production]

$ vercel env ls preview | grep -E 'SUPABASE_DB_WEBHOOK_SECRET|SUPABASE_SECRET_KEY|RESEND_API_KEY'
> [PASTE OUTPUT — should show 3 lines, all Encrypted, env Preview]
```

**`SUPABASE_DB_WEBHOOK_SECRET` traceability:** generated via `openssl rand -base64 32` on _<date>_; first 6 + last 4 chars: `_<paste>_`. Full value never logged.

**Git scan (no secrets tracked):**

```
$ git grep -E 'SUPABASE_DB_WEBHOOK_SECRET|RESEND_API_KEY=re_' -- ':!*.md' ':!.planning/'
> [PASTE OUTPUT — expected: empty (no matches)]
```

**Webhook config:**

| Field | Expected | Actual |
|-------|----------|--------|
| Schema | `public` | _<paste>_ |
| Table | `subscriptions` | _<paste>_ |
| Event | DELETE | _<paste>_ |
| URL | `https://wonow.company/api/db/webhook` | _<paste>_ |
| Header name | `X-Supabase-Event-Signature` | _<paste>_ |
| Timeout | 5000ms | _<paste>_ |

**Webhook test trigger evidence (`vercel logs`):**

```
> [PASTE LOG LINE — should show POST /api/db/webhook 200 with timestamp + duration]
```

**Status:** _<PASS | FAIL>_

---

## Overall Phase 4 Verdict

| Criterion | Verdict |
|-----------|---------|
| 1. Auth Site URL + Redirect URLs | _<PASS / FAIL>_ |
| 2. 6 templates installed                | _<PASS / PASS (DIVERGENCIA-REFERENCIA) / FAIL>_ |
| 3. Cross-browser PKCE test              | _<PASS / FAIL>_ |
| 4. Auth flags + no OAuth                | _<PASS / FAIL>_ |
| 5. 3 sensitive secrets + DB webhook 2xx | _<PASS / FAIL>_ |

**Overall:** _<PASS / PASS (with N DIVERGENCIA-REFERENCIA) / FAIL>_

## DIVERGENCIA-REFERENCIA (if any)

> [List each preserved divergence here, with rationale and downstream impact.]

## Downstream consumers

- **Phase 5.1** (Observability + Alerts) consumes:
  - The auth flow (PostHog `auth.signed_in` event will fire on the cross-browser test signup).
  - The `/api/db/webhook` route (alert rule will watch for 401/500s on it).

## Closure checklist

- [ ] All 5 success criteria have evidence pasted
- [ ] Verdict marked
- [ ] DIVERGENCIA-REFERENCIA documented (if any)
- [ ] Screenshots saved under `evidence/`
- [ ] Ping Claude to land closure commit + update STATE.md
