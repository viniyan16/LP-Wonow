/**
 * AUTH-08 post-deploy smoke — verifies the Supabase Auth server layer of the
 * invite-only lockdown. Issues a public (anon-key) POST against
 * `$NEXT_PUBLIC_SUPABASE_URL/auth/v1/signup` with a random email and expects
 * a 4xx response (Supabase returns 422 when `disable_signup=true`).
 *
 * If this script sees a 200/201, the lockdown has drifted — `disable_signup`
 * was flipped off (or never applied). That is a security incident worth
 * paging on.
 *
 * Usage:
 *   NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co \
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key> \
 *   pnpm tsx scripts/verify-auth-lockdown.ts
 *
 * Exit codes:
 *   0 — lockdown enforced (status 4xx)
 *   1 — lockdown open (status 2xx) or environment missing
 *   2 — unexpected transport error
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !ANON_KEY) {
  console.error(
    'missing env: NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY',
  );
  process.exit(1);
}

const probeEmail = `auth08-smoke-${Date.now()}@wonow.local`;
const endpoint = `${SUPABASE_URL.replace(/\/$/, '')}/auth/v1/signup`;

try {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: ANON_KEY,
    },
    body: JSON.stringify({
      email: probeEmail,
      password: 'auth08-smoke-password',
    }),
  });

  const body = await response.text();

  if (response.status >= 200 && response.status < 300) {
    console.error(
      `AUTH-08 OPEN — ${endpoint} accepted public signup (status ${response.status}). body: ${body}`,
    );
    process.exit(1);
  }

  console.log(
    `AUTH-08 enforced — public signup rejected with status ${response.status}.`,
  );
  process.exit(0);
} catch (error) {
  console.error(
    `transport error probing ${endpoint}: ${(error as Error).message}`,
  );
  process.exit(2);
}
