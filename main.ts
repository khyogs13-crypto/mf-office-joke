import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original office one-liner, written for The Office One-Liner Open.
// The joke is a single fixed string: the program is deterministic by design,
// so every run writes exactly the same text to /output/entry.txt.
const JOKE =
  "I told my manager I was blocked, so he scheduled a meeting to unblock me. Now I'm in a meeting about being blocked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
