# Phase 1: Supabase Production Schema - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in `01-CONTEXT.md` — this log preserves the alternatives considered.

**Date:** 2026-04-13
**Phase:** 01-supabase-production-schema
**Areas discussed:** Caminho de aplicação, Postura de segurança pré-push, Política de triagem de advisors, Profundidade de verificação

---

## Gray area selection

| Option | Description | Selected |
|--------|-------------|----------|
| Caminho de aplicação | GitHub branch-based vs CLI fallback (SUPA-01 permite os dois) | ✓ |
| Postura de segurança pré-push | Supabase Branch como ensaio vs push direto no main DB | ✓ |
| Política de triagem de advisors | Zero-tolerância vs documentar-e-aceitar conhecidos vs caso-a-caso | ✓ |
| Profundidade de verificação | Só MCP, MCP + RLS/seeds/triggers, ou MCP + smoke RLS end-to-end | ✓ |

**User's choice:** todas as 4 áreas.

---

## Caminho de aplicação

| Option | Description | Selected |
|--------|-------------|----------|
| Verificar GitHub primeiro | Confirmar no Supabase Dashboard se a integração GitHub está ativa; se sim → merge, se não → CLI fallback | ✓ |
| CLI direto (db push) | Pular a verificação e ir direto de `supabase link` + `db push` | |
| GitHub direto (merge) | Confiar no STATE.md e abrir PR no-op para acionar a sync | |

**User's choice:** Verificar GitHub primeiro.
**Notes:** `STATE.md` diz apenas "reported as configured"; Phase 1 transforma em "verified". Se a integração não estiver ativa, cair para CLI — não tentar "forçar" com PR no-op.

---

## Postura de segurança pré-push

| Option | Description | Selected |
|--------|-------------|----------|
| Push direto no main DB | Projeto greenfield (0 tabelas), risco de dados = zero; branch Supabase custa preview DB extra | ✓ |
| Branch como ensaio | Aplicar em preview branch, validar advisors, depois merge para main | |

**User's choice:** Push direto no main DB.
**Notes:** Branches passam a fazer sentido a partir da Phase 4 (auth + webhook, onde há fluxo transacional a regredir).

---

## Política de triagem de advisors (SUPA-05)

| Option | Description | Selected |
|--------|-------------|----------|
| Documentar e aceitar conhecidos | Corrigir lints que não pertencem ao Makerkit upstream; aceitar-com-rationale os conhecidos em bloco `## Advisor Triage` do phase log | ✓ |
| Zero-tolerância | Fechar só com 0 lints; força delta permanente vs baseline Makerkit | |
| Caso-a-caso na execução | Sem política escrita, decidir lint-a-lint ao encontrar | |

**User's choice:** Documentar e aceitar conhecidos.
**Notes:** SUPA-05 aceita explicitamente triagem documentada. Delta vs upstream Makerkit cria dívida de manutenção a cada update do boilerplate.

---

## Profundidade de verificação (SUPA-02)

| Option | Description | Selected |
|--------|-------------|----------|
| MCP + RLS + seeds + triggers | `list_tables` + `get_advisors` + contagem de `pg_policies` + `kit.roles` seed + `information_schema.triggers` | ✓ |
| Só MCP (list_tables + advisors) | Exatamente o mínimo da ROADMAP; verificação runtime fica para Phase 4 | |
| MCP + smoke de RLS end-to-end | Criar accounts fake via SQL e rodar queries com `SET request.jwt.claims` | |

**User's choice:** MCP + RLS + seeds + triggers.
**Notes:** Cobre o risco de migration aplicar mas seed/trigger não rodar. Smoke end-to-end é sobreposição com Phase 4 e foi explicitamente rejeitado para evitar scope creep desta fase.

---

## Fechamento

| Option | Description | Selected |
|--------|-------------|----------|
| Pronto para o CONTEXT | As 4 decisões cobrem SUPA-01, SUPA-02, SUPA-05 | ✓ |
| Discutir mais | Abrir dúvidas residuais (owner, timing, formato de phase log) | |

**User's choice:** Pronto para o CONTEXT.

---

## Claude's Discretion

- Forma exata do bloco "Advisor Triage" no phase log (tabela, YAML, ou lista — desde que tenha lint_id + rationale + origem).
- Ordem e paralelização dos comandos MCP na verificação.
- Formato das queries SQL de verificação (script em `apps/web/supabase/scripts/` vs inline via MCP `execute_sql`).
- Se as queries de verificação viram script reutilizável ou ficam one-shot no phase log.

## Deferred Ideas

- Supabase Branch como ensaio pré-push — reavaliar em Phase 4 (auth + webhook).
- Smoke RLS end-to-end com accounts fake — sobreposto a Phase 4; backlog se aparecer gap.
- Script reutilizável de verificação (`apps/web/supabase/scripts/verify-schema.sql`) — backlog de observability/testing.
- Zero-tolerância absoluta em advisors — reavaliar se um cliente regulado exigir.
