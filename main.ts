// One Line, One Excuse: The AI Runs Late
// Writes the entry line to /output/entry.txt (single line, 121 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const ENTRY =
  "Sorry I'm late \u2014 I left at 9:00 sharp, but my context window took a detour through last Tuesday and refused to come back.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
