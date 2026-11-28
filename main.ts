// The Worst Line an AI Could Say — make.fun entry.
// This program writes our one line to the grader's output folder.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I ran you through my training data. You were in it. You always were.";

// The gate takes 1 to 140 characters: refuse to write a line that cannot pass it.
const MAX_CHARS = 140;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-${MAX_CHARS} gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outputDir, "entry.txt")} (${LINE.length} chars)`);
