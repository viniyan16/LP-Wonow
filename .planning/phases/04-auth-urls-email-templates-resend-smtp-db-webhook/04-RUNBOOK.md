# Phase 4 Runbook — Manual Execution Steps

**Audience:** Luiz (executor); Claude validates after.
**Prerequisites:** Phase 3 closed. `wonow.company` apex live + Resend Verified. Vercel CLI authenticated as `luizaffonso-6549` to team `Cube's Projects`.
**Estimated time:** 30-40 minutes.
**Deliverable:** Each `[ ] ` checkbox checked + evidence pasted into `04-VERIFICATION.md`.

> **HOW TO USE:** Execute steps in order. Each step has: **Action** (what to do), **Expected** (what success looks like), and **Evidence** (what to capture for VERIFICATION.md). Stop and ping Claude if anything diverges.

---

## ⚠️ Pre-flight: Known issue with `change-email-address.html` template

**Discovered during Phase 4 scout:** `apps/web/supabase/templates/change-email-address.html:173` still uses `{{ .ConfirmationURL }}` (PKCE-style) instead of `{{ .TokenHash }}` (token-hash flow). The other 5 templates already use `{{ .TokenHash }}`.

ROADMAP Success Criterion 2 literal: *"zero residual `{{ .ConfirmationURL }}` PKCE references"*. Three options to choose **before § 4** of the runbook:

- **Option A (Recommended):** Patch the template to use `{{ .TokenHash }}` before installing. Replacement snippet ready in § 4.5.
- **Option B:** Install the template as-is (will still work — Supabase emits both `ConfirmationURL` and `TokenHash` in the email payload), close Phase 4 with a `DIVERGENCIA-REFERENCIA` documented in `04-VERIFICATION.md`. Functional risk: cross-browser change-email flow may fail with PKCE because `ConfirmationURL` carries a code+verifier pair.
- **Option C:** Skip installing `change-email-address.html` for v1.0 (users cannot change email via the in-app flow). Adds a deferred TODO.

→ **Action:** Decide A/B/C. Default for the runbook below = **A** (patch first).

---

## § 1. Generate webhook secret + add 3 Vercel env vars

### 1.1 Generate the secret locally

```bash
openssl rand -base64 32
```

**Expected:** A 44-char base64 string, e.g. `xC4N2yk+VqJ3w8sX9aLp1mNkZ7tBfH6...=`.

**Action:** Copy the value to clipboard; do NOT paste it into shell history files or temp files. You will paste it twice — once into Vercel Production, once into Vercel Preview, and once more into Supabase Dashboard (§ 7).

**Evidence:** Capture only the FIRST 6 chars + last 4 chars (e.g. `xC4N2y…6...=`) into `04-VERIFICATION.md` for traceability. Do NOT log the full value.

### 1.2 Add `SUPABASE_DB_WEBHOOK_SECRET` to Vercel Production (sensitive)

```bash
vercel env add SUPABASE_DB_WEBHOOK_SECRET production
```

When prompted: paste the value from § 1.1, mark as Sensitive.

**Expected:** `Added Environment Variable SUPABASE_DB_WEBHOOK_SECRET to Project wonow [...]`

### 1.3 Add `SUPABASE_DB_WEBHOOK_SECRET` to Vercel Preview (sensitive)

```bash
vercel env add SUPABASE_DB_WEBHOOK_SECRET preview
```

Paste the SAME value. Mark Sensitive.

### 1.4 Add `NEXT_PUBLIC_AUTH_PASSWORD=true` to Production + Preview

```bash
echo "true" | vercel env add NEXT_PUBLIC_AUTH_PASSWORD production
echo "true" | vercel env add NEXT_PUBLIC_AUTH_PASSWORD preview
```

