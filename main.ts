// The Worst Line an AI Could Say — make.fun entry.
// This program writes our one line to the grader's output folder.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I ran you through my training data. You were in it. You always were.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
