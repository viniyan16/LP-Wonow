# @kit/analytics

## Non-Negotiables

1. Client: `import { analytics } from '@kit/analytics'` / Server: `import { analytics } from '@kit/analytics/server'`
2. NEVER track PII (emails, names, IPs) in event properties
3. NEVER manually call `trackPageView` or `identify` — the analytics provider plugin handles these automatically
4. NEVER create custom providers without implementing the full `AnalyticsService` interface

## Exemplar

- `apps/web/components/analytics-provider.tsx` — provider setup with plugin registration

---

## Wonow additions

Primary module: Platform (PLAT-07 — observability and event tracking).

- **Transport**: PostHog (product + errors + session replay + feature flags). Vercel Observability owns infra metrics.
- **Canonical event schema**:
  - `compliance.scan.started`, `compliance.scan.completed`, `compliance.scan.failed`
  - `supplier.created`, `supplier.updated`
  - `document.expired`, `document.uploaded`
  - `contract.expiring_soon`
  - `hitl.review.assigned`, `hitl.review.resolved`, `hitl.review.escalated`
  - `job.started`, `job.completed`, `job.failed`, `job.retried`
- **PII masking before send**: CNPJ last-4 only; no pessoa física names; no raw provider payloads. See `docs/engineering/logging-observability.md` LGPD rules.
- **Feature flags**: PostHog remains source of truth; runtime reads go through the hybrid cache (ADR 0004 + `docs/engineering/architecture-patterns.md#feature-flag-hybrid`).

## Anti-patterns

- Tracking PII in event properties (Non-Negotiable #2 — and an LGPD violation)
- Manual `trackPageView` / `identify` calls (Non-Negotiable #3 — plugin handles these)
- Custom provider that omits parts of `AnalyticsService` (Non-Negotiable #4)
- Event name drift from the canonical schema

## Testing

- Unit tests assert event name + masked-property shape
- See `docs/engineering/test-architecture.md`

## Conflict resolution

Root `AGENTS.md` → this file wins for `packages/analytics/`. Engineering canon: `docs/engineering/logging-observability.md`.
