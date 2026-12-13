import { readFileSync } from "node:fs";

const url = new URL("./submission.txt", import.meta.url);
const text = readFileSync(url, "utf8");
const line = text.split(/\r?\n/).find((l) => l.startsWith("Review: "));
if (!line) {
  process.exit(1);
}
console.log(line.slice("Review: ".length));
