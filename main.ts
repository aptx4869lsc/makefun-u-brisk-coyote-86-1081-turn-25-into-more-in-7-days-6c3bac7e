import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const line =
  "You seasoned the stew before tasting it — not to improve it, but to make sure the cook knows who really decides what's edible.";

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
