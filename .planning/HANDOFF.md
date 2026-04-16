# Wonow v1.0 — Handoff Prompt (v2, 2026-04-14 23:30 BRT)

## Como usar

Abra uma nova sessão do Claude Code neste repo e cole o **bloco de prompt** abaixo. O agente retoma de onde parou sem você precisar re-explicar contexto.

Esse handoff substitui a versão anterior. A v1 (por-fase manual-execution) está preservada no git em `7e464aac`.

---

## Estado atual (2026-04-14 23:30 BRT)

### Commits em origin/main (3 principais + 2 follow-ups)

| Hash | Tipo | Descrição |
|------|------|-----------|
| `7e464aac` | docs(infra) | Phase 4 + 5.1 manual execution artifacts (skeletons + REQUIREMENTS catch-up) |
| `ea19ae13` | feat(platform) | Install makerkit posthog plugin + wire monitoring + patch change-email template |
| `b5dbda3b` | chore(infra) | Subscriptions DELETE webhook migration + phase 5.1 `_test-error` route |
| `e7bf3a06` | feat(ui) | shadcn CLI documentation + MCP server setup (follow-up) |
| `6c88d6b8` | fix(platform) | pt-BR translation namespaces (#2, follow-up) |

**Todos typechecaram (`pnpm turbo typecheck --affected` green). Todos pushados para `origin/main` em 2026-04-14. Hook de segurança v1 que bloqueava `git push` não é mais aplicável.**

### Vercel env vars (Production + Preview + Development)

Via `vercel env ls <env>` — tudo verificado:

| Variável | Envs | Observação |
|----------|------|------------|
| `SUPABASE_DB_WEBHOOK_SECRET` | P+P | sensitive — gerado via `openssl rand -base64 32`; primeiros 6 + últimos 4 chars: `erb1Fa…aM0=` |
| `NEXT_PUBLIC_MONITORING_PROVIDER=posthog` | P+P+Dev | consumido por `packages/monitoring/api/src/get-monitoring-provider.ts` |
| `NEXT_PUBLIC_POSTHOG_KEY=phc_rFXvUpuA4YBfPqDPYsgMgdkQypGFFJ8iJ8eD8y97e7cA` | P+P+Dev | novo canon (Makerkit plugin lê esse nome) |
| `NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com` | P+P+Dev | US Cloud ingest endpoint (patchado via API) |
| `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` | P+P+Dev | **legado do PostHog Marketplace integration** — não lido pelo plugin; pode ser removido no futuro |

### Supabase Auth config (projeto `oohqeuvglzsslflzkchr`)

Via `PATCH /v1/projects/{ref}/config/auth`:

- `site_url = https://wonow.company`
- `uri_allow_list`: 4 entradas:
  - `https://wonow.company/auth/callback`
  - `https://wonow.company/auth/callback/**`
  - `https://*-spheres-projects-6c59afd1.vercel.app/auth/callback`
  - `https://*-spheres-projects-6c59afd1.vercel.app/auth/callback/**`
- `external_email_enabled = true`, `mailer_autoconfirm = false`, `mailer_secure_email_change_enabled = true`, `security_update_password_require_reauthentication = true`
- OAuth providers: todos desabilitados
- `external_phone_enabled = false`

**SMTP (Resend via Supabase):**
- `smtp_host = smtp.resend.com`, `smtp_port = 465`, `smtp_user = resend`
- `smtp_pass` = `RESEND_API_KEY` do Vercel (sincronizado via API)
- `smtp_admin_email = noreply@wonow.company`
- `smtp_sender_name = Wonow`
- `smtp_max_frequency = 60`

**Templates PT-BR instalados (6):**
- confirmation: "Confirme seu cadastro na Wonow" → `apps/web/supabase/templates/confirm-email.html`
- magic_link: "Seu link de acesso para a Wonow" → `magic-link.html`
- recovery: "Redefinição de senha — Wonow" → `reset-password.html`
- invite: "Você foi convidado para um workspace na Wonow" → `invite-user.html`
- email_change: "Confirme a alteração do seu email — Wonow" → `change-email-address.html` **(patchado — Opção A)**
- reauthentication: "Seu código de verificação Wonow" → `otp.html`

### Supabase DB (projeto `oohqeuvglzsslflzkchr`)

Via `POST /v1/projects/{ref}/database/query`:

- `pg_net` extension habilitada (schema `extensions`)
- Vault secret `wonow_db_webhook_signature` criado (plaintext nunca deixa o Supabase)
- Função `public.subscriptions_delete_to_app_webhook()` criada (SECURITY DEFINER, lê sig do Vault, envia `net.http_post` com header `X-Supabase-Event-Signature`, timeout 5000ms)
- Trigger `subscriptions_delete_to_app AFTER DELETE ON public.subscriptions FOR EACH ROW` criado e verificado

### Tokens disponíveis (o usuário fornece em cada sessão — NÃO commitar)

- Supabase PAT (pra Management API): `sbp_...`
- Vercel token (pra REST API): `vcp_...`
- PostHog Project API key: `phc_rFXvUpuA4YBfPqDPYsgMgdkQypGFFJ8iJ8eD8y97e7cA` (já em env vars)

---

## O que FALTA (pendências do agente)

### Bloqueado em ação do usuário

1. **Cross-browser PKCE test (Phase 4 § 8, Success Criterion 3)** — exige humano com 2 navegadores + inbox. Runbook detalhado em `.planning/phases/04-.../04-RUNBOOK.md § 8`.
2. **Vercel build-failure alert (Phase 5.1 § 5)** — Dashboard `https://vercel.com/spheres-projects-6c59afd1/wonow/settings/notifications`. Toggle "Deploy Failed" → e-mail. Pode tentar via Vercel REST API se quiser.
3. **PostHog Insight + alert pra webhook 401/500 (Phase 5.1 § 7)** — Dashboard PostHog. Insight filtrado em `$exception` com `url icontains /api/db/webhook`, threshold > 0 em 30min.

### O agente pode automatizar agora (commits já em origin)

1. Testar webhook 2xx: fazer um DELETE controlado via SQL (`DELETE FROM public.subscriptions WHERE id = 'test-fake-id';`) e verificar log Vercel 200 em `/api/db/webhook`.
2. Testar webhook 401: `curl -X POST https://wonow.company/api/db/webhook -H 'X-Supabase-Event-Signature: WRONG' -d '{...}'` → 401 esperado.
3. Hit `curl -i https://wonow.company/api/_test-error` → 500 + verificar PostHog Activity → Errors em até 5min.
4. Trigger build failure (Phase 5.1 § 6): branch throwaway com syntax error → push → Vercel build falha → email alert chega.
5. Após testes: remover rota `_test-error` em commit novo.
6. Preencher `04-VERIFICATION.md` e `5.1-VERIFICATION.md` com evidências capturadas.
7. Gerar `04-PHASE_LOG.md` e `5.1-PHASE_LOG.md` seguindo padrão de `02-PHASE_LOG.md` / `03-PHASE_LOG.md`.
8. Atualizar `.planning/STATE.md`:
   - frontmatter: `completed_phases 3 → 5` (Phase 5 principal segue Deferred), `percent 60 → 100` (active phases)
   - Last activity + Current Position: milestone v1.0 active phases complete
   - Milestone Progress table: Phase 4 + 5.1 marcadas Complete com data
9. Atualizar `.planning/ROADMAP.md` Progress table (Phase 4 + 5.1 rows).
10. Atualizar `.planning/REQUIREMENTS.md` — marcar AUTH-01/02/03/04/05/06/07, ENV-04, SUPA-03/04, DEPLOY-04/05, OBS-01..05 como Done.
11. Landar 2 commits de fechamento:
    - `[WON-10] - docs(infra): close phase 4 (auth + smtp + webhook)` (body menciona divergências)
    - `[WON-10] - docs(infra): close phase 5.1 (observability + alerts)` (body menciona DIVERGENCIA event name)

---

## DIVERGENCIAs já aceitas (documentar sem abrir discussão)

- **Phase 3 — redirect 307 vs 301/308** (Vercel default); funcionalmente equivalente.
- **Phase 3 — DMARC at apex omitido** (Resend não exigiu; deferido pra hardening milestone).
- **Phase 4 — Opção A aplicada no `change-email-address.html`** (patch `ConfirmationURL` → `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email_change&next=/home`). Zero residual `ConfirmationURL` PKCE no repo.
- **Phase 4 — webhook instalado via Management API SQL + migration file** (padrão matches o que o Supabase Dashboard faz internamente, mas com secret em Vault em vez de plaintext no `pg_proc`). Migration idempotente em `apps/web/supabase/migrations/20260414210000_subscriptions-delete-webhook.sql`.
- **Phase 5.1 — event name** (`user.signedUp` vs ROADMAP literal `auth.signed_in`); framework Makerkit emite os primeiros. Pré-aceito em `5.1-CONTEXT.md`.
- **Vercel `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` legado** — Marketplace integration criou esse nome; plugin Makerkit lê `NEXT_PUBLIC_POSTHOG_KEY` (nome canônico Makerkit). Duplicado por redundância; cleanup deferido.

---

## Prompt block — cole em sessão nova

```
Estou retomando a execução de Phase 4 + Phase 5.1 do milestone v1.0 da Wonow.
Leia .planning/HANDOFF.md primeiro — ele descreve exatamente o que já foi
executado, o que está bloqueado, o que falta automatizar, e as DIVERGENCIAs
aceitas. Não refaça nada que já consta como feito lá.

Contexto-chave:
- 3 commits principais (7e464aac, ea19ae13, b5dbda3b) + 2 follow-ups (e7bf3a06, 6c88d6b8)
  já estão em origin/main. Sem bloqueio de push; foco direto em VERIFICATION pendente.
- Vercel env vars prontas (P+P+Dev), Supabase Auth config via Management API
  aplicada, 6 templates PT-BR instalados, SMTP Resend wired, DB webhook +
  trigger + Vault secret ativos no projeto oohqeuvglzsslflzkchr.
- Plugin @kit/posthog instalado e monitoring registries registram 'posthog'.

Tokens que você vai precisar (peça ao usuário, NÃO persista em arquivo):
- Supabase Management API PAT (formato sbp_...)
- Vercel token (formato vcp_...)
- PostHog já está em env vars; se precisar fazer chamadas via PostHog Personal
  API Key pra criar Insight/Alert, peça ao usuário.

Sequência recomendada:
1. Confirme último deploy `Ready` aliado a `wonow.company` (via `vercel ls` ou dashboard).
2. Curl o `/api/db/webhook` com signature correta (pegar via vercel env pull)
   e confirmar 200. Depois curl com signature errada → 401.
3. Curl `/api/_test-error` → 500; verificar PostHog Activity → Errors em até 5min.
4. Configure build-failure alert (Vercel Dashboard ou REST API) + trigger
   deliberate failure + observar email.
5. Configure PostHog Insight + alert pra webhook 401 + trigger + observar.
6. Cross-browser PKCE test (Phase 4 §8) é humano — peça ao usuário rodar e
   colar o outcome (email from/subject/URL-com-token_hash/landed signed-in).
7. Preencha 04-VERIFICATION.md + 5.1-VERIFICATION.md com evidência.
8. Gere 04-PHASE_LOG.md + 5.1-PHASE_LOG.md seguindo padrão de 02/03-PHASE_LOG.
9. Atualize STATE.md + ROADMAP.md + REQUIREMENTS.md.
10. Commits de fechamento atômicos (um por fase). Linear WON-10.

Commit format obrigatório: [WON-10] - type(scope): description
(scopes válidos: compliance, supplier, onboarding, contract, platform,
providers, ui, db, infra, auth, i18n, deps)

Se alguma operação de Dashboard não tiver API path viável, me pergunte
se executo na mão. Fale PT-BR sempre.

Não reabra decisões já travadas (ver DIVERGENCIAs em HANDOFF.md).
Não toque Phase 5 (LEGAL+branding, DEFERRED por Decision C2).
```

---

*Handoff gerado: 2026-04-14 21:30 BRT; atualizado 2026-04-14 23:30 BRT (commits confirmados em origin; sync STATE/ROADMAP concluído) pelo Claude Opus 4.6 (1M context).*
