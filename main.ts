import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Pets Complain: One Line, One Laugh — the entry text lives in entry.txt
// (committed in this repo); this program copies it to /output/entry.txt.
const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// Gate: the scorer requires 1–140 characters of non-whitespace text.
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${text.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
