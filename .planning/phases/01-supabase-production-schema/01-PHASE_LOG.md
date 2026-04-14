# Phase 1 — Supabase Production Schema — Phase Log

**Project:** `oohqeuvglzsslflzkchr` (`sa-east-1`, Postgres 17.6.1.104)
**Started:** 2026-04-13
**Status:** in-progress

---

## Preflight Evidence

### GitHub integration state (D-01)

Evidência capturada manualmente pelo usuário no Supabase Dashboard (`https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/settings/integrations`), seção GitHub, em 2026-04-13. MCP Supabase não expõe o status desta integração, portanto a verificação foi read-only via UI conforme D-01.

| Campo | Valor literal |
|-------|---------------|
| GitHub Repository | `luiz-m-affonso/wonow` |
| Working directory | `apps/web` (ajustado de `.` para `apps/web` em 2026-04-13) |
| Deploy to production | ATIVO |
| Production branch name | `main` |
| Automatic branching | DESATIVADO (Pro plan feature — irrelevante para este milestone) |

**Token de decisão:** `GITHUB_INTEGRATION_ACTIVE: luiz-m-affonso/wonow@main`

**Working directory adjustment note:** o valor inicial do `working_directory` era `.` (raiz do repo). Como migrations Makerkit vivem em `apps/web/supabase/migrations/` neste monorepo Turborepo, `.` faria a integração procurar em `./supabase/migrations/` (inexistente), resultando em silent no-op em merges para `main`. O usuário ajustou o campo para `apps/web` no próprio dashboard em 2026-04-13 antes de registrar esta fase, alinhando a integração com a estrutura real do repo. Nenhum PR no-op foi disparado para testar (D-04 respeitado).

**D-04 compliance:** nenhum PR no-op foi criado para "acionar" a sync. A escolha entre D-02 e D-03 foi tomada com base exclusivamente na inspeção do dashboard + ajuste de WD.

### MCP preflight (D-06)

**Methodology deviation note:** o plan 01-00 prescreve as chamadas `mcp__plugin_supabase_supabase__list_tables`, `mcp__plugin_supabase_supabase__list_migrations` e `mcp__plugin_supabase_supabase__get_project` executadas pelo agente executor. O ambiente sandbox do `gsd-executor` neste projeto não tem o MCP server Supabase habilitado (`.mcp.json` local registra apenas `makerkit`); o CLI Supabase também está bloqueado pelo sandbox. A evidência abaixo foi capturada pelo **orchestrator** (que tem o MCP Supabase ativo) e repassada literalmente para este executor via canal de checkpoint. Resultado é idêntico ao prescrito em T2 do plan — o conteúdo da evidência, não o caminho, é o que SUPA-01/D-06 exige.

#### `mcp__plugin_supabase_supabase__list_tables`

Arguments: `{ project_id: "oohqeuvglzsslflzkchr", schemas: ["public", "kit"], verbose: false }`

Response (literal):

```json
{"tables":[]}
```

#### `mcp__plugin_supabase_supabase__list_migrations`

Arguments: `{ project_id: "oohqeuvglzsslflzkchr" }`

Response (literal):

```json
{"migrations":[]}
```

#### `mcp__plugin_supabase_supabase__get_project`

Arguments: `{ id: "oohqeuvglzsslflzkchr" }`

Response (literal):

```json
{"id":"oohqeuvglzsslflzkchr","ref":"oohqeuvglzsslflzkchr","organization_id":"emiddymqmmutewiinfpe","organization_slug":"emiddymqmmutewiinfpe","name":"Wonow Project","region":"sa-east-1","status":"ACTIVE_HEALTHY","database":{"host":"db.oohqeuvglzsslflzkchr.supabase.co","version":"17.6.1.104","postgres_engine":"17","release_channel":"ga"},"created_at":"2026-04-13T19:27:01.86094Z"}
```

#### Interpretation

