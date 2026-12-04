import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const line =
  "You salt the pot before tasting it — not to season, but to overrule the cook before the first spoonful lands.";

function main(): void {
  const entries = fs
    .readdirSync(inputDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();

  const payload = JSON.stringify({ line, entries }) + "\n";

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "line.txt"), line + "\n");
  fs.writeFileSync(path.join(outputDir, "result.json"), payload);
}

main();
