import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One fixed sentence: a brutally honest, slightly unpopular truth about
// everyday life on the internet. It is a constant, never random and never
// generated at runtime, so both grader runs write the same bytes.
const SENTENCE =
  "Nobody actually reads the group chat, they just scroll until their own name appears.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Enforce it here so a bad line can never ship.
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (SENTENCE.split(/[.!?]/).filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the judge reads exactly the bytes written.
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(SENTENCE);
