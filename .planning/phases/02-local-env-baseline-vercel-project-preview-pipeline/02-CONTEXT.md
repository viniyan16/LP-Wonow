# Phase 2: Local Env Baseline + Vercel Project + Preview Pipeline - Context

**Gathered:** 2026-04-14
**Status:** Ready for planning
**Mode:** discuss (autonomous, interactive)

<domain>
## Phase Boundary

Ship the first successful Production build on Vercel for team `Cube's Projects`
(`team_J4TSYrBcNDAVxwarp3E5KgEg`) with root directory `apps/web`, region pinned to `gru1`,
Zod-validated env vars, and a working Preview deployment pipeline — but still served on the
auto-generated `*.vercel.app` host. Custom domain, Supabase Auth URL wiring, Resend SMTP,
and DB webhook are **not** in this phase (Phases 3 and 4).

Out of scope for Phase 2: custom domain + SSL + DNS (Phase 3), Site URL/Redirect URLs +
Resend SMTP + email templates + DB webhook (Phase 4), LGPD legal pages + branding asset
swap + observability + alerts (Phase 5), all product modules (`MODULE 1-10`).

</domain>

<decisions>
## Implementation Decisions

### Env generation path (ENV-01)
- **D-01:** Hand-craft `apps/web/.env.local` using
  `docs/going-to-production/production-environment-variables.mdoc` as the canonical spec and
  `apps/web/.env` / `apps/web/.env.production` as defaults for public/shared values. Do **not**
  invoke `pnpm turbo gen env` — the generator is not registered in `turbo/generators/config.ts`
  (only `package`, `keystatic`, `setup`, `cloudflare`, `docker` are registered).
  **DIVERGENCIA-REFERENCIA:** ROADMAP Phase 2 success criterion 1 mentions `pnpm turbo gen env`.
  Criterion is preserved as-is; phase log will record that the canonical outcome (a reconciled
  `.env.local` with no `MISSING` entries) was achieved via the hand-craft path, and the missing
  generator is noted as future tech debt rather than in-milestone work.
- **D-02:** Build the `.env.local` by iterating on Zod failures from `pnpm --filter web build`
  until the build passes locally (no `MISSING` or invalid entries). Each missing variable
  produces a concrete error and is added from the Makerkit reference table; this is the
  authoritative reconciliation artifact for ENV-01.

### Billing / Stripe posture (ENV-02, ENV-04)
- **D-03:** Billing is **skipped for v1.0**. Keep `NEXT_PUBLIC_BILLING_PROVIDER=stripe`
  (Makerkit Zod default expects a recognized provider), set every
  `NEXT_PUBLIC_ENABLE_*_BILLING` feature flag to `false`, and populate billing secrets with
  **Stripe test-mode placeholders** (`pk_test_…`, `sk_test_…`, `whsec_test_…`) sufficient to
  pass Zod validation. These values are never invoked at runtime because billing UI/routes
  are disabled via the feature flags and the teams-only posture.
- **D-04:** All sensitive keys in Vercel are marked **sensitive** (Supabase secret key, dummy
  Stripe keys, webhook/Resend keys when introduced in Phase 4). None appear with a
  `NEXT_PUBLIC_` prefix and none are committed to Git.

### Preview env strategy (ENV-03, DEPLOY-06)
- **D-05:** Preview deployments point at the **same production Supabase project
  `oohqeuvglzsslflzkchr`** (no separate Supabase project, no Supabase branching in this
  milestone). Development flow is: local Supabase (`supabase start`) → PR (Preview validates
  against production Supabase + production-shape env) → merge to `main` → Production.
- **D-06:** Preview env vars are set explicitly in Vercel Preview scope:
  - `NEXT_PUBLIC_SITE_URL` must match the Vercel Preview wildcard (no hard-coded `wonow.company`
    for previews in Phase 2).
  - No DB or billing webhooks are configured to hit Preview URLs (per ROADMAP criterion 4 —
    confirmed to align with Makerkit's guidance that preview URLs are not publicly
    webhook-addressable).
