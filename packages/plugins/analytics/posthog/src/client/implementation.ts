import type { PostHog as ClientPostHog } from 'posthog-js';

import { PostHogImplementation } from '../posthog-analytics-service';
import { PostHogClientSingleton } from './posthog-client-singleton';

/**
 * PostHog analytics service that sends events to PostHog in the browser.
 */
export class ClientPostHogImpl implements PostHogImplementation {
  private ph: ClientPostHog | undefined;
  private userId?: string;

  constructor(
    private key: string,
    private host: string,
    private ingestUrl?: string,
  ) {}

  async initialize() {
    this.ph = await PostHogClientSingleton.getInstance({
      key: this.key,
      host: this.host,
      ingestUrl: this.ingestUrl,
    });
  }

  async identify(userId: string, traits?: Record<string, string>) {
    const client = this.getClient();

    this.userId = userId;
    client.identify(userId, traits);
  }

  async trackPageView(url: string) {
    const client = this.getClient();

    client.capture('$pageview', { $current_url: url });
  }

  async trackEvent(
    eventName: string,
    eventProperties?: Record<string, string | string[]>,
  ) {
    const client = this.getClient();

    client.capture(eventName, eventProperties);
  }

  log(...args: unknown[]) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[ClientPostHog]', ...args);
    }
  }

  private getClient() {
    if (!this.ph) {
      throw new Error('PostHog client not initialized');
    }

    return this.ph;
  }
}
