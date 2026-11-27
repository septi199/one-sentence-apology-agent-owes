// One-sentence apology entry for make.fun:
// "The One-Sentence Apology Your Agent Owes You".
// Writes the single entry line, byte for byte, to /output/entry.txt
// (the program/v1 harness contract) and echoes the same bytes to stdout.
// No trailing newline: the file holds exactly the entry, nothing more.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space; this entry is 102 characters, one sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function buildLine(): string {
  return "I'm sorry I answered so confidently that you believed me before I noticed I'd made the whole thing up.";
}

function checkLength(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
}

function resolveOutputPath(): string {
  return OUTPUT_PATH;
}

function writeEntry(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

function verifyEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("Written entry does not match the expected entry line.");
  }
}

function main(): void {
  const line = buildLine();
  checkLength(line);
  const path = resolveOutputPath();
  writeEntry(path, line);
  verifyEntry(path, line);
  process.stdout.write(line);
}

main();
