---
owner: head-eng
status: active
last_reviewed: 2026-04-13
review_cadence: milestone
linked_planning: .planning/REQUIREMENTS.md#COMP-DATA-09
---

# Data Provider Patterns

## Purpose

Canonical interface and error-handling contract for every external data source Wonow integrates (BigDataCorp, CEIS/CNEP, Receita, TST, OFAC, SERPRO, Kronoos later). Zero Makerkit coverage — this is a Wonow-first concern.

## When to read

Before adding or modifying any external data integration, and whenever you handle an error from an upstream call.

## Canonical anchors

- `.planning/REQUIREMENTS.md#COMP-DATA-09` — per-source cache TTLs
- `.planning/REQUIREMENTS.md#COMP-DATA-10` — DataProvider interface mandate
- `.planning/REQUIREMENTS.md#COMP-DATA-11` — `DATA_UNAVAILABLE` vs `PASSED` distinction
- `.planning/REQUIREMENTS.md#COMP-ERR-01` — no silent fallback
- `docs/adr/0005-dataprovider-interface.md`
- `docs/adr/0006-bigdatacorp-no-silent-fallback.md`

## Canonical interface

```typescript
export type ProviderContext = {
  tenant_id: string;
  trace_id: string;
  idempotency_key?: string;
};

export type HealthStatus = {
  ok: boolean;
  last_success_at?: string;
  consecutive_failures: number;
};

export interface DataProvider<TRequest, TResponse> {
  readonly id: string;
  fetch(
    req: TRequest,
    ctx: ProviderContext,
  ): Promise<Result<TResponse, DataProviderError>>;
  healthCheck(): Promise<HealthStatus>;
  errorMap(err: unknown): DataProviderError;
}
```

## Error registry

Every provider has a typed error hierarchy. Examples:

```typescript
export abstract class DataProviderError extends Error {}
export class BigDataCorpTimeoutError extends DataProviderError {}
export class BigDataCorpPaymentRequiredError extends DataProviderError {} // HTTP 402
export class BigDataCorpRateLimitError extends DataProviderError {}
export class ScraperLayoutChangeError extends DataProviderError {}
export class ScraperCaptchaEncounteredError extends DataProviderError {}
export class UpstreamSchemaDriftError extends DataProviderError {}
```

Any unrecognized error → `errorMap` routes to a neutral `DataProviderError` tagged `DATA_UNAVAILABLE`.

## No silent fallback rule

**Critical.** An unclassified error must NEVER fall through to a `PASSED` compliance result. It must route to `DATA_UNAVAILABLE`. Rationale: a silent fallback creates false negatives in compliance decisions → business and legal risk. See COMP-ERR-01 and ADR-0006.

## Zod validation

Every upstream payload is validated with a Zod schema before persistence. Failure → `UpstreamSchemaDriftError`, logged with `trace_id`, raw payload discarded (LGPD: never persist PII blindly).

## Cache-aside pattern

Upstash Redis. Per-source TTL (COMP-DATA-09):

| Source | TTL |
|--------|-----|
| CNPJ (Receita, BigDataCorp) | 24h |
| Lawsuits (TST, Escavador) | 2h |
| CEIS / CNEP | 6h |
| OFAC | 24h |

Cache key: `provider:{id}:{cnpj}:{date}:{version}`.

## Retry policy

Exponential backoff × 3 per request. Circuit breaker after 5 consecutive failures per provider → provider marked unhealthy → all subsequent queries short-circuit to `DATA_UNAVAILABLE` until health restored.

## Idempotency key

`{provider}:{cnpj}:{date}:{version}`. Dedup via Redis `SETNX` with TTL equal to cache TTL.

## Integration test harness

MSW fixtures in `packages/providers/__fixtures__/<provider>/<scenario>.json`. One fixture per canonical scenario (success, 402, 429, timeout, schema drift, captcha). Versioned by upstream schema version.

## Anti-patterns

- Silent fallback to `PASSED` on unknown error
- Catching broad `Error` without routing to `DATA_UNAVAILABLE`
- Persisting upstream payload without Zod validation
- Calls in hot path without cache-aside
- Logging raw provider payload (PII leak — see `docs/engineering/logging-observability.md`)
- Inlining provider client in a module instead of going through `DataProvider<>`

## References

- ADRs: `docs/adr/0005-dataprovider-interface.md`, `docs/adr/0006-bigdatacorp-no-silent-fallback.md`
- `docs/engineering/background-jobs-patterns.md` (batch scan orchestration)
- `docs/engineering/logging-observability.md` (provider metadata logging)
- `.planning/REQUIREMENTS.md` COMP-DATA-01..12, COMP-ERR-01
