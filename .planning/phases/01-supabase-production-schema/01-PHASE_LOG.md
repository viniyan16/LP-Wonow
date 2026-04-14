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
