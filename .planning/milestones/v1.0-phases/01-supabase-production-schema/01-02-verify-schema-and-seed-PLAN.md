---
phase: 01-supabase-production-schema
plan: 02
type: execute
wave: 3
depends_on:
  - 01-01-apply-migrations-PLAN.md
files_modified:
  - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
autonomous: true
requirements:
  - SUPA-02
must_haves:
  truths:
    - "MCP `list_tables` contra `oohqeuvglzsslflzkchr` retorna todas as tabelas esperadas do baseline Makerkit nos schemas `public` e `kit` (accounts, subscriptions, invitations, MFA, OTP, triggers)."
    - "Seed `kit.roles` foi aplicado: `SELECT * FROM kit.roles ORDER BY hierarchy_level` retorna exatamente as roles literais do seed `20240319163440_roles-seed.sql`."
    - "Policies RLS em `public` e `kit` estão criadas conforme o baseline Makerkit, contadas via `pg_policies`."
    - "Triggers criados por `20250917024249_triggers.sql` e migrations subsequentes estão registrados em `information_schema.triggers`."
  artifacts:
    - path: ".planning/phases/01-supabase-production-schema/01-VERIFICATION.md"
      provides: "Evidência literal (outputs MCP + queries SQL) das quatro dimensões de verificação D-09."
      contains: "## list_tables"
  key_links:
    - from: "10 migrations aplicadas"
      to: "tabelas esperadas em public/kit"
      via: "mcp__plugin_supabase_supabase__list_tables"
      pattern: "accounts|subscriptions|invitations|roles|one_time_tokens|nonces"
    - from: "20240319163440_roles-seed.sql"
      to: "linhas em kit.roles"
      via: "SELECT * FROM kit.roles"
      pattern: "owner|member"
    - from: "20221215192558_schema.sql"
      to: "policies RLS em public/kit"
      via: "pg_policies"
      pattern: "pg_policies"
---

<objective>
Verificar estaticamente que as 10 migrations aplicadas em 01-01 produziram o schema esperado: tabelas, seed `kit.roles`, policies RLS, e triggers — conforme D-09. NÃO cobre smoke RLS end-to-end (explicitamente deferido em D-10).

Purpose: SUPA-02 exige verificação via MCP `list_tables` e `get_advisors`. Esta fase vai além do mínimo para fechar classes de falhas silenciosas (seed não aplicado, policies ausentes, triggers faltando) sem estender escopo para auth real.

Output: `01-VERIFICATION.md` com 4 seções literais (tabelas, roles, policies, triggers) contendo outputs MCP não editados + veredito objetivo de cada dimensão.
</objective>

<execution_context>
Communication language: PT-BR. Commit convention: `[WON-10] - docs(db): record phase 1 verification evidence`. Autonomous — executa exclusivamente via MCP read-only, sem checkpoint humano.
</execution_context>

<context>
@.planning/phases/01-supabase-production-schema/01-CONTEXT.md
@.planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
@apps/web/supabase/migrations/20221215192558_schema.sql
@apps/web/supabase/migrations/20240319163440_roles-seed.sql
@apps/web/supabase/migrations/20250917024249_triggers.sql
@apps/web/supabase/migrations/20250301095452_one-time-tokens.sql
@apps/web/supabase/migrations/20250302043537_mfa-rls-super-admin.sql

<interfaces>
Expected Makerkit baseline tables (from reading `20221215192558_schema.sql` and subsequent migrations):

Schema `public`:
- accounts, accounts_memberships, invitations, subscriptions, subscription_items, orders, order_items, billing_customers, nonces, notifications, role_permissions, config

Schema `kit`:
- roles, one_time_tokens (if defined under `kit` schema per migration; verify exact location by reading migration 20250301095452)

Seed `kit.roles` (from `20240319163440_roles-seed.sql`):
- owner (hierarchy_level 1)
- member (hierarchy_level 2)

(Exact table list and role hierarchy must be derived by reading the migration files at execution time. The executor MUST NOT hardcode expectations — it MUST extract them from the migration files.)
</interfaces>
</context>

<tasks>

