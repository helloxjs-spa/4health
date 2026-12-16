import { partnerProfiles } from "@/content/partners";
import type { MailMessage } from "@/lib/mail";
import type { ContactInput, PartnerInput } from "@/lib/validation/forms";

/** E-mails sent to the team. Plain text; every value is already normalized. */

function sentAt(now: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  }).format(now);
}

const orNone = (value: string) => (value ? value : "(não informado)");

function footer(now: Date): string {
  return [
    "---",
    `Enviado pelo site em ${sentAt(now)} (horário de Brasília).`,
    "A pessoa concordou com a Política de Privacidade. Os dados não ficam armazenados no site.",
  ].join("\n");
}

export function contactMail(data: ContactInput, now = new Date()): MailMessage {
  return {
    subject: `[Site 4Health] Contato: ${data.name}`,
    replyTo: data.email,
    text: [
      "Nova mensagem pelo formulário de contato do site.",
      "",
      `Nome: ${data.name}`,
      `E-mail: ${data.email}`,
      `Organização: ${orNone(data.organization)}`,
      "",
      "Mensagem:",
      data.message,
      "",
      footer(now),
    ].join("\n"),
  };
}

export function partnerMail(data: PartnerInput, now = new Date()): MailMessage {
  const type = partnerProfiles.find((profile) => profile.id === data.partnershipType)?.option ?? "";
  return {
    subject: `[Site 4Health] Parceria (${type}): ${data.organization}`,
    replyTo: data.email,
    text: [
      "Novo interesse em parceria pelo formulário do site.",
      "",
      `Tipo de parceria: ${type}`,
      `Nome: ${data.name}`,
      `E-mail: ${data.email}`,
      `Organização: ${data.organization}`,
      `Cargo: ${orNone(data.role)}`,
      "",
      "Mensagem:",
      data.message ? data.message : "(sem mensagem)",
      "",
      footer(now),
    ].join("\n"),
  };
}
