# Phase 3: Custom Domain + Canonical Host + Resend DNS — Context

**Gathered:** 2026-04-14
**Status:** Executed out-of-band; retroactive closure per user instruction (2026-04-14)
**Mode:** Manual execution (no discuss/plan/execute cycle performed in-tool)

<domain>
## Phase Boundary

Attach `wonow.company` to the Vercel project `wonow`, serve the apex over HTTPS with a valid SSL certificate, enforce a canonical redirect from `www.wonow.company` to apex, and register the SPF/DKIM records Resend requires so the domain appears as `Verified` in the Resend dashboard. The phase stops at DNS + SSL + Resend verification; wiring Resend into Supabase Auth SMTP and rewriting the Supabase Site URL are Phase 4 responsibilities.

</domain>

<decisions>
## Implementation Decisions

### Canonical Host
- Apex (`wonow.company`). Decision recorded in `.planning/STATE.md > Resolved user inputs (2026-04-13)`. `www.wonow.company` serves a redirect to apex.
- `NEXT_PUBLIC_SITE_URL=https://wonow.company` (no trailing slash) in Production + Preview scopes of the Vercel project.

### Registrar + Nameservers
- `wonow.company` registered at Vercel (2026-04-13). Nameservers `ns1.vercel-dns.com` / `ns2.vercel-dns.com`. Managed via `vercel dns` CLI — no external registrar involved.

### Redirect Semantics — DIVERGENCIA-REFERENCIA
- `ROADMAP.md § Phase 3 Success Criterion 2` calls for `301/308` from non-canonical to canonical.
- Vercel's managed apex+www alias defaults to `HTTP/2 307` (temporary, method-preserving). Observed via `curl -sI https://www.wonow.company` returning `307 Location: https://wonow.company/`.
- Functional outcome is equivalent (user lands on canonical, HSTS prevents protocol downgrade). The numeric code mismatch is noted here and in `03-VERIFICATION.md § Success Criterion 2`.

### Resend DNS Scope
- Records set via `vercel dns add` on the in-team `wonow.company` zone (not an external registrar) since the domain uses Vercel nameservers.
- Records added:
  - `resend._domainkey.wonow.company TXT` (DKIM public key, 1024-bit RSA)
  - `send.wonow.company TXT` — `v=spf1 include:amazonses.com ~all`
  - `send.wonow.company MX` — `10 feedback-smtp.sa-east-1.amazonses.com.`
- **DMARC intentionally omitted** for v1.0. Resend's minimum verification checklist does not require a `_dmarc` TXT record at apex; we defer DMARC policy (`p=none` → `quarantine` → `reject` progression) to a later hardening milestone. Note recorded so Phase 4 and Phase 5.1 do not reopen this as a gap.

### Claude's Discretion
- None — phase was executed by the user. All decisions above are observed facts, not open choices.

</decisions>

<code_context>
## Existing Code Insights

- `apps/web/vercel.json` already pins `regions: ["gru1"]` (Phase 2).
- `apps/web/.env.production` carries `NEXT_PUBLIC_SITE_URL` targeting the canonical apex (committed in Phase 2 `57971562`).
- No application code change was required for Phase 3 — DNS + domain alias are infrastructure-only operations executed against Vercel.

</code_context>

<specifics>
## Specific Ideas

- Resend verification evidence was gathered via `dig TXT` (see `03-VERIFICATION.md § Success Criterion 3`) since the Resend dashboard status is not machine-readable from CLI. DNS presence is a necessary-and-sufficient proxy: once the three records resolve against public DNS, Resend's background verifier flips the status to `Verified` within minutes.

</specifics>

<deferred>
## Deferred Ideas

- DMARC policy at apex (see Decision `Resend DNS Scope`). Will land in a later hardening milestone once baseline auth email traffic is observed in production.
- Hardening `send.wonow.company` MX with a second Resend region fallback — Resend's current guidance is a single MX entry; revisit only if bounce rate warrants.

</deferred>
