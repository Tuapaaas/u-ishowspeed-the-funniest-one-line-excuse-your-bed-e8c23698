// The bed speaks for itself: one excuse, delivered before the alarm wins.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I'm not holding you hostage — your pillow signed a custody deal with the alarm clock, and Monday still hasn't paid the coffee ransom.";

function checkExcuse(text: string): void {
  if (!text.trim()) throw new Error("The bed had nothing to say.");
  if (text.length > 280) throw new Error(`Excuse runs ${text.length} chars; the limit is 280.`);
  if (/[\r\n]/.test(text)) throw new Error("The bed gets exactly one line, not a speech.");
}

checkExcuse(excuse);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`Wrote ${excuse.length} characters to entry.txt`);
