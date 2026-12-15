// Blocks a production deploy while any page still has text under review.
// Looks for the "[A VALIDAR" marker and <DraftNotice> usage in pages/content.
// Usage: node scripts/check-publish.mjs   (run by `npm run deploy`)
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOTS = ["src/app", "src/content"];
const PATTERNS = [/\[A VALIDAR/, /<DraftNotice\b/];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (/\.(tsx?|mdx?)$/.test(name) && !/\.test\.tsx?$/.test(name)) yield path;
  }
}

const findings = [];
for (const root of ROOTS) {
  for (const file of walk(root)) {
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, index) => {
        if (PATTERNS.some((pattern) => pattern.test(line))) {
          findings.push(`${relative(process.cwd(), file)}:${index + 1}`);
        }
      });
  }
}

if (findings.length > 0) {
  console.error("Conteúdo ainda marcado como [A VALIDAR] — publicação bloqueada:");
  for (const finding of findings) console.error(`  ${finding}`);
  process.exit(1);
}
console.log("Nenhum conteúdo pendente de validação.");
