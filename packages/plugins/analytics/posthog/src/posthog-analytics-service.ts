/**
 * Generic PostHog analytics service interface.
 */
export interface PostHogImplementation {
  initialize(): Promise<void>;
  identify(userId: string, traits?: Record<string, string>): Promise<void>;
  trackPageView(url: string): Promise<void>;
  trackEvent(
    eventName: string,
    eventProperties?: Record<string, string | string[]>,
  ): Promise<void>;
  log(...args: unknown[]): void;
}

/**
 * PostHog analytics service that sends events to PostHog.
 */
export class PostHogAnalyticsService {
  constructor(
    private client: PostHogImplementation,
    private posthogKey: string,
    private posthogHost: string,
  ) {}

  async initialize() {
    this.log('Initializing PostHog analytics service');

    if (!this.posthogKey || !this.posthogHost) {
      this.log('PostHog key or host not provided, skipping initialization');
      return;
    }

    return this.client.initialize();
  }

  async identify(userId: string, traits?: Record<string, string>) {
    this.log(`Identifying user ${userId} with traits:`, traits);

    return this.client.identify(userId, traits);
  }

  async trackPageView(url: string) {
    this.log(`Tracking page view for URL: ${url}`);

    return this.client.trackPageView(url);
  }

  async trackEvent(
    eventName: string,
    eventProperties?: Record<string, string | string[]>,
  ) {
    this.log(`Tracking event ${eventName} with properties:`, eventProperties);

    return this.client.trackEvent(eventName, eventProperties);
  }

  private log(...args: unknown[]) {
    this.client.log(...args);
  }
}
