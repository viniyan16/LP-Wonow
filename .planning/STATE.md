---
gsd_state_version: 1.0
milestone: v2.0
milestone_name: Supplier-First S2P MVP
status: planning
last_updated: "2026-04-19T00:00:00.000Z"
last_activity: 2026-04-19
progress:
  total_phases: 5
  completed_phases: 0
  total_plans: 0
  completed_plans: 0
  percent: 0
---

# Wonow — Planning State

**Last activity:** 2026-04-19 — **Milestone v1.0 Go-Live Foundation formally archived + v2.0 phases renumbered.** Phase directories `01..04 + 5.1` moved to `.planning/milestones/v1.0-phases/`; git tag `v1.0` created (local). Tenancy primitive fully normalized to `account_id` across canon, subtree AGENTS, and design specs (guardrails preserved). v2.0 phases renumbered `1..5 → 6..10` per GSD convention (never restart at 01). Milestone v2.0 Phase 6 discuss-phase unblocked.

**Previous activity:** 2026-04-17 — **Milestone v1.0 Go-Live Foundation content-archived.** Archive landed at `.planning/milestones/v1.0-ROADMAP.md` + `.planning/milestones/v1.0-REQUIREMENTS.md`; shipped entry in `.planning/MILESTONES.md`. ROADMAP.md collapsed v1.0 into `<details>` summary linking to archive; REQUIREMENTS.md removed the v1.0 infrastructure section (product-module reqs stay active). Phase 4 + 5.1 user-attested complete (evidence paste into VERIFICATION.md deferred as acknowledged gap). Canon switched to **Milestone v2.0 Supplier-First S2P MVP — status `planning`**. Earlier the same day: RegTech+API positioning locked; MODULE 5 (5 reqs) + MODULE 8 (2 reqs) promoted LATER → NOW; BigDataCorp standby + DATA_PROVIDERS.md research (desk pass complete — SERPRO CNPJ API + Portal da Transparência as provisional primary; idwall skipped; Jusbrasil secondary only if DataJud gap appears); Full Vercel-native with CPTO-judgment migration trigger; ICP dual framing; Milestone v2.1 Public API Layer added as teaser.

## Current Position

Milestone: **v2.0 Supplier-First S2P MVP — PLANNING**

- **Milestone:** v2.0 Supplier-First S2P MVP
- **Phases (draft):** 5 coarse phases (numbered continuing from v1.0 close per GSD convention) — (6) Platform Integration Foundations, (7) Compliance Rules Engine v0, (8) Intake + Approval Workflow, (9) AP + NF-e 3-way Match, (10) Schulz Pilot Onboarding + Commercial Validation Gate.
- **Plan:** none yet — `/gsd-discuss-phase 6` is the next step.
- **Status:** Canon edits landed; pre-MVP research (`DATA_PROVIDERS.md`) desk pass complete; provider lock pending SERPRO commercial quote.
- **Resume file:** `.planning/ROADMAP.md > Milestone v2.0` + this STATE.md.
- **Discuss mode:** `discuss` (per `.planning/config.json`) — each phase must start with `/gsd-discuss-phase` before planning.
- **Research mode:** DATA_PROVIDERS.md landed as pre-MVP research blocker; further research happens per phase.
- **Model profile:** `quality`.

## Accumulated Context

### Canonical sources

- `.planning/PROJECT.md` — product identity, catalog, current build, key decisions, current milestone (now v2.0 Supplier-First S2P MVP, planning).
- `.planning/REQUIREMENTS.md` — product module map (MODULE 1-10 + Platform) + priority tags. v1.0 infrastructure reqs archived to `.planning/milestones/v1.0-REQUIREMENTS.md`.
- `.planning/ROADMAP.md` — multi-milestone roadmap. v1.0 collapsed into `<details>` block + archive link; v2.0 draft (5 phases) active; v2.1 teaser.
- `.planning/MILESTONES.md` — shipped version history (v1.0 first entry, 2026-04-17).
- `.planning/milestones/v1.0-ROADMAP.md` + `v1.0-REQUIREMENTS.md` — frozen archive of v1.0.
- `.planning/research/` — domain research. `DATA_PROVIDERS.md` added 2026-04-17 as pre-MVP blocker (desk research pass complete).
- `docs/going-to-production/` — Makerkit production checklist (used for v1.0; remains canonical pattern source).

