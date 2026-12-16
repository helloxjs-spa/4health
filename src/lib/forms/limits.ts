/**
 * Maximum length of each form field (after normalization). Used by the server
 * schema and by the inputs' `maxLength`. No imports: safe for client bundles.
 */
export const LIMITS = {
  name: 100,
  email: 254,
  organization: 150,
  role: 100,
  message: 2000,
} as const;