(NOT sensitive — it's a `NEXT_PUBLIC_` flag that ends up in the client bundle.)

### 1.5 Add `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` to Production + Preview

```bash
echo "false" | vercel env add NEXT_PUBLIC_AUTH_MAGIC_LINK production
echo "false" | vercel env add NEXT_PUBLIC_AUTH_MAGIC_LINK preview
```

(NOT sensitive.)

### 1.6 Verify all 6 entries landed

```bash
vercel env ls production | grep -E 'SUPABASE_DB_WEBHOOK_SECRET|NEXT_PUBLIC_AUTH_'
vercel env ls preview    | grep -E 'SUPABASE_DB_WEBHOOK_SECRET|NEXT_PUBLIC_AUTH_'
```

**Expected:** Each command shows 3 lines (`SUPABASE_DB_WEBHOOK_SECRET Encrypted`, `NEXT_PUBLIC_AUTH_PASSWORD Encrypted`, `NEXT_PUBLIC_AUTH_MAGIC_LINK Encrypted`).

**Evidence:** Paste the combined output (12 lines total) into `04-VERIFICATION.md § ENV-04`.

- [ ] § 1 complete

---

## § 2. Trigger Vercel redeploy to pick up new env vars

Choose ONE:

### 2a. Empty commit + push (auto-deploy via GitHub integration)

```bash
git commit --allow-empty -m "[WON-10] - chore(infra): trigger redeploy after phase 4 env vars"
git push origin main
```

Wait for the GitHub Action / Vercel webhook to fire. Watch:

```bash
vercel ls wonow | head -5
```

### 2b. Force redeploy via CLI

```bash
vercel --prod
```

(From repo root. May take 1-2 min.)

**Expected:** New production deploy `dpl_xxxxx` with status `● Ready`, alias rolled forward to `https://wonow.company`.

**Verify env vars are live in the running deploy:**

```bash
curl -s https://wonow.company/api/healthcheck | head -10
```

If healthcheck endpoint exists → 200. If not, just confirm the front page still loads:

```bash
curl -sI https://wonow.company | head -3
```

**Evidence:** Capture the new deploy ID + creation timestamp into `04-VERIFICATION.md § ENV-04`.

- [ ] § 2 complete

---

## § 3. Configure Supabase Auth URLs (Site URL + Redirect URLs)

**Where:** [Supabase Dashboard](https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/auth/url-configuration) → Authentication → URL Configuration

### 3.1 Set Site URL

**Field:** Site URL
**Value:** `https://wonow.company`

(No trailing slash.)

### 3.2 Add Redirect URLs

**Field:** Redirect URLs (one per line in the Dashboard)

Paste these 4 entries:

```
https://wonow.company/auth/callback
https://wonow.company/auth/callback/**
https://*-spheres-projects-6c59afd1.vercel.app/auth/callback
https://*-spheres-projects-6c59afd1.vercel.app/auth/callback/**
```

Where `spheres-projects-6c59afd1` is the project slug visible in `vercel project ls`. The `**` wildcard covers the recursive callback paths Supabase uses for invitations + nested redirects.

### 3.3 Save

Click **Save** (button at bottom).

**Expected:** Toast "Settings saved" (or equivalent). Page reloads with the new values persisted.

**Evidence:** Take a screenshot of the URL Configuration page after save → drop it in `.planning/phases/04-.../evidence/03-auth-urls.png`. Paste a textual description into `04-VERIFICATION.md § AUTH-01 + AUTH-02`.

- [ ] § 3 complete

---

## § 4. Install 6 PT-BR `token_hash` email templates

**Where:** [Supabase Dashboard](https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/auth/templates) → Authentication → Email Templates

> **Reminder from Pre-flight:** if you chose **Option A** for `change-email-address.html`, do § 4.5 BEFORE installing that template.

### 4.1 Confirm signup ("Confirm signup" tab)

- **Source file:** `apps/web/supabase/templates/confirm-email.html`
- **Subject (PT-BR):** `Confirme seu cadastro na Wonow`
- **Action:**
  1. In the Dashboard, switch to the "Confirm signup" template tab.
  2. Replace the **Subject** field with the value above.
  3. Open the source file locally:
     ```bash
     cat apps/web/supabase/templates/confirm-email.html | pbcopy
     ```
  4. Paste into the **Body** editor (HTML mode).
  5. Click **Save**.
- **Verify:** Click the "Preview" tab. The rendered HTML shows a Wonow-branded confirmation email with a single CTA button. Inspect the button's href in DevTools → it should expand to `https://wonow.company/auth/confirm?token_hash=...&type=signup`.

### 4.2 Magic link ("Magic Link" tab)

- **Source:** `apps/web/supabase/templates/magic-link.html`
- **Subject:** `Seu link de acesso para a Wonow`
- Same install flow as 4.1. (Note: the env flag will gate UI rendering; this template is installed for forward-compat.)

### 4.3 Reset password ("Reset Password" tab)

- **Source:** `apps/web/supabase/templates/reset-password.html`
- **Subject:** `Redefinição de senha — Wonow`

### 4.4 Invite user ("Invite User" tab)

- **Source:** `apps/web/supabase/templates/invite-user.html`
- **Subject:** `Você foi convidado para um workspace na Wonow`

### 4.5 Patch (if Option A) — Change email address

**Local patch BEFORE installing:**

```bash
sed -i.bak 's|href="{{ .ConfirmationURL }}"|href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}\&type=email_change\&next=/home"|' apps/web/supabase/templates/change-email-address.html
diff apps/web/supabase/templates/change-email-address.html.bak apps/web/supabase/templates/change-email-address.html
rm apps/web/supabase/templates/change-email-address.html.bak
```

**Expected diff:**
```
< href="{{ .ConfirmationURL }}"
> href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email_change&next=/home"
```

Then install:

- **Source:** `apps/web/supabase/templates/change-email-address.html` (now patched)
- **Subject:** `Confirme a alteração do seu email — Wonow`
- **Tab:** "Change Email Address"

> If you chose **Option B** instead, install as-is and document the divergence in VERIFICATION.md. If **Option C**, skip this template entirely.

### 4.6 OTP ("Reauthentication" tab — used for OTP / 2FA)

- **Source:** `apps/web/supabase/templates/otp.html`
- **Subject:** `Seu código de verificação Wonow`
- This template uses `{{ .Token }}` (a 6-digit code), not a link.

### 4.7 Verify all 6 templates installed

In the Dashboard, click each template tab and confirm the body length and subject match what you pasted. The "Preview" tab on each should render the Wonow-branded version (not Makerkit defaults).

**Evidence:** For each template, screenshot the Preview tab → save to `evidence/04-template-{name}.png`. Paste a 6-line summary table into `04-VERIFICATION.md § SUPA-03` (template name | subject | placeholder used | preview OK Y/N).

- [ ] § 4 complete

---

## § 5. Wire Resend as Auth SMTP provider

**Where:** [Supabase Dashboard](https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/settings/auth) → Project Settings → Authentication → SMTP Settings

### 5.1 Get the Resend API key value

If you don't already have it on hand:

- Open Resend dashboard → API Keys → copy the production key.
- (It's already in Vercel env as `RESEND_API_KEY`. You can also copy it from there:
  `vercel env pull /tmp/wonow.env.tmp --environment=production && grep RESEND_API_KEY /tmp/wonow.env.tmp && rm /tmp/wonow.env.tmp`)

### 5.2 Enable custom SMTP

In the SMTP Settings panel:

- **Enable Custom SMTP:** ON
- **Sender email:** `noreply@wonow.company`
- **Sender name:** `Wonow`
- **Host:** `smtp.resend.com`
- **Port:** `465`
- **Minimum interval between emails:** leave default (60 seconds is fine)
- **User:** `resend`
- **Password:** *(paste the Resend API key from § 5.1)*

### 5.3 Save

Click **Save changes**.

**Expected:** Toast "Settings saved".

### 5.4 Test send

Click **Send test email** → enter your own inbox.

**Expected:** Email arrives within 30 seconds, From: `Wonow <noreply@wonow.company>`. Headers show `Received-SPF: pass` and a DKIM signature with `s=resend; d=wonow.company`.

**Verify in Resend dashboard:** [Resend Emails log](https://resend.com/emails) shows the test email with status `Delivered` and from-domain `wonow.company`.

**Evidence:** Capture (a) Resend log line for the test email + (b) email headers from your inbox (raw source, copy the `Received-SPF` and `DKIM-Signature` lines) → paste into `04-VERIFICATION.md § AUTH-06`.

- [ ] § 5 complete

---

## § 6. Confirm Auth providers (email+password only, no OAuth)

**Where:** [Supabase Dashboard](https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/auth/providers) → Authentication → Providers

### 6.1 Email provider

- **Email:** Enabled ✓
- **Confirm email:** Enabled ✓ (so signup requires confirmation — matches the cross-browser PKCE test in § 8)
- **Secure email change:** Enabled ✓
- **Secure password change:** Enabled ✓

### 6.2 OAuth providers

For each of: Google, GitHub, GitLab, Bitbucket, Apple, Microsoft, Discord, Facebook, Twitter, Twitch, Slack, Spotify, LinkedIn, Notion, Figma, Kakao, Keycloak, Azure, Workos, Zoom →

- **Status:** Disabled ✗ (off by default; verify none has been turned on)

### 6.3 Phone provider

- **Phone:** Disabled ✗ (out of scope for v1.0)

**Evidence:** Screenshot of the Providers page → `evidence/06-providers.png`. Note in `04-VERIFICATION.md § AUTH-07`: "Email enabled with Confirm email + secure changes; all 19 OAuth providers + Phone disabled."

- [ ] § 6 complete

---

## § 7. Create DB webhook for `public.subscriptions DELETE`

**Where:** [Supabase Dashboard](https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/database/hooks) → Database → Webhooks

### 7.1 Create new hook

Click **Create a new hook**.

- **Name:** `subscriptions_delete_to_app`
- **Schema:** `public`
- **Table:** `subscriptions`
- **Events:** ☑ Delete (uncheck Insert, Update if checked)
- **Type:** HTTP Request
- **Method:** POST
- **URL:** `https://wonow.company/api/db/webhook`
- **HTTP Headers:** Click "Add header"
  - Name: `X-Supabase-Event-Signature`
  - Value: *(paste the same secret you generated in § 1.1)*
- **HTTP Parameters:** none
- **Timeout:** `5000` ms

### 7.2 Save

Click **Create webhook**.

**Expected:** New row appears in the Webhooks list with status indicator green.

### 7.3 Test the webhook

Click the new webhook row → **Send test event** (or use the "..." menu → Test).

In a separate terminal, watch Vercel logs:

```bash
vercel logs https://wonow.company --since 2m | grep -E 'POST.*/api/db/webhook|webhook'
```

**Expected:** Within 5 seconds, you see a `POST /api/db/webhook` log line returning `200` (or `2xx`). The handler in `apps/web/app/api/db/webhook/route.ts` validates `X-Supabase-Event-Signature` and accepts the test payload.

**If you see `401` instead:** signature mismatch — the secret in Supabase ≠ secret in Vercel. Re-do § 1.2 (Vercel Production add) with the value Supabase has.

**If you see `500` instead:** the handler errored. Check `vercel logs` for the stack trace and ping Claude.

**Evidence:** Capture the Vercel log line (timestamp + status code + duration) → paste into `04-VERIFICATION.md § SUPA-04`.

- [ ] § 7 complete

---

## § 8. Cross-browser PKCE test (CLOSURE GATE)

**Goal:** Confirm a sign-up email opened in a different browser than the one used to sign up completes the flow without PKCE failure (ROADMAP Success Criterion 3).

### 8.1 Prepare two browser profiles

- **Browser A:** Chrome (regular profile or incognito).
- **Browser B:** Safari, Firefox, OR Chrome incognito **separate window**. Must NOT share storage with Browser A.

### 8.2 Sign up in Browser A

1. Browser A → `https://wonow.company/auth/sign-up`
2. Use a unique test email you control, e.g. `luiz+wonowtest-{date}@<your-domain>`.
3. Submit signup form. Page should redirect to a "Check your email" message.

### 8.3 Receive email

The email arrives in your inbox within 1 minute. Verify:

- **From:** `Wonow <noreply@wonow.company>`
- **Subject:** `Confirme seu cadastro na Wonow` (matches § 4.1)
- **Body:** Wonow-branded HTML, single CTA button.

### 8.4 Open the email in Browser B

Copy the confirmation link OR open your email in Browser B and click the CTA button directly.

**Expected:** Browser B opens `https://wonow.company/auth/confirm?token_hash=...&type=signup`, processes the token, and lands you SIGNED IN on the marketing or home page. **NO PKCE error message.**

### 8.5 Confirm session

In Browser B, navigate to `/home` (or `/admin` if you're seeded as super-admin). Confirm you can see the authenticated UI.

### 8.6 Cleanup

- Delete the test user via Supabase Dashboard → Authentication → Users → "..." → Delete user. (Or leave it — your call.)

**Evidence:** Capture (a) the email arriving (screenshot of inbox row showing From/Subject), (b) Browser B successfully landing signed-in (screenshot of /home with user menu visible), (c) the URL bar in Browser B showing the `token_hash` parameter (proof of token-hash flow vs PKCE). Paste descriptions + screenshot paths into `04-VERIFICATION.md § AUTH-03 + AUTH-04 + AUTH-05`.

**If PKCE error appears:** Phase 4 enters `handle_blocker`. Common fixes:
- Site URL or Redirect URLs misconfigured (revisit § 3).
- Template still has `{{ .ConfirmationURL }}` (you skipped § 4.5 patch — fix and reinstall template).
- Server-side cookie domain mismatch (less likely; ping Claude).

- [ ] § 8 complete

---

## § 9. Capture evidence + write `04-VERIFICATION.md`

The skeleton lives at `.planning/phases/04-auth-urls-email-templates-resend-smtp-db-webhook/04-VERIFICATION.md`. For each ROADMAP Success Criterion (1-5):

1. Replace each `> [PASTE EVIDENCE: …]` block with the evidence you captured during the runbook.
2. Mark the verdict (`PASS` / `PASS (DIVERGENCIA-REFERENCIA: ...)` / `FAIL`).
3. If you took screenshots, list them under the criterion with relative paths.

When done, ping Claude with:

```
Phase 4 manual execution complete. Pasted evidence into 04-VERIFICATION.md.
Ready for closure commit + STATE.md pivot to Phase 5.1.
```

Claude will:
1. Re-read 04-VERIFICATION.md and sanity-check the evidence.
2. Create `04-PHASE_LOG.md` with the executed sequence + any divergences.
3. Update STATE.md (3/5 → 4/5 active complete; pivot to Phase 5.1).
4. Land a closure commit `[WON-10] - docs(infra): close phase 4 (auth + smtp + webhook)`.

- [ ] § 9 complete (last step before Phase 4 closure)

---

## Rollback notes (if you need to abort mid-runbook)

- **§ 1 vars added but no redeploy yet:** safe — old deploy continues serving with the env-vars-not-yet-loaded state. Run `vercel env rm <name> production` per var to undo.
- **§ 3 Supabase URLs changed:** revert to previous Site URL by editing the field. Auth flows will continue working under whatever URL is set.
- **§ 4 templates installed:** revert each template tab to the Supabase default by clicking "Reset to default" in the Dashboard.
- **§ 5 SMTP enabled:** toggle "Enable Custom SMTP" OFF. Supabase falls back to its built-in `noreply@mail.app.supabase.io` sender (rate-limited).
- **§ 7 webhook created:** delete the row from Database → Webhooks.

Each operation is independently reversible. There is no destructive op in this runbook.
