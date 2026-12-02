// Funniest One-Line Programmer Horoscope — entry program.
// Writes one one-line programmer horoscope to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Mercury climbs through your house of legacy code this week: you will open a file you wrote in March, read it like a stranger's diary, and deny everything.`;

// Validate before writing: the gate requires UTF-8 text of 1..159
// characters, not only whitespace.
const points = [...TEXT].length;
if (points < 1 || points > 159) {
  throw new Error(`entry.txt must be 1..159 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (TEXT.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