- **D-07:** Supabase preview Redirect URL wildcard
  (`https://*-<vercel-project-slug>.vercel.app/auth/callback**`) is tracked here as a Phase 4
  requirement (AUTH-02), not wired in Phase 2. Phase 2 verifies the Preview **build + serve**
  works; Preview auth callback is Phase 4's problem.

### Posture / feature flags (ENV-02, scope discipline)
- **D-08:** Teams-only posture **on** via `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY=true`. The
  Zod schema in `apps/web/config/feature-flags.config.ts` uses the **singular-TEAM** name;
  the current `apps/web/.env` default carries a legacy pluralized `NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY=false`
  which is unused by the runtime. Phase 2 sets the **singular** var to `true`; the plural
  legacy line may be left alone or removed — plan-phase decides based on the Makerkit diff.
- **D-09:** `NEXT_PUBLIC_AUTH_PASSWORD=true` and `NEXT_PUBLIC_AUTH_MAGIC_LINK=false` are set
  in Phase 2 so the first build compiles with the intended auth posture; the operational
  wiring (SMTP, templates, redirect URLs) is Phase 4. No OAuth provider is enabled.

### Phase-2 branding fill (scope discipline vs Phase 5 LEGAL)
- **D-10:** Populate `NEXT_PUBLIC_PRODUCT_NAME`, `NEXT_PUBLIC_SITE_TITLE`,
  `NEXT_PUBLIC_SITE_DESCRIPTION` with Wonow values **in Phase 2**, in PT-BR, because Zod
  requires them non-empty to build. Copy aligns with `.planning/PROJECT.md §
  "What This Is" / "Core Value"` + `.planning/research/BENCHMARK_PARITY.md` positioning
  notes (Linkana = supplier/homologação, Zip = intake/procurement orchestration, Pivot =
  full S2P) + `docs/benchmarks/Zip/zip-hq-deep-research.md` (Zip's own "procurement
  orchestration" framing). Wonow's wedge is **P2P-centric procurement orchestration
  localized for Brazil** — closer to Zip than to pure-Linkana SRM or pure-Kronoos
  compliance. Copy revised twice on 2026-04-14: first from compliance-narrow to
  supplier-broad, then from supplier-broad to procurement-orchestration-Brazil
  after user review pointed at benchmark evidence.
  - `NEXT_PUBLIC_PRODUCT_NAME=Wonow`
  - `NEXT_PUBLIC_SITE_TITLE="Wonow — Orquestração de compras e gestão de fornecedores"`
  - `NEXT_PUBLIC_SITE_DESCRIPTION="Wonow orquestra o fluxo de compras brasileiro: intake, homologação de fornecedores, compliance fiscal (NF-e, CEIS/CNEP, Receita) e gestão de procurement — para empresas mid-market e corporativas."`
- **D-11:** Swap the Makerkit logo for `apps/web/public/images/wonow-logo.jpg` in Phase 2
  **only** where it would otherwise ship as Makerkit branding on the first deploy (header
  logo component). Favicon set + marketing content + legal pages + dark/light polish remain
  Phase 5 (LEGAL-03/04/05).
- **D-12:** Makerkit-branded marketing content, FAQ, blog placeholders in `apps/web/content/`
  are **not** touched in Phase 2 — deferred to Phase 5 per ROADMAP.

### Vercel configuration (DEPLOY-01/02/03)
- **D-13:** Create `apps/web/vercel.json` with `{"regions": ["gru1"]}`. Do **not** override
  Install / Build commands — Makerkit docs (`docs/going-to-production/vercel.mdoc`) say leave
  them default unless pnpm auto-detection fails. If the first build fails with
  `command not found: pnpm`, set **Install Command** = `pnpm i` and **Build Command** =
  `pnpm run build` in Vercel Project Settings (per Makerkit troubleshooting section).
- **D-14:** Vercel project created via `vercel link` + `vercel project add` inside the active
  team scope `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`). CLI is authenticated as
  `luizaffonso-6549` (STATE.md § Verified Vercel state 2026-04-13).
