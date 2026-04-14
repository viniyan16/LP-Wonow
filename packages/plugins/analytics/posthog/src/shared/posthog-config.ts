import * as z from 'zod';

/**
 * Zod schema for PostHog client configuration
 */
export const PostHogClientConfigSchema = z.object({
  key: z.string().min(1, 'PostHog API key is required'),
  host: z.url('PostHog host must be a valid URL'),
  ingestUrl: z.url('PostHog ingest URL must be a valid URL').optional(),
});

/**
 * Zod schema for PostHog server configuration
 */
export const PostHogServerConfigSchema = z.object({
  key: z.string().min(1, 'PostHog API key is required'),
  host: z.url('PostHog host must be a valid URL'),
});

/**
 * Inferred TypeScript types from Zod schemas
 */
export type PostHogClientConfig = z.infer<typeof PostHogClientConfigSchema>;
export type PostHogServerConfig = z.infer<typeof PostHogServerConfigSchema>;

/**
 * Get PostHog client configuration from environment variables with Zod validation
 */
export function getPostHogClientConfig(): PostHogClientConfig | null {
  try {
    const rawConfig = {
      key: process.env.NEXT_PUBLIC_POSTHOG_KEY,
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      ingestUrl: process.env.NEXT_PUBLIC_POSTHOG_INGEST_URL,
    };

    return PostHogClientConfigSchema.parse(rawConfig);
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.warn(
        'PostHog client configuration invalid:',
        error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(', '),
      );
    } else {
      console.warn('PostHog client configuration validation failed:', error);
    }
    return null;
  }
}

/**
 * Get PostHog server configuration from environment variables with Zod validation
 */
export function getPostHogServerConfig(): PostHogServerConfig | null {
  try {
    const rawConfig = {
      key: process.env.NEXT_PUBLIC_POSTHOG_KEY,
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    };

    return PostHogServerConfigSchema.parse(rawConfig);
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.warn(
        'PostHog server configuration invalid:',
        error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(', '),
      );
    } else {
      console.warn('PostHog server configuration validation failed:', error);
    }
    return null;
  }
}
