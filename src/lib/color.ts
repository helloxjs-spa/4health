/**
 * Colour helpers (WCAG 2.x formulas). Used to pick readable text over a
 * sponsor's brand colours, which are only known from content data.
 */

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

export function isHexColor(value: string): boolean {
  return HEX.test(value);
}

function channels(hex: string): [number, number, number] {
  if (!isHexColor(hex)) throw new Error(`Invalid hex colour: ${hex}`);
  let digits = hex.slice(1);
  // "#abc" → "aabbcc"
  if (digits.length === 3) digits = digits.replace(/./g, (d) => d + d);
  return [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16)) as [number, number, number];
}

/** WCAG relative luminance, 0 (black) to 1 (white). */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two colours, 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** Text colours of the site's dark and light tones (globals.css). */
export const LIGHT_TEXT = "#ffffff";
export const DARK_TEXT = "#0b1626";

/**
 * Which text reads better over a background made of these colours: the one
 * whose worst contrast against any of them is highest.
 */
export function textToneFor(colors: ReadonlyArray<string>): "light" | "dark" {
  const worst = (text: string) => Math.min(...colors.map((color) => contrastRatio(text, color)));
  return worst(LIGHT_TEXT) >= worst(DARK_TEXT) ? "light" : "dark";
}