### Confirmed environment inputs (2026-04-13)

- **Supabase cloud:** project `Wonow Project` (`oohqeuvglzsslflzkchr`, `sa-east-1`, Postgres 17.6, status `ACTIVE_HEALTHY`). GitHub branch-based migration integration reported as configured. Current state verified via MCP: 0 migrations applied, 0 tables in `public`/`kit`.
- **Vercel:** team `Cube's Projects` (`team_J4TSYrBcNDAVxwarp3E5KgEg`), 0 projects. No `.vercel/project.json` locally.
- **Domain:** `wonow.company` purchased; DNS configuration pending.
- **Resend:** account created with API key.
- **PostHog:** account created.
- **Local migrations ready to push:** 10 files under `apps/web/supabase/migrations/` (schema, RLS, MFA, OTP, triggers, invitations).
- **Local email templates ready to install:** 6 files under `apps/web/supabase/templates/` (confirm-email, magic-link, reset-password, change-email-address, invite-user, otp).

### Scope guarantees (do not reopen without user decision)

- Billing / Stripe is **out of scope** for v1.0.
- OAuth providers are **out of scope** for v1.0 (email+password only).
- Cloudflare Pages, Docker, and VPS deployment paths are **not supported** — stack is Vercel Pro.
- Product features from `MODULE 1-10` are **not in this milestone** — they ship after the platform is production-grade.
- **Decision C2 (2026-04-14):** LEGAL-01..05 + branding (original Phase 5 success criteria 1, 2) are **deferred out of v1.0**. They ship in a follow-up hardening milestone. Rationale: no external users yet; Makerkit defaults are functional placeholders; v1.0 go-live is gated by infrastructure + auth + observability, not by Privacy/ToS/branding polish.

### Pending user inputs

_(empty — all 4 Phase 4 + 5.1 verification actions user-attested complete on 2026-04-17; see Resolved user inputs below for the attestation and the known evidence-paste gap.)_

### Resolved user inputs

