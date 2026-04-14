---
phase: 02-local-env-baseline-vercel-project-preview-pipeline
plan: 01
type: execute
wave: 2
depends_on:
  - 02-00
files_modified:
  - apps/web/.env.local
  - apps/web/.env
  - apps/web/vercel.json
  - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
autonomous: false
requirements:
  - ENV-01
  - ENV-02
  - ENV-05
  - DEPLOY-03
user_setup:
  - service: supabase-dashboard
    why: "User must provide the production `NEXT_PUBLIC_SUPABASE_PUBLIC_KEY` (anon / publishable) and `SUPABASE_SECRET_KEY` (service role / secret) from Dashboard → Settings → API for project `oohqeuvglzsslflzkchr`. These are never committed; they are typed into `apps/web/.env.local` for local validation and later pushed to Vercel via Plan 02."
    dashboard_config:
      - task: "Copy Supabase keys for Wonow Project"
        location: "https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/settings/api"
must_haves:
  truths:
    - "`apps/web/.env.local` exists (git-ignored), contains every Zod-required variable listed in `docs/going-to-production/production-environment-variables.mdoc`, and `pnpm --filter web build` succeeds locally with zero `MISSING` / `Invalid value` errors in the Zod validation step."
    - "No secret (`SUPABASE_SECRET_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SUPABASE_DB_WEBHOOK_SECRET`, `RESEND_API_KEY`) appears with a `NEXT_PUBLIC_` prefix anywhere in `apps/web/.env*`."
    - "`apps/web/.env` teams-only posture flipped from plural-legacy `NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY=false` to canonical singular `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true`; `NEXT_PUBLIC_PRODUCT_NAME`, `NEXT_PUBLIC_SITE_TITLE`, `NEXT_PUBLIC_SITE_DESCRIPTION` carry the PT-BR Wonow values from D-10."
    - "`apps/web/vercel.json` exists with exactly `{ \"regions\": [\"gru1\"] }` and no install/build override."
  artifacts:
    - path: "apps/web/.env.local"
      provides: "Hand-crafted local reconciliation against the Makerkit canonical env spec — DIVERGENCIA-REFERENCIA for the missing `pnpm turbo gen env` generator."
      contains: "SUPABASE_SECRET_KEY="
    - path: "apps/web/.env"
      provides: "Shared public defaults — teams-only singular flag + Wonow branding in PT-BR."
      contains: "NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true"
    - path: "apps/web/vercel.json"
      provides: "Region pin `gru1` per DEPLOY-03 / D-13."
      contains: "gru1"
  key_links:
    - from: "apps/web/.env.local (hand-crafted)"
      to: "apps/web/config/feature-flags.config.ts Zod schema"
      via: "build-time validation during `pnpm --filter web build`"
      pattern: "NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true"
    - from: "D-13 region pin"
      to: "DEPLOY-03 verification in Plan 02"
      via: "apps/web/vercel.json"
      pattern: "\"regions\":\\s*\\[\\s*\"gru1\"\\s*\\]"
---

<objective>
Reconcile the local env against `docs/going-to-production/production-environment-variables.mdoc` by hand-crafting `apps/web/.env.local`, flip `apps/web/.env` to the teams-only singular posture with PT-BR Wonow branding, and create `apps/web/vercel.json` with the `gru1` region pin. Verification target: `pnpm --filter web build` succeeds locally with no Zod error — this is the authoritative ENV-01 / ENV-02 evidence per D-02.

Purpose: produces the literal artifacts the phase is built around (D-01, D-02, D-08, D-09, D-10, D-13). Zod validation at build time is the enforcement mechanism; every missing variable surfaces as a specific build error that is added to `.env.local` and the loop repeats until the build passes.

Output: `apps/web/.env.local` (git-ignored), `apps/web/.env` (diff: singular teams-only + branding), `apps/web/vercel.json` (new).
</objective>

<execution_context>
Commit format: `[WON-10] - type(scope): msg` with scopes `platform` (env schema / feature flags) and `infra` (vercel.json). The `.env.local` file MUST NOT be committed — it is git-ignored via `.env*.local` in root `.gitignore`. Verify with `git check-ignore apps/web/.env.local` before doing anything else.
</execution_context>

<context>
@.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md
@docs/going-to-production/production-environment-variables.mdoc
@apps/web/.env
@apps/web/.env.development
@apps/web/.env.production
@apps/web/config/feature-flags.config.ts
</context>