<task type="auto">
  <id>01-02-T1</id>
  <name>Task 1: Enumerar expectativa baseline a partir das migrations locais</name>
  <read_first>
    - apps/web/supabase/migrations/20221215192558_schema.sql (extrair todas as ocorrências `create table public\.`, `create table kit\.`, e `create policy ... on public\.` / `on kit\.`)
    - apps/web/supabase/migrations/20240319163440_roles-seed.sql (extrair linhas `insert into kit.roles`)
    - apps/web/supabase/migrations/20250301095452_one-time-tokens.sql (identificar tabela `one_time_tokens` — em qual schema)
    - apps/web/supabase/migrations/20250302043537_mfa-rls-super-admin.sql (identificar policies adicionais)
    - apps/web/supabase/migrations/20250917024249_triggers.sql (listar triggers: nome + tabela alvo + timing)
  </read_first>
  <action>
    Derivar a expectativa-baseline lendo as migrations locais. NÃO hardcode: as fontes-de-verdade são os arquivos `.sql`.

    Produzir uma estrutura interna (usada nas tasks seguintes) em formato:

    ```yaml
    expected:
      public_tables:
        - <nome_literal>  # um por linha, extraído via grep "create table public."
      kit_tables:
        - <nome_literal>
      kit_roles:
        - name: owner
          hierarchy_level: <extraído literalmente do seed>
        - name: member
          hierarchy_level: <extraído literalmente do seed>
      triggers:
        - name: <nome>
          table: <schema.tabela>
          timing: <before|after>
          event: <insert|update|delete>
      min_policy_count_public: <número total de "create policy ... on public." agregado nas 10 migrations>
      min_policy_count_kit: <número total de "create policy ... on kit." agregado nas 10 migrations>
    ```

    Comandos de extração:
    ```bash
    # public tables
    grep -iE "^create table (if not exists )?(\"public\"\.|public\.)" apps/web/supabase/migrations/*.sql | sed -E 's/.*public\."?([a-z_]+)"?.*/\1/' | sort -u

    # kit tables
    grep -iE "^create table (if not exists )?(\"kit\"\.|kit\.)" apps/web/supabase/migrations/*.sql | sed -E 's/.*kit\."?([a-z_]+)"?.*/\1/' | sort -u

    # kit roles seed
    grep -iE "insert into (\"?kit\"?\.)?roles" apps/web/supabase/migrations/20240319163440_roles-seed.sql

    # policies count (public)
    grep -cE "^create policy .* on (\"public\"\.|public\.)" apps/web/supabase/migrations/*.sql | awk -F: '{s+=$2} END {print s}'

    # policies count (kit)
    grep -cE "^create policy .* on (\"kit\"\.|kit\.)" apps/web/supabase/migrations/*.sql | awk -F: '{s+=$2} END {print s}'

    # triggers
    grep -iE "^create (or replace )?trigger " apps/web/supabase/migrations/*.sql
    ```

    Registrar a estrutura `expected` no topo do `01-VERIFICATION.md` em um bloco code-fenced `yaml` para auditabilidade.
  </action>
  <verify>
    <automated>
      # Ao menos um public table e um kit role extraídos (sanity check)
      grep -iE "^create table (if not exists )?(\"public\"\.|public\.)accounts" apps/web/supabase/migrations/20221215192558_schema.sql
      grep -iE "insert into (\"?kit\"?\.)?roles" apps/web/supabase/migrations/20240319163440_roles-seed.sql
    </automated>
  </verify>
  <acceptance_criteria>
    - Arquivo `01-VERIFICATION.md` tem bloco inicial `## Expected Baseline (derived from migrations)` com YAML contendo pelo menos os campos: `public_tables`, `kit_tables`, `kit_roles`, `triggers`, `min_policy_count_public`, `min_policy_count_kit`.
    - Lista `public_tables` inclui literalmente `accounts`, `subscriptions`, `invitations` (baseline inarredável).
    - Lista `kit_roles` tem exatamente 2 entradas com `name` literais `owner` e `member`.
    - `min_policy_count_public` é um inteiro > 0.
  </acceptance_criteria>
  <done>Expectativa baseline documentada no topo do verification report.</done>
