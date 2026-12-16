import { describe, expect, it } from "vitest";

import { buildCsp, generateNonce } from "./csp";

function directive(csp: string, name: string): string | undefined {
  return csp
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name} `) || part === name);
}

describe("generateNonce", () => {
  it("returns a base64 value with at least 128 bits of entropy", () => {
    const nonce = generateNonce();
    expect(nonce).toMatch(/^[A-Za-z0-9+/]{22}==$/);
  });

  it("is unique per call", () => {
    const nonces = new Set(Array.from({ length: 100 }, () => generateNonce()));
    expect(nonces.size).toBe(100);
  });
});

describe("buildCsp (production)", () => {
  const csp = buildCsp("abc123", false);

  it("allows scripts only via nonce, never unsafe-inline or unsafe-eval", () => {
    const scriptSrc = directive(csp, "script-src");
    expect(scriptSrc).toContain("'nonce-abc123'");
    expect(scriptSrc).toContain("'strict-dynamic'");
    expect(scriptSrc).not.toContain("unsafe-inline");
    expect(scriptSrc).not.toContain("unsafe-eval");
  });

  it("does not allow inline styles without nonce", () => {
    expect(directive(csp, "style-src")).toBe("style-src 'self' 'nonce-abc123'");
  });

  it("blocks framing, plugins and foreign form targets", () => {
    expect(directive(csp, "frame-ancestors")).toBe("frame-ancestors 'none'");
    expect(directive(csp, "object-src")).toBe("object-src 'none'");
    expect(directive(csp, "form-action")).toBe("form-action 'self'");
    expect(directive(csp, "base-uri")).toBe("base-uri 'self'");
  });

  it("allows Cloudflare Turnstile only where it is needed", () => {
    expect(directive(csp, "frame-src")).toBe("frame-src https://challenges.cloudflare.com");
    expect(directive(csp, "script-src")).toContain("https://challenges.cloudflare.com");
    expect(directive(csp, "default-src")).toBe("default-src 'self'");
    expect(directive(csp, "connect-src")).toBe("connect-src 'self'");
  });

  it("upgrades insecure requests", () => {
    expect(directive(csp, "upgrade-insecure-requests")).toBeDefined();
  });
});

describe("buildCsp (development)", () => {
  const csp = buildCsp("abc123", true);

  it("relaxes only what the dev server needs", () => {
    expect(directive(csp, "script-src")).toContain("'unsafe-eval'");
    expect(directive(csp, "style-src")).toContain("'unsafe-inline'");
    expect(directive(csp, "upgrade-insecure-requests")).toBeUndefined();
  });
});
