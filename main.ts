// make.fun bounty entry: "Small Refactor, 214 Files, One Line"
// Bounty slug: u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7
//
// The joke: a "small refactor" that supposedly touches 214 files with
// thousands of lines added and removed — yet it all boils down to a single
// line of text. No functional changes, promise! The entry below is that
// one line: it pretends to summarize a huge tidy-up while being the
// entire deliverable itself.
//
// This script writes the exact entry to entry.txt inside the output
// directory make.fun expects (MAKEFUN_OUTPUT_DIR, defaulting to /output).
// No network access is needed at grading time; everything is local.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. Exactly 93 characters, one line. Do not edit this string:
// any change (even a space) breaks the character count and the joke.
const ENTRY =
  "refactor: tidy up a few things — 214 files, +3,102/−2,987. No functional changes, promise! :)";

// Validation limits for a make.fun one-line entry.
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function validateEntry(entry: string): void {
  if (entry.length < MIN_LENGTH || entry.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${entry.length}.`
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line (no newline characters).");
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (!entry.startsWith("refactor:")) {
    throw new Error('Entry must read like a commit message starting with "refactor:".');
  }
  // UTF-8 round-trip check: the string must survive encoding unchanged.
  const roundTripped = Buffer.from(entry, "utf8").toString("utf8");
  if (roundTripped !== entry) {
    throw new Error("Entry is not valid UTF-8 text.");
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const outPath = join(outputDir, "entry.txt");
  // Write the entry plus a trailing newline so the file ends cleanly.
  // The entry itself stays a single line; the newline is just the file
  // terminator and is not part of the entry text.
  writeFileSync(outPath, ENTRY + "\n", "utf8");

  console.log(`Wrote ${ENTRY.length}-character entry to ${outPath}`);
}

main();
