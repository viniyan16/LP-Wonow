/**
 * Safely converts object properties to string values only
 * PostHog expects string properties for traits and event properties
 */
export function sanitizeProperties(obj: unknown): Record<string, string> {
  if (!obj || typeof obj !== 'object') {
    return {};
  }

  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof key === 'string') {
      // Convert values to strings safely
      if (value === null || value === undefined) {
        result[key] = '';
      } else if (typeof value === 'string') {
        result[key] = value;
      } else if (typeof value === 'number' || typeof value === 'boolean') {
        result[key] = String(value);
      } else {
        // For objects/arrays, stringify them
        result[key] = JSON.stringify(value);
      }
    }
  }

  return result;
}
