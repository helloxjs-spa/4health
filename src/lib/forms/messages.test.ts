import { describe, expect, it } from "vitest";

import { contactMail, partnerMail } from "./messages";

const now = new Date("2027-03-20T13:30:00Z");

describe("contactMail", () => {
  it("builds a plain-text message with reply-to the submitter", () => {
    const mail = contactMail(
      {
        name: "Maria Silva",
        email: "maria@hospital.org.br",
        organization: "",
        message: "Olá!\n\nTudo bem?",
        consent: "on",
      },
      now,
    );
    expect(mail.subject).toBe("[Site 4Health] Contato: Maria Silva");
    expect(mail.replyTo).toBe("maria@hospital.org.br");
    expect(mail.text).toContain("Organização: (não informado)");
    expect(mail.text).toContain("Olá!\n\nTudo bem?");
    expect(mail.text).toContain("20/03/2027, 10:30");
  });
});

describe("partnerMail", () => {
  it("names the partnership type with its label", () => {
    const mail = partnerMail(
      {
        name: "João Souza",
        email: "joao@empresa.com.br",
        organization: "Empresa X",
        role: "Diretor",
        partnershipType: "patrocinador",
        message: "",
        consent: "on",
      },
      now,
    );
    expect(mail.subject).toBe("[Site 4Health] Parceria (Patrocinador): Empresa X");
    expect(mail.text).toContain("Cargo: Diretor");
    expect(mail.text).toContain("(sem mensagem)");
  });
});
