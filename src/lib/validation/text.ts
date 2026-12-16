/**
 * Text normalization for form input. Applied on the server before length
 * checks, so limits count what is actually sent by e-mail.
 */

// Code points removed from every field: C0/C1 control characters (except TAB
// and LF), plus zero-width and bidi-override characters used to disguise
// text. Written as numbers so the source itself stays plain ASCII.
const STRIPPED_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x00, 0x08],
  [0x0b, 0x1f],
  [0x7f, 0x9f],
  [0x200b, 0x200f],
  [0x202a, 0x202e],
  [0x2060, 0x2064],
  [0xfeff, 0xfeff],
];

function stripInvisible(value: string): string {
  let result = "";
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0;
    if (!STRIPPED_RANGES.some(([from, to]) => code >= from && code <= to)) result += char;
  }
  return result;
}

/** One-line field (name, e-mail, organization): no line breaks, single spaces. */
export function normalizeLine(value: string): string {
  return stripInvisible(value.normalize("NFC").replace(/\r\n?|\n/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/** Multi-line field (message): keeps paragraphs, at most one blank line in a row. */
export function normalizeMultiline(value: string): string {
  return stripInvisible(value.normalize("NFC").replace(/\r\n?/g, "\n"))
    .replace(/[^\S\n]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
