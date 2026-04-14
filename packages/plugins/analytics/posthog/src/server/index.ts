import { PostHogAnalyticsService } from '../posthog-analytics-service';
import { ServerPostHogImpl } from './implementation';

/**
 * Create a server-side PostHog analytics service.
 */
export function createPostHogAnalyticsService() {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY!;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST!;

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

  const client = new ServerPostHogImpl(key, host);
  return new PostHogAnalyticsService(client, key, host);
}
