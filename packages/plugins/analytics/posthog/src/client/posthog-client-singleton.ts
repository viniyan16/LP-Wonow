import type { PostHog as ClientPostHog } from 'posthog-js';

/**
 * Thread-safe singleton for PostHog client instance
 * Prevents bundling server SDK in client builds
 */
export class PostHogClientSingleton {
  private static instance: ClientPostHog | null = null;
  private static initializationPromise: Promise<ClientPostHog> | null = null;
  private static initializationError: Error | null = null;

  /**
   * Get or initialize the PostHog client instance
   */
  static async getInstance(config: {
    key: string;
    host: string;
    ingestUrl?: string;
  }): Promise<ClientPostHog> {
    // Return existing instance if available
    if (this.instance) {
      return this.instance;
    }

    // If previous initialization failed, throw the error
    if (this.initializationError) {
      throw this.initializationError;
    }

    // If initialization is in progress, wait for it
    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    // Start new initialization
    this.initializationPromise = this.initialize(config);

    try {
      this.instance = await this.initializationPromise;

      return this.instance;
    } catch (error) {
      this.initializationError =
        error instanceof Error ? error : new Error(String(error));
      this.initializationPromise = null;

      throw this.initializationError;
    }
  }

  private static async initialize(config: {
    key: string;
    host: string;
    ingestUrl?: string;
  }): Promise<ClientPostHog> {
    const { posthog } = await import('posthog-js');

    // Only initialize if not already initialized globally and we're in a browser environment
    if (!posthog.__loaded && typeof window !== 'undefined') {
      posthog.init(config.key, {
        api_host: config.ingestUrl ?? config.host,
        ui_host: config.host,
        persistence: 'localStorage+cookie',
        person_profiles: 'always',
        capture_pageview: false,
        capture_pageleave: true,
      });
    }

    return posthog;
  }

  /**
   * Reset for testing purposes
   */
  static reset(): void {
    this.instance = null;
    this.initializationPromise = null;
    this.initializationError = null;
  }
}
