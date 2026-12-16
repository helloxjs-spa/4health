/**
 * Cloudflare Turnstile server-side verification.
 * https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 *
 * The widget token is single-use and valid for 5 minutes; it must always be
 * checked here — the client-side widget alone proves nothing.
 */

export const TURNSTILE_ORIGIN = "https://challenges.cloudflare.com";
const VERIFY_URL = `${TURNSTILE_ORIGIN}/turnstile/v0/siteverify`;
const TOKEN_MAX_LENGTH = 2048;

/**
 * Cloudflare's documented test keys (always pass). Public values, used by the
 * e2e suite; they must never reach production.
 * https://developers.cloudflare.com/turnstile/troubleshooting/testing/
 */
export const TURNSTILE_TEST_SITE_KEY = "1x00000000000000000000AA";
export const TURNSTILE_TEST_SECRET_KEY = "1x0000000000000000000000000000000AA";

type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

export async function verifyTurnstile({
  token,
  secret,
  remoteIp,
  fetchImpl = fetch,
}: {
  token: string;
  secret: string;
  remoteIp?: string | null;
  fetchImpl?: FetchLike;
}): Promise<boolean> {
  if (!token || token.length > TOKEN_MAX_LENGTH) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const response = await fetchImpl(VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return typeof result === "object" && result !== null && "success" in result && result.success === true;
  } catch {
    // Network error or timeout: fail closed.
    return false;
  }
}
