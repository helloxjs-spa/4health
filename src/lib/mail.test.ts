import { afterEach, describe, expect, it, vi } from "vitest";

import { parseServerEnv } from "./env";
import { sendMail } from "./mail";

const message = {
  subject: "Contato:\r\nBcc: someone@example.com",
  text: "Mensagem confidencial",
  replyTo: "maria@hospital.org.br",
};

const resendEnv = parseServerEnv({
  RESEND_API_KEY: "re_test_key",
  MAIL_FROM: "Site 4Health <site@4healthedasi.com>",
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("sendMail", () => {
  it("posts plain text to Resend, to the team mailbox, with reply-to", async () => {
    const fetchImpl = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(() =>
      Promise.resolve(new Response("{}")),
    );
    expect(await sendMail(message, { env: resendEnv, fetchImpl })).toBe(true);

    const [url, init] = fetchImpl.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    expect(new Headers(init?.headers).get("Authorization")).toBe("Bearer re_test_key");
    const body = JSON.parse(init?.body as string) as Record<string, unknown>;
    expect(body).toMatchObject({
      from: "Site 4Health <site@4healthedasi.com>",
      to: ["contato@4healthedasi.com"],
      reply_to: "maria@hospital.org.br",
      text: "Mensagem confidencial",
    });
    expect(body.subject).toBe("Contato: Bcc: someone@example.com");
    expect(body).not.toHaveProperty("html");
  });

  it("fails without logging the provider response or the content", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetchImpl = () =>
      Promise.resolve(new Response("invalid from: Mensagem confidencial", { status: 422 }));
    expect(await sendMail(message, { env: resendEnv, fetchImpl })).toBe(false);
    const logged = errors.mock.calls.flat().join(" ");
    expect(logged).toContain("422");
    expect(logged).not.toContain("confidencial");
  });

  it("fails closed on network errors", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetchImpl = () => Promise.reject(new Error("network"));
    expect(await sendMail(message, { env: resendEnv, fetchImpl })).toBe(false);
  });

  it("refuses to send when Resend is not configured", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetchImpl = vi.fn();
    expect(await sendMail(message, { env: parseServerEnv({}), fetchImpl })).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("only records a suppressed message in log mode", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const fetchImpl = vi.fn();
    expect(await sendMail(message, { env: parseServerEnv({ MAIL_TRANSPORT: "log" }), fetchImpl })).toBe(true);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(warn.mock.calls.flat().join(" ")).not.toContain("confidencial");
  });
});
