import { expect, test } from "@playwright/test";

import { PUBLIC_ROUTES } from "./routes";

test.describe("security headers", () => {
  test("HTML responses carry a nonce-based CSP and the static headers", async ({ request }) => {
    const response = await request.get("/");
    expect(response.status()).toBe(200);

    const headers = response.headers();
    const csp = headers["content-security-policy"];
    expect(csp).toMatch(/script-src 'self' 'nonce-[A-Za-z0-9+/=]+' 'strict-dynamic'/);
    expect(csp).not.toContain("unsafe-inline");
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).toContain("frame-ancestors 'none'");

    expect(headers["strict-transport-security"]).toMatch(/max-age=\d+/);
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("nonce changes on every request", async ({ request }) => {
    const nonceOf = async () =>
      /'nonce-([^']+)'/.exec((await request.get("/")).headers()["content-security-policy"] ?? "")?.[1];
    const [first, second] = [await nonceOf(), await nonceOf()];
    expect(first).toBeTruthy();
    expect(first).not.toBe(second);
  });

  // Catches scripts without nonce and inline `style` attributes (e.g. next/image).
  for (const route of PUBLIC_ROUTES) {
    test(`${route} renders without CSP violations`, async ({ page }) => {
      const violations: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error" && /Content Security Policy/i.test(message.text())) {
          violations.push(message.text());
        }
      });
      await page.goto(route);
      await page.waitForLoadState("load");
      // Open the mobile menu when present, so client-side UI is exercised too.
      const toggle = page.getByRole("button", { name: "Abrir menu" });
      if (await toggle.isVisible()) await toggle.click();
      await page.waitForTimeout(1500);
      expect(violations).toEqual([]);
    });
  }
});
