import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Add each new route here as pages are built (Phase 3).
const ROUTES = ["/", "/rota-que-nao-existe"];

for (const route of ROUTES) {
  test(`${route} has no WCAG 2.x A/AA violations`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
