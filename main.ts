// One Emoji, One Dream Vacation — a make.fun program/v1 entry.
//
// The pick: Mount Fuji (U+1F5FB), a single code point with no variation
// selector and no ZWJ, so it is exactly one grapheme under every way of
// counting. It plainly names a dream vacation (an iconic faraway mountain),
// it is a postcard at a glance, and it points at one particular dream —
// the Japan trip — instead of any generic beach.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "\u{1F5FB}"; // Mount Fuji

// The gate admits exactly one emoji and nothing else, so guard the one
// invariant this entry lives by: if ENTRY is ever edited into something
// that is not a single grapheme cluster, fail loudly instead of writing
// an entry that can never be judged.
function assertSingleGrapheme(text: string): void {
  const graphemes = [
    ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text),
  ];
  if (graphemes.length !== 1) {
    throw new Error(
      `entry must be exactly one grapheme, got ${graphemes.length}`,
    );
  }
}

function writeEntry(): void {
  assertSingleGrapheme(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, { encoding: "utf8" });
}

writeEntry();
