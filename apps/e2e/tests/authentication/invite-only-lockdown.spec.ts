import { expect, test } from '@playwright/test';

/**
 * Regression tests for AUTH-08 — invite-only signup lockdown (UI layer).
 *
 * The server layer (`disable_signup=true` set via the Supabase Management API)
 * is exercised by a separate post-deploy smoke in
 * `scripts/verify-auth-lockdown.ts`. These browser tests assert only the UI
 * contract: the sign-up page refuses to render without an `invite_token` in
 * the query string, and the sign-in page no longer advertises a path to
 * create a new account.
 */
test.describe('AUTH-08 invite-only lockdown (UI)', () => {
  test('redirects /auth/sign-up to /auth/sign-in when no invite_token is present', async ({
    page,
  }) => {
    await page.goto('/auth/sign-up');

    await page.waitForURL('**/auth/sign-in', { timeout: 5_000 });

    expect(page.url()).toContain('/auth/sign-in');
    expect(page.url()).not.toContain('/auth/sign-up');
  });

  test('renders the sign-up form when invite_token is present', async ({
    page,
  }) => {
    await page.goto('/auth/sign-up?invite_token=regression-test-token');

    await expect(page).toHaveURL(/\/auth\/sign-up\?invite_token=/);
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
  });

  test('sign-in page does not expose a "create account" CTA', async ({
    page,
  }) => {
    await page.goto('/auth/sign-in');

    // The CTA previously rendered as a <Link href="/auth/sign-up">. After
    // AUTH-08 that element is deleted from the tree entirely — no hidden
    // element, no dimmed state. Assert its absence.
    const signUpLink = page.locator('a[href*="/auth/sign-up"]');

    await expect(signUpLink).toHaveCount(0);
  });
});