</task>

<task type="auto">
  <id>01-02-T2</id>
  <name>Task 2: Verificar tabelas via MCP `list_tables` (D-09 dim 1)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md § "Expected Baseline"
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-09)
  </read_first>
  <action>
    Executar MCP:
    ```
    mcp__plugin_supabase_supabase__list_tables
    args: { project_id: "oohqeuvglzsslflzkchr", schemas: ["public", "kit"] }
    ```

    Capturar output literal. Comparar contra `expected.public_tables` e `expected.kit_tables` de Task 1:
    - Todo nome em `expected.public_tables` DEVE aparecer no output.
    - Todo nome em `expected.kit_tables` DEVE aparecer no output.
    - Nomes extras (tabelas que o MCP retornou mas não estão em expected) são anotados como `unexpected_tables` mas NÃO bloqueiam (migrações podem criar tabelas intermediárias não capturadas pelo grep simples; anotar e seguir).

    Anexar ao `01-VERIFICATION.md` a seção:

    ```markdown
    ## list_tables (MCP)

    ### Raw response

    <output literal JSON/texto do MCP>

    ### Diff vs expected

    - missing_public: [<lista>]   # MUST be empty for SUPA-02 pass
    - missing_kit: [<lista>]       # MUST be empty for SUPA-02 pass
    - unexpected_public: [<lista>] # informational only
    - unexpected_kit: [<lista>]    # informational only

    ### Verdict

    <PASS | FAIL — com motivo>
    ```
  </action>
  <verify>
    <automated>
      grep -E "^### Verdict$" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md && \
      awk '/^### Verdict$/{flag=1; next} flag && /^<?PASS>?$/{print "OK"; exit 0} flag && /^<?FAIL/{print "FAIL"; exit 1}' .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Seção `## list_tables (MCP)` presente.
    - `missing_public: []` e `missing_kit: []` (listas vazias).
    - Verdict é `PASS` (se FAIL → fase bloqueia; corrigir aplicação em 01-01 e reexecutar).
  </acceptance_criteria>
  <done>MCP `list_tables` executado, diff calculado, verdict gravado.</done>
</task>

<task type="auto">
  <id>01-02-T3</id>
  <name>Task 3: Verificar seed `kit.roles` via `execute_sql` (D-09 dim 2)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md § "Expected Baseline" (kit_roles)
    - apps/web/supabase/migrations/20240319163440_roles-seed.sql
  </read_first>
  <action>
    Executar MCP:
    ```
    mcp__plugin_supabase_supabase__execute_sql
    args: {
      project_id: "oohqeuvglzsslflzkchr",
      query: "SELECT name, hierarchy_level FROM kit.roles ORDER BY hierarchy_level;"
    }
    ```

    Capturar output literal. Comparar contra `expected.kit_roles` de Task 1. Anexar ao `01-VERIFICATION.md`:

    ```markdown
    ## kit.roles (execute_sql)

    ### Query

    SELECT name, hierarchy_level FROM kit.roles ORDER BY hierarchy_level;

    ### Raw response

    <output literal>

    ### Diff vs expected

    - count: actual <N>, expected <M>
    - names_match: <true|false>
    - hierarchy_match: <true|false>

    ### Verdict

    <PASS | FAIL — com motivo>
    ```

    PASS requer: actual count == expected count, nomes literais batendo em ordem, hierarchy_level literal batendo.
  </action>
  <verify>
    <automated>
      grep -E "^## kit\.roles \(execute_sql\)$" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Seção `## kit.roles (execute_sql)` presente.
    - `names_match: true` e `hierarchy_match: true`.
    - Count literal é exatamente 2 (owner + member, conforme seed Makerkit baseline).
    - Verdict é `PASS`.
  </acceptance_criteria>
  <done>Seed kit.roles verificado com SQL literal, verdict gravado.</done>
</task>

