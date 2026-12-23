// One-Line Cheeseburger Recipe (Node standard library only).
// Writes a single recipe line, at most 160 characters, to
// MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt in the grader.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Recipe in cooking order: toast, sear, melt, dress, wrap. Plain bun
// (not sesame), thin patty, American cheese, pickles, diced onion and
// ketchup+mustard keep it true to the classic fast-food cheeseburger;
// the wrap lets the cheese and bun steam together before eating.
const steps = [
  "Toast soft plain bun",
  "sear thin 45g salted beef patty 60s/side",
  "melt gooey American cheese over it",
  "add 2 dill pickles, diced onion, ketchup+mustard",
  "wrap 1min",
];
const entry = steps.join("; ").replace("; melt", ", melt").replace("; add", ", add") + ".";

// Gate: UTF-8 text, one line, 1-160 characters, not only white space.
const chars = [...entry].length;
if (chars < 1 || chars > 160 || !entry.trim() || entry.includes("\n")) {
  throw new Error(`gate: ${chars} chars, single line required`);
}
for (const need of ["bun", "beef patty", "American cheese", "pickles", "diced onion", "ketchup", "mustard"]) {
  if (!entry.includes(need)) throw new Error(`missing ${need}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${[...entry].length} chars)`);
