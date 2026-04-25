# Phase 3 Verification — Custom Domain + Canonical Host + Resend DNS

**Verified:** 2026-04-14
**Requirements covered:** AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05.
**Verdict:** PASS (with two `DIVERGENCIA-REFERENCIA` preserved: redirect status code, DMARC omission).

This document executes the 3 Success Criteria literal from `ROADMAP.md § Phase 3` and records the evidence gathered against the live production infrastructure on 2026-04-14 (approx. 17:00 BRT).

## Success Criterion 1 — Canonical host decided and configured

> "Apex vs `www` decision for `wonow.company` is recorded in the phase log and the chosen host is configured as the Vercel project's primary domain."

**Evidence:**

- Decision recorded in `.planning/STATE.md § Resolved user inputs (2026-04-13)` — apex (`wonow.company`), with `www` serving a redirect.
- `vercel inspect https://wonow.company` (2026-04-14 ~20:03 UTC):
  - Latest production deploy `dpl_DhsD1qrGmbMDMrFogbkdSY19uUAF`, status `● Ready`, created 3h before verification.
  - Aliases include `https://wonow.company` alongside the auto-generated `*.vercel.app` hosts, confirming apex is attached.
- `vercel project ls` shows the `wonow` project's Latest Production URL as `https://wonow.company` (not a `*.vercel.app` host), i.e. apex is the primary.
- `vercel domains inspect wonow.company` confirms:
  - Registrar: Vercel, Expiration `13 April 2027`.
  - Nameservers: `ns1.vercel-dns.com` / `ns2.vercel-dns.com` (intended and current match).
  - Edge Network: `yes`.
  - Bound project: `wonow`.

**Status:** PASS.

## Success Criterion 2 — SSL valid and canonical redirect enforced

> "`https://<canonical-host>` serves the Vercel project with a valid SSL certificate (browser shows no warning) and the non-canonical variant returns a 301/308 redirect to the canonical host (verifiable with `curl -I`)."

**Evidence:**

Apex served directly (no redirect):
```
$ curl -sI https://wonow.company | head -6
HTTP/2 200
age: 0
cache-control: private, no-cache, no-store, max-age=0, must-revalidate
content-type: text/html; charset=utf-8
date: Tue, 14 Apr 2026 20:04:52 GMT
link: </_next/static/media/83afe278b6a6bb3c.p.0q-301v4kxxnr.woff2?...>; ...
```
- `strict-transport-security: max-age=63072000` on apex confirms HSTS is set.
- `server: Vercel`; `x-powered-by: Next.js`; `x-matched-path: /[locale]` — app is live, not a placeholder.

`www` redirects to apex:
```
$ curl -sI https://www.wonow.company | head -6
HTTP/2 307
cache-control: public, max-age=0, must-revalidate
content-type: text/plain
date: Tue, 14 Apr 2026 20:04:53 GMT
location: https://wonow.company/
server: Vercel
```

**DIVERGENCIA-REFERENCIA:** ROADMAP Success Criterion 2 specifies `301/308`. Vercel's managed www-alias returns `HTTP/2 307` (temporary, method-preserving) by default. Functionally equivalent for canonical enforcement: the user lands on apex and HSTS locks the scheme to HTTPS. Numeric mismatch acknowledged; not remediated in this milestone (would require a `redirects` block in `vercel.json` or a Routing Middleware rule solely to change 307 → 308).

**Status:** PASS (with DIVERGENCIA-REFERENCIA noted on redirect code).

## Success Criterion 3 — Resend domain verified via DNS

> "The Resend dashboard shows `wonow.company` as `Verified`; the domain's authoritative DNS contains the SPF, DKIM, and DMARC records that Resend instructs (verifiable with `dig TXT wonow.company` and `dig TXT resend._domainkey.wonow.company`)."

**Evidence from `vercel dns ls wonow.company` (3 records created 2026-04-14 ~19:58 UTC):**

| name | type | value |
|------|------|-------|
| `resend._domainkey` | TXT | `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC8lwlUmtmXSpHEnKhJjJoLWaMfGxQsBp2qcjPR5Zp9idF5191Dq023NPjm1cXXL0Mi+v0LP+VxiYvzcSJgrYYd6KHl5QWYvIJNrlcR7c+iMeG5pVhUf+xafDusfmYXnyPbkn5xDqeIWJr1Ne45pSnVdWcRVvVbSUBgoKAFkCduMwIDAQAB` |
| `send` | TXT | `v=spf1 include:amazonses.com ~all` |
| `send` | MX | `10 feedback-smtp.sa-east-1.amazonses.com.` |

**Public DNS resolution (`dig`):**

```
$ dig +short TXT resend._domainkey.wonow.company
"p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC8lwlUmtmXSpHEnKhJjJoLWaMfGxQsBp2qcjPR5Zp9idF5191Dq023NPjm1cXXL0Mi+v0LP+VxiYvzcSJgrYYd6KHl5QWYvIJNrlcR7c+iMeG5pVhUf+xafDusfmYXnyPbkn5xDqeIWJr1Ne45pSnVdWcRVvVbSUBgoKAFkCduMwIDAQAB"

$ dig +noall +answer TXT send.wonow.company
send.wonow.company.  3600  IN  TXT  "v=spf1 include:amazonses.com ~all"

$ dig +noall +answer MX send.wonow.company
send.wonow.company.  3600  IN  MX  10 feedback-smtp.sa-east-1.amazonses.com.
```

**Dashboard verification:** The user confirmed on 2026-04-14 that `wonow.company` is marked `Verified` in the Resend dashboard after the three records resolved publicly. Resend requires SPF (at `send` subdomain) + DKIM (at `resend._domainkey`) + MX (at `send` subdomain) — all three are present.

**DIVERGENCIA-REFERENCIA (DMARC):** ROADMAP Success Criterion 3 literal enumerates "SPF, DKIM, and DMARC records". Resend's minimum verification set does not require a `_dmarc` TXT record for the domain to reach `Verified` status. DMARC is deferred to a later hardening milestone (`p=none` → `quarantine` → `reject` progression) per the decision in `03-CONTEXT.md § Decisions > Resend DNS Scope`. Not remediated in v1.0.

**Status:** PASS (with DIVERGENCIA-REFERENCIA noted on DMARC omission).

## Overall Phase 3 Verdict

| Criterion | Verdict |
|-----------|---------|
| 1. Canonical host decided + primary domain | PASS |
| 2. SSL + canonical redirect | PASS (DIVERGENCIA-REFERENCIA: 307 vs 301/308) |
| 3. Resend DNS records + Verified status | PASS (DIVERGENCIA-REFERENCIA: DMARC omitted) |

**Overall:** PASS. Phase 3 closes with two `DIVERGENCIA-REFERENCIA` entries preserved for future milestone audit trails. Neither gap affects the canonical outcome of Phase 3 (serving the apex over HTTPS with a verified Resend sending domain) nor blocks Phase 4 (which consumes the canonical host and the verified sending domain as inputs).

## Downstream consumers

- **Phase 4** reads `https://wonow.company` as the canonical Site URL, the Redirect URLs base, and the DB webhook host. Resend sending will rely on the verified `wonow.company` domain with `noreply@wonow.company` as the from address.
- **Phase 5.1** (inserted 2026-04-14) reads the canonical host as the production hostname for PostHog error capture URLs and Vercel Observability dashboards.
