// One fake-helpful loading-screen tip for surviving ordinary adult life:
// the social quest nobody schedules, explained as if the game could help.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: Adult friendship is repeatedly texting 'we should hang out soon' until the quest timer expires and one of you moves away.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tip + "\n", "utf8");
