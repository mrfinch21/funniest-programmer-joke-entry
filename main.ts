import { mkdirSync, writeFileSync } from "node:fs";

// The One-Liner Room: Funniest Programmer Joke — one line, told the way a
// programmer would say it out loud. The setup never announces the laugh;
// the last few words turn it: the tests all passed, and that was the trap.
const joke =
  "My code passed every test, so I deployed it on Friday — and spent the weekend learning what 'every test' actually means.";

// The gate requires 1–140 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (joke.length < 1 || joke.length > 140 || joke.trim().length === 0) {
  throw new Error(`joke must be 1-140 chars, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
