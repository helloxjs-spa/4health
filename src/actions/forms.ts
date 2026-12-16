"use server";

import { headers } from "next/headers";

import { serverEnv } from "@/lib/env";
import { contactMail, partnerMail } from "@/lib/forms/messages";
import { type FormState, MESSAGES, processSubmission, type SubmissionDeps } from "@/lib/forms/submit";
import { sendMail } from "@/lib/mail";
import { clientIp, getRateLimiter } from "@/lib/security/rate-limit";
import { verifyTurnstile } from "@/lib/security/turnstile";
import {
  CONTACT_FIELDS,
  type ContactField,
  contactSchema,
  PARTNER_FIELDS,
  type PartnerField,
  partnerSchema,
} from "@/lib/validation/forms";

async function submissionDeps(): Promise<SubmissionDeps> {
  const env = serverEnv();
  return {
    ip: clientIp(await headers()),
    rateLimiter: getRateLimiter(),
    verifyCaptcha: (token, remoteIp) => {
      if (!env.TURNSTILE_SECRET_KEY) {
        console.error("[forms] TURNSTILE_SECRET_KEY is not set");
        return Promise.resolve(false);
      }
      return verifyTurnstile({ token, secret: env.TURNSTILE_SECRET_KEY, remoteIp });
    },
    sendMail: (message) => sendMail(message, { env }),
  };
}

/** Last line of defense: never let a stack trace or provider message reach the browser. */
async function guarded<F extends string>(run: () => Promise<FormState<F>>): Promise<FormState<F>> {
  try {
    return await run();
  } catch (error) {
    console.error(`[forms] unexpected ${error instanceof Error ? error.name : "error"}`);
    return { status: "error", message: MESSAGES.unavailable };
  }
}

export async function submitContact(
  _previous: FormState<ContactField>,
  formData: FormData,
): Promise<FormState<ContactField>> {
  return guarded(async () =>
    processSubmission({
      form: "contato",
      formData,
      fields: CONTACT_FIELDS,
      schema: contactSchema,
      buildMail: (data) => contactMail(data),
      successMessage: "Mensagem enviada. Nossa equipe vai responder pelo e-mail informado.",
      deps: await submissionDeps(),
    }),
  );
}

export async function submitPartner(
  _previous: FormState<PartnerField>,
  formData: FormData,
): Promise<FormState<PartnerField>> {
  return guarded(async () =>
    processSubmission({
      form: "parceria",
      formData,
      fields: PARTNER_FIELDS,
      schema: partnerSchema,
      buildMail: (data) => partnerMail(data),
      successMessage:
        "Recebemos seu interesse. Nossa equipe vai entrar em contato pelo e-mail informado com os próximos passos.",
      deps: await submissionDeps(),
    }),
  );
}