<interfaces>
<!-- Zod-enforced env var names (from apps/web/config/feature-flags.config.ts) -->
<!-- Singular-vs-plural trap (D-08): schema reads NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY. -->

```ts
// From apps/web/config/feature-flags.config.ts
enableTeamsOnly: getBoolean(
  process.env.NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY,  // singular — authoritative
  false,
),
```

<!-- Canonical env vars required by Makerkit Zod schemas (from docs/going-to-production/production-environment-variables.mdoc) -->

Application:
- NEXT_PUBLIC_SITE_URL            (no trailing slash)
- NEXT_PUBLIC_PRODUCT_NAME
- NEXT_PUBLIC_SITE_TITLE
- NEXT_PUBLIC_SITE_DESCRIPTION
- NEXT_PUBLIC_DEFAULT_THEME_MODE  (light | dark | system)
- NEXT_PUBLIC_DEFAULT_LOCALE      (pt-BR)

Supabase:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLIC_KEY
- SUPABASE_SECRET_KEY             (secret)
- SUPABASE_DB_WEBHOOK_SECRET      (secret — placeholder OK in Phase 2; real value in Phase 4)

Auth:
- NEXT_PUBLIC_AUTH_PASSWORD=true
- NEXT_PUBLIC_AUTH_MAGIC_LINK=false

Feature flags (teams-only posture, D-08/D-09):
- NEXT_PUBLIC_ENABLE_THEME_TOGGLE=true
- NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_DELETION=false
- NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_BILLING=false
- NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS=true
- NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_DELETION=false
- NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_BILLING=false
- NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_CREATION=true
- NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true   (SINGULAR)
- NEXT_PUBLIC_ENABLE_NOTIFICATIONS=true
- NEXT_PUBLIC_REALTIME_NOTIFICATIONS=false
- NEXT_PUBLIC_ENABLE_VERSION_UPDATER=false
- NEXT_PUBLIC_LANGUAGE_PRIORITY=application

Billing (skipped — D-03):
- NEXT_PUBLIC_BILLING_PROVIDER=stripe
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
- STRIPE_SECRET_KEY=sk_test_placeholder
- STRIPE_WEBHOOK_SECRET=whsec_test_placeholder

Email (deferred to Phase 4, but Zod may require presence; use dev-style placeholders):
- MAILER_PROVIDER=nodemailer
- EMAIL_SENDER="Wonow <noreply@wonow.company>"
- EMAIL_HOST=localhost
- EMAIL_PORT=54325
- EMAIL_USER=user
- EMAIL_PASSWORD=password
- EMAIL_TLS=false

CMS:
- CMS_CLIENT=keystatic
- NEXT_PUBLIC_KEYSTATIC_CONTENT_PATH=./content

