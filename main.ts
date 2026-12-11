import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Resolve a directory through the full env-var chain: the canonical
// MAKEFUN_ name first, then the short name, then the literal fallback.
// An empty or whitespace-only variable counts as unset and falls through.
function pickDir(canonical: string, short: string, fallback: string): string {
  for (const name of [canonical, short]) {
    const value = process.env[name];
    if (value !== undefined && value.trim() !== "") return value.trim();
  }
  return fallback;
}

const outputDir = pickDir("MAKEFUN_OUTPUT_DIR", "OUTPUT_DIR", "/output");
const inputDir = pickDir("MAKEFUN_INPUT_DIR", "INPUT_DIR", "/input");
void inputDir; // The task supplies no input data; the dir is resolved, not used.

const line =
  "Restart required to install updates. Your 40 unsaved tabs, including the essay due at midnight, will be sacrificed to a security patch nobody asked for.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
