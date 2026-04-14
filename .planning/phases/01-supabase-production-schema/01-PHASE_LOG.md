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
