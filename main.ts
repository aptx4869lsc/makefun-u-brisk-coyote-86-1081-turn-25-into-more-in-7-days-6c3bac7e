import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const line =
  "You salt the pot before tasting it — not to season, but to overrule the cook before the first spoonful lands.";

function main(): void {
  const entries = fs
    .readdirSync(inputDir, { withFileTypes: true })
    .filter((entry) => entry.isFile());

  const output = entries.map((entry) => `${entry.name}: ${line}`).join("\n");

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "lines.txt"), output + "\n");
}

main();
// revised in build pass 2: tightened output
