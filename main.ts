// Planet Earth v2.0 Patch Notes — entry program.
// Writes a single one-line patch note to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fixed: humans now receive a low-battery warning at 20% instead of 2%.";

// Self-validation guard: fail loudly instead of writing a bad entry.
// Gate: single line, 1–180 characters, not only whitespace.
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.trim().length === 0
) {
  console.error(
    `entry line violates the gate (length ${LINE.length}, must be a single non-blank line of 1–180 chars)`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
