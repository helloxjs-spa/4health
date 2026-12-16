import { describe, expect, it, vi } from "vitest";

import { verifyTurnstile } from "./turnstile";

const json = (body: unknown, status = 200) =>
  Promise.resolve(
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } }),
  );

describe("verifyTurnstile", () => {
  it("posts secret, token and IP to siteverify and accepts success", async () => {
    const fetchImpl = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(() =>
      json({ success: true }),
    );
    expect(await verifyTurnstile({ token: "tok", secret: "sec", remoteIp: "203.0.113.7", fetchImpl })).toBe(
      true,
    );
    const [url, init] = fetchImpl.mock.calls[0] ?? [];
    expect(url).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    const body = init?.body as URLSearchParams;
    expect(body.get("secret")).toBe("sec");
    expect(body.get("response")).toBe("tok");
    expect(body.get("remoteip")).toBe("203.0.113.7");
  });

  it("rejects failed verifications, HTTP errors and malformed answers", async () => {
    for (const answer of [
      json({ success: false }),
      json({ success: true }, 500),
      json({ success: "true" }),
    ]) {
      expect(await verifyTurnstile({ token: "tok", secret: "sec", fetchImpl: () => answer })).toBe(false);
    }
  });

  it("fails closed on network errors and never calls out for empty or huge tokens", async () => {
    expect(
      await verifyTurnstile({ token: "tok", secret: "sec", fetchImpl: () => Promise.reject(new Error()) }),
    ).toBe(false);
    const fetchImpl = vi.fn();
    expect(await verifyTurnstile({ token: "", secret: "sec", fetchImpl })).toBe(false);
    expect(await verifyTurnstile({ token: "x".repeat(3000), secret: "sec", fetchImpl })).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});
