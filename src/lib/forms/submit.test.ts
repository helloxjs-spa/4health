import { describe, expect, it, vi } from "vitest";

import type { MailMessage } from "@/lib/mail";
import { createMemoryRateLimiter } from "@/lib/security/rate-limit";
import { CONTACT_FIELDS, contactSchema } from "@/lib/validation/forms";

import { contactMail } from "./messages";
import { HONEYPOT_FIELD, TURNSTILE_FIELD } from "./state";
import { MESSAGES, processSubmission, type SubmissionDeps } from "./submit";

function formWith(values: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) formData.set(key, value);
  return formData;
}

const valid = {
  name: "Maria Silva",
  email: "maria@hospital.org.br",
  organization: "Hospital Y",
  message: "Gostaria de saber mais sobre os encontros.",
  consent: "on",
  [TURNSTILE_FIELD]: "token-ok",
};

function setup(overrides: Partial<SubmissionDeps> = {}) {
  const sent: MailMessage[] = [];
  const deps: SubmissionDeps = {
    ip: "203.0.113.7",
    rateLimiter: createMemoryRateLimiter({ limit: 5, periodMs: 60_000 }),
    verifyCaptcha: vi.fn((token: string) => Promise.resolve(token === "token-ok")),
    sendMail: vi.fn((message: MailMessage) => {
      sent.push(message);
      return Promise.resolve(true);
    }),
    ...overrides,
  };
  const run = (values: Record<string, string>) =>
    processSubmission({
      form: "contato",
      formData: formWith(values),
      fields: CONTACT_FIELDS,
      schema: contactSchema,
      buildMail: (data) => contactMail(data),
      successMessage: "ok",
      deps,
    });
  return { deps, sent, run };
}

describe("processSubmission", () => {
  it("sends one e-mail for a valid submission", async () => {
    const { run, sent, deps } = setup();
    expect(await run(valid)).toEqual({ status: "success", message: "ok" });
    expect(sent).toHaveLength(1);
    expect(sent[0]?.replyTo).toBe("maria@hospital.org.br");
    expect(deps.verifyCaptcha).toHaveBeenCalledWith("token-ok", "203.0.113.7");
  });

  it("fakes success for bots that fill the honeypot, without sending", async () => {
    const { run, sent, deps } = setup();
    expect((await run({ ...valid, [HONEYPOT_FIELD]: "http://spam" })).status).toBe("success");
    expect(sent).toHaveLength(0);
    expect(deps.verifyCaptcha).not.toHaveBeenCalled();
  });

  it("returns field errors and the typed values, without calling Turnstile", async () => {
    const { run, sent, deps } = setup();
    const state = await run({ ...valid, email: "maria@", consent: "" });
    expect(state.status).toBe("error");
    expect(state.message).toBe(MESSAGES.invalid);
    expect(Object.keys(state.fieldErrors ?? {}).sort()).toEqual(["consent", "email"]);
    expect(state.values?.name).toBe("Maria Silva");
    expect(deps.verifyCaptcha).not.toHaveBeenCalled();
    expect(sent).toHaveLength(0);
  });

  it("caps the values echoed back to the browser", async () => {
    const { run } = setup();
    const state = await run({ ...valid, message: "a".repeat(50_000) });
    expect(state.status).toBe("error");
    expect(state.values?.message).toHaveLength(5000);
  });

  it("rejects missing or invalid Turnstile tokens", async () => {
    const { run, sent } = setup();
    expect((await run({ ...valid, [TURNSTILE_FIELD]: "forged" })).message).toBe(MESSAGES.captcha);
    const withoutToken: Record<string, string> = { ...valid };
    delete withoutToken[TURNSTILE_FIELD];
    expect((await run(withoutToken)).message).toBe(MESSAGES.captcha);
    expect(sent).toHaveLength(0);
  });

  it("rate limits per form and IP", async () => {
    const { run, sent } = setup();
    for (let i = 0; i < 5; i++) expect((await run(valid)).status).toBe("success");
    expect((await run(valid)).message).toBe(MESSAGES.rateLimited);
    expect(sent).toHaveLength(5);
  });

  it("shows a generic message when delivery fails", async () => {
    const { run } = setup({ sendMail: () => Promise.resolve(false) });
    const state = await run(valid);
    expect(state).toMatchObject({ status: "error", message: MESSAGES.unavailable });
  });
});
