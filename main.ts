import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke = "My robot vacuum found cracker crumbs under my bed and scheduled my hearing for Thursday.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, joke, "utf8");
