// Best Excuse Wins — Make.fun bounty entry.
// A program that writes exactly one excuse line for missing a deadline
// to /output/entry.txt. The excuse builds in three beats — the deadline
// moved, the laptop died — then turns: the only backup was a screenshot
// of the file, not the file.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The deadline moved, my laptop died, and my backup turned out to be a screenshot of the file, not the file.";

// The gate requires 1–140 characters of UTF-8 text, not only whitespace.
const MAX_ENTRY_CHARS = 140;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
