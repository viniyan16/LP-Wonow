---
owner: head-eng
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/REQUIREMENTS.md#PLAT-07
---

# Logging & Observability

## Purpose

Structured logging, metrics, and alert routing for Wonow. Makerkit already provides a monitoring provider registry (Sentry/PostHog/SigNoz) — this doc adds the Wonow-specific delta: transport split rationale, structured log schema, LGPD PII masking rules, and audit trail separation.

## When to read

Before adding a log, creating a metric, routing an alert, or implementing anything that touches PII.

## Canonical anchors

- Makerkit: `docs/monitoring/overview.mdoc` (provider registry, instrumentation hook)
- Makerkit: `docs/monitoring/capturing-errors.mdoc` (`getServerMonitoringService`, `useMonitoring`)
- Makerkit: `docs/monitoring/posthog.mdoc`, `docs/monitoring/sentry.mdoc`
- Wonow: PLAT-07 (observability requirement), COMP-AUD-01 (audit log)

## Transport split

| Layer | Transport | Use |
|-------|-----------|-----|
| Product analytics + error tracking + session replay | PostHog | User events, feature flag evaluations, client/server errors surfaced to eng |
| Infrastructure logs + function invocation + cron history | Vercel Observability | Platform-level visibility; no PII |
| Audit trail | Supabase `public.audit_log` table | LGPD-mandated 7-year retention (INSERT-only, COMP-AUD-01) |

Rationale: PostHog gives product + error in one vendor; Vercel Observability is "free" with the deployment; audit trail cannot live in a third party due to LGPD retention control.

## Structured log format

All server-side logs use a single wrapper. Schema:

```typescript
type LogEntry = {
  level: 'debug' | 'info' | 'warn' | 'error' | 'audit';
  context: string;          // e.g. "compliance.scan", "supplier.create"
  trace_id?: string;
  tenant_id?: string;       // account_id when applicable
  event: string;            // short machine-readable identifier
  metadata: Record<string, unknown>;
  timestamp: string;        // ISO 8601
};
```

## Canonical wrapper service

`@kit/analytics` (or a future `@wonow/observability`) exposes `logger.{debug,info,warn,error,audit}`. Never call `console.*` in non-test code.

## LGPD PII rules

These are **hard** rules. Violations are security issues.

| Field | Rule |
|-------|------|
| CNPJ | Mask last 4 digits when logging: `12.345.678/0001-**` |
| Pessoa física name | Never log |
| BigDataCorp raw payload | Never log; record metadata only (`provider=bigdatacorp, request_id=uuid, status=200, duration_ms=123`) |
| Document contents | Never log; metadata only (`{document_id, type, expiry, tenant_id}`) |
| Email | Log domain only (`user@***.com`) |

## Audit trail

Every sensitive mutation writes to `public.audit_log` via INSERT (no UPDATE, no DELETE). 7-year retention enforced by the `lgpd-retention-cleanup` cron when rows are outside scope. See `docs/engineering/rls-security-patterns.md` for the RLS policy.

## Alert routing

- PostHog → email oncall for P1 events (error rate spike, provider outage)
- Vercel → dashboard for infra (no autopage; review on deploy + weekly)

## Anti-patterns

- `console.log` / `console.error` outside tests
- Logging raw provider payloads
- Catch-and-swallow (`catch { /* ignore */ }`)
- `audit_log` row written via UPDATE (INSERT-only)
- Using Sentry for product analytics (split: product → PostHog)

## References

- Makerkit monitoring docs (see Canonical anchors)
- `docs/engineering/rls-security-patterns.md` — audit_log policy
- `docs/engineering/data-provider-patterns.md` — provider error metadata
- `.planning/REQUIREMENTS.md#PLAT-07`, `#COMP-AUD-01`
