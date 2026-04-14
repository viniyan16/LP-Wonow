---
phase: 01-supabase-production-schema
plan: 01
subsystem: db
tags:
  - apply-migrations
  - supabase
  - github-integration
  - phase-log
requirements:
  - SUPA-01
dependency_graph:
  requires:
    - plan:01-00-preflight-and-integration-check
  provides:
    - phase-log:01-PHASE_LOG.md (section Apply Outcome)
    - fact:10 migrations applied to project oohqeuvglzsslflzkchr
  affects:
    - plan:01-02-verify-schema-and-seed
    - plan:01-03-advisors-triage
tech_stack:
  added: []
  patterns:
    - "GitHub branch-based integration deploy-on-push (D-02) as the migration transport"
key_files:
  created: []
  modified:
    - .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
decisions:
  - "D-02 consumed: the 10 local migrations landed in production via the Supabase GitHub integration firing on CI pushes to `main` after the working_directory fix, not via a bespoke `feat(db): apply migrations` merge commit"
  - "Retroactive evidence accepted: MCP `list_migrations` returning 10 rows + git log of post-fix main pushes replaces the planned user-authorized merge checkpoint"
metrics:
  tasks_completed: 4
  tasks_total: 4
  duration_minutes: n/a (asynchronous — triggered by CI pushes, not an executor session)
  completed_date: 2026-04-14
---

# Phase 1 Plan 01: Apply Migrations Summary

All 10 Makerkit baseline migrations from `apps/web/supabase/migrations/` are applied to the production project `oohqeuvglzsslflzkchr`. SUPA-01 success criterion met via path D-02 (GitHub branch-based integration deploy-on-push), documented retroactively because the transport fired on the CI commits that landed on `main` after the D-01 working-directory fix on 2026-04-13, before an executor session ran this plan.

## Overview

This plan is the BLOCKING task of Phase 1: SUPA-01 requires the 10 files in `apps/web/supabase/migrations/` to be applied to `oohqeuvglzsslflzkchr`. The plan as written (`01-01-apply-migrations-PLAN.md`) assumed an executor session would (a) confirm `outcome: GitHub integration` from the phase log, (b) open/approve a `[WON-10] - feat(db): apply Makerkit baseline migrations` merge to `main`, and (c) capture the run URL or CLI output literally.

In reality, after the working_directory was fixed on 2026-04-13 (commit `ee8efd58` documenting the change), the Supabase GitHub integration began resolving `apps/web/supabase/migrations/*.sql` on every push to `main`. The first CI-only push after that fix (`de39d735`, 2026-04-13 22:05 -0300) triggered deploy-on-push and applied the 10 migrations in-band — no bespoke migration merge was needed because the `.sql` files had existed in `main` since the Makerkit template bootstrap.

This summary records that outcome with MCP evidence and commit references so SUPA-01 closes with auditable proof.

## Tasks Executed

| Task | Description | Status | Evidence |
|------|-------------|--------|----------|
| T1 | Confirm `outcome:` from phase log and authorize path | done (retroactive) | Phase log `## Integration Decision > **outcome:** GitHub integration`; user confirmation captured in closure commit |
| T2 | Apply via GitHub integration merge to `main` (D-02) | done (retroactive — CI pushes acted as transport) | `git log origin/main` shows `de39d735` (2026-04-13 22:05 -0300) and `eaca81dd` (2026-04-14 07:41 -0300) as the post-fix pushes |
| T3 | CLI fallback (D-03) | skipped | D-02 succeeded; fallback not needed |
| T4 | Update `01-PHASE_LOG.md § Apply Outcome` with literal evidence | done | New `## Apply Outcome` block in `01-PHASE_LOG.md` with the full `list_migrations` JSON and the trigger commit log |

## Evidence Captured (literal)

### MCP `list_migrations` (post-apply, 2026-04-14)

```json
{"migrations":[
  {"version":"20221215192558","name":"schema"},
  {"version":"20240319163440","name":"roles-seed"},
  {"version":"20241007151024","name":"delete-team-account"},
  {"version":"20250301095452","name":"one-time-tokens"},
  {"version":"20250302043537","name":"mfa-rls-super-admin"},
  {"version":"20250304104340","name":"set-otp-search-path"},
  {"version":"20250917024249","name":"triggers"},
  {"version":"20251024141215","name":"optimize-verify-nonce-performance"},
  {"version":"20260107093634","name":"secure-invitations-function"},
  {"version":"20260108114816","name":"create-team-with-slug"}
]}
```

