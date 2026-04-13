# @kit/next — Next.js Utilities

## Non-Negotiables

1. ALWAYS validate input with Zod schema via `.inputSchema()`
2. ALWAYS use `authActionClient` for authenticated actions, `publicActionClient` for public
3. ALWAYS use `useAction` hook from `next-safe-action/hooks` on the client side
4. ALWAYS use `revalidatePath` after mutations
5. NEVER use server actions for data fetching — mutations only
6. NEVER put business logic in actions — extract to service files
7. NEVER use `router.refresh()` or `router.push()` after server actions
8. NEVER use `adminActionClient` outside admin features — use `authActionClient`

## Skills

- `/server-action-builder` — Complete server action workflow

## Quick Reference

| Function              | Import                  | Purpose                            |
| --------------------- | ----------------------- | ---------------------------------- |
| `authActionClient`    | `@kit/next/safe-action` | Authenticated server actions       |
| `publicActionClient`  | `@kit/next/safe-action` | Public server actions (no auth)    |
| `captchaActionClient` | `@kit/next/safe-action` | Server actions with CAPTCHA + auth |
| `enhanceRouteHandler` | `@kit/next/routes`      | API routes with auth + validation  |

## Exemplars

- Server action: `packages/features/accounts/src/server/personal-accounts-server-actions.ts`
- Route handler: `apps/web/app/[locale]/home/[account]/members/policies/route.ts`
- Client usage: `apps/web/app/[locale]/(marketing)/contact/_components/contact-form.tsx`

---

## Wonow additions

Primary modules: all (every mutation and API route ships here).

- **`authActionClient` is the canonical mutation path** — named pattern in `docs/engineering/architecture-patterns.md#authactionclient-mutation`. Zod validation, auth chain, typed errors.
- **Route handlers `/api/compliance/batch`** are the entry points for Vercel Queue workers. Follow HITL state machine contract (`docs/engineering/background-jobs-patterns.md`).
- **Zod validators** live under `packages/next/schemas/<module>/`. Shared across server actions and route handlers.
- **Provider errors route to `DATA_UNAVAILABLE`** never swallowed. See ADR 0006 and `docs/engineering/data-provider-patterns.md`.

## Anti-patterns

- Mutation via raw Route Handler instead of `authActionClient`
- `try { ... } catch { /* ignore */ }` around a `DataProvider<>` call
- Business logic inlined in the action (extract to a service in `packages/features/*` or a module-specific server service)
- `router.refresh()` after a server action (use `revalidatePath` per Non-Negotiables)

## Testing

- Integration tests exercise the action against MSW-mocked providers and Supabase local
- See `docs/engineering/test-architecture.md`

## Conflict resolution

Root `AGENTS.md` → this file wins for `packages/next/`.
