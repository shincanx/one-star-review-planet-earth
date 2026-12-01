import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth: a product review of the planet itself,
// written as if the buyer had just unboxed it.
const review =
  "One star. Bought the blue one. Arrived mostly water, no assembly instructions, and the return policy is just dying.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check gate, mirroring the bounty gate: /output/entry.txt must be
// UTF-8 text of 1-159 characters, a single line, not only whitespace.
const charCount = [...review].length;
if (charCount < 1 || charCount > 159) {
  throw new Error(`review is ${charCount} chars, outside the 1-159 gate`);
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line");
}
if (review.trim().length === 0) {
  throw new Error("review must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`Wrote ${review.length} chars to ${join(outDir, "entry.txt")}`);
