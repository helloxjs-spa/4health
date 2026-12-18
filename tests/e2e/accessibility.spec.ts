import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { PUBLIC_ROUTES } from "./routes";

for (const route of PUBLIC_ROUTES) {
  test(`${route} has no WCAG 2.x A/AA violations`, async ({ page }) => {
    // Reduced motion: axe measures contrast on the final state, not on text
    // caught halfway through a fade-in (animations are checked in motion.spec.ts).
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("h1")).toHaveCount(1);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
