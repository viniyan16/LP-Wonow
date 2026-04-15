import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  throw new Error('phase 5.1 deliberate test error — safe to ignore');
  // eslint-disable-next-line no-unreachable
  return NextResponse.json({ ok: false });
}