- **2026-04-13 — Canonical host for `wonow.company` = apex (`wonow.company`)**. Rationale: shorter URL, modern SaaS B2B convention, better cross-subdomain cookie posture for later `app.wonow.company` / `api.wonow.company`. `www.wonow.company` serves a redirect to apex (Vercel default returns HTTP 307; ROADMAP literal said 301/308 — DIVERGENCIA-REFERENCIA recorded in `03-VERIFICATION.md`). This decision binds AUTH-01, DEPLOY-04, DEPLOY-05, and the value of `NEXT_PUBLIC_SITE_URL` (`https://wonow.company`, no trailing slash).
- **2026-04-14 — Decision C2: Phase 5 split.** OBS-01..05 promoted to **Phase 5.1** (active, ships in v1.0); LEGAL-01..05 + branding remain labelled **Phase 5** but are **deferred** out of v1.0. ROADMAP coverage map at the time of the decision: 28 active + 5 deferred = 33 total; subsequently updated to 29 active + 5 deferred = 34 total after AUTH-08 was added on 2026-04-14.
- **2026-04-14 — DMARC at apex omitted for v1.0**. Resend verification did not require it; deferred to a follow-up hardening milestone (`p=none` → `quarantine` → `reject` progression). Recorded in `03-CONTEXT.md § Decisions > Resend DNS Scope`.
- **2026-04-17 — RegTech + API positioning (locked).** Wonow = RegTech with API layer. Compliance-depth + PT-BR tax-depth + mid-market TCO is the differentiator; S2P is the enabler. Public API ships Milestone v2.1; Milestone v2.0 architecture must be API-ready (hexagonal services, typed schemas, domain events, `service-builder` skill). Competitive set extended to include RegTech peers (idwall, Serasa Experian Data, Jusbrasil, Truora, Belvo). Key Decision row + Competitive moats #5 in PROJECT.md.
- **2026-04-17 — Milestone v2.0 "Supplier-First S2P MVP" opened.** MODULE 5 promotes 5 reqs (INTK-01/02/03/04/06) LATER → NOW; MODULE 8 promotes 2 reqs (AP-01, AP-02) LATER → NOW; INTK-05, AP-03/04/05 stay LATER. NOW 53 → 60; LATER 37 → 30. 27-req MVP v0 scope + 3 cross-cutting integration workstreams (GLUE-A/B/C) + inherited Platform (PLAT-01, PLAT-02, PLAT-04). Full mapping in ROADMAP.md > Milestone v2.0.
- **2026-04-17 — BigDataCorp PRIMARY → ON STANDBY.** Commercial contact not available; pre-MVP research task `.planning/research/DATA_PROVIDERS.md` evaluates Serpro Receita API, portal TCU CEIS/CNEP API, idwall API, Jusbrasil API. DataProvider Interface pattern (canon) abstracts provider — swap via config, not refactor. Supersedes 2026-04-12 "BigDataCorp SLA validation blocks provider implementation start" decision. Rollback: if no viable alternative emerges, MVP re-scopes to Approach D (skateboard + services). Risk accepted: unit economics measured at first paid customer, not pre-build.
- **2026-04-17 — Background infra = Full Vercel-native; Inngest migration trigger = CPTO judgment.** Supersedes 2026-04-12 quantitative triggers (>100 HITL concurrent, batch >14min). Stack stays single-vendor until CPTO recognizes a cost/throughput signal that warrants migration. PLAT-07 observability baseline surfaces the signals.
- **2026-04-17 — ICP dual framing.** Platform/API layer (v2.1+): horizontal, any vertical. UI-S2P product (v2.0): vertical lock is evidence-driven, decided at end of Phase 2 based on Rhauane's top 3-5 warm-network contacts. ICP size ceiling flexes to include enterprise design partners (e.g., Schulz) case-by-case; enterprise-only features only enter via mid-market customer-pull (2026-04-12 Schulz governance rule preserved).
- **2026-04-17 — Phase 4 + 5.1 close option (a) chosen.** The 4 pending human verification actions (cross-browser PKCE, webhook 2xx curl, Vercel build-failure alert, PostHog webhook-failure insight) **must close before Milestone v2.0 Phase 1 opens** — not deferred. User + Vinicius Yan own closure this week. Once VERIFICATION evidence lands in `04-VERIFICATION.md` + `5.1-VERIFICATION.md`, run `/gsd-complete-milestone` for v1.0, then `/gsd-discuss-phase` for v2.0 Phase 1.
- **2026-04-17 (late) — Phase 4 + 5.1 verification: user-attested complete.** All four human actions (cross-browser PKCE, webhook 2xx, Vercel build-failure alert, PostHog webhook-failure insight) marked done per user statement. Frontmatter advanced to `completed_phases: 5 / percent: 100 / status: ready-to-complete`. **Documentation gap acknowledged:** `04-VERIFICATION.md` and `5.1-VERIFICATION.md` still carry the `[PASTE EVIDENCE]` placeholders (timestamps, screenshot refs, curl outputs). This is a known TODO — evidence paste deferred with user's explicit attestation as the interim closure signal. If a future audit needs the original logs, user + Vinicius Yan retain them; STATE.md records the attestation here as the auditable trail for now.
- **2026-04-19 — Milestone v1.0 formally closed.** Phase directories `01..04 + 5.1` moved from `.planning/phases/` to `.planning/milestones/v1.0-phases/` (unblocks v2.0 phase numbering in `gsd-tools`). Git tag `v1.0` created locally (push pending user sign-off). No further audit or retro document generated — user-attested Phase 4 + 5.1 closure (2026-04-17) remains the audit signal; a future hardening milestone may produce the RETROSPECTIVE.md + evidence paste at leisure. Supersedes the "Canon edits uncommitted" note in prior version of STATE.md; all v1.0 canon is now committed (commits `fe561b8f`, `8bbed400`, plus the archival commit that follows this update).
- **2026-04-19 — Tenancy primitive normalization (full sweep).** The planning token `organization_id` replaced with `account_id` across: PLAT-01 + PLAT-07 canon (PROJECT.md, REQUIREMENTS.md); `.planning/research/ARCHITECTURE.md` (~18 occurrences in SQL/TS/feature-flag/log-schema examples); root `AGENTS.md` pattern table (line 157); 5 design specs in `docs/superpowers/specs/` (2026-04-13-foundation-refinement, 2026-04-14-supplier-list/requests/risk-report/workspace-dashboard — the latter 4 being the Pass 1 pre-convergence specs). Makerkit `account_id` is the implementation primitive. Anti-pattern guardrails preserved as meta-references: `docs/engineering/rls-security-patterns.md:28,91`, `apps/web/supabase/AGENTS.md:94`, `packages/supabase/AGENTS.md:59`, root `AGENTS.md:104`. Archived v1.0 history + Makerkit's own migration doc untouched.
- **2026-04-19 — v2.0 phases renumbered 1..5 → 6..10** per GSD convention (`milestones/milestone-archive.md:123`: "Continue phase numbering in next milestone (never restart at 01)"). Resolves `gsd-tools init phase-op N` collision between v1.0 archived phases and v2.0 active phases. ROADMAP.md + STATE.md updated. Historical 2026-04-17 Resolved user input entries left with original Phase 1/2/3/4/5 numbering (immutable log); forward-looking references renumbered. Mapping: Platform Integration Foundations = Phase 6; Compliance Rules Engine v0 = Phase 7; Intake + Approval Workflow = Phase 8; AP + NF-e 3-way Match = Phase 9; Schulz Pilot + Gate 2 = Phase 10.
- **2026-04-17 — DATA_PROVIDERS.md desk research completed.** Provisional selection: SERPRO CNPJ API Query (primary for Receita data, contingent on ≤ R$0.03/query quote + ≤ 10 business days access); Portal da Transparência API (primary for CEIS/CNEP sanctions, free, 90 rpm day / 300 rpm night, self-service email auth); CNJ DataJud Público (primary for processos judiciais, free); Jusbrasil secondary only if Schulz pilot exposes gap; idwall skipped for MVP v2.0 (cost/sales-cycle mismatch); BigDataCorp remains standby. Supplementary free sources catalogued (brasilapi, receitaws, OFAC SDN file sync). Decision rationale + rollback trigger recorded in `.planning/research/DATA_PROVIDERS.md`. Formal PROJECT.md Key Decision row will land after the SERPRO commercial contact either confirms price or triggers rollback.

