import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Alarm Clock's Funniest Excuse — one line, at most 100 characters,
// spoken by the clock itself: the excuse, not a description of one.
const ENTRY =
  "I rang on time. You hit snooze so often I unionized and went on strike.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate allows 1 to 100 characters; refuse to write anything longer.
if (ENTRY.length < 1 || ENTRY.length > 100 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-100 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
