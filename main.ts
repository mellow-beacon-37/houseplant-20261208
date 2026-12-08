// Your Houseplant's One-Line Review of You — make.fun bounty entry.
// Writes the plant's one-line performance review of its owner to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and prints it to stdout.
// Deterministic: no randomness, no network, no clock. Node 22, no deps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Annual review: waters me like a rumor, hides me behind the couch when guests visit, then brags I'm 'low-maintenance.' Two stars — I'd quit, but I'm literally rooted here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
process.stdout.write(LINE + "\n");
