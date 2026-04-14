# Wonow v1.0 — Handoff Prompt for Fresh Claude Session

## How to use this file

Run the runbooks automatic open a **fresh Claude Code session in this repo** and paste the prompt block below into the chat. The new agent will pick up exactly where the previous one left off without you having to re-explain context.

---

## Prompt block A — Phase 4 closure only

```
I just finished executing .planning/phases/04-auth-urls-email-templates-resend-smtp-db-webhook/04-RUNBOOK.md.

Pasted my evidence into 04-VERIFICATION.md (open it and read the criterion-by-criterion blocks I filled).

Please:

1. Sanity-check 04-VERIFICATION.md against ROADMAP.md § Phase 4 success criteria. Flag any criterion where the evidence is missing or thin.
2. Generate 04-PHASE_LOG.md following the pattern of 02-PHASE_LOG.md and 03-PHASE_LOG.md (sequence of events table + requirement coverage table + DIVERGENCIA-REFERENCIA section).
3. Update .planning/STATE.md:
   - frontmatter: completed_phases 3 → 4, percent 60 → 80
   - "Last activity" line: Phase 4 closed
   - Current Position: pivot to Phase 5.1
   - Milestone Progress table: mark Phase 4 Complete with date
4. Update .planning/ROADMAP.md Progress table: Phase 4 row → Complete with date.
5. Land closure commit: [WON-10] - docs(infra): close phase 4 (auth + smtp + webhook)
   Body should mention each preserved DIVERGENCIA-REFERENCIA from 04-VERIFICATION.md.
6. Tell me if I should proceed to Phase 5.1 (5.1-RUNBOOK.md is ready) or pause.

Do NOT redo discuss-phase, plan-phase, or execute-phase for Phase 4 — they're already done.
Do NOT touch Phase 5 (DEFERRED LEGAL + branding) — it's out of v1.0 per Decision C2.
Do NOT modify any non-planning code.

Background context already in repo:
- .planning/STATE.md — current milestone state
- .planning/ROADMAP.md — phase plan + Decision C2 split
- .planning/phases/04-.../04-CONTEXT.md — locked decisions
- .planning/phases/04-.../04-PLAN.md — task breakdown
- .planning/phases/04-.../04-RUNBOOK.md — what I just executed
- .planning/phases/04-.../04-VERIFICATION.md — my evidence (just filled)

Recent commits to be aware of:
- 6c1bcad8 close phase 3 retroactively
- 359d93e4 split phase 5 into 5.1 (OBS) + deferred 5 (legal+branding)
- eb1edf77 phase 4 smart discuss context
- <bundled commit hash> phase 4 + 5.1 manual artifacts (PLAN/RUNBOOK/VERIFICATION skeletons)

Linear ticket: WON-10. Commit format: [WON-10] - type(scope): description (scope MUST be one of: compliance, supplier, onboarding, contract, platform, providers, ui, db, infra, auth, i18n, deps).

Talk to me in PT-BR.
```

---

## Prompt block B — Full milestone closure (Phase 4 + Phase 5.1)

```
I finished executing both:
- .planning/phases/04-auth-urls-email-templates-resend-smtp-db-webhook/04-RUNBOOK.md
- .planning/phases/5.1-observability-and-alerts/5.1-RUNBOOK.md

Evidence is pasted into both VERIFICATION.md files. Please:

1. Sanity-check both VERIFICATIONs against their ROADMAP success criteria. Flag any thin or missing evidence.
2. Generate 04-PHASE_LOG.md and 5.1-PHASE_LOG.md following the pattern of 02-PHASE_LOG.md and 03-PHASE_LOG.md.
3. Update .planning/STATE.md:
   - frontmatter: completed_phases 3 → 5, percent 60 → 100 (active phases) — note Phase 5 remains DEFERRED so total milestone coverage is 28/33 active complete + 5/33 deferred
   - Last activity line + Current Position: milestone v1.0 active phases complete; Phase 5 DEFERRED
   - Milestone Progress table: Phase 4 Complete + Phase 5.1 Complete with dates
4. Update .planning/ROADMAP.md Progress table: Phase 4 + 5.1 rows → Complete with dates.
5. Land 2 closure commits (atomic per phase):
   - [WON-10] - docs(infra): close phase 4 (auth + smtp + webhook)
   - [WON-10] - docs(infra): close phase 5.1 (observability + alerts)
   Each body mentions the preserved DIVERGENCIA-REFERENCIA from its VERIFICATION.md.
6. Optionally invoke /gsd-audit-milestone v1.0 to run the milestone-level audit before /gsd-complete-milestone. Phase 5 (LEGAL + branding) will appear in the audit as DEFERRED, not as a gap — that's intentional per Decision C2.
7. Tell me what's left before Wonow v1.0 ships externally (the answer should be: nothing inside this milestone; the deferred Phase 5 is a follow-up hardening milestone separate from go-live).

Do NOT touch Phase 5 (DEFERRED). Do NOT redo discuss/plan/execute for any phase.

Background context already in repo:
- .planning/STATE.md — current milestone state (will need updating)
- .planning/ROADMAP.md — phase plan + Decision C2
- .planning/phases/04-.../*.md — Phase 4 artifacts (CONTEXT, PLAN, RUNBOOK, VERIFICATION just filled)
- .planning/phases/5.1-.../*.md — Phase 5.1 artifacts (CONTEXT, PLAN, RUNBOOK, VERIFICATION just filled)

Recent commits:
- 6c1bcad8 close phase 3 retroactively
- 359d93e4 split phase 5 into 5.1 + deferred 5
- eb1edf77 phase 4 smart discuss context
- <bundled commit hash> phase 4 + 5.1 manual artifacts

Linear ticket: WON-10. Commit format: [WON-10] - type(scope): description (scope MUST be one of: compliance, supplier, onboarding, contract, platform, providers, ui, db, infra, auth, i18n, deps).

Talk to me in PT-BR.
```

