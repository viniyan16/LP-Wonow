---
phase: 01-supabase-production-schema
plan: 00
type: execute
wave: 1
depends_on: []
files_modified:
  - .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
autonomous: false
requirements:
  - SUPA-01
user_setup:
  - service: supabase-dashboard
    why: "Inspecionar manualmente Settings → Integrations → GitHub do projeto `oohqeuvglzsslflzkchr` para confirmar se a integração branch-based está ATIVA (D-01). MCP não expõe esse estado."
    dashboard_config:
      - task: "Verificar status da integração GitHub"
        location: "https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/settings/integrations"
must_haves:
  truths:
    - "O caminho de aplicação (GitHub branch-based vs CLI fallback) está decidido e registrado literalmente no phase log."
    - "Estado inicial do banco de produção (zero migrations, zero tabelas Makerkit em `public`/`kit`) está confirmado via MCP antes de qualquer push."
  artifacts:
    - path: ".planning/phases/01-supabase-production-schema/01-PHASE_LOG.md"
      provides: "Seções `## Preflight` e `## Integration Decision` com evidência literal."
      contains: "outcome:"
  key_links:
    - from: "D-01 (verificar integração)"
      to: "D-02/D-03 (caminho escolhido)"
      via: "linha `outcome:` no phase log"
      pattern: "outcome: (GitHub integration|CLI fallback)"
---

<objective>
Executar a checagem pré-push obrigatória da Phase 1: (a) confirmar via Supabase Dashboard se a integração GitHub branch-based do projeto `oohqeuvglzsslflzkchr` está ATIVA (D-01), (b) confirmar via MCP que os schemas `public` e `kit` estão vazios de tabelas Makerkit (D-06), e (c) registrar literalmente no `01-PHASE_LOG.md` o caminho escolhido — GitHub-first (D-02) ou CLI fallback (D-03) — com justificativa se for fallback (D-04).

Purpose: SUPA-01 exige que o outcome (qual caminho foi tomado, e por quê) fique registrado. Esta fase transforma o "reported as configured" do STATE.md em "verified". Sem essa decisão gravada, a Phase 1 não pode aplicar migrations com rastreabilidade.

Output: Arquivo `01-PHASE_LOG.md` criado com seções `## Preflight` (MCP evidence) e `## Integration Decision` (outcome literal).
</objective>

<execution_context>
Communication language: PT-BR. Commit convention: `[WON-10] - docs(db): <msg>`. Skill canon: `/postgres-expert` é relevante aqui mas esta task é verificação, não SQL.
</execution_context>

<context>
@.planning/phases/01-supabase-production-schema/01-CONTEXT.md
@.planning/STATE.md
@.planning/REQUIREMENTS.md
@apps/web/supabase/AGENTS.md
</context>

<tasks>

<task type="checkpoint:human-verify" gate="blocking">
  <id>01-00-T1</id>
  <name>Task 1: Verificar integração GitHub branch-based no Supabase Dashboard (D-01)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-01, D-02, D-03, D-04)
    - .planning/STATE.md § "Confirmed environment inputs" (linha sobre GitHub branch-based migration integration reported as configured)
  </read_first>
  <action>
    Abrir o Supabase Dashboard do projeto `oohqeuvglzsslflzkchr` em `https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/settings/integrations` e inspecionar a seção **GitHub**. Confirmar:
    - Se existe repositório conectado ao projeto.
    - Se o branch monitorado é `main` (ou similar configurado).
    - Se a opção de aplicar migrations em merge está ATIVA.

    Registrar o que o dashboard mostra literalmente (screenshot resumido em texto: repo, branch, enabled yes/no).

    Retornar na resposta um dos dois sinais:
    - `GITHUB_INTEGRATION_ACTIVE` — integração ativa, usar caminho D-02 (merge em `main`).
    - `GITHUB_INTEGRATION_INACTIVE` — integração inativa/ausente/falhando, usar caminho D-03 (CLI fallback).

    NÃO tentar ativar/configurar a integração nesta fase. NÃO disparar PR no-op só para testar (proibido por D-04).
  </action>
  <what-built>Inspeção manual do dashboard Supabase (Settings → Integrations → GitHub) do projeto de produção.</what-built>
  <how-to-verify>
    1. Abrir `https://supabase.com/dashboard/project/oohqeuvglzsslflzkchr/settings/integrations`.
    2. Localizar a card "GitHub".
    3. Confirmar literalmente: repositório conectado (qual), branch (qual), "Deploy migrations on push" yes/no.
    4. Responder com um dos dois tokens: `GITHUB_INTEGRATION_ACTIVE` ou `GITHUB_INTEGRATION_INACTIVE`.
  </how-to-verify>
  <resume-signal>Responder `GITHUB_INTEGRATION_ACTIVE: <repo>/<branch>` ou `GITHUB_INTEGRATION_INACTIVE: <motivo>`.</resume-signal>
  <acceptance_criteria>
    - Resposta contém exatamente um token: `GITHUB_INTEGRATION_ACTIVE` ou `GITHUB_INTEGRATION_INACTIVE`.
    - Se ACTIVE: repositório e branch literalmente nomeados.
    - Se INACTIVE: motivo literal descrito (ex.: "não há repo conectado", "branch configurado é `dev`, não `main`", "feature desabilitada").
  </acceptance_criteria>
  <done>O usuário retornou o token de decisão com evidência literal do dashboard. Nenhuma alteração de config feita.</done>
