---
phase: 02-local-env-baseline-vercel-project-preview-pipeline
plan: 00
type: execute
wave: 1
depends_on: []
files_modified:
  - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
autonomous: true
requirements:
  - DEPLOY-01
must_haves:
  truths:
    - "Vercel CLI is authenticated as `luizaffonso-6549` and the active scope is `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`)."
    - "Supabase project `oohqeuvglzsslflzkchr` is reachable and returns the same verified shape captured in STATE.md § Verified Supabase state (2026-04-14) — 10 migrations, 13 public tables, 0 security advisors."
    - "Local repo is on `main` with a clean working tree before any Phase 2 edits land; no stray `.vercel/` or uncommitted `.env.local` exists."
    - "Wonow logo asset `apps/web/public/images/wonow-logo.jpg` exists and is readable (required by Plan 04)."
  artifacts:
    - path: ".planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md"
      provides: "Sections `## Preflight` with literal CLI/MCP evidence for Vercel auth, Supabase shape, repo cleanliness, logo asset."
      contains: "outcome:"
  key_links:
    - from: "Preflight verification"
      to: "Plan 01 (env baseline) and Plan 02 (vercel project)"
      via: "Line `outcome:` in 02-PHASE_LOG.md"
      pattern: "outcome: (PREFLIGHT_OK|PREFLIGHT_BLOCKED)"
---

<objective>
Run the mandatory preflight for Phase 2 before any write happens. Confirm Vercel CLI auth + team scope (D-14), Supabase production shape (foundation from Phase 1), repo cleanliness, and the presence of the Wonow logo asset (D-11). Emit a literal `outcome:` line in `02-PHASE_LOG.md` — either `PREFLIGHT_OK` (proceed to Plan 01) or `PREFLIGHT_BLOCKED` (stop the phase and reopen with the user).

Purpose: DEPLOY-01 requires the project to be created in the **correct** team under an **authenticated** CLI. Phase 1 verified the DB but cache freshness must be confirmed before Plan 01 starts relying on Supabase URL/keys. This task is read-only; no files outside `02-PHASE_LOG.md` are written.

Output: `02-PHASE_LOG.md` with `## Preflight` section + `outcome:` token.
</objective>

<execution_context>
Communication language: PT-BR with user. Commit format `[WON-10] - docs(infra): phase 2 preflight`. This plan does not run `pnpm install`, `vercel link`, or any mutating command.
</execution_context>

<context>
@.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md
@.planning/STATE.md
@.planning/REQUIREMENTS.md
@docs/going-to-production/vercel.mdoc
</context>

<tasks>

<task type="auto">
  <id>02-00-T1</id>
  <name>Task 1: Verify Vercel CLI auth + team scope (D-14)</name>
  <read_first>
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § decisions (D-14)
    - .planning/STATE.md § "Verified Vercel state (2026-04-13, via CLI 48.9.0)"
  </read_first>
  <action>
    Run (no writes):

    ```bash
    vercel whoami
    vercel teams ls
    vercel project ls --scope Cube\'s\ Projects 2>&1 | head -40 || true
    ```

    Expected:
    - `vercel whoami` returns `luizaffonso-6549`.
    - `vercel teams ls` includes `Cube's Projects` (slug `spheres-projects-6c59afd1` or similar; team id `team_J4TSYrBcNDAVxwarp3E5KgEg` per STATE).
    - `vercel project ls --scope "Cube's Projects"` returns an empty list (0 projects) or errors cleanly with "No projects found" — this is the expected pre-Plan-02 state.

    If `whoami` fails or returns a different user, STOP: write `outcome: PREFLIGHT_BLOCKED — vercel not authenticated` to the phase log and ask the user to run `vercel login` before resuming.

    Record literal CLI output under `## Preflight > Vercel` in `02-PHASE_LOG.md`.
  </action>
  <verify>
    <automated>
      vercel whoami | grep -qi 'luizaffonso-6549' && vercel teams ls | grep -qi "Cube's Projects"
    </automated>
  </verify>
  <done>Phase log contains literal output of `vercel whoami` + `vercel teams ls`. User is `luizaffonso-6549`, team `Cube's Projects` is visible.</done>
</task>

