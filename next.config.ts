import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

import { securityHeaders } from "./src/lib/security/headers";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // No runtime image optimization on Cloudflare (would need the paid-usage
    // Images binding). Assets are pre-sized; photos get build-time variants.
    unoptimized: true,
  },
  // `cacheComponents` / partial prerendering are intentionally OFF:
  // they are incompatible with the nonce-based CSP (see src/proxy.ts).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers: () => Promise.resolve([{ source: "/:path*", headers: [...securityHeaders] }]),
};

export default nextConfig;

// Exposes Cloudflare bindings (env, rate limiter…) to `next dev`.
void initOpenNextCloudflareForDev();
