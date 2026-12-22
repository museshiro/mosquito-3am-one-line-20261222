// The Mosquito That Found You at 3 A.M.: One Line
// Writes the single entry line (81 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outputPath = "/output/entry.txt";
const line =
  "3 a.m., fan dead, and your pinky toe slipped off the mattress — mine now, thanks.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // Output directory may already exist or be provided by the runner.
}

writeFileSync(outputPath, line + "\n", "utf8");
