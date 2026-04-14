import type { PostHog as ServerPostHog } from 'posthog-node';

/**
 * Thread-safe singleton for PostHog server instance
 * Prevents bundling client SDK in server builds
 */
export class PostHogServerSingleton {
  private static instance: ServerPostHog | null = null;
  private static initializationPromise: Promise<ServerPostHog> | null = null;
  private static initializationError: Error | null = null;
  private static isShuttingDown = false;

  /**
   * Get or initialize the PostHog server instance
   */
  static async getInstance(config: {
    key: string;
    host: string;
  }): Promise<ServerPostHog> {
    // Return existing instance if available and not shutting down
    if (this.instance && !this.isShuttingDown) {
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
      this.isShuttingDown = false;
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
  }): Promise<ServerPostHog> {
    const { PostHog } = await import('posthog-node');

    return new PostHog(config.key, {
      host: config.host,
      flushAt: 1,
      flushInterval: 0,
    });
  }

  /**
   * Gracefully shutdown the PostHog instance
   */
  static async shutdown(): Promise<void> {
    if (this.instance && !this.isShuttingDown) {
      this.isShuttingDown = true;
      try {
        await this.instance.shutdown();
      } catch (error) {
        console.error('Error shutting down PostHog:', error);
      } finally {
        this.instance = null;
        this.initializationPromise = null;
        this.isShuttingDown = false;
      }
    }
  }

  /**
   * Check if instance is initialized
   */
  static isInitialized(): boolean {
    return this.instance !== null && !this.isShuttingDown;
  }

  /**
   * Reset for testing purposes
   */
  static async reset(): Promise<void> {
    await this.shutdown();
    this.initializationError = null;
  }
}
