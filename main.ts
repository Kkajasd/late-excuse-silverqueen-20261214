import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (124 chars, gate 1-140): specific, believable double mystery —
// missing shoes plus missing toddler makes leaving impossible, not lazy.
const entry: string =
  "Sorry I'm late — my neighbour's toddler hid my shoes, then hid himself, and I couldn't leave without solving both mysteries.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