### Verified Vercel state (2026-04-13, via CLI 48.9.0; refreshed 2026-04-14 via 51.1.0)

- Authenticated user: `luizaffonso-6549`.
- Active team scope: `Cube's Projects` (`spheres-projects-6c59afd1`, also known via API as `team_J4TSYrBcNDAVxwarp3E5KgEg`).
- Domains in team: `wonow.company` (registrar Vercel, nameservers Vercel, expires 2027-04-13) attached to project `wonow` as primary; `hi-cube.company` (unrelated).
- Project `wonow` (`prj_eyIT7jclg4MWCpfZYg5q8q9yPwVR`) live; latest production URL `https://wonow.company`; latest deploy `dpl_DhsD1qrGmbMDMrFogbkdSY19uUAF` (2026-04-14 13:48 BRT, status Ready).
- `wonow.company` DNS records (managed via Vercel nameservers): apex ALIAS to vercel-dns-016, `*` ALIAS, default CAA. Resend records added 2026-04-14 ~16:58 BRT: `resend._domainkey TXT` (DKIM), `send TXT` (SPF v=spf1 include:amazonses.com ~all), `send MX` (10 feedback-smtp.sa-east-1.amazonses.com).

### Verified Supabase state (2026-04-14, via MCP)

- **Migrations applied:** 10 (matches the 10 local files under `apps/web/supabase/migrations/`). Versions: `20221215192558_schema`, `20240319163440_roles-seed`, `20241007151024_delete-team-account`, `20250301095452_one-time-tokens`, `20250302043537_mfa-rls-super-admin`, `20250304104340_set-otp-search-path`, `20250917024249_triggers`, `20251024141215_optimize-verify-nonce-performance`, `20260107093634_secure-invitations-function`, `20260108114816_create-team-with-slug`.
- **Applied via:** D-02 GitHub integration deploy-on-push — transport fired on CI commits to `main` (`de39d735` 2026-04-13 22:05 -0300, `eaca81dd` 2026-04-14 07:41 -0300) after the working_directory fix (`.` → `apps/web`) on 2026-04-13.
- **Tables:** 13 `public.*` tables with RLS enabled (`accounts`, `accounts_memberships`, `subscriptions`, `subscription_items`, `billing_customers`, `invitations`, `roles` [2 rows], `role_permissions` [7 rows], `nonces`, `notifications`, `orders`, `order_items`, `config` [1 row]). `kit` schema exists (function-only — 0 tables in this Makerkit version; role tables live in `public`).
- **Seed:** `public.roles` returns `[{owner, h=1}, {member, h=2}]` — matches `20240319163440_roles-seed.sql`.
- **Policies:** 36 RLS policies across `public`; zero tables with `policy_count=0`.
- **Triggers:** 26 BEFORE triggers across 8 `public.*` tables (accounts, accounts_memberships, invitations, notifications, order_items, orders, subscription_items, subscriptions).
- **Security advisors:** `get_advisors type=security` returned `lints: []` (0 outstanding) — SUPA-05 closed via D-08(a).
- **Phase 1 status:** CLOSED on 2026-04-14. Canonical artifacts: `01-PHASE_LOG.md`, `01-VERIFICATION.md`, `01-ADVISOR_TRIAGE.md` under `.planning/phases/01-supabase-production-schema/`.
- **DIVERGENCIA-REFERENCIA:** ROADMAP Phase 1 criterion 2 references "kit schema tables"; current Makerkit version places role tables in `public`. Not remediated in ROADMAP.md (criteria frozen for milestone); evidence logged in `01-VERIFICATION.md` and `01-PHASE_LOG.md § Closure`.

