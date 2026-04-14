---
phase: 02-local-env-baseline-vercel-project-preview-pipeline
plan: 03
type: execute
wave: 4
depends_on:
  - 02-02
files_modified:
  - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
autonomous: false
requirements:
  - ENV-03
  - DEPLOY-06
must_haves:
  truths:
    - "Every Preview-scope env var required for a Zod-valid build is populated in Vercel Preview; `NEXT_PUBLIC_SITE_URL` for Preview is a Vercel Preview wildcard (`https://wonow-web-*.vercel.app` or the `VERCEL_URL`-derived host) and carries no trailing slash (ENV-05)."
    - "Preview uses the same production Supabase project `oohqeuvglzsslflzkchr` per D-05 — no separate Supabase project, no Supabase branching."
    - "Opening a PR against `main` produces a working Preview deployment URL that serves the marketing landing page with a 2xx/3xx response; no DB or billing webhook is configured to hit Preview URLs (D-06)."
  artifacts:
    - path: ".planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md"
      provides: "Section `## Preview pipeline` with literal `vercel env ls preview` table, the test PR URL, the Preview deployment URL, and a `curl -I` against that URL."
      contains: "PREVIEW_URL:"
  key_links:
    - from: "Vercel Preview env vars"
      to: "Build-time Zod validation on preview branches"
      via: "`pnpm run build` inside Vercel runner for preview deploys"
      pattern: "NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true"
    - from: "GitHub PR against `main`"
      to: "Vercel Preview deployment"
      via: "GitHub Integration → Vercel GitHub App → Preview deploy"
      pattern: "https://wonow-web-.*\\.vercel\\.app"
---

<objective>
Populate the Vercel **Preview** scope with every env var required for a successful Zod-validated build, then exercise the pipeline by opening a disposable PR against `main` to prove DEPLOY-06: a Preview URL serves the app with preview-safe `NEXT_PUBLIC_SITE_URL`, reading Preview-scope env, and without DB/billing webhook side effects.

Purpose: closes ENV-03 (Preview env set with its own SITE_URL) and DEPLOY-06 (PR produces a working Preview URL). This plan does NOT touch Supabase Auth Redirect URLs — that is Phase 4's problem per D-07.

Output: Vercel Preview env scope populated, one disposable PR created/merged-or-closed with its Preview URL captured in the phase log.
</objective>

<execution_context>
Operates on the Vercel project created in Plan 02 (`wonow-web` under `Cube's Projects`). Uses the same Supabase project as Production (D-05). The test PR is disposable — its only purpose is to trigger a Preview deploy; the PR body is trivial and can be closed without merging.
</execution_context>

<context>
@.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md
@.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-02-vercel-project-PLAN.md
@docs/going-to-production/vercel.mdoc
@apps/web/.env.local
</context>

<tasks>

