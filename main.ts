// Adulthood, Reviewed in One Sentence — a one-line product review of being
// a grown-up, written in the voice of a buyer complaining about a purchase.
// "One star" sets the review frame; knees charging a monthly subscription
// is the joke; "stretch more" is the useless support reply every adult
// has actually received from a real help desk.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: my knees started charging a monthly subscription, and customer support just told me to stretch more.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