### Verified Phase 3 state (2026-04-14)

- **Canonical host:** `https://wonow.company` returns `HTTP/2 200` with `strict-transport-security: max-age=63072000`. Latest production deploy aliased to apex.
- **Redirect:** `https://www.wonow.company` returns `HTTP/2 307` to `https://wonow.company/` (DIVERGENCIA-REFERENCIA: ROADMAP literal said 301/308; functional outcome equivalent).
- **Resend DNS:** DKIM at `resend._domainkey.wonow.company` resolves; SPF + MX at `send.wonow.company` resolve. Resend dashboard reports `wonow.company` as `Verified`.
- **DMARC at apex:** intentionally omitted (DIVERGENCIA-REFERENCIA; deferred).
- **Phase 3 status:** CLOSED on 2026-04-14. Canonical artifacts: `03-CONTEXT.md`, `03-PLAN.md`, `03-PHASE_LOG.md`, `03-VERIFICATION.md` under `.planning/phases/03-custom-domain-canonical-host-resend-dns/`.

### Verified Phase 4 state (2026-04-14, partial)

- **Supabase Auth config (via Management API `PATCH /v1/projects/{ref}/config/auth`):** `site_url = https://wonow.company`; `uri_allow_list` com 4 entradas (`https://wonow.company/auth/callback`, `https://wonow.company/auth/callback/**`, `https://*-spheres-projects-6c59afd1.vercel.app/auth/callback`, `https://*-spheres-projects-6c59afd1.vercel.app/auth/callback/**`); `external_email_enabled=true`; `mailer_autoconfirm=false`; `mailer_secure_email_change_enabled=true`; `security_update_password_require_reauthentication=true`; OAuth providers todos desabilitados; `external_phone_enabled=false`.
- **SMTP Resend wired:** `smtp_host=smtp.resend.com`, `smtp_port=465`, `smtp_user=resend`, `smtp_pass=RESEND_API_KEY` (sincronizado via API), `smtp_admin_email=noreply@wonow.company`, `smtp_sender_name=Wonow`, `smtp_max_frequency=60`.
- **6 templates PT-BR instalados:** `confirm-email.html`, `magic-link.html`, `reset-password.html`, `invite-user.html`, `change-email-address.html` (patchado — Opção A), `otp.html`. Zero residual `{{ .ConfirmationURL }}` PKCE no repo.
- **Vercel env vars (Production + Preview + Development):** `SUPABASE_DB_WEBHOOK_SECRET` (sensitive; primeiros 6 + últimos 4 chars: `erb1Fa…aM0=`), `NEXT_PUBLIC_MONITORING_PROVIDER=posthog`, `NEXT_PUBLIC_POSTHOG_KEY=phc_rFXvUpuA4YBfPqDPYsgMgdkQypGFFJ8iJ8eD8y97e7cA`, `NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com`. Legado: `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` (Marketplace integration — não lido pelo plugin; cleanup deferido).
- **DB webhook:** `pg_net` habilitado (schema `extensions`); Vault secret `wonow_db_webhook_signature` criado; função `public.subscriptions_delete_to_app_webhook()` (SECURITY DEFINER) envia `net.http_post` com header `X-Supabase-Event-Signature` e timeout 5000ms; trigger `subscriptions_delete_to_app AFTER DELETE ON public.subscriptions FOR EACH ROW` criado. Migração idempotente em `apps/web/supabase/migrations/20260414210000_subscriptions-delete-webhook.sql`.
- **Success Criteria 3 (cross-browser PKCE test):** PENDING — humano precisa executar (vide Pending user inputs).
- **DIVERGENCIA-IMPLEMENTATION:** webhook instalado via Management API SQL + migration file em vez do Dashboard UI. Secret em Vault, não em `pg_proc` plaintext. Pré-aceito em `04-CONTEXT.md`.
- **DIVERGENCIA-TEMPLATE:** `change-email-address.html` patchado via Opção A (`{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email_change&next=/home`). Pré-aceito em `04-CONTEXT.md`.
- **AUTH-08 (invite-only signup lockdown):** adicionado em REQUIREMENTS.md 2026-04-14 como novo Phase 4 requirement. Status: Pending (lockdown via `disable_signup=true` + UI redirect ainda não aplicados). Precedência: lockdown deve rodar antes do cross-browser PKCE test para validar fluxo invite completo.

