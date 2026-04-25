import { createPostHogAnalyticsService } from '@kit/posthog';

import { createAnalyticsManager } from './analytics-manager';
import { NullAnalyticsService } from './null-analytics-service';
import type { AnalyticsManager } from './types';

const posthogEnabled =
  process.env.NODE_ENV === 'production' &&
  !!process.env.NEXT_PUBLIC_POSTHOG_KEY &&
  !!process.env.NEXT_PUBLIC_POSTHOG_HOST;

export const analytics: AnalyticsManager = createAnalyticsManager({
  providers: {
    null: () => NullAnalyticsService,
    posthog: posthogEnabled
      ? createPostHogAnalyticsService
      : () => NullAnalyticsService,
  },
});
