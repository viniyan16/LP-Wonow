---
number: 0006
title: BigDataCorp no silent fallback to `PASSED`
status: accepted
date: 2026-04-12
deciders: cpto, head-eng
related_planning: .planning/REQUIREMENTS.md#COMP-ERR-01
---

# ADR 0006 — BigDataCorp no silent fallback to `PASSED`

## Context

Compliance decisions (rule evaluations against supplier CNPJs) combine results from multiple external providers. A naive `try { ... } catch { /* ignore */ }` in any provider path would convert "we couldn't determine status" into "the supplier passed," producing **silent false negatives** in regulatory decisions. That is a business-critical and legal risk, not a bug class we can tolerate.

## Decision

Every unclassified error in any provider flow routes to `DATA_UNAVAILABLE`, never to `PASSED`.

Concretely:

- Each provider ships a typed error registry (per ADR 0005)
- The `errorMap` method classifies known cases (timeouts, 402s, rate limits, schema drift, captcha)
- Anything not classified is still an error: a neutral `DataProviderError` tagged `DATA_UNAVAILABLE`
- Rule evaluators distinguish three states — `PASSED`, `FAILED`, `DATA_UNAVAILABLE` — and surface `DATA_UNAVAILABLE` to the user (Risk Report) and the HITL queue when appropriate
- Zod validation on every upstream payload — schema drift cannot silently corrupt a "pass"

## Consequences

- **Positive**
  - Eliminates a whole class of silent false negatives
  - Makes provider outage vs "genuinely clean" distinguishable in every evaluation output
  - Audit trail (`audit_log`) captures the distinction
- **Negative**
  - More "unknown" states surfaced to users — UI must handle this gracefully
  - Small perf cost from typed-error matching in hot path
- **Neutral**
  - Implementation effort concentrated in the DataProvider interface (ADR 0005) — benefit is realized everywhere the interface is used

## Alternatives considered

- **Catch-all with default `PASSED`** — rejected: creates silent false negatives (unacceptable)
- **Fail-closed without `DATA_UNAVAILABLE` distinction** — rejected: cannot distinguish "scraper down" from "genuinely clean"; overloads the `FAILED` state

## References

- `.planning/REQUIREMENTS.md#COMP-ERR-01`, `#COMP-DATA-11`
- `.planning/research/PITFALLS.md` (#1)
- `docs/engineering/data-provider-patterns.md`
- `docs/engineering/anti-patterns.md` — §4 LGPD / Audit
- ADR 0005 (DataProvider interface)
