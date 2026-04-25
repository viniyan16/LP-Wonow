---
owner: cpto
status: active
last_reviewed: 2026-04-13
review_cadence: on-change
linked_planning: .planning/PROJECT.md#key-decisions
---

# UI Patterns

## Purpose

UI conventions for Wonow on top of Makerkit's shadcn + Base UI baseline. Makerkit documents component structure, forms, and translations — this file only adds Wonow delta: `Trans` enforcement, vercel-react-best-practices cross-references, and anti-patterns specific to our modules.

## When to read

Before adding a new page, form, list, or any user-facing string.

## Canonical anchors

- Makerkit: `docs/components/shadcn.mdoc` — component integration
- Makerkit: `docs/components/multi-step-forms.mdoc` — form patterns
- Makerkit: `docs/components/*` — breadcrumbs, cards, data tables, empty states
- Makerkit: `docs/translations/using-translations.mdoc` — `Trans`, `useTranslations`, `getTranslations`
- Makerkit: `docs/installation/conventions.mdoc` — path aliases, `_server`, `server-only`
- Wonow: `packages/ui/AGENTS.md`, `.agents/skills/vercel-react-best-practices/`

## Stack

shadcn/ui + Base UI (via Makerkit) + Tailwind v4 + Next.js 16 App Router + React 19.

## `Trans` mandatory

Every user-facing string goes through `Trans` from `@kit/ui/trans` (or `useTranslations` / `getTranslations` for programmatic use). PT-BR is the default locale; namespace JSON files live under `apps/web/i18n/messages/pt-BR/` (EN fallback in `apps/web/i18n/messages/en/`) and are loaded by `apps/web/i18n/request.ts` via `next-intl`. A string hard-coded in JSX is an anti-pattern.

## Forms

`react-hook-form` + Zod resolver + `FormProvider`. Makerkit baseline in `packages/ui/src/shadcn/form.tsx`. Multi-step flows follow `docs/components/multi-step-forms.mdoc`.

## Server Component by default

Use `"use client"` only when the component needs: state, effects, browser APIs, or event handlers. Reads flow through Server Components via `getSupabaseServerClient` (see `docs/engineering/architecture-patterns.md#server-component-read`).

## Prefetch strategy

Default Next.js prefetch + preload on hover for critical routes. See vercel-react-best-practices rule `bundle-preload`.

## Loading states

- Route-level: `loading.tsx` file boundary
- Component-level: `<Suspense fallback={...}>`

## Error boundaries

- Route-level: `error.tsx` file boundary

## Anti-patterns (cross-reference vercel-react-best-practices)

- `bundle-barrel-imports` — importing `@radix-ui/react-icons` whole instead of named path
- `rerender-no-inline-components` — declaring components inside render functions
- `server-serialization` — passing non-serializable props (functions, class instances) from Server to Client components
- `client-swr-dedup` — duplicate SWR/React Query fetches of the same key
- `async-client-components` — async functions in `"use client"` components
- `image-optimization` — raw `<img>` instead of `next/image`
- `NEXT_PUBLIC_` prefix on any secret (Makerkit anti-pattern)
- User-facing string without `Trans`

## References

- vercel-react-best-practices skill (full rule list)
- Makerkit component + translation docs (Canonical anchors)
- `docs/engineering/architecture-patterns.md` — Server Component Read, authActionClient Mutation
- `docs/engineering/anti-patterns.md`
