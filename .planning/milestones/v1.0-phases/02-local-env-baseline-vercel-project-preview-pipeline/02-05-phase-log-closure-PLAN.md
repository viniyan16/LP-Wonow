---
phase: 02-local-env-baseline-vercel-project-preview-pipeline
plan: 05
type: execute
wave: 5
depends_on:
  - 02-01
  - 02-02
  - 02-03
  - 02-04
files_modified:
  - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
  - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-VERIFICATION.md
autonomous: true
requirements:
  - ENV-01
  - ENV-02
  - ENV-03
  - ENV-05
  - DEPLOY-01
  - DEPLOY-02
  - DEPLOY-03
  - DEPLOY-06
must_haves:
  truths:
    - "Every ROADMAP Phase 2 success criterion (1–5) has a literal evidence block in `02-VERIFICATION.md` referencing the exact command output that proves it."
    - "DIVERGENCIA-REFERENCIA for ENV-01 (missing `pnpm turbo gen env` generator) is recorded explicitly in `02-PHASE_LOG.md § Closure`."
    - "The phase log's `## Closure` section states the outcome (`PHASE_2_CLOSED`) and the canonical Production URL baked into `NEXT_PUBLIC_SITE_URL`, which Phase 3 will replace with `https://wonow.company`."
    - "No scope creep happened: the commit history for Phase 2 touches only the files declared in the plans' `files_modified`, and untouched Makerkit assets (favicon, marketing content, legal pages) are explicitly listed as deferred to Phase 5."
  artifacts:
    - path: ".planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-VERIFICATION.md"
      provides: "One evidence block per ROADMAP Phase 2 criterion (1–5) with the literal command + output that proves it."
      contains: "Criterion 3:"
    - path: ".planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md"
      provides: "Canonical phase log with `## Closure` section, DIVERGENCIA-REFERENCIA note, deferred items for Phase 5."
      contains: "outcome: PHASE_2_CLOSED"
  key_links:
    - from: "02-VERIFICATION.md § Criterion N"
      to: "ROADMAP.md § Phase 2 § Success Criteria N"
      via: "Numeric alignment (1→1, 2→2, 3→3, 4→4, 5→5)"
      pattern: "Criterion [1-5]:"
---

<objective>
Close Phase 2 with a canonical artifact pair: `02-PHASE_LOG.md § Closure` (outcome + deviations + deferred items) and `02-VERIFICATION.md` (one evidence block per ROADMAP success criterion). Mirrors the Phase 1 closure structure (`01-PHASE_LOG.md` + `01-VERIFICATION.md`).

Purpose: provides the auditable trace that Phase 2 is complete, distinct from the plan-level logs. Downstream phases (3, 4, 5) and the milestone `/gsd-complete-milestone` step read these files to verify requirements coverage.

Output: two files under `.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/`.
</objective>

<execution_context>
This plan assumes Plans 00–04 have all committed. It does not re-run Vercel CLI or MCP — it only consolidates evidence already captured in `02-PHASE_LOG.md` and transcribes it into `02-VERIFICATION.md`. If a required evidence block is missing from earlier sections, the plan stops and flags which earlier plan to re-execute.
</execution_context>

<context>
@.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md
@.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
@.planning/ROADMAP.md
@.planning/REQUIREMENTS.md
@.planning/phases/01-supabase-production-schema/01-VERIFICATION.md
</context>

<tasks>