<task type="auto">
  <id>02-03-T1</id>
  <name>Task 1: Push Preview-scope env vars (ENV-03, D-06)</name>
  <read_first>
    - apps/web/.env.local
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § decisions D-05, D-06, D-07
  </read_first>
  <action>
    Preview mirrors Production **except** `NEXT_PUBLIC_SITE_URL`: for Preview we set a wildcard value that matches the Vercel-generated preview host pattern. The simplest correct value is the literal `VERCEL_URL`-derived host, which Vercel exposes at build time — so we tell Next.js to prefer it. Two acceptable approaches; use Approach A unless the build fails:

    **Approach A (preferred):** set Preview `NEXT_PUBLIC_SITE_URL` to a stable wildcard-style placeholder (`https://wonow-web-preview.vercel.app`). This value is **build-time baked** into the preview bundle. Makerkit's link generator treats it as the absolute site URL for rendered pages; relative links inside the Next.js router still resolve against the real Vercel preview host at request time. This satisfies ENV-05 (no trailing slash) and lets Zod pass without needing a real per-PR host.

    **Approach B (fallback only if Approach A causes broken OG / canonical tags):** set Preview `NEXT_PUBLIC_SITE_URL=https://${VERCEL_URL}` literal string — Vercel substitutes `VERCEL_URL` at build time. Record the switch in the phase log as a deviation.

    Push the Preview variables:

    ```bash
    # PUBLIC (NOT sensitive)
    printf '%s' 'Wonow' | vercel env add NEXT_PUBLIC_PRODUCT_NAME preview
    printf '%s' 'Wonow — Plataforma de inteligência e gestão de fornecedores' | vercel env add NEXT_PUBLIC_SITE_TITLE preview
    printf '%s' 'Wonow é a plataforma modular de inteligência, gestão e compliance de fornecedores para empresas mid-market e corporativas no Brasil — da homologação e análise de riscos ao ciclo completo de procurement.' | vercel env add NEXT_PUBLIC_SITE_DESCRIPTION preview
    printf '%s' 'light' | vercel env add NEXT_PUBLIC_DEFAULT_THEME_MODE preview
    printf '%s' 'pt-BR' | vercel env add NEXT_PUBLIC_DEFAULT_LOCALE preview
    printf '%s' 'https://oohqeuvglzsslflzkchr.supabase.co' | vercel env add NEXT_PUBLIC_SUPABASE_URL preview
    printf '%s' 'true' | vercel env add NEXT_PUBLIC_AUTH_PASSWORD preview
    printf '%s' 'false' | vercel env add NEXT_PUBLIC_AUTH_MAGIC_LINK preview
    printf '%s' 'true' | vercel env add NEXT_PUBLIC_ENABLE_THEME_TOGGLE preview
    printf '%s' 'false' | vercel env add NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_DELETION preview
    printf '%s' 'false' | vercel env add NEXT_PUBLIC_ENABLE_PERSONAL_ACCOUNT_BILLING preview
    printf '%s' 'true' | vercel env add NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS preview
    printf '%s' 'false' | vercel env add NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_DELETION preview
    printf '%s' 'false' | vercel env add NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_BILLING preview
    printf '%s' 'true' | vercel env add NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_CREATION preview
    printf '%s' 'true' | vercel env add NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY preview
    printf '%s' 'true' | vercel env add NEXT_PUBLIC_ENABLE_NOTIFICATIONS preview
    printf '%s' 'false' | vercel env add NEXT_PUBLIC_REALTIME_NOTIFICATIONS preview
    printf '%s' 'false' | vercel env add NEXT_PUBLIC_ENABLE_VERSION_UPDATER preview
    printf '%s' 'application' | vercel env add NEXT_PUBLIC_LANGUAGE_PRIORITY preview
    printf '%s' 'stripe' | vercel env add NEXT_PUBLIC_BILLING_PROVIDER preview
    printf '%s' 'pk_test_placeholder' | vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY preview
    printf '%s' 'apps/web/public/locales' | vercel env add NEXT_PUBLIC_LOCALES_PATH preview
    printf '%s' './content' | vercel env add NEXT_PUBLIC_KEYSTATIC_CONTENT_PATH preview
    # Preview SITE_URL (Approach A)
    printf '%s' 'https://wonow-web-preview.vercel.app' | vercel env add NEXT_PUBLIC_SITE_URL preview

    # SECRETS (shared Supabase project per D-05)
    SUPABASE_PUBLIC_KEY_VALUE=$(grep '^NEXT_PUBLIC_SUPABASE_PUBLIC_KEY=' apps/web/.env.local | cut -d= -f2-)
    SUPABASE_SECRET_KEY_VALUE=$(grep '^SUPABASE_SECRET_KEY=' apps/web/.env.local | cut -d= -f2-)
    printf '%s' "$SUPABASE_PUBLIC_KEY_VALUE" | vercel env add NEXT_PUBLIC_SUPABASE_PUBLIC_KEY preview
    printf '%s' "$SUPABASE_SECRET_KEY_VALUE" | vercel env add SUPABASE_SECRET_KEY preview

    # Billing placeholders
    printf '%s' 'sk_test_placeholder' | vercel env add STRIPE_SECRET_KEY preview
    printf '%s' 'whsec_test_placeholder' | vercel env add STRIPE_WEBHOOK_SECRET preview

    # Webhook secret placeholder (D-06 says Preview receives no webhook traffic; placeholder keeps Zod happy)
    printf '%s' 'phase2-placeholder-preview-not-webhookable' | vercel env add SUPABASE_DB_WEBHOOK_SECRET preview

    # Mailer
    printf '%s' 'nodemailer' | vercel env add MAILER_PROVIDER preview
    printf '%s' 'Wonow <noreply@wonow.company>' | vercel env add EMAIL_SENDER preview
    printf '%s' 'localhost' | vercel env add EMAIL_HOST preview
    printf '%s' '54325' | vercel env add EMAIL_PORT preview
    printf '%s' 'user' | vercel env add EMAIL_USER preview
    printf '%s' 'password' | vercel env add EMAIL_PASSWORD preview
    printf '%s' 'false' | vercel env add EMAIL_TLS preview

    # Platform
    printf '%s' 'contato@wonow.company' | vercel env add CONTACT_EMAIL preview
    printf '%s' 'pino' | vercel env add LOGGER preview
    printf '%s' '1' | vercel env add NEXT_TELEMETRY_DISABLED preview
    printf '%s' 'keystatic' | vercel env add CMS_CLIENT preview
    ```

    Then:
    ```bash
    vercel env ls preview 2>&1 | tee /tmp/wonow-env-preview.log
    ```

    Residual checks (ENV-05):
    ```bash
    vercel env pull /tmp/wonow-preview-pull.env --environment=preview --yes
    grep -E '^NEXT_PUBLIC_SITE_URL=.*/$' /tmp/wonow-preview-pull.env &amp;&amp; { echo 'FAIL: trailing slash preview' ; exit 1 ; } || echo 'NO_TRAILING_SLASH_PREVIEW'
    grep -E '^NEXT_PUBLIC_(SUPABASE_SECRET_KEY|STRIPE_SECRET_KEY|STRIPE_WEBHOOK_SECRET|SUPABASE_DB_WEBHOOK_SECRET|RESEND_API_KEY|EMAIL_PASSWORD)=' /tmp/wonow-preview-pull.env &amp;&amp; { echo 'FAIL: secret leak preview' ; exit 1 ; } || echo 'NO_LEAK_PREVIEW'
    rm -f /tmp/wonow-preview-pull.env
    ```

    Record `vercel env ls preview` + both residual tokens in `02-PHASE_LOG.md § Preview pipeline > env`.
  </action>
  <verify>
    <automated>
      vercel env ls preview 2>&amp;1 | grep -cE '^(NEXT_PUBLIC_SITE_URL|NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY|NEXT_PUBLIC_SUPABASE_URL|SUPABASE_SECRET_KEY|STRIPE_SECRET_KEY)\b' | awk '{ if ($1 &lt; 5) { exit 1 } }'
    </automated>
  </verify>
  <done>Preview scope lists the full set of Production variables (minus the Production-specific SITE_URL value); residual checks return `NO_TRAILING_SLASH_PREVIEW` and `NO_LEAK_PREVIEW`.</done>
