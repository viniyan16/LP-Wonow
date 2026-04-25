---
phase: 01-supabase-production-schema
plan: 01
type: execute
wave: 2
depends_on:
  - 01-00-preflight-and-integration-check-PLAN.md
files_modified:
  - .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
autonomous: false
requirements:
  - SUPA-01
user_setup:
  - service: supabase-cli
    why: "Fallback D-03 pode exigir autenticação não-TTY via `SUPABASE_ACCESS_TOKEN` exportado pelo usuário. Caminho D-02 exige merge em `main` autorizado pelo usuário."
    env_vars:
      - name: SUPABASE_ACCESS_TOKEN
        source: "https://supabase.com/dashboard/account/tokens (Personal Access Token)"
    dashboard_config:
      - task: "Aprovar merge do PR que aplica migrations (apenas se outcome=GitHub integration)"
        location: "GitHub: repositório principal, branch main"
must_haves:
  truths:
    - "As 10 migrations locais foram aplicadas ao projeto de produção `oohqeuvglzsslflzkchr` através do caminho registrado no phase log (D-02 ou D-03)."
    - "`supabase migration list` contra o projeto OU o log do GitHub workflow mostra as 10 migration files com status aplicado."
    - "O phase log tem uma seção `## Apply Outcome` que liga o caminho escolhido à evidência de aplicação (run URL ou saída do CLI)."
  artifacts:
    - path: ".planning/phases/01-supabase-production-schema/01-PHASE_LOG.md"
      provides: "Seção `## Apply Outcome` com evidência literal da aplicação das 10 migrations."
      contains: "## Apply Outcome"
  key_links:
    - from: "decisão registrada em 01-00 (outcome:)"
      to: "caminho de aplicação usado em 01-01"
      via: "linha `applied_via:` no phase log"
      pattern: "applied_via: (github-integration|cli-fallback)"
    - from: "10 arquivos em apps/web/supabase/migrations/"
      to: "migrations aplicadas em oohqeuvglzsslflzkchr"
      via: "supabase migration list"
      pattern: "20221215192558|20260108114816"
---

<objective>
[BLOCKING] Aplicar as 10 migrations locais (`apps/web/supabase/migrations/*.sql`) ao banco de produção `oohqeuvglzsslflzkchr` seguindo exatamente o caminho registrado em `01-PHASE_LOG.md > Integration Decision`:
- Se `outcome: GitHub integration` → merge no `main` via PR `[WON-10]` (D-02).
- Se `outcome: CLI fallback` → `pnpm --filter web supabase link` + `supabase db push` com `SUPABASE_ACCESS_TOKEN` exportado (D-03).

Purpose: É o core da Phase 1. SUPA-01 só fecha quando as 10 migrations estão aplicadas E o outcome registrado. Nenhum build/type-check substitui esta aplicação.

Output: 10 migrations aplicadas em produção; `01-PHASE_LOG.md` atualizado com seção `## Apply Outcome` contendo evidência literal (URL do workflow GitHub ou output completo do `supabase db push`).
</objective>

<execution_context>
Communication language: PT-BR. Commit convention: `[WON-10] - feat(db): apply Makerkit baseline migrations` (caso haja commit de código; phase log fica em `docs(db):`). Push direto em main DB (D-05) — sem Supabase Branch.

Canonical guidance: `docs/going-to-production/supabase.mdoc` (Makerkit canonical production playbook).
</execution_context>

<context>
@.planning/phases/01-supabase-production-schema/01-CONTEXT.md
@.planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
@apps/web/supabase/AGENTS.md
@apps/web/supabase/migrations/20221215192558_schema.sql
@apps/web/supabase/migrations/20240319163440_roles-seed.sql
@apps/web/supabase/migrations/20260108114816_create-team-with-slug.sql
</context>

<tasks>