<task type="auto">
  <id>01-02-T4</id>
  <name>Task 4: Contar policies RLS via `pg_policies` (D-09 dim 3)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md § "Expected Baseline" (min_policy_count_*)
  </read_first>
  <action>
    Executar MCP:
    ```
    mcp__plugin_supabase_supabase__execute_sql
    args: {
      project_id: "oohqeuvglzsslflzkchr",
      query: "SELECT schemaname, tablename, COUNT(*) AS policy_count FROM pg_policies WHERE schemaname IN ('public', 'kit') GROUP BY schemaname, tablename ORDER BY schemaname, tablename;"
    }
    ```

    E também o total agregado:
    ```
    mcp__plugin_supabase_supabase__execute_sql
    args: {
      project_id: "oohqeuvglzsslflzkchr",
      query: "SELECT schemaname, COUNT(*) AS total_policies FROM pg_policies WHERE schemaname IN ('public', 'kit') GROUP BY schemaname ORDER BY schemaname;"
    }
    ```

    Capturar ambos os outputs literais. Anexar ao `01-VERIFICATION.md`:

    ```markdown
    ## pg_policies (RLS count)

    ### Per-table breakdown

    <raw output query 1>

    ### Schema totals

    <raw output query 2>

    ### Expected minimums

    - public: >= <min_policy_count_public>
    - kit: >= <min_policy_count_kit>

    ### Verdict

    <PASS | FAIL — com motivo>
    ```

    PASS requer: actual total por schema >= expected minimum de Task 1. Se `expected.min_policy_count_kit == 0` (migrations podem não ter policies explícitas em `kit`), requer actual total >= 0 sem bloqueio.

    Defesa em profundidade — sanity check adicional: nenhuma tabela `public.*` com `policy_count == 0`. Se aparecer, registrar em `Verdict` como FAIL candidato (significaria tabela Makerkit sem RLS policy = deviation do baseline).
  </action>
  <verify>
    <automated>
      grep -E "^## pg_policies \(RLS count\)$" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Seção `## pg_policies (RLS count)` presente com outputs literais das 2 queries.
    - Seção `### Schema totals` mostra `public` com `total_policies` >= `expected.min_policy_count_public`.
    - Nenhuma tabela `public.*` aparece com `policy_count = 0` no per-table breakdown.
    - Verdict é `PASS`.
  </acceptance_criteria>
  <done>Policies RLS contadas e comparadas com baseline derivado das migrations.</done>
</task>

<task type="auto">
  <id>01-02-T5</id>
  <name>Task 5: Listar triggers via `information_schema.triggers` (D-09 dim 4)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md § "Expected Baseline" (triggers)
    - apps/web/supabase/migrations/20250917024249_triggers.sql
    - apps/web/supabase/migrations/20250301095452_one-time-tokens.sql
    - apps/web/supabase/migrations/20250302043537_mfa-rls-super-admin.sql
  </read_first>
  <action>
    Executar MCP:
    ```
    mcp__plugin_supabase_supabase__execute_sql
    args: {
      project_id: "oohqeuvglzsslflzkchr",
      query: "SELECT trigger_schema, event_object_schema, event_object_table, trigger_name, action_timing, event_manipulation FROM information_schema.triggers WHERE event_object_schema IN ('public', 'kit') ORDER BY event_object_schema, event_object_table, trigger_name;"
    }
    ```

    Capturar output literal. Comparar contra `expected.triggers` de Task 1 (nome + tabela + timing + evento).

    Anexar ao `01-VERIFICATION.md`:

    ```markdown
    ## information_schema.triggers

    ### Raw response

    <output literal>

    ### Diff vs expected

    - missing: [<nomes de triggers esperados mas ausentes>]  # MUST be empty
    - unexpected: [<triggers presentes mas não esperados>]   # informational

    ### Verdict

    <PASS | FAIL — com motivo>
    ```

    PASS requer: `missing: []`. Qualquer trigger esperado ausente → FAIL (migration não aplicou corretamente).
  </action>
  <verify>
    <automated>
      grep -E "^## information_schema\.triggers$" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Seção `## information_schema.triggers` presente.
    - `missing: []`.
    - Verdict é `PASS`.
  </acceptance_criteria>
  <done>Triggers verificados conforme baseline das migrations.</done>
</task>

