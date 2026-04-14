---
phase: 02-local-env-baseline-vercel-project-preview-pipeline
plan: 04
type: execute
wave: 2
depends_on:
  - 02-00
files_modified:
  - apps/web/components/app-logo.tsx
must_haves:
  truths:
    - "The marketing header on a Production/Preview deploy displays the Wonow logo (`/images/wonow-logo.jpg`) instead of the Makerkit SVG wordmark — the only Phase-2-scoped Makerkit residue that would ship to first external viewers is gone (D-11)."
    - "The `AppLogo` component retains its API (`href`, `label`, `className`, `width`) so every existing call site keeps working without edits."
    - "The Makerkit SVG wordmark `<path d=\"M119.081 138…\">` is fully removed from `apps/web/components/app-logo.tsx` — residual search returns clean."
  artifacts:
    - path: "apps/web/components/app-logo.tsx"
      provides: "Phase-2 header logo using next/image against `/images/wonow-logo.jpg`."
      contains: "wonow-logo.jpg"
  key_links:
    - from: "apps/web/components/app-logo.tsx"
      to: "apps/web/public/images/wonow-logo.jpg"
      via: "next/image `<Image src=\"/images/wonow-logo.jpg\">`"
      pattern: "wonow-logo\\.jpg"
autonomous: true
requirements:
  - DEPLOY-01
---

<objective>
Phase-2 minimal branding fill (D-11): swap the Makerkit SVG wordmark inside `AppLogo` for a `next/image` that points at `/images/wonow-logo.jpg`. Favicon, marketing content, legal pages, dark/light theme polish, and assets under `apps/web/content/` remain explicitly out of scope — they belong to Phase 5 per D-12.

Purpose: the first Production deploy (Plan 02) would otherwise ship with the Makerkit wordmark in the header on `https://<auto-host>.vercel.app`. D-11 constrains Phase 2 to swap only that single component. Everything else keeps the Makerkit baseline until Phase 5 (LEGAL-03/04/05).

Output: modified `apps/web/components/app-logo.tsx` using `next/image`.
</objective>

<execution_context>
Commit scope is `ui` (user-visible component diff). This plan can run in parallel with Plan 01 (wave 2) — it touches a different file and does not block the env baseline loop. If the Plan 02 first deploy already landed before this plan runs, Vercel will auto-redeploy `main` when this commit lands because the GitHub integration (Plan 02 T4) is already connected.
</execution_context>

<context>
@.planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md
@apps/web/components/app-logo.tsx
@apps/web/public/images/wonow-logo.jpg
@apps/web/AGENTS.md
</context>

<interfaces>
<!-- Public component API that MUST be preserved. Every caller currently imports `AppLogo` and/or `LogoImage` with this signature. -->

```ts
// From apps/web/components/app-logo.tsx — public surface (UNCHANGED by this plan)
export function LogoImage({ className, width = 105 }: { className?: string; width?: number }): JSX.Element;
export function AppLogo({ href, label, className }: { href?: string | null; className?: string; label?: string }): JSX.Element;
```
</interfaces>

<tasks>

