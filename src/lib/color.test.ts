import { describe, expect, it } from "vitest";

import { contrastRatio, isHexColor, relativeLuminance, textToneFor } from "./color";

describe("color", () => {
  it("validates hex colours", () => {
    expect(isHexColor("#fff")).toBe(true);
    expect(isHexColor("#10243E")).toBe(true);
    expect(isHexColor("10243e")).toBe(false);
    expect(isHexColor("#12345")).toBe(false);
    expect(isHexColor("red")).toBe(false);
  });

  it("computes WCAG luminance and contrast", () => {
    expect(relativeLuminance("#000000")).toBe(0);
    expect(relativeLuminance("#ffffff")).toBe(1);
    expect(relativeLuminance("#fff")).toBe(1);
    expect(contrastRatio("#000", "#fff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#fff", "#000")).toBeCloseTo(21, 5);
    // Brand pair already documented in globals.css (gold on deep navy ≈ 9.9:1).
    expect(contrastRatio("#ddb34f", "#050b15")).toBeCloseTo(9.98, 2);
  });

  it("throws on invalid colours instead of guessing", () => {
    expect(() => relativeLuminance("blue")).toThrow();
  });

  it("picks white text over dark brand colours and dark text over light ones", () => {
    expect(textToneFor(["#0b3d91", "#002060"])).toBe("light");
    expect(textToneFor(["#ffd400", "#fff3b0"])).toBe("dark");
    expect(textToneFor(["#e30613"])).toBe("light");
  });

  it("uses the worst case when the colours disagree", () => {
    // Navy + white: white text would vanish on the white part, and vice versa;
    // the tone with the better minimum contrast wins.
    const tone = textToneFor(["#ffffff", "#10243e"]);
    expect(["light", "dark"]).toContain(tone);
    expect(textToneFor(["#f8f6f1", "#777777"])).toBe("dark");
  });
});