<task type="auto">
  <id>02-05-T1</id>
  <name>Task 1: Verify all evidence blocks are present in `02-PHASE_LOG.md`</name>
  <read_first>
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
  </read_first>
  <action>
    Confirm `02-PHASE_LOG.md` contains all of these sections (each written by the preceding plans):

    - `## Preflight` (from Plan 00)
    - `## Env baseline` including literal variable-name list + build success tail + DIVERGENCIA-REFERENCIA note + ENV-05 residual block (from Plan 01)
    - `## Vercel project` including link output, inspect output, `vercel env ls production`, first-deploy log tail, `curl -I` head (from Plan 02)
    - `## Preview pipeline` including `vercel env ls preview`, `PREVIEW_PR_URL`, `PREVIEW_URL`, `curl -I` head, absence token (from Plan 03)

    Run:
    ```bash
    for section in 'Preflight' 'Env baseline' 'Vercel project' 'Preview pipeline'; do
      grep -q "^## $section" .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md \
        || { echo "MISSING SECTION: ## $section" ; exit 1 ; }
    done
    echo 'ALL_SECTIONS_PRESENT'
    ```

    If a section is missing, STOP and identify which plan (00/01/02/03) needs to be re-executed. Do NOT synthesize missing evidence.
  </action>
  <verify>
    <automated>
      grep -qE '^## Preflight$' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md &amp;&amp; \
      grep -qE '^## Env baseline$' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md &amp;&amp; \
      grep -qE '^## Vercel project$' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md &amp;&amp; \
      grep -qE '^## Preview pipeline$' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
    </automated>
  </verify>
  <done>All four sections exist in the phase log.</done>
</task>

