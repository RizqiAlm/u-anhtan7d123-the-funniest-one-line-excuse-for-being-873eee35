// The Camera Has the Rehearsal
//
// One-line excuse for being late to work. The joke is built on the
// office's own evidence turning against the confessor: the badge log
// proves he was in the building early, and the stairwell camera kept
// the 47 minutes he spent rehearsing the excuse he is now delivering.
// Two concrete numbers (8:03, 47 minutes) anchor the incident, and
// the punchline lands on the camera, not on a stock reason like
// traffic or an alarm clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I badged in at 8:03 and spent 47 minutes in the stairwell " +
  "rehearsing this excuse — the camera has the rehearsal.";

function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`excuse is ${chars} characters, gate allows 1..140`);
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must not carry leading or trailing whitespace");
  }
}

function main(): void {
  check(excuse);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
}

main();
