import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const text = readFileSync(fileURLToPath(new URL('./submission.txt', import.meta.url)), 'utf8');
const line = text.split('\n').find((l) => l.startsWith('Review: '));
if (line === undefined) {
  process.exit(1);
}
process.stdout.write(line.slice('Review: '.length) + '\n');