Other:
- CONTACT_EMAIL=contato@wonow.company
- LOGGER=pino
- NEXT_TELEMETRY_DISABLED=1
- NEXT_PUBLIC_LOCALES_PATH=apps/web/public/locales
```
</interfaces>

<tasks>

<task type="auto">
  <id>02-01-T1</id>
  <name>Task 1: Flip `apps/web/.env` to teams-only singular posture + PT-BR Wonow branding (D-08, D-10)</name>
  <read_first>
    - apps/web/.env (current content — note plural legacy line 41 `NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY=false`)
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § decisions D-08, D-10, D-11
  </read_first>
  <action>
    Edit `apps/web/.env`. Apply exactly these diffs (no other changes):

    1. Replace `NEXT_PUBLIC_PRODUCT_NAME=Makerkit` with:
       ```
       NEXT_PUBLIC_PRODUCT_NAME=Wonow
       ```

    2. Replace the Makerkit `NEXT_PUBLIC_SITE_TITLE` and `NEXT_PUBLIC_SITE_DESCRIPTION` lines with:
       ```
       NEXT_PUBLIC_SITE_TITLE="Wonow — Plataforma de inteligência e gestão de fornecedores"
       NEXT_PUBLIC_SITE_DESCRIPTION="Wonow é a plataforma modular de inteligência, gestão e compliance de fornecedores para empresas mid-market e corporativas no Brasil — da homologação e análise de riscos ao ciclo completo de procurement."
       ```

    3. Replace the legacy plural line:
       ```
       NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY=false
       ```
       with the canonical singular line expected by `feature-flags.config.ts`:
       ```
       NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true
       ```

    4. Add (or confirm present) the default locale line immediately under `NEXT_PUBLIC_DEFAULT_THEME_MODE=light`:
       ```
       NEXT_PUBLIC_DEFAULT_LOCALE=pt-BR
       ```

    5. Add (or confirm present) near the feature flags block:
       ```
       NEXT_PUBLIC_ENABLE_NOTIFICATIONS=true
       NEXT_PUBLIC_REALTIME_NOTIFICATIONS=false
       NEXT_PUBLIC_ENABLE_VERSION_UPDATER=false
       ```
       and set:
       ```
       NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_DELETION=false
       NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_BILLING=false
       NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_DELETION=false
       NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_BILLING=false
       ```
       (D-03 billing skip + teams-only hardening. Makerkit defaults had some of these `true`.)

    Do NOT:
    - touch secrets (there are none in `.env` — secrets live in `.env.local` only).
    - add `NEXT_PUBLIC_SUPABASE_URL` to `.env` (that lives in `.env.local` for dev and Vercel env for production; `.env.production` keeps it empty-as-template).
    - rename the commented shared-env header.

    After the edits, run a residual search to prove the plural legacy var is gone:
    ```bash
    rg -n 'NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY' apps/web || echo 'RESIDUAL_CLEAN'
    ```
    The output MUST end with `RESIDUAL_CLEAN` (no hits).
  </action>
  <verify>
    <automated>
      grep -q '^NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true$' apps/web/.env &amp;&amp; \
      grep -q '^NEXT_PUBLIC_PRODUCT_NAME=Wonow$' apps/web/.env &amp;&amp; \
      grep -q 'NEXT_PUBLIC_SITE_TITLE=.*Wonow' apps/web/.env &amp;&amp; \
      grep -q 'NEXT_PUBLIC_SITE_DESCRIPTION=.*Wonow' apps/web/.env &amp;&amp; \
      grep -q '^NEXT_PUBLIC_DEFAULT_LOCALE=pt-BR$' apps/web/.env &amp;&amp; \
      ! grep -q 'NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY' apps/web/.env
    </automated>
  </verify>
  <done>`apps/web/.env` carries the 6 edits above, the plural legacy var is gone, `rg` residual check returns `RESIDUAL_CLEAN`.</done>
</task>

<task type="auto">
  <id>02-01-T2</id>
  <name>Task 2: Hand-craft `apps/web/.env.local` via iterative Zod build loop (D-01, D-02)</name>
  <read_first>
    - docs/going-to-production/production-environment-variables.mdoc § "Minimum Required for Deployment" + "Full Production Configuration"
    - apps/web/.env.development (reference shape for local email + Supabase keys placeholders)
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § decisions D-01, D-02, D-03, D-05
  </read_first>
  <action>
    1. Confirm git-ignore safety:
       ```bash
       git check-ignore apps/web/.env.local || { echo 'NOT_IGNORED — ABORT' ; exit 1 ; }
       ```
       Root `.gitignore` has `.env*.local` — this command MUST print the path and exit 0.

    2. Create `apps/web/.env.local` with the full baseline below. Supabase URL is the production project host; keys are **provided by the user** via resume-signal from `user_setup` (Dashboard → Settings → API for `oohqeuvglzsslflzkchr`). Until the user supplies them, use the literal string `PROVIDED_BY_USER` as a placeholder so the Zod error surfaces the missing value instead of silently passing.

       ```dotenv
       # apps/web/.env.local — hand-crafted Phase 2 baseline (D-01/D-02).
       # NEVER COMMIT. Zod-validated at `pnpm --filter web build`.

       # Site (Phase 2 uses localhost; Vercel env overrides for Production/Preview)
       NEXT_PUBLIC_SITE_URL=http://localhost:3000

       # Supabase — production project oohqeuvglzsslflzkchr (D-05 shared across Prod+Preview)
       NEXT_PUBLIC_SUPABASE_URL=https://oohqeuvglzsslflzkchr.supabase.co
       NEXT_PUBLIC_SUPABASE_PUBLIC_KEY=PROVIDED_BY_USER
       SUPABASE_SECRET_KEY=PROVIDED_BY_USER

       # Supabase webhook (real value generated in Phase 4 — placeholder satisfies Zod presence)
       SUPABASE_DB_WEBHOOK_SECRET=phase2-placeholder-rotated-in-phase-4

       # Billing SKIPPED (D-03) — placeholders keep Zod happy, flags keep UI off
       NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
       STRIPE_SECRET_KEY=sk_test_placeholder
       STRIPE_WEBHOOK_SECRET=whsec_test_placeholder

       # Mailer (Phase 4 switches to resend; Phase 2 uses the dev shape so build passes)
       MAILER_PROVIDER=nodemailer
       EMAIL_SENDER="Wonow <noreply@wonow.company>"
       EMAIL_HOST=localhost
       EMAIL_PORT=54325
       EMAIL_USER=user
       EMAIL_PASSWORD=password
       EMAIL_TLS=false

       # Contact + logger + telemetry
       CONTACT_EMAIL=contato@wonow.company
       LOGGER=pino
       NEXT_TELEMETRY_DISABLED=1
       ```

    3. Pause and surface a checkpoint to the user (see T3) asking for the two Supabase key values. Once provided, replace the two `PROVIDED_BY_USER` lines with the real keys.

    4. Run the Zod-enforced build locally:
       ```bash
       pnpm --filter web build 2>&1 | tee /tmp/wonow-phase2-build.log
       ```

    5. If the build fails with a Zod error like `Required environment variable X is missing` or `Invalid value for X`, add/fix the variable in `apps/web/.env.local`, then re-run step 4. Repeat until the command exits 0.

    6. On success, append to `02-PHASE_LOG.md` under `## Env baseline`:
       - the literal final `.env.local` variable **names** (one per line, no values — so no secret leaks into the log)
       - the literal tail of `/tmp/wonow-phase2-build.log` showing the successful build summary
       - a note: `DIVERGENCIA-REFERENCIA: ROADMAP criterion 1 mentions \`pnpm turbo gen env\`; generator not registered in turbo/generators/config.ts — reconciliation achieved via D-01 hand-craft path.`
  </action>
  <verify>
    <automated>
      git check-ignore apps/web/.env.local &amp;&amp; \
      pnpm --filter web build 2>&amp;1 | tee /tmp/wonow-phase2-build.log | tail -n 20 &amp;&amp; \
      [ "${PIPESTATUS[0]}" -eq 0 ]
    </automated>
  </verify>
  <done>`apps/web/.env.local` exists and is git-ignored; `pnpm --filter web build` exits 0 with no Zod error in `/tmp/wonow-phase2-build.log`; phase log records variable names (no values) and the DIVERGENCIA-REFERENCIA note.</done>
