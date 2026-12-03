import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Midnight Toast Recipe Contest — one slice of bread, four pantry ingredients.
// Fixed string: deterministic output, no randomness, no time, no network.
const RECIPE = `Midnight Hot-Honey Butter Toast

Take one thick slice of white bread and butter it edge to edge — one tablespoon, no bare corners. Toast it in a toaster or a dry pan until the edges are deep gold and the butter bubbles into the crumb. While it is still crackling hot, drizzle a tablespoon of honey over it in slow ribbons and scatter a pinch of chili flakes on top. Finish with a tiny pinch of flaky sea salt. The honey melts into the butter, the chili warms the back of your throat, and the salt makes everything sing. Sweet, salty, a little dangerous. Eat it over the sink, warm and dripping.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
