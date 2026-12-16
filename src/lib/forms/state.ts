/**
 * Form state shared by Server Actions and client forms. No imports on purpose:
 * client components use this module, and it must not pull zod or server code
 * into the browser bundle.
 */

/** Hidden field that people never see; bots that fill it get a fake success. */
export const HONEYPOT_FIELD = "website";
/** Field the Turnstile widget adds to the form. */
export const TURNSTILE_FIELD = "cf-turnstile-response";

export type FormState<F extends string = string> = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<F, string>>;
  /** What the person typed, to refill the form after an error. */
  values?: Partial<Record<F, string>>;
};

export const initialFormState: FormState<never> = { status: "idle" };