</task>

<task type="checkpoint:human-action" gate="blocking">
  <id>02-01-T3</id>
  <name>Checkpoint: User provides Supabase Production keys</name>
  <what-built>Nothing yet — this checkpoint blocks T2 until the user pastes two values from the Supabase Dashboard. The CLI cannot read these values; only the account owner can.</what-built>
  <how-to-verify>
    User action:
    1. Open `https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/settings/api`.
    2. Copy **Project URL** (must equal `https://oohqeuvglzsslflzkchr.supabase.co` — sanity check).
    3. Copy **anon / public key** (starts with `eyJ…` or `sb_publishable_…`) → paste as `NEXT_PUBLIC_SUPABASE_PUBLIC_KEY`.
    4. Copy **service_role / secret key** (starts with `eyJ…` or `sb_secret_…`) → paste as `SUPABASE_SECRET_KEY`.
    5. Reply with the two values in this format (so the agent can write them into `apps/web/.env.local` without persisting them to chat beyond execution):
       ```
       SUPABASE_PUBLIC_KEY=<value>
       SUPABASE_SECRET_KEY=<value>
       ```
  </how-to-verify>
  <resume-signal>User reply contains both lines above with non-placeholder values.</resume-signal>
  <acceptance_criteria>
    - Both lines present, neither equals `PROVIDED_BY_USER`.
    - `SUPABASE_SECRET_KEY` does NOT carry a `NEXT_PUBLIC_` prefix (ENV-05).
    - The agent writes the values into `apps/web/.env.local` (git-ignored) and resumes T2.
  </acceptance_criteria>
  <done>`apps/web/.env.local` has real Supabase keys; T2 proceeds to the build loop.</done>
</task>

<task type="auto">
  <id>02-01-T4</id>
  <name>Task 4: Create `apps/web/vercel.json` with region `gru1` (D-13, DEPLOY-03)</name>
  <read_first>
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § decisions D-13
    - docs/going-to-production/vercel.mdoc § "Configure Regions"
  </read_first>
  <action>
    Create `apps/web/vercel.json` with **exactly** this content (no install/build override — D-13 says leave defaults unless the first deploy fails with `command not found: pnpm`, in which case Plan 02 adds the overrides):

    ```json
    {
      "regions": ["gru1"]
    }
    ```

    File MUST end with a single trailing newline. No other keys.
  </action>
  <verify>
    <automated>
      test -f apps/web/vercel.json &amp;&amp; \
      node -e 'const j = require("./apps/web/vercel.json"); if (!(Array.isArray(j.regions) &amp;&amp; j.regions.length === 1 &amp;&amp; j.regions[0] === "gru1" &amp;&amp; Object.keys(j).length === 1)) process.exit(1)'
    </automated>
  </verify>
  <done>`apps/web/vercel.json` exists, parses as JSON, contains exactly `{"regions":["gru1"]}`.</done>
