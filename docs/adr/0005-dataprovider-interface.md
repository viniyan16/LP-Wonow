---
number: 0005
title: DataProvider interface for external data
status: accepted
date: 2026-04-12
deciders: cpto, head-eng
related_planning: .planning/REQUIREMENTS.md#COMP-DATA-10
---

# ADR 0005 — DataProvider interface for external data

## Context

Wonow integrates multiple external providers — BigDataCorp (primary CNPJ + cross-reference), CEIS/CNEP (sanctions), Receita Federal, TST (labor lawsuits), OFAC (international sanctions), SERPRO (auth docs), Kronoos (later). Each has its own auth, rate limits, error shapes, and schema drift patterns.

Ad-hoc client wrappers per module would create three problems: no swap path (vendor lock), no shared cache/circuit breaker, and no uniform place to enforce the "no silent fallback" rule (ADR 0006, COMP-ERR-01).

## Decision

Every external data source implements a canonical interface:

```typescript
interface DataProvider<TRequest, TResponse> {
  readonly id: string;
  fetch(req: TRequest, ctx: ProviderContext): Promise<Result<TResponse, DataProviderError>>;
  healthCheck(): Promise<HealthStatus>;
  errorMap(err: unknown): DataProviderError;
}
```

Each provider also ships a typed error registry (`BigDataCorpTimeoutError`, `ScraperCaptchaEncounteredError`, `UpstreamSchemaDriftError`, etc.). Every upstream payload is Zod-validated before persistence.

## Consequences

- **Positive**
  - Swappable providers (e.g., add Kronoos without changing call sites)
  - Shared cache-aside, circuit breaker, retry policy live behind the interface
  - Enforcement point for "no silent fallback" (ADR 0006)
  - Uniform integration test harness via MSW fixtures
- **Negative**
  - Upfront cost to factor first provider through the interface
  - Adds one indirection level for each call site
- **Neutral**
  - Interface shape follows Result-type conventions already used in the codebase

## Alternatives considered

- **Direct client imports per module** — rejected: no swap path, no shared test harness, silent-fallback risk
- **Thin wrapper without typed errors** — rejected: loses the error-registry discipline that prevents ADR 0006's failure mode

## References

- `.planning/REQUIREMENTS.md#COMP-DATA-10`
- `docs/engineering/data-provider-patterns.md`
- `docs/engineering/architecture-patterns.md#dataprovider-interface`
- ADR 0006 (no silent fallback)
