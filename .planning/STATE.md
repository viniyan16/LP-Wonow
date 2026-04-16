---
gsd_state_version: 1.0
milestone: v1.0
milestone_name: milestone
status: executing
last_updated: "2026-04-14T23:30:00.000Z"
last_activity: 2026-04-14
progress:
  total_phases: 5
  completed_phases: 3
  total_plans: 12
  completed_plans: 12
  percent: 60
---

# Wonow — Planning State

**Last activity:** 2026-04-14 — Phase 4 (Auth URLs + 6 templates PT-BR + Resend SMTP + DB webhook via Management API) and Phase 5.1 (PostHog plugin + monitoring env + `_test-error` route) both **in execution** — skeletons and infra applied; commits `7e464aac`, `ea19ae13`, `b5dbda3b` plus follow-ups `e7bf3a06`, `6c88d6b8` landed in `origin/main`. Human verification still pending (cross-browser PKCE, webhook 401 curl, Vercel build-failure alert, PostHog insight). AUTH-08 (invite-only signup lockdown) added to REQUIREMENTS (Phase 4; coverage 33→34).

## Current Position

Phase: 04 + 5.1 — IN PROGRESS (verification pending)

- **Milestone:** v1.0 Go-Live Foundation
- **Phases active:** 4 (Auth URLs + Email Templates + Resend SMTP + DB Webhook) and 5.1 (Observability + Alerts)
- **Plan:** `04-PLAN.md` + `5.1-PLAN.md` (skeletons landed); `04-RUNBOOK.md` + `5.1-RUNBOOK.md` carry the step-by-step.
- **Status:** Infra applied via Supabase Management API + Vercel REST API + local migrations (see `.planning/HANDOFF.md` for the full inventory). What remains: 4 human verification actions (cross-browser PKCE test, webhook 401/500 curl, Vercel build-failure alert, PostHog insight/alert on webhook errors). `04-PHASE_LOG.md` and `5.1-PHASE_LOG.md` will be generated after VERIFICATION evidence lands.
- **Resume file:** `.planning/HANDOFF.md` (source of truth for work in flight).
- **Discuss mode:** `discuss` (per `.planning/config.json`) — each phase must start with `/gsd-discuss-phase` before planning.
- **Research mode:** this milestone skipped upfront research because `docs/going-to-production/` is treated as the canonical source.
- **Model profile:** `quality`.

## Accumulated Context

### Canonical sources

- `.planning/PROJECT.md` — product identity, layers, current build, key decisions, current milestone.
- `.planning/REQUIREMENTS.md` — module map and v1.0 Go-Live Foundation requirement IDs.
- `.planning/ROADMAP.md` — phase-by-phase plan for milestone v1.0 (5 phases + Phase 5.1, with Phase 5 deferred; 29/34 reqs active, 5/34 deferred after AUTH-08 addition on 2026-04-14).
- `.planning/research/` — domain research (from the initial project bootstrap; unchanged this milestone).
- `docs/going-to-production/` — Makerkit production checklist; canonical source for this milestone's implementation patterns.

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

- **Cross-browser PKCE signup test (Phase 4 SC 3)** — runbook em `04-RUNBOOK.md § 8`; exige humano com 2 browsers + inbox.
- **Webhook 2xx validation (Phase 4 SC 5)** — disparar `DELETE` controlado (ou trigger manual via Supabase Dashboard) e verificar Vercel runtime log `/api/db/webhook` 200.
- **Vercel build-failure alert (Phase 5.1 SC 4)** — configurar via `https://vercel.com/spheres-projects-6c59afd1/wonow/settings/notifications` ou REST API; validar com syntax error throwaway.
- **PostHog Insight + alert para webhook 401/500 (Phase 5.1 SC 5)** — Dashboard PostHog; insight em `$exception` com `url icontains /api/db/webhook`, threshold >0 em 30min.

### Resolved user inputs

