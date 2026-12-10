/**
 * Content-Security-Policy builder.
 *
 * The policy is nonce-based: every HTML response gets a fresh nonce (see
 * `src/proxy.ts`) and Next.js applies it to its own scripts and styles.
 * This requires every page to be dynamically rendered (see root layout).
 *
 * When a third-party origin is needed (e.g. Cloudflare Turnstile in Phase 4),
 * add it to the specific directive below — never widen `default-src` and never
 * add 'unsafe-inline' to `script-src`.
 */

export function generateNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function buildCsp(nonce: string, isDev: boolean): string {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    // 'strict-dynamic' lets nonce-trusted scripts load their own chunks.
    // React needs 'unsafe-eval' only in development (error overlays).
    "script-src": ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...(isDev ? ["'unsafe-eval'"] : [])],
    // Dev server injects inline styles without a nonce.
    "style-src": ["'self'", isDev ? "'unsafe-inline'" : `'nonce-${nonce}'`],
    "img-src": ["'self'", "blob:", "data:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'"],
    "manifest-src": ["'self'"],
    "worker-src": ["'self'"],
    "frame-src": ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };

  const policy = Object.entries(directives).map(([name, values]) => `${name} ${values.join(" ")}`);

  // Localhost is served over plain HTTP in development.
  if (!isDev) policy.push("upgrade-insecure-requests");

  return policy.join("; ");
}
