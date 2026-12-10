import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache: all pages render per request (nonce-based CSP).
export default defineCloudflareConfig({});
