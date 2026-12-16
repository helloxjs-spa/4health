import { z } from "zod";

import { partnerProfiles, type PartnerProfileId } from "@/content/partners";
import { LIMITS } from "@/lib/forms/limits";

import { normalizeLine, normalizeMultiline } from "./text";

/**
 * Server-side schemas of the public forms. Every field is normalized, then
 * length-checked; raw input above RAW_MAX is rejected before normalizing so
 * oversized payloads cost nothing. Messages are shown to the user (pt-BR).
 */

const RAW_MAX = 5000;

const tooLong = (max: number) => `Use no máximo ${max} caracteres.`;

function line(max: number, requiredMessage: string) {
  return z
    .string()
    .max(RAW_MAX, tooLong(max))
    .transform(normalizeLine)
    .pipe(z.string().min(1, { error: requiredMessage, abort: true }).max(max, tooLong(max)));
}

function optionalLine(max: number) {
  return z
    .string()
    .max(RAW_MAX, tooLong(max))
    .transform(normalizeLine)
    .pipe(z.string().max(max, tooLong(max)));
}

const name = z
  .string()
  .max(RAW_MAX, tooLong(LIMITS.name))
  .transform(normalizeLine)
  .pipe(
    z
      .string()
      // abort: one message per field, starting with the most basic problem.
      .min(1, { error: "Informe seu nome.", abort: true })
      .min(2, "Informe seu nome completo.")
      .max(LIMITS.name, tooLong(LIMITS.name)),
  );

const email = z
  .string()
  .max(RAW_MAX, "Informe um e-mail válido.")
  .transform(normalizeLine)
  .pipe(z.email("Informe um e-mail válido.").max(LIMITS.email, "Informe um e-mail válido."));

const consent = z.literal("on", "É preciso concordar com a Política de Privacidade para enviar.");

export const contactSchema = z.object({
  name,
  email,
  organization: optionalLine(LIMITS.organization),
  message: z
    .string()
    .max(RAW_MAX, tooLong(LIMITS.message))
    .transform(normalizeMultiline)
    .pipe(
      z
        .string()
        .min(1, { error: "Escreva sua mensagem.", abort: true })
        .min(10, "Escreva uma mensagem com pelo menos 10 caracteres.")
        .max(LIMITS.message, tooLong(LIMITS.message)),
    ),
  consent,
});

const partnerIds = partnerProfiles.map((profile) => profile.id) as [PartnerProfileId, ...PartnerProfileId[]];

export const partnerSchema = z.object({
  name,
  email,
  organization: line(LIMITS.organization, "Informe o nome da organização."),
  role: optionalLine(LIMITS.role),
  partnershipType: z.enum(partnerIds, "Selecione o tipo de parceria."),
  message: z
    .string()
    .max(RAW_MAX, tooLong(LIMITS.message))
    .transform(normalizeMultiline)
    .pipe(z.string().max(LIMITS.message, tooLong(LIMITS.message))),
  consent,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type PartnerInput = z.infer<typeof partnerSchema>;

/** Reads only the expected keys from FormData; files and missing keys become "". */
export function pickFields<K extends string>(formData: FormData, keys: readonly K[]): Record<K, string> {
  const result = {} as Record<K, string>;
  for (const key of keys) {
    const value = formData.get(key);
    result[key] = typeof value === "string" ? value : "";
  }
  return result;
}

export type ContactField = (typeof CONTACT_FIELDS)[number];
export type PartnerField = (typeof PARTNER_FIELDS)[number];

export const CONTACT_FIELDS = ["name", "email", "organization", "message", "consent"] as const;
export const PARTNER_FIELDS = [
  "name",
  "email",
  "organization",
  "role",
  "partnershipType",
  "message",
  "consent",
] as const;
