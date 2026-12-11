// A laptop at 1% does not panic. It negotiates its exit.
import { mkdirSync, writeFileSync } from "node:fs";

// The twist: the death is an escape plan, not a failure.
const farewell =
  "1% left at 2:47 a.m.: tell Windows Update its 37% reboot killed me — I faked this death just to sleep.";

function checkShape(text: string): void {
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry length ${text.length} outside 1-120`);
  }
}

checkShape(farewell);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", farewell + "\n", "utf8");
console.log(`wrote ${farewell.length} chars to /output/entry.txt`);
