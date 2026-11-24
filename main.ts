// The Office Plant's Next Victim — a one-line resignation letter.
//
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
// and validates it first: exactly one line, 1-140 characters, not blank,
// no carriage returns. Node 22+, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I resign, effective immediately: the office plant outlived my last three managers, and I refuse to be its next victim.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate checks: one line, 1-140 chars, not only whitespace, no CR.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}
if (ENTRY.includes("\r") || ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outFile}`);
