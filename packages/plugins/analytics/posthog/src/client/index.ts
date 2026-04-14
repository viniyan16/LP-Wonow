import { PostHogAnalyticsService } from '../posthog-analytics-service';
import { ClientPostHogImpl } from './implementation';

/**
 * Create a client-side PostHog analytics service.
 */
export function createPostHogAnalyticsService() {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY!;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST!;
  const url = process.env.NEXT_PUBLIC_POSTHOG_INGEST_URL;

  if (!key) {
    throw new Error(
      'NEXT_PUBLIC_POSTHOG_KEY is not set. Please set the environment variable.',
    );
  }

  if (!host) {
    throw new Error(
      'NEXT_PUBLIC_POSTHOG_HOST is not set. Please set the environment variable.',
    );
  }

  const client = new ClientPostHogImpl(key, host, url);
  return new PostHogAnalyticsService(client, key, host);
}