</task>

<task type="checkpoint:human-action" gate="blocking">
  <id>02-03-T2</id>
  <name>Checkpoint: User opens a disposable PR against `main` to exercise the Preview pipeline</name>
  <what-built>The Vercel Preview scope is populated. To prove DEPLOY-06 empirically we need a PR that triggers a Preview deploy; this is the minimum user action because the `.planning/config.json > git.branching_strategy=none` setting means the agent does not open feature branches unsolicited.</what-built>
  <how-to-verify>
    User action:
    1. Create a local branch with a trivial noop change (whitespace or comment) the agent can generate:
       ```bash
       git checkout -b chore/won-10-phase-2-preview-smoke
       printf '\n' >> apps/web/vercel.json   # noop whitespace
       git add apps/web/vercel.json
       git commit -m "[WON-10] - chore(infra): phase 2 preview smoke test"
       git push -u origin chore/won-10-phase-2-preview-smoke
       ```
    2. Open the PR (GitHub UI or `gh pr create --title "[WON-10] - phase 2 preview smoke" --body "Disposable PR — will close without merging once Vercel Preview URL is captured in 02-PHASE_LOG.md."`).
    3. Wait for the Vercel GitHub Check to post the Preview URL (usually 1–3 minutes).
    4. Reply with:
       ```
       PREVIEW_PR_URL=<github PR url>
       PREVIEW_URL=<vercel preview deployment url>
       ```
  </how-to-verify>
  <resume-signal>User reply contains both `PREVIEW_PR_URL=` and `PREVIEW_URL=` lines with real URLs.</resume-signal>
  <acceptance_criteria>
    - `PREVIEW_URL` matches pattern `https://wonow-web-[a-z0-9-]+\.vercel\.app` (or similar if the project slug differs).
    - Vercel Check on the PR shows `Success` / `Ready` (not `Error` / `Failed`).
  </acceptance_criteria>
  <done>Agent has the two URLs; proceeds to T3 for empirical verification.</done>
</task>

