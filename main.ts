// Late Again: The One-Line Excuse-Off — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse flips cause and effect: the narrator did everything right
// and still lost to a traffic jam that somehow got a head start. The
// absurd image (a traffic jam "leaving early") lands on first read, and
// it is the kind of thing a real late person would actually say while
// walking in through the door.
const SENTENCE =
  'Sorry — I left early, but the traffic jam left earlier.';

// The gate is the brief itself: one sentence, 1 to 140 characters, no line
// breaks, no links, no wallet addresses. Fail loudly here rather than
// shipping a bad entry.txt.
if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 140 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
