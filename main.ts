// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The connection is not merely slow, it is stuck in paperwork: one
// unexpected label for the speed, then a short note whose last word
// turns the loading bar into an applicant waiting on approval.
const word = "Bureaucratic";
const note = "even the loading bar needs a permit";
const entry = `${word} — ${note}.`;

if (/\s/.test(word)) {
  throw new Error("the speed must be captured in exactly one word");
}
const noteWords = note.trim().split(/\s+/).length;
if (noteWords > 8) {
  throw new Error(`note must be at most 8 words, got ${noteWords}`);
}
if ([...note].length > 100) {
  throw new Error(`note must be at most 100 characters, got ${[...note].length}`);
}
const length = [...entry].length;
if (length < 1 || length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${length}`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${length}-character entry to ${join(outDir, "entry.txt")}`);
