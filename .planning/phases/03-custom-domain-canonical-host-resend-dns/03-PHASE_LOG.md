# Phase 3 Log — Custom Domain + Canonical Host + Resend DNS

**Phase:** 3
**Requirements:** AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05
**Opened:** 2026-04-13 (implicit — domain purchased and `.planning/STATE.md > Pending user inputs` prepared)
**Closed:** 2026-04-14
**Closure mode:** Retroactive. Phase was executed directly by the user outside the `gsd-discuss-phase → gsd-plan-phase → gsd-execute-phase` loop; this log documents the work after the fact at user request.

## Sequence of events

| When | Actor | Event |
|------|-------|-------|
| 2026-04-13 | user | Registered `wonow.company` at Vercel; nameservers resolve to Vercel. |
| 2026-04-13 | user | Decision recorded in `STATE.md § Resolved user inputs`: apex is canonical, `www` redirects. |
| 2026-04-14 ~12:58 BRT | user | Aliased `wonow.company` to `dpl_9S7uoYUr21rgyukh54VY6dqRbzaU` out-of-band (noted in `STATE.md § Next Step`). |
| 2026-04-14 ~13:48 BRT | Vercel CI | New production deploy `dpl_DhsD1qrGmbMDMrFogbkdSY19uUAF` landed on push to `main`; alias rolled forward automatically. |
| 2026-04-14 ~16:55 BRT | user | Added `wonow.company` domain in Resend dashboard to obtain DKIM value. |
| 2026-04-14 ~16:58 BRT | user | Wrote three DNS records via `vercel dns add` (DKIM TXT, SPF TXT, MX). |
| 2026-04-14 ~17:00 BRT | user | Confirmed Resend marks `wonow.company` as `Verified`. |
| 2026-04-14 ~17:05 BRT | user → Claude | "Prossiga com /gsd-autonomous ... Phase 3 feita manualmente. Marque como pronta e prossiga." — triggers retroactive closure. |

## Requirement coverage

| Requirement | Status | Evidence |
|-------------|--------|----------|
| AUTH-01 (Supabase Auth Site URL aligned to canonical host) | DNS prerequisite met; canonical host live at `https://wonow.company`. Supabase dashboard update is Phase 4 work — tracked there. | `03-VERIFICATION.md § Success Criterion 1` |
| AUTH-06 (Resend verified as sending domain for `wonow.company`) | PASS | `03-VERIFICATION.md § Success Criterion 3` |
| DEPLOY-04 (Vercel project attaches custom domain with valid SSL) | PASS | `03-VERIFICATION.md § Success Criterion 1` + `§ Success Criterion 2` |
| DEPLOY-05 (Canonical host enforcement via redirect from non-canonical variant) | PASS (DIVERGENCIA-REFERENCIA: 307 vs 301/308) | `03-VERIFICATION.md § Success Criterion 2` |

**Clarifier on AUTH-01:** the requirement at Phase 3 closure level is "DNS surface ready so Supabase can target apex". The literal Supabase Auth Dashboard rewrite is handled by Phase 4 Success Criterion 1. Closing AUTH-01 at Phase 3 level would be premature — it is kept in-scope of Phase 4.

## Divergências (DIVERGENCIA-REFERENCIA)

1. `DEPLOY-05 redirect status code` — Vercel returns 307; ROADMAP specified 301/308. Functionally equivalent for canonical enforcement; not remediated.
2. `AUTH-06 DMARC omission` — Resend verification does not require `_dmarc` at apex; DMARC is deferred to a later hardening milestone.

Both are preserved in `03-CONTEXT.md § Decisions` and `03-VERIFICATION.md § Success Criterion 2/3` so the audit trail stays complete.

## Closure

- Phase 3 `disk_status` will flip to `complete` once `ROADMAP.md` is updated and the 03-* artifacts are committed.
- `STATE.md` will move the milestone pointer from Phase 3 → Phase 4 and re-flag the Phase 5 split (Phase 5 LEGAL+branding deferred, Phase 5.1 OBS inserted).
- No follow-up work assigned to Phase 3. Downstream effects cascade to Phase 4 and Phase 5.1 as described in `03-VERIFICATION.md § Downstream consumers`.
