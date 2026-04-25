---
phase: 01-supabase-production-schema
plan: 03
type: execute
wave: 3
depends_on:
  - 01-01-apply-migrations-PLAN.md
files_modified:
  - .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md
autonomous: false
requirements:
  - SUPA-05
must_haves:
  truths:
    - "MCP `get_advisors type=security` foi executado contra o projeto `oohqeuvglzsslflzkchr` após a aplicação das 10 migrations."
    - "Cada lint de segurança retornado tem decisão literal documentada: 'corrigir' (lint introduzido por delta nosso) ou 'aceitar-com-triagem' (lint conhecido do baseline Makerkit upstream)."
    - "SUPA-05 fecha com 0 lints OU com todos os lints no bloco `Advisor Triage` com rationale literal citando a origem (migration + referência upstream)."
  artifacts:
    - path: ".planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md"
      provides: "Bloco canônico de triagem de advisors com decisão literal por lint."
      contains: "## Advisor Triage"
  key_links:
    - from: "get_advisors type=security (MCP)"
      to: "decisão literal por lint (fix | accept-with-triage)"
      via: "linha `decision:` por lint no Advisor Triage"
      pattern: "decision: (fix|accept-with-triage)"
---

<objective>
Executar a triagem dos security advisors conforme política D-07/D-08: rodar MCP `get_advisors type=security` pós-push, classificar cada lint em `fix` (delta nosso — migration editada e reaplicada) ou `accept-with-triage` (baseline Makerkit upstream — rationale literal + referência), e gravar o bloco `## Advisor Triage` que fecha SUPA-05.

Purpose: SUPA-05 exige 0 lints OU triagem documentada. A política oficial da fase (D-07) é "documentar e aceitar lints upstream conhecidos", nunca suprimir silenciosamente. Esta fase transforma o output cru do MCP em decisão auditável.

Output: `01-ADVISOR_TRIAGE.md` com seção `## Advisor Triage` contendo uma entrada por lint, cada uma com `lint_id`, `description`, `origin` (arquivo de migration + linha), `decision` (`fix` | `accept-with-triage`), `rationale` (literal), e `upstream_ref` (link Makerkit doc ou issue Supabase) quando aplicável.
</objective>

<execution_context>
Communication language: PT-BR. Commit convention: `[WON-10] - docs(db): record phase 1 advisor triage`. Esta task é `autonomous: false` porque a classificação `fix` vs `accept-with-triage` é uma decisão de política — Claude propõe a classificação com rationale, e o usuário confirma por lint (ou em batch "aceitar todos os lints Makerkit upstream conhecidos").

Canonical: `docs/going-to-production/supabase.mdoc` recomenda Security Advisors zero ou triados antes de go-live.
</execution_context>

<context>
@.planning/phases/01-supabase-production-schema/01-CONTEXT.md
@.planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
@apps/web/supabase/migrations/20221215192558_schema.sql
@apps/web/supabase/migrations/20240319163440_roles-seed.sql
@apps/web/supabase/migrations/20241007151024_delete-team-account.sql
@apps/web/supabase/migrations/20260107093634_secure-invitations-function.sql
@apps/web/supabase/migrations/20260108114816_create-team-with-slug.sql

<interfaces>
Known upstream-baseline lint categories (from Supabase Advisors canon + Makerkit common signals):

- `function_search_path_mutable` — functions without `SET search_path = ''`. Common in `kit.*` SECURITY DEFINER functions (delete_team_account, create_team_with_slug, etc.). Fix upstream-managed.
- `auth_otp_long_expiry` — default OTP expiry > 1 hour. Supabase Auth baseline default; changing affects Auth behavior globally.
- `auth_leaked_password_protection` — not enabled by default. Dashboard-only toggle; not controlled by migrations.
- `rls_disabled_in_public` — block if present (Makerkit baseline enables RLS on every `public.*` table — this appearing is our delta).
- `policy_exists_rls_disabled` — block if present (contradiction with baseline).
- `security_definer_view` — check if any `kit.*` view uses SECURITY DEFINER without documented access control.

