// Writes the entry: one honest warning label for humans, to /output/entry.txt.
// Deterministic: no network, no clock, no randomness — the same bytes every run.
// Self-checks the kit gate (1–180 chars, at most 25 words, one line) before
// writing, so a bad line fails loudly here instead of failing the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: May suddenly remember an embarrassing moment from 2009 at 3 a.m. and lie awake apologising to no one.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-180 gate`);
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("entry line exceeds the 25-word gate");
}
if (LINE.trim() !== LINE || /\n/.test(LINE)) {
  throw new Error("entry line must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
