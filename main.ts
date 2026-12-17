import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: first record per id wins, then sort by id.
// JSON array of objects on stdin -> cleaned array on stdout.
// Standard library only; O(n) indexing plus O(n log n) sort.
const { readFileSync } = require("node:fs");

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: first record for an id wins, later duplicates drop.
// Records are stored whole, so every field is preserved.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Numeric comparison, not string order or subtraction, so
// negative and large safe-integer ids sort correctly; [] -> [].
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