<task type="checkpoint:decision" gate="blocking">
  <id>01-01-T1</id>
  <name>Task 1: Ler `outcome:` do phase log e rotear para D-02 ou D-03</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md (seção `## Integration Decision`, linha `**outcome:**`)
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-02, D-03, D-04, D-05)
  </read_first>
  <decision>Qual caminho de aplicação usar nesta fase?</decision>
  <context>
    O outcome já foi decidido e registrado em 01-00. Esta task apenas lê literalmente o campo e confirma que o usuário autoriza o caminho antes do push em produção.
  </context>
  <action>
    1. Executar: `grep -E "^\*\*outcome:\*\*" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md`
    2. Extrair literalmente o valor (`GitHub integration` ou `CLI fallback`).
    3. Apresentar ao usuário:
       - "Vou aplicar 10 migrations em produção (`oohqeuvglzsslflzkchr`) via **<outcome literal>**. Autoriza? (yes/no)"
    4. Aguardar `yes` explícito antes de prosseguir para Task 2 (GitHub path) ou Task 3 (CLI path).
  </action>
  <options>
    <option id="route-github">
      <name>GitHub integration (D-02)</name>
      <pros>Auditoria nativa via GitHub Actions, commit history, PR approval gate.</pros>
      <cons>Depende de merge em `main`; qualquer commit pendente vai junto. Requer PR aprovado.</cons>
    </option>
    <option id="route-cli">
      <name>CLI fallback (D-03)</name>
      <pros>Aplica exatamente o conteúdo local de `apps/web/supabase/migrations/` sem acoplar a commits de código.</pros>
      <cons>Requer `SUPABASE_ACCESS_TOKEN`; rastreabilidade via paste do output do CLI, não via run URL.</cons>
    </option>
  </options>
  <resume-signal>`yes` para prosseguir com o caminho registrado, ou `abort` para reabrir 01-00.</resume-signal>
  <acceptance_criteria>
    - `grep` retornou exatamente uma linha.
    - Valor extraído é literalmente `GitHub integration` OU `CLI fallback` (sem variações de case/espaçamento).
    - Usuário respondeu `yes`.
  </acceptance_criteria>
  <done>Caminho confirmado e autorizado pelo usuário; próxima task determinada.</done>
</task>

<task type="checkpoint:human-action" gate="blocking">
  <id>01-01-T2</id>
  <name>Task 2: [CONDICIONAL — rota github] Aplicar via merge em `main` (D-02)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-02)
    - apps/web/supabase/migrations/ (10 arquivos — confirmar que estão commitados no branch que será merged)
  </read_first>
  <action>
    Executar APENAS se Task 1 resolveu para `GitHub integration`. Caso contrário, pular para Task 3.

    Sequência exata:
    1. Confirmar que os 10 arquivos `apps/web/supabase/migrations/*.sql` já estão commitados no branch de trabalho (ou em `main`). Rodar:
       ```bash
       git status apps/web/supabase/migrations/
       git log --oneline -20 -- apps/web/supabase/migrations/
       ```
    2. Se houver arquivos uncommitted ou untracked nessa pasta → PARAR e reportar ao usuário. Não fazer commit automático.
    3. Se o branch de trabalho não for `main`: abrir PR `[WON-10] - feat(db): apply Makerkit baseline migrations` (ou reutilizar PR existente desta fase) e solicitar ao usuário para mergear com "squash" ou "rebase" (conforme política do projeto).
    4. Após merge, aguardar a integração Supabase disparar. Monitorar:
       - GitHub Actions (se existir workflow associado): anotar URL do run.
       - Supabase Dashboard → Database → Migrations: deve mostrar as 10 files com status aplicado.
    5. Capturar URL literal do run (GitHub Actions OU entrada Supabase Dashboard com timestamp) — sem URL literal a task não fecha.

    NÃO forçar push em `main`. NÃO usar `--no-verify`. NÃO pular pre-commit hooks.
  </action>
  <how-to-verify>
    1. `git log origin/main --oneline -5` mostra o merge commit que contém os 10 arquivos.
    2. MCP `mcp__plugin_supabase_supabase__list_migrations` com `{ project_id: "oohqeuvglzsslflzkchr" }` retorna array com 10 elementos, cada um com version/name batendo com os 10 arquivos locais.
  </how-to-verify>
  <resume-signal>URL literal do run do GitHub workflow (ou screenshot-text do Supabase Migrations tab) colado pelo usuário.</resume-signal>
  <acceptance_criteria>
    - `git log origin/main` contém commit que modifica os 10 arquivos.
    - MCP `list_migrations` retorna 10 entradas cujos `version` bate com os prefixos: `20221215192558`, `20240319163440`, `20241007151024`, `20250301095452`, `20250302043537`, `20250304104340`, `20250917024249`, `20251024141215`, `20260107093634`, `20260108114816`.
    - URL literal do run capturada e pronta para gravação no phase log.
  </acceptance_criteria>
  <done>10 migrations aplicadas via GitHub integration, evidência (URL do run + MCP list_migrations=10) capturada.</done>
</task>

