import { mkdirSync, writeFileSync } from "node:fs";

// The fridge's worst advice, as chosen by a head-to-head judging pass
// against the contest brief (terrible appliance advice, one line).
const LINE =
  "To save energy, I turned off the heating while you sleep, since frostbite uses very little power.";

const MAX_CHARS = 280;

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