### Verified Phase 5.1 state (2026-04-14, partial)

- **`@kit/posthog` plugin instalado** via `pnpm --filter web add @kit/posthog`; monitoring registries atualizados em `packages/monitoring/api/src/get-monitoring-provider.ts` e `packages/monitoring/core/*` reconhecem `'posthog'`.
- **Route `test-error`** em `apps/web/app/api/test-error/route.ts` (Phase 5.1 smoke). 2026-04-15: originalmente criada como `_test-error`, mas o prefixo underscore é tratado pelo Next.js App Router como "private folder" (não rota) — ver https://nextjs.org/docs/app/getting-started/project-structure#private-folders . Renomeada para `test-error` via `git mv`. Deploy pendente (aguarda push do usuário).
- **DIVERGENCIA-INSTRUMENTATION-POSTHOG:** `packages/monitoring/api/src/instrumentation.ts` só registrava `'sentry'`; runtime falhava com `Implementation "posthog" not found` em TODA request. Corrigido 2026-04-15 adicionando no-op `register('posthog', …)` (padrão Sentry). Deploy pendente.
- **Success Criteria 2/3/4/5 (production `auth.signed_in`/`user.signedUp` event captured; test error surfaces in PostHog error tracking; build-failure alert; webhook 401/500 alert):** PENDING — humano precisa executar.
- **DIVERGENCIA-EVENT-NAME:** Makerkit plugin emite `user.signedUp` / `user.signedIn` (ROADMAP literal dizia `auth.signed_in`). Pré-aceito em `5.1-CONTEXT.md`.
- **DIVERGENCIA-POSTHOG-ENV:** `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` (legado Marketplace) coexiste com `NEXT_PUBLIC_POSTHOG_KEY` (canônico Makerkit); cleanup deferido.

