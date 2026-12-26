import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const RECIPE_LINE =
  "Grate 2 tbsp frozen salted butter into 1 cup flour, 1 tbsp sugar, 1 tsp baking powder, ¼ tsp soda; fold in 1:1 buttermilk & 1 egg, rest 10 min, cook at 375°F for steam lift, flip as bubbles pop open.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, RECIPE_LINE, "utf8");
}

main();
