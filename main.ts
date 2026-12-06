import { mkdirSync, writeFileSync } from "node:fs";

const catName = "Alarm";
const wakeTime = "5:40";
const reason =
  `he sits on my chest at ${wakeTime} every morning, never 5:39, and rests one cold paw on my eyelid until I open it`;
const line = `We named him ${catName} because ${reason}.`;

const chars = [...line].length;
if (chars < 1 || chars > 280 || line.trim().length === 0) {
  throw new Error(`entry line out of gate range: ${chars} chars`);
}
if (line.includes("\n")) {
  throw new Error("entry must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
