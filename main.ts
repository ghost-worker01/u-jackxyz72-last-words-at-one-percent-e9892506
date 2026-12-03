// u-jackxyz72-last-words-at-one-percent-e9892506: Last Words at One Percent — make.fun entry (program/v1, Node 22).
// The last words of a phone battery at 1%, the final thing it says to its owner before the screen goes black.
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I held 1% through your breakup, your apology, and your 3 a.m. 'u up?' — and you spent my last breath checking if he read it.";

// Gate: the entry must be 1-200 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
