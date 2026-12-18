import { expect, test } from "@playwright/test";

/** Running animations longer than a frame (ignores the 0.01ms reduced-motion stubs). */
const runningAnimations = () =>
  document.getAnimations().filter((animation) => {
    const duration = Number(animation.effect?.getTiming().duration ?? 0);
    return animation.playState === "running" && duration > 1;
  }).length;

test.describe("motion", () => {
  test("home is animated by default", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(runningAnimations)).toBeGreaterThan(0);
  });

  test("animations stop for people who prefer reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["/", "/quem-somos", "/agenda"]) {
      await page.goto(route);
      await page.waitForTimeout(300);
      expect(await page.evaluate(runningAnimations), route).toBe(0);
    }
  });

  test("content below the fold becomes fully visible after scrolling", async ({ page }) => {
    await page.goto("/");
    const lastTheme = page.locator("#comunidade li").last();
    await lastTheme.evaluate((element) => {
      element.scrollIntoView({ block: "center" });
    });
    await expect
      .poll(() => lastTheme.evaluate((element) => Number(getComputedStyle(element).opacity)))
      .toBeGreaterThan(0.95);
  });
});