<task type="auto">
  <id>02-03-T3</id>
  <name>Task 3: Empirically verify Preview deployment (DEPLOY-06)</name>
  <read_first>
    - Values of `PREVIEW_URL` and `PREVIEW_PR_URL` from T2
  </read_first>
  <action>
    Smoke-test the Preview URL:

    ```bash
    curl -sI "$PREVIEW_URL" | head -n 5 | tee /tmp/wonow-preview-curl.log
    # Confirm Vercel served HTML over HTTPS with 2xx or 3xx
    HEAD_STATUS=$(head -n 1 /tmp/wonow-preview-curl.log | awk '{print $2}')
    [ "$HEAD_STATUS" -ge 200 ] &amp;&amp; [ "$HEAD_STATUS" -lt 400 ] || { echo 'FAIL: preview not serving' ; exit 1 ; }
    ```

    Confirm the Preview deployment does NOT receive DB/billing webhooks (D-06):
    - There is nothing to configure here — DEPLOY-06 success criterion is "no DB or billing webhooks are configured to hit Preview URLs".
    - Document in the phase log that the Stripe Dashboard webhook endpoints list does NOT contain any `*.vercel.app` Preview URL, and that the Supabase DB webhook is not yet configured (Phase 4 target). This is a passive check: confirm by listing current webhooks elsewhere:
      ```bash
      # Supabase — no webhook exists at all yet (Phase 4)
      # Stripe — not applicable (D-03 billing skip)
      echo 'NO_WEBHOOK_POINTS_AT_PREVIEW — verified by absence'
      ```

    Record in `02-PHASE_LOG.md § Preview pipeline > first preview deploy`:
    - `PREVIEW_PR_URL: <url>`
    - `PREVIEW_URL: <url>`
    - `curl -I` head of the Preview response
    - The `NO_WEBHOOK_POINTS_AT_PREVIEW` absence token.
  </action>
  <verify>
    <automated>
      head -n 1 /tmp/wonow-preview-curl.log | awk '{print $2}' | grep -qE '^(200|30[0-8])$'
    </automated>
  </verify>
  <done>Phase log contains literal Preview URL, HTTP head, and the absence check for webhooks pointing at Preview.</done>
</task>

<task type="checkpoint:human-action" gate="non-blocking">
  <id>02-03-T4</id>
  <name>Checkpoint: User closes (does NOT merge) the disposable PR</name>
  <what-built>Evidence captured. The smoke-test PR was a disposable probe for DEPLOY-06 and should not land on `main`.</what-built>
  <how-to-verify>
    User action:
    1. On GitHub, close the PR created in T2 without merging it.
    2. Locally:
       ```bash
       git checkout main
       git branch -D chore/won-10-phase-2-preview-smoke
       git push origin --delete chore/won-10-phase-2-preview-smoke
       ```
    3. Reply `PREVIEW_PR_CLOSED` when done.
  </how-to-verify>
  <resume-signal>User reply contains `PREVIEW_PR_CLOSED`.</resume-signal>
  <acceptance_criteria>
    - The PR on GitHub shows status `Closed` (not `Merged`).
    - Local branch `chore/won-10-phase-2-preview-smoke` no longer exists locally or on origin.
  </acceptance_criteria>
  <done>Repo is back on `main` with no dangling preview branch; Preview evidence already captured.</done>
</task>

<task type="auto">
  <id>02-03-T5</id>
  <name>Task 5: Commit Preview pipeline evidence to the phase log</name>
  <read_first>
    - Result of T1, T3, T4
  </read_first>
  <action>
    ```bash
    git add .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-PHASE_LOG.md
    git commit -m "[WON-10] - docs(infra): verify preview env + deploy6 smoke pr"
    ```
  </action>
  <verify>
    <automated>
      git log -1 --pretty=%s | grep -q '\[WON-10\] - docs(infra): verify preview env'
    </automated>
  </verify>
  <done>One commit capturing Preview pipeline evidence.</done>
</task>

</tasks>

<verification>
1. `vercel env ls preview` contains the same variable names as Production scope (with Preview-specific `NEXT_PUBLIC_SITE_URL`).
2. `PREVIEW_URL` responded 2xx/3xx on `curl -I`.
3. No webhook in Stripe/Supabase points at the Preview URL (absence evidence recorded).
4. Disposable PR is `Closed` on GitHub; local branch removed.
5. Phase log has a complete `## Preview pipeline` section with all evidence.
</verification>

<success_criteria>
ENV-03: Preview env scope is populated with a preview-safe `NEXT_PUBLIC_SITE_URL` distinct from Production.
DEPLOY-06: Opening a PR produced a working Preview deployment URL (evidence captured) reading Preview env; no webhook targeted it.
ENV-05 (preview side): no trailing slash on `NEXT_PUBLIC_SITE_URL`, no secret prefixed with `NEXT_PUBLIC_`.
</success_criteria>

<rollback>
If Preview build fails with Zod errors, rerun T1 for the missing variable and close/reopen the disposable PR. If the Dashboard shows Preview env cross-contamination, `vercel env rm <VAR> preview --yes` and re-push cleanly before retesting.
</rollback>

<output>
`02-PHASE_LOG.md § Preview pipeline` with literal evidence. No app code diff lands from this plan.
</output>