<task type="auto">
  <id>02-00-T2</id>
  <name>Task 2: Re-verify Supabase production shape via MCP (foundation check)</name>
  <read_first>
    - .planning/STATE.md § "Verified Supabase state (2026-04-14, via MCP)"
    - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
  </read_first>
  <action>
    Call via MCP (`plugin_supabase_supabase`):
    1. `list_migrations` for project `oohqeuvglzsslflzkchr` → expect 10 entries matching the versions listed in STATE.md (from `20221215192558_schema` through `20260108114816_create-team-with-slug`).
    2. `list_tables` for `{ project_id: "oohqeuvglzsslflzkchr", schemas: ["public"] }` → expect exactly these 13 table names: `accounts`, `accounts_memberships`, `billing_customers`, `config`, `invitations`, `nonces`, `notifications`, `order_items`, `orders`, `role_permissions`, `roles`, `subscription_items`, `subscriptions`.
    3. `get_advisors` for `{ project_id: "oohqeuvglzsslflzkchr", type: "security" }` → expect `lints: []`.

    If ANY of the three diverges from the STATE.md baseline, STOP and write `outcome: PREFLIGHT_BLOCKED — supabase drift detected: <detail>` to the phase log. Do not silently "refresh" the baseline.

    Record the three MCP responses literally (truncate long payloads; keep table names + migration versions verbatim) under `## Preflight > Supabase` in `02-PHASE_LOG.md`.
  </action>
  <verify>
    <automated>
      # Validation is the MCP response inspection itself; the checker will re-read the three blocks in 02-PHASE_LOG.md and confirm:
      # - 10 migrations whose versions match STATE.md literally
      # - 13 public.* table names, exact set
      # - advisors lints: [] (empty array)
      echo 'MCP inspection — see 02-PHASE_LOG.md § Preflight > Supabase'
    </automated>
  </verify>
  <done>Phase log contains literal MCP output for `list_migrations`, `list_tables`, `get_advisors`. All three match STATE.md § Verified Supabase state (2026-04-14).</done>
</task>

<task type="auto">
  <id>02-00-T3</id>
  <name>Task 3: Confirm repo cleanliness + logo asset presence</name>
  <read_first>
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § decisions (D-11)
    - apps/web/public/images/wonow-logo.jpg (file existence only)
  </read_first>
  <action>
    Run (no writes):

    ```bash
    git status --porcelain
    git rev-parse --abbrev-ref HEAD
    test -f apps/web/public/images/wonow-logo.jpg && stat apps/web/public/images/wonow-logo.jpg
    ls -la .vercel 2>/dev/null || echo '.vercel missing — expected'
    grep -E '^(\\.env\\*\\.local|\\.vercel)$' .gitignore
    ```

    Expected:
    - Branch = `main` (per `.planning/config.json > git.branching_strategy=none`).
    - `git status --porcelain` is empty OR only contains the files already noted in the snapshot header of this session (`.planning/config.json`, `Wonow.md`, `docs/superpowers/plans/`). If unrelated dirty files exist, STOP and ask the user.
    - `apps/web/public/images/wonow-logo.jpg` exists (1.8K as seen in STATE-derived listing).
    - `.vercel/` directory absent (no prior `vercel link` in the repo).
    - `.gitignore` already excludes `.env*.local` and `.vercel` (root `.gitignore` already does).

    Record the five outputs literally under `## Preflight > Repo` in `02-PHASE_LOG.md`.
  </action>
  <verify>
    <automated>
      test -f apps/web/public/images/wonow-logo.jpg &amp;&amp; \
        [ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] &amp;&amp; \
        grep -q '^\.env\*\.local$' .gitignore &amp;&amp; \
        grep -q '^\.vercel$' .gitignore
    </automated>
  </verify>
  <done>Phase log shows branch `main`, clean-or-known-dirty status, logo asset present, `.vercel` absent, gitignore covers `.env*.local` + `.vercel`.</done>
</task>

<task type="auto">
  <id>02-00-T4</id>
  <name>Task 4: Write preflight outcome to phase log + commit</name>
  <read_first>
    - Results of T1, T2, T3
  </read_first>
  <action>
    Create or update `.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md` with this skeleton (append `## Preflight` section containing the T1/T2/T3 blocks, plus a trailing `outcome:` line):

    ```markdown
    # Phase 2 Log — Local Env Baseline + Vercel Project + Preview Pipeline

    **Started:** <YYYY-MM-DD>
    **Requirements:** ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06

    ## Preflight

    ### Vercel
    <literal output from T1>

    ### Supabase
    <literal output from T2>

    ### Repo
    <literal output from T3>

    outcome: PREFLIGHT_OK
    ```

    If any of T1/T2/T3 failed, write `outcome: PREFLIGHT_BLOCKED — <reason>` instead and STOP the phase.

    Commit:
    ```bash
    git add .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
    git commit -m "[WON-10] - docs(infra): phase 2 preflight outcome"
    ```
  </action>
  <verify>
    <automated>
      grep -q '^outcome: PREFLIGHT_OK$' .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
    </automated>
  </verify>
  <done>Phase log contains `outcome: PREFLIGHT_OK` and one commit is on `main` with message `[WON-10] - docs(infra): phase 2 preflight outcome`.</done>
</task>

</tasks>

<verification>
Manual spot-check: open `02-PHASE_LOG.md`, confirm the three Preflight subsections have literal CLI/MCP output and the trailing `outcome:` line is exactly `PREFLIGHT_OK`. Git log shows a single preflight commit.
</verification>

<success_criteria>
Preflight outcome is `PREFLIGHT_OK`, evidence is literal (not paraphrased), and no production file has been mutated. The phase is cleared to proceed to Plan 01.
</success_criteria>

<rollback>
If `PREFLIGHT_BLOCKED` is written, revert via `git reset --hard HEAD~1` (only if the commit already landed) and reopen the discuss-phase flow — do **not** proceed to Plan 01.
</rollback>

<output>
`.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md`
</output>
