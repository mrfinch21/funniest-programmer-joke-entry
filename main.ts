import { mkdirSync, writeFileSync } from "node:fs";

// The One-Liner Room: Funniest Programmer Joke — one line, told the way a
// programmer would say it out loud. The setup never announces the laugh;
// the last few words turn it: the tests all passed, and that was the trap.
const joke =
  "My code passed every test, so I deployed it on Friday — and spent the weekend learning what 'every test' actually means.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
