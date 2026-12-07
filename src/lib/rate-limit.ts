/**
 * Best-effort fixed-window limiter, per server instance.
 * On serverless platforms each instance has its own memory, so this slows
 * casual abuse but is not a hard guarantee. Put a platform WAF/limit in front
 * for production use.
 */
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export function rateLimit(
  key: string,
  { limit, windowMs, now = Date.now() }: { limit: number; windowMs: number; now?: number },
): { ok: boolean; retryAfterSec: number } {
  // Opportunistic cleanup keeps the map from growing without bound.
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  }
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfterSec: 0 };
  }
  bucket.count += 1;
  return bucket.count > limit
    ? { ok: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000) }
    : { ok: true, retryAfterSec: 0 };
}

export function resetRateLimits() {
  buckets.clear();
}