## Milestone Progress

**Milestone v2.0 Supplier-First S2P MVP — 0/5 phases started. Planning.**

| Phase | Focus | Status |
|-------|-------|--------|
| 6. Platform Integration Foundations | Auth+RBAC hardening, PR state machine (GLUE-A), event bus (GLUE-B), audit cross-join (GLUE-C), DataProvider pkg scaffolding | Not started (awaiting `/gsd-discuss-phase 6`) |
| 7. Compliance Rules Engine v0 | 16 MOD 1 reqs + data provider wiring (Serpro + Portal da Transparência + CNJ DataJud per DATA_PROVIDERS.md) + HITL queue | Not started (depends on Phase 6) |
| 8. Intake + Approval Workflow | 5 MOD 5 reqs + supplier CRUD (SUPP-01/02) + homologation workspace (ONBD-01) + compliance gate wiring | Not started (depends on Phase 7) |
| 9. AP + NF-e 3-way Match | AP-01 (manual XML upload) + AP-02 (3-way match) + contract upload (CNTR-SLIM-01) | Not started (depends on Phase 8) |
| 10. Schulz Pilot + Gate 2 Commercial Validation | Pilot deploy, 5 real PRs end-to-end, renewal / LOI | Not started (depends on Phase 9) |

Coverage (v2.0 MVP v0): 27 distinct module reqs + 3 cross-cutting integration workstreams (GLUE-A/B/C) + inherited Platform (PLAT-01, PLAT-02, PLAT-04 from v1.0). Full details in `.planning/ROADMAP.md > Milestone v2.0`.

**Previous milestone** — v1.0 Go-Live Foundation shipped 2026-04-17 (29/34 infrastructure reqs closed; LEGAL-01..05 deferred). Archive in `.planning/milestones/v1.0-ROADMAP.md`.

## Next Step

**Milestone v1.0 fechado 2026-04-17. Milestone v2.0 Supplier-First S2P MVP agora ativo em `planning`.**

### ▶ Next up: `/gsd-discuss-phase 6` para Milestone v2.0 Phase 6 (Platform Integration Foundations)

Discuss mode obrigatório per `.planning/config.json`. O phase kickoff deve surfaceamento das assumptions (GLUE-A/B/C integration workstream design, DataProvider package layout, cross-context event model, audit_log cross-join shape, PR lifecycle state machine states). Depois: `/gsd-plan-phase` → `/gsd-execute-phase`.

### Outstanding (not blocking)

- **SERPRO commercial contact** — confirm pricing (≤ R$0.03/query target) and access credentials. Once received, promote SERPRO CNPJ API Query from provisional-primary to locked-primary; log as Key Decision row in PROJECT.md superseding the 2026-04-17 "BigDataCorp standby + provider research" row. Until then, Phase 7 (Compliance Rules Engine v0) runs on brasilapi.com.br as bridge CNPJ source + Portal da Transparência for sanctions + CNJ DataJud for processos.
- **Evidence paste into `04-VERIFICATION.md` + `5.1-VERIFICATION.md`** — documented TODO; user-attested closure is the current audit signal. Not blocking v2.0 kickoff.
- **Hardening milestone scoping** — at some point, define a milestone covering LEGAL-01..05 (Privacy + ToS + branding + placeholder cleanup), DMARC at apex, legacy POSTHOG env var cleanup, `04-VERIFICATION` + `5.1-VERIFICATION` evidence paste, DIVERGENCIA remediations. Not required before v2.0 Phase 6 starts; surface during or after Milestone v2.0 Phase 6 discuss.

### Commit discipline

Canon edits from 2026-04-17 + 2026-04-19 are **committed**. Sequence: `fe561b8f` (manual v1.0 content archival + v2.0 opening), `8bbed400` (tenancy primitive normalization), plus the formal-closure archival commit that lands with this STATE update. v1.0 git tag created locally; push to remote pending explicit user sign-off (tags to origin are visible to others). Per `CLAUDE.md > Risky Actions`, future commit/stage operations in `.planning/` still need explicit user approval.