---

## Repository state at handoff

### Active branch
`main`

### Recent commits (most recent first)
- `<TBD>` - phase 4 + 5.1 manual execution artifacts (this commit)
- `eb1edf77` - phase 4 smart discuss context
- `359d93e4` - split phase 5 into 5.1 (OBS) + deferred 5 (legal+branding)
- `6c1bcad8` - close phase 3 retroactively (custom domain + resend DNS)
- `6b866999` - close phase 2 with security baseline + infisical policy

### Phase status

| Phase | Status | Owner |
|-------|--------|-------|
| 1. Supabase Production Schema | Complete | (closed 2026-04-14) |
| 2. Local Env Baseline + Vercel Project + Preview Pipeline | Complete | (closed 2026-04-14, retroactive C1) |
| 3. Custom Domain + Canonical Host + Resend DNS | Complete | (closed 2026-04-14, retroactive — manual user execution) |
| 4. Auth URLs + Email Templates + Resend SMTP + DB Webhook | **PENDING USER EXECUTION** of `04-RUNBOOK.md` | Luiz |
| 5.1. Observability + Alerts (OBS-only) | **PENDING USER EXECUTION** of `5.1-RUNBOOK.md` (after Phase 4) | Luiz |
| 5. Legal + Branding | **DEFERRED** (Decision C2) | Follow-up hardening milestone |

### Decisions locked (do not reopen)
- Canonical apex `https://wonow.company`; www → 307 to apex (DIVERGENCIA-REFERENCIA on 301/308).
- DMARC at apex deferred to follow-up milestone.
- Phase 5 LEGAL + branding deferred out of v1.0 per Decision C2.
- Phase 4 grey areas: runbook+user executes Dashboard; webhook secret generated once, no auto-rotation; magic link only via env flag (no UI removal); cross-browser PKCE test BLOCKS Phase 4 closure.
- Phase 5.1 DIVERGENCIA-REFERENCIA pre-accepted on event name (`user.signedUp` vs ROADMAP literal `auth.signed_in`).

### Known issues called out in runbooks
1. `apps/web/supabase/templates/change-email-address.html:173` uses `{{ .ConfirmationURL }}` instead of `{{ .TokenHash }}`. RUNBOOK § 4.5 has the patch ready (Option A). User will choose A/B/C during execution.
2. ROADMAP Phase 4 SC2 says redirect should be 301/308; Vercel default is 307 (carried from Phase 3 DIVERGENCIA-REFERENCIA).

### What's NOT in this handoff
- Application code changes (none planned for Phase 4 except optional template patch; none for Phase 5.1 except the temporary `_test-error` route that gets added and removed).
- Linear ticket updates (WON-10 stays open; closure tasks belong to the new agent's closure commits).
- PR creation (we're committing direct to `main` per existing pattern; no PR workflow).

---

## Why two prompts (A vs B)?

If you do Phase 4 first, ping the agent, then come back later for Phase 5.1: use **Prompt A**, then re-paste **Prompt B** later (with "Phase 4 already closed" tweaked).

If you do both back-to-back without pinging in between: use **Prompt B** directly.

Either way, the agent has full context from the artifacts in the repo — the prompts just tell it what you've done since the last commit so it doesn't waste time re-scanning.
