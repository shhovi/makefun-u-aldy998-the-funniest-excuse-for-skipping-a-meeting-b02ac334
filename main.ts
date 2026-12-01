import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I can't make it — my houseplant filed a noise complaint against my alarm clock, and I'm the only witness.";

const charCount = [...excuse].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${charCount}`);
}
if (excuse.trim().length === 0) {
  throw new Error("excuse must not be only whitespace");
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);
