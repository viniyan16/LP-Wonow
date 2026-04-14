import { BasePostHogMonitoringService } from '../shared/base-monitoring-service';
import { getPostHogServerConfig } from '../shared/posthog-config';
import { sanitizeProperties } from '../shared/property-sanitizer';
import { PostHogServerSingleton } from './posthog-server-singleton';

/**
 * Server-side PostHog monitoring service implementation
 * Follows the MonitoringService interface contract exactly
 */
export class PostHogServerMonitoringService extends BasePostHogMonitoringService {
  constructor() {
    super();
  }

  protected async captureExceptionAsync(
    error: Error & { digest?: string },
    extra?: Record<string, unknown>,
    config?: {
      headers: NodeJS.Dict<string>;
    },
  ) {
    if (!this.isReady) {
      await this.ready();
    }

    const postHogServerConfig = getPostHogServerConfig();

    if (!postHogServerConfig) {
      return;
    }

    const sessionId = config ? config.headers['X-POSTHOG-SESSION-ID'] : null;

    const distinctId = config ? config.headers['X-POSTHOG-DISTINCT-ID'] : null;

    try {
      const client =
        await PostHogServerSingleton.getInstance(postHogServerConfig);

      // Safely serialize extra properties
      const safeExtra = sanitizeProperties(extra);

      client.capture({
        event: '$exception',
        distinctId: this.userId || distinctId || 'anonymous',
        properties: {
          $session_id: sessionId,
          $exception_type: error.name,
          $exception_message: error.message,
          $exception_stack_trace_raw: error.stack,
          $exception_source: 'server',
          digest: error.digest,
          ...safeExtra,
        },
      });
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

    const config = getPostHogServerConfig();

    if (!config) {
      return;
    }

    try {
      const client = await PostHogServerSingleton.getInstance(config);

      // Safely serialize extra properties
      const safeExtra = sanitizeProperties(extra);

      client.capture({
        event,
        distinctId: this.userId || 'anonymous',
        properties: safeExtra,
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

    const config = getPostHogServerConfig();

    if (!config) {
      return;
    }

    try {
      const client = await PostHogServerSingleton.getInstance(config);

      // Safely convert info to string properties only
      const safeTraits = sanitizeProperties(info);

      client.capture({
        event: '$identify',
        distinctId: info.id,
        properties: safeTraits,
      });
    } catch (identifyError) {
      console.error('Failed to identify user with PostHog:', identifyError);
    }
  }

  protected async initialize(): Promise<void> {
    try {
      const config = getPostHogServerConfig();

      if (!config) {
        console.warn(
          'PostHog server monitoring disabled: missing NEXT_PUBLIC_POSTHOG_KEY or NEXT_PUBLIC_POSTHOG_HOST',
        );
        this.isReady = true;
        this.readyResolver?.();
        return;
      }

      // Pre-initialize the singleton
      await PostHogServerSingleton.getInstance(config);

      this.isReady = true;
      this.readyResolver?.();
    } catch (error) {
      console.error('Failed to initialize PostHog server monitoring:', error);
      // Still resolve to prevent hanging
      this.isReady = true;
      this.readyResolver?.();
    }
  }
}
