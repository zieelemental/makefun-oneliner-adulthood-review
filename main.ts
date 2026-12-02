// Adulthood, Reviewed in One Sentence — make.fun entry.
//
// One-star store-review voice: adult life quietly put the body on a
// monthly subscription, and customer support's only fix is "stretch more".
// Gate: one sentence, at most 25 words, 1-160 characters, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: my knees started charging a monthly subscription, and customer support just told me to stretch more.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