- **D-15:** First Production deploy uses the **Vercel auto-generated host** for
  `NEXT_PUBLIC_SITE_URL` (per Makerkit recommendation: "Use the Vercel URL first", `vercel.mdoc`
  "First Deployment Note"). Phase 3 swaps this to `https://wonow.company` once DNS + SSL land.

### Claude's Discretion
- Exact filename/location for the hand-crafted `.env.local` (likely `apps/web/.env.local`,
  git-ignored; Makerkit docs reference `turbo/generators/templates/env/.env.local` which will
  not exist because the generator isn't registered — plan-phase picks the final path).
- Whether to remove the legacy `NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY` line from
  `apps/web/.env` or leave it for a later cleanup phase.
- Exact Vercel Project name slug (likely `wonow-web` or `wonow` under the `Cube's Projects`
  team).
- How the logo swap at Phase 2 is implemented (component-level import of
  `/images/wonow-logo.jpg` vs CSS background) — plan-phase chooses.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Production checklist (canonical for this milestone)
- `docs/going-to-production/checklist.mdoc` — full Makerkit go-live order of operations
- `docs/going-to-production/production-environment-variables.mdoc` — canonical env var table
  (names, required flag, Zod rules). This is the spec for D-01/D-02.
- `docs/going-to-production/vercel.mdoc` — Vercel project setup, root directory = `apps/web`,
  regions, install/build commands, first-deploy host recommendation (D-13/D-14/D-15).

### Planning canon
- `.planning/ROADMAP.md` § Phase 2 — phase goal + 5 success criteria
- `.planning/REQUIREMENTS.md` § ENV-01..05 and § DEPLOY-01..03, DEPLOY-06
- `.planning/STATE.md` § Verified Vercel state (2026-04-13), § Resolved user inputs,
  § Pending user inputs
- `.planning/PROJECT.md` § Current Milestone (v1.0 Go-Live Foundation) + § Key Decisions

### App foundation (locked by Phase 1 + Makerkit defaults)
- `apps/web/AGENTS.md` — route organization, i18n (PT-BR mandatory), teams-only posture
- `apps/web/config/feature-flags.config.ts` — authoritative Zod schema name
  `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY` (singular; D-08)
- `apps/web/.env`, `apps/web/.env.development`, `apps/web/.env.production` — current checked-in
  defaults to reconcile against

### Wonow branding inputs
- `apps/web/public/images/wonow-logo.jpg` — primary logo asset for D-11

### Engineering standards consulted (not modified)
- `docs/engineering/architecture-patterns.md` — Server Component Read + authActionClient
  (reference only for this phase)
- `docs/engineering/commit-conventions.md` — `[WON-10] - type(scope): description` commit
  format applied to every commit
- `docs/engineering/branch-strategy.md` — trunk-based naming

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `apps/web/.env` + `apps/web/.env.production` + `apps/web/.env.development` already define
  the bulk of `NEXT_PUBLIC_*` shared/public values — the reconciliation only needs to override
  Wonow-specific values (product name, site URL, teams-only, billing flags).
- Makerkit's Zod validation at build time is the verification mechanism for ENV-01/ENV-02 —
  no custom tool needed.
- `apps/web/public/images/wonow-logo.jpg` is already committed and usable for D-11.
- Makerkit feature flag consumer `apps/web/config/feature-flags.config.ts` defines the
  authoritative env var names and defaults.

### Established Patterns
- Root monorepo is pnpm workspaces + Turborepo. Vercel's pnpm auto-detect is expected to work
  when **Root Directory = `apps/web`** — Makerkit `vercel.mdoc` confirms.
- Secrets never live in `.env` files checked into Git — they live in Vercel env vars and are
  marked sensitive (Makerkit baseline).
- i18n is PT-BR primary. All user-facing Phase 2 strings that land in the build (site title,
  description) are PT-BR per `apps/web/AGENTS.md`.

### Integration Points
- `vercel.json` is created at `apps/web/vercel.json` (since Vercel root dir is `apps/web`).
- The Vercel project must be created inside team `Cube's Projects`
  (`team_J4TSYrBcNDAVxwarp3E5KgEg`); CLI is already authenticated.
- The Supabase project `oohqeuvglzsslflzkchr` (sa-east-1) is the only Supabase target for
  both Production and Preview env in this milestone.
- GitHub branch-based Supabase integration is already shipping migrations on merges to
  `main` (Phase 1 verified this). Phase 2 must not re-configure or break that path.

### Known traps
- `apps/web/.env` uses the **plural** legacy var `NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY`; the
  Zod schema expects the **singular** `NEXT_PUBLIC_ENABLE_TEAM_ACCOUNTS_ONLY`. Setting only
  the plural will silently leave teams-only off.
- Makerkit default Vercel settings suggest leaving Install/Build blank, but ROADMAP criterion 2
  prescribes `pnpm i` and `pnpm run build` — the Makerkit troubleshooting section treats those
  as the fallback when pnpm auto-detect misses. Start default; only override if build fails.
- `NEXT_PUBLIC_SITE_URL` is read at build time. Baking the Vercel auto host into Production env
  now means Phase 3 must redeploy after swapping to `https://wonow.company`. This is expected
  and called out in `vercel.mdoc`'s "First Deployment Note".

</code_context>

<specifics>
## Specific Ideas

- **"Keep it simple":** follow Makerkit's documented path literally (D-01, D-13). Do not
  invent a Wonow-specific env generation mechanism inside this milestone.
- **"Pra Billing, pode dar skip":** billing feature flags off; Stripe keys are placeholders,
  not live (D-03).
- **"Teste local, valide, depois um PR e produção":** standard dev flow — local Supabase
  validates dev → PR = Preview env validates pre-merge → merge = Production. Preview and
  Production share the same Supabase project. No staging tier (D-05).
- **"Usar o wonow-logo.jpg":** `apps/web/public/images/wonow-logo.jpg` is the logo input
  (D-11). Favicon/icon set regeneration is Phase 5.

</specifics>

<deferred>
## Deferred Ideas

- Adding a proper `turbo/generators/templates/env/` generator so `pnpm turbo gen env`
  actually works in this repo — future tech debt; not blocking v1.0.
- Cleaning up the legacy `NEXT_PUBLIC_ENABLE_TEAMS_ACCOUNTS_ONLY` (plural) line from
  `apps/web/.env` — nice-to-have cleanup; plan-phase may or may not fold it in.
- Moving Preview deployments to a dedicated Supabase Preview branch / separate project once
  the product has real user signups that could pollute the production `auth.users` table —
  revisit before the first external-user beta.
- Stripe / real billing re-introduction — future milestone (not v1.0).
- OAuth providers re-introduction — future milestone (explicit exclusion).
- Replacing Makerkit placeholder content in `apps/web/content/`, FAQ, and navigation —
  Phase 5 (LEGAL-04/05).
- Favicon swap (`apps/web/public/images/favicon/*`) — Phase 5 (LEGAL-03).
- Edge Functions / Edge runtime migration (HTTP mailer + Keystatic GitHub mode + Pino →
  console logger) — not in v1.0; would require re-reading `docs/going-to-production/cloudflare.mdoc`
  if ever pursued.
- Custom Vercel build command for multi-app monorepo (`turbo run build --filter=…`) — not
  needed in v1.0 because only `apps/web` deploys to this Vercel project.

### Reviewed Todos (not folded)
None — `gsd-tools todo match-phase 2` returned 0 matches.

</deferred>

---

*Phase: 02-local-env-baseline-vercel-project-preview-pipeline*
*Context gathered: 2026-04-14*