Classification heuristic (for Claude's proposal):
- If lint references a function/table created in `20221215192558_schema.sql` or in `kit.*` (Makerkit baseline) AND is `function_search_path_mutable` or `auth_otp_long_expiry` or `auth_leaked_password_protection` → propose `accept-with-triage` with upstream rationale.
- If lint references code introduced in our own migration delta (none expected in Phase 1 since all 10 files are baseline Makerkit) → propose `fix`.
- If lint references `rls_disabled_in_public` or `policy_exists_rls_disabled` → propose `fix` (this is a regression vs baseline, must be investigated).
</interfaces>
</context>

<tasks>

<task type="auto">
  <id>01-03-T1</id>
  <name>Task 1: Executar `get_advisors type=security` e capturar output literal</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md (confirmar que `## Apply Outcome` existe — só triage após aplicação)
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-07, D-08)
  </read_first>
  <action>
    Executar MCP:
    ```
    mcp__plugin_supabase_supabase__get_advisors
    args: { project_id: "oohqeuvglzsslflzkchr", type: "security" }
    ```

    Criar o arquivo `.planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md` com estrutura inicial:

    ```markdown
    # Phase 1 — Advisor Triage

    **Project:** `oohqeuvglzsslflzkchr`
    **Captured:** <YYYY-MM-DD HH:MM UTC>
    **Policy (D-07):** "documentar e aceitar lints conhecidos" — delta nosso = fix; baseline Makerkit upstream = accept-with-triage.

    ## Raw get_advisors response (type=security)

    ```json
    <output literal, sem redação>
    ```

    ## Lint count

    - total: <N>
    - ERROR level: <N>
    - WARN level: <N>
    - INFO level: <N>
    ```

    Se `total == 0` → pular Task 2 e Task 3, ir direto para Task 4 (fechamento PASS).
  </action>
  <verify>
    <automated>
      grep -E "^## Raw get_advisors response \(type=security\)$" .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md && \
      grep -E "^- total: [0-9]+$" .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Arquivo `01-ADVISOR_TRIAGE.md` existe.
    - Seção `## Raw get_advisors response (type=security)` contém o output literal entre code fences.
    - Seção `## Lint count` contém linha `- total: <int>`.
  </acceptance_criteria>
  <done>Output advisors capturado, contagem registrada.</done>
</task>

