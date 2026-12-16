import { expect, test } from "@playwright/test";

import { PUBLIC_ROUTES } from "./routes";

test.describe("pages", () => {
  for (const route of PUBLIC_ROUTES.filter((r) => r !== "/rota-que-nao-existe")) {
    test(`${route} responds 200 with its own title`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(/4Health/);
    });
  }

  test("no internal link points to a missing page", async ({ page, request }) => {
    const hrefs = new Set<string>();
    for (const route of PUBLIC_ROUTES.filter((r) => r !== "/rota-que-nao-existe")) {
      await page.goto(route);
      for (const href of await page
        .locator('a[href^="/"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""))) {
        hrefs.add(href.split("#")[0] ?? href);
      }
    }
    for (const href of hrefs) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });

  test("home shows the approved positioning, without consultancy language", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "O futuro da saúde se constrói em conjunto.",
    );
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const forbidden of ["consultoria", "soluções", "fale sobre seu desafio"]) {
      expect(text, forbidden).not.toContain(forbidden);
    }
  });

  test("team shows the three members with photo and role", async ({ page }) => {
    await page.goto("/quem-somos");
    const team = page.locator("#equipe");
    for (const [name, role] of [
      ["Thays Ribeiro", "Co-founder e CEO do Grupo EDASI"],
      ["Rafael Malaquias", "Co-founder e Diretor Pedagógico do curso de APH"],
      ["Jhonatas Araújo", "Diretor Executivo"],
    ] as const) {
      await expect(team.getByText(name, { exact: true })).toBeVisible();
      await expect(team.getByText(role, { exact: true })).toBeVisible();
      await expect(team.getByAltText(`Foto de ${name}`)).toBeVisible();
    }
    // Photos are lazy-loaded: scroll to them and check they actually decoded.
    await team.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        team
          .locator("img")
          .evaluateAll((imgs) => imgs.every((img) => (img as HTMLImageElement).naturalWidth > 0)),
      )
      .toBe(true);
  });

  test("agenda shows the HAC meeting with only validated data", async ({ page }) => {
    await page.goto("/agenda");
    const card = page.getByRole("article", {
      name: "2º Encontro de Cibersegurança do Hospital Amaral Carvalho",
    });
    await expect(card).toBeVisible();
    await expect(card.locator('time[datetime="2027-03-20"]')).toHaveText("sábado, 20 de março de 2027");
    await expect(card).toContainText("Jaú/SP");
    // No registration link or sponsors until the team sends them.
    await expect(card.getByText("Inscrições em breve")).toBeVisible();
    await expect(card.getByRole("link", { name: /inscrição/i })).toHaveCount(0);
    await expect(card).not.toContainText("Patrocinadores");
    await expect(page.locator("main")).not.toContainText("R$");
  });

  test("partner page never shows sponsorship prices", async ({ page }) => {
    await page.goto("/seja-parceiro");
    await expect(page.locator("main")).not.toContainText("R$");
  });

  test("legal drafts are not indexable", async ({ page }) => {
    for (const route of ["/privacidade", "/termos"]) {
      await page.goto(route);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    }
  });
});
