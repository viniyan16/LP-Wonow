import { BasePostHogMonitoringService } from '../shared/base-monitoring-service';
import { getPostHogClientConfig } from '../shared/posthog-config';
import { sanitizeProperties } from '../shared/property-sanitizer';
import { PostHogClientSingleton } from './posthog-client-singleton';

/**
 * Client-side PostHog monitoring service implementation
 * Follows the MonitoringService interface contract exactly
 */
export class PostHogClientMonitoringService extends BasePostHogMonitoringService {
  constructor() {
    super();
  }

  protected async captureExceptionAsync<Extra extends object>(
    error: Error & { digest?: string },
    extra?: Extra,
  ): Promise<void> {
    if (!this.isReady) {
      await this.ready();
    }

    const config = getPostHogClientConfig();

    if (!config) {
      return;
    }

    try {
      const client = await PostHogClientSingleton.getInstance(config);

      // Safely serialize extra properties
      const safeExtra = sanitizeProperties(extra);

      const result = client.capture('$exception', {
        $exception_type: error.name,
        $exception_message: error.message,
        $exception_stack_trace_raw: error.stack,
        $exception_source: 'client',
        digest: error.digest,
        distinctId: this.userId,
        ...safeExtra,
      });

      console.debug(result);
    } catch (captureError) {
      console.error('Failed to capture exception with PostHog:', captureError);
    }
  }

  protected async captureEventAsync<Extra extends object>(
    event: string,
    extra?: Extra,
  ): Promise<void> {
    if (!this.isReady) {
      await this.ready();
    }

    const config = getPostHogClientConfig();
    if (!config) {
      return;
    }

    try {
      const client = await PostHogClientSingleton.getInstance(config);

      // Safely serialize extra properties
      const safeExtra = sanitizeProperties(extra);

      client.capture(event, {
        distinctId: this.userId,
        ...safeExtra,
      });
    } catch (captureError) {
      console.error('Failed to capture event with PostHog:', captureError);
    }
  }

  protected async identifyUserAsync<Info extends { id: string }>(
    info: Info,
  ): Promise<void> {
    if (!this.isReady) {
      await this.ready();
    }

    const config = getPostHogClientConfig();

    if (!config) {
      return;
    }

    try {
      const client = await PostHogClientSingleton.getInstance(config);

      // Safely convert info to string properties only
      const safeTraits = sanitizeProperties(info);

      client.identify(info.id, safeTraits);
    } catch (identifyError) {
      console.error('Failed to identify user with PostHog:', identifyError);
    }
  }

  protected async initialize(): Promise<void> {
    try {
      const config = getPostHogClientConfig();

      if (!config) {
        console.warn(
          'PostHog client monitoring disabled: missing NEXT_PUBLIC_POSTHOG_KEY or NEXT_PUBLIC_POSTHOG_HOST',
        );
        this.isReady = true;
        this.readyResolver?.();

        return;
      }

      // Pre-initialize the singleton
      await PostHogClientSingleton.getInstance(config);

      this.isReady = true;
      this.readyResolver?.();
    } catch (error) {
      console.error('Failed to initialize PostHog client monitoring:', error);
      // Still resolve to prevent hanging
      this.isReady = true;
      this.readyResolver?.();
    }
  }
}
