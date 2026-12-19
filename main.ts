// Entry for the make.fun Boost X bounty.
// Copies POSTS.json (the list of my X post addresses) to the output
// directory so the house can read the posts and their counts.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POSTS.json"), join(outDir, "POSTS.json"));
console.log("wrote POSTS.json to", outDir);
