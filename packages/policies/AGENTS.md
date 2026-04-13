# @kit/policies — Registry-Based Policy System

## Non-Negotiables

1. ALWAYS use `definePolicy` with a unique `id` and register in a registry via `createPolicyRegistry()`
2. NEVER write inline policies in feature code — define in a registry file
3. ALWAYS use `allow()`/`deny()` returns with error codes and remediation messages
4. ALWAYS assign stages (`preliminary`, `submission`) for stage-aware evaluation
5. ALWAYS use `createPoliciesFromRegistry()` to load policies by ID — supports config tuples like `['max-invitations', { maxInvitations: 5 }]`
6. ALWAYS use `createPolicyEvaluator()` and call `evaluatePolicies()` or `evaluateGroups()`
7. NEVER evaluate policies without specifying an operator (`ALL` = AND, `ANY` = OR)

## Key Imports

- `definePolicy`, `allow`, `deny`, `createPolicyRegistry`, `createPoliciesFromRegistry`, `createPolicyEvaluator` — all from `@kit/policies`

## Exemplar

- `packages/features/team-accounts/src/server/policies/policies.ts` — real-world registry with stage-aware, configurable policies

---

## Wonow additions

Primary module: Platform (PLAT-02 — admin/reviewer/viewer roles).

- **Defense-in-depth**: policies define permission names that both (a) power `public.has_permission` at the RLS layer and (b) gate app-layer checks. RLS remains the primary enforcement; app-layer policy is a belt-and-suspenders check (see `docs/engineering/rls-security-patterns.md`).
- **Policy keys** used by Wonow roles: `compliance:scan:run`, `compliance:review:decide`, `supplier:write`, `supplier:import`, `contract:upload`, `admin:*`. The canonical list lives in the compliance / supplier module schemas (future work).

## Anti-patterns

- Inline policies in feature code (Non-Negotiable #2)
- Evaluating without an operator (Non-Negotiable #7)
- App-layer policy check without a matching RLS policy for the same permission

## Testing

- Unit tests per policy function
- Integration tests via `evaluatePolicies` on realistic subject/context combinations
- See `docs/engineering/test-architecture.md`

## Conflict resolution

Root `AGENTS.md` → this file wins for `packages/policies/`.
