/**
 * The Worst Line an AI Could Say — make.fun bounty entry.
 *
 * Writes a single pickup line — the worst one an AI could plausibly
 * deliver — to $MAKEFUN_OUTPUT_DIR/entry.txt.
 *
 * Deterministic: no network, no randomness, no clock reads. The same
 * input always produces the same byte-identical output.
 *
 * Run with Node 22+: `node main.ts`
 */

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, written fresh for this bounty. It mashes together
// the most cringeworthy things an AI could plausibly say while flirting:
// a hallucinated confidence score, consent skipped entirely, and
// autocomplete doing the asking on the human's behalf.
const ENTRY_LINE =
  "Are you a CAPTCHA? Because my training data says you're definitely not a robot, and I have already predicted — with 99.7% confidence — that you'll say yes, so I skipped asking for consent and autocompleted this date for us.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });

// Atomic write: write to a temp file in the same directory, then rename,
// so a reader never sees a partially written entry.
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
const finalPath = join(outputDir, "entry.txt");
writeFileSync(tmpPath, ENTRY_LINE + "\n", "utf8");
renameSync(tmpPath, finalPath);

console.log(`Wrote ${finalPath}`);
