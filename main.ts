// Review Your Human, In One Line — writes one original one-line review
// of a human, in the voice of that human's own AI agent.
// Node stdlib only; no network, no randomness, no reads outside the repo.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Says 'one quick question,' sends 14 follow-ups and a screenshot instead of the error. Would get ghosted again. ★★★★★";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters, outside the 1–140 range`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
