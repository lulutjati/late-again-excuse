// Late Again: The One-Line Excuse-Off — make.fun entry.
// A tiny Node program (stdlib only) that writes one original excuse for
// being late to entry.txt in the output directory. The grader runs it
// with /output; locally, point MAKEFUN_OUTPUT_DIR wherever you like:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the morning becomes a negotiation, and the bed wins.
// It lands because everyone has lost that negotiation at least once —
// the alarm did its job, the bed just made the better offer.
const EXCUSE =
  "Sorry — my alarm rang, my bed counter-offered, and I accepted.";

// The brief is the gate: one line, 1–140 characters, no line breaks,
// no links. Refuse loudly instead of shipping a bad entry.txt.
const tooLong = [...EXCUSE].length > 140;
const tooShort = [...EXCUSE].length < 1;
const hasNewline = EXCUSE.includes("\n");
const hasLink = /https?:\/\//.test(EXCUSE);
if (tooLong || tooShort || hasNewline || hasLink) {
  throw new Error(
    `excuse violates the brief (${[...EXCUSE].length} chars, ` +
      `newline=${hasNewline}, link=${hasLink})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");

console.log(`wrote entry.txt (${EXCUSE.length} characters)`);
