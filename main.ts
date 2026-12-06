// main.ts — writes the one-line Python entry to /output/entry.txt.
// Entry for make.fun bounty "Best One Line of Python".
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 500) {
  throw new Error(`entry.txt must be 1-500 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("entry.txt must be exactly one line of Python");
}
if (!/^print\(/.test(text)) {
  throw new Error("entry must be a single runnable Python statement");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
