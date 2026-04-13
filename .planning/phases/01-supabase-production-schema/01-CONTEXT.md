# Phase 1: Supabase Production Schema - Context

**Gathered:** 2026-04-13
**Status:** Ready for planning

<domain>
## Phase Boundary

Aplicar as 10 migrations locais em `apps/web/supabase/migrations/` ao projeto Supabase de produção `oohqeuvglzsslflzkchr` (`sa-east-1`, Postgres 17.6, status `ACTIVE_HEALTHY`), confirmar que o schema (`public` + `kit`) e as policies de RLS subiram como esperado, e zerar os security advisors — ou triar cada lint que permanecer. Cobre SUPA-01, SUPA-02, SUPA-05.

Fora do escopo desta fase:
- `SUPA-03` / `SUPA-04` (webhook secret + DB webhook `subscriptions DELETE`) — Phase 4, dependem do host canônico.
- Env vars, Vercel project, deploy — Phase 2.
- Auth URLs, email templates, Resend SMTP — Phase 4.

</domain>

<decisions>
## Implementation Decisions

### Caminho de aplicação (SUPA-01)
- **D-01:** Verificar primeiro se a integração GitHub branch-based está de fato ativa no Supabase Dashboard do projeto `oohqeuvglzsslflzkchr` (Settings → Integrations → GitHub). O `STATE.md` hoje diz apenas `reported as configured`; o objetivo da fase é transformar isso em `verified`.
- **D-02:** Se a integração GitHub estiver ativa → aplicar as 10 migrations via merge no `main` (PR normal, disparado pelo fluxo `[WON-10]` existente), e registrar no phase log o link do run do GitHub workflow + a saída de `supabase migration list`.
- **D-03:** Se a integração GitHub NÃO estiver ativa (ou falhar) → fallback documentado para `pnpm --filter web supabase link --project-ref oohqeuvglzsslflzkchr` + `supabase db push`. O outcome (qual caminho foi usado, e por quê) deve ficar registrado literalmente no phase log, atendendo à cláusula "with the outcome recorded" de SUPA-01.
- **D-04:** A escolha é binária nesta fase: ou GitHub-first (se ativa), ou CLI fallback. NÃO abrir PR no-op só para "acionar" a sync — se a integração não estiver confirmada como ativa, cair direto no CLI.

### Postura de segurança pré-push
- **D-05:** Push direto no main DB de produção. Não criar Supabase Branch como ensaio. Justificativa: projeto está greenfield (0 tabelas, 0 migrations, 0 dados), branches Supabase custam preview database e dobram o tempo da fase sem reduzir risco real. Branches passam a fazer sentido a partir da Phase 4 (auth + webhook, onde há fluxos transacionais a regredir).
- **D-06:** Antes do push, confirmar literalmente via MCP `list_tables` que `public` e `kit` estão vazios (schemas existem mas sem as tabelas Makerkit). Se a pré-condição falhar (alguma tabela já existe), parar e reabrir a fase — não sobrescrever.

### Política de triagem de advisors (SUPA-05)
- **D-07:** Política "documentar e aceitar lints conhecidos". Após aplicar as migrations, rodar MCP `get_advisors type=security` e classificar cada lint em:
  - **corrigir** — lint que não pertence ao baseline Makerkit upstream (qualquer coisa introduzida ou modificada por nós no diff). Essa migration precisa ser editada e reaplicada antes de fechar a fase.
  - **aceitar-com-triagem** — lint conhecido do baseline Makerkit upstream (ex.: `function_search_path_mutable` em funções do schema `kit`, OTP expiry > 1h default, warnings típicos do Supabase Auth schema). Registrar cada um no phase log em um bloco `## Advisor Triage` com o campo `lint_id`, descrição curta do lint, e link para a origem (arquivo de migration + referência upstream Makerkit ou issue Supabase).
- **D-08:** `SUPA-05` fecha quando: (a) `get_advisors type=security` retorna 0 lints, **ou** (b) todo lint restante está no bloco `Advisor Triage` do phase log com rationale escrito. Qualquer lint sem triagem escrita bloqueia o fechamento da fase.

