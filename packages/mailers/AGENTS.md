# @kit/mailers — Email Service

## Non-Negotiables

1. ALWAYS use `getMailer()` factory from `@kit/mailers` — never instantiate mailer directly
2. ALWAYS use `@kit/email-templates` renderers for HTML — never write inline HTML
3. ALWAYS render template first (`renderXxxEmail()`), then pass `{ html, subject }` to `sendEmail()`
4. NEVER hardcode sender/recipient addresses — use environment config

## Workflow

1. Render: `const { html, subject } = await renderXxxEmail(props)`
2. Get mailer: `const mailer = await getMailer()`
3. Send: `await mailer.sendEmail({ to, from, subject, html })`

## Exemplars

- Contact form: `apps/web/app/[locale]/(marketing)/contact/_lib/server/server-actions.ts`
- Invitation dispatch: `packages/features/team-accounts/src/server/services/account-invitations-dispatcher.service.ts`

---

## Wonow additions

Primary modules: compliance alerts (MOD 1), supplier status changes (MOD 2), onboarding doc expiry (MOD 3), contract expiry alerts (MOD 7-slim).

- **Transport**: Resend. Templates under `@kit/email-templates` (React Email).
- **Per-tenant rate limit** via Upstash Redis — prevents a misfiring rule from flooding a tenant with alerts.
- **Queue-triggered**: most mail is dispatched by a Vercel Queue worker, not inline with a mutation. See `docs/engineering/background-jobs-patterns.md`.
- **MSW** mocks the mail transport in tests — never hit real Resend from test code.

## Anti-patterns

- Inline HTML instead of React Email template
- Inline `fetch` to mail API bypassing `getMailer()`
- Mail sent in the same code path as a mutation when a queue would decouple it
- PII in email body (email preview logs are a PII surface — mask per `docs/engineering/logging-observability.md`)

## Testing

- MSW for mailer wrapper
- Integration tests assert call shape, not the Resend call itself
- See `docs/engineering/test-architecture.md`

## Conflict resolution

Root `AGENTS.md` → this file wins for `packages/mailers/`.
