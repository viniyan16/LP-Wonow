# End-to-End Testing

## Skills

For E2E test implementation:
- `/playwright-e2e` - Test patterns and Page Objects

## Running Tests

```bash
# Single file (preferred)
pnpm --filter web-e2e exec playwright test <name> --workers=1

# All tests
pnpm test
```

## Page Object Pattern (Required)

```typescript
export class AuthPageObject {
  constructor(private readonly page: Page) {}

  async signIn(params: { email: string; password: string }) {
    await this.page.fill('input[name="email"]', params.email);
    await this.page.fill('input[name="password"]', params.password);
    await this.page.click('button[type="submit"]');
  }
}
```

## Selectors

Always use `data-test` attributes:

```typescript
await this.page.click('[data-test="submit-button"]');
await this.page.getByTestId('submit-button').click();
```

## Reliability with `toPass()`

```typescript
await expect(async () => {
  const response = await this.page.waitForResponse(
    resp => resp.url().includes('auth/v1/user')
  );
  expect(response.status()).toBe(200);
}).toPass();
```

## Test Organization

```
tests/
├── authentication/
├── billing/
├── *.po.ts          # Page Objects
└── utils/
```

---

## Wonow additions

Primary modules: all (E2E verifies integrated flows).

- **Test data** comes from the Supabase local seed at `apps/web/supabase/seed/test-fixtures.sql`. Each test starts from a known deterministic state.
- **Tenant isolation per test**: each test seeds its own `account_id` (or uses a pre-created tenant in the seed). Never share mutable state across tests.
- **`agent-browser`** may run E2E scenarios headless in CI for smoke coverage — see `docs/reference/browser-tooling.md` for when to use agent-browser vs Playwright.
- **Auth shortcut**: Makerkit provides test-only auth helpers; see `docs/development/application-tests.mdoc`.

## Anti-patterns

- Tests that depend on external networks (use MSW or local Supabase, never live APIs)
- Shared state between test files
- Snapshot-only assertions
- `page.waitForTimeout(N)` instead of event-based waits

## Testing strategy

Reference: `docs/engineering/test-architecture.md` (pyramid target: 10% E2E).

## Conflict resolution

Root `AGENTS.md` → this file wins for `apps/e2e/`. Engineering canon: `docs/engineering/test-architecture.md`.
