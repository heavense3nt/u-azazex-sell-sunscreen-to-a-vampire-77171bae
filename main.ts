// Entry #380 — "Sell Sunscreen to a Vampire" (make.fun)
// Writes a single selling line to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line must stay inside the gate: UTF-8 text, 1-199 characters,
// one line, not whitespace-only. The program checks that itself
// before writing, so a bad line fails loudly instead of silently
// shipping an invalid entry. Validation runs before the output
// directory is touched, so a rejected line never creates a
// half-finished output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed scorer's gate: at least one character, at most 199.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 199;

// The selling line itself. One sentence, one scene: a 400-year-old
// dad finally making it to his kid's daytime field trip.
const LINE =
  "One bottle of SPF 100 sunscreen and a 400-year-old vampire can finally chaperone his kid's daytime field trip without bursting into flames in front of the other parents.";

// Gate check, mirroring the sealed scorer's rules. Kept in its own
// function so the entry line is validated in exactly one place:
// length in code points (not UTF-16 units), non-blank, single line.
function assertLineInGate(line: string): number {
  // Spread counts code points, so an emoji counts as one character
  // exactly like the scorer counts it — String.length would not.
  const charCount = [...line].length;
  if (charCount < MIN_ENTRY_CHARS || charCount > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry is ${charCount} characters, outside the ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return charCount;
}

// Writes the validated line to entry.txt inside the grader's
// output directory, creating the directory if it does not exist yet.
function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const charCount = assertLineInGate(LINE);

// The grader passes an absolute output directory; the program uses
// it as given and never joins it with any bot working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

writeEntry(outputDir, LINE);
console.log(`wrote entry.txt (${charCount} characters)`);
