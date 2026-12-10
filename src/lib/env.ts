import { z } from "zod";

/**
 * Environment variables, validated at first use.
 *
 * - PUBLIC values (NEXT_PUBLIC_*) are inlined into client bundles: only put
 *   there what may be read by anyone.
 * - SERVER values must only be read from server code (Server Actions, route
 *   handlers). Add them to `serverSchema` as features need them (Phase 4).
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
