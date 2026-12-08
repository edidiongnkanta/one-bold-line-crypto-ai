import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "By Dec. 31, 2027, Visa will disclose at least $1 billion in annualized stablecoin payment volume initiated by AI agents—not merely a pilot.";

if (
  Array.from(entry).length < 1 ||
  Array.from(entry).length > 200 ||
  /[\r\n]/.test(entry)
) {
  throw new Error("Entry must be a single line of 1 to 200 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
