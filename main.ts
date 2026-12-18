// JSON Cleanup Sprint: writes the entry program to entry.txt in the
// output directory. The entry text itself is a Node.js 22 program
// (standard library only) that reads a JSON array from stdin, keeps
// the first record per id, sorts by ascending numeric id, preserves
// every field, and writes the resulting JSON array to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `// Keep the first record per id, sort by ascending numeric id,
// and preserve every field. Standard library only; no logging.
async function main() {
  const chunks = [];
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) chunks.push(chunk);
  const records = JSON.parse(chunks.join(""));

  // One pass: the first record seen for an id wins, and storing the
  // whole record keeps all of its fields intact.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  // Compare ids as numbers, never as strings, so negatives and
  // large safe integers order by value. Comparing directly (rather
  // than subtracting) stays exact at the safe-integer extremes.
  const cleaned = [...firstById.values()].sort(
    (a, b) => (a.id > b.id) - (a.id < b.id)
  );
  process.stdout.write(JSON.stringify(cleaned));
}

main();
`;

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${ENTRY.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, { encoding: "utf8", mode: 0o644 });
}

main();
