import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The competition asks for one original line: a robot band name plus a
// one-line pitch. The line is kept short (140 characters max) so it fits
// any one-liner limit the judges apply.
const MAX_CHARS = 140;

const LINE =
  "The Ctrl+Alt+Defeats: a robot band whose lead singer bluescreens mid-ballad and whose only encore is a factory reset.";

// Count by code point, not UTF-16 code unit, so a line with astral-plane
// characters (emoji, some punctuation) is measured the way a judge counts
// it. Also reject leading/trailing whitespace: the file must hold exactly
// the line, nothing padded around it.
const charCount = [...LINE].length;

if (LINE.length === 0) {
  throw new Error("entry line must not be empty");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry line must not start or end with whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (charCount > MAX_CHARS) {
  throw new Error(
    `entry line is ${charCount} characters, over the ${MAX_CHARS}-character limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${charCount}-character entry to ${outPath}`);
