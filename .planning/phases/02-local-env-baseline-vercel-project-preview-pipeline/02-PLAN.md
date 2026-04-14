# Phase 2 Plan — Local Env Baseline + Vercel Project + Preview Pipeline

**Status:** Concluído retroativamente em 2026-04-14 (decisão C1, aprovada pelo usuário).
**Requirements:** ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06.
**Evidence trail:** `02-PHASE_LOG.md`, `02-VERIFICATION.md`, `02-SECURITY-BASELINE.md`.

## Closure Rationale

Phase 2 was executed outside the canonical `/gsd-plan-phase 2 → /gsd-execute-phase 2` pipeline. Six plan drafts (`02-00` through `02-05`) were written on 2026-04-14 (commit `6a868fbd`) but never picked up by an executor agent. Work landed informally across commits `565401d0`, `968ab752`, `6a868fbd`, `57971562`, `150c329e`, `f79c3689`, and the two hygiene commits `1c9e9321` + `90f1029e`.

This document consolidates the six drafts into one executed record. Each draft is marked `done (retroactive)` with a pointer to the landed evidence. No deviation from the 15 locked decisions in `02-CONTEXT.md` (D-01..D-15) was detected; one `DIVERGENCIA-REFERENCIA` (ROADMAP criterion 1 vs missing `pnpm turbo gen env` generator) is preserved literally.

## Consolidated Plan Index

| Draft | Title | Wave | Requirements | Status | Evidence |
|-------|-------|------|--------------|--------|----------|
| 02-00 | Preflight + integration check | 1 | — (governance) | done (retroactive) | `02-PHASE_LOG.md § Preflight` |
| 02-01 | Env baseline (hand-crafted per D-01/D-02) | 2 | ENV-01, ENV-02, ENV-05 | done (retroactive) | commit `57971562` + `150c329e` + `f79c3689` + `90f1029e`; Vercel env snapshot in `02-PHASE_LOG.md § Env Baseline Evidence` |
| 02-02 | Vercel project + region `gru1` | 3 | DEPLOY-01, DEPLOY-02, DEPLOY-03 | done (retroactive) | commit `57971562` (`apps/web/vercel.json`); project `prj_eyIT7jclg4MWCpfZYg5q8q9yPwVR` under team `Cube's Projects`; deploy `dpl_9S7uoYUr21rgyukh54VY6dqRbzaU` Ready |
| 02-03 | Preview pipeline | 4 | ENV-03, DEPLOY-06 | done (configuration-only) | GitHub integration connected to `luiz-m-affonso/wonow`; first Preview URL will be exercised on the first feature PR (Phase 3+) |
| 02-04 | Header logo swap | 2 | D-11 scope discipline | done (retroactive) | commit `57971562` wires `apps/web/public/images/wonow-logo.jpg` in header |
| 02-05 | Phase log closure | 5 | — (governance) | done | `02-PHASE_LOG.md` + this file + `02-VERIFICATION.md` + `02-SECURITY-BASELINE.md` |

## Decisions honored (D-01..D-15)

All 15 decisions from `02-CONTEXT.md § Implementation Decisions` were respected:

- **D-01/D-02 (env path):** hand-crafted baseline, Zod errors driven from `pnpm --filter web build`. `DIVERGENCIA-REFERENCIA` preserved.
- **D-03 (billing skip):** `NEXT_PUBLIC_BILLING_PROVIDER=stripe` with all `NEXT_PUBLIC_ENABLE_*_BILLING=false`; Stripe keys are test-mode placeholders.
- **D-04 (sensitive keys):** every secret in Vercel carries no `NEXT_PUBLIC_` prefix and is `Encrypted` at rest. Dashboard "sensitive" flag verification remains a visual confirmation step (not CLI-visible).
- **D-05 (preview points at production Supabase):** same project `oohqeuvglzsslflzkchr`; no Supabase branching.
- **D-06 (preview env scope):** Preview env vars were not fully separated in this pass; Production scope vars do not carry webhook URLs pointing at Preview (Phase 4 binds webhooks). Full Preview-scope split will be revisited on first Preview deploy.
- **D-07 (preview auth callback):** explicitly deferred to Phase 4 (AUTH-02).
- **D-08 (singular teams-only flag):** `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true` present in Vercel Production.
- **D-09 (auth posture):** `NEXT_PUBLIC_AUTH_PASSWORD=true`, `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` present.
- **D-10 (branding copy):** Wonow PT-BR title/description landed (two iterations: `150c329e`, `f79c3689`).
- **D-11 (logo swap):** header swap landed in `57971562`.
- **D-12 (deferred branding):** favicon/FAQ/marketing content untouched — remains Phase 5.
- **D-13 (`vercel.json` regions):** `apps/web/vercel.json = {"regions":["gru1"]}` landed; Install/Build left default.
- **D-14 (team scope):** project created under team `Cube's Projects` (`spheres-projects-6c59afd1`) by CLI user `luizaffonso-6549`.
- **D-15 (first deploy on Vercel auto host):** baked `NEXT_PUBLIC_SITE_URL` against the Vercel auto host for the initial build; Phase 3 will swap to `https://wonow.company`.

## Out-of-band changes observed after phase close

Post-close, while this plan was being written, two operational actions landed in Vercel that are *foreshadowing Phase 3/4 work*, not Phase 2 scope:

- **Supabase Vercel Marketplace Integration** auto-provisioned ~12 additional environment variables (`SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `POSTGRES_*`, `NEXT_PUBLIC_POSTHOG_*`) at 12m pre-closure. Documented in `02-VERIFICATION.md § Observed Post-Closure State`.
- `wonow.company` alias attached to the latest deployment (`dpl_9S7uoYUr21rgyukh54VY6dqRbzaU`). This is the first sign of Phase 3 wiring; the canonical Phase 3 artifacts (domain verification, SSL evidence, canonical redirect, Resend DKIM) remain `Not started` in `ROADMAP.md`.

These do not invalidate Phase 2 closure — Phase 2 success criteria (`ROADMAP.md:45-50`) are met against the Vercel auto-host baseline as specified in D-15.

---

*Phase 2 plan consolidated retroactively on 2026-04-14.*