<task type="auto">
  <id>02-05-T2</id>
  <name>Task 2: Write `02-VERIFICATION.md` with one block per ROADMAP success criterion</name>
  <read_first>
    - .planning/ROADMAP.md § Phase 2 § Success Criteria (1–5)
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
    - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md (layout reference)
  </read_first>
  <action>
    Create `.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-VERIFICATION.md` with the structure below. Populate each `Command:` / `Evidence:` block with the literal values already captured in `02-PHASE_LOG.md`. Do NOT paraphrase.

    ```markdown
    # Phase 2 Verification — Local Env Baseline + Vercel Project + Preview Pipeline

    **Status:** PASS
    **Closed:** <YYYY-MM-DD>
    **Requirements covered:** ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06

    ---

    ## Criterion 1 — `.env.local` reconciled, no `MISSING` entries (ENV-01)

    Command:
    ```
    pnpm --filter web build
    ```

    Evidence: <paste the tail of /tmp/wonow-phase2-build.log from Plan 01 T2 — the successful build summary lines, no Zod error>.

    **DIVERGENCIA-REFERENCIA:** ROADMAP criterion 1 cites `pnpm turbo gen env`. That generator is not registered in `turbo/generators/config.ts`. D-01 directed the hand-craft path; outcome (reconciled `.env.local`, zero `MISSING`) is preserved. Future tech debt: register the generator (deferred, see 02-CONTEXT § Deferred).

    ---

    ## Criterion 2 — Vercel project in correct team with correct settings (DEPLOY-01 + DEPLOY-02 + DEPLOY-03)

    Command:
    ```
    vercel project inspect wonow-web --scope "Cube's Projects"
    cat apps/web/vercel.json
    ```

    Evidence: <paste the inspect output showing `Framework Preset: Next.js`, `Root Directory: apps/web`, the final install/build command (default or `pnpm i` + `pnpm run build` fallback), and the `{"regions":["gru1"]}` content>.

    ---

    ## Criterion 3 — First Production build succeeds on auto-generated Vercel host (ENV-02 production)

    Command:
    ```
    vercel deploy --prod --yes --scope "Cube's Projects"
    curl -I https://<auto-host>.vercel.app
    ```

    Evidence: <paste the `✔ Production: https://…vercel.app` line from /tmp/wonow-first-deploy.log and the 2xx/3xx `curl -I` head>.

    ---

    ## Criterion 4 — PR produces working Preview URL with preview env, no webhooks (DEPLOY-06 + ENV-03)

    Commands:
    ```
    vercel env ls preview
    curl -I <PREVIEW_URL>
    ```

    Evidence: <paste `PREVIEW_PR_URL`, `PREVIEW_URL`, 2xx/3xx `curl -I` head, and the `NO_WEBHOOK_POINTS_AT_PREVIEW` absence token from Plan 03 T3>.

    Notes:
    - Preview and Production share Supabase project `oohqeuvglzsslflzkchr` per D-05.
    - Supabase preview Redirect URL wildcard is deferred to Phase 4 (AUTH-02) per D-07.

    ---

    ## Criterion 5 — No `NEXT_PUBLIC_` secret leak + no trailing slash on SITE_URL (ENV-05)

    Commands (local + Vercel):
    ```
    rg -n '^NEXT_PUBLIC_(SUPABASE_SECRET_KEY|STRIPE_SECRET_KEY|STRIPE_WEBHOOK_SECRET|SUPABASE_DB_WEBHOOK_SECRET|RESEND_API_KEY|EMAIL_PASSWORD)' apps/web/.env apps/web/.env.production apps/web/.env.development
    rg -n '^NEXT_PUBLIC_SITE_URL=.*/$' apps/web/.env apps/web/.env.production apps/web/.env.development
    # Vercel Production scope
    vercel env pull /tmp/wonow-prod-pull.env --environment=production --yes
    grep -E '^NEXT_PUBLIC_SITE_URL=.*/$' /tmp/wonow-prod-pull.env
    # Vercel Preview scope
    vercel env pull /tmp/wonow-preview-pull.env --environment=preview --yes
    grep -E '^NEXT_PUBLIC_SITE_URL=.*/$' /tmp/wonow-preview-pull.env
    ```

    Evidence: <paste the `NO_LEAK` / `NO_TRAILING_SLASH` / `NO_LEAK_PREVIEW` / `NO_TRAILING_SLASH_PREVIEW` tokens from Plan 01 T5, Plan 02 T6, Plan 03 T1>.

    ---

    ## Requirement → Evidence Map

    | Requirement | Criterion | Artifact block |
    |-------------|-----------|----------------|
    | ENV-01 | 1 | Criterion 1 (with DIVERGENCIA-REFERENCIA) |
    | ENV-02 | 1, 3, 4 | Criterion 1 (local), 3 (production), 4 (preview) |
    | ENV-03 | 4 | Criterion 4 |
    | ENV-05 | 5 | Criterion 5 |
    | DEPLOY-01 | 2 | Criterion 2 |
    | DEPLOY-02 | 2, 3 | Criterion 2 (settings), 3 (first build) |
    | DEPLOY-03 | 2 | Criterion 2 (`vercel.json` content) |
    | DEPLOY-06 | 4 | Criterion 4 |
    ```

    Fill every `<paste …>` placeholder with the literal text from `02-PHASE_LOG.md`. If any placeholder would remain empty, STOP — upstream plan evidence is missing.
  </action>
  <verify>
    <automated>
      test -f .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-VERIFICATION.md &amp;&amp; \
      for c in 1 2 3 4 5; do
        grep -q "^## Criterion $c " .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-VERIFICATION.md || exit 1
      done &amp;&amp; \
      ! grep -q '&lt;paste' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-VERIFICATION.md
    </automated>
  </verify>
  <done>`02-VERIFICATION.md` exists, has 5 criterion blocks, has no unfilled `<paste …>` placeholders, and the requirement→evidence map table is present.</done>
</task>

<task type="auto">
  <id>02-05-T3</id>
  <name>Task 3: Append `## Closure` section to `02-PHASE_LOG.md`</name>
  <read_first>
    - Result of T2
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § Deferred
  </read_first>
  <action>
    Append to `02-PHASE_LOG.md` (after the existing sections):

    ```markdown

    ## Closure

    **Status:** PHASE_2_CLOSED
    **Closed:** <YYYY-MM-DD>
    **Canonical Production host (D-15):** https://<auto-host>.vercel.app (replaced by `https://wonow.company` in Phase 3)

    ### Evidence pointer
    - ROADMAP Phase 2 success criteria 1–5 → `02-VERIFICATION.md`.

    ### DIVERGENCIA-REFERENCIA
    - ROADMAP Phase 2 criterion 1 references `pnpm turbo gen env`. Generator is not registered in `turbo/generators/config.ts` (only `package`, `keystatic`, `setup`, `cloudflare`, `docker` are registered). Outcome preserved via D-01 hand-craft path. Future tech debt: register the generator — deferred, tracked in `02-CONTEXT.md § Deferred`.

    ### Deferred to Phase 3
    - Custom domain attachment for `wonow.company` (DEPLOY-04, DEPLOY-05, AUTH-01, AUTH-06).
    - Swap of `NEXT_PUBLIC_SITE_URL` from Vercel auto-host to `https://wonow.company` (D-15).

    ### Deferred to Phase 4
    - Supabase Auth Site URL / Redirect URLs, including the Vercel preview wildcard (AUTH-02, D-07).
    - Resend SMTP + `RESEND_API_KEY` (ENV-04, AUTH-03–AUTH-05).
    - `SUPABASE_DB_WEBHOOK_SECRET` real value + `public.subscriptions DELETE` DB webhook (SUPA-03, SUPA-04).
    - Switch of `MAILER_PROVIDER` from `nodemailer` to `resend` in Vercel Production + Preview.

    ### Deferred to Phase 5
    - Favicon set (`apps/web/public/images/favicon/*`) — LEGAL-03.
    - Marketing content + FAQ + blog placeholders in `apps/web/content/` — LEGAL-04/05.
    - Dark/light theme polish for the new logo.
    - LGPD Privacy Policy + ToS — LEGAL-01/02.
    - Observability + alerts — OBS-01–05.

    ### Scope guarantees
    - No billing code introduced (D-03 held).
    - No OAuth provider enabled (D-09 held).
    - Teams-only singular posture set everywhere (`apps/web/.env` + Vercel Production + Preview) (D-08 held).

    outcome: PHASE_2_CLOSED
    ```

    Fill the `<auto-host>` and `<YYYY-MM-DD>` placeholders using the captured `PRODUCTION_URL` and today's date.
  </action>
  <verify>
    <automated>
      grep -q '^outcome: PHASE_2_CLOSED$' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md &amp;&amp; \
      grep -q '^## Closure$' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md &amp;&amp; \
      grep -q 'DIVERGENCIA-REFERENCIA' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
    </automated>
  </verify>
  <done>Phase log has `## Closure` with `outcome: PHASE_2_CLOSED`, DIVERGENCIA-REFERENCIA note, and explicit deferred lists for Phases 3/4/5.</done>