<task type="auto">
  <id>01-01-T3</id>
  <name>Task 3: [CONDICIONAL — rota cli] Aplicar via `supabase link` + `db push` (D-03)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-CONTEXT.md § decisions (D-03, D-04)
    - apps/web/supabase/config.toml (para confirmar `project_id` esperado)
  </read_first>
  <action>
    Executar APENAS se Task 1 resolveu para `CLI fallback`.

    Pré-condição: `SUPABASE_ACCESS_TOKEN` precisa estar no ambiente. Executor DEVE pedir o token ao usuário via env var antes de rodar o link (não hardcode, não commit). Comando de verificação inicial:
    ```bash
    test -n "$SUPABASE_ACCESS_TOKEN" && echo "TOKEN_PRESENT" || echo "TOKEN_MISSING"
    ```
    Se `TOKEN_MISSING` → parar e pedir ao usuário `export SUPABASE_ACCESS_TOKEN=sbp_...` no shell atual.

    Sequência exata (do diretório raiz do repo):
    ```bash
    # 1. Link do CLI ao projeto de produção (não-interativo via env var)
    pnpm --filter web supabase link --project-ref oohqeuvglzsslflzkchr

    # 2. Ver migrations remotas antes (deve estar vazio)
    pnpm --filter web supabase migration list

    # 3. Push das migrations
    pnpm --filter web supabase db push

    # 4. Confirmar migrations remotas após
    pnpm --filter web supabase migration list
    ```

    Capturar LITERALMENTE o output de (2), (3) e (4) para o phase log. O output de (4) deve mostrar 10 linhas `Remote` correspondendo aos 10 timestamps locais.

    Se (3) falhar: NÃO tentar `--include-all` ou `--dry-run` sem autorização. NÃO editar migrations locais para "corrigir" o diff. Reportar output literal da falha e escalar para o usuário.
  </action>
  <verify>
    <automated>
      # Executa do repo root. Valida que as 10 migrations estão remotas no projeto vinculado.
      # Heurística sobre o output em tabela do CLI; fonte de verdade determinística é o MCP
      # `list_migrations` cross-check no acceptance_criteria (exige 10 entries literais).
      pnpm --filter web supabase migration list 2>&1 | tee /tmp/wonow-phase1-migration-list.txt
      grep -cE "^\s*\|?\s*20(22|24|25|26)[0-9]{10}" /tmp/wonow-phase1-migration-list.txt || true
      # Expected: 10 linhas Remote; fallback determinístico = MCP list_migrations.
    </automated>
  </verify>
  <acceptance_criteria>
    - Output literal de `supabase db push` indica sucesso (exit code 0, sem "ERROR" na saída).
    - `supabase migration list` final mostra 10 migrations em status `Remote` (aplicado) — timestamps: `20221215192558`, `20240319163440`, `20241007151024`, `20250301095452`, `20250302043537`, `20250304104340`, `20250917024249`, `20251024141215`, `20260107093634`, `20260108114816`.
    - MCP `mcp__plugin_supabase_supabase__list_migrations` com `{ project_id: "oohqeuvglzsslflzkchr" }` independentemente retorna as 10 entradas (cross-check).
  </acceptance_criteria>
  <done>10 migrations aplicadas via CLI, output literal capturado, MCP list_migrations confirma 10 entradas.</done>
</task>

<task type="auto">
  <id>01-01-T4</id>
  <name>Task 4: Atualizar `01-PHASE_LOG.md` com `## Apply Outcome` (evidência literal)</name>
  <read_first>
    - .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md (arquivo atual — apenas anexar, não sobrescrever)
    - Output literal da Task 2 OU Task 3 (a que foi executada)
  </read_first>
  <action>
    Anexar ao `01-PHASE_LOG.md`, depois da seção `## Integration Decision`, o seguinte bloco:

    ```markdown
    ## Apply Outcome

    **applied_via:** <github-integration | cli-fallback>
    **applied_at:** <ISO-8601 UTC>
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

    <Se applied_via=github-integration: URL literal do run do workflow + commit SHA do merge em main>
    <Se applied_via=cli-fallback: output literal de `supabase db push` + `supabase migration list` final, preservando line breaks>
    ```

    Preencher com os valores literais capturados em Task 2/3. NÃO comitar o phase log com "TODO" ou "<pendente>" em nenhum campo.

    Após salvar, rodar commit:
    ```bash
    git add .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
    git commit -m "[WON-10] - docs(db): record phase 1 apply outcome"
    ```
  </action>
  <verify>
    <automated>
      grep -E "^\*\*applied_via:\*\* (github-integration|cli-fallback)$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md && \
      grep -E "^\*\*migrations_applied:\*\* 10$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md && \
      grep -c -E "^- 202[0-9]{11}_" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
      # Expected grep -c: 10
    </automated>
  </verify>
  <acceptance_criteria>
    - `## Apply Outcome` seção existe no phase log.
    - Campo `applied_via:` é exatamente `github-integration` ou `cli-fallback` (não "both", não "tbd").
    - Campo `migrations_applied:` é exatamente `10`.
    - Seção `### Migrations versions confirmed remote` contém 10 bullets, cada um começando com `- 20` e um prefixo timestamp.
    - Seção `### Evidence` é não-vazia e não contém literalmente `TODO` nem `<pendente>`.
    - Commit `[WON-10] - docs(db): record phase 1 apply outcome` criado.
  </acceptance_criteria>
  <done>Phase log atualizado com evidência literal, commit criado, fase pronta para verificação (01-02) e triagem (01-03).</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| human → GitHub merge button | Usuário autoriza merge em `main` (rota D-02); autoriza release da pipeline. |