<task type="auto">
  <id>01-02-T6</id>
  <name>Task 6: Consolidar verdict global + commit</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-VERIFICATION.md (arquivo atual completo)
  </read_first>
  <action>
    Anexar ao final do `01-VERIFICATION.md` uma seção de verdict global:

    ```markdown
    ## Overall Verdict (SUPA-02)

    | Dimension | Verdict |
    |-----------|---------|
    | list_tables | <PASS|FAIL> |
    | kit.roles seed | <PASS|FAIL> |
    | pg_policies RLS count | <PASS|FAIL> |
    | triggers | <PASS|FAIL> |

    **SUPA-02 status:** <PASS — all four dimensions pass | FAIL — see above>
    ```

    Se TODAS as 4 dimensões forem PASS → `SUPA-02 status: PASS`. Caso contrário → `SUPA-02 status: FAIL` e listar literalmente o que falhou.

    Commit:
    ```bash
    git add .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
    git commit -m "[WON-10] - docs(db): record phase 1 schema verification"
    ```
  </action>
  <verify>
    <automated>
      grep -E "^## Overall Verdict \(SUPA-02\)$" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md && \
      grep -E "^\*\*SUPA-02 status:\*\* PASS" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Seção `## Overall Verdict (SUPA-02)` presente.
    - Tabela com 4 linhas (uma por dimensão).
    - Linha `**SUPA-02 status:** PASS` presente.
    - Commit `[WON-10] - docs(db): record phase 1 schema verification` criado.
  </acceptance_criteria>
  <done>Verdict global gravado, SUPA-02 fechado com evidência, commit criado.</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| Claude → MCP Supabase (read-only) | `list_tables` e `execute_sql` com queries SELECT apenas. Nenhuma mutação. |
| expected baseline → grep das migrations | Baseline derivado do conteúdo dos arquivos `.sql` em `apps/web/supabase/migrations/` — arquivo markdown de evidência protegido por commit git. |

## STRIDE Threat Register

| Threat ID | Category | Component | Disposition | Mitigation Plan |
|-----------|----------|-----------|-------------|-----------------|
| T-01-02-01 | Tampering | Output MCP manipulado entre captura e gravação | accept | Baixa probabilidade; Task 6 consolida verdicts individuais, que são grep-verificáveis. Commit git assina a evidência. |
| T-01-02-02 | Information disclosure | Output de `pg_policies` expondo cláusulas `USING`/`WITH CHECK` | accept | Baseline Makerkit é público; policies não contêm PII nem segredos. |
| T-01-02-03 | Repudiation | Verdict PASS sem cobertura das 4 dimensões | mitigate | Task 6 exige tabela com 4 linhas explícitas + status global; FAIL em qualquer dimensão propaga para SUPA-02 FAIL. |
| T-01-02-04 | Privilege escalation | Query SQL não-SELECT executada via MCP | mitigate | Todas as queries planejadas são SELECT read-only. `execute_sql` não será invocado com DDL/DML. Se o MCP suportar apenas read_only mode, preferir esse flag. |
</threat_model>

<verification>
```bash
# Evidence file exists with all expected sections
for section in "## Expected Baseline" "## list_tables (MCP)" "## kit.roles (execute_sql)" "## pg_policies (RLS count)" "## information_schema.triggers" "## Overall Verdict (SUPA-02)"; do
  grep -F "$section" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md || echo "MISSING: $section"
done

# Global PASS gate
grep -E "^\*\*SUPA-02 status:\*\* PASS" .planning/phases/01-supabase-production-schema/01-VERIFICATION.md
```
</verification>

<success_criteria>
- Todas as 4 dimensões de D-09 verificadas: tabelas, roles seed, policies count, triggers.
- `01-VERIFICATION.md` contém outputs MCP literais, não parafraseados.
- SUPA-02 marcado como PASS com evidência inline.
- Nenhum smoke RLS end-to-end foi tentado (aderência a D-10).
</success_criteria>

<output>
Após completar, combinado com `01-03-advisors-triage-PLAN.md` (wave 3, paralelo), libera `01-04-phase-log-closure-PLAN.md`.
</output>
