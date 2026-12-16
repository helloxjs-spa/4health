import { describe, expect, it } from "vitest";

import { normalizeLine, normalizeMultiline } from "./text";

// Built from code points so this file contains no invisible characters.
const NUL = String.fromCodePoint(0x00);
const BELL = String.fromCodePoint(0x07);
const ZERO_WIDTH_SPACE = String.fromCodePoint(0x200b);
const RIGHT_TO_LEFT_OVERRIDE = String.fromCodePoint(0x202e);
const COMBINING_TILDE = String.fromCodePoint(0x0303);

describe("normalizeLine", () => {
  it("trims, collapses spaces and removes line breaks", () => {
    expect(normalizeLine("  Maria \r\n  da\tSilva  ")).toBe("Maria da Silva");
  });

  it("removes control, zero-width and bidi-override characters", () => {
    expect(normalizeLine(`Ana${NUL}${ZERO_WIDTH_SPACE}${RIGHT_TO_LEFT_OVERRIDE}${BELL} Souza`)).toBe(
      "Ana Souza",
    );
  });

  it("normalizes to NFC", () => {
    expect(normalizeLine(`Joa${COMBINING_TILDE}o`)).toBe("João");
  });
});

describe("normalizeMultiline", () => {
  it("keeps paragraphs but caps blank lines", () => {
    expect(normalizeMultiline("Olá,\r\n\r\n\r\n\r\n  tudo bem?  \n")).toBe("Olá,\n\ntudo bem?");
  });

  it("collapses inner spaces without joining lines", () => {
    expect(normalizeMultiline("linha   um\nlinha\t\tdois")).toBe("linha um\nlinha dois");
  });
});
