// The Office Plant's Next Victim — a one-line resignation letter.
//
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
// and validates it first. Node 22+, stdlib only.
//
// Validation mirrors the competition gate: the text must be 1-140
// characters, exactly one line, not blank, and free of carriage returns.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I resign, effective immediately: the office plant outlived my last three managers, and I refuse to be its next victim.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} characters, must be 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.includes("\r") || text.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

validateEntry(ENTRY);

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outFile}`);
