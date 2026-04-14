import type { PostHog as ServerPostHog } from 'posthog-node';

import { PostHogImplementation } from '../posthog-analytics-service';
import { PostHogServerSingleton } from './posthog-server-singleton';

/**
 * PostHog analytics service that sends events to PostHog on the server.
 */
export class ServerPostHogImpl implements PostHogImplementation {
  private ph: ServerPostHog | undefined;
  private userId?: string;

  constructor(
    private key: string,
    private host: string,
  ) {}

  async initialize() {
    this.ph = await PostHogServerSingleton.getInstance({
      key: this.key,
      host: this.host,
    });
  }

  async identify(userId: string, traits?: Record<string, string>) {
    this.userId = userId;

    this.getClient().capture({
      event: '$identify',
      distinctId: userId,
      properties: traits,
    });
  }

  async trackPageView(url: string) {
    this.getClient().capture({
      event: '$pageview',
      distinctId: this.userId!,
      properties: { $current_url: url },
    });
  }

  async trackEvent(
    eventName: string,
    eventProperties?: Record<string, string | string[]>,
  ) {
    const client = this.getClient();

    if (!this.userId) {
      throw new Error(
        `Please identify the user using the identify method before tracking events`,
      );
    }

    client.capture({
      event: eventName,
      distinctId: this.userId,
      properties: eventProperties,
    });
  }

  log(...args: unknown[]) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[ServerPostHog]', ...args);
    }
  }

  private getClient() {
    if (!this.ph) {
      throw new Error('PostHog client not initialized');
    }

    return this.ph;
  }
}
