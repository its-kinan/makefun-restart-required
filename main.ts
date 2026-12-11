// makefun-restart-required: writes one brutally honest
// "Restart Required to Install Updates" popup line to entry.txt.
// Deterministic: no network, no clock, no randomness — same bytes every run.
// Output dir: $OUTPUT_DIR, falling back to /output (the grader's mount).
// Input dir: $INPUT_DIR, falling back to /input (this bounty ships no
// input data, so nothing is read from it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required. Your 40 unsaved tabs have already accepted on your behalf — right in the middle of the one paragraph that mattered.";

const inputDir = process.env.INPUT_DIR || "/input";
void inputDir; // No input data for this bounty; the dir is resolved, not read.

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
