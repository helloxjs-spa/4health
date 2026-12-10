/**
 * Static security headers applied to every route by `next.config.ts`.
 * The Content-Security-Policy is NOT here: it needs a per-request nonce and
 * is set by `src/proxy.ts`.
 *
 * Static assets served directly by Cloudflare Workers Assets do not pass
 * through Next.js; their headers live in `public/_headers` — keep both in sync.
 */

// HSTS without `includeSubDomains`/`preload` until every subdomain of
// 4healthedasi.com is confirmed to serve HTTPS (review in Phase 7, DNS audit).
export const HSTS_VALUE = "max-age=63072000";

export const PERMISSIONS_POLICY = [
  "accelerometer=()",
  "browsing-topics=()",
  "camera=()",
  "display-capture=()",
  "geolocation=()",
  "gyroscope=()",
  "magnetometer=()",
  "microphone=()",
  "payment=()",
  "usb=()",
].join(", ");

export const securityHeaders: ReadonlyArray<{ key: string; value: string }> = [
  { key: "Strict-Transport-Security", value: HSTS_VALUE },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: PERMISSIONS_POLICY },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];
