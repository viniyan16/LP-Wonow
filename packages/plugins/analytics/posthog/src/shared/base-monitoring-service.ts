import { MonitoringService } from '@kit/monitoring-core';

/**
 * Base class for PostHog monitoring services with shared functionality
 */
export abstract class BasePostHogMonitoringService implements MonitoringService {
  protected readonly readyPromise: Promise<unknown>;
  protected readyResolver?: (value?: unknown) => void;
  protected userId: string | null = null;
  protected isReady = false;

  protected constructor() {
    this.readyPromise = new Promise((resolve) => {
      this.readyResolver = resolve;
    });

    // Initialize asynchronously without blocking constructor
    void this.initialize();
  }

  async ready() {
    return this.readyPromise;
  }

  captureException(
    error: Error & { digest?: string },
    extra?: unknown,
    config?: unknown,
  ) {
    // Return promise but don't await (fire-and-forget as per interface)
    return this.captureExceptionAsync(error, extra, config).catch(
      (captureError) => {
        console.error(
          'Failed to capture exception with PostHog:',
          captureError,
        );
        return null;
      },
    );
  }

  captureEvent<Extra extends object>(event: string, extra?: Extra) {
    // Return promise but don't await (fire-and-forget as per interface)
    return this.captureEventAsync(event, extra).catch((captureError) => {
      console.error('Failed to capture event with PostHog:', captureError);
      return null;
    });
  }

  identifyUser<Info extends { id: string }>(info: Info) {
    this.userId = info.id;

    // Return promise but don't await (fire-and-forget as per interface)
    return this.identifyUserAsync(info).catch((identifyError) => {
      console.error('Failed to identify user with PostHog:', identifyError);
      return null;
    });
  }

  protected abstract captureExceptionAsync(
    error: Error & { digest?: string },
    extra?: unknown,
    config?: unknown,
  ): Promise<void>;

  protected abstract captureEventAsync<Extra extends object>(
    event: string,
    extra?: Extra,
  ): Promise<void>;

  protected abstract identifyUserAsync<Info extends { id: string }>(
    info: Info,
  ): Promise<void>;

  protected abstract initialize(): Promise<void>;
}
