#!/usr/bin/env node
/**
 * Copy and icon lint for studio.sammii.dev. No dependencies: it reads every file under src/ and fails on
 *  - no-em-dash: em or en dashes (typed or as HTML entities). House style uses a colon, comma or full stop.
 *  - use-lucide-icon: arrows, ticks, chevrons and guillemets typed into code or as entities. Icons are
 *    lucide-react components, which render the same in every font and size with the text.
 * Exit 1 on any violation.
 *
 * A line can opt out of one check with a trailing comment naming it and a reason:
 *   const sep = "»"; // lint-allow icon: matches the App Store's own breadcrumb
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (["node_modules", ".next", "out"].includes(f)) return [];
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Uncommitted contact-form work in the main checkout rewrites these two files; they are skipped until it lands,
// then this list should be emptied and their dashes fixed there.
const PENDING = new Set([join("src", "app", "api", "contact", "route.ts"), join("src", "components", "ContactForm.tsx")]);
const files = walk(join(root, "src"))
  .filter((f) => /\.(tsx?|mjs|css|md)$/.test(f))
  .filter((f) => !PENDING.has(relative(root, f)));
const problems = [];
const report = (file, n, rule, line) => problems.push(`${relative(root, file)}:${n}  ${rule}  ${line.trim().slice(0, 120)}`);
const allowed = (line, rule) => new RegExp(`lint-allow ${rule}\\b`).test(line);

const DASH = /[–—]|&(mdash|ndash);|\\u201[34]/;
const GLYPH = /[←-⇿✓✔✕✖›‹»«▶▸▾]|&(rarr|larr|uarr|darr|harr|nearr|searr|raquo|laquo|rsaquo|lsaquo|check);/;

for (const file of files) {
  const isCode = /\.(tsx?|mjs)$/.test(file);
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (DASH.test(line) && !allowed(line, "em-dash")) report(file, i + 1, "no-em-dash", line);
      if (isCode && GLYPH.test(line) && !allowed(line, "icon")) report(file, i + 1, "use-lucide-icon", line);
    });
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} copy lint problem(s). Use a colon, comma or full stop for dashes, and lucide-react for icons.`);
  process.exit(1);
}
console.log(`copy lint: ${files.length} files, 0 problems`);
