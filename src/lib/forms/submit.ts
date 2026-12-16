import type { z } from "zod";

import type { MailMessage } from "@/lib/mail";
import type { RateLimiter } from "@/lib/security/rate-limit";
import { pickFields } from "@/lib/validation/forms";

import { type FormState, HONEYPOT_FIELD, TURNSTILE_FIELD } from "./state";

export type { FormState } from "./state";

const ECHO_MAX = 5000;

export const MESSAGES = {
  invalid: "Revise os campos destacados e tente novamente.",
  rateLimited: "Muitas tentativas em pouco tempo. Aguarde um minuto e tente novamente.",
  captcha: "Não foi possível concluir a verificação de segurança. Aguarde a verificação e envie novamente.",
  unavailable:
    "Não foi possível enviar agora. Tente novamente em alguns minutos ou escreva para contato@4healthedasi.com.",
} as const;

export type SubmissionDeps = {
  ip: string | null;
  rateLimiter: RateLimiter;
  verifyCaptcha: (token: string, ip: string | null) => Promise<boolean>;
  sendMail: (message: MailMessage) => Promise<boolean>;
};

/**
 * Shared server-side flow of the public forms:
 * honeypot → rate limit → zod validation → Turnstile → e-mail.
 * Errors returned to the browser are generic; nothing submitted is logged.
 */
export async function processSubmission<F extends string, S extends z.ZodType>({
  form,
  formData,
  fields,
  schema,
  buildMail,
  successMessage,
  deps,
}: {
  form: string;
  formData: FormData;
  fields: readonly F[];
  schema: S;
  buildMail: (data: z.output<S>) => MailMessage;
  successMessage: string;
  deps: SubmissionDeps;
}): Promise<FormState<F>> {
  const success: FormState<F> = { status: "success", message: successMessage };

  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") return success;

  const raw = pickFields(formData, fields);
  // Echoed back to refill the form; capped so a huge payload is not sent back.
  const values = Object.fromEntries(
    Object.entries<string>(raw).map(([key, value]) => [key, value.slice(0, ECHO_MAX)]),
  ) as Partial<Record<F, string>>;
  const fail = (message: string, fieldErrors?: Partial<Record<F, string>>): FormState<F> => ({
    status: "error",
    message,
    fieldErrors,
    values,
  });

  const { success: allowed } = await deps.rateLimiter.limit({ key: `${form}:${deps.ip ?? "unknown"}` });
  if (!allowed) return fail(MESSAGES.rateLimited);

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<F, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && (fields as readonly string[]).includes(key)) {
        fieldErrors[key as F] ??= issue.message;
      }
    }
    return fail(MESSAGES.invalid, fieldErrors);
  }

  const token = formData.get(TURNSTILE_FIELD);
  if (typeof token !== "string" || !(await deps.verifyCaptcha(token, deps.ip))) {
    return fail(MESSAGES.captcha);
  }

  if (!(await deps.sendMail(buildMail(parsed.data)))) return fail(MESSAGES.unavailable);

  return success;
}