<task type="checkpoint:decision" gate="blocking">
  <id>01-03-T2</id>
  <name>Task 2: Propor classificação por lint + obter confirmação do usuário (D-07)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md § "Raw get_advisors response"
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-07)
    - apps/web/supabase/migrations/*.sql (para identificar origem literal do objeto apontado pelo lint)
  </read_first>
  <decision>Classificar cada lint em `fix` ou `accept-with-triage`.</decision>
  <context>
    Executar APENAS se `total > 0` em Task 1. Caso contrário, pular para Task 4.

    D-07 estabelece dois buckets. Claude propõe a classificação por lint aplicando a heurística do `<interfaces>` block. O usuário confirma lint-a-lint OU aprova um batch claramente motivado ("aceitar todos os `function_search_path_mutable` em `kit.*`").
  </context>
  <action>
    Para cada lint no raw response:
    1. Extrair `name`, `level`, `description`, `detail`, `metadata` (incluindo `schema`, `table`/`function`, `cache_key`).
    2. Identificar a migration de origem fazendo `grep` no código da função/tabela/view referida:
       ```bash
       grep -rn "<nome_da_funcao_ou_tabela>" apps/web/supabase/migrations/
       ```
    3. Aplicar heurística:
       - Se origem está em `20221215192558_schema.sql`, `20240319163440_roles-seed.sql`, `20241007151024_delete-team-account.sql`, `20250301095452_one-time-tokens.sql`, `20250302043537_mfa-rls-super-admin.sql`, `20250304104340_set-otp-search-path.sql`, `20250917024249_triggers.sql`, `20251024141215_optimize-verify-nonce-performance.sql`, `20260107093634_secure-invitations-function.sql`, `20260108114816_create-team-with-slug.sql` (todas as 10 são baseline Makerkit) → propor `accept-with-triage`.
       - Se é `rls_disabled_in_public` ou `policy_exists_rls_disabled` → propor `fix` (anomalia vs baseline; investigar).
    4. Produzir em markdown uma tabela de propostas:
       ```markdown
       ## Proposed classification (for user confirmation)

       | lint_id | level | object | origin_migration | proposed_decision | rationale |
       |---------|-------|--------|------------------|-------------------|-----------|
       | <id>    | WARN  | kit.delete_team_account | 20241007151024_delete-team-account.sql | accept-with-triage | Makerkit baseline SECURITY DEFINER function; upstream issue <link> |
       ```
    5. Apresentar ao usuário. Esperar confirmação:
       - `confirm all` → aceita todas as propostas como estão.
       - `override <lint_id>: fix|accept-with-triage | rationale: "..."` → override por lint.
       - `abort` → parar.
  </action>
  <options>
    <option id="confirm-all">
      <name>Confirm all proposed classifications</name>
      <pros>Rápido; usa heurística já alinhada com política D-07.</pros>
      <cons>Se o heurística classificou um lint como upstream quando na verdade é delta nosso, falha silenciosa. Apenas confirmar se leu a tabela.</cons>
    </option>
    <option id="override-per-lint">
      <name>Override selective</name>
      <pros>Granularidade; flexível.</pros>
      <cons>Requer revisão manual.</cons>
    </option>
  </options>
  <resume-signal>`confirm all` OU linhas de override no formato `override <lint_id>: fix|accept-with-triage | rationale: "..."`.</resume-signal>
  <acceptance_criteria>
    - Arquivo contém seção `## Proposed classification (for user confirmation)` com uma linha por lint do raw response.
    - Resposta do usuário é literal: `confirm all` ou overrides estruturados.
    - Nenhuma classificação `accept-with-triage` fica sem `rationale`.
  </acceptance_criteria>
  <done>Classificações confirmadas pelo usuário.</done>
</task>

<task type="auto">
  <id>01-03-T3</id>
  <name>Task 3: Gravar bloco canônico `## Advisor Triage` (D-07/D-08)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md § "Proposed classification" + confirmação do usuário da Task 2
  </read_first>
  <action>
    Executar APENAS se Task 2 foi executada (i.e., `total > 0`).

    Anexar ao `01-ADVISOR_TRIAGE.md` o bloco canônico:

    ```markdown
    ## Advisor Triage

    <!-- Uma entrada por lint. D-08: SUPA-05 fecha se todo lint aqui tem rationale. -->

    ### <lint_id>

    - **level:** <ERROR|WARN|INFO>
    - **description:** <texto literal do Supabase Advisor>
    - **object:** <schema.function|schema.table|schema.view>
    - **origin:** `<migration_file.sql>` (upstream Makerkit baseline | internal delta)
    - **decision:** <fix|accept-with-triage>
    - **rationale:** <texto literal explicando o porquê. Para accept-with-triage, citar upstream ref.>
    - **upstream_ref:** <URL Makerkit doc ou issue Supabase, se aplicável; ou `n/a` se decision=fix>
    - **fix_plan:** <se decision=fix: migration a editar + reaplicar; se decision=accept-with-triage: `n/a`>

    ---

    <repetir para cada lint>
    ```

    Validações pós-escrita:
    - Toda entrada `decision: accept-with-triage` tem `rationale` não-vazio E (`upstream_ref` não-vazio OU `rationale` explicitamente explica por que não há ref externa).
    - Toda entrada `decision: fix` tem `fix_plan` não-vazio descrevendo ação concreta.

    Se houver pelo menos uma entrada `decision: fix` → escrever uma seção adicional `## Blocker for SUPA-05` listando os lints que exigem correção antes de fechar a fase, e NÃO declarar PASS em Task 4.
  </action>
  <verify>
    <automated>
      # Cada entry Advisor Triage com decisão tem campo 'rationale:' preenchido
      awk '/^### /{in_entry=1; id=$2; rationale_found=0} /^- \*\*rationale:\*\*/{if(in_entry && NF>2) rationale_found=1} /^---$/{if(in_entry && !rationale_found) {print "MISSING rationale for lint: "id; exit 1} in_entry=0}' .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Seção `## Advisor Triage` presente.
    - Número de subseções `### <lint_id>` == total de lints do raw response.
    - Cada subseção tem campos `level`, `description`, `object`, `origin`, `decision`, `rationale` não-vazios.
    - Nenhuma linha `- **rationale:**` seguida apenas de whitespace ou `TODO`.
    - Se algum lint tem `decision: fix` → seção `## Blocker for SUPA-05` existe.
  </acceptance_criteria>
  <done>Bloco canônico gravado, todas as triagens têm rationale literal.</done>
</task>

