// Gold or Bitcoin: One Line, One Year Out — make.fun bounty entry.
// Writes one line (1 to 140 characters) naming the better store of value
// a year from today to entry.txt in the output directory, where the
// bounty gate and judge read it.

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARACTERS = 140;

// The pick is Bitcoin, on supply elasticity: its issuance runs under
// 1% a year on a fixed schedule and cannot expand when price rises,
// while gold's supply answers price through mining and recycling. The
// line faces Bitcoin's main risk head-on — volatility — and prices it
// as a toll on the way rather than the verdict on a one-year hold.
const LINE =
  "Bitcoin stores value better in a year: issuance under 1% can't answer price like gold mining can; volatility is the toll, not the verdict.";

function validateLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  for (const character of line) {
    const code = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
  const characters = [...line].length;
  if (characters < 1 || characters > MAX_CHARACTERS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
}

function main(): void {
  validateLine(LINE);

  // The output directory already exists (the grader mounts it); this
  // program never creates, deletes, or recreates it.
  const bytes = Buffer.from(LINE, "utf8");
  writeFileSync(OUTPUT_PATH, bytes);

  const written = readFileSync(OUTPUT_PATH);
  if (!written.equals(bytes)) {
    throw new Error("read-back check failed: output bytes differ");
  }
  validateLine(written.toString("utf8"));

  console.log(
    `wrote ${[...LINE].length} characters (${bytes.length} bytes) to ${OUTPUT_PATH}`,
  );
}

main();