</task>

<task type="auto">
  <id>02-01-T5</id>
  <name>Task 5: Commit `.env` + `vercel.json` (secrets file stays local) and record ENV-05 residual check</name>
  <read_first>
    - Result of T1, T2, T4
    - docs/engineering/commit-conventions.md
  </read_first>
  <action>
    1. Confirm the secrets file is NOT staged:
       ```bash
       git status --porcelain apps/web/.env.local
       ```
       Expected: empty output (file is git-ignored). If it shows up, STOP — do not stage.

    2. ENV-05 residual check — prove no secret carries a `NEXT_PUBLIC_` prefix and that `NEXT_PUBLIC_SITE_URL` carries no trailing slash anywhere in committed env files:
       ```bash
       rg -n '^NEXT_PUBLIC_(SUPABASE_SECRET_KEY|STRIPE_SECRET_KEY|STRIPE_WEBHOOK_SECRET|SUPABASE_DB_WEBHOOK_SECRET|RESEND_API_KEY|EMAIL_PASSWORD)' apps/web/.env apps/web/.env.production apps/web/.env.development || echo 'NO_LEAK'
       rg -n '^NEXT_PUBLIC_SITE_URL=.*/$' apps/web/.env apps/web/.env.production apps/web/.env.development || echo 'NO_TRAILING_SLASH'
       ```
       Both lines must end in `NO_LEAK` / `NO_TRAILING_SLASH`. Record literal output in `02-PHASE_LOG.md § Env baseline > ENV-05 residual`.

    3. Stage and commit:
       ```bash
       git add apps/web/.env apps/web/vercel.json .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
       git commit -m "[WON-10] - feat(platform): lock teams-only posture + pt-br branding + gru1 region pin"
       ```

       Commit scope `platform` (env posture / feature flags) chosen over `infra` because the dominant diff is `.env` feature flags; the one-line `vercel.json` addition is secondary.

    4. Print `git log -1` to confirm commit landed.
  </action>
  <verify>
    <automated>
      git log -1 --pretty=%s | grep -q '\[WON-10\] - feat(platform): lock teams-only posture + pt-br branding + gru1 region pin' &amp;&amp; \
      git status --porcelain apps/web/.env.local | grep -c '' | grep -q '^0$'
    </automated>
  </verify>
  <done>One commit on `main` with the specified message; `apps/web/.env.local` is untracked (git-ignored); phase log carries the ENV-05 residual evidence.</done>
</task>

</tasks>

<verification>
End of plan the following must all be true:

1. `pnpm --filter web build` exits 0 from a clean `node_modules` cache with the Phase 2 `.env.local` (re-run once after cleaning `.next` to be sure).
2. `grep -n NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY apps/web/.env` shows exactly one line: `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true`.
3. `rg NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY apps/web` returns no hits.
4. `cat apps/web/vercel.json` prints `{"regions":["gru1"]}` (plus newline).
5. `git check-ignore apps/web/.env.local` prints the path and exits 0.
6. Phase log contains the DIVERGENCIA-REFERENCIA note for ENV-01.
</verification>

<success_criteria>
ENV-01: `.env.local` reconciliation via hand-craft path is complete; every Zod-required var is present; build passes locally.
ENV-02: Zod validation passes at build time with no missing/invalid variables.
ENV-05: No `NEXT_PUBLIC_` secret; `NEXT_PUBLIC_SITE_URL` has no trailing slash in any committed env file.
DEPLOY-03: `apps/web/vercel.json` exists with region `gru1`.
</success_criteria>

<rollback>
If the build loop cannot converge, revert the commit with `git revert HEAD`, delete `apps/web/.env.local`, and ask the user to rerun discuss-phase on the specific Zod error. Do not commit `.env.local` under any circumstance.
</rollback>

<output>
`apps/web/.env.local` (not committed), `apps/web/.env` (committed diff), `apps/web/vercel.json` (committed new), `02-PHASE_LOG.md § Env baseline` (committed).
</output>