</task>

<task type="auto">
  <id>01-00-T2</id>
  <name>Task 2: Confirmar via MCP que `public` e `kit` estão vazios de tabelas Makerkit (D-06)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-05, D-06)
    - .planning/STATE.md § "Confirmed environment inputs" (linha "0 migrations applied, 0 tables in `public`/`kit`")
  </read_first>
  <action>
    Executar via MCP Supabase:
    1. `mcp__plugin_supabase_supabase__list_tables` com argumentos `{ project_id: "oohqeuvglzsslflzkchr", schemas: ["public", "kit"] }`.
    2. `mcp__plugin_supabase_supabase__list_migrations` com `{ project_id: "oohqeuvglzsslflzkchr" }`.

    Salvar as respostas literais. Pré-condição de sucesso (D-06):
    - `list_tables` retorna lista vazia OU somente tabelas de sistema/auth que não pertencem ao baseline Makerkit (nenhuma ocorrência de `accounts`, `subscriptions`, `invitations`, `roles`, `one_time_tokens`, `nonces`, `billing_customers`, `accounts_memberships`, `role_permissions`).
    - `list_migrations` retorna lista vazia.

    Se QUALQUER tabela Makerkit já existir, PARAR imediatamente e NÃO prosseguir — escrever no phase log um bloco `## BLOCKED — Preflight failure` com o output literal e encerrar a fase para reabertura com o usuário (conforme D-06: "Se a pré-condição falhar, parar e reabrir a fase — não sobrescrever").
  </action>
  <verify>
    <automated>
      # Validação textual pós-execução (o executor valida o output do MCP manualmente contra esta regex)
      # list_tables output MUST NOT match: \b(accounts|subscriptions|invitations|roles|one_time_tokens|nonces|billing_customers|accounts_memberships|role_permissions)\b
      # list_migrations output MUST be an empty array
      echo "Validation is the MCP response inspection itself; see acceptance_criteria."
    </automated>
  </verify>
  <acceptance_criteria>
    - `list_tables` response para `schemas: ["public", "kit"]` NÃO contém nenhum dos nomes: `accounts`, `subscriptions`, `invitations`, `roles`, `one_time_tokens`, `nonces`, `billing_customers`, `accounts_memberships`, `role_permissions`.
    - `list_migrations` response é array vazio (`[]`) ou tem `length == 0`.
    - Se qualquer um dos dois checks falhar → task NÃO passa e fase para.
  </acceptance_criteria>
  <done>Dois chamados MCP executados, outputs literais capturados, pré-condição confirmada OK ou fase bloqueada com evidência.</done>
</task>

