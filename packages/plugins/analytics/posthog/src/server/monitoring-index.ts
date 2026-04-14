// Server-side monitoring exports only - no client SDK bundled
export { PostHogServerMonitoringService } from './posthog-server-monitoring.service';
export { PostHogServerSingleton } from './posthog-server-singleton';

// Shared utilities (safe for server bundle)
export { getPostHogServerConfig } from '../shared/posthog-config';
export { sanitizeProperties } from '../shared/property-sanitizer';
export type { PostHogServerConfig } from '../shared/posthog-config';
