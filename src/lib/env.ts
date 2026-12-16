import { z } from "zod";

/**
 * Environment variables, validated at first use.
 *
 * - PUBLIC values (NEXT_PUBLIC_*) are inlined into client bundles: only put
 *   there what may be read by anyone.
 * - SERVER values must only be read from server code (Server Actions, route
 *   handlers, Server Components). On Cloudflare they come from
 *   `wrangler secret put` and are exposed on `process.env` by OpenNext.
 * - Every variable must also be listed, without a value, in `.env.example`.
 */

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url({ protocol: /^https?$/ }).default("http://localhost:3000"),
});

export type PublicEnv = z.infer<typeof publicSchema>;

export function parsePublicEnv(source: Record<string, string | undefined>): PublicEnv {
  const result = publicSchema.safeParse(source);
  if (!result.success) {
    // Names only — never echo values.
    const names = result.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(`Invalid public environment variables: ${names}`);
  }
  return result.data;
}

let cachedPublicEnv: PublicEnv | undefined;

export function publicEnv(): PublicEnv {
  // Literal property access so Next.js can inline the value at build time.
  cachedPublicEnv ??= parsePublicEnv({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  });
  return cachedPublicEnv;
}

// `NAME=` (copied from .env.example) counts as not set.
const blankAsUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

const optionalText = z.preprocess(blankAsUndefined, z.string().trim().optional());

const serverSchema = z.object({
  // Resend (e-mail delivery). Required when MAIL_TRANSPORT is "resend".
  RESEND_API_KEY: optionalText,
  // Sender on a domain verified in Resend, e.g. "Site 4Health <site@4healthedasi.com>".
  MAIL_FROM: optionalText,
  CONTACT_TO_EMAIL: z.preprocess(blankAsUndefined, z.email().default("contato@4healthedasi.com")),
  // "log" = do not send, only record that a message was suppressed (e2e, local).
  MAIL_TRANSPORT: z.preprocess(blankAsUndefined, z.enum(["resend", "log"]).default("resend")),
  // Cloudflare Turnstile. The site key is public but read at request time, so
  // one build can run with test keys (e2e) or production keys.
  TURNSTILE_SITE_KEY: optionalText,
  TURNSTILE_SECRET_KEY: optionalText,
});

export type ServerEnv = z.infer<typeof serverSchema>;

export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = serverSchema.safeParse(source);
  if (!result.success) {
    const names = result.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(`Invalid server environment variables: ${names}`);
  }
  return result.data;
}

/**
 * Turnstile site key for pages with forms, or null when not configured (the
 * page then shows the other contact channels instead of a broken form).
 */
export function turnstileSiteKey(): string | null {
  try {
    return serverEnv().TURNSTILE_SITE_KEY ?? null;
  } catch {
    return null;
  }
}

/** Server-only. Parsed on every call: cheap, and picks up per-request bindings. */
export function serverEnv(): ServerEnv {
  return parseServerEnv({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    MAIL_FROM: process.env.MAIL_FROM,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    MAIL_TRANSPORT: process.env.MAIL_TRANSPORT,
    TURNSTILE_SITE_KEY: process.env.TURNSTILE_SITE_KEY,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
  });
}