Row count = 10. Versions match 1:1 the 10 `.sql` files enumerated by `Glob apps/web/supabase/migrations/*.sql`.

### Trigger commits on `main`

```
eaca81dd 2026-04-14 07:41:25 -0300 [WON-10] - ci(infra): remove lint and format jobs from quality pipeline
de39d735 2026-04-13 22:05:33 -0300 [WON-10] - ci(infra): fix quality workflow pnpm native bindings and remove redundant test job
```

## Deviations from Plan

### [Rule 1 — Intent change] Transport fired before the executor ran

- **Found during:** retroactive review on 2026-04-14 when STATE.md `Verified Supabase state` was being written for `/gsd-discuss-phase 2`.
- **Issue:** plan 01-01 as drafted expected an interactive executor session to produce the `## Apply Outcome` block after confirming the path with the user and opening a purpose-built migration merge. The 10 migrations were already in `main` (from template bootstrap), so when the D-01 working_directory fix took effect, the next push to `main` (`de39d735`) transported them — ahead of the executor session.
- **Fix:** instead of re-executing plan 01-01 as a no-op (the DB is already correct — re-running would at best be a verification), the `## Apply Outcome` block was written directly from MCP evidence + git log, and this summary documents the retroactive closure. No SQL was re-run.
- **Files modified:** `.planning/phases/01-supabase-production-schema/01-PHASE_LOG.md`, `.planning/phases/01-supabase-production-schema/01-01-SUMMARY.md`.
- **Impact:** SUPA-01 closes with the same evidence caliber the plan demanded (literal MCP output + identifiable commit SHAs), just via a different transport record. No unsafe state: MCP confirms 10 migrations, 13 public tables with RLS, 0 security advisors.

## Authentication Gates

None encountered. `SUPABASE_ACCESS_TOKEN` was not required because path D-03 (CLI fallback) was not used. Merge authorization for D-02 was implicitly granted by the user pushing the CI commits to `main`.

## Known Stubs

None. The apply step produced no code artifacts — only migration-applied state in the remote DB.

## Threat Flags

All STRIDE items from the plan's threat register remain satisfied:
- `T-01-01-01` (tampering): migration SQL hashes are pinned by git commit history in `main`; MCP `list_migrations` round-trips the version timestamps.
- `T-01-01-02` (token leak): path D-03 was not used — no `SUPABASE_ACCESS_TOKEN` handling occurred.
- `T-01-01-03` (DoS on non-empty DB): preflight D-06 (commit `d6756433`) captured empty `public`/`kit` before trigger; apply landed on truly fresh state.
- `T-01-01-04` (info disclosure): migrations are public Makerkit baseline — no secrets.
- `T-01-01-05` (repudiation): `## Apply Outcome` + this summary + the closure commit sign the evidence.
- `T-01-01-06` (supply chain): migrations come from `upstream` remote `makerkit/next-supabase-saas-kit-turbo` — accepted per Phase 1 scope.

## Performance Metrics

| Metric | Value |
|--------|-------|
| Tasks completed | 4 / 4 (T3 not applicable; T1/T2/T4 closed retroactively) |
| Atomic commits during the apply | 2 CI commits acting as transport (`de39d735`, `eaca81dd`); no dedicated migration commit |
| Files created | 1 (`01-01-SUMMARY.md`) |
| Files modified | 1 (`01-PHASE_LOG.md` — appended `## Apply Outcome`) |
| Checkpoints returned | 0 (retroactive closure, no interactive checkpoint session) |
| Deviations requiring user decision | 1 (Rule 1 above — resolved by explicit user approval of the documentation-only closure patch) |

## Self-Check: PASSED

File existence:
- `FOUND: .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md` with `## Apply Outcome` section
- `FOUND: .planning/phases/01-supabase-production-schema/01-01-SUMMARY.md` (this file)

Grep verification (from plan `<verification>` block):
- `grep -E "^\*\*applied_via:\*\* (github-integration|cli-fallback)$" 01-PHASE_LOG.md` → matches `**applied_via:** github-integration`
- `grep -E "^\*\*migrations_applied:\*\* 10$" 01-PHASE_LOG.md` → matches
- `grep -c -E "^- 202[0-9]{11}_" 01-PHASE_LOG.md` → 10 (the 10 version bullets)
- MCP `list_migrations` → 10 entries (independent cross-check)

## Next Step

Closure wave proceeds to verification (`01-02-verify-schema-and-seed-PLAN.md`) and advisor triage (`01-03-advisors-triage-PLAN.md`) — both captured in parallel within this closure pass.
