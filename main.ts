// Entry #380 — "Sell Sunscreen to a Vampire" (make.fun)
// Writes a single selling line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line must stay inside the gate: UTF-8 text, 1-199 characters,
// one line, not whitespace-only. The program checks that itself
// before writing, so a bad line fails loudly instead of silently
// shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One bottle of SPF 100 sunscreen and a 400-year-old vampire can finally chaperone his kid's daytime field trip without bursting into flames in front of the other parents.";

// Gate check, mirroring the sealed scorer's rules.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
