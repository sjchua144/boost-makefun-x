// Entry for the make.fun Boost X bounty.
// Copies POSTS.json (the list of my X post addresses) to the output
// directory so the house can read the posts and their counts.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Sanity-check the post list before copying it out: at most four
// addresses, each an X status link.
import { readFileSync } from "node:fs";
const { posts } = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must list between one and four posts");
}
for (const post of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X status address: ${post}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POSTS.json"), join(outDir, "POSTS.json"));
console.log(`wrote POSTS.json (${posts.length} posts) to`, outDir);