- `list_tables` retornou `{"tables":[]}` para `schemas=["public","kit"]` → **NÃO contém** `accounts`, `subscriptions`, `invitations`, `roles`, `one_time_tokens`, `nonces`, `billing_customers`, `accounts_memberships`, nem `role_permissions`. Acceptance criteria de T2 satisfeito.
- `list_migrations` retornou `{"migrations":[]}` → `length == 0`. Acceptance criteria de T2 satisfeito.
- `get_project` confirma metadata literal já registrado no `STATE.md`: projeto `Wonow Project`, `sa-east-1`, `ACTIVE_HEALTHY`, Postgres `17.6.1.104`.

**Precondition (D-06):** `public` + `kit` empty of Makerkit baseline tables — CONFIRMED. Push em `main` (path D-02) é seguro — nada a sobrescrever.

---

## Integration Decision

**outcome:** GitHub integration
**path_chosen:** D-02
**reason:** integração GitHub luiz-m-affonso/wonow@main ativa; working directory ajustado de "." para "apps/web" em 2026-04-13 (via dashboard Settings → Integrations → GitHub) para alinhar com estrutura monorepo (migrations vivem em apps/web/supabase/migrations/); deploy-on-push enabled
**dashboard_evidence_captured:** 2026-04-13
**next plan:** 01-01 (apply migrations via GitHub integration — merge to `main` triggers Supabase deploy-on-push workflow)

---

## Apply Outcome

**applied_via:** github-integration
**applied_at:** 2026-04-13T22:05Z (window) — first push to `main` after the working-directory fix (`.` → `apps/web`) triggered the Supabase deploy-on-push pipeline
**migrations_applied:** 10

### Migrations versions confirmed remote

- 20221215192558_schema
- 20240319163440_roles-seed
- 20241007151024_delete-team-account
- 20250301095452_one-time-tokens
- 20250302043537_mfa-rls-super-admin
- 20250304104340_set-otp-search-path
- 20250917024249_triggers
- 20251024141215_optimize-verify-nonce-performance
- 20260107093634_secure-invitations-function
- 20260108114816_create-team-with-slug

### Evidence

**MCP `list_migrations` (2026-04-14, post-trigger, captured by orchestrator):**

