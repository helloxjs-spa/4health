import { describe, expect, it } from "vitest";

import { LIMITS } from "@/lib/forms/limits";

import { contactSchema, partnerSchema, pickFields } from "./forms";

const validContact = {
  name: "Maria Silva",
  email: "maria@hospital.org.br",
  organization: "",
  message: "Gostaria de saber mais sobre os encontros.",
  consent: "on",
};

const validPartner = {
  name: "João Souza",
  email: "joao@empresa.com.br",
  organization: "Empresa X",
  role: "",
  partnershipType: "patrocinador",
  message: "",
  consent: "on",
};

function errorsOf(result: { success: boolean; error?: { issues: Array<{ path: PropertyKey[] }> } }) {
  return result.error?.issues.map((issue) => String(issue.path[0])) ?? [];
}

describe("contactSchema", () => {
  it("accepts a valid submission and normalizes it", () => {
    const result = contactSchema.parse({ ...validContact, name: "  Maria   Silva \n" });
    expect(result.name).toBe("Maria Silva");
  });

  it("requires consent", () => {
    const result = contactSchema.safeParse({ ...validContact, consent: "" });
    expect(errorsOf(result)).toEqual(["consent"]);
    expect(result.error?.issues[0]?.message).toContain("Política de Privacidade");
  });

  it("rejects invalid e-mail, short message and empty name", () => {
    const result = contactSchema.safeParse({ ...validContact, name: "  ", email: "maria@", message: "oi" });
    expect(errorsOf(result).sort()).toEqual(["email", "message", "name"]);
  });

  it("enforces length limits after normalization", () => {
    const ok = contactSchema.safeParse({ ...validContact, message: "a".repeat(LIMITS.message) });
    expect(ok.success).toBe(true);
    const long = contactSchema.safeParse({ ...validContact, message: "a".repeat(LIMITS.message + 1) });
    expect(errorsOf(long)).toEqual(["message"]);
  });

  it("counts whitespace-only padding out of the limit", () => {
    const padded = `${"a".repeat(LIMITS.name)}${" ".repeat(500)}`;
    expect(contactSchema.safeParse({ ...validContact, name: padded }).success).toBe(true);
  });

  it("rejects oversized raw input before normalizing", () => {
    const result = contactSchema.safeParse({ ...validContact, message: " ".repeat(10_000) });
    expect(errorsOf(result)).toEqual(["message"]);
  });

  it("does not allow header injection through the name", () => {
    const result = contactSchema.parse({ ...validContact, name: "Maria\r\nBcc: x@y.z" });
    expect(result.name).not.toMatch(/[\r\n]/);
  });
});

describe("partnerSchema", () => {
  it("accepts a valid submission with optional fields empty", () => {
    expect(partnerSchema.safeParse(validPartner).success).toBe(true);
  });

  it("requires organization and a known partnership type", () => {
    const result = partnerSchema.safeParse({
      ...validPartner,
      organization: " ",
      partnershipType: "revenda",
    });
    expect(errorsOf(result).sort()).toEqual(["organization", "partnershipType"]);
  });
});

describe("pickFields", () => {
  it("reads only the expected keys and turns files and missing keys into empty strings", () => {
    const formData = new FormData();
    formData.set("name", "Ana");
    formData.set("extra", "ignored");
    formData.set("message", new Blob(["x"]), "file.txt");
    expect(pickFields(formData, ["name", "message", "email"] as const)).toEqual({
      name: "Ana",
      message: "",
      email: "",
    });
  });
});
