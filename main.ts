// Planet Earth v2.0 Patch Notes — entry program.
// Writes a single one-line patch note to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fixed: humans now receive a low-battery warning at 20% instead of 2%.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