### Profundidade de verificação (SUPA-02 + defesa em profundidade)
- **D-09:** Ir além do mínimo da ROADMAP (`list_tables` + `get_advisors`) e validar:
  - **Policies RLS:** query contra `pg_policies` contando policies por tabela em `public` e `kit`; comparar com o esperado do baseline Makerkit (número de policies por tabela conforme `apps/web/supabase/migrations/20221215192558_schema.sql`). Divergência bloqueia.
  - **Seed `kit.roles`:** `SELECT * FROM kit.roles ORDER BY hierarchy_level` deve retornar exatamente as roles do seed `20240319163440_roles-seed.sql` (`owner`, `member`). Contagem + nomes batendo = OK.
  - **Triggers:** listar via `information_schema.triggers` e confirmar os triggers criados por `20250917024249_triggers.sql` + os três tokens/MFA das migrations `2025*`. Nome + tabela alvo + timing batendo = OK.
- **D-10:** Não rodar smoke de RLS end-to-end (set request.jwt.claims, criar accounts fake por SQL). Esse nível de verificação replica o que Phase 4 cobre com auth real e estenderia o escopo. Validação sintática via `pg_policies` + advisor limpo cobre Phase 1.

### Claude's Discretion
- Forma exata do bloco "Advisor Triage" no phase log (tabela markdown, YAML, ou lista — desde que tenha `lint_id`, descrição, origem/rationale).
- Ordem exata dos comandos MCP na verificação (qual primeiro, como paralelizar).
- Formato das queries SQL de verificação (pode ser script único em `apps/web/supabase/scripts/` ou comandos inline via MCP `execute_sql`).
- Se as queries de verificação merecem virar um script reutilizável ou ficam no phase log como evidência one-shot.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Scope & requirements
- `.planning/ROADMAP.md` § Phase 1: Supabase Production Schema — goal + success criteria textuais.
- `.planning/REQUIREMENTS.md` § SUPA — definições literais de `SUPA-01`, `SUPA-02`, `SUPA-05`.
- `.planning/PROJECT.md` § Current Milestone — escopo e exclusões do Milestone v1.0 Go-Live Foundation.
- `.planning/PROJECT.md` § Key Decisions (linhas "Supabase region = `sa-east-1`" e "Milestone v1.0 = Go-Live Foundation") — decisões que fixam este phase.
- `.planning/STATE.md` § Confirmed environment inputs — project id `oohqeuvglzsslflzkchr`, estado atual (0 migrations / 0 tabelas), lista das 10 migration files.

### Makerkit canonical guidance
- `docs/going-to-production/checklist.mdoc` — checklist completo de produção Makerkit (fonte canônica deste milestone).
- `docs/going-to-production/supabase.mdoc` — passos específicos de Supabase produção (link project, push migrations, security advisors).

### Source artifacts being deployed
- `apps/web/supabase/migrations/20221215192558_schema.sql` — baseline Makerkit (accounts, subscriptions, invitations, roles, RLS core).
- `apps/web/supabase/migrations/20240319163440_roles-seed.sql` — seed de `kit.roles`.
- `apps/web/supabase/migrations/20241007151024_delete-team-account.sql` — função `kit.delete_team_account`.
- `apps/web/supabase/migrations/20250301095452_one-time-tokens.sql` — one-time tokens.
- `apps/web/supabase/migrations/20250302043537_mfa-rls-super-admin.sql` — MFA + super admin RLS.
- `apps/web/supabase/migrations/20250304104340_set-otp-search-path.sql` — OTP search_path.
- `apps/web/supabase/migrations/20250917024249_triggers.sql` — triggers baseline.
- `apps/web/supabase/migrations/20251024141215_optimize-verify-nonce-performance.sql` — perf do verify_nonce.
- `apps/web/supabase/migrations/20260107093634_secure-invitations-function.sql` — hardening de invitations.
- `apps/web/supabase/migrations/20260108114816_create-team-with-slug.sql` — função create-team-with-slug.

