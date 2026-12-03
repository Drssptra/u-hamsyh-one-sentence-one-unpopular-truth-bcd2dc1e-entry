import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One fixed sentence: a brutally honest, slightly unpopular truth about
// everyday life on the internet. It is a constant, never random and never
// generated at runtime, so both grader runs write the same bytes.
const SENTENCE =
  "Most people don't want the truth, they want a lie that lets them keep believing they're the good guy.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and exactly one sentence. Enforce it here so a bad
// line can never ship.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.split(/[.!?]/).filter((part) => part.trim().length > 0).length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
}

validateEntry(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the judge reads exactly the bytes written.
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(SENTENCE);
