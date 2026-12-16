import { expect, test } from "@playwright/test";

test.describe("layout base", () => {
  test("skip link moves focus to the main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main#conteudo")).toBeFocused();
  });

  test("footer carries the mandatory items", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(footer.getByText("Uma empresa do Grupo EDASI")).toBeVisible();
    await expect(footer.getByAltText("Grupo EDASI")).toBeVisible();
    await expect(footer.getByRole("link", { name: /Grupo EDASI/ })).toHaveAttribute(
      "href",
      "https://institutoedasi.com.br/",
    );
    // Social networks are listed but have no link until profile URLs exist.
    const social = footer.getByRole("list", { name: "Redes sociais" });
    await expect(social).toContainText("LinkedIn");
    await expect(social).toContainText("Instagram");
    await expect(social.getByRole("link")).toHaveCount(0);
    await expect(
      footer.getByText("Conectando pessoas, conhecimento e inovação para transformar a saúde."),
    ).toBeVisible();
    await expect(footer.getByRole("link", { name: "contato@4healthedasi.com" })).toHaveAttribute(
      "href",
      "mailto:contato@4healthedasi.com",
    );
    await expect(footer.getByRole("link", { name: "Política de Privacidade" })).toHaveAttribute(
      "href",
      "/privacidade",
    );
    await expect(footer.getByRole("link", { name: "Termos de Uso" })).toHaveAttribute("href", "/termos");
    await expect(footer).toContainText("Todos os direitos reservados.");
    // Legal name / CNPJ must NOT appear in the footer.
    await expect(footer).not.toContainText("CNPJ");
    await expect(footer).not.toContainText("LTDA", { ignoreCase: true });
  });

  test("external links open safely in a new tab", async ({ page }) => {
    await page.goto("/");
    const external = page.locator('a[target="_blank"]');
    const count = await external.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(external.nth(i)).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  test("floating WhatsApp button uses the approved number and message", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("link", { name: /Conversar com a 4Health pelo WhatsApp/ });
    await expect(button).toBeVisible();
    const href = await button.getAttribute("href");
    const url = new URL(href ?? "");
    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/5511954203449");
    expect(url.searchParams.get("text")).toBe(
      "Gostaria de mais informações sobre o evento e sobre a 4Health",
    );
  });

  test("unknown routes return 404 with a helpful page", async ({ page }) => {
    const response = await page.goto("/rota-que-nao-existe");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Página não encontrada" })).toBeVisible();
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens, lists every page in order and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Abrir menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    const closeToggle = page.getByRole("button", { name: "Fechar menu" });
    await expect(closeToggle).toHaveAttribute("aria-expanded", "true");

    const menu = page.locator("#menu-mobile");
    // Conhecimento stays hidden until it has validated content.
    await expect(menu.getByRole("link")).toHaveText([
      "Início",
      "Quem somos",
      "Nossas iniciativas",
      "Agenda",
      "Seja um parceiro",
      "Contato",
    ]);
    await expect(menu.getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Abrir menu" })).toBeFocused();
  });

  test("navigating closes the menu and marks the current page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await page.locator("#menu-mobile").getByRole("link", { name: "Quem somos" }).click();
    await expect(page).toHaveURL(/\/quem-somos$/);
    await expect(page.locator("#menu-mobile")).toBeHidden();
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await expect(page.locator("#menu-mobile").getByRole("link", { name: "Quem somos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});

test.describe("desktop navigation", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("shows the main links and the partner call to action", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Principal" });
    await expect(nav.getByRole("link", { name: "Seja um parceiro" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Agenda" })).toHaveAttribute("href", "/agenda");
    await expect(nav.getByRole("link", { name: "Conhecimento" })).toHaveCount(0);
    await expect(nav.getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("button", { name: "Abrir menu" })).toBeHidden();
  });
});
