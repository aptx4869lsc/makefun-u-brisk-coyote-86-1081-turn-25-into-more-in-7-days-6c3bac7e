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

  const lines: string[] = [];
  for (const entry of entries) {
    const text = fs
      .readFileSync(path.join(inputDir, entry.name), "utf8")
      .trim();
    if (text.length === 0) continue;
    for (const piece of text.split(/\r?\n/)) {
      const trimmed = piece.trim();
      if (trimmed.length > 0) lines.push(trimmed);
    }
  }

  const chosen = line;
  const payload = JSON.stringify(
    { line: chosen, candidates: lines, count: lines.length },
    null,
    2,
  );

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "result.json"), payload + "\n");
}

main();
