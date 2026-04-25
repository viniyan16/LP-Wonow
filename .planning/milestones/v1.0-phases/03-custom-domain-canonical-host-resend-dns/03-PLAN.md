# Phase 3 Plan — Custom Domain + Canonical Host + Resend DNS

**Mode:** Retroactive closure (phase executed out-of-band by the user on 2026-04-13/14)
**Status:** CLOSED
**Author:** user (manual execution) + Claude (retroactive documentation)

This phase was not driven through the standard `gsd-discuss-phase → gsd-plan-phase → gsd-execute-phase` cycle. The user executed the infrastructure changes directly and requested retroactive closure on 2026-04-14. This file exists to keep the phase directory canonical and to link the decisions in `03-CONTEXT.md` to the evidence in `03-VERIFICATION.md`.

## Manual execution steps performed by the user

1. Added `wonow.company` to the Vercel project `wonow` (`prj_eyIT7jclg4MWCpfZYg5q8q9yPwVR`) under team `Cube's Projects` as the project's primary domain. Confirmed via `vercel inspect https://wonow.company` and `vercel domains ls`.
2. Vercel auto-issued and installed a valid SSL certificate for `wonow.company` and `www.wonow.company`. Verified browser side (no warning) and via `curl -sI https://wonow.company` returning `HTTP/2 200` with `strict-transport-security: max-age=63072000`.
3. Vercel's managed www-alias behavior returns `HTTP/2 307` from `https://www.wonow.company` to `https://wonow.company/` (see `03-CONTEXT.md § Redirect Semantics — DIVERGENCIA-REFERENCIA`).
4. Added the Resend domain `wonow.company` in the Resend dashboard to retrieve the DKIM token.
5. Wrote three DNS records via `vercel dns add` on the `wonow.company` zone:
   - `resend._domainkey TXT` — the DKIM public key produced by Resend.
   - `send TXT` — `v=spf1 include:amazonses.com ~all`.
   - `send MX` — `10 feedback-smtp.sa-east-1.amazonses.com.`.
6. Confirmed Resend marks `wonow.company` as `Verified` once the records resolved publicly (see `03-VERIFICATION.md § Success Criterion 3`).

## Not in scope for this phase

- No application code changes (`apps/web` untouched).
- No Supabase Auth configuration (Phase 4 owns Site URL + Redirect URLs + SMTP wiring).
- No observability or legal content changes (Phase 5/5.1 owns OBS; legal + branding deferred with Phase 5 per the 2026-04-14 scope split).

## Evidence

All evidence lives in `03-VERIFICATION.md`.