<task type="auto">
  <id>01-00-T3</id>
  <name>Task 3: Criar `01-PHASE_LOG.md` com decisão registrada literalmente (D-02/D-03/D-04)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-02, D-03, D-04)
    - Output literal de Task 1 (token de decisão) e Task 2 (outputs MCP)
  </read_first>
  <action>
    Criar o arquivo `.planning/phases/01-supabase-production-schema/01-PHASE_LOG.md` com estrutura literal:

    ```markdown
    # Phase 1 — Supabase Production Schema — Phase Log

    **Project:** `oohqeuvglzsslflzkchr` (`sa-east-1`, Postgres 17.6)
    **Started:** <YYYY-MM-DD>
    **Status:** in-progress

    ## Preflight

    ### list_tables (schemas: public, kit)

    <cole output literal do MCP>

    ### list_migrations

    <cole output literal do MCP>

    **Precondition (D-06):** `public` + `kit` empty of Makerkit baseline tables — CONFIRMED.

    ## Integration Decision

    **outcome:** <GitHub integration | CLI fallback>
    **reason:** <literal — se GitHub: "repo <x> branch `main`, deploy-on-push enabled"; se CLI: motivo literal extraído do dashboard inspection>
    **next plan:** 01-01 (apply migrations via <path>)
    ```

    Preencher `<outcome>` com base no token retornado em Task 1:
    - `GITHUB_INTEGRATION_ACTIVE` → `outcome: GitHub integration`
    - `GITHUB_INTEGRATION_INACTIVE` → `outcome: CLI fallback`

    NÃO aplicar migrations nesta task. Apenas registrar.
  </action>
  <verify>
    <automated>grep -E "^\*\*outcome:\*\* (GitHub integration|CLI fallback)$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md</automated>
  </verify>
  <acceptance_criteria>
    - Arquivo `.planning/phases/01-supabase-production-schema/01-PHASE_LOG.md` existe.
    - Contém exatamente uma linha que casa `^\*\*outcome:\*\* (GitHub integration|CLI fallback)$`.
    - Contém seção `## Preflight` com subtítulos `### list_tables (schemas: public, kit)` e `### list_migrations`.
    - Contém seção `## Integration Decision` com campo `next plan:`.
    - Se outcome for `CLI fallback`, campo `reason:` é não-vazio e não contém a string "TODO".
  </acceptance_criteria>
  <done>Phase log criado, outcome gravado literalmente, próximo plan referenciado.</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| human → Supabase Dashboard | Usuário inspeciona settings de integração (read-only); nenhum token é trocado. |
| Claude → MCP Supabase | MCP autenticado por sessão; `list_tables`/`list_migrations` são read-only contra o projeto. |
| planner → phase log | Arquivo markdown em `.planning/`; edição protegida por hard rule "planning edit requires user approval" (AGENTS.md). |

## STRIDE Threat Register

| Threat ID | Category | Component | Disposition | Mitigation Plan |
|-----------|----------|-----------|-------------|-----------------|
| T-01-00-01 | Information disclosure | Phase log gravado em repo público/privado | mitigate | Apenas nomes de repo/branch e outputs de `list_tables` (nomes de schema) são registrados. Nenhum segredo, token, ou PII é exposto. |
| T-01-00-02 | Repudiation | Decisão D-02 vs D-03 sem evidência | mitigate | Task 3 exige linha literal `outcome:` no phase log, cobrindo SUPA-01 "with the outcome recorded". Regex grep-verificável no acceptance_criteria. |
| T-01-00-03 | Tampering | Pré-condição D-06 burlada (push em banco não-vazio) | mitigate | Task 2 checa via MCP antes de autorizar push. Bloqueia a fase se encontrar tabelas Makerkit pré-existentes. |
| T-01-00-04 | Elevation of privilege | Escopo de quem pode inspecionar o dashboard | accept | Acesso ao dashboard Supabase já é restrito ao usuário fundador; inspeção é read-only. Nenhuma mudança de config nesta task. |
</threat_model>

<verification>
Comandos automáticos executáveis após completar todas as tasks:

```bash
# Checa existência + campo literal outcome
grep -E "^\*\*outcome:\*\* (GitHub integration|CLI fallback)$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md

# Checa seção Preflight presente
grep -E "^## Preflight$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
grep -E "^### list_tables \(schemas: public, kit\)$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
grep -E "^### list_migrations$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
```
</verification>

<success_criteria>
- Integração GitHub branch-based foi verificada manualmente no dashboard (D-01) e o estado (ativo/inativo) está registrado literalmente.
- MCP `list_tables` + `list_migrations` confirmaram estado greenfield (D-06).
- Phase log criado com linha `outcome: GitHub integration` OU `outcome: CLI fallback` mais `reason:` literal (D-02/D-03/D-04).
- Nenhum push de schema foi tentado nesta fase — essa é a responsabilidade de 01-01.
</success_criteria>

<output>
Após completar, o próximo plan a executar é `01-01-apply-migrations-PLAN.md`.
</output>
