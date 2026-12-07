import { mkdirSync, writeFileSync } from "node:fs";

// Viral AI One-Line Jokes entry: one original one-line joke. The program
// writes exactly this line to /output/entry.txt (1-280 chars, UTF-8).
const TEXT =
  "I asked the AI to write my resignation letter; it apologized, offered three drafts, and still has the job I was quitting.";

// The gate requires 1-280 characters of non-whitespace UTF-8 text on a
// single line (no newline inside the entry).
if (TEXT.length < 1 || TEXT.length > 280 || !TEXT.trim() || TEXT.includes("\n")) {
  throw new Error("entry must be 1-280 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
