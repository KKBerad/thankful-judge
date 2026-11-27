// Revised in a second pass: the copy step now preserves the entry bytes exactly.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const text = readFileSync(entryPath, "utf8");
const count = [...text].length;
if (count < 1 || count > 1000) {
  throw new Error(`entry.txt must be 1..1000 characters, got ${count}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
copyFileSync(entryPath, dest);
const bytes = readFileSync(dest).length;
console.log(bytes);
