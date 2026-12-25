// One Bowl, Five Minutes — high-protein snack bowl entry writer.
// Writes one vivid plain-text recipe line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Microwave eggs & cottage cheese 2 min; stir in cheddar, spinach, tomato & hot sauce, crown with avocado, scallion and toasted crumbs — fluffy, melty, 34g protein in 4 minutes.";

// Self-check the gate before writing: 1-180 characters, one line, non-blank.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1-180`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("gate failed: entry must be a single plain-text line");
}

// Never delete or recreate the output folder: the grader mounts it as a
// volume. Only ensure it exists, then write the entry file inside it.
mkdirSync("/output", { recursive: true });
const entryPath = "/output/entry.txt";
writeFileSync(entryPath, ENTRY, "utf8");

// Read-back verification: what landed on disk must match byte for byte.
const back = readFileSync(entryPath, "utf8");
if (back !== ENTRY) {
  throw new Error("gate failed: read-back does not match the entry byte-for-byte");
}
console.log(`wrote and verified ${chars} chars, 1 line, to ${entryPath}`);