</task>

<task type="auto">
  <id>02-05-T4</id>
  <name>Task 4: Commit closure artifacts</name>
  <read_first>
    - Result of T1, T2, T3
    - docs/engineering/commit-conventions.md
  </read_first>
  <action>
    ```bash
    git status --porcelain
    git add .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md \
            .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-VERIFICATION.md
    git commit -m "[WON-10] - docs(infra): close phase 2 vercel production preview baseline"
    git log -1 --pretty='%h %s'
    ```
  </action>
  <verify>
    <automated>
      git log -1 --pretty=%s | grep -q '\[WON-10\] - docs(infra): close phase 2'
    </automated>
  </verify>
  <done>One closure commit on `main`; Phase 2 is formally closed.</done>
</task>

</tasks>

<verification>
1. `02-VERIFICATION.md` has 5 Criterion blocks, each with literal evidence — no unfilled placeholders.
2. `02-PHASE_LOG.md` ends with `outcome: PHASE_2_CLOSED`.
3. Requirement→Evidence map table covers all 8 Phase 2 requirements (ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06).
4. DIVERGENCIA-REFERENCIA note is present in both files (or at least in the phase log `## Closure`).
5. Deferred items for Phases 3/4/5 are explicitly enumerated — no scope creep.
</verification>

<success_criteria>
Phase 2 is closed. All 8 requirements are mapped to evidence blocks. The canonical Production URL is noted as the interim value that Phase 3 will swap to `https://wonow.company`. `/gsd-transition` to Phase 3 can now run cleanly.
</success_criteria>

<rollback>
If closure evidence reveals a gap (e.g., criterion 4 cannot be filled because Plan 03 T2 was never completed), revert the closure commit with `git revert HEAD` and reopen the relevant upstream plan — do not fabricate evidence.
</rollback>

<output>
`02-PHASE_LOG.md § Closure` (appended), `02-VERIFICATION.md` (new).
</output>