<task type="auto" tdd="false">
  <id>02-04-T1</id>
  <name>Task 1: Rewrite `apps/web/components/app-logo.tsx` to render `wonow-logo.jpg` via `next/image`</name>
  <read_first>
    - apps/web/components/app-logo.tsx (current file — Makerkit SVG wordmark)
    - apps/web/public/images/wonow-logo.jpg (asset already committed; 1.8K; aspect ratio unknown — use intrinsic dimensions via `width`/`height` props, fallback to 105x28 to match the existing `width=105` default)
    - .planning/phases/02-local-env-baseline-vercel-project-preview-pipeline/02-CONTEXT.md § decisions D-11, D-12
  </read_first>
  <action>
    Replace the full content of `apps/web/components/app-logo.tsx` with (preserving `LogoImage` and `AppLogo` public API):

    ```tsx
    import Image from 'next/image';
    import Link from 'next/link';

    import { cn } from '@kit/ui/utils';

    /**
     * App Logo Image — Phase 2 branding fill (D-11).
     * Swaps the Makerkit SVG wordmark for the Wonow asset at `/images/wonow-logo.jpg`.
     * Favicon and marketing content remain Makerkit baseline until Phase 5.
     */
    export function LogoImage({
      className,
      width = 105,
    }: {
      className?: string;
      width?: number;
    }) {
      // Height ratio chosen to mirror the prior SVG viewBox 733x140 footprint at width=105 (~= 20px tall).
      const height = Math.round((width * 140) / 733);

      return (
        <Image
          src="/images/wonow-logo.jpg"
          alt="Wonow"
          width={width}
          height={height}
          priority
          className={cn('w-20 lg:w-[95px] h-auto', className)}
        />
      );
    }

    export function AppLogo({
      href,
      label,
      className,
    }: {
      href?: string | null;
      className?: string;
      label?: string;
    }) {
      if (href === null) {
        return <LogoImage className={className} />;
      }

      return (
        <Link
          aria-label={label ?? 'Home Page'}
          href={href ?? '/'}
          prefetch={true}
          className="mx-auto md:mx-0"
        >
          <LogoImage className={className} />
        </Link>
      );
    }
    ```

    Residual search (prove the Makerkit SVG wordmark is gone):

    ```bash
    rg -n 'M119\.081 138V73' apps/web/components/app-logo.tsx || echo 'MAKERKIT_WORDMARK_REMOVED'
    rg -n 'viewBox="0 0 733 140"' apps/web/components/app-logo.tsx || echo 'MAKERKIT_VIEWBOX_REMOVED'
    ```

    Both residual checks MUST end with the `*_REMOVED` token.
  </action>
  <verify>
    <automated>
      # 1. File compiles + typechecks
      pnpm --filter web typecheck 2>&amp;1 | tail -n 30

      # 2. Makerkit wordmark fully removed
      ! rg -q 'M119\.081 138V73' apps/web/components/app-logo.tsx &amp;&amp; \
      ! rg -q 'viewBox="0 0 733 140"' apps/web/components/app-logo.tsx &amp;&amp; \

      # 3. New asset reference present
      grep -q 'wonow-logo\.jpg' apps/web/components/app-logo.tsx &amp;&amp; \

      # 4. Public API preserved
      grep -q 'export function AppLogo' apps/web/components/app-logo.tsx &amp;&amp; \
      grep -q 'export function LogoImage' apps/web/components/app-logo.tsx
    </automated>
  </verify>
  <done>Typecheck clean; file references `wonow-logo.jpg` via `next/image`; Makerkit SVG wordmark and viewBox literal are gone; public API (`AppLogo`, `LogoImage` with same props) preserved.</done>
</task>

<task type="auto">
  <id>02-04-T2</id>
  <name>Task 2: Lint + build verification</name>
  <read_first>
    - Result of T1
  </read_first>
  <action>
    ```bash
    pnpm --filter web typecheck
    pnpm --filter web build 2>&amp;1 | tail -n 40 | tee /tmp/wonow-logo-build.log
    ```

    Build must exit 0. The build log should show the new import of `next/image` and no "Unused variable" or "Missing alt" warnings on the logo component.
  </action>
  <verify>
    <automated>
      pnpm --filter web build 2>&amp;1 | tee /tmp/wonow-logo-build.log | tail -n 5 &amp;&amp; \
      [ "${PIPESTATUS[0]}" -eq 0 ]
    </automated>
  </verify>
  <done>`pnpm --filter web build` exits 0 with the logo swap applied.</done>
</task>

<task type="auto">
  <id>02-04-T3</id>
  <name>Task 3: Commit logo swap</name>
  <read_first>
    - Result of T1, T2
    - docs/engineering/commit-conventions.md
  </read_first>
  <action>
    ```bash
    git add apps/web/components/app-logo.tsx
    git commit -m "[WON-10] - feat(ui): swap header logo to wonow-logo.jpg (phase 2 branding fill)"
    ```

    Expected side effect: if the Vercel GitHub integration is already connected (Plan 02 T4), pushing this commit to `main` auto-triggers a Production redeploy. That redeploy is a benign side effect — no further action needed in this plan. Evidence of the auto-redeploy (Vercel build URL) will be captured in Plan 05 (phase log closure).
  </action>
  <verify>
    <automated>
      git log -1 --pretty=%s | grep -q '\[WON-10\] - feat(ui): swap header logo to wonow-logo\.jpg'
    </automated>
  </verify>
  <done>One commit on `main` with the specified message; the logo component is now Wonow-branded.</done>
</task>

</tasks>

<verification>
1. `rg 'M119.081 138V73' apps/web/components/app-logo.tsx` returns no hits.
2. `grep 'wonow-logo.jpg' apps/web/components/app-logo.tsx` returns a match.
3. `pnpm --filter web build` passes.
4. Current Makerkit marketing content under `apps/web/content/` is untouched (D-12) — confirm via `git diff HEAD~1 apps/web/content` is empty.
</verification>

<success_criteria>
Phase-2 visible branding fill (D-11) is complete: the header logo will render as Wonow on the first Production deploy captured by Plan 02. Favicon, marketing content, and legal pages remain unchanged (deferred to Phase 5 per D-12).
</success_criteria>

<rollback>
`git revert HEAD` restores the Makerkit SVG. Asset file `apps/web/public/images/wonow-logo.jpg` remains in place (it was committed in a prior phase; no need to remove on rollback).
</rollback>

<output>
`apps/web/components/app-logo.tsx` (modified).
</output>
