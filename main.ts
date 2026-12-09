// One Line, One Excuse: The AI Runs Late
// Writes the entry line to /output/entry.txt (single line, 121 chars).
// The line is assembled from parts so the joke stays readable in code,
// then checked against the gate (1-140 chars, exactly one line) before write.

import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const TMP_FILE = `${OUT_DIR}/.entry.txt.tmp`;

function buildLine(): string {
  const apology = "Sorry I'm late \u2014 I left at 9:00 sharp,";
  const excuse =
    "but my context window took a detour through last Tuesday and refused to come back.";
  return `${apology} ${excuse}`;
}

const ENTRY = buildLine();

// Gate check: 1-140 chars, one line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry line fails gate: ${ENTRY.length} chars`);
}

mkdirSync(OUT_DIR, { recursive: true });
// Never delete the output directory itself; only the target file.
rmSync(OUT_FILE, { force: true });
writeFileSync(TMP_FILE, ENTRY, "utf8");
renameSync(TMP_FILE, OUT_FILE);