### Subtree instructions
- `apps/web/supabase/AGENTS.md` — convenções de migrations, RLS, seeds (Wonow additions).
- `packages/supabase/AGENTS.md` — clientes Supabase (indireto; útil para entender os consumidores das policies).

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **10 migration files já validadas localmente** em `apps/web/supabase/migrations/` — nenhum schema novo é escrito nesta fase, só aplicação.
- **`seed.sql` local** em `apps/web/supabase/` — **NÃO roda em produção** (seeds locais são dev-only). O único "seed" que chega em produção está dentro de `20240319163440_roles-seed.sql`.
- **MCP Supabase** já conectado à organização / projeto (visto em STATE.md § "Verified Vercel state"); `list_tables`, `get_advisors`, `execute_sql`, `list_migrations` disponíveis.
- **Supabase CLI** em `apps/web/supabase/config.toml` — fallback CLI (`supabase link` + `db push`) usa esse config.

### Established Patterns
- Migrations Makerkit seguem prefixo timestamp YYYYMMDDHHMMSS + nome snake; ordem cronológica garante dependências.
- RLS é política default: toda tabela `public.*` do Makerkit tem RLS habilitado + policies explícitas + `revoke all` default antes de grants seletivos.
- `kit.roles` é seed + fonte de verdade para `role_hierarchy_level` em policies.
- Triggers Makerkit vivem em migration dedicada (`20250917024249_triggers.sql`) e são idempotentes via `DROP TRIGGER IF EXISTS`.

### Integration Points
- Phase 2 (Vercel + env) **não depende** de Phase 1 concluir para iniciar localmente, mas **depende** do schema aplicado antes do primeiro build de produção rodar autenticação. Ordem na ROADMAP está correta.
- Phase 4 (webhook `subscriptions DELETE`) depende das tabelas Makerkit (`subscriptions`) já existirem — aplicadas aqui em `20221215192558_schema.sql`.
- GitHub Actions / integração GitHub Supabase: o evento disparador é merge no `main`. Nenhuma config adicional esperada nesta fase além de confirmar que a integração está listada no dashboard.

</code_context>

<specifics>
## Specific Ideas

- Phase log deve deixar claro, em uma linha, qual caminho foi tomado (GitHub integration vs CLI fallback) e, se CLI, por que a integração não foi usada. "Outcome recorded" do SUPA-01 não é opcional.
- O bloco `Advisor Triage` é o artefato que permite fechar SUPA-05 sem zerar lints — vale tratá-lo como um mini-ADR dentro do phase log, com um campo `rationale` que cita upstream (Makerkit doc ou issue Supabase).
- A verificação de `kit.roles` é barata e fecha uma classe inteira de falhas silenciosas (migration aplicou, seed não rodou). Vale manter sempre, não é "nice-to-have".

</specifics>

<deferred>
## Deferred Ideas

- **Supabase Branch como ensaio pré-push** — faz sentido a partir da Phase 4 (auth + webhook) quando houver fluxo transacional a regredir. Adicionar como consideração ao CONTEXT da Phase 4, não agora.
- **Smoke de RLS end-to-end com accounts fake** — sobreposto ao que Phase 4 cobre com auth real. Se aparecer gap depois de Phase 4, considerar um plan dedicado de "RLS assurance" como backlog.
- **Script reutilizável de verificação (pg_policies + roles + triggers)** — se a Phase 1 mostrar que essas queries são úteis, considerar promover para `apps/web/supabase/scripts/verify-schema.sql` em um milestone posterior (observability / testing).
- **Zero-tolerância em advisors (sem triagem)** — rejeitado nesta fase por exigir delta permanente vs baseline Makerkit upstream. Reavaliar se um cliente regulado (Schulz enterprise scope) exigir zero-lint absoluto.

</deferred>

---

*Phase: 01-supabase-production-schema*
*Context gathered: 2026-04-13*
