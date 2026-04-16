import { expect, test } from '@playwright/test';

/**
 * Regression tests for the Supabase DB webhook signature verification at
 * /api/db/webhook. This endpoint receives `public.subscriptions DELETE`
 * events from the production database and MUST reject any request that
 * does not carry a matching `X-Supabase-Event-Signature` header.
 *
 * The valid-signature path (200) requires the caller to know
 * `SUPABASE_DB_WEBHOOK_SECRET`. That secret is deliberately not loaded
 * into local e2e runs — the signed path is exercised manually via the
 * phase runbook (§ 7) plus the Supabase Vault + trigger integration.
 * These tests cover the two regression surfaces that do not need the
 * secret: missing header and wrong header.
 */
test.describe('/api/db/webhook signature verification', () => {
  test('rejects requests with no X-Supabase-Event-Signature header (400)', async ({
    request,
    baseURL,
  }) => {
    const response = await request.post(`${baseURL}/api/db/webhook`, {
      headers: {
        'content-type': 'application/json',
      },
      data: {
        type: 'DELETE',
        table: 'subscriptions',
        schema: 'public',
        record: null,
        old_record: { id: 'regression-test-missing-sig' },
      },
    });

    expect(response.status()).toBe(400);
  });

  test('rejects requests with a wrong X-Supabase-Event-Signature header (500)', async ({
    request,
    baseURL,
  }) => {
    const response = await request.post(`${baseURL}/api/db/webhook`, {
      headers: {
        'content-type': 'application/json',
        'X-Supabase-Event-Signature': 'definitely-not-the-real-secret',
      },
      data: {
        type: 'DELETE',
        table: 'subscriptions',
        schema: 'public',
        record: null,
        old_record: { id: 'regression-test-wrong-sig' },
      },
    });

    expect(response.status()).toBe(500);
  });
});
