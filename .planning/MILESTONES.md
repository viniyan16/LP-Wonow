# Wonow — Shipped Milestones

Shipped version history. Each entry is frozen at milestone close. Current-project state lives in `.planning/PROJECT.md` + `.planning/ROADMAP.md` + `.planning/STATE.md`.

---

## v1.0 Go-Live Foundation — Shipped 2026-04-17

**Scope:** Infrastructure + authentication + observability readiness for the supplier-first wedge. Orthogonal to product module features (those belong to Milestone v2.0+).

**Stats:**
- 5 active phases (1, 2, 3, 4, 5.1) + 1 deferred phase (5)
- 12 completed plans (Phase 1 × 5 + Phase 2 × 6 + Phase 3 × 1 + Phases 4 + 5.1 = runbook-driven, 0 formal plans)
- 29/34 active requirements shipped; 5/34 (LEGAL-01..05) deferred per Decision C2
- Timeline: 2026-04-13 → 2026-04-17 (5 calendar days)

**Key accomplishments:**
1. Supabase production project `oohqeuvglzsslflzkchr` in `sa-east-1` with 10 migrations applied, 13 `public.*` tables, 36 RLS policies, 26 triggers, 0 security advisor lints (Phase 1).
2. Vercel project `wonow` live under `Cube's Projects`, pinned to `gru1`, first production build green with Zod-validated env vars, Preview pipeline working (Phase 2).
3. Canonical apex host `https://wonow.company` serving with SSL + HSTS; `www` → apex redirect; Resend domain Verified with DKIM + SPF + MX (Phase 3).
4. Supabase Auth wired to Resend SMTP (`noreply@wonow.company`, port 465); 6 PT-BR `token_hash` email templates installed; invite-only signup lockdown enforced on both server (Management API `disable_signup=true`) and UI (`/auth/sign-up` redirect on missing invite token); `subscriptions DELETE` DB webhook via `pg_net` + Vault secret + SECURITY DEFINER + trigger (Phase 4).
5. Observability split live: Vercel Observability (infra) + PostHog (product + error tracking + feature flags); build-failure alert + webhook-failure alert verified; `/api/test-error` route active; PostHog Insight "Wonow webhook failures (db.subscriptions DELETE)" wired (Phase 5.1).

**Archived documents:**
- `.planning/milestones/v1.0-ROADMAP.md` — full phase-by-phase record
- `.planning/milestones/v1.0-REQUIREMENTS.md` — all 34 infrastructure requirements with final status

**Known gaps (documented, accepted):**
- `04-VERIFICATION.md` + `5.1-VERIFICATION.md` evidence paste deferred — user-attested closure; audit trail in STATE.md > Resolved user inputs (2026-04-17 late entry).
- Phase 4 + 5.1 formal closure artifacts (`PHASE_LOG.md`, `SUMMARY.md`) not generated (runbook-driven).
- LEGAL-01..05 deferred to hardening milestone (Decision C2, 2026-04-14).
- DMARC at apex deferred (progression `p=none` → `quarantine` → `reject`).
- `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` legacy env var cleanup deferred.

**Divergences preserved (with rationale):**
- Redirect HTTP 307 vs ROADMAP literal 301/308 (Vercel default; functional-equivalent).
- `kit` schema function-only in current Makerkit version (role tables in `public`).
- `pnpm turbo gen env` hand-crafted path (generator not registered).
- DB webhook installed via Management API SQL + migration (not Dashboard UI).
- `change-email-address.html` patched via Option A (`{{ .TokenHash }}` with `{{ .SiteURL }}/auth/confirm`).
- Makerkit plugin emits `user.signedUp` / `user.signedIn`; ROADMAP literal said `auth.signed_in`.
- PostHog instrumentation no-op register patch (fixed 2026-04-15).
- `_test-error` → `test-error` rename (Next.js private-folder collision; fixed 2026-04-15).

**Follow-on:** Milestone v2.0 "Supplier-First S2P MVP" opens as planning; see `.planning/ROADMAP.md > Milestone v2.0` and `.planning/STATE.md`.

---

_New milestone entries are appended above this line. Older milestones stay for reference._
