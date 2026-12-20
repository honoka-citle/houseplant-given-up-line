// Entry for the make.fun bounty "One Line From a Houseplant That Has
// Given Up". One line, 146 of 160 characters: a plant that has made
// peace with neglect and conceded to the plastic fern.
// Writes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "I've accepted the dark corner, the dust, and being watered with " +
  "leftover cold tea. Tell the fake fern she's the strong one now — " +
  "I just live here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