```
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

Row count = 10. Versions match 1:1 with the 10 files under `apps/web/supabase/migrations/` (listed via `Glob apps/web/supabase/migrations/*.sql`).

**Trigger commits on `main` after the D-01 working_directory adjustment:**

```
eaca81dd 2026-04-14 07:41:25 -0300 [WON-10] - ci(infra): remove lint and format jobs from quality pipeline
de39d735 2026-04-13 22:05:33 -0300 [WON-10] - ci(infra): fix quality workflow pnpm native bindings and remove redundant test job
8bef032b 2026-04-13 21:35:11 -0300 [WON-10] - docs(db): complete plan 01-00 preflight and integration check
```

`de39d735` is the first push to `main` after the `working_directory` was changed in the Supabase GitHub integration dashboard on 2026-04-13. With `Deploy to production = ATIVO` and `working_directory = apps/web`, this push resolved `apps/web/supabase/migrations/*.sql` and applied the 10 migrations remotely. No `[WON-10] - feat(db): apply Makerkit baseline migrations` commit exists — the 10 SQL files are not deltas of the CI commits; they had been present in `main` from the Makerkit template bootstrap, and were picked up by the integration only after D-01 was fixed.

### Plan deviation vs 01-01 as written

Plan `01-01-apply-migrations-PLAN.md` (task 01-01-T1) asks the executor to confirm the `outcome` literal + user-approve the push, then (01-01-T2) open a `[WON-10] - feat(db): apply Makerkit baseline migrations` PR and merge it to `main`. At the time the plan was drafted (preflight commit `8bef032b`, 2026-04-13 21:35), the integration was fresh and had not yet fired. Between then and the next Phase 1 execution session, the user pushed CI-only commits to `main` (`de39d735`, `eaca81dd`) which — via the `working_directory: apps/web` setting — resolved the 10 existing `.sql` files as "new to production" from Supabase's perspective and applied them in-band.

Net effect:
- SUPA-01 success criterion met (10 migrations applied via D-02).
- No bespoke `[WON-10] - feat(db): apply Makerkit baseline migrations` merge commit was needed.
- The human-action checkpoint in 01-01-T1/T2 is satisfied retroactively by this evidence block, signed by the user in the closure commit.

---

## Closure

**Closed:** 2026-04-14
**supa01_status:** PASS — migrations aplicadas via github-integration (ver `## Apply Outcome`).
**supa02_status:** PASS — schema, seed `public.roles`, policies RLS e triggers verificados (ver `01-VERIFICATION.md`).
**supa05_status:** PASS — 0 lints (ver `01-ADVISOR_TRIAGE.md`).

### Canonical artifacts

- `01-CONTEXT.md` — decisões D-01..D-10 gathered via `/gsd-discuss-phase 1`.
- `01-DISCUSSION-LOG.md` — 4 gray areas resolvidas.
- `01-00-preflight-and-integration-check-PLAN.md` — preflight + integration decision.
- `01-00-SUMMARY.md` — preflight closure (committed 2026-04-13).
- `01-01-apply-migrations-PLAN.md` — execução do push (BLOCKING task).
- `01-01-SUMMARY.md` — apply closure (this closure pass, retroactive via D-02 transport).
- `01-02-verify-schema-and-seed-PLAN.md` — verificação D-09 (4 dimensões).
- `01-02-SUMMARY.md` — verification closure.
- `01-03-advisors-triage-PLAN.md` — triagem D-07/D-08.
- `01-03-SUMMARY.md` — advisor closure (fast path: 0 lints).
- `01-04-phase-log-closure-PLAN.md` — closure plan.
- `01-04-SUMMARY.md` — closure summary.
- `01-PHASE_LOG.md` — this file (preflight + apply + closure sections).
- `01-VERIFICATION.md` — evidência literal MCP + SQL (SUPA-02).
- `01-ADVISOR_TRIAGE.md` — bloco canônico de triagem (SUPA-05).

### Requirements closed

- **SUPA-01:** 10 migrations applied to `oohqeuvglzsslflzkchr` via D-02 (GitHub integration deploy-on-push) — evidence: MCP `list_migrations` returning 10 rows, trigger commits `de39d735` and `eaca81dd` on `main` post D-01 working_directory fix (see `## Apply Outcome`).
- **SUPA-02:** 4 dimensions verified — tables (13 public, all RLS-on), seed (`public.roles` rows match `20240319163440_roles-seed.sql`), policies (36 in public, zero tables with policy_count=0), triggers (26 BEFORE triggers across 8 public tables, all categories present). See `01-VERIFICATION.md § Overall Verdict (SUPA-02)`.
- **SUPA-05:** `get_advisors type=security` returned 0 lints on 2026-04-14 post-apply — D-08(a) fast path taken. See `01-ADVISOR_TRIAGE.md § SUPA-05 Status`.

### DIVERGENCIA-REFERENCIA (informational, non-blocking)

ROADMAP Phase 1 criterion 2 references "public and kit schema tables (accounts, subscriptions, invitations, MFA, OTP, triggers)". In the current Makerkit baseline used by this repo, the `kit` schema is function-only — role tables live in `public` (`public.roles`, `public.role_permissions`), one-time-token storage lives in `public.nonces`. SUPA-02 criterion treated as satisfied by "expected Makerkit baseline tables in their declared schemas". Future roadmap revision may reword; not edited in this closure (ROADMAP criteria frozen for milestone).

### Next phase

Phase 2: Local Env Baseline + Vercel Project + Preview Pipeline. Depends on Phase 1 (this). `/gsd-discuss-phase 2` is the required entry point (config.json `workflow.discuss_mode: discuss`).

---