- **2026-04-13 — Canonical host for `wonow.company` = apex (`wonow.company`)**. Rationale: shorter URL, modern SaaS B2B convention, better cross-subdomain cookie posture for later `app.wonow.company` / `api.wonow.company`. `www.wonow.company` serves a redirect to apex (Vercel default returns HTTP 307; ROADMAP literal said 301/308 — DIVERGENCIA-REFERENCIA recorded in `03-VERIFICATION.md`). This decision binds AUTH-01, DEPLOY-04, DEPLOY-05, and the value of `NEXT_PUBLIC_SITE_URL` (`https://wonow.company`, no trailing slash).
- **2026-04-14 — Decision C2: Phase 5 split.** OBS-01..05 promoted to **Phase 5.1** (active, ships in v1.0); LEGAL-01..05 + branding remain labelled **Phase 5** but are **deferred** out of v1.0. ROADMAP coverage map at the time of the decision: 28 active + 5 deferred = 33 total; subsequently updated to 29 active + 5 deferred = 34 total after AUTH-08 was added on 2026-04-14.
- **2026-04-14 — DMARC at apex omitted for v1.0**. Resend verification did not require it; deferred to a follow-up hardening milestone (`p=none` → `quarantine` → `reject` progression). Recorded in `03-CONTEXT.md § Decisions > Resend DNS Scope`.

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

**v1.0 Go-Live Foundation — 3/5 active phases complete; Phases 4 + 5.1 in progress (verification pending); Phase 5 deferred.**

| Phase | Requirements | Status |
|-------|--------------|--------|
| 1. Supabase Production Schema | SUPA-01, SUPA-02, SUPA-05 (3) | Complete |
| 2. Local Env Baseline + Vercel Project + Preview Pipeline | ENV-01, ENV-02, ENV-03, ENV-05, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-06 (8) | Complete |
| 3. Custom Domain + Canonical Host + Resend DNS | AUTH-01, AUTH-06, DEPLOY-04, DEPLOY-05 (4) | Complete (retroactive, 2026-04-14) |
| 4. Auth URLs + Email Templates + Resend SMTP + DB Webhook | AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-07, AUTH-08, ENV-04, SUPA-03, SUPA-04 (9) | In progress (verification pending) |
| 5.1. Observability + Alerts (OBS-only) | OBS-01, OBS-02, OBS-03, OBS-04, OBS-05 (5) | In progress (verification pending) |
| 5. Legal + Branding | LEGAL-01..05 (5) | **Deferred (Decision C2)** |

Coverage: 29/34 active + 5/34 deferred = 34/34 total.

## Next Step

Complete **Phase 4 + 5.1 VERIFICATION** (see `.planning/HANDOFF.md` para o runbook completo). Infra já está aplicada; o que falta são 4 ações humanas:

1. **Phase 4 SC 3 — cross-browser PKCE signup test.** Sign up em browser A, abrir confirmation email em browser B; confirmar fluxo `token_hash` sem PKCE failure e remetente `noreply@wonow.company`.
2. **Phase 4 SC 5 — webhook 2xx.** `DELETE FROM public.subscriptions WHERE id = 'test-fake-id';` via SQL console e verificar Vercel runtime log `/api/db/webhook` = 200. Em seguida: `curl -X POST https://wonow.company/api/db/webhook -H 'X-Supabase-Event-Signature: WRONG' -d '{...}'` → 401 esperado.
3. **Phase 5.1 SC 3 — test error surface.** `curl -i https://wonow.company/api/test-error` → 500; verificar PostHog Activity → Errors em até 5min. (Rota estava como `_test-error` mas Next.js trata `_` como private folder; renomeada 2026-04-15. Aguarda deploy.)
4. **Phase 5.1 SC 4 — build-failure alert.** Branch throwaway com syntax error → push → Vercel build falha → e-mail alert chega.
5. **Phase 5.1 SC 5 — PostHog Insight + alert** filtrado em `$exception` com `url icontains /api/db/webhook`, threshold >0 em 30min.
6. **AUTH-08 lockdown** — aplicar `disable_signup=true` via Management API + UI redirect em `/auth/sign-up` (ver runbook a definir dentro de `04-RUNBOOK.md`).

Após evidência em `04-VERIFICATION.md` + `5.1-VERIFICATION.md`, gerar `04-PHASE_LOG.md` + `5.1-PHASE_LOG.md` e atualizar frontmatter desta STATE.md (`completed_phases 3 → 5`, `percent 60 → 100`). Phase 5 (LEGAL + branding) permanece deferred per Decision C2.
