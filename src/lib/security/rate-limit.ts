import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Form rate limiting.
 *
 * On Cloudflare it uses the Workers Rate Limiting binding `FORMS_RATE_LIMITER`
 * (wrangler.jsonc: 5 submissions per minute per key). Limits are per
 * Cloudflare location and eventually consistent: a brake on abuse, not an
 * exact counter. Outside Cloudflare (`next start` in e2e) it falls back to an
 * in-memory window with the same numbers.
 */

export type RateLimiter = { limit: (options: { key: string }) => Promise<{ success: boolean }> };

export const RATE_LIMIT = { limit: 5, periodMs: 60_000 } as const;

/** Fixed-window limiter kept in memory (one process). */
export function createMemoryRateLimiter(
  { limit, periodMs }: { limit: number; periodMs: number } = RATE_LIMIT,
  now: () => number = Date.now,
): RateLimiter {
  const windows = new Map<string, { count: number; resetAt: number }>();
  return {
    limit: ({ key }) => {
      const time = now();
      if (windows.size > 10_000) {
        for (const [k, w] of windows) if (w.resetAt <= time) windows.delete(k);
      }
      const current = windows.get(key);
      if (!current || current.resetAt <= time) {
        windows.set(key, { count: 1, resetAt: time + periodMs });
        return Promise.resolve({ success: true });
      }
      current.count += 1;
      return Promise.resolve({ success: current.count <= limit });
    },
  };
}

let memoryLimiter: RateLimiter | undefined;

function cloudflareBinding(): RateLimiter | undefined {
  try {
    // Typed in cloudflare-env.d.ts, but may be missing if wrangler.jsonc drifts.
    const env: Partial<CloudflareEnv> = getCloudflareContext().env;
    const binding = env.FORMS_RATE_LIMITER;
    if (!binding) console.error("[forms] FORMS_RATE_LIMITER binding missing: using in-memory limiter");
    return binding;
  } catch {
    return undefined; // not running on Cloudflare (or `next dev` without wrangler)
  }
}

export function getRateLimiter(): RateLimiter {
  const binding = cloudflareBinding();
  if (binding) return binding;
  memoryLimiter ??= createMemoryRateLimiter();
  return memoryLimiter;
}

/**
 * Client IP for rate limiting and Turnstile. On Cloudflare `cf-connecting-ip`
 * is set by the edge and cannot be spoofed by the client.
 */
export function clientIp(headers: Headers): string | null {
  const cf = headers.get("cf-connecting-ip");
  if (cf) return cf.trim();
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  return null;
}
