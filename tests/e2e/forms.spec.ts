import { expect, type Page, test } from "@playwright/test";

/**
 * Forms run end to end against `next start` with MAIL_TRANSPORT=log (nothing
 * is delivered) and Cloudflare's Turnstile test keys (always pass), as set in
 * playwright.config.ts. Rate limit: 5 submissions per minute per form, so keep
 * the number of submitting tests per form at or below that across projects.
 */

async function waitForTurnstile(page: Page, formId: string) {
  await expect(page.locator(`#${formId} input[name="cf-turnstile-response"]`)).toHaveValue(/.+/, {
    timeout: 20_000,
  });
}

for (const [route, formId] of [
  ["/contato", "form-contato"],
  ["/seja-parceiro", "form-parceria"],
] as const) {
  test(`${route}: Turnstile completes without CSP violations`, async ({ page }) => {
    const violations: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error" && /Content Security Policy/i.test(message.text())) {
        violations.push(message.text());
      }
    });
    await page.goto(route);
    // A token proves the widget loaded and ran (its iframe is in a closed shadow root).
    await waitForTurnstile(page, formId);
    expect(violations).toEqual([]);
  });
}

test.describe("contact form", () => {
  test("has labeled fields, consent with privacy link and a hidden honeypot", async ({ page }) => {
    await page.goto("/contato");
    const form = page.getByRole("form", { name: "Formulário de contato" });
    await expect(form.getByLabel("Nome")).toHaveAttribute("required", "");
    await expect(form.getByLabel("E-mail")).toHaveAttribute("type", "email");
    await expect(form.getByLabel("Organização")).not.toHaveAttribute("required", "");
    await expect(form.getByRole("checkbox")).toHaveAttribute("required", "");
    await expect(form.getByRole("link", { name: "Política de Privacidade" })).toHaveAttribute(
      "href",
      "/privacidade",
    );
    // No phone, CPF or health fields.
    await expect(form.locator('input[type="tel"]')).toHaveCount(0);
    // Honeypot: present for bots, invisible and unreachable for people.
    const honeypot = form.locator('input[name="website"]');
    await expect(honeypot).toHaveAttribute("tabindex", "-1");
    await expect(honeypot).not.toBeInViewport();
  });

  test("sends a valid message and resets the form", async ({ page }) => {
    await page.goto("/contato");
    const form = page.getByRole("form", { name: "Formulário de contato" });
    await form.getByLabel("Nome").fill("Maria Silva");
    await form.getByLabel("E-mail").fill("maria@hospital.org.br");
    await form.getByLabel("Mensagem").fill("Gostaria de saber mais sobre os próximos encontros.");
    await form.getByRole("checkbox").check();
    await waitForTurnstile(page, "form-contato");
    await form.getByRole("button", { name: "Enviar mensagem" }).click();

    await expect(form.getByText("Mensagem enviada.", { exact: false })).toBeVisible();
    await expect(form.getByLabel("Nome")).toHaveValue("");
  });
});

test.describe("partner form", () => {
  test("validates on the server, keeps what was typed and focuses the first error", async ({ page }) => {
    await page.goto("/seja-parceiro");
    const form = page.getByRole("form", { name: "Formulário de parceria" });
    // Skip browser validation to exercise the server schema.
    await form.evaluate((element) => {
      (element as HTMLFormElement).noValidate = true;
    });
    await form.getByLabel("Nome").fill("João Souza");
    await form.getByLabel("E-mail").fill("joao@");
    await waitForTurnstile(page, "form-parceria");
    await form.getByRole("button", { name: "Enviar interesse" }).click();

    await expect(form.getByText("Revise os campos destacados")).toBeVisible();
    const email = form.getByLabel("E-mail");
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toBeFocused();
    await expect(form.getByText("Informe um e-mail válido.")).toBeVisible();
    await expect(form.getByText("É preciso concordar com a Política de Privacidade")).toBeVisible();
    await expect(form.getByLabel("Nome")).toHaveValue("João Souza");
  });

  test("sends a partnership request", async ({ page }) => {
    await page.goto("/seja-parceiro");
    const form = page.getByRole("form", { name: "Formulário de parceria" });
    await form.getByLabel("Nome").fill("João Souza");
    await form.getByLabel("E-mail").fill("joao@empresa.com.br");
    await form.getByLabel("Organização").fill("Empresa X");
    await form.getByLabel("Tipo de parceria").selectOption({ label: "Patrocinador" });
    await form.getByRole("checkbox").check();
    await waitForTurnstile(page, "form-parceria");
    await form.getByRole("button", { name: "Enviar interesse" }).click();

    await expect(form.getByText("Recebemos seu interesse.", { exact: false })).toBeVisible();
    // Never an automatic price list or media kit on screen.
    await expect(page.locator("main")).not.toContainText("R$");
  });
});