| CLI → Supabase API | `supabase db push` autenticado por `SUPABASE_ACCESS_TOKEN` no ambiente local. |
| local migrations → production DB | 10 arquivos SQL executados como superuser Postgres do projeto `oohqeuvglzsslflzkchr`. |

## STRIDE Threat Register

| Threat ID | Category | Component | Disposition | Mitigation Plan |
|-----------|----------|-----------|-------------|-----------------|
| T-01-01-01 | Tampering | Migration SQL modificada entre validação local e push | mitigate | Rota D-02 tem auditoria git (commit SHA no phase log). Rota D-03 registra output literal de `migration list` que inclui hashes por version. |
| T-01-01-02 | Elevation of privilege | `SUPABASE_ACCESS_TOKEN` exposto / commitado | mitigate | Token usado apenas via env var shell; CLAUDE.md proíbe editar `.env` sem aprovação; commit do phase log inclui apenas output, nunca o token. Task 3 verifica `test -n "$SUPABASE_ACCESS_TOKEN"` sem logar o valor. |
| T-01-01-03 | Denial of service | Push em banco não-vazio sobrescrevendo dados | mitigate | Pré-condição D-06 validada em 01-00-T2 antes desta fase começar. Fase para se `public`/`kit` não estiverem vazios. |
| T-01-01-04 | Information disclosure | Output de `supabase db push` contendo strings sensíveis | mitigate | Makerkit migrations não contêm segredos; o output do CLI exibe apenas timestamps + nomes de migration. Revisar o output antes de colar no phase log. |
| T-01-01-05 | Repudiation | Push não-rastreável (outcome ambíguo) | mitigate | Task 4 exige `applied_via:` literal + evidência (run URL ou CLI output). Acceptance grep-verificável. |
| T-01-01-06 | Supply chain | Migrations Makerkit upstream comprometidas | accept | Migrations já foram validadas localmente e fazem parte da baseline do template Makerkit em uso pelo repo; validação upstream é responsabilidade de milestone de "stack upgrade", fora do escopo v1.0. |
</threat_model>

<verification>
```bash
# 1. Phase log tem Apply Outcome completo
grep -E "^\*\*applied_via:\*\* (github-integration|cli-fallback)$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md
grep -E "^\*\*migrations_applied:\*\* 10$" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md

# 2. 10 versions listadas
grep -c -E "^- 202[0-9]{11}_" .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md  # = 10

# 3. Evidence não-vazia (heurística: pelo menos 50 chars após "### Evidence")
awk '/^### Evidence$/{flag=1; next} flag' .planning/phases/01-supabase-production-schema/01-PHASE_LOG.md | wc -c  # > 50

# 4. Cross-check via MCP (executado no contexto de verify plan 01-02)
# mcp__plugin_supabase_supabase__list_migrations { project_id: "oohqeuvglzsslflzkchr" } → 10 entries
```
</verification>

<success_criteria>
- Conforme SUPA-01: as 10 migrations em `apps/web/supabase/migrations/` estão aplicadas no projeto `oohqeuvglzsslflzkchr`, via GitHub integration OU CLI fallback, com o outcome literal registrado no phase log.
- Tanto MCP `list_migrations` quanto `supabase migration list` (ou equivalente Dashboard) confirmam 10 versions remote.
- Phase log contém seção `## Apply Outcome` auditável e não-ambígua.
</success_criteria>

<output>
Próximos plans a executar em paralelo (wave 3): `01-02-verify-schema-and-seed-PLAN.md` + `01-03-advisors-triage-PLAN.md`.
</output>