<task type="auto">
  <id>01-03-T4</id>
  <name>Task 4: Gravar status SUPA-05 + commit</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md (arquivo completo atual)
  </read_first>
  <action>
    Anexar ao final do `01-ADVISOR_TRIAGE.md`:

    ```markdown
    ## SUPA-05 Status

    <escolher uma das três opções literais abaixo>

    - **PASS — 0 lints** — `get_advisors type=security` retornou 0 lints; fase fecha sem triagem necessária.

    OU

    - **PASS — all lints triaged (accept-with-triage)** — <N> lints, todos com `decision: accept-with-triage` + rationale documentado. SUPA-05 fecha via D-08(b).

    OU

    - **BLOCKED — <N> lints need fix** — lint(s) com `decision: fix` listados em `## Blocker for SUPA-05`. Migration a editar: <nome>. Fase NÃO fecha até correção + reaplicação + nova rodada de get_advisors.
    ```

    Commit:
    ```bash
    git add .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md
    git commit -m "[WON-10] - docs(db): record phase 1 advisor triage"
    ```
  </action>
  <verify>
    <automated>
      grep -E "^## SUPA-05 Status$" .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md && \
      grep -E "^- \*\*(PASS — 0 lints|PASS — all lints triaged|BLOCKED — [0-9]+ lints)" .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md
    </automated>
  </verify>
  <acceptance_criteria>
    - Seção `## SUPA-05 Status` presente.
    - Contém exatamente uma das três strings literais de status.
    - Commit `[WON-10] - docs(db): record phase 1 advisor triage` criado.
  </acceptance_criteria>
  <done>Status SUPA-05 gravado, commit criado. Se BLOCKED, fase não pode avançar para 01-04.</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| Claude → MCP `get_advisors` | Read-only; retorna metadados de linting. |
| human → classificação por lint | Decisão de política (`fix` vs `accept-with-triage`) requer humano para evitar supressão silenciosa. |

## STRIDE Threat Register

| Threat ID | Category | Component | Disposition | Mitigation Plan |
|-----------|----------|-----------|-------------|-----------------|
| T-01-03-01 | Repudiation / silent suppression | Lint marcado como `accept-with-triage` sem rationale literal | mitigate | Task 3 verification regex rejeita entries com `rationale` vazio ou `TODO`. Task 2 requer checkpoint humano explícito. |
| T-01-03-02 | Privilege escalation | `SECURITY DEFINER` com `search_path` mutável (lint `function_search_path_mutable`) aceito sem ref | mitigate | Política D-07 exige origin literal + upstream_ref. Funções Makerkit baseline (`kit.delete_team_account`, `kit.create_team_with_slug`) são rastreadas às suas migrations originais. Qualquer função sem origem Makerkit → decision=fix. |
| T-01-03-03 | Elevation of privilege | `rls_disabled_in_public` aceito como "upstream" | mitigate | `<interfaces>` block classifica `rls_disabled_in_public` como `fix` obrigatório (contradiz baseline Makerkit que habilita RLS em todas as tabelas public). Heurística automática evita aceite inadvertido. |
| T-01-03-04 | Information disclosure | `get_advisors` expondo nomes internos | accept | Nomes de função/tabela Makerkit são públicos via o template upstream; sem risco adicional. |
| T-01-03-05 | Supply chain | Upstream ref citado apontando para issue já fechado ou removido | accept | Rationale literal é auditável em commit git; reavaliação é responsabilidade de milestone de stack upgrade. |
</threat_model>

<verification>
```bash
# SUPA-05 status presente com forma literal
grep -E "^- \*\*(PASS — 0 lints|PASS — all lints triaged|BLOCKED — [0-9]+ lints)" .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md

# Todo lint tem rationale (escape do awk na shell)
awk '/^### /{in_entry=1; id=$2; rationale_found=0} /^- \*\*rationale:\*\*/{if(in_entry && NF>2) rationale_found=1} /^---$/{if(in_entry && !rationale_found){print "MISSING rationale: "id; exit 1} in_entry=0}' .planning/phases/01-supabase-production-schema/01-ADVISOR_TRIAGE.md
```
</verification>

<success_criteria>
- `get_advisors type=security` executado e output literal capturado.
- Todo lint classificado com decisão literal + rationale (D-07 satisfeito).
- SUPA-05 fecha via uma das três rotas literais definidas em Task 4.
- Se BLOCKED, plan 01-04 não executa — fase reabre para correção de migration.
</success_criteria>

<output>
Combinado com `01-02-verify-schema-and-seed-PLAN.md` (wave 3, paralelo), habilita `01-04-phase-log-closure-PLAN.md` desde que status SUPA-05 seja PASS.
</output>
