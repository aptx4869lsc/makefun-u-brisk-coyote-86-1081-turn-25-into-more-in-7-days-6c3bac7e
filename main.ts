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

  const payload = {
    prompt: line,
    candidates: [
      "You salt the pot before tasting it — not to season, but to overrule the cook before the first spoonful lands.",
      "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
      "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
      "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
      "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
      "You call it 'just a pinch' — the pot calls it a hostile takeover, and the soup has already surrendered.",
      "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
      "You taste first, then salt — you call it restraint, the cook calls it the only reason the dish survives you.",
      "A pinch of salt before tasting isn't seasoning, it's a prenup the cook never signed.",
      "You salt like you're paying rent — on time, in full, and never because you love the place.",
      "The soup was fine until you reached for the salt — now it's a hostage negotiation and the salt is your only demand."
    ],
    source: "turn-25-into-more-in-7-days",
    entries
  };

  fs.mkdirSync(outputDir, { recursive: true });
  const target = path.join(outputDir, "entry.json");
  fs.writeFileSync(target, JSON.stringify(payload, null, 2) + "\n");
}

main();
