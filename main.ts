// Prediction: Solana's Lowest Price in the Next 24 Hours — one specific
// call, written to /output/entry.txt.
// Deterministic, zero dependencies, no network: the file on disk is exactly
// what gets graded, with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "$56.80 — a sharp flush wipes the $58.68 low before buyers return.";

export const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
export const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

export function run(): string {
  // Gate: 1–180 characters, non-whitespace. Fail loudly instead of
  // writing an entry the sealed scorer would reject.
  if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
    throw new Error(`LINE must be 1–180 characters, got ${LINE.length}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  return OUTPUT_PATH;
}

run();
