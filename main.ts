// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single one-line 1-star review of Planet Earth to entry.txt.
// The review: a lifetime framed as a free trial, knees that start
// clicking at thirty, and a front desk that has never once answered.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: the free trial lasts eighty years, your knees start clicking at thirty, and the front desk has never answered a single prayer.";

const MIN_CHARS = 1;
const MAX_CHARS = 159;

function checkEntry(text) {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return chars;
}

function main() {
  checkEntry(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");

  // Read back what actually landed on disk: it must decode as valid
  // UTF-8 and match the intended line byte-for-byte, so a partial or
  // mangled write can never slip through as the entry.
  const onDisk = readFileSync(target);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(onDisk);
  if (decoded !== LINE) {
    throw new Error("entry.txt on disk does not match the intended line");
  }
  checkEntry(decoded);
}

main();
